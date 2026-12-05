// Plantsistant dashboard card (SPEC §10).
//
// - Plants grouped by room: readings against their limits, status, next watering and a
//   "Watered" button.
// - "Add plant" (overall and per room): a 3-step wizard using HA's own form elements,
//   talking to the integration's websocket API. Works for non-admin users.

import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";
import { unsafeSVG } from "lit/directives/unsafe-svg.js";

import { MOODS } from "./moods";

import {
  ERRORS,
  FIELD_LABELS,
  METRIC_LABELS,
  POT_LABELS,
  STATUS_LABELS,
  TRIGGER_LABELS,
} from "./strings";
import type {
  CardConfig,
  FormMetric,
  HomeAssistant,
  Limits,
  Plant,
  PlantForm,
  Preset,
} from "./types";

const METRIC_ORDER = Object.keys(METRIC_LABELS);
const NO_AREA = "__none__";
/** Shown before typing anything in the plant type search. */
const POPULAR = [
  "snake_plant",
  "monstera",
  "pothos",
  "peace_lily",
  "spider_plant",
  "zz_plant",
  "fiddle_leaf_fig",
  "basil",
];

interface Wizard {
  mode: "add" | "edit";
  plant?: Plant;
  step: 1 | 2 | 3;
  data: Record<string, any>;
  presets: Preset[];
  form?: PlantForm;
  busy: boolean;
  error?: string;
  query: string;
  typeChosen: boolean;
  nameTouched: boolean;
  confirmDelete: boolean;
  /** Room the loaded sensor info (form) belongs to. */
  formArea?: string;
  confirmReload?: boolean;
}

interface Group {
  areaId: string;
  name: string;
  plants: Plant[];
}

@customElement("plantsistant-card")
export class PlantsistantCard extends LitElement {
  @state() private _config!: CardConfig;
  @state() private _plants: Plant[] = [];
  @state() private _error?: string;
  @state() private _wizard?: Wizard;
  @state() private _watered = new Set<string>();

  private _hass?: HomeAssistant;
  private _entitySignature = "";
  private _loading = false;

  // --- Lovelace API ----------------------------------------------------------------

  public static getStubConfig(): Record<string, unknown> {
    return {};
  }

  public static getConfigForm() {
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "area", selector: { area: {} } },
        { name: "show_add", selector: { boolean: {} } },
      ],
      computeLabel: (s: { name: string }) =>
        (
          ({
            title: "Title",
            area: "Only show this room",
            show_add: "Show the Add plant buttons",
          }) as Record<string, string>
        )[s.name],
    };
  }

  public setConfig(config: CardConfig): void {
    this._config = { show_add: true, ...config };
  }

  public getCardSize(): number {
    return 2 + Math.ceil(this._visiblePlants().length / 2) * 3;
  }

  public getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  public set hass(hass: HomeAssistant) {
    this._hass = hass;
    // Refetch the plant list when Plantsistant's entities change (plant added,
    // edited or removed); live values come straight from hass.states.
    const signature = Object.values(hass.entities ?? {})
      .filter((e) => e.platform === "plantsistant")
      .map((e) => e.entity_id)
      .sort()
      .join(",");
    if (signature !== this._entitySignature) {
      this._entitySignature = signature;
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
      this._plants = await this._hass.callWS<Plant[]>({ type: "plantsistant/plants/list" });
      this._error = undefined;
    } catch (err: any) {
      this._error = ERRORS[err?.code] ?? err?.message ?? String(err);
    } finally {
      this._loading = false;
    }
  }

  // --- rendering: plants -----------------------------------------------------------

  private _visiblePlants(): Plant[] {
    const area = this._config?.area;
    return area ? this._plants.filter((p) => p.area_id === area) : this._plants;
  }

  private _groups(): Group[] {
    const areas = this._hass?.areas ?? {};
    const groups = new Map<string, Group>();
    for (const plant of this._visiblePlants()) {
      const areaId = plant.area_id ?? NO_AREA;
      if (!groups.has(areaId)) {
        groups.set(areaId, { areaId, name: areas[areaId]?.name ?? "No room", plants: [] });
      }
      groups.get(areaId)!.plants.push(plant);
    }
    for (const group of groups.values()) {
      group.plants.sort((a, b) => a.name.localeCompare(b.name));
    }
    return [...groups.values()].sort((a, b) => a.name.localeCompare(b.name));
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this._config || !this._hass) return nothing;
    const groups = this._groups();
    const showAdd = this._config.show_add !== false;
    return html`
      <ha-card>
        <div class="header">
          <div class="heading">
            <div class="title">${this._config.title ?? "Plants"}</div>
            ${groups.length ? html`<div class="summary">${this._summary()}</div>` : nothing}
          </div>
          ${showAdd
            ? html`<button class="primary" @click=${() => this._openWizard(this._config.area)}>
                <ha-icon icon="mdi:plus"></ha-icon>Add plant
              </button>`
            : nothing}
        </div>
        ${this._error ? html`<div class="error">${this._error}</div>` : nothing}
        ${!this._error && groups.length === 0
          ? html`<div class="empty">
              ${moodSvg("no_sensors", "big")}
              <div>No plants yet.${showAdd ? " Add your first one!" : ""}</div>
            </div>`
          : nothing}
        ${groups.map(
          (group) => html`
            <section class="area">
              <div class="area-head">
                <span>${group.name}</span>
                ${showAdd && group.areaId !== NO_AREA
                  ? html`<button
                      class="text small"
                      title="Add a plant to ${group.name}"
                      @click=${() => this._openWizard(group.areaId)}
                    >
                      <ha-icon icon="mdi:plus"></ha-icon>Add
                    </button>`
                  : nothing}
              </div>
              <div class="grid">${group.plants.map((p) => this._renderPlant(p))}</div>
            </section>
          `,
        )}
        ${this._wizard ? this._renderWizard() : nothing}
      </ha-card>
    `;
  }

  /** "3 plants · 1 thirsty · 1 needs attention" or "2 plants · all happy". */
  private _summary(): string {
    const plants = this._visiblePlants();
    const counts: Record<string, number> = {};
    for (const plant of plants) {
      const mood = this._mood(plant).mood;
      counts[mood] = (counts[mood] ?? 0) + 1;
    }
    const parts = [`${plants.length} plant${plants.length === 1 ? "" : "s"}`];
    if (counts.thirsty) parts.push(`${counts.thirsty} thirsty`);
    const attention = (counts.too_hot ?? 0) + (counts.too_cold ?? 0) + (counts.too_wet ?? 0);
    if (attention) parts.push(`${attention} need${attention === 1 ? "s" : ""} attention`);
    if (counts.sensor_issue) parts.push(`${counts.sensor_issue} sensor issue`);
    if (parts.length === 1 && counts.happy === plants.length) parts.push("all happy");
    return parts.join(" · ");
  }

  /** Which mood to show, and what the plant says. */
  private _mood(plant: Plant): { mood: string; say: string } {
    const hass = this._hass!;
    const ents = plant.entities;
    const statusState = ents.status ? hass.states[ents.status] : undefined;
    const status = statusState?.state ?? "unavailable";
    const problems: { metric: string; status: string }[] =
      statusState?.attributes.problems ?? [];
    const has = (metric: string, st: string) =>
      problems.some((p) => p.metric === metric && p.status === st);
    const pick = (lines: string[]) => lines[hash(plant.plant_id) % lines.length];

    switch (status) {
      case "ok":
        return {
          mood: "happy",
          say: pick(["Feeling great!", "Living my best life.", "All good here!", "Thriving!"]),
        };
      case "needs_water":
        return { mood: "thirsty", say: `Thirsty! ${capitalise(this._amountText(plant))}, please.` };
      case "attention":
      case "needs_care":
        if (has("soil_moisture", "high")) return { mood: "too_wet", say: "Glug… too much water!" };
        if (has("air_temperature", "low") || has("soil_temperature", "low")) {
          return { mood: "too_cold", say: "Brrr, it's cold in here." };
        }
        if (has("illuminance", "high")) return { mood: "too_hot", say: "Too much sun!" };
        if (has("air_humidity", "low")) return { mood: "too_hot", say: "The air is so dry…" };
        return { mood: "too_hot", say: "Phew, it's hot in here." };
      case "sensor_issue":
        return { mood: "sensor_issue", say: "I can't feel my sensor." };
      case "no_sensors":
        return { mood: "no_sensors", say: "Napping. I'll tell you when I'm thirsty." };
      default:
        return { mood: "no_sensors", say: "Waking up…" };
    }
  }

  private _renderPlant(plant: Plant): TemplateResult {
    const hass = this._hass!;
    const ents = plant.entities;
    const status = (ents.status && hass.states[ents.status]?.state) || "unavailable";
    const metrics = METRIC_ORDER.filter((key) => ents[key] && hass.states[ents[key]]);
    const watered = this._watered.has(plant.plant_id);
    const { mood, say } = this._mood(plant);
    const update = !!plant.plant_type?.update_available;
    return html`
      <div class="plant mood-${mood}">
        <button
          class="face"
          title=${STATUS_LABELS[status] ?? status}
          aria-label="${plant.name}: ${STATUS_LABELS[status] ?? status}"
          @click=${() => ents.status && this._moreInfo(ents.status)}
        >
          ${moodSvg(mood)}
        </button>
        <div class="body">
          <div class="plant-head">
            <button
              class="name"
              @click=${() => ents.status && this._moreInfo(ents.status)}
              title="Details"
            >
              ${plant.name}
            </button>
            ${this._config.show_add !== false
              ? html`<button
                  class="icon ${update ? "has-update" : ""}"
                  title=${update ? `Edit ${plant.name} (new values available)` : `Edit ${plant.name}`}
                  aria-label="Edit ${plant.name}"
                  @click=${() => this._openWizard(plant.area_id ?? undefined, plant)}
                >
                  <ha-icon icon="mdi:pencil"></ha-icon>
                </button>`
              : nothing}
          </div>
          <div class="say">${say}</div>
        </div>
        ${metrics.length
          ? html`<div class="metrics">
              ${metrics.map((key) => this._renderMetric(plant, key))}
            </div>`
          : nothing}
        <div class="footer">
          <span class="when">${this._wateringText(plant, status)}</span>
          ${ents.mark_watered
            ? html`<button
                class="water ${watered ? "done" : ""}"
                ?disabled=${watered}
                @click=${() => this._markWatered(plant)}
              >
                <ha-icon icon=${watered ? "mdi:check" : "mdi:watering-can"}></ha-icon>
                ${watered ? "Thanks!" : "Watered"}
              </button>`
            : nothing}
        </div>
      </div>
    `;
  }

  private _renderMetric(plant: Plant, key: string): TemplateResult {
    const hass = this._hass!;
    const entityId = plant.entities[key];
    const st = hass.states[entityId];
    const value = Number(st.state);
    const unit: string = st.attributes.unit_of_measurement ?? "";
    const limits = displayLimits(plant.limits[key] ?? {}, key, unit);
    const known = st.state !== "unknown" && st.state !== "unavailable" && !isNaN(value);
    const metricStatus: string = st.attributes.status ?? "unknown";

    // scale for the bar: 0..100 for percentages, otherwise around the limits
    const top =
      unit === "%"
        ? 100
        : Math.max(limits.max ?? 0, (limits.min ?? 0) * 2, known ? value * 1.2 : 0, 1);
    const pct = (v: number) => Math.min(100, Math.max(0, (v / top) * 100));
    const bandFrom = pct(limits.min ?? 0);
    const bandTo = pct(limits.max ?? top);
    const range =
      limits.min !== undefined || limits.max !== undefined
        ? `Good range: ${withUnit(`${fmt(limits.min)}–${fmt(limits.max)}`, unit)}`
        : "No limits set";
    return html`
      <button class="metric" title=${range} @click=${() => this._moreInfo(entityId)}>
        <ha-icon class="metric-icon" icon=${METRIC_ICONS[key] ?? "mdi:gauge"}></ha-icon>
        <span class="label">${METRIC_LABELS[key]}</span>
        <span class="bar" aria-hidden="true">
          <span class="band" style="left:${bandFrom}%;width:${Math.max(bandTo - bandFrom, 0)}%"></span>
          ${known
            ? html`<span class="dot m-${metricStatus}" style="left:${pct(value)}%"></span>`
            : nothing}
        </span>
        <span class="value m-${metricStatus}">${known ? withUnit(fmt(value), unit) : "–"}</span>
      </button>
    `;
  }

  private _amountText(plant: Plant): string {
    const amount = plant.entities.water_amount
      ? this._hass!.states[plant.entities.water_amount]
      : undefined;
    return amount && !isNaN(Number(amount.state))
      ? `about ${withUnit(fmt(Number(amount.state)), amount.attributes.unit_of_measurement ?? "")}`
      : "until it drains";
  }

  private _wateringText(plant: Plant, status: string): string {
    const hass = this._hass!;
    const ents = plant.entities;
    const last = ents.last_watered ? hass.states[ents.last_watered]?.state : undefined;
    const lastText =
      last && !["unknown", "unavailable"].includes(last)
        ? `Watered ${relative(last, hass.language)}`
        : "";
    if (status === "needs_water") return lastText || "Not watered yet";
    const next = ents.next_watering ? hass.states[ents.next_watering]?.state : undefined;
    if (next && !["unknown", "unavailable"].includes(next)) {
      return `Next watering ${relative(next, hass.language)}`;
    }
    return lastText || (plant.sources.soil_moisture?.length ? "The sensor decides when" : "");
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

  private _moreInfo(entityId: string): void {
    this.dispatchEvent(
      new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }),
    );
  }

  // --- the Add / Edit plant wizard -------------------------------------------------
  //
  // Few choices on screen: step 1 is plant type -> name -> room; step 2 shows only soil
  // moisture (other sensors folded away); step 3 shows only the pot size (watering
  // settings folded away). Editing uses the same steps, pre-filled, with Save and Delete.

  private async _openWizard(areaId?: string, plant?: Plant): Promise<void> {
    if (!this._hass) return;
    await ensureHaForm();
    let presets: Preset[] = [];
    try {
      presets = await this._hass.callWS<Preset[]>({ type: "plantsistant/presets/list" });
    } catch (err: any) {
      this._error = ERRORS[err?.code] ?? err?.message ?? String(err);
      return;
    }
    const data: Record<string, any> = plant
      ? {
          name: plant.name,
          area_id: plant.area_id ?? "",
          preset: plant.preset_ref?.key ?? "",
          show_all: false,
          sources: { ...plant.sources },
          pot_size: plant.pot.size ?? "medium",
          trigger: plant.watering.trigger ?? "sensor_or_interval",
          every_days: plant.watering.every_days ?? 7,
          amount_ml: plant.watering.amount_ml ?? undefined,
          limits: structuredClone(plant.limits ?? {}),
        }
      : { name: "", area_id: areaId ?? "", preset: "", show_all: false, sources: {} };
    this._wizard = {
      mode: plant ? "edit" : "add",
      plant,
      step: 1,
      presets,
      busy: false,
      data,
      query: "",
      typeChosen: !!plant,
      nameTouched: !!plant,
      confirmDelete: false,
    };
  }

  private _closeWizard(): void {
    this._wizard = undefined;
  }

  protected updated(): void {
    // open the native dialog as a modal once it is rendered
    const dialog = this.renderRoot.querySelector<HTMLDialogElement>("dialog#wizard");
    if (dialog && !dialog.open) dialog.showModal();
  }

  private _patch(patch: Partial<Wizard>): void {
    if (this._wizard) this._wizard = { ...this._wizard, ...patch };
  }

  private _type(): Preset | undefined {
    const w = this._wizard!;
    return w.presets.find((p) => p.key === w.data.preset);
  }

  // step 1: plant type picker --------------------------------------------------------

  private _matches(): Preset[] {
    const w = this._wizard!;
    const q = w.query.trim().toLocaleLowerCase();
    if (!q) {
      const popular = POPULAR.map((id) => w.presets.find((p) => p.key === `builtin:${id}`));
      const household = w.presets.filter((p) => p.source === "household");
      return [...household, ...popular.filter((p): p is Preset => !!p)].slice(0, 8);
    }
    const scored = w.presets
      .map((p) => {
        const names = [p.name, ...(p.aliases ?? [])].map((n) => n.toLocaleLowerCase());
        const score = names.some((n) => n.startsWith(q))
          ? 0
          : names.some((n) => n.split(/[\s(-]+/).some((word) => word.startsWith(q)))
            ? 1
            : names.some((n) => n.includes(q))
              ? 2
              : -1;
        return { p, score };
      })
      .filter((x) => x.score >= 0)
      .sort((a, b) => a.score - b.score || a.p.name.localeCompare(b.p.name));
    return scored.slice(0, 8).map((x) => x.p);
  }

  private _chooseType(preset: Preset | undefined): void {
    const w = this._wizard!;
    const routine = preset?.routines?.[0];
    const data: Record<string, any> = { ...w.data, preset: preset?.key ?? "" };
    if (!w.nameTouched || !String(w.data.name ?? "").trim()) data.name = preset?.name ?? "";
    if (preset) {
      // the type brings its own watering advice
      data.trigger = routine?.trigger ?? "sensor_or_interval";
      data.every_days = routine?.every_days ?? 7;
    }
    // a new type brings its own limits (kept for sensors added later)
    data.limits = structuredClone(preset?.limits ?? {});
    this._patch({ data, typeChosen: true, query: "", error: undefined });
  }

  private _renderTypePicker(): TemplateResult {
    const w = this._wizard!;
    const type = this._type();
    if (w.typeChosen) {
      return html`
        <div class="field-label">Plant type</div>
        <div class="type-chosen">
          <ha-icon icon=${type?.icon ?? "mdi:sprout"}></ha-icon>
          <span>${type ? type.label ?? type.name : "Other / not sure"}</span>
          <button class="text" @click=${() => this._patch({ typeChosen: false })}>Change</button>
        </div>
      `;
    }
    const matches = this._matches();
    return html`
      <label class="field-label" for="type-search">Plant type</label>
      <input
        id="type-search"
        class="search"
        type="search"
        autocomplete="off"
        placeholder="Search, e.g. snake plant"
        .value=${w.query}
        @input=${(e: Event) => this._patch({ query: (e.target as HTMLInputElement).value })}
        @keydown=${(e: KeyboardEvent) => {
          if (e.key === "Enter" && matches.length) {
            e.preventDefault();
            this._chooseType(matches[0]);
          }
        }}
      />
      <div class="results" role="listbox" aria-label="Plant types">
        ${!w.query.trim() ? html`<div class="results-hint">Popular</div>` : nothing}
        ${matches.map(
          (p) => html`<button role="option" class="result" @click=${() => this._chooseType(p)}>
            <ha-icon icon=${p.icon ?? "mdi:sprout"}></ha-icon>${p.label ?? p.name}
          </button>`,
        )}
        ${w.query.trim() && !matches.length
          ? html`<div class="results-hint">No match. Pick "Other / not sure" and set the
              watering yourself.</div>`
          : nothing}
        <button role="option" class="result other" @click=${() => this._chooseType(undefined)}>
          <ha-icon icon="mdi:help-circle-outline"></ha-icon>Other / not sure
        </button>
      </div>
    `;
  }

  // ha-form schemas ------------------------------------------------------------------

  private _schema(): any[] {
    const w = this._wizard!;
    if (w.step === 1) {
      return [
        { name: "name", required: true, selector: { text: {} } },
        { name: "area_id", required: true, selector: { area: {} } },
      ];
    }
    if (w.step === 2) {
      const selector = (m: FormMetric) => ({
        name: m.key,
        selector: {
          entity: {
            multiple: true,
            exclude_entities: m.exclude,
            filter: w.data.show_all
              ? { domain: "sensor" }
              : { domain: "sensor", device_class: m.device_class },
          },
        },
      });
      const metrics = w.form?.metrics ?? [];
      const moisture = metrics.filter((m) => m.key === "soil_moisture");
      const others = metrics.filter((m) => m.key !== "soil_moisture");
      const othersSet = others.some((m) => (w.data.sources?.[m.key] ?? []).length);
      return [
        ...moisture.map(selector),
        {
          type: "expandable",
          name: "more",
          title: "More sensors",
          expanded: othersSet || w.data.show_all,
          flatten: true,
          schema: [...others.map(selector), { name: "show_all", selector: { boolean: {} } }],
        },
      ];
    }
    const potSizes = Object.keys(w.form?.pot_sizes ?? POT_LABELS);
    return [
      {
        name: "pot_size",
        required: true,
        selector: {
          select: {
            mode: "dropdown",
            options: potSizes.map((v) => ({ value: v, label: POT_LABELS[v] ?? v })),
          },
        },
      },
      {
        type: "expandable",
        name: "advanced",
        title: "Watering (advanced)",
        expanded: false,
        flatten: true,
        schema: [
          {
            name: "trigger",
            required: true,
            selector: {
              select: {
                mode: "dropdown",
                options: (w.form?.triggers ?? Object.keys(TRIGGER_LABELS)).map((v) => ({
                  value: v,
                  label: TRIGGER_LABELS[v] ?? v,
                })),
              },
            },
          },
          {
            name: "every_days",
            required: true,
            selector: {
              number: { min: 1, max: 365, step: 1, mode: "box", unit_of_measurement: "days" },
            },
          },
          {
            name: "amount_ml",
            selector: {
              number: { min: 1, max: 100000, step: 10, mode: "box", unit_of_measurement: "ml" },
            },
          },
        ],
      },
      ...this._limitsSchema(),
    ];
  }

  /** Folded "Limits": min/max for each measurement this plant has a sensor for. */
  private _limitsSchema(): any[] {
    const w = this._wizard!;
    const linked = (w.form?.metrics ?? []).filter(
      (m) => (w.data.sources?.[m.key] ?? []).length > 0,
    );
    if (!linked.length) return [];
    const fields = linked.flatMap((m) =>
      (m.key === "co2" ? ["max"] : ["min", "max"]).map((bound) => ({
        name: `${m.key}_${bound}`,
        selector: {
          number: {
            mode: "box",
            step: m.key.includes("temperature") || m.key === "soil_ph" ? 0.5 : 1,
            unit_of_measurement: displayUnit(m.key, m.unit, this._tempUnit()),
          },
        },
      })),
    );
    return [
      {
        type: "expandable",
        name: "limits",
        title: "Limits (advanced)",
        expanded: false,
        flatten: true,
        schema: fields,
      },
    ];
  }

  private _tempUnit(): string {
    return this._hass?.config?.unit_system?.temperature ?? "°C";
  }

  private _formData(): Record<string, any> {
    const w = this._wizard!;
    if (w.step === 2) return { show_all: w.data.show_all, ...w.data.sources };
    if (w.step === 3) {
      // limits shown as flat fields, in the user's units
      const flat: Record<string, any> = { ...w.data };
      for (const [key, lim] of Object.entries((w.data.limits ?? {}) as Record<string, Limits>)) {
        for (const bound of ["min", "max"] as const) {
          if (lim[bound] !== undefined) {
            flat[`${key}_${bound}`] = fromCanonical(key, lim[bound]!, this._tempUnit());
          }
        }
      }
      return flat;
    }
    return w.data;
  }

  private _valueChanged(ev: CustomEvent): void {
    const w = this._wizard;
    if (!w) return;
    const value = { ...ev.detail.value };
    if (w.step === 2) {
      const { show_all, ...sources } = value;
      this._patch({ data: { ...w.data, show_all: !!show_all, sources }, error: undefined });
      return;
    }
    const nameTouched = w.nameTouched || (w.step === 1 && value.name !== w.data.name);
    const data = { ...w.data };
    if (w.step === 3) {
      // limit fields (e.g. soil_moisture_min) go into data.limits, in canonical units
      const limits: Record<string, Limits> = structuredClone(w.data.limits ?? {});
      for (const [field, raw] of Object.entries(value)) {
        const match = /^(.+)_(min|max)$/.exec(field);
        if (!match || !(match[1] in METRIC_LABELS)) continue;
        delete value[field];
        const [, key, bound] = match;
        const entry: Limits = { ...(limits[key] ?? {}) };
        if (raw === undefined || raw === null || raw === "") delete entry[bound as "min" | "max"];
        else entry[bound as "min" | "max"] = toCanonical(key, Number(raw), this._tempUnit());
        limits[key] = entry;
      }
      data.limits = limits;
    }
    this._patch({ data: { ...data, ...value }, nameTouched, error: undefined });
  }

  // navigation -----------------------------------------------------------------------

  private async _next(): Promise<void> {
    const w = this._wizard;
    if (!w) return;
    if (w.step < 3) await this._goto((w.step + 1) as 2 | 3);
    else await this._save();
  }

  /** Go to a step (Next, or a tab when editing). Steps 2-3 need the room's sensor info. */
  private async _goto(step: 1 | 2 | 3): Promise<void> {
    const w = this._wizard;
    if (!w || !this._hass || step === w.step) return;
    if (step === 1) return this._patch({ step, error: undefined });
    if (!String(w.data.name ?? "").trim()) {
      return this._patch({ step: 1, error: ERRORS.name_required });
    }
    if (!w.data.area_id) return this._patch({ step: 1, error: ERRORS.area_required });
    if (w.form && w.formArea === w.data.area_id) return this._patch({ step, error: undefined });
    this._patch({ busy: true });
    try {
      const form = await this._hass.callWS<PlantForm>({
        type: "plantsistant/plant/form",
        area_id: w.data.area_id,
        ...(w.plant ? { plant_id: w.plant.plant_id } : {}),
      });
      this._patch({
        step,
        form,
        formArea: w.data.area_id,
        busy: false,
        error: undefined,
        data: { ...w.data, sources: this._sourcesFor(form), ...this._wateringDefaults() },
      });
    } catch (err: any) {
      this._patch({ busy: false, error: ERRORS[err?.code] ?? err?.message ?? String(err) });
    }
  }

  /** New plant: the room's suggestions. Editing: its sensors; a new room swaps room sensors. */
  private _sourcesFor(form: PlantForm): Record<string, string[]> {
    const w = this._wizard!;
    if (!w.plant) return { ...form.suggested };
    if (w.data.area_id === w.plant.area_id) return { ...w.data.sources };
    const sources: Record<string, string[]> = {};
    for (const m of form.metrics) {
      const current: string[] = w.data.sources?.[m.key] ?? [];
      const picked = m.group === "soil" ? current : (form.suggested[m.key] ?? []);
      if (picked.length) sources[m.key] = picked;
    }
    return sources;
  }

  private _wateringDefaults(): Record<string, any> {
    const w = this._wizard!;
    const routine = this._type()?.routines?.[0];
    return {
      pot_size: w.data.pot_size ?? "medium",
      trigger: w.data.trigger ?? routine?.trigger ?? "sensor_or_interval",
      every_days: w.data.every_days ?? routine?.every_days ?? 7,
    };
  }

  private _back(): void {
    const w = this._wizard;
    if (!w) return;
    if (w.step === 1) this._closeWizard();
    else this._patch({ step: (w.step - 1) as 1 | 2, error: undefined });
  }

  private async _save(): Promise<void> {
    const w = this._wizard!;
    if (!String(w.data.name ?? "").trim()) {
      return this._patch({ step: 1, error: ERRORS.name_required });
    }
    this._patch({ busy: true, error: undefined });
    const sources = Object.fromEntries(
      Object.entries(w.data.sources ?? {}).filter(([, ids]) => Array.isArray(ids) && ids.length),
    );
    const common = {
      name: String(w.data.name).trim(),
      area_id: w.data.area_id,
      preset: w.data.preset || null,
      ...this._wateringDefaults(),
      every_days: Number(this._wateringDefaults().every_days),
      // empty = estimate from the pot size
      amount_ml: w.data.amount_ml ? Number(w.data.amount_ml) : null,
      limits: w.data.limits ?? {},
    };
    try {
      if (w.plant) {
        await this._hass!.callWS({
          type: "plantsistant/plant/update",
          plant_id: w.plant.plant_id,
          ...common,
          // only send sensors once the sensors step was loaded (a room change swaps them)
          ...(w.form ? { sources } : {}),
        });
      } else {
        await this._hass!.callWS({ type: "plantsistant/plant/create", ...common, sources });
      }
      this._closeWizard();
      void this._load();
    } catch (err: any) {
      const step = err?.code === "sensor_in_use" || err?.code === "own_entity" ? 2 : w.step;
      this._patch({ busy: false, step, error: ERRORS[err?.code] ?? err?.message ?? String(err) });
    }
  }

  /** Reload config: explained at the top of Edit, never done automatically. */
  private _renderReloadNotice(type: NonNullable<Plant["plant_type"]>): TemplateResult {
    const w = this._wizard!;
    if (w.confirmReload) {
      return html`<div class="notice" role="alert">
        <ha-icon icon="mdi:restore"></ha-icon>
        <p>
          Replace this plant's limits and watering with the latest ${type.name} values? Its
          sensors, room, name and pot size stay. Your own changes to limits, watering interval
          and water amount are replaced.
        </p>
        <div class="notice-actions">
          <button class="text" @click=${() => this._patch({ confirmReload: false })}>Keep</button>
          <button class="primary" ?disabled=${w.busy} @click=${this._reloadType}>
            Reload config
          </button>
        </div>
      </div>`;
    }
    return html`<div class="notice ${type.update_available ? "" : "quiet"}">
      <ha-icon icon=${type.update_available ? "mdi:new-box" : "mdi:information-outline"}></ha-icon>
      <p>
        ${type.update_available
          ? html`<strong>New ${type.name} values are available.</strong> `
          : nothing}
        Plantsistant never changes your plants by itself: when new plant values are released,
        you choose whether to load them, so your own adjustments are never wiped.
        <strong>Reload config</strong> loads the latest ${type.name} values into this plant.
      </p>
      <div class="notice-actions">
        <button class="text" @click=${() => this._patch({ confirmReload: true })}>
          Reload config
        </button>
      </div>
    </div>`;
  }

  private async _reloadType(): Promise<void> {
    const w = this._wizard!;
    if (!w.plant) return;
    this._patch({ busy: true, error: undefined });
    try {
      await this._hass!.callWS({
        type: "plantsistant/plant/reload_type",
        plant_id: w.plant.plant_id,
      });
      this._closeWizard();
      void this._load();
    } catch (err: any) {
      this._patch({ busy: false, error: ERRORS[err?.code] ?? err?.message ?? String(err) });
    }
  }

  private async _delete(): Promise<void> {
    const w = this._wizard!;
    if (!w.plant) return;
    this._patch({ busy: true, error: undefined });
    try {
      await this._hass!.callWS({ type: "plantsistant/plant/delete", plant_id: w.plant.plant_id });
      this._closeWizard();
      void this._load();
    } catch (err: any) {
      this._patch({ busy: false, error: ERRORS[err?.code] ?? err?.message ?? String(err) });
    }
  }

  // rendering ------------------------------------------------------------------------

  private _hint(): string {
    const w = this._wizard!;
    if (w.step === 1) {
      return w.plant
        ? "Change anything on these tabs, then Save. Sensors are on the Sensors tab."
        : "Pick the kind of plant: it fills in how much and how often to water.";
    }
    if (w.step === 2) {
      const found = !w.plant && Object.values(w.form?.suggested ?? {}).some((ids) => ids.length);
      const room = this._hass?.areas?.[w.data.area_id]?.name ?? "this room";
      return found
        ? `Sensors found in ${room} were filled in. No sensor? Leave it empty: the plant still gets reminders.`
        : "Pick the soil sensor in this plant's pot. No sensor? Leave it empty: the plant still gets reminders.";
    }
    const type = this._type();
    const every = Number(this._wateringDefaults().every_days);
    const base = `Without a moisture reading, it is watered about every ${every} day${every === 1 ? "" : "s"}.`;
    return type?.notes ? `${type.name}: ${type.notes} ${base}` : base;
  }

  private _renderWizard(): TemplateResult {
    const w = this._wizard!;
    const editing = w.mode === "edit";
    const titles = editing
      ? ({ 1: `Edit ${w.plant!.name}`, 2: `Edit ${w.plant!.name}`, 3: `Edit ${w.plant!.name}` } as const)
      : ({ 1: "Add a plant", 2: "Sensors", 3: "Pot and watering" } as const);
    return html`
      <dialog
        id="wizard"
        aria-labelledby="wizard-title"
        @cancel=${(e: Event) => {
          e.preventDefault();
          this._closeWizard();
        }}
        @click=${(e: Event) => e.target === e.currentTarget && this._closeWizard()}
      >
        <div class="dialog">
          <div class="dialog-head">
            <h2 id="wizard-title">${titles[w.step]}</h2>
            ${editing ? nothing : html`<span class="step">Step ${w.step} of 3</span>`}
          </div>
          ${editing && w.plant?.plant_type ? this._renderReloadNotice(w.plant.plant_type) : nothing}
          ${editing
            ? html`<div class="tabs" role="tablist">
                ${([
                  [1, "Plant"],
                  [2, "Sensors"],
                  [3, "Pot & watering"],
                ] as const).map(
                  ([step, label]) =>
                    html`<button
                      role="tab"
                      class="tab ${w.step === step ? "active" : ""}"
                      aria-selected=${w.step === step}
                      ?disabled=${w.busy}
                      @click=${() => this._goto(step)}
                    >
                      ${label}
                    </button>`,
                )}
              </div>`
            : nothing}
          <p class="hint">${this._hint()}</p>
          ${w.error ? html`<div class="error" role="alert">${w.error}</div>` : nothing}
          ${w.step === 1 ? this._renderTypePicker() : nothing}
          <ha-form
            .hass=${this._hass}
            .data=${this._formData()}
            .schema=${this._schema()}
            .computeLabel=${(s: { name: string; title?: string }) =>
              s.title ?? FIELD_LABELS[s.name] ?? s.name}
            @value-changed=${this._valueChanged}
          ></ha-form>
          ${w.confirmDelete
            ? html`<div class="confirm" role="alert">
                <span>Delete ${w.plant!.name}? Its history and reminders go too.</span>
                <button class="text" @click=${() => this._patch({ confirmDelete: false })}>
                  Keep
                </button>
                <button class="danger" ?disabled=${w.busy} @click=${this._delete}>Delete</button>
              </div>`
            : html`<div class="actions">
                ${editing && w.step === 1
                  ? html`<button
                      class="text danger-text"
                      @click=${() => this._patch({ confirmDelete: true })}
                    >
                      Delete plant
                    </button>`
                  : nothing}
                <span class="spacer"></span>
                ${editing
                  ? html`<button class="text" @click=${this._closeWizard}>Cancel</button>
                      <button class="primary" ?disabled=${w.busy} @click=${this._save}>Save</button>`
                  : html`<button class="text" @click=${this._back}>
                        ${w.step === 1 ? "Cancel" : "Back"}
                      </button>
                      <button class="primary" ?disabled=${w.busy} @click=${this._next}>
                        ${w.step < 3 ? "Next" : "Add plant"}
                      </button>`}
              </div>`}
        </div>
      </dialog>
    `;
  }

  static styles = css`
    :host {
      --ps-ok: var(--success-color, #43a047);
      --ps-water: var(--info-color, #039be5);
      --ps-attention: var(--warning-color, #ffa000);
      --ps-issue: var(--disabled-text-color, #9e9e9e);
      --ps-muted: var(--secondary-text-color, #727272);
      --ps-radius: var(--ha-card-border-radius, 12px);
    }
    ha-card {
      padding: 16px;
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    button.primary,
    button.text,
    button.water {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      border-radius: 18px;
      padding: 6px 14px;
      font-weight: 500;
      --mdc-icon-size: 18px;
    }
    button.primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      border: none;
    }
    button.primary[disabled] {
      opacity: 0.5;
      cursor: default;
    }
    button.text {
      background: none;
      border: none;
      color: var(--primary-color);
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 4px;
    }
    .title {
      font-size: 1.35rem;
      font-weight: 600;
      line-height: 1.2;
    }
    .summary {
      color: var(--ps-muted);
      font-size: 0.9rem;
      margin-top: 2px;
    }
    .error {
      color: var(--error-color, #db4437);
      margin: 8px 0;
    }
    .empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 16px 0 8px;
      color: var(--ps-muted);
    }
    .area + .area {
      margin-top: 16px;
    }
    .area-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: var(--ps-muted);
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      margin: 14px 2px 8px;
    }
    button.small {
      padding: 2px 8px;
      font-size: 0.85rem;
      text-transform: none;
      letter-spacing: normal;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 12px;
    }
    .plant {
      --ps-mood: var(--ps-ok);
      display: grid;
      grid-template-columns: 76px 1fr;
      grid-template-areas: "face body" "metrics metrics" "footer footer";
      column-gap: 12px;
      row-gap: 10px;
      padding: 12px;
      border-radius: var(--ps-radius);
      background: color-mix(in srgb, var(--ps-mood) 7%, var(--card-background-color, #fff));
      border: 1px solid color-mix(in srgb, var(--ps-mood) 30%, transparent);
      transition: background 0.3s;
    }
    .plant.mood-thirsty {
      --ps-mood: var(--ps-water);
    }
    .plant.mood-too_hot,
    .plant.mood-too_cold,
    .plant.mood-too_wet {
      --ps-mood: var(--ps-attention);
    }
    .plant.mood-sensor_issue,
    .plant.mood-no_sensors {
      --ps-mood: var(--ps-issue);
    }
    .face {
      grid-area: face;
      align-self: start;
      width: 76px;
      height: 76px;
      padding: 6px;
      border: none;
      border-radius: 50%;
      background: color-mix(in srgb, var(--ps-mood) 16%, transparent);
    }
    .face svg,
    .empty svg {
      display: block;
      width: 100%;
      height: 100%;
      image-rendering: pixelated;
    }
    .empty svg {
      width: 88px;
      height: 88px;
    }
    .mood-thirsty .face svg {
      animation: wobble 2.4s ease-in-out infinite;
      transform-origin: 50% 90%;
    }
    .mood-happy .face svg {
      animation: bob 3s ease-in-out infinite;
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
      .face svg {
        animation: none !important;
      }
    }
    .body {
      grid-area: body;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .plant-head {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .name {
      flex: 1;
      min-width: 0;
      background: none;
      border: none;
      padding: 0;
      text-align: left;
      font-weight: 600;
      font-size: 1.05rem;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .say {
      align-self: flex-start;
      position: relative;
      font-size: 0.9rem;
      padding: 4px 10px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--ps-mood) 18%, transparent);
      color: var(--primary-text-color);
    }
    .say::before {
      content: "";
      position: absolute;
      left: -5px;
      top: 9px;
      border: 5px solid transparent;
      border-right-color: color-mix(in srgb, var(--ps-mood) 18%, transparent);
      border-left: 0;
    }
    .metrics {
      grid-area: metrics;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .metric {
      display: grid;
      grid-template-columns: 18px auto minmax(40px, 1fr) auto;
      align-items: center;
      column-gap: 6px;
      background: none;
      border: none;
      padding: 0;
      text-align: left;
      font-size: 0.85rem;
    }
    .metric-icon {
      --mdc-icon-size: 16px;
      color: var(--ps-muted);
    }
    .metric .label {
      color: var(--ps-muted);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .metric .value {
      font-weight: 600;
      text-align: right;
      min-width: 44px;
    }
    .value.m-low,
    .value.m-high {
      color: var(--ps-attention);
    }
    .bar {
      position: relative;
      height: 6px;
      border-radius: 3px;
      background: var(--divider-color, rgba(0, 0, 0, 0.12));
    }
    .band {
      position: absolute;
      top: 0;
      bottom: 0;
      border-radius: 3px;
      background: color-mix(in srgb, var(--ps-ok) 50%, transparent);
    }
    .dot {
      position: absolute;
      top: 50%;
      width: 10px;
      height: 10px;
      margin-left: -5px;
      margin-top: -5px;
      border-radius: 50%;
      background: var(--primary-text-color);
      border: 2px solid var(--card-background-color);
    }
    .dot.m-low,
    .dot.m-high {
      background: var(--ps-attention);
    }
    .footer {
      grid-area: footer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-top: 8px;
      border-top: 1px solid color-mix(in srgb, var(--ps-mood) 20%, transparent);
    }
    .when {
      color: var(--ps-muted);
      font-size: 0.85rem;
      min-width: 0;
    }
    button.water {
      background: var(--ps-water);
      border: none;
      color: #fff;
      flex-shrink: 0;
    }
    .mood-thirsty button.water {
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--ps-water) 30%, transparent);
    }
    button.water.done {
      background: var(--ps-ok);
      cursor: default;
    }
    button.icon.has-update {
      position: relative;
    }
    button.icon.has-update::after {
      content: "";
      position: absolute;
      top: 3px;
      right: 3px;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--ps-water);
    }
    .notice {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 4px 10px;
      align-items: start;
      padding: 10px 12px;
      margin: 10px 0 4px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--ps-water) 12%, transparent);
      font-size: 0.85rem;
      --mdc-icon-size: 20px;
    }
    .notice.quiet {
      background: color-mix(in srgb, var(--ps-muted) 10%, transparent);
    }
    .notice p {
      margin: 0;
    }
    .notice .notice-actions {
      grid-column: 2;
      display: flex;
      gap: 8px;
      justify-content: flex-end;
    }
    dialog {
      border: none;
      padding: 0;
      border-radius: 16px;
      width: min(520px, calc(100vw - 32px));
      max-height: calc(100vh - 32px);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.3);
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.45);
    }
    .dialog {
      padding: 20px;
    }
    .dialog-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }
    .dialog h2 {
      margin: 0;
      font-size: 1.3rem;
      font-weight: 500;
    }
    .step {
      color: var(--ps-muted);
      font-size: 0.85rem;
    }
    .hint {
      color: var(--ps-muted);
      margin: 8px 0 12px;
    }
    .actions,
    .confirm {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 16px;
      flex-wrap: wrap;
    }
    .spacer {
      flex: 1;
    }
    .tabs {
      display: flex;
      gap: 4px;
      margin: 12px 0 4px;
      border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }
    .tab {
      background: none;
      border: none;
      border-bottom: 2px solid transparent;
      padding: 8px 12px;
      color: var(--ps-muted);
      font-weight: 500;
      margin-bottom: -1px;
    }
    .tab.active {
      color: var(--primary-color);
      border-bottom-color: var(--primary-color);
    }
    .confirm {
      padding: 10px 12px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
    }
    .confirm span {
      flex: 1;
      min-width: 180px;
    }
    button.danger {
      display: inline-flex;
      align-items: center;
      border-radius: 18px;
      padding: 6px 14px;
      font-weight: 500;
      border: none;
      background: var(--error-color, #db4437);
      color: #fff;
    }
    button.text.danger-text {
      color: var(--error-color, #db4437);
      padding-left: 0;
    }
    button.icon {
      background: none;
      border: none;
      padding: 4px;
      border-radius: 50%;
      color: var(--ps-muted);
      --mdc-icon-size: 18px;
      display: inline-flex;
    }
    button.icon:hover {
      color: var(--primary-text-color);
    }
    .field-label {
      display: block;
      font-size: 0.85rem;
      color: var(--ps-muted);
      margin: 0 0 6px;
    }
    .search {
      width: 100%;
      box-sizing: border-box;
      font: inherit;
      padding: 12px 14px;
      border-radius: 10px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
    }
    .search:focus {
      outline: 2px solid var(--primary-color);
      outline-offset: 0;
    }
    .results {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 10px 0 16px;
    }
    .results-hint {
      width: 100%;
      font-size: 0.8rem;
      color: var(--ps-muted);
    }
    .result {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 16px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: none;
      --mdc-icon-size: 16px;
    }
    .result:hover {
      border-color: var(--primary-color);
    }
    .result.other {
      color: var(--ps-muted);
    }
    .type-chosen {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
      margin-bottom: 16px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--ps-ok) 14%, transparent);
      --mdc-icon-size: 20px;
    }
    .type-chosen span {
      flex: 1;
      font-weight: 500;
    }
  `;
}

// --- helpers -----------------------------------------------------------------------

function fmt(v: number | undefined): string {
  if (v === undefined || isNaN(v)) return "";
  const digits = Math.abs(v) >= 100 ? 0 : 1;
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: digits }).format(v);
}

/** "58%", "19.5 °C", "14,200 lx". */
function withUnit(text: string, unit: string): string {
  if (!unit) return text;
  return unit === "%" ? `${text}%` : `${text} ${unit}`;
}

/** Limits are stored in canonical units (°C); show them in the entity's unit. */
function displayLimits(limits: Limits, key: string, unit: string): Limits {
  if (!key.includes("temperature") || unit !== "°F") return limits;
  const f = (c?: number) => (c === undefined ? undefined : (c * 9) / 5 + 32);
  return { min: f(limits.min), max: f(limits.max) };
}

/** Draw a mood (pixel art generated by assets/make_moods.py, so safe to inline). */
function moodSvg(mood: string, size = ""): TemplateResult {
  return html`<svg
    class=${size}
    viewBox="0 0 32 32"
    shape-rendering="crispEdges"
    aria-hidden="true"
  >
    ${unsafeSVG(MOODS[mood] ?? MOODS.happy)}
  </svg>`;
}

const METRIC_ICONS: Record<string, string> = {
  soil_moisture: "mdi:water-percent",
  soil_temperature: "mdi:thermometer",
  soil_conductivity: "mdi:flash",
  soil_ph: "mdi:ph",
  illuminance: "mdi:white-balance-sunny",
  air_temperature: "mdi:home-thermometer",
  air_humidity: "mdi:water",
  co2: "mdi:molecule-co2",
};

/** Small stable number from a string (so a plant keeps the same greeting). */
function hash(text: string): number {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

function capitalise(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Limits are stored in °C; show and enter temperatures in the user's unit. */
function fromCanonical(key: string, value: number, tempUnit: string): number {
  const v = key.includes("temperature") && tempUnit === "°F" ? (value * 9) / 5 + 32 : value;
  return Math.round(v * 10) / 10;
}

function toCanonical(key: string, value: number, tempUnit: string): number {
  const v = key.includes("temperature") && tempUnit === "°F" ? ((value - 32) * 5) / 9 : value;
  return Math.round(v * 100) / 100;
}

function displayUnit(key: string, unit: string | null, tempUnit: string): string {
  if (key.includes("temperature")) return tempUnit;
  return unit ?? "";
}

function relative(iso: string, language: string): string {
  const diff = new Date(iso).getTime() - Date.now();
  const rtf = new Intl.RelativeTimeFormat(language || "en", { numeric: "auto" });
  const minutes = Math.round(diff / 60000);
  if (Math.abs(minutes) < 60) return rtf.format(minutes, "minute");
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 36) return rtf.format(hours, "hour");
  return rtf.format(Math.round(hours / 24), "day");
}

/** ha-form is loaded lazily by HA; make sure it exists before the wizard opens. */
async function ensureHaForm(): Promise<void> {
  if (customElements.get("ha-form")) return;
  try {
    const helpers = await (window as any).loadCardHelpers?.();
    const card = await helpers?.createCardElement({ type: "entities", entities: [] });
    await (card?.constructor as any)?.getConfigElement?.();
  } catch {
    // fall through to the wait below
  }
  await Promise.race([
    customElements.whenDefined("ha-form"),
    new Promise((resolve) => window.setTimeout(resolve, 3000)),
  ]);
}

declare global {
  interface Window {
    customCards?: { type: string; name: string; description: string; preview?: boolean }[];
  }
  interface HTMLElementTagNameMap {
    "plantsistant-card": PlantsistantCard;
  }
}

window.customCards = window.customCards ?? [];
window.customCards.push({
  type: "plantsistant-card",
  name: "Plantsistant",
  description: "Your plants by room: readings, watering and an Add plant button.",
  preview: true,
});

console.info("%c PLANTSISTANT-CARD ", "background:#2f9e5f;color:#fff");
