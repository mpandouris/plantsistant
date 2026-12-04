// Plantsistant dashboard card (SPEC §10).
//
// - Plants grouped by room: readings against their limits, status, next watering and a
//   "Watered" button.
// - "Add plant" (overall and per room): a 3-step wizard using HA's own form elements,
//   talking to the integration's websocket API. Works for non-admin users.

import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";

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

interface Wizard {
  step: 1 | 2 | 3;
  data: Record<string, any>;
  presets: Preset[];
  form?: PlantForm;
  busy: boolean;
  error?: string;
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
          <div class="title">${this._config.title ?? "Plants"}</div>
          ${showAdd
            ? html`<button class="primary" @click=${() => this._openWizard(this._config.area)}>
                <ha-icon icon="mdi:plus"></ha-icon>Add plant
              </button>`
            : nothing}
        </div>
        ${this._error ? html`<div class="error">${this._error}</div>` : nothing}
        ${!this._error && groups.length === 0
          ? html`<div class="empty">
              <ha-icon icon="mdi:sprout"></ha-icon>
              <div>No plants yet.${showAdd ? " Add your first one." : ""}</div>
            </div>`
          : nothing}
        ${groups.map(
          (group) => html`
            <section class="area">
              <div class="area-head">
                <span>${group.name}</span>
                ${showAdd && group.areaId !== NO_AREA
                  ? html`<button
                      class="text"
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

  private _renderPlant(plant: Plant): TemplateResult {
    const hass = this._hass!;
    const ents = plant.entities;
    const statusState = ents.status ? hass.states[ents.status] : undefined;
    const status = statusState?.state ?? "unavailable";
    const metrics = METRIC_ORDER.filter((key) => ents[key] && hass.states[ents[key]]);
    const watered = this._watered.has(plant.plant_id);
    return html`
      <div class="plant status-${status}">
        <button
          class="plant-head"
          @click=${() => ents.status && this._moreInfo(ents.status)}
          title="Details"
        >
          <span class="name">${plant.name}</span>
          <span class="chip">${STATUS_LABELS[status] ?? status}</span>
        </button>
        ${metrics.length
          ? html`<div class="metrics">
              ${metrics.map((key) => this._renderMetric(plant, key))}
            </div>`
          : nothing}
        <div class="footer">
          <div class="when">${this._wateringText(plant, status)}</div>
          ${ents.mark_watered
            ? html`<button
                class="water ${watered ? "done" : ""}"
                ?disabled=${watered}
                @click=${() => this._markWatered(plant)}
              >
                <ha-icon icon=${watered ? "mdi:check" : "mdi:watering-can"}></ha-icon>
                ${watered ? "Done" : "Watered"}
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
        ? withUnit(`${fmt(limits.min)}–${fmt(limits.max)}`, unit)
        : "";
    return html`
      <button class="metric" @click=${() => this._moreInfo(entityId)}>
        <span class="label">${METRIC_LABELS[key]}</span>
        <span class="value m-${metricStatus}">
          ${known ? withUnit(fmt(value), unit) : "–"}
        </span>
        <span class="bar" aria-hidden="true">
          <span class="band" style="left:${bandFrom}%;width:${Math.max(bandTo - bandFrom, 0)}%"></span>
          ${known ? html`<span class="dot m-${metricStatus}" style="left:${pct(value)}%"></span>` : nothing}
        </span>
        <span class="range">${range}</span>
      </button>
    `;
  }

  private _wateringText(plant: Plant, status: string): string {
    const hass = this._hass!;
    const ents = plant.entities;
    const amount = ents.water_amount ? hass.states[ents.water_amount] : undefined;
    const amountText =
      amount && !isNaN(Number(amount.state))
        ? `about ${withUnit(fmt(Number(amount.state)), amount.attributes.unit_of_measurement ?? "")}`
        : "until it drains";
    if (status === "needs_water") return `Water now, ${amountText}`;
    const next = ents.next_watering ? hass.states[ents.next_watering]?.state : undefined;
    if (next && !["unknown", "unavailable"].includes(next)) {
      return `Next watering ${relative(next, hass.language)}`;
    }
    if (plant.sources.soil_moisture?.length) return "The moisture sensor decides when";
    return "";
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

  // --- the Add plant wizard --------------------------------------------------------

  private async _openWizard(areaId?: string): Promise<void> {
    if (!this._hass) return;
    await ensureHaForm();
    let presets: Preset[] = [];
    try {
      presets = await this._hass.callWS<Preset[]>({ type: "plantsistant/presets/list" });
    } catch (err: any) {
      this._error = ERRORS[err?.code] ?? err?.message ?? String(err);
      return;
    }
    this._wizard = {
      step: 1,
      presets,
      busy: false,
      data: { name: "", area_id: areaId ?? "", preset: "", show_all: false, sources: {} },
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

  private _schema(): any[] {
    const w = this._wizard!;
    if (w.step === 1) {
      return [
        { name: "name", required: true, selector: { text: {} } },
        { name: "area_id", required: true, selector: { area: {} } },
        {
          name: "preset",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "", label: "No preset (set limits later)" },
                ...w.presets.map((p) => ({
                  value: p.key,
                  label: p.source === "household" ? `${p.name} (household)` : p.name,
                })),
              ],
            },
          },
        },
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
      return [
        {
          type: "expandable",
          name: "soil",
          title: "Soil (in the pot)",
          expanded: true,
          flatten: true,
          schema: metrics.filter((m) => m.group === "soil").map(selector),
        },
        {
          type: "expandable",
          name: "room",
          title: "Room",
          expanded: true,
          flatten: true,
          schema: metrics.filter((m) => m.group === "room").map(selector),
        },
        { name: "show_all", selector: { boolean: {} } },
      ];
    }
    const potSizes = Object.keys(w.form?.pot_sizes ?? POT_LABELS);
    return [
      {
        name: "pot_size",
        required: true,
        selector: {
          select: { mode: "dropdown", options: potSizes.map((v) => ({ value: v, label: POT_LABELS[v] ?? v })) },
        },
      },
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
        selector: { number: { min: 1, max: 365, step: 1, mode: "box", unit_of_measurement: "days" } },
      },
    ];
  }

  private _formData(): Record<string, any> {
    const w = this._wizard!;
    if (w.step === 2) return { show_all: w.data.show_all, ...w.data.sources };
    return w.data;
  }

  private _valueChanged(ev: CustomEvent): void {
    const w = this._wizard;
    if (!w) return;
    const value = { ...ev.detail.value };
    if (w.step === 2) {
      const { show_all, ...sources } = value;
      this._patch({ data: { ...w.data, show_all: !!show_all, sources }, error: undefined });
    } else {
      this._patch({ data: { ...w.data, ...value }, error: undefined });
    }
  }

  private async _next(): Promise<void> {
    const w = this._wizard;
    if (!w || !this._hass) return;
    if (w.step === 1) {
      if (!String(w.data.name ?? "").trim()) return this._patch({ error: ERRORS.name_required });
      if (!w.data.area_id) return this._patch({ error: ERRORS.area_required });
      this._patch({ busy: true });
      try {
        const form = await this._hass.callWS<PlantForm>({
          type: "plantsistant/plant/form",
          area_id: w.data.area_id,
        });
        const preset = w.presets.find((p) => p.key === w.data.preset);
        const routine = preset?.routines?.[0];
        this._patch({
          step: 2,
          form,
          busy: false,
          data: {
            ...w.data,
            sources: { ...form.suggested },
            pot_size: w.data.pot_size ?? "medium",
            trigger: routine?.trigger ?? "sensor_or_interval",
            every_days: routine?.every_days ?? 7,
          },
        });
      } catch (err: any) {
        this._patch({ busy: false, error: ERRORS[err?.code] ?? err?.message ?? String(err) });
      }
      return;
    }
    if (w.step === 2) {
      this._patch({ step: 3 });
      return;
    }
    await this._create();
  }

  private _back(): void {
    const w = this._wizard;
    if (!w) return;
    if (w.step === 1) this._closeWizard();
    else this._patch({ step: (w.step - 1) as 1 | 2, error: undefined });
  }

  private async _create(): Promise<void> {
    const w = this._wizard!;
    this._patch({ busy: true, error: undefined });
    const sources = Object.fromEntries(
      Object.entries(w.data.sources ?? {}).filter(([, ids]) => Array.isArray(ids) && ids.length),
    );
    try {
      await this._hass!.callWS({
        type: "plantsistant/plant/create",
        name: String(w.data.name).trim(),
        area_id: w.data.area_id,
        preset: w.data.preset || null,
        sources,
        pot_size: w.data.pot_size,
        trigger: w.data.trigger,
        every_days: Number(w.data.every_days),
      });
      this._closeWizard();
      void this._load();
    } catch (err: any) {
      const step = err?.code === "sensor_in_use" || err?.code === "own_entity" ? 2 : w.step;
      this._patch({ busy: false, step, error: ERRORS[err?.code] ?? err?.message ?? String(err) });
    }
  }

  private _renderWizard(): TemplateResult {
    const w = this._wizard!;
    const preset = w.presets.find((p) => p.key === w.data.preset);
    const titles = { 1: "Add a plant", 2: "Sensors", 3: "Watering" } as const;
    const hints = {
      1: "Give it a name and choose its room. A preset fills in sensible limits and watering for this kind of plant.",
      2: "Link the sensors that measure this plant. Leave a field empty if there is none: the plant still gets watering reminders on an interval. Sensors in the room were filled in for you.",
      3: preset?.notes
        ? `${preset.name}: ${preset.notes}`
        : "You can fine-tune limits later under Settings → Devices & services → Plantsistant → Edit plant.",
    } as const;
    // A native modal <dialog> sits in the browser's top layer, so dashboard layouts
    // (sections view containers, transforms) can't clip or mis-position it.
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
            <span class="step">Step ${w.step} of 3</span>
          </div>
          <p class="hint">${hints[w.step]}</p>
          ${w.error ? html`<div class="error" role="alert">${w.error}</div>` : nothing}
          <ha-form
            .hass=${this._hass}
            .data=${this._formData()}
            .schema=${this._schema()}
            .computeLabel=${(s: { name: string; title?: string }) =>
              s.title ?? FIELD_LABELS[s.name] ?? s.name}
            @value-changed=${this._valueChanged}
          ></ha-form>
          <div class="actions">
            <button class="text" @click=${this._back}>${w.step === 1 ? "Cancel" : "Back"}</button>
            <button class="primary" ?disabled=${w.busy} @click=${this._next}>
              ${w.step === 3 ? "Add plant" : "Next"}
            </button>
          </div>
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
      gap: 8px;
      margin-bottom: 8px;
    }
    .title {
      font-size: 1.25rem;
      font-weight: 500;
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
      padding: 24px 0;
      color: var(--ps-muted);
      --mdc-icon-size: 40px;
    }
    .area + .area {
      margin-top: 12px;
    }
    .area-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: var(--ps-muted);
      font-weight: 500;
      margin: 8px 0 6px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
      gap: 10px;
    }
    .plant {
      --ps-status: var(--ps-ok);
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      border-left: 4px solid var(--ps-status);
      border-radius: var(--ps-radius);
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: var(--card-background-color);
    }
    .plant.status-needs_water {
      --ps-status: var(--ps-water);
    }
    .plant.status-attention,
    .plant.status-needs_care {
      --ps-status: var(--ps-attention);
    }
    .plant.status-sensor_issue,
    .plant.status-unavailable,
    .plant.status-unknown {
      --ps-status: var(--ps-issue);
    }
    .plant.status-no_sensors {
      --ps-status: var(--ps-muted);
    }
    .plant-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      background: none;
      border: none;
      padding: 0;
      text-align: left;
    }
    .name {
      font-weight: 500;
      font-size: 1.05rem;
    }
    .chip {
      font-size: 0.8rem;
      padding: 2px 8px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--ps-status) 18%, transparent);
      color: var(--primary-text-color);
      white-space: nowrap;
    }
    .metrics {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .metric {
      display: grid;
      grid-template-columns: 1fr auto;
      grid-template-areas: "label value" "bar bar" "range range";
      row-gap: 2px;
      background: none;
      border: none;
      padding: 0;
      text-align: left;
    }
    .metric .label {
      grid-area: label;
      color: var(--ps-muted);
      font-size: 0.85rem;
    }
    .metric .value {
      grid-area: value;
      font-weight: 500;
    }
    .metric .range {
      grid-area: range;
      color: var(--ps-muted);
      font-size: 0.75rem;
    }
    .value.m-low,
    .value.m-high {
      color: var(--ps-attention);
    }
    .bar {
      grid-area: bar;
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
      background: color-mix(in srgb, var(--ps-ok) 45%, transparent);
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
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 6px;
      margin-top: auto;
    }
    .footer button.water {
      align-self: flex-end;
    }
    .when {
      color: var(--ps-muted);
      font-size: 0.85rem;
    }
    .status-needs_water .when {
      color: var(--ps-water);
      font-weight: 500;
    }
    button.water {
      background: color-mix(in srgb, var(--ps-water) 14%, transparent);
      border: 1px solid color-mix(in srgb, var(--ps-water) 40%, transparent);
      color: var(--primary-text-color);
      flex-shrink: 0;
    }
    button.water.done {
      background: color-mix(in srgb, var(--ps-ok) 18%, transparent);
      border-color: transparent;
      cursor: default;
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
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 16px;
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
