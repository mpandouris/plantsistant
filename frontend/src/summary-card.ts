// Plantsistant summary card: the whole household of plants at a glance.
//
// - A big mood for the house and a headline ("All 7 plants are happy" / "2 plants need you")
// - Mood chips with counts
// - "Needs you": thirsty or unhappy plants first, with a one-tap Watered button
// - Everyone else as a grid of faces
// - Coming up: the next waterings
//
// Read-only apart from Watered; adding and editing plants is the main card's job.

import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";

import { ERRORS } from "./strings";
import {
  MOOD_ORDER,
  entitySignature,
  loadPlants,
  moodSvg,
  plantMood,
  relative,
} from "./shared";
import type { HomeAssistant, Plant } from "./types";

interface SummaryConfig {
  type: string;
  title?: string;
  area?: string;
  show_upcoming?: boolean;
}

interface Row {
  plant: Plant;
  mood: string;
  say: string;
  room: string;
}

const MOOD_LABELS: Record<string, [string, string]> = {
  // mood: [singular, plural]
  happy: ["happy", "happy"],
  thirsty: ["thirsty", "thirsty"],
  too_hot: ["too hot", "too hot"],
  too_cold: ["too cold", "too cold"],
  too_wet: ["too wet", "too wet"],
  sensor_issue: ["sensor issue", "sensor issues"],
  no_sensors: ["napping", "napping"],
};

/** Moods that ask something of the household (napping plants are fine). */
const NEEDS_YOU = new Set(["thirsty", "too_hot", "too_cold", "too_wet", "sensor_issue"]);

@customElement("plantsistant-summary-card")
export class PlantsistantSummaryCard extends LitElement {
  @state() private _config!: SummaryConfig;
  @state() private _plants: Plant[] = [];
  @state() private _error?: string;
  @state() private _watered = new Set<string>();

  private _hass?: HomeAssistant;
  private _signature = "";
  private _loading = false;

  public static getStubConfig(): Record<string, unknown> {
    return {};
  }

  public static getConfigForm() {
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "area", selector: { area: {} } },
        { name: "show_upcoming", selector: { boolean: {} } },
      ],
      computeLabel: (s: { name: string }) =>
        (
          ({
            title: "Title",
            area: "Only show this room",
            show_upcoming: "Show the next waterings",
          }) as Record<string, string>
        )[s.name],
    };
  }

  public setConfig(config: SummaryConfig): void {
    this._config = { show_upcoming: true, ...config };
  }

  public getCardSize(): number {
    return 4 + Math.ceil(this._plants.length / 4);
  }

  public getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  public set hass(hass: HomeAssistant) {
    this._hass = hass;
    const signature = entitySignature(hass);
    if (signature !== this._signature) {
      this._signature = signature;
      void this._load();
    }
    this.requestUpdate();
  }

  public get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  private async _load(): Promise<void> {
    if (!this._hass || this._loading) return;
    this._loading = true;
    try {
      this._plants = await loadPlants(this._hass);
      this._error = undefined;
    } catch (err: any) {
      this._error = ERRORS[err?.code] ?? err?.message ?? String(err);
    } finally {
      this._loading = false;
    }
  }

  // --- data -------------------------------------------------------------------------

  private _rows(): Row[] {
    const hass = this._hass!;
    const area = this._config.area;
    return this._plants
      .filter((p) => !area || p.area_id === area)
      .map((plant) => ({
        plant,
        ...plantMood(hass, plant),
        room: (plant.area_id && hass.areas?.[plant.area_id]?.name) || "",
      }))
      .sort(
        (a, b) =>
          MOOD_ORDER.indexOf(a.mood) - MOOD_ORDER.indexOf(b.mood) ||
          a.plant.name.localeCompare(b.plant.name),
      );
  }

  private _upcoming(rows: Row[]): { row: Row; when: Date }[] {
    const hass = this._hass!;
    return rows
      .filter((r) => !NEEDS_YOU.has(r.mood))
      .map((row) => {
        const id = row.plant.entities.next_watering;
        const value = id ? hass.states[id]?.state : undefined;
        const when = value && !["unknown", "unavailable"].includes(value) ? new Date(value) : null;
        return { row, when };
      })
      .filter((x): x is { row: Row; when: Date } => !!x.when && !isNaN(x.when.getTime()))
      .sort((a, b) => a.when.getTime() - b.when.getTime())
      .slice(0, 3);
  }

  // --- rendering --------------------------------------------------------------------

  protected render(): TemplateResult | typeof nothing {
    if (!this._config || !this._hass) return nothing;
    const rows = this._rows();
    const needs = rows.filter((r) => NEEDS_YOU.has(r.mood));
    const fine = rows.filter((r) => !NEEDS_YOU.has(r.mood));
    const overall = needs[0]?.mood ?? (rows.some((r) => r.mood === "happy") ? "happy" : "no_sensors");
    const upcoming = this._config.show_upcoming !== false ? this._upcoming(rows) : [];

    return html`
      <ha-card class="mood-${overall}">
        <div class="hero">
          <div class="hero-face">${moodSvg(overall)}</div>
          <div class="hero-text">
            <div class="eyebrow">${this._config.title ?? "Our plants"}</div>
            <div class="headline">${this._headline(rows, needs)}</div>
            ${rows.length ? html`<div class="chips">${this._chips(rows)}</div>` : nothing}
          </div>
        </div>

        ${this._error ? html`<div class="error">${this._error}</div>` : nothing}

        ${needs.length
          ? html`<section>
              <h3>Needs you</h3>
              <div class="needs">${needs.map((r) => this._renderNeed(r))}</div>
            </section>`
          : nothing}

        ${fine.length
          ? html`<section>
              <h3>${needs.length ? "Doing fine" : "Everyone"}</h3>
              <div class="faces">${fine.map((r) => this._renderFace(r))}</div>
            </section>`
          : nothing}

        ${upcoming.length
          ? html`<section>
              <h3>Coming up</h3>
              <div class="upcoming">
                ${upcoming.map(
                  ({ row, when }) => html`<button
                    class="up"
                    @click=${() => this._moreInfo(row.plant.entities.next_watering)}
                  >
                    <ha-icon icon="mdi:watering-can-outline"></ha-icon>
                    <span class="up-name">${row.plant.name}</span>
                    <span class="up-room">${row.room}</span>
                    <span class="up-when">${relative(when.toISOString(), this._hass!.language)}</span>
                  </button>`,
                )}
              </div>
            </section>`
          : nothing}
      </ha-card>
    `;
  }

  private _headline(rows: Row[], needs: Row[]): string {
    if (!rows.length) return "No plants yet";
    if (needs.length === 1) return `${needs[0].plant.name} needs you`;
    if (needs.length > 1) return `${needs.length} plants need you`;
    if (rows.length === 1) return `${rows[0].plant.name} is doing fine`;
    if (rows.every((r) => r.mood === "happy")) return `All ${rows.length} plants are happy`;
    return `All ${rows.length} plants are fine`;
  }

  private _chips(rows: Row[]): TemplateResult[] {
    const counts = new Map<string, number>();
    for (const r of rows) counts.set(r.mood, (counts.get(r.mood) ?? 0) + 1);
    return MOOD_ORDER.filter((m) => counts.has(m)).map((mood) => {
      const n = counts.get(mood)!;
      const [one, many] = MOOD_LABELS[mood] ?? [mood, mood];
      return html`<span class="chip chip-${mood}">
        ${moodSvg(mood, "mini")}<strong>${n}</strong> ${n === 1 ? one : many}
      </span>`;
    });
  }

  private _renderNeed(r: Row): TemplateResult {
    const watered = this._watered.has(r.plant.plant_id);
    const canWater = r.mood === "thirsty" && !!r.plant.entities.mark_watered;
    return html`<div class="need mood-${r.mood}">
      <button class="need-face" @click=${() => this._moreInfo(r.plant.entities.status)}>
        ${moodSvg(r.mood)}
      </button>
      <button class="need-text" @click=${() => this._moreInfo(r.plant.entities.status)}>
        <span class="need-name">${r.plant.name}${r.room ? html`<span class="room"> · ${r.room}</span>` : nothing}</span>
        <span class="need-say">${r.say}</span>
      </button>
      ${canWater
        ? html`<button
            class="water ${watered ? "done" : ""}"
            ?disabled=${watered}
            @click=${() => this._markWatered(r.plant)}
          >
            <ha-icon icon=${watered ? "mdi:check" : "mdi:watering-can"}></ha-icon>
            ${watered ? "Thanks!" : "Watered"}
          </button>`
        : html`<ha-icon class="chevron" icon="mdi:chevron-right"></ha-icon>`}
    </div>`;
  }

  private _renderFace(r: Row): TemplateResult {
    return html`<button
      class="face-tile mood-${r.mood}"
      title="${r.plant.name}: ${r.say}"
      @click=${() => this._moreInfo(r.plant.entities.status)}
    >
      <span class="face">${moodSvg(r.mood)}</span>
      <span class="face-name">${r.plant.name}</span>
      ${r.room ? html`<span class="face-room">${r.room}</span>` : nothing}
    </button>`;
  }

  private async _markWatered(plant: Plant): Promise<void> {
    const entityId = plant.entities.mark_watered;
    if (!entityId || !this._hass) return;
    await this._hass.callService("button", "press", { entity_id: entityId });
    this._watered = new Set([...this._watered, plant.plant_id]);
    window.setTimeout(() => {
      const next = new Set(this._watered);
      next.delete(plant.plant_id);
      this._watered = next;
    }, 3000);
  }

  private _moreInfo(entityId: string | undefined): void {
    if (!entityId) return;
    this.dispatchEvent(
      new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }),
    );
  }

  static styles = css`
    :host {
      --ps-ok: var(--success-color, #43a047);
      --ps-water: var(--info-color, #039be5);
      --ps-attention: var(--warning-color, #ffa000);
      --ps-issue: var(--disabled-text-color, #9e9e9e);
      --ps-muted: var(--secondary-text-color, #727272);
    }
    ha-card {
      --ps-mood: var(--ps-ok);
      padding: 18px;
      overflow: hidden;
      background:
        radial-gradient(
          120% 90% at 0% 0%,
          color-mix(in srgb, var(--ps-mood) 22%, transparent),
          transparent 60%
        ),
        var(--ha-card-background, var(--card-background-color, #fff));
    }
    ha-card.mood-thirsty {
      --ps-mood: var(--ps-water);
    }
    ha-card.mood-too_hot,
    ha-card.mood-too_cold,
    ha-card.mood-too_wet {
      --ps-mood: var(--ps-attention);
    }
    ha-card.mood-sensor_issue,
    ha-card.mood-no_sensors {
      --ps-mood: var(--ps-issue);
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
      background: none;
      border: none;
      padding: 0;
      text-align: left;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
      border-radius: 8px;
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    svg.mini {
      width: 20px;
      height: 20px;
    }

    /* hero */
    .hero {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .hero-face {
      flex: 0 0 auto;
      width: 104px;
      height: 104px;
      padding: 8px;
      box-sizing: border-box;
      border-radius: 50%;
      background: color-mix(in srgb, var(--ps-mood) 18%, transparent);
      box-shadow: 0 0 0 6px color-mix(in srgb, var(--ps-mood) 8%, transparent);
    }
    .mood-happy .hero-face svg {
      animation: bob 3s ease-in-out infinite;
    }
    .mood-thirsty .hero-face svg {
      animation: wobble 2.4s ease-in-out infinite;
      transform-origin: 50% 90%;
    }
    @keyframes wobble {
      0%, 100% { transform: rotate(0deg); }
      25% { transform: rotate(-4deg); }
      75% { transform: rotate(4deg); }
    }
    @keyframes bob {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-2px); }
    }
    @media (prefers-reduced-motion: reduce) {
      svg {
        animation: none !important;
      }
    }
    .hero-text {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .eyebrow {
      color: var(--ps-muted);
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .headline {
      font-size: 1.5rem;
      font-weight: 700;
      line-height: 1.15;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 10px 3px 4px;
      border-radius: 999px;
      font-size: 0.85rem;
      background: color-mix(in srgb, var(--ps-muted) 14%, transparent);
    }
    .chip-happy {
      background: color-mix(in srgb, var(--ps-ok) 18%, transparent);
    }
    .chip-thirsty {
      background: color-mix(in srgb, var(--ps-water) 20%, transparent);
    }
    .chip-too_hot,
    .chip-too_cold,
    .chip-too_wet {
      background: color-mix(in srgb, var(--ps-attention) 20%, transparent);
    }
    .error {
      color: var(--error-color, #db4437);
      margin-top: 12px;
    }

    /* sections */
    section {
      margin-top: 18px;
    }
    h3 {
      margin: 0 0 8px;
      color: var(--ps-muted);
      font-size: 0.78rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    /* needs you */
    .needs {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .need {
      --ps-mood: var(--ps-attention);
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 10px 8px 8px;
      border-radius: 14px;
      background: color-mix(in srgb, var(--ps-mood) 12%, var(--card-background-color, #fff));
      border: 1px solid color-mix(in srgb, var(--ps-mood) 35%, transparent);
    }
    .need.mood-thirsty {
      --ps-mood: var(--ps-water);
    }
    .need.mood-sensor_issue {
      --ps-mood: var(--ps-issue);
    }
    .need-face {
      flex: 0 0 auto;
      width: 52px;
      height: 52px;
      padding: 4px;
      box-sizing: border-box;
      border-radius: 50%;
      background: color-mix(in srgb, var(--ps-mood) 18%, transparent);
    }
    .need.mood-thirsty .need-face svg {
      animation: wobble 2.4s ease-in-out infinite;
      transform-origin: 50% 90%;
    }
    .need-text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .need-name {
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .room {
      color: var(--ps-muted);
      font-weight: 400;
    }
    .need-say {
      font-size: 0.9rem;
      color: var(--primary-text-color);
    }
    .chevron {
      color: var(--ps-muted);
      --mdc-icon-size: 20px;
    }
    button.water {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 7px 14px;
      border-radius: 18px;
      font-weight: 600;
      background: var(--ps-water);
      color: #fff;
      --mdc-icon-size: 18px;
    }
    button.water.done {
      background: var(--ps-ok);
      cursor: default;
    }

    /* faces grid */
    .faces {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
      gap: 8px;
    }
    .face-tile {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 10px 6px 8px;
      border-radius: 14px;
      background: color-mix(in srgb, var(--ps-muted) 7%, transparent);
      text-align: center;
      transition: transform 0.15s, background 0.15s;
    }
    .face-tile:hover {
      transform: translateY(-2px);
      background: color-mix(in srgb, var(--ps-ok) 12%, transparent);
    }
    .face {
      width: 56px;
      height: 56px;
    }
    .face-tile.mood-happy .face svg {
      animation: bob 3s ease-in-out infinite;
    }
    .face-name {
      font-weight: 600;
      font-size: 0.85rem;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .face-room {
      color: var(--ps-muted);
      font-size: 0.72rem;
    }

    /* coming up */
    .upcoming {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .up {
      display: grid;
      grid-template-columns: 22px auto 1fr auto;
      align-items: center;
      gap: 8px;
      padding: 6px 4px;
      border-radius: 8px;
      font-size: 0.9rem;
      --mdc-icon-size: 18px;
    }
    .up:hover {
      background: color-mix(in srgb, var(--ps-muted) 8%, transparent);
    }
    .up ha-icon {
      color: var(--ps-water);
    }
    .up-name {
      font-weight: 600;
    }
    .up-room {
      color: var(--ps-muted);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .up-when {
      color: var(--ps-muted);
      white-space: nowrap;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "plantsistant-summary-card": PlantsistantSummaryCard;
  }
}

window.customCards = window.customCards ?? [];
window.customCards.push({
  type: "plantsistant-summary-card",
  name: "Plantsistant summary",
  description: "All your plants at a glance: their moods, who needs you, and what's coming up.",
  preview: true,
});
