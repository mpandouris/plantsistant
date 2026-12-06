// Plantsistant summary card: the whole household of plants at a glance.
//
// - A big mood for the house and a headline ("All 7 plants are happy" / "2 plants need you")
// - Mood chips with counts, and notices (low sensor batteries, new plant values)
// - "Needs you": the watering round (how many, how much water in total), then each plant
//   with how long it has been thirsty and a one-tap Watered button
// - Driest first: soil moisture of plants with sensors, as a share of their own range
// - Everyone else as a grid of faces
// - Coming up: the next waterings, with who watered last
// - Rooms: temperature and humidity where a room sensor is linked
// - Tip of the day from the household's plant types
//
// Read-only apart from Watered; adding and editing plants is the main card's job.

import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";

import { ERRORS } from "./strings";
import { learningText, suggestedAmount } from "./watering";
import { METRIC_LABELS } from "./strings";
import {
  METRIC_ICONS,
  MOOD_ORDER,
  capitalise,
  displayLimits,
  careGuide,
  durationSince,
  entitySignature,
  fmt,
  loadPlants,
  loadPresets,
  moodSvg,
  plantMood,
  relative,
  withUnit,
} from "./shared";
import type { HassEntity, HomeAssistant, Plant, Preset } from "./types";

interface SummaryConfig {
  type: string;
  title?: string;
  area?: string;
  show_upcoming?: boolean;
  show_driest?: boolean;
  show_rooms?: boolean;
  show_tip?: boolean;
}

interface Row {
  plant: Plant;
  mood: string;
  say: string;
  room: string;
}

interface Dry {
  row: Row;
  value: number;
  pct: number;
  min: number | undefined;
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
const LOW_BATTERY = 20;
const OPTIONS = ["show_upcoming", "show_driest", "show_rooms", "show_tip"] as const;

@customElement("plantsistant-summary-card")
export class PlantsistantSummaryCard extends LitElement {
  @state() private _config!: SummaryConfig;
  @state() private _plants: Plant[] = [];
  @state() private _presets: Preset[] = [];
  @state() private _error?: string;
  @state() private _watered = new Set<string>();
  @state() private _asking?: { plant: Plant; suggested: number | null };
  /** The plant shown in the info window. */
  @state() private _open?: string;

  private _hass?: HomeAssistant;
  private _signature = "";
  private _loading = false;

  public static getStubConfig(): Record<string, unknown> {
    return {};
  }

  public static getConfigForm() {
    const labels: Record<string, string> = {
      title: "Title",
      area: "Only show this room",
      show_upcoming: "Coming up: the next waterings",
      show_driest: "Driest first: soil moisture of plants with sensors",
      show_rooms: "Rooms: temperature and humidity",
      show_tip: "Tip of the day",
    };
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "area", selector: { area: {} } },
        ...OPTIONS.map((name) => ({ name, selector: { boolean: {} } })),
      ],
      computeLabel: (s: { name: string }) => labels[s.name],
    };
  }

  public setConfig(config: SummaryConfig): void {
    this._config = Object.fromEntries([
      ...OPTIONS.map((o) => [o, true]),
      ...Object.entries(config),
    ]) as unknown as SummaryConfig;
  }

  public getCardSize(): number {
    return 5 + Math.ceil(this._plants.length / 4);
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
      if (!this._presets.length) this._presets = await loadPresets(this._hass);
      this._error = undefined;
    } catch (err: any) {
      this._error = ERRORS[err?.code] ?? err?.message ?? String(err);
    } finally {
      this._loading = false;
    }
  }

  // --- data -------------------------------------------------------------------------

  private _state(entityId: string | undefined): HassEntity | undefined {
    return entityId ? this._hass?.states[entityId] : undefined;
  }

  private _num(entityId: string | undefined): number | undefined {
    const st = this._state(entityId);
    const v = st ? Number(st.state) : NaN;
    return isNaN(v) ? undefined : v;
  }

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
          a.room.localeCompare(b.room) ||
          a.plant.name.localeCompare(b.plant.name),
      );
  }

  private _upcoming(rows: Row[]): { row: Row; when: Date }[] {
    return rows
      .filter((r) => !NEEDS_YOU.has(r.mood))
      .map((row) => {
        const value = this._state(row.plant.entities.next_watering)?.state;
        const when = value && !["unknown", "unavailable"].includes(value) ? new Date(value) : null;
        return { row, when };
      })
      .filter((x): x is { row: Row; when: Date } => !!x.when && !isNaN(x.when.getTime()))
      .sort((a, b) => a.when.getTime() - b.when.getTime())
      .slice(0, 3);
  }

  /** Who watered last, and when: "Sam · 2 days ago", "the sensor noticed · yesterday". */
  private _lastWatered(plant: Plant): string {
    const st = this._state(plant.entities.last_watered);
    if (!st || ["unknown", "unavailable"].includes(st.state)) return "";
    const when = relative(st.state, this._hass!.language);
    const by: string | undefined = st.attributes.by;
    const source: string | undefined = st.attributes.source;
    if (by) return `watered by ${by} ${when}`;
    if (source === "sensor") return `the sensor noticed a watering ${when}`;
    return `watered ${when}`;
  }

  /** Sensor batteries at or below LOW_BATTERY %, or not reporting. */
  private _lowBatteries(rows: Row[]): { row: Row; level: number | null }[] {
    const low: { row: Row; level: number | null }[] = [];
    for (const row of rows) {
      for (const id of row.plant.batteries ?? []) {
        const st = this._state(id);
        if (!st) continue;
        const level = Number(st.state);
        if (["unknown", "unavailable"].includes(st.state)) low.push({ row, level: null });
        else if (!isNaN(level) && level <= LOW_BATTERY) low.push({ row, level });
      }
    }
    return low;
  }

  /** Plants with a moisture sensor, driest (relative to their own range) first. */
  private _driest(rows: Row[]): Dry[] {
    return rows
      .map((row): Dry | null => {
        const value = this._num(row.plant.entities.soil_moisture);
        const lim = row.plant.limits.soil_moisture ?? {};
        if (value === undefined) return null;
        const lo = lim.min ?? 0;
        const hi = lim.max ?? 100;
        const pct = Math.max(0, Math.min(100, ((value - lo) / Math.max(hi - lo, 1)) * 100));
        return { row, value, pct, min: lim.min };
      })
      .filter((x): x is Dry => x !== null)
      .sort((a, b) => a.pct - b.pct)
      .slice(0, 4);
  }

  /** Room climate from the plants' room sensors (Plantsistant's own combined readings). */
  private _rooms(rows: Row[]): { room: string; temp?: string; hum?: string }[] {
    const rooms = new Map<string, { room: string; temp?: string; hum?: string }>();
    for (const row of rows) {
      if (!row.room) continue;
      const entry = rooms.get(row.room) ?? { room: row.room };
      const temp = this._state(row.plant.entities.air_temperature);
      const hum = this._num(row.plant.entities.air_humidity);
      if (!entry.temp && temp && !isNaN(Number(temp.state))) {
        entry.temp = withUnit(fmt(Number(temp.state)), temp.attributes.unit_of_measurement ?? "");
      }
      if (!entry.hum && hum !== undefined) entry.hum = `${fmt(hum)}%`;
      rooms.set(row.room, entry);
    }
    return [...rooms.values()].filter((r) => r.temp || r.hum);
  }

  /** One care tip a day, from the plant types the household has. */
  private _tip(rows: Row[]): { name: string; text: string } | null {
    const keys = new Set(rows.map((r) => r.plant.preset_ref?.key).filter(Boolean));
    const tips = this._presets.filter((p) => keys.has(p.key) && p.notes);
    if (!tips.length) return null;
    const day = Math.floor(Date.now() / 86400000);
    const preset = tips[day % tips.length];
    return { name: preset.name, text: preset.notes };
  }

  // --- rendering --------------------------------------------------------------------

  protected render(): TemplateResult | typeof nothing {
    if (!this._config || !this._hass) return nothing;
    const cfg = this._config;
    const rows = this._rows();
    const needs = rows.filter((r) => NEEDS_YOU.has(r.mood));
    const fine = rows.filter((r) => !NEEDS_YOU.has(r.mood));
    const overall =
      needs[0]?.mood ?? (rows.some((r) => r.mood === "happy") ? "happy" : "no_sensors");
    const batteries = this._lowBatteries(rows);
    const updates = rows.filter((r) => r.plant.plant_type?.update_available);
    const driest = cfg.show_driest ? this._driest(rows) : [];
    const upcoming = cfg.show_upcoming ? this._upcoming(rows) : [];
    const rooms = cfg.show_rooms ? this._rooms(rows) : [];
    const tip = cfg.show_tip ? this._tip(rows) : null;

    return html`
      <ha-card class="mood-${overall}">
        <div class="hero">
          <div class="hero-face">${moodSvg(overall)}</div>
          <div class="hero-text">
            <div class="eyebrow">${cfg.title ?? "Our plants"}</div>
            <div class="headline">${this._headline(rows, needs)}</div>
            ${rows.length ? html`<div class="chips">${this._chips(rows)}</div>` : nothing}
          </div>
        </div>

        ${this._error ? html`<div class="error">${this._error}</div>` : nothing}
        ${this._asking && this._open !== this._asking.plant.plant_id
          ? this._renderAsk()
          : nothing}

        ${batteries.length || updates.length
          ? html`<div class="notices">
              ${batteries.map(
                ({ row, level }) => html`<div class="notice warn">
                  <ha-icon icon=${level === null ? "mdi:battery-off-outline" : "mdi:battery-alert-variant-outline"}></ha-icon>
                  <span>
                    <strong>${row.plant.name}</strong>'s sensor
                    ${level === null ? "isn't reporting its battery" : `battery is at ${fmt(level)}%`}
                  </span>
                </div>`,
              )}
              ${updates.length
                ? html`<div class="notice info">
                    <ha-icon icon="mdi:new-box"></ha-icon>
                    <span>
                      New plant values for
                      <strong>${updates.map((r) => r.plant.name).join(", ")}</strong>. Use
                      <em>Reload config</em> on the plant's pencil to load them.
                    </span>
                  </div>`
                : nothing}
            </div>`
          : nothing}

        ${needs.length ? this._renderNeeds(needs) : nothing}

        ${driest.length
          ? html`<section>
              <h3>Driest first</h3>
              <div class="driest">
                ${driest.map(
                  ({ row, value, pct, min }) => html`<button
                    class="dry mood-${row.mood}"
                    @click=${() => this._openPlant(row.plant)}
                  >
                    <span class="dry-name">${row.plant.name}</span>
                    <span class="dry-bar" aria-hidden="true">
                      <span class="dry-fill" style="width:${Math.max(pct, 3)}%"></span>
                    </span>
                    <span class="dry-value">
                      ${fmt(value)}%${min !== undefined ? html`<small> / ${fmt(min)}% min</small>` : nothing}
                    </span>
                  </button>`,
                )}
              </div>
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
                ${upcoming.map(({ row, when }) => {
                  const last = this._lastWatered(row.plant);
                  return html`<button
                    class="up"
                    @click=${() => this._openPlant(row.plant)}
                  >
                    <ha-icon icon="mdi:watering-can-outline"></ha-icon>
                    <span class="up-main">
                      <span class="up-name">${row.plant.name}</span>
                      <span class="up-meta">${[row.room, last].filter(Boolean).join(" · ")}</span>
                    </span>
                    <span class="up-when">${relative(when.toISOString(), this._hass!.language)}</span>
                  </button>`;
                })}
              </div>
            </section>`
          : nothing}

        ${rooms.length
          ? html`<section>
              <h3>Rooms</h3>
              <div class="rooms">
                ${rooms.map(
                  (r) => html`<div class="room-tile">
                    <span class="room-name">${r.room}</span>
                    <span class="room-values">
                      ${r.temp ? html`<span><ha-icon icon="mdi:thermometer"></ha-icon>${r.temp}</span>` : nothing}
                      ${r.hum ? html`<span><ha-icon icon="mdi:water-percent"></ha-icon>${r.hum}</span>` : nothing}
                    </span>
                  </div>`,
                )}
              </div>
            </section>`
          : nothing}

        ${tip
          ? html`<div class="tip">
              <ha-icon icon="mdi:lightbulb-on-outline"></ha-icon>
              <span><strong>Tip · ${tip.name}:</strong> ${tip.text}</span>
            </div>`
          : nothing}
        ${this._open ? this._renderPlantWindow() : nothing}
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

  private _renderNeeds(needs: Row[]): TemplateResult {
    const thirsty = needs.filter((r) => r.mood === "thirsty");
    const total = thirsty.reduce((sum, r) => sum + (this._num(r.plant.entities.water_amount) ?? 0), 0);
    const unit =
      this._state(thirsty[0]?.plant.entities.water_amount)?.attributes.unit_of_measurement ?? "mL";
    return html`<section>
      <h3>Needs you</h3>
      ${thirsty.length
        ? html`<div class="round">
            <ha-icon icon="mdi:watering-can"></ha-icon>
            <span>
              <strong>Watering round:</strong> ${thirsty.length}
              plant${thirsty.length === 1 ? "" : "s"}${total
                ? html`, about <strong>${withUnit(fmt(total), unit)}</strong> in total`
                : nothing}
            </span>
          </div>`
        : nothing}
      <div class="needs">${needs.map((r) => this._renderNeed(r))}</div>
    </section>`;
  }

  private _renderNeed(r: Row): TemplateResult {
    const watered = this._watered.has(r.plant.plant_id);
    const canWater = r.mood === "thirsty" && !!r.plant.entities.mark_watered;
    const since: string | undefined = this._state(r.plant.entities.status)?.attributes.due_since;
    return html`<div class="need mood-${r.mood}">
      <button class="need-face" @click=${() => this._openPlant(r.plant)}>
        ${moodSvg(r.mood)}
      </button>
      <button class="need-text" @click=${() => this._openPlant(r.plant)}>
        <span class="need-name">
          ${r.plant.name}${r.room ? html`<span class="room"> · ${r.room}</span>` : nothing}
        </span>
        <span class="need-say">${r.say}</span>
        ${r.mood === "thirsty" && since
          ? html`<span class="need-since">Thirsty for ${durationSince(since)}</span>`
          : nothing}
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
      @click=${() => this._openPlant(r.plant)}
    >
      <span class="face">${moodSvg(r.mood)}</span>
      <span class="face-name">${r.plant.name}</span>
      ${r.room ? html`<span class="face-room">${r.room}</span>` : nothing}
    </button>`;
  }

  private async _markWatered(plant: Plant): Promise<void> {
    const entityId = plant.entities.mark_watered;
    if (!entityId || !this._hass) return;
    const suggested = suggestedAmount(this._hass, plant);
    await this._hass.callService("button", "press", { entity_id: entityId });
    this._asking = { plant, suggested };
    this._watered = new Set([...this._watered, plant.plant_id]);
    window.setTimeout(() => {
      const next = new Set(this._watered);
      next.delete(plant.plant_id);
      this._watered = next;
    }, 3000);
  }

  private _renderAsk(): TemplateResult {
    const ask = this._asking!;
    return html`<plantsistant-amount-ask
      .hass=${this._hass}
      .plant=${ask.plant}
      .suggested=${ask.suggested}
      @closed=${() => (this._asking = undefined)}
    ></plantsistant-amount-ask>`;
  }

  // --- plant window (tap a plant) -----------------------------------------------------

  private _openPlant(plant: Plant): void {
    this._open = plant.plant_id;
  }

  private _closePlant(): void {
    this._open = undefined;
  }

  protected updated(): void {
    const dialog = this.renderRoot.querySelector<HTMLDialogElement>("dialog#plant");
    if (dialog && !dialog.open) {
      // every plant window starts compact: Watering and How to care folded
      dialog.querySelectorAll("details").forEach((d) => (d.open = false));
      dialog.showModal();
    }
  }

  private _renderPlantWindow(): TemplateResult | typeof nothing {
    const hass = this._hass!;
    const plant = this._plants.find((p) => p.plant_id === this._open);
    if (!plant) return nothing;
    const { mood, say } = plantMood(hass, plant);
    const room = (plant.area_id && hass.areas?.[plant.area_id]?.name) || "";
    const type = this._presets.find((p) => p.key === plant.preset_ref?.key);
    const guide = careGuide(type, hass.config?.unit_system?.temperature ?? "°C");
    const since: string | undefined = this._state(plant.entities.status)?.attributes.due_since;
    const metrics = Object.keys(METRIC_LABELS).filter((k) => plant.entities[k]);
    const next = this._state(plant.entities.next_watering)?.state;
    const nextText =
      mood === "thirsty"
        ? "now"
        : next && !["unknown", "unavailable"].includes(next)
        ? relative(next, hass.language)
        : plant.sources.soil_moisture?.length
          ? "when the sensor says so"
          : "";
    const last = this._lastWatered(plant);
    const amount = this._state(plant.entities.water_amount);
    const watered = this._watered.has(plant.plant_id);

    return html`<dialog
      id="plant"
      aria-labelledby="plant-title"
      @cancel=${(e: Event) => {
        e.preventDefault();
        this._closePlant();
      }}
      @click=${(e: Event) => e.target === e.currentTarget && this._closePlant()}
    >
      <div class="modal mood-${mood}">
        <button class="close" aria-label="Close" @click=${this._closePlant}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
        <div class="m-hero">
          <div class="m-face">${moodSvg(mood)}</div>
          <div class="m-id">
            <h2 id="plant-title">${plant.name}</h2>
            <div class="m-sub">${[room, type?.name].filter(Boolean).join(" · ")}</div>
            <div class="m-say">${say}</div>
            ${mood === "thirsty" && since
              ? html`<div class="need-since">Thirsty for ${durationSince(since)}</div>`
              : nothing}
          </div>
        </div>

        ${metrics.length
          ? html`<div class="m-section">
              ${metrics.map((key) => this._renderReading(plant, key))}
            </div>`
          : nothing}

        ${mood === "thirsty" && plant.entities.mark_watered
          ? html`<button
              class="water big ${watered ? "done" : ""}"
              ?disabled=${watered}
              @click=${() => this._markWatered(plant)}
            >
              <ha-icon icon=${watered ? "mdi:check" : "mdi:watering-can"}></ha-icon>
              ${watered ? "Thanks!" : "I watered it"}
            </button>`
          : nothing}
        ${this._asking?.plant.plant_id === plant.plant_id ? this._renderAsk() : nothing}

        <details class="m-fold">
          <summary>
            <ha-icon icon="mdi:watering-can-outline"></ha-icon>
            <span class="fold-title">Watering</span>
            <span class="fold-hint">${nextText ? `next: ${nextText}` : ""}</span>
            <ha-icon class="fold-chevron" icon="mdi:chevron-down"></ha-icon>
          </summary>
          <div class="fold-body">
            ${last
              ? html`<div class="m-line"><ha-icon icon="mdi:account-check-outline"></ha-icon>${capitalise(last)}</div>`
              : nothing}
            ${amount && !isNaN(Number(amount.state))
              ? html`<div class="m-line">
                  <ha-icon icon="mdi:cup-water"></ha-icon>About
                  ${withUnit(fmt(Number(amount.state)), amount.attributes.unit_of_measurement ?? "")}
                  now
                </div>`
              : nothing}
            ${learningText(this._hass!, plant).map(
              (line) =>
                html`<div class="m-line learn"><ha-icon icon="mdi:school-outline"></ha-icon>${line}</div>`,
            )}
            ${nextText
              ? html`<div class="m-line"><ha-icon icon="mdi:calendar-clock"></ha-icon>Next watering: ${nextText}</div>`
              : nothing}
          </div>
        </details>

        ${guide.length
          ? html`<details class="m-fold">
              <summary>
                <ha-icon icon="mdi:sprout-outline"></ha-icon>
                <span class="fold-title">How to care for ${type?.name ?? plant.name}</span>
                <span class="fold-hint"></span>
                <ha-icon class="fold-chevron" icon="mdi:chevron-down"></ha-icon>
              </summary>
              <div class="fold-body">
                <ul class="m-guide">
                  ${guide.map(
                    (line) =>
                      html`<li><ha-icon icon=${line.icon}></ha-icon><span>${line.text}</span></li>`,
                  )}
                </ul>
                ${type?.reference
                  ? html`<a
                      class="m-source"
                      href=${type.reference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Source: ${type.reference.title}
                    </a>`
                  : nothing}
              </div>
            </details>`
          : nothing}

        <div class="m-actions">
          <button class="text" @click=${() => this._moreInfo(plant.entities.status)}>
            More details
          </button>
          <button class="primary" @click=${this._closePlant}>Close</button>
        </div>
      </div>
    </dialog>`;
  }

  /** A reading as a bar: the healthy range shaded, a dot for the current value. */
  private _renderReading(plant: Plant, key: string): TemplateResult {
    const st = this._state(plant.entities[key]);
    const value = st ? Number(st.state) : NaN;
    const known = !isNaN(value);
    const unit: string = st?.attributes.unit_of_measurement ?? "";
    const lim = displayLimits(plant.limits[key] ?? {}, key, unit);
    const status: string = st?.attributes.status ?? "unknown";
    const top =
      unit === "%" ? 100 : Math.max(lim.max ?? 0, (lim.min ?? 0) * 2, known ? value * 1.2 : 0, 1);
    const pct = (v: number) => Math.min(100, Math.max(0, (v / top) * 100));
    const from = pct(lim.min ?? 0);
    const to = pct(lim.max ?? top);
    const range =
      lim.min !== undefined || lim.max !== undefined
        ? `Good range: ${withUnit(`${fmt(lim.min)}–${fmt(lim.max)}`, unit)}`
        : "";
    return html`<button
      class="m-reading"
      title=${range}
      @click=${() => this._moreInfo(plant.entities[key])}
    >
      <ha-icon icon=${METRIC_ICONS[key] ?? "mdi:gauge"}></ha-icon>
      <span class="m-label">${METRIC_LABELS[key]}</span>
      <span class="m-bar" aria-hidden="true">
        <span class="m-band" style="left:${from}%;width:${Math.max(to - from, 0)}%"></span>
        ${known ? html`<span class="m-dot m-${status}" style="left:${pct(value)}%"></span>` : nothing}
      </span>
      <strong class="m-${status}">${known ? withUnit(fmt(value), unit) : "–"}</strong>
    </button>`;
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

    /* notices */
    .notices {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-top: 14px;
    }
    .notice {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-radius: 10px;
      font-size: 0.88rem;
      --mdc-icon-size: 20px;
    }
    .notice.warn {
      background: color-mix(in srgb, var(--ps-attention) 14%, transparent);
    }
    .notice.warn ha-icon {
      color: var(--ps-attention);
    }
    .notice.info {
      background: color-mix(in srgb, var(--ps-water) 12%, transparent);
    }
    .notice.info ha-icon {
      color: var(--ps-water);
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
    .round {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      margin-bottom: 8px;
      border-radius: 12px;
      background: linear-gradient(
        90deg,
        color-mix(in srgb, var(--ps-water) 26%, transparent),
        color-mix(in srgb, var(--ps-water) 8%, transparent)
      );
      --mdc-icon-size: 22px;
    }
    .round ha-icon {
      color: var(--ps-water);
    }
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
    }
    .need-since {
      font-size: 0.78rem;
      color: var(--ps-water);
      font-weight: 600;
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

    /* driest first */
    .driest {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .dry {
      display: grid;
      grid-template-columns: minmax(80px, 30%) 1fr auto;
      align-items: center;
      gap: 10px;
      font-size: 0.88rem;
    }
    .dry-name {
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dry-bar {
      height: 8px;
      border-radius: 4px;
      background: var(--divider-color, rgba(0, 0, 0, 0.12));
      overflow: hidden;
    }
    .dry-fill {
      display: block;
      height: 100%;
      border-radius: 4px;
      background: linear-gradient(90deg, var(--ps-attention), var(--ps-water));
    }
    .dry.mood-thirsty .dry-fill {
      background: var(--ps-attention);
    }
    .dry-value {
      font-weight: 600;
      white-space: nowrap;
    }
    .dry-value small {
      color: var(--ps-muted);
      font-weight: 400;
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
      grid-template-columns: 22px 1fr auto;
      align-items: center;
      gap: 10px;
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
    .up-main {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .up-name {
      font-weight: 600;
    }
    .up-meta {
      color: var(--ps-muted);
      font-size: 0.8rem;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .up-when {
      color: var(--ps-muted);
      white-space: nowrap;
    }

    /* rooms */
    .rooms {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 8px;
    }
    .room-tile {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 10px 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--ps-muted) 7%, transparent);
    }
    .room-name {
      font-weight: 600;
      font-size: 0.88rem;
    }
    .room-values {
      display: flex;
      gap: 12px;
      font-size: 0.9rem;
      --mdc-icon-size: 16px;
    }
    .room-values ha-icon {
      color: var(--ps-muted);
      margin-right: 2px;
    }

    /* tip */
    .tip {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      margin-top: 18px;
      padding: 10px 12px;
      border-radius: 12px;
      font-size: 0.88rem;
      background: color-mix(in srgb, var(--ps-ok) 10%, transparent);
      --mdc-icon-size: 20px;
    }
    .tip ha-icon {
      color: var(--ps-ok);
    }

    /* plant window */
    dialog {
      border: none;
      padding: 0;
      border-radius: 20px;
      width: min(460px, calc(100vw - 24px));
      max-height: calc(100vh - 24px);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.5);
    }
    .modal {
      --ps-mood: var(--ps-ok);
      position: relative;
      padding: 20px;
      background: radial-gradient(
          120% 70% at 0% 0%,
          color-mix(in srgb, var(--ps-mood) 22%, transparent),
          transparent 60%
        );
    }
    .modal.mood-thirsty {
      --ps-mood: var(--ps-water);
    }
    .modal.mood-too_hot,
    .modal.mood-too_cold,
    .modal.mood-too_wet {
      --ps-mood: var(--ps-attention);
    }
    .modal.mood-sensor_issue,
    .modal.mood-no_sensors {
      --ps-mood: var(--ps-issue);
    }
    .close {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 36px;
      height: 36px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: color-mix(in srgb, var(--ps-muted) 14%, transparent);
      --mdc-icon-size: 20px;
    }
    .m-hero {
      display: flex;
      gap: 14px;
      align-items: center;
      padding-right: 36px;
    }
    .m-face {
      flex: 0 0 auto;
      width: 96px;
      height: 96px;
      padding: 8px;
      box-sizing: border-box;
      border-radius: 50%;
      background: color-mix(in srgb, var(--ps-mood) 18%, transparent);
    }
    .modal.mood-happy .m-face svg {
      animation: bob 3s ease-in-out infinite;
    }
    .modal.mood-thirsty .m-face svg {
      animation: wobble 2.4s ease-in-out infinite;
      transform-origin: 50% 90%;
    }
    .m-id {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .m-id h2 {
      margin: 0;
      font-size: 1.4rem;
      line-height: 1.15;
    }
    .m-sub {
      color: var(--ps-muted);
      font-size: 0.85rem;
    }
    .m-say {
      align-self: flex-start;
      margin-top: 4px;
      padding: 4px 10px;
      border-radius: 12px;
      font-size: 0.9rem;
      background: color-mix(in srgb, var(--ps-mood) 18%, transparent);
    }
    .m-section {
      margin-top: 16px;
    }
    .m-reading {
      width: 100%;
      display: grid;
      grid-template-columns: 20px auto minmax(60px, 1fr) auto;
      align-items: center;
      gap: 10px;
      padding: 6px 0;
      font-size: 0.9rem;
      --mdc-icon-size: 18px;
    }
    .m-label {
      color: var(--ps-muted);
    }
    .m-bar {
      position: relative;
      height: 8px;
      border-radius: 4px;
      background: var(--divider-color, rgba(0, 0, 0, 0.12));
    }
    .m-band {
      position: absolute;
      top: 0;
      bottom: 0;
      border-radius: 4px;
      background: color-mix(in srgb, var(--ps-ok) 50%, transparent);
    }
    .m-dot {
      position: absolute;
      top: 50%;
      width: 12px;
      height: 12px;
      margin: -6px 0 0 -6px;
      border-radius: 50%;
      background: var(--primary-text-color);
      border: 2px solid var(--card-background-color);
    }
    .m-dot.m-low,
    .m-dot.m-high {
      background: var(--ps-attention);
    }
    .m-fold {
      margin-top: 10px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--ps-muted) 8%, transparent);
    }
    .m-fold summary {
      list-style: none;
      display: grid;
      grid-template-columns: 20px auto 1fr 20px;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
      cursor: pointer;
      font-weight: 600;
      font-size: 0.92rem;
      --mdc-icon-size: 18px;
    }
    .m-fold summary::-webkit-details-marker {
      display: none;
    }
    .fold-hint {
      color: var(--ps-muted);
      font-weight: 400;
      font-size: 0.85rem;
      text-align: right;
    }
    .fold-chevron {
      color: var(--ps-muted);
      transition: transform 0.2s;
    }
    .m-fold[open] .fold-chevron {
      transform: rotate(180deg);
    }
    .fold-body {
      padding: 0 12px 12px;
    }
    .m-line {
      display: grid;
      grid-template-columns: 20px 1fr;
      align-items: center;
      gap: 8px;
      padding: 5px 0;
      font-size: 0.9rem;
      --mdc-icon-size: 18px;
    }
    .m-reading ha-icon,
    .m-line.learn {
      align-items: flex-start;
      font-size: 0.9rem;
      color: var(--ps-muted);
    }
    .m-line ha-icon {
      color: var(--ps-muted);
    }
    .m-range {
      color: var(--ps-muted);
      font-size: 0.8rem;
    }
    .m-low,
    .m-high {
      color: var(--ps-attention);
    }
    button.water.big {
      margin-top: 8px;
      width: 100%;
      justify-content: center;
      padding: 10px;
    }
    .m-guide {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .m-guide li {
      display: grid;
      grid-template-columns: 20px 1fr;
      gap: 8px;
      font-size: 0.9rem;
      --mdc-icon-size: 18px;
    }
    .m-guide ha-icon {
      color: var(--ps-ok);
      margin-top: 1px;
    }
    .m-source {
      display: block;
      margin-top: 10px;
      font-size: 0.75rem;
      color: var(--ps-muted);
    }
    .m-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 18px;
    }
    .m-actions button.text {
      color: var(--primary-color);
      font-weight: 600;
      padding: 8px 12px;
    }
    .m-actions button.primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-weight: 600;
      padding: 8px 18px;
      border-radius: 18px;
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
