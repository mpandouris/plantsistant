# Plantsistant: specification (draft)

Plantsistant is a Home Assistant custom integration for looking after house plants. It is built to be
**shared**: it assumes nothing about which sensors, to-do system or notification setup someone has.
You create plants, link **any** HA entities to them as their sensors, start from a **preset**, and
Plantsistant tells you when a plant needs care (and how much water to give) through whatever channel you
connect.

- Domain: `plantsistant` (Home Assistant → Plant Assistant)
- Distribution: **goal is a release on the Home Assistant Marketplace**, plus HACS for HA versions
  before the Marketplace (2026.11). Public GitHub repo; development builds ship as GitHub pre-releases (Marketplace "Include pre-releases").
- Minimum HA: decided in PLAN.md (target: the same compatibility matrix as HomeQuest)

---

## 1. Goals

1. **Easy for everyone in the home.** "+ Add plant" → name, room, sensors, preset → done. No YAML,
   no species-name spelling rules, and no screens for sensors the plant doesn't have.
2. **Works with any hardware.** Any HA entity that measures something a plant cares about can be
   linked, from any integration (ZHA, Zigbee2MQTT, BLE, ESPHome, Ecowitt, FYTA, template sensors…).
   A plant can take each measurement from a different device, and a sensor can be shared where that
   makes sense (one room thermometer for every plant in the room).
3. **Presets that are copied, not linked.** Picking a preset copies its values into the plant. Editing
   the plant never changes the preset, and editing a preset never changes existing plants (unless
   the user chooses "re-apply preset").
4. **Actionable care.** Each alert tells you *what* to do and *how much* ("Water the Monstera in the
   Office, about 300 ml"). It is sent to the to-do list, phones or events the user picks, and
   cleared automatically once the plant has been watered.
5. **Useful without sensors.** A plant with no sensors still gets interval-based care reminders.
6. Publishable quality: config flow, translations, tests, hassfest and the Marketplace repo check passing.

## 2. Non-goals

- Controlling irrigation hardware (valves, pumps). Plantsistant fires events and exposes entities, and
  users wire those to their own irrigation through automations. (A later "irrigation adapter" is
  possible, see §13.)
- Being a plant encyclopaedia. Presets hold care values, not botany.
- Plant identification from photos.

---

## 3. Concepts

| Concept | What it is |
|---|---|
| **Metric** | A kind of measurement: soil moisture, light, air temperature… Defined in a built-in registry (§4). |
| **Source** | An HA entity linked to a plant for one metric. A plant can have 0..n sources per metric. |
| **Plant** | Name, area (required), optional photo and pot info, its sources, its own copy of limits and care routines. One HA device per plant. |
| **Preset** | A reusable template: limits per metric, care routines and a watering amount rule. Comes from a layered library (§6). |
| **Care routine** | Something to do for the plant: water, fertilise, mist, rotate, repot. It is triggered by a sensor, by an interval, or by both. |
| **Care task** | One due instance of a routine ("Water the Monstera, about 300 ml"). Sent to every **task backend** the user has turned on (§8). |

---

## 4. Metric registry

Built-in and versioned. Each metric declares how to recognise a suitable entity, its canonical unit,
its limit types, and whether a source can be shared between plants.

| Metric | Matches entities with | Canonical unit | Limits | Sharing by default |
|---|---|---|---|---|
| `soil_moisture` | `device_class: moisture`, or unit `%` with "soil" or "moisture" in its name | % | min, max | **exclusive** |
| `soil_temperature` | `device_class: temperature` (user confirms it is a soil reading) | °C | min, max | exclusive |
| `soil_conductivity` | unit `µS/cm` / `mS/cm` (`device_class: conductivity` where available) | µS/cm | min, max | exclusive |
| `soil_ph` | `device_class: ph` | pH | min, max | exclusive |
| `illuminance` | `device_class: illuminance` | lx | min, max | shared |
| `ppfd` | unit `µmol/m²/s` | µmol/m²/s | min, max | shared |
| `dli` | **derived** from `illuminance` or `ppfd` (§5.5), or a source that measures it directly | mol/m²/day | min, max | shared |
| `air_temperature` | `device_class: temperature` | °C | min, max | shared |
| `air_humidity` | `device_class: humidity` | % | min, max | shared |
| `co2` | `device_class: carbon_dioxide` | ppm | max | shared |
| `water_level` | unit `%`/`mL`/`L`, or a binary_sensor `device_class: moisture` / `problem` (self-watering pots, reservoirs) | % | min | exclusive |
| `battery` | not a care metric: Plantsistant reads the battery level of each source's device automatically | % | warn below (global) | n/a |

- The user can link **any numeric sensor** to a metric through "Show all entities". The device_class
  and unit matching only decides which entities are *suggested*.
- Units are converted to the canonical unit on input and back to the user's HA unit system for
  display (°F, fl oz).
- New metrics can be added in later versions without breaking stored plants. Plants keep limits only
  for the metrics they use.

---

## 5. Sources (linking sensors)

### 5.1 Any entity, any device
A plant's sources are a map of metric → list of entities:
```json
"sources": {
  "soil_moisture":   [{ "entity_id": "sensor.monstera_soil_moisture" }],
  "air_temperature": [{ "entity_id": "sensor.office_temperature", "origin": "area" }],
  "illuminance":     [{ "entity_id": "sensor.office_window_lux" }]
}
```
That covers the "moisture from one device, light from another" case without anything special: each
metric is linked on its own.

### 5.2 Several sources for one metric
Two moisture probes in a big planter, or two light sensors either side of a plant. Each metric has an
**aggregation** setting: `mean` (default), `min`, `max`, or `first available` (use the first source that
reports, the others are backups).

### 5.3 Exclusive vs shared
- An **exclusive** metric (soil readings) can only use a source not already linked to another
  plant, so the sensor picker *hides* sources linked elsewhere. "Show sensors in use" is still there
  for edge cases, e.g. two plants in one pot.
- A **shared** metric (room light, temperature, humidity) can use the same source for any number of
  plants.

### 5.4 Room sensors from the area
When a plant is created in an area, Plantsistant suggests the area's ambient sensors for the shared
metrics:
1. The temperature and humidity sensors set in the HA area settings (needs an HA version with area
   sensor settings; verify which version added them).
2. Otherwise, entities in that area that match the metric.

These sources are stored with `"origin": "area"`. If the plant moves to another area, they are swapped
for the new area's sensors. Sources the user picked themselves are never swapped.

### 5.5 Derived metrics
- **DLI** (daily light integral, the total light a plant gets in a day) is integrated from the
  `ppfd` source, or from `illuminance` multiplied by a lux-to-PPFD factor. The factor defaults to
  sunlight (0.0185) and can be set per plant (grow LEDs differ). It resets at local midnight, and
  yesterday's value is what gets compared to the limits.
- Further derived metrics (vapour pressure deficit (VPD) from temperature and humidity, the trend of
  moisture falling per day) are calculated in the same way. They count as features, not sources.

### 5.6 Availability
If a source is `unavailable` / `unknown` for longer than a grace period (default 2 h), its metric
counts as `offline`. An offline metric **never** raises a care alert. It raises a "sensor offline"
notice instead, and so does a battery below the warning level.

---

## 6. Presets

### 6.1 Where presets come from (layered library)
| Layer | Origin | Editable |
|---|---|---|
| **Built-in** | A small curated set shipped with the integration (common house plants plus generic profiles such as "Succulent", "Tropical foliage", "Herbs", "Orchid"). Translatable names. | No (duplicate it to edit) |
| **Household** | Created by users in the UI, stored in `.storage/plantsistant.presets`. | Yes |
| **Providers** | Optional lookups, starting with OpenPlantbook (if its integration is installed). A result is imported as a Household preset. | Yes, after import |

Import and export: a single preset, or the whole Household library, as a JSON/YAML file, so people can
share preset packs (e.g. in a GitHub repo or on the forum).

### 6.2 Preset schema
```json
{
  "id": "monstera_deliciosa",
  "name": "Monstera (Swiss cheese plant)",
  "aliases": ["Monstera deliciosa", "Swiss cheese plant"],
  "icon": "mdi:leaf", "image": "/local/plantsistant/monstera.jpg",
  "limits": {
    "soil_moisture":   { "min": 30, "max": 70 },
    "air_temperature": { "min": 15, "max": 30 },
    "air_humidity":    { "min": 40 },
    "dli":             { "min": 6, "max": 20 }
  },
  "routines": [
    { "kind": "water", "trigger": "sensor_or_interval", "every_days": 7,
      "amount": { "mode": "pot_fraction", "fraction": 0.2 } },
    { "kind": "fertilise", "trigger": "interval", "every_days": 28, "months": [3,4,5,6,7,8,9] }
  ],
  "notes": "Let the top few cm dry out between waterings."
}
```
A preset may list limits for metrics a plant has no sources for. Those limits are **copied but kept
dormant** and shown only when a matching source is linked later. So linking a light sensor next month
switches on the preset's light limits without extra setup.

### 6.3 Copy semantics
- On creation the plant gets a **deep copy** of the preset, plus `preset_ref: {id, version}`.
- The plant's settings offer **"Compare to preset"** (shows the differences) and **"Re-apply preset"**
  (choose which fields).
- Deleting a preset does not affect plants that were created from it.

---

## 7. Care logic

### 7.1 Metric status
Each linked metric is `ok`, `low`, `high`, `offline` or `unknown`. A metric only counts as low/high
after it has stayed past the limit for a short time (default 30 min), and it only clears after
rising back past the limit by a margin (hysteresis: default 3 % for moisture, otherwise
metric-specific). This stops noisy sensors from triggering alerts.

### 7.2 Plant status
A single `sensor.<plant>_status`: `ok`, `needs_water`, `needs_care` (another routine is due),
`attention` (a limit outside range that isn't fixed by watering: too dark, too cold…), `sensor_issue`
or `no_sensors`. Its attributes list every problem.

### 7.3 Watering trigger
- `sensor`: due when `soil_moisture` is `low`.
- `interval`: due `every_days` after the last watering.
- `sensor_or_interval` (default): uses the sensor when its moisture source is online, and falls back
  to the interval when there is no moisture source or it is offline. A plant without sensors still
  gets reminders.

### 7.4 How much water
The amount is worked out per plant from the routine's rule:
- `fixed`: e.g. 300 ml.
- `pot_fraction`: fraction × pot volume. The pot is entered as a **size** (S/M/L/XL, mapped to
  volumes the household can change) or as an exact volume or diameter.
- `until_drain`: the text "water until it drains" (no number).

It is shown rounded ("about 300 ml") in the user's units. A moisture sensor can't measure volume, so
the amount starts as an **estimate** and is then **learned** (plants with a soil moisture sensor):
- Each watering keeps the moisture just before it and the highest moisture in the 3 hours after it,
  with the amount given. "Watered" records the suggested amount; the card then asks "How much did
  you give?" (Less / About / More / Other) to correct it. `mark_watered` also takes `amount_ml`.
- From 2 or more waterings with a known amount and a visible rise, the median rise per 100 ml is
  learned (last 10 waterings kept).
- The suggestion is then the amount that brings the soil from its current reading to the middle of
  its moisture range, kept between a quarter and three times the estimate.
- An amount the household set themselves (`fixed`) is never replaced.

### 7.5 Detecting that a plant was watered
- Automatic: moisture rises by at least X % (default 10) within Y minutes (default 60) → a `watered`
  event with `source: sensor`.
- Manual: the `button.<plant>_mark_watered` button, the card, or a tick on the care task in a to-do
  list → a `watered` event with `source: user` (and the user, when known).
- On `watered` the routine's due state clears, `last_watered` is updated, and open care tasks for that
  routine are completed or removed in every backend.

### 7.6 Snooze and quiet hours
Each plant has a snooze (e.g. "on holiday, the self-watering pot is handling it"). A global quiet-hours
window delays alerts but not task creation.

---

## 8. Output: task backends

Plantsistant **does not depend on any to-do integration**. Each care task is offered to every enabled
backend:

| Backend | What it does | Notes |
|---|---|---|
| **Events** (always on) | `plantsistant_care_due`, `plantsistant_care_cleared`, `plantsistant_watered`, `plantsistant_status_changed`, `plantsistant_sensor_issue` | Lets people build any automation (TTS, lights, irrigation). |
| **To-do list** (any `todo.*` entity) | `todo.add_item` with the title, a description (amount, area, problems) and a due date. On clear: `todo.update_item` → completed (or remove, a setting). Ticking it in the list counts as a manual "watered". | Works with Local To-do, Google Tasks, Todoist, Better ToDo… |
| **Better ToDo adapter** (if installed) | As above, plus **assignees** (all people / chosen people / round-robin), tags (`plants`, area), priority and reminder offsets. | Uses `better_todo.*` services. For a two-person household it can assign both. |
| **Notify** | Sends to chosen `notify.*` targets / mobile apps, with actionable buttons "Watered", "Snooze 1 day", "Open". Clears the notification on `watered`. | Optional. People with their own notification scripts (like `script.task_notify`) use events instead. |

Duplicate prevention: one open task per (plant, routine). Plantsistant keeps the mapping in storage and
updates the existing task (amount, due date) instead of adding a second one.

Message templates (title and description) can be changed per backend, with variables
`{plant} {area} {amount} {routine} {problems}`.

---

## 9. Entities and services

Each plant is a device in its area, with:
- `sensor.<plant>_status` (§7.2)
- one `sensor.<plant>_<metric>` per linked metric: the aggregated value, with limits and status in
  its attributes. Shown on the card and usable in automations without knowing the source entities.
- `sensor.<plant>_dli` when light is linked
- `sensor.<plant>_last_watered`, `sensor.<plant>_next_watering` (interval plants), `sensor.<plant>_water_amount`
- `number.<plant>_<metric>_min/max`: the plant's limits (disabled by default, for power users and
  automations)
- `button.<plant>_mark_watered`, `switch.<plant>_snooze` (with duration in the settings)
- `image.<plant>`: the photo, or the preset image

Services: `plantsistant.mark_watered`, `plantsistant.mark_cared` (any routine), `plantsistant.snooze`,
`plantsistant.apply_preset`, `plantsistant.export_presets`, `plantsistant.import_presets`.

---

## 10. User interface

### 10.1 One backend, two ways in
- **HA-native**: a single **Plantsistant** config entry (hub). Plants are **config subentries**, so
  "+ Add plant" appears on the integration page. Household settings and backends are in the hub's
  options. Presets have their own subentry type or editor.
- **Dashboard card** (`plantsistant-card`, served and registered by the integration): the everyday way
  in, built for partners and family. It calls the same backend through a websocket API.

Both use the same validation and storage, so a plant created in either place behaves the same.

### 10.2 "Add plant" wizard
1. **Name** and optional **photo**.
2. **Area**: required. Pre-filled when started from an area section of the card.
3. **Preset**: searchable (built-in, Household, "Look up online…"), or "Start blank".
4. **Sensors**: one row per metric, showing the metrics the *preset* cares about first, then
   "Add another measurement". Each picker shows suggested entities that are **not linked elsewhere**
   for exclusive metrics. Area sensors are suggested for shared metrics. Every row can be left empty.
5. **Limits and care**: only the metrics that have a source, pre-filled from the preset and
   editable. Watering: trigger, interval, pot size. The amount preview updates as values change.
6. Done. The plant appears on the card. Metrics without a source show no graph.

### 10.3 Plant card
- Grouped by area, with "+ Add plant" per area and overall.
- Each plant: photo, status chip, one bar per linked metric with the healthy range marked, a 24 h
  sparkline, the next care due, and a "Watered" button.
- A plant without sensors shows only its care schedule and the "Watered" button.
- Tap → details: history graphs, edit, "Compare to preset", snooze, delete.

### 10.4 Who can do what
The websocket commands for adding, editing and watering plants do **not** require admin rights, so a
non-admin household member can use the card. Hub settings (backends, templates) require admin.

---

## 11. Storage

- `.storage/plantsistant.presets`: the Household preset library.
- Plants: subentry data (name, area, sources, limits, routines, pot, `preset_ref`).
- `.storage/plantsistant.state`: last watered, routine due state, open task mappings per backend, snoozes,
  DLI accumulators, watering history (for learning amounts later). Survives restarts.
- `.storage/plantsistant.backups`: backups of all plants (see below) and the last version that ran.

### 11.1 Backups and updates

Plantsistant never throws a household's plants away, and an update never changes them destructively.

- **Backups** of every plant (settings, sensors, care history) and of the household's own plant types:
  every night at 03:00 (last 7 kept), on demand ("Back up now" on the card, or the `plantsistant.backup`
  service; last 10), before running a new version (last 5) and before a restore (last 5). A backup can
  be saved as a file and loaded again.
- **Restore is reviewed first.** For each plant in the backup the card shows what would happen: added
  back (deleted since), unchanged, or changed since. Anything in the way is listed: sensors that no
  longer exist, soil sensors now used by another plant, a room that was deleted. The household picks
  per plant (or for all at once): restore without what is missing, or skip; a changed plant is kept
  unless they choose to replace it. Plants come back under their old id, so their entities and history
  return. Plants that are not in the backup are never touched.
- **Updates:** data changes between versions are additive migrations that keep every value the
  household set. Before a new version runs, the plants are backed up as they were. New plant type
  values are never applied by themselves ("Reload config" is the household's choice).

---

## 12. Example: this household

- 10 × Third Reality Zigbee soil moisture sensors. Each one reports **soil moisture, temperature and
  battery**, with no light or conductivity. Each plant links its own sensor's moisture
  (exclusive). The sensor's temperature is linked as `soil_temperature`, or as `air_temperature`
  if the user prefers. Battery is picked up automatically.
- Office and Guest room ambient sensors are suggested for shared metrics where the area has them.
- Backends: Better ToDo adapter → **Shared Chores** (`todo.chores`), assigned to both people, tag
  `plants`. Phone pushes keep going through the existing `script.task_notify`, using `plantsistant_care_due`
  events instead of Plantsistant's notify backend, so all task notifications look and behave the same.

---

## 13. Milestones

| Version | Scope |
|---|---|
| **0.1** | Hub + plant subentries, metric registry, sources (multi-source, exclusive/shared), built-in + Household presets with copy semantics, status entities, watering by sensor/interval, events + generic to-do backend. Plants can be added through the HA-native flow. |
| **0.2** | `plantsistant-card` with the add-plant wizard and plant cards, websocket API, area-suggested sensors, Better ToDo adapter (assignees). |
| **0.3** | DLI, notify backend with actionable buttons, preset import/export, OpenPlantbook provider, re-apply/compare preset. |
| **0.4** | Further care routines (fertilise with seasons, mist, repot), learned watering amounts, translations beyond English, HA Marketplace release. |
| Later | Irrigation adapter (turn a valve/pump on for a given volume), VPD, a dashboard strategy that builds a plants view automatically. |

---

## 14. Open questions

1. **Name check.** Chosen name: Plantsistant (`plantsistant`). Confirm nothing in the HA Marketplace or on GitHub uses it before publishing.
2. **Subentries vs one entry per plant.** Subentries are cleaner (one hub, shared settings). Verify
   that the minimum HA version supports adding them programmatically (needed by the card wizard). If it
   doesn't, fall back to one config entry per plant plus a hub entry.
3. **Repo.** Separate repo (`plantsistant`) next to HomeQuest, or one monorepo for both? Separate is
   simpler for the Marketplace (one integration per repo).
4. **Built-in preset set.** Which ~20 plants and generic profiles ship in 0.1, and where the values
   come from (licence: OpenPlantbook data can't simply be bundled; write our own values).
5. **Migrating from Olen's Plant Monitor.** An importer would help adoption. Is it worth it in 0.3?
