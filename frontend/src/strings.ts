// English UI strings (translations come later, SPEC §14).

export const METRIC_LABELS: Record<string, string> = {
  soil_moisture: "Soil moisture",
  soil_temperature: "Soil temperature",
  soil_conductivity: "Fertility",
  soil_ph: "Soil pH",
  illuminance: "Light",
  air_temperature: "Room temperature",
  air_humidity: "Air humidity",
  co2: "CO₂",
};

export const STATUS_LABELS: Record<string, string> = {
  ok: "OK",
  needs_water: "Needs water",
  needs_care: "Needs care",
  attention: "Needs attention",
  sensor_issue: "Sensor issue",
  no_sensors: "No sensors",
  unknown: "Waiting for readings",
  unavailable: "Unavailable",
};

export const POT_LABELS: Record<string, string> = {
  small: "Small (about 0.5 L)",
  medium: "Medium (about 1.5 L)",
  large: "Large (about 4 L)",
  xl: "Extra large (about 10 L)",
};

export const TRIGGER_LABELS: Record<string, string> = {
  sensor_or_interval: "Sensor, or the interval when there is no reading",
  sensor: "Only the moisture sensor",
  interval: "Only the interval",
};

export const ERRORS: Record<string, string> = {
  name_required: "Give the plant a name.",
  area_required: "Choose the room the plant is in.",
  area_not_found: "That room no longer exists. Choose another one.",
  sensor_in_use: "That soil sensor is already used by another plant.",
  own_entity: "That is one of Plantsistant's own sensors. Pick the original sensor.",
  preset_not_found: "That plant type no longer exists.",
  plant_not_found: "That plant no longer exists.",
  not_set_up: "Plantsistant is not set up yet (Settings → Devices & services).",
};

export const FIELD_LABELS: Record<string, string> = {
  name: "Name",
  area_id: "Room",
  preset: "Preset",
  show_all: "Show all sensors",
  pot_size: "Pot size",
  trigger: "When to water",
  every_days: "Water every",
  amount_ml: "Water amount (empty = estimate from the pot)",
  ...Object.fromEntries(
    Object.entries(METRIC_LABELS).flatMap(([k, v]) => [
      [`${k}_min`, `${v}: minimum`],
      [`${k}_max`, `${v}: maximum`],
    ]),
  ),
  ...METRIC_LABELS,
};
