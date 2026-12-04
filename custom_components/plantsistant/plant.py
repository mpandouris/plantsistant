"""Plant data: validation and creation, shared by the config flow and the websocket API.

Both ways of adding a plant (HA's "+ Add plant" and the dashboard card) go through these
functions, so a plant is validated the same way wherever it is created.

Subentry data of a plant::

    {
      "name": "Monstera", "area_id": "office",
      "preset_ref": {"key": "builtin:monstera", "version": 1} | None,
      "sources": {"soil_moisture": [{"entity_id": "sensor.x", "origin": "user"}], ...},
      "aggregation": {"soil_moisture": "mean"},          # only metrics with >1 source
      "limits": {"soil_moisture": {"min": 30, "max": 70}, ...},   # canonical units;
                                                         # limits without sources are dormant
      "routines": [{"kind": "water", "trigger": ..., "every_days": 7, "amount": {...}}],
      "pot": {"size": "medium"},
    }
"""

from __future__ import annotations

import copy
from types import MappingProxyType
from typing import Any

from homeassistant.config_entries import ConfigEntry, ConfigSubentry
from homeassistant.const import CONF_NAME
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er

from .compat import async_get_device_by_identifier
from .const import (
    AGGREGATIONS,
    CONF_AGGREGATION,
    CONF_AREA_ID,
    CONF_LIMITS,
    CONF_POT,
    CONF_PRESET_REF,
    CONF_ROUTINES,
    CONF_SOURCES,
    DEFAULT_AGGREGATION,
    DEFAULT_POT_SIZE,
    DOMAIN,
    ORIGIN_AREA,
    ORIGIN_USER,
    POT_SIZES,
    SUBENTRY_PLANT,
)
from .metrics import METRICS
from .presets import (
    DEFAULT_WATER_ROUTINE,
    Preset,
    PresetError,
    normalize_limits,
    normalize_routines,
)


class PlantValidationError(Exception):
    """Raised when plant input is invalid.

    `field` is the form field the error belongs to, `key` the translation key and
    `placeholders` values for the message.
    """

    def __init__(self, field: str, key: str, placeholders: dict[str, str] | None = None) -> None:
        """Initialise the error."""
        super().__init__(key)
        self.field = field
        self.key = key
        self.placeholders = placeholders or {}


@callback
def validate_basics(hass: HomeAssistant, user_input: dict[str, Any]) -> tuple[str, str]:
    """Validate name and area. Returns (name, area_id)."""
    name = str(user_input.get(CONF_NAME) or "").strip()
    if not name:
        raise PlantValidationError(CONF_NAME, "name_required")
    area_id = user_input.get(CONF_AREA_ID)
    if not area_id:
        raise PlantValidationError(CONF_AREA_ID, "area_required")
    if ar.async_get(hass).async_get_area(area_id) is None:
        raise PlantValidationError(CONF_AREA_ID, "area_not_found")
    return name, area_id


@callback
def plant_subentries(entry: ConfigEntry) -> list[ConfigSubentry]:
    """All plant subentries of the hub."""
    return [s for s in entry.subentries.values() if s.subentry_type == SUBENTRY_PLANT]


@callback
def own_entity_ids(hass: HomeAssistant, entry: ConfigEntry) -> list[str]:
    """Entities Plantsistant itself created (never offered as sources)."""
    return [
        e.entity_id for e in er.async_entries_for_config_entry(er.async_get(hass), entry.entry_id)
    ]


@callback
def exclusive_sources_in_use(
    entry: ConfigEntry, exclude_plant_id: str | None = None
) -> dict[str, str]:
    """entity_id -> plant name, for sources linked to exclusive (soil) metrics."""
    in_use: dict[str, str] = {}
    for plant in plant_subentries(entry):
        if plant.subentry_id == exclude_plant_id:
            continue
        for metric_key, sources in plant.data.get(CONF_SOURCES, {}).items():
            metric = METRICS.get(metric_key)
            if metric is None or not metric.exclusive:
                continue
            for source in sources:
                in_use[source["entity_id"]] = plant.title
    return in_use


@callback
def normalize_sources(
    hass: HomeAssistant,
    entry: ConfigEntry,
    raw: dict[str, Any],
    *,
    plant_id: str | None = None,
    suggested: dict[str, list[str]] | None = None,
) -> dict[str, list[dict[str, str]]]:
    """Validate sources {metric: [entity_id | {entity_id, origin}]}.

    Sources equal to an area suggestion get origin `area`, others `user`. Exclusive
    sources already linked to another plant are refused.
    """
    suggested = suggested or {}
    own = set(own_entity_ids(hass, entry))
    in_use = exclusive_sources_in_use(entry, exclude_plant_id=plant_id)
    sources: dict[str, list[dict[str, str]]] = {}
    for metric_key, items in raw.items():
        if (metric := METRICS.get(metric_key)) is None:
            raise PlantValidationError("base", "unknown_metric", {"metric": str(metric_key)})
        if items is None:
            continue
        if isinstance(items, str | dict):
            items = [items]
        clean: list[dict[str, str]] = []
        seen: set[str] = set()
        for item in items:
            entity_id = item.get("entity_id") if isinstance(item, dict) else item
            if not isinstance(entity_id, str) or "." not in entity_id:
                raise PlantValidationError(metric_key, "invalid_entity")
            if entity_id in seen:
                continue
            seen.add(entity_id)
            if entity_id in own:
                raise PlantValidationError(metric_key, "own_entity")
            if metric.exclusive and entity_id in in_use:
                raise PlantValidationError(
                    metric_key, "sensor_in_use", {"entity": entity_id, "plant": in_use[entity_id]}
                )
            origin = item.get("origin") if isinstance(item, dict) else None
            if origin not in (ORIGIN_USER, ORIGIN_AREA):
                origin = ORIGIN_AREA if entity_id in suggested.get(metric_key, []) else ORIGIN_USER
            clean.append({"entity_id": entity_id, "origin": origin})
        if clean:
            sources[metric_key] = clean
    return sources


def _normalize_aggregation(
    raw: dict[str, Any] | None, sources: dict[str, list[Any]]
) -> dict[str, str]:
    aggregation: dict[str, str] = {}
    for metric_key, mode in (raw or {}).items():
        if len(sources.get(metric_key, [])) < 2:
            continue
        if mode not in AGGREGATIONS:
            raise PlantValidationError(f"{metric_key}_aggregation", "invalid_aggregation")
        if mode != DEFAULT_AGGREGATION:
            aggregation[metric_key] = mode
    return aggregation


def _normalize_pot(raw: dict[str, Any] | None) -> dict[str, Any]:
    raw = raw or {}
    size = raw.get("size", DEFAULT_POT_SIZE)
    if size not in POT_SIZES:
        raise PlantValidationError("pot_size", "invalid_pot_size")
    pot: dict[str, Any] = {"size": size}
    if (volume := raw.get("volume_ml")) not in (None, ""):
        try:
            pot["volume_ml"] = float(volume)
        except (TypeError, ValueError) as err:
            raise PlantValidationError("pot_volume_ml", "invalid_pot_volume") from err
        if pot["volume_ml"] <= 0:
            raise PlantValidationError("pot_volume_ml", "invalid_pot_volume")
    return pot


@callback
def build_plant_data(
    *,
    name: str,
    area_id: str,
    sources: dict[str, list[dict[str, str]]],
    preset: Preset | None = None,
    preset_ref: dict[str, Any] | None = None,
    limits: dict[str, Any] | None = None,
    routines: list[dict[str, Any]] | None = None,
    aggregation: dict[str, Any] | None = None,
    pot: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """Assemble validated subentry data.

    Limits and routines default to a deep copy of the preset's (or blank defaults).
    `sources` must already be normalised (see `normalize_sources`).
    """
    base = preset.instantiate() if preset is not None else {}
    try:
        clean_limits = normalize_limits(limits if limits is not None else base.get("limits", {}))
        clean_routines = normalize_routines(
            routines
            if routines is not None
            else base.get("routines", [copy.deepcopy(DEFAULT_WATER_ROUTINE)])
        )
    except PresetError as err:
        field = err.detail if err.key == "min_not_below_max" else "base"
        raise PlantValidationError(field, err.key, {"detail": err.detail}) from err
    return {
        CONF_NAME: name,
        CONF_AREA_ID: area_id,
        CONF_PRESET_REF: preset_ref if preset_ref is not None else base.get("preset_ref"),
        CONF_SOURCES: sources,
        CONF_AGGREGATION: _normalize_aggregation(aggregation, sources),
        CONF_LIMITS: clean_limits,
        CONF_ROUTINES: clean_routines,
        CONF_POT: _normalize_pot(pot),
    }


@callback
def async_create_plant(
    hass: HomeAssistant, entry: ConfigEntry, data: dict[str, Any]
) -> ConfigSubentry:
    """Add a plant subentry to the hub entry. `data` must come from `build_plant_data`."""
    subentry = ConfigSubentry(
        data=MappingProxyType(data),
        subentry_type=SUBENTRY_PLANT,
        title=data[CONF_NAME],
        unique_id=None,
    )
    hass.config_entries.async_add_subentry(entry, subentry)
    return subentry


@callback
def suggest_area_sources(
    hass: HomeAssistant, entry: ConfigEntry, area_id: str, *, plant_id: str | None = None
) -> dict[str, list[str]]:
    """Suggest sources for a plant in `area_id` (SPEC §5.4).

    - Room metrics: the area's own temperature/humidity sensors (HA area settings),
      otherwise the first matching sensor in the area.
    - Soil moisture: only when exactly one unused moisture sensor is in the area; then
      that device's temperature sensor is suggested as soil temperature.
    """
    ent_reg = er.async_get(hass)
    area = ar.async_get(hass).async_get_area(area_id)
    if area is None:
        return {}
    own = set(own_entity_ids(hass, entry))
    in_use = exclusive_sources_in_use(entry, exclude_plant_id=plant_id)

    # sensors in the area: directly, or through their device
    dev_reg = dr.async_get(hass)
    in_area: dict[str, er.RegistryEntry] = {
        e.entity_id: e for e in er.async_entries_for_area(ent_reg, area_id)
    }
    for device in dr.async_entries_for_area(dev_reg, area_id):
        for e in er.async_entries_for_device(ent_reg, device.id):
            if e.area_id is None:
                in_area[e.entity_id] = e
    candidates: list[er.RegistryEntry] = sorted(
        (
            e
            for e in in_area.values()
            if e.domain == "sensor" and e.entity_id not in own and not e.disabled
        ),
        key=lambda e: e.entity_id,
    )

    def by_class(device_class: str) -> list[er.RegistryEntry]:
        return [
            c for c in candidates if (c.device_class or c.original_device_class) == device_class
        ]

    suggested: dict[str, list[str]] = {}
    area_entities = {
        "air_temperature": getattr(area, "temperature_entity_id", None),
        "air_humidity": getattr(area, "humidity_entity_id", None),
    }
    for key, metric in METRICS.items():
        if metric.group != "room":
            continue
        if area_entity := area_entities.get(key):
            suggested[key] = [area_entity]
        elif matches := [c for c in by_class(metric.device_class) if c.entity_id not in in_use]:
            suggested[key] = [matches[0].entity_id]

    moisture = [
        c for c in by_class(METRICS["soil_moisture"].device_class) if c.entity_id not in in_use
    ]
    if len(moisture) == 1:
        suggested["soil_moisture"] = [moisture[0].entity_id]
        same_device_temp = [
            c
            for c in by_class(METRICS["soil_temperature"].device_class)
            if moisture[0].device_id
            and c.device_id == moisture[0].device_id
            and c.entity_id not in in_use
        ]
        if same_device_temp:
            suggested["soil_temperature"] = [same_device_temp[0].entity_id]
            # the soil sensor's own thermometer is not the room temperature
            if suggested.get("air_temperature") == [same_device_temp[0].entity_id]:
                del suggested["air_temperature"]
    return suggested


@callback
def move_soil_sensors(
    hass: HomeAssistant,
    sources: dict[str, list[dict[str, str]]],
    *,
    old_area_id: str | None,
    new_area_id: str,
) -> None:
    """Move the plant's soil sensors to its new area.

    Soil sensors sit in the pot, so when the plant moves rooms they move with it.
    Only sensors that were in the plant's old area are moved (directly, or through
    their device), so a sensor deliberately placed elsewhere is left alone. Room
    sensors are never moved.
    """
    if not old_area_id or old_area_id == new_area_id:
        return
    ent_reg = er.async_get(hass)
    dev_reg = dr.async_get(hass)
    moved_devices: set[str] = set()
    for metric_key, items in sources.items():
        metric = METRICS.get(metric_key)
        if metric is None or not metric.exclusive:
            continue
        for item in items:
            entity = ent_reg.async_get(item["entity_id"])
            if entity is None:
                continue
            if entity.area_id == old_area_id:
                ent_reg.async_update_entity(entity.entity_id, area_id=new_area_id)
            elif (
                entity.area_id is None
                and entity.device_id
                and entity.device_id not in moved_devices
            ):
                device = dev_reg.async_get(entity.device_id)
                if device is not None and device.area_id == old_area_id:
                    dev_reg.async_update_device(device.id, area_id=new_area_id)
                    moved_devices.add(device.id)


@callback
def async_apply_area_move(
    hass: HomeAssistant,
    entry: ConfigEntry,
    plant_id: str,
    sources: dict[str, list[dict[str, str]]],
    *,
    old_area_id: str | None,
    new_area_id: str,
) -> None:
    """Move the plant's device, and its soil sensors (in the pot), to its new room."""
    if not old_area_id or old_area_id == new_area_id:
        return
    dev_reg = dr.async_get(hass)
    device = async_get_device_by_identifier(dev_reg, (DOMAIN, plant_id), entry.entry_id)
    if device is not None:
        dev_reg.async_update_device(device.id, area_id=new_area_id)
    move_soil_sensors(hass, sources, old_area_id=old_area_id, new_area_id=new_area_id)
