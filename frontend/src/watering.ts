// "How much did you give?" after pressing Watered (SPEC §7.4).
//
// The watering is already recorded with the suggested amount; this only corrects the
// amount so Plantsistant can learn how much this plant needs. Ignoring it is fine.

import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import type { HomeAssistant, Plant } from "./types";

/** Round like the integration: 10 ml steps, 50 ml from half a litre, halves up. */
export function roundAmount(ml: number): number {
  const step = ml < 500 ? 10 : 50;
  return Math.max(step, Math.floor(ml / step + 0.5) * step);
}

/** The suggested amount right now (null: water until it drains). */
export function suggestedAmount(hass: HomeAssistant, plant: Plant): number | null {
  const entity = plant.entities.water_amount
    ? hass.states[plant.entities.water_amount]
    : undefined;
  const value = Number(entity?.state);
  return entity && !isNaN(value) && value > 0 ? value : null;
}

/** What was learned, in words, for the plant window. */
export function learningText(hass: HomeAssistant, plant: Plant): string[] {
  const entity = plant.entities.water_amount
    ? hass.states[plant.entities.water_amount]
    : undefined;
  if (!entity) return [];
  const a = entity.attributes;
  const lines: string[] = [];
  const amount = Number(entity.state);
  if (a.points_per_100ml && a.target_moisture != null && !isNaN(amount)) {
    lines.push(
      `That brings the soil to ${Math.round(a.target_moisture)}%. ` +
        `Learned from ${a.learned_from} waterings: 100 ml ≈ +${a.points_per_100ml} points.`,
    );
  } else if (!isNaN(amount)) {
    lines.push(
      "Estimated from the pot size. Say how much you gave when you water, " +
        "and Plantsistant learns the right amount for this plant.",
    );
  }
  const last = a.last_watering;
  if (last && last.before != null && last.after != null && last.after > last.before) {
    const ml = last.amount_ml ? ` with ${Math.round(last.amount_ml)} ml` : "";
    lines.push(`Last time: ${Math.round(last.before)}% → ${Math.round(last.after)}%${ml}.`);
  }
  return lines;
}

@customElement("plantsistant-amount-ask")
export class PlantsistantAmountAsk extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @property({ attribute: false }) public plant!: Plant;
  /** The amount suggested when the plant was watered (what was recorded). */
  @property({ type: Number }) public suggested: number | null = null;

  @state() private _other = false;
  @state() private _thanks?: string;
  @state() private _error?: string;

  private _timer?: number;

  connectedCallback(): void {
    super.connectedCallback();
    // nobody answered: the suggested amount stands
    this._timer = window.setTimeout(() => this._close(), 60000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this._timer);
  }

  private _choices(): { label: string; ml: number; main?: boolean }[] {
    const s = this.suggested;
    if (!s) {
      return [
        { label: "A glass (~250 ml)", ml: 250 },
        { label: "A jug (~1 L)", ml: 1000 },
        { label: "Lots (~2 L)", ml: 2000 },
      ];
    }
    return [
      { label: `Less (~${roundAmount(s * 0.6)} ml)`, ml: roundAmount(s * 0.6) },
      { label: `About ${s} ml`, ml: s, main: true },
      { label: `More (~${roundAmount(s * 1.5)} ml)`, ml: roundAmount(s * 1.5) },
    ];
  }

  protected render(): TemplateResult {
    if (this._thanks) {
      return html`<div class="ask done" role="status">
        <ha-icon icon="mdi:check"></ha-icon><span>${this._thanks}</span>
      </div>`;
    }
    return html`<div class="ask" role="group" aria-label="How much water did you give?">
      <div class="q">
        <span><b>${this.plant.name}</b> watered. How much did you give?</span>
        <button class="close" title="Skip" aria-label="Skip" @click=${this._close}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>
      <div class="chips">
        ${this._choices().map(
          (c) =>
            html`<button class="chip ${c.main ? "main" : ""}" @click=${() => this._send(c.ml)}>
              ${c.label}
            </button>`,
        )}
        ${this._other
          ? html`<form class="other" @submit=${this._submitOther}>
              <input
                type="number"
                min="10"
                max="20000"
                step="10"
                inputmode="numeric"
                aria-label="Millilitres"
                placeholder="ml"
                autofocus
              />
              <button class="chip main" type="submit">Save</button>
            </form>`
          : html`<button class="chip" @click=${() => (this._other = true)}>Other…</button>`}
      </div>
      ${this._error ? html`<div class="error">${this._error}</div>` : nothing}
    </div>`;
  }

  private _submitOther(ev: Event): void {
    ev.preventDefault();
    const input = this.renderRoot.querySelector<HTMLInputElement>("form.other input");
    const ml = Number(input?.value);
    if (ml > 0) void this._send(ml);
  }

  private async _send(ml: number): Promise<void> {
    try {
      await this.hass.callWS({
        type: "plantsistant/plant/watered_amount",
        plant_id: this.plant.plant_id,
        amount_ml: ml,
      });
      this._thanks = `Thanks! ${ml} ml noted.`;
      window.clearTimeout(this._timer);
      this._timer = window.setTimeout(() => this._close(), 2500);
    } catch (err: any) {
      this._error = err?.message ?? String(err);
    }
  }

  private _close(): void {
    this.dispatchEvent(new CustomEvent("closed", { bubbles: true, composed: true }));
  }

  static styles = css`
    :host {
      display: block;
    }
    .ask {
      margin: 8px 0;
      padding: 10px 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    }
    .ask.done {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--success-color, #43a047);
      --mdc-icon-size: 20px;
    }
    .q {
      display: flex;
      align-items: center;
      gap: 8px;
      justify-content: space-between;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    button.close {
      background: none;
      border: none;
      padding: 2px;
      color: var(--secondary-text-color);
      --mdc-icon-size: 18px;
    }
    .chip {
      border-radius: 16px;
      padding: 5px 12px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: var(--card-background-color, #fff);
      font-size: 0.9rem;
    }
    .chip.main {
      border-color: var(--primary-color);
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    form.other {
      display: inline-flex;
      gap: 6px;
    }
    form.other input {
      width: 90px;
      font: inherit;
      padding: 4px 8px;
      border-radius: 12px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    .error {
      color: var(--error-color, #db4437);
      margin-top: 6px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "plantsistant-amount-ask": PlantsistantAmountAsk;
  }
}
