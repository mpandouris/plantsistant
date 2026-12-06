// Backups window (SPEC §12): the list of backups, "Back up now", save/load a file, and
// the restore review where the household decides, per plant or for several at once,
// what happens to plants with missing sensors, a deleted room or newer changes.

import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { relative } from "./shared";
import { METRIC_LABELS } from "./strings";
import type { HomeAssistant } from "./types";

interface BackupSummary {
  id: string;
  created: string;
  reason: string;
  version?: string;
  from_version?: string;
  plants: string[];
}

interface ReviewPlant {
  plant_id: string;
  name: string;
  state: "new" | "same" | "changed";
  area_id: string | null;
  area_missing: boolean;
  missing_sensors: { metric: string; entity_id: string }[];
  sensors_in_use: { metric: string; entity_id: string; plant: string }[];
  dropped: string[];
  type_missing: boolean;
  needs_decision: boolean;
  default: "restore" | "skip";
}

interface Review {
  backup: BackupSummary;
  plants: ReviewPlant[];
}

interface Decision {
  action: "restore" | "skip";
  area_id?: string;
}

interface RestoreResult {
  restored: string[];
  replaced: string[];
  skipped: string[];
}

const REASONS: Record<string, string> = {
  daily: "Daily backup",
  manual: "Backed up by hand",
  update: "Before an update",
  before_restore: "Before a restore",
  imported: "Loaded from a file",
};

@customElement("plantsistant-backups")
export class PlantsistantBackups extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @state() private _backups?: BackupSummary[];
  @state() private _review?: Review;
  @state() private _decisions: Record<string, Decision> = {};
  @state() private _showReady = false;
  @state() private _result?: RestoreResult;
  @state() private _busy = false;
  @state() private _error?: string;
  @state() private _notice?: string;

  connectedCallback(): void {
    super.connectedCallback();
    void this._loadList();
  }

  protected firstUpdated(): void {
    this.renderRoot.querySelector<HTMLDialogElement>("dialog")?.showModal();
  }

  private async _loadList(): Promise<void> {
    try {
      this._backups = await this.hass.callWS<BackupSummary[]>({
        type: "plantsistant/backups/list",
      });
    } catch (err: any) {
      this._error = err?.message ?? String(err);
    }
  }

  protected render(): TemplateResult {
    return html`<dialog
      aria-labelledby="backups-title"
      @cancel=${(ev: Event) => {
        ev.preventDefault();
        this._close();
      }}
      @click=${(ev: Event) => {
        if (ev.target === ev.currentTarget) this._close();
      }}
    >
      <div class="body">
        ${this._result
          ? this._renderResult()
          : this._review
            ? this._renderReview()
            : this._renderList()}
      </div>
    </dialog>`;
  }

  // --- list --------------------------------------------------------------------------

  private _renderList(): TemplateResult {
    const backups = this._backups;
    return html`
      <div class="head">
        <h2 id="backups-title">Backups</h2>
        <button class="icon" aria-label="Close" @click=${this._close}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>
      <p class="hint">
        Your plants are backed up every night, before every Plantsistant update and before
        a restore. Restoring always shows you what will happen first.
      </p>
      <div class="actions">
        <button class="primary" ?disabled=${this._busy} @click=${this._backupNow}>
          <ha-icon icon="mdi:content-save-outline"></ha-icon>Back up now
        </button>
        <label class="text file">
          <ha-icon icon="mdi:file-upload-outline"></ha-icon>Load from file
          <input type="file" accept="application/json,.json" @change=${this._loadFile} />
        </label>
      </div>
      ${this._notice ? html`<div class="notice">${this._notice}</div>` : nothing}
      ${this._error ? html`<div class="error">${this._error}</div>` : nothing}
      ${backups === undefined
        ? html`<p class="hint">Loading…</p>`
        : backups.length === 0
          ? html`<p class="hint">No backups yet. The first one is made tonight.</p>`
          : html`<ul class="list">
              ${backups.map((b) => this._renderBackup(b))}
            </ul>`}
    `;
  }

  private _renderBackup(b: BackupSummary): TemplateResult {
    const reason =
      b.reason === "update" && b.from_version
        ? `Before updating from ${b.from_version}`
        : (REASONS[b.reason] ?? b.reason);
    return html`<li>
      <div class="what">
        <div class="when">${this._date(b.created)}</div>
        <div class="sub">
          ${reason} · ${b.plants.length} plant${b.plants.length === 1 ? "" : "s"}
        </div>
      </div>
      <button class="icon" title="Save to a file" aria-label="Save to a file" @click=${() => this._download(b)}>
        <ha-icon icon="mdi:download"></ha-icon>
      </button>
      <button class="text" ?disabled=${this._busy} @click=${() => this._openReview(b.id)}>
        Restore…
      </button>
    </li>`;
  }

  private _date(iso: string): string {
    const date = new Date(iso);
    const text = date.toLocaleString(this.hass.language, {
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
    return `${text} (${relative(iso, this.hass.language)})`;
  }

  private async _backupNow(): Promise<void> {
    this._busy = true;
    this._error = undefined;
    try {
      const b = await this.hass.callWS<BackupSummary>({ type: "plantsistant/backups/create" });
      this._notice = `Backed up ${b.plants.length} plant${b.plants.length === 1 ? "" : "s"}.`;
      await this._loadList();
    } catch (err: any) {
      this._error = err?.message ?? String(err);
    } finally {
      this._busy = false;
    }
  }

  private async _download(b: BackupSummary): Promise<void> {
    const full = await this.hass.callWS<Record<string, unknown>>({
      type: "plantsistant/backups/get",
      backup_id: b.id,
    });
    const blob = new Blob([JSON.stringify(full, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `plantsistant-backup-${b.created.slice(0, 10)}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  private async _loadFile(ev: Event): Promise<void> {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    this._error = undefined;
    try {
      const backup = JSON.parse(await file.text());
      const b = await this.hass.callWS<BackupSummary>({
        type: "plantsistant/backups/import",
        backup,
      });
      await this._loadList();
      await this._openReview(b.id);
    } catch (err: any) {
      this._error =
        err instanceof SyntaxError
          ? "That file is not a Plantsistant backup."
          : (err?.message ?? String(err));
    }
  }

  // --- review ------------------------------------------------------------------------

  private async _openReview(id: string): Promise<void> {
    this._busy = true;
    this._error = undefined;
    try {
      const review = await this.hass.callWS<Review>({
        type: "plantsistant/backups/review",
        backup_id: id,
      });
      const decisions: Record<string, Decision> = {};
      for (const p of review.plants) {
        if (p.state === "same") continue;
        decisions[p.plant_id] = { action: p.default };
      }
      this._decisions = decisions;
      this._showReady = false;
      this._review = review;
    } catch (err: any) {
      this._error = err?.message ?? String(err);
    } finally {
      this._busy = false;
    }
  }

  private _renderReview(): TemplateResult {
    const review = this._review!;
    const plants = review.plants;
    const decide = plants.filter((p) => p.needs_decision);
    const ready = plants.filter((p) => !p.needs_decision);
    const count = this._restoreCount();
    return html`
      <div class="head">
        <h2 id="backups-title">Restore plants from ${this._date(review.backup.created)}</h2>
        <button class="icon" aria-label="Back" @click=${() => (this._review = undefined)}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>
      <p class="hint">
        ${plants.length} plant${plants.length === 1 ? "" : "s"} in this backup.
        ${decide.length
          ? html`<b>${decide.length} need${decide.length === 1 ? "s" : ""} a decision.</b>`
          : nothing}
        Nothing changes until you press Restore. Plants that are not in the backup are left as
        they are.
      </p>
      ${decide.length > 1
        ? html`<div class="bulk">
            <span>For all that need a decision:</span>
            <button class="chip" @click=${() => this._bulk("restore")}>Restore</button>
            <button class="chip" @click=${() => this._bulk("skip")}>Skip</button>
          </div>`
        : nothing}
      <ul class="review">
        ${decide.map((p) => this._renderReviewRow(p))}
        ${ready.length
          ? this._showReady || !decide.length
            ? ready.map((p) => this._renderReviewRow(p))
            : html`<li class="more">
                <span>${ready.length} more with nothing in the way</span>
                <button class="text" @click=${() => (this._showReady = true)}>Show</button>
              </li>`
          : nothing}
      </ul>
      ${this._error ? html`<div class="error">${this._error}</div>` : nothing}
      <div class="foot">
        <span class="safe">
          <ha-icon icon="mdi:shield-check-outline"></ha-icon>Your plants as they are now are
          backed up first
        </span>
        <span class="spacer"></span>
        <button class="text" @click=${() => (this._review = undefined)}>Cancel</button>
        <button class="primary" ?disabled=${this._busy || !count} @click=${this._restore}>
          ${count ? `Restore ${count} plant${count === 1 ? "" : "s"}` : "Nothing to restore"}
        </button>
      </div>
    `;
  }

  private _renderReviewRow(p: ReviewPlant): TemplateResult {
    const decision = this._decisions[p.plant_id];
    const room = p.area_id ? this.hass.areas?.[p.area_id]?.name : undefined;
    const issues: string[] = [];
    for (const s of p.missing_sensors) {
      issues.push(`${METRIC_LABELS[s.metric] ?? s.metric} sensor is gone (${s.entity_id})`);
    }
    for (const s of p.sensors_in_use) {
      issues.push(`${METRIC_LABELS[s.metric] ?? s.metric} sensor is now used by ${s.plant}`);
    }
    if (p.area_missing) issues.push("Its room was deleted: choose where it lives now");
    if (p.state === "changed") issues.push("Changed since this backup");
    if (p.type_missing) issues.push("Its plant type is gone; its values are kept");

    let status: string;
    let icon: string;
    let cls: string;
    if (p.state === "same") {
      [status, icon, cls] = ["Unchanged", "mdi:check-circle-outline", "ok"];
    } else if (p.needs_decision) {
      [status, icon, cls] = ["", "mdi:alert-outline", "warn"];
    } else {
      [status, icon, cls] = ["Will be added back", "mdi:check-circle-outline", "ok"];
    }
    const without = p.dropped.length ? " without it" : "";
    return html`<li class=${cls}>
      <ha-icon icon=${icon}></ha-icon>
      <div class="what">
        <div class="name">${p.name}${room ? html` <span class="room">· ${room}</span>` : nothing}</div>
        ${issues.map((i) => html`<div class="issue">${i}</div>`)}
        ${status ? html`<div class="sub">${status}</div>` : nothing}
        ${p.area_missing && decision?.action === "restore"
          ? html`<select
              aria-label="Room for ${p.name}"
              @change=${(ev: Event) =>
                this._decide(p.plant_id, {
                  action: "restore",
                  area_id: (ev.target as HTMLSelectElement).value || undefined,
                })}
            >
              <option value="">Choose a room…</option>
              ${Object.values(this.hass.areas ?? {})
                .sort((a, b) => a.name.localeCompare(b.name))
                .map(
                  (a) =>
                    html`<option value=${a.area_id} ?selected=${decision.area_id === a.area_id}>
                      ${a.name}
                    </option>`,
                )}
            </select>`
          : nothing}
      </div>
      ${p.needs_decision && decision
        ? html`<select
            aria-label="What to do with ${p.name}"
            @change=${(ev: Event) =>
              this._decide(p.plant_id, {
                ...decision,
                action: (ev.target as HTMLSelectElement).value as Decision["action"],
              })}
          >
            ${p.state === "changed"
              ? html`<option value="skip" ?selected=${decision.action === "skip"}>
                    Keep current
                  </option>
                  <option value="restore" ?selected=${decision.action === "restore"}>
                    Replace with backup${without}
                  </option>`
              : html`<option value="restore" ?selected=${decision.action === "restore"}>
                    Restore${without}
                  </option>
                  <option value="skip" ?selected=${decision.action === "skip"}>Skip</option>`}
          </select>`
        : nothing}
    </li>`;
  }

  private _decide(plantId: string, decision: Decision): void {
    this._decisions = { ...this._decisions, [plantId]: decision };
  }

  private _bulk(action: Decision["action"]): void {
    const next = { ...this._decisions };
    for (const p of this._review!.plants) {
      if (p.needs_decision) next[p.plant_id] = { ...next[p.plant_id], action };
    }
    this._decisions = next;
  }

  /** Plants that would be added back or replaced (a deleted room needs a new one). */
  private _restoreCount(): number {
    return this._review!.plants.filter((p) => {
      const d = this._decisions[p.plant_id];
      return d?.action === "restore" && (!p.area_missing || d.area_id);
    }).length;
  }

  private async _restore(): Promise<void> {
    this._busy = true;
    this._error = undefined;
    try {
      this._result = await this.hass.callWS<RestoreResult>({
        type: "plantsistant/backups/restore",
        backup_id: this._review!.backup.id,
        decisions: this._decisions,
      });
    } catch (err: any) {
      this._error = err?.message ?? String(err);
    } finally {
      this._busy = false;
    }
  }

  private _renderResult(): TemplateResult {
    const r = this._result!;
    const line = (names: string[], what: string) =>
      names.length
        ? html`<li><b>${what}:</b> ${names.join(", ")}</li>`
        : nothing;
    return html`
      <div class="head">
        <h2 id="backups-title">Done</h2>
      </div>
      <ul class="result">
        ${line(r.restored, "Added back")} ${line(r.replaced, "Replaced")}
        ${line(r.skipped, "Left as they are")}
      </ul>
      <p class="hint">
        Changed your mind? Your plants from just before this restore are in Backups as
        "Before a restore".
      </p>
      <div class="foot">
        <span class="spacer"></span>
        <button class="primary" @click=${this._close}>Close</button>
      </div>
    `;
  }

  private _close(): void {
    this.renderRoot.querySelector<HTMLDialogElement>("dialog")?.close();
    this.dispatchEvent(new CustomEvent("closed", { bubbles: true, composed: true }));
  }

  static styles = css`
    dialog {
      border: none;
      padding: 0;
      border-radius: 16px;
      width: min(580px, calc(100vw - 32px));
      max-height: calc(100vh - 32px);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.3);
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.45);
    }
    .body {
      padding: 20px;
    }
    .head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
    }
    h2 {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 500;
    }
    .hint {
      color: var(--secondary-text-color);
      margin: 8px 0 12px;
    }
    button,
    label.file {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    button.primary,
    button.text,
    label.file {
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
    button[disabled] {
      opacity: 0.5;
      cursor: default;
    }
    button.text,
    label.file {
      background: none;
      border: none;
      color: var(--primary-color);
    }
    label.file input {
      display: none;
    }
    button.icon {
      background: none;
      border: none;
      padding: 4px;
      color: var(--secondary-text-color);
      --mdc-icon-size: 20px;
    }
    .actions,
    .bulk,
    .foot {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .bulk {
      margin-bottom: 10px;
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
    .chip {
      border-radius: 16px;
      padding: 4px 12px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: none;
    }
    .foot {
      margin-top: 16px;
    }
    .spacer {
      flex: 1;
    }
    .safe {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: var(--secondary-text-color);
      font-size: 0.85rem;
      --mdc-icon-size: 18px;
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    ul.list,
    ul.review {
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      border-radius: 12px;
      overflow: hidden;
    }
    ul.list li,
    ul.review li {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }
    ul.list li:first-child,
    ul.review li:first-child {
      border-top: none;
    }
    ul.review li > ha-icon {
      --mdc-icon-size: 20px;
      align-self: flex-start;
      margin-top: 1px;
    }
    ul.review li.ok > ha-icon {
      color: var(--success-color, #43a047);
    }
    ul.review li.warn {
      background: color-mix(in srgb, var(--warning-color, #ffa600) 12%, transparent);
    }
    ul.review li.warn > ha-icon {
      color: var(--warning-color, #ffa600);
    }
    ul.review li.more {
      justify-content: space-between;
      color: var(--secondary-text-color);
    }
    .what {
      flex: 1;
      min-width: 0;
    }
    .when,
    .name {
      font-weight: 500;
    }
    .room,
    .sub {
      color: var(--secondary-text-color);
      font-weight: 400;
      font-size: 0.9rem;
    }
    .issue {
      font-size: 0.85rem;
      color: var(--warning-color, #b26a00);
      overflow-wrap: anywhere;
    }
    select {
      font: inherit;
      padding: 4px 8px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      margin-top: 4px;
    }
    ul.result li {
      padding: 4px 0;
    }
    .notice {
      margin-top: 10px;
      color: var(--success-color, #43a047);
    }
    .error {
      margin-top: 10px;
      color: var(--error-color, #db4437);
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "plantsistant-backups": PlantsistantBackups;
  }
}
