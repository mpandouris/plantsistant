# Plantsistant: build plan

How we get from nothing to Plantsistant **released on the Home Assistant Marketplace**, working with
anyone's sensors and to-do setup.
What gets built is in [SPEC.md](SPEC.md). This file covers the **order**, the **checks** and the
**compatibility rules** every change must follow.

---

## 1. Compatibility contract

These are promises. CI enforces them, and a release that breaks one is a bug.

| Area | We support | How we keep it |
|---|---|---|
| **Home Assistant** | **2025.8.0** → current stable → dev | `hacs.json` `"homeassistant": "2025.8.0"`. CI runs tests on the minimum, stable and dev. Only public HA APIs available in 2025.8 (this includes config subentries, which arrived earlier). Anything newer goes behind a version check with a fallback. Example: area temperature/humidity sensors (SPEC §5.4) fall back to matching entities in the area. |
| **Python** | 3.13 (HA 2025.8–2025.12) and 3.14 (HA 2026.x) | CI on both. No 3.14-only syntax. `from __future__ import annotations` everywhere. |
| **Install method** | **HA Marketplace (primary release target**, HA 2026.11+). For HA 2025.8–2026.10 (no Marketplace yet) the same repo installs through HACS, the community store the Marketplace grew out of | One repo layout that both accept. `hacs.json` + GitHub release zip. Validated by `hacs/action` and `hassfest`. Marketplace listing requirements are checked at the start of Phase 4 (see there), and anything they need is added to CI as soon as it is known. |
| **Sensors** | **Any** HA entity from any integration (ZHA, Zigbee2MQTT, BLE, ESPHome, Ecowitt, FYTA, template…) | Nothing is tied to a particular integration or device. Sources are matched only by `device_class`, unit and state, with "show all entities" as an escape hatch. Units are converted on input. Fixture tests cover odd units (mS/cm, °F, klx), string states, `unknown`/`unavailable`, and sensors that report every few seconds or once every few hours. |
| **To-do / notifications** | No dependency. Any `todo.*` entity. Better ToDo 1.2+ and the HA Companion app are **optional** | `manifest.json` has no `dependencies` on them (only `after_dependencies`). Each backend is an adapter that checks what it needs at setup. If something is missing, that backend is turned off with a Repair issue. Never crash. For a generic `todo` entity, check which features it supports (`TodoListEntityFeature`) before using due dates or descriptions. |
| **HA install types** | OS, Supervised, Container, Core | No add-on/Supervisor APIs. No extra system packages. No Python requirements. |
| **Hardware** | Raspberry Pi / HA Green / x86 | Event-driven (`async_track_state_change_event` on source entities). No polling. Stores saved with `async_delay_save`. DLI accumulates on state changes, not on a timer. |
| **Frontend** | HA frontend of each supported core version. Evergreen browsers, Android WebView, iOS WKWebView | The card bundles its own Lit. HA theme variables only, with fallbacks. Works in **sections** and **masonry** views, phone width, light and dark. Card editor uses HA's public `ha-form`. |
| **Phones** | HA Companion **Android and iOS** | Notify backend sends both `clickAction` and `url`, uses `tag` to replace and clear, and only the `action`/`title` subset for buttons. |
| **Users** | Admins and **non-admin** household members | Plant-level WS commands work for non-admins. Hub settings require admin. Both are tested. |
| **Units and language** | Metric and US customary, any time zone, English at launch, translatable | Canonical units are stored, and the user's unit system is used for display. All strings are in `translations/en.json`, preset names included. DLI resets at local midnight, with DST tests. |
| **Our own data** | Every earlier Plantsistant version | Stores and config entries are versioned with migrations from day 1. Each release's tests load the previous release's fixtures. Unknown fields are kept. |
| **Uninstall** | Clean | Removing the integration removes its devices and entities. Open care tasks in to-do lists are left alone (the user's choice in the removal dialog). Household presets are offered as an export first. |

**Versioning:** SemVer. `0.x` while in development. From `1.0` on, breaking changes only in a major
version, announced one minor release earlier through a Repair issue.

---

## 2. Phases

Every phase ends with: all tests passing on the whole matrix, installed on Marinos' HA with the real
Third Reality sensors, the manual checklist done, and a tagged release.

### Phase 0: groundwork (≈1 session)
1. **Public** GitHub repo `plantsistant` with branches `main` and `dev`. Licence MIT. README marked
   "work in progress". ✅ (2026-12-04)
2. Skeleton: `custom_components/plantsistant/` with `manifest.json` (`iot_class: calculated`,
   `integration_type: hub`, `single_config_entry: true`; the version is stamped from the git tag at
   release), `hacs.json`, the hub config flow, a plant subentry flow (name + area), one status sensor
   per plant, and `translations/en.json`. `after_dependencies` (Better ToDo, mobile_app, OpenPlantbook) are
   added together with their adapters. ✅
3. Tooling: `ruff` (lint + format) + `mypy`, `pytest-homeassistant-custom-component` pinned per HA
   version (`requirements/min.txt` = HA 2025.8, `requirements_test.txt` = stable, bumped by hand; Dependabot watches only GitHub Actions since 2026-12-06),
   and a `Makefile` (`make test`, `make test-min`, `make format`, `make release-beta V=…`). Everything runs in
   Docker, so no local Python is needed. ✅
   - **Cross-version rule:** anything that differs between HA versions goes through `compat.py`. So far:
     the schema library (HA 2026.x replaced voluptuous with **probatio**, same API), and device lookup
     by identifier (`async_get_device(identifiers=…)` deprecated, removed in 2027.8).
   - HA 2025.8 test env pins `pycares<5`, because its aiodns breaks with pycares 5.
4. CI (GitHub Actions): `hassfest`, the Marketplace repo check (`hacs/action`), lint, and tests on {HA 2025.8 + py3.13, HA stable +
   py3.14, HA dev + py3.14 (allowed to fail, alerts us)}. Locally, `scripts/test.sh` runs the same tests
   in Docker (no Python install needed on the PC).
   - **When CI runs (decided 2026-12-04):** only on pull requests that are **ready for review** (drafts
     skip it; "Ready for review" starts it), plus on every release tag (the release workflow runs the
     full checks before publishing) and by hand from the Actions tab. No runs on plain pushes, no nightly.
   - **Branches (changed 2026-12-06, after v1.0.0):** `main` is the only long-lived branch. Work happens
     on short branches off `main` (`feat/…`, `fix/…`, `ci/…`), merged into `main` by PR and then
     deleted. Releases and betas are tagged on `main`. hassfest and the Marketplace check also run on
     every push to `main` and daily, because the Marketplace catalog asks for passing runs.
     Before v1.0.0: branches off `dev`, betas tagged on `dev`, releases by PR `dev` → `main`.
   - **Until the first stable release (v0.1.0), `main` is kept level with `dev`** (fast-forward after
     each beta). Reason: with no stable release, the Marketplace's "Add from a GitHub link"
     installs from the default branch (`main`) and only offers pre-releases once "beta versions" is
     turned on for the repo, which is only possible after adding it. Verified in HA 2026.11.3
     `components/marketplace/repositories/base.py`. After v0.1.0 the Marketplace uses the latest
     release, and `main` only moves on releases.
   - **Branches can be added but not installed.** Because `hacs.json` has `zip_release: true`, installing
     a branch makes the Marketplace fetch `releases/download/<branch>/plantsistant.zip`, which is a 404
     (seen on your HA, 2026-12-04). That's fine: only release builds carry the stamped version anyway. So
     the install steps are: add from link → ⋮ **Include pre-releases** → Install.
5. **Spike: subentries.** Prove the card can create a plant subentry through our WS API on HA 2025.8
   (SPEC §14 Q2), including for a non-admin user. If it can't, switch to one config entry per plant
   **before** Phase 1.
   ✅ **Answered 2026-12-04: it works** on HA 2025.8 and 2026.10. `plantsistant/plant/create` called by a
   non-admin user adds the subentry, the hub reloads, and the plant device lands in its area with its
   status sensor (`tests/test_websocket.py`). We keep **hub + plant subentries**.
6. **Release pipeline and getting it onto your HA (decided 2026-12-04: betas through the Marketplace).**
   - Pushing a tag `vX.Y.Z-beta.N` makes GitHub Actions stamp the version into `manifest.json`, zip the
     integration (`plantsistant.zip`) and publish a GitHub **pre-release**. `vX.Y.Z` (no suffix) → a normal release.
   - Your HA (2026.11+): **Marketplace → Add from a GitHub link** → `mpandouris/plantsistant` (Integration)
     → ⋮ **Include pre-releases** → Install. New betas appear under Settings → Updates. ⋮ **Install another
     version** rolls back. (HA before 2026.11 has no Marketplace: there the same steps go through HACS.)
   - Samba/SSH are not needed for deploying. Optional later: Samba to read `home-assistant.log` when
     debugging.

**Done when:** `v0.0.1-beta.1` installs on your HA through the Marketplace, the config flow creates the hub,
a plant can be added, CI is green on the whole matrix, and the subentry spike has an answer.

✅ **Phase 0 done 2026-12-04.** `v0.0.1-beta.1` installed on your HA (2026.11.3) through the Marketplace.
The hub was created, and "Spiky - Snake Plant" was added in the Living Room (a device with its status
sensor). The release run passed every check (HA 2025.8 / stable / dev, hassfest, Marketplace repo check). Open from this phase:
brand icon (shows "icon not available"), and README install steps for the Marketplace (Phase 4 docs).

### Phase 1: v0.1 plants, sources, presets, watering
| # | Work | Compatibility notes |
|---|---|---|
| 1.1 | Metric registry (SPEC §4): matchers, canonical units, conversions, exclusive/shared | Pure Python and table-tested. Adding a metric later needs no migration. |
| 1.2 | Plant subentry flow: name → area (required) → preset → sources → limits and care | Exclusive sources hide sensors in use. Steps with nothing to show are skipped. |
| 1.3 | Source engine: state tracking, aggregation (mean/min/max/first available), unit conversion, offline grace period | Fixtures for odd units and states. Offline never raises a care alert. |
| 1.4 | Presets: built-in set (~20, our own values) + Household store, deep copy into plants, dormant limits | `plantsistant.presets` store `version: 1` |
| 1.5 | Status logic: debounce and hysteresis, plant status, watering trigger (sensor / interval / both), amount rules | Pure functions, unit-tested without HA |
| 1.6 | Watering detection (moisture rise) + `mark_watered` button and service | Tested with recorded traces from the Third Reality sensors |
| 1.7 | Entities (SPEC §9) with stable `unique_id`s (subentry id + key) | Renaming a plant never creates duplicates |
| 1.8 | Backends: events (always) + generic `todo` (add / update / complete, no duplicates, a tick counts as watered) | Checks the to-do entity's supported features |

**Manual checklist:** add a plant with no sensors, with one Third Reality sensor, and with soil from one
sensor and air temperature from a room sensor. Pull the battery (→ sensor issue, no water alert). Let the
soil dry (→ one task in Shared Chores). Water it (→ task completed by itself). Tick the task in the
to-do list (→ counted as watered).

### Phase 2: v0.2 card + Better ToDo adapter
- `plantsistant-card`: area groups, plant tiles, add-plant wizard (SPEC §10.2), details page.
- WS API (non-admin for plant actions), area-suggested sensors, swapping area sensors when a plant moves.
- Better ToDo adapter: assignees (all / chosen / round-robin), tags, priority, reminder offsets.
- Your household: Shared Chores, both of you assigned. `script.task_notify` triggered from `plantsistant_care_due`.
- **Manual checklist:** your partner adds a plant on her phone without help, and the result is written down.

### Phase 3: v0.3 light, notifications, sharing presets
- DLI (lux or PPFD), lux-to-PPFD factor per plant.
- Notify backend with "Watered" / "Snooze" / "Open" buttons.
- Preset import/export (JSON/YAML), OpenPlantbook provider, "Compare to preset" and "Re-apply preset".

### Phase 4: v0.4 → 1.0 release on the HA Marketplace
- More care routines (fertilise with seasons, mist, repot), learned watering amounts.
- **Marketplace readiness:** read the current Marketplace listing and review requirements (they're new,
  so check the docs at the time, don't go by memory). Turn them into a checklist here, and close every
  item (metadata, brand icon/logo, docs, screenshots, quality checks, review notes).
- English docs with screenshots, brand icon, CHANGELOG, example preset pack.
- GitHub repo topics (`home-assistant`, `hacs`, `hacs-integration`, `plants`…), then remove the
  `brands topics` ignores from `.github/workflows/validate.yml`.
- Find out whether the Marketplace has a beta channel. If it does, use it for the pre-releases.
- Install through Marketplace "Add from link" on your HA as the final check.
- **Submit to the HA Marketplace** (you send it, since it goes out under your account). Send the
  `hacs/default` PR at the same time, so users on HA before 2026.11 can install it too.

---

## 3. Test matrix

| | HA 2025.8 / py3.13 | HA stable / py3.14 | HA dev / py3.14 |
|---|---|---|---|
| Unit (metrics, units, status, hysteresis, amounts, DLI/DST) | ✅ required | ✅ required | ⚠️ alert |
| Integration (flows, sources, backends with fake todo / Better ToDo) | ✅ required | ✅ required | ⚠️ alert |
| hassfest + Marketplace repo check | ✅ required | ✅ required | — |
| Storage migration fixtures | ✅ required | ✅ required | — |
| Manual on your HA (Third Reality ×10, Android ×2) | per phase | | |

## 4. Release checklist (every version)
1. CHANGELOG entry (with any **breaking** or **migration** notes at the top).
2. `manifest.json` version bumped. `hacs.json` minimum HA checked.
3. CI green on the whole matrix.
4. Installed over the previous version on your HA. Restart. Plants, limits and open tasks still intact.
5. Tag and publish the release (zip asset).

## 5. Decisions
- ✅ 2026-12-04: repo public from day one; development builds reach your HA as Marketplace pre-releases (§2 Phase 0.6).
- Open: which plants go in the built-in preset set (SPEC §14 Q4). This can wait until Phase 1.4.
