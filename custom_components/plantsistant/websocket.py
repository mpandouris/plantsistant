"""Websocket API used by the Plantsistant card.

Plant-level commands deliberately do NOT require admin rights, so every household
member can add and look after plants (SPEC §10.4). Hub settings will require admin.
"""

from __future__ import annotations

import copy
from typing import Any

from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntry, ConfigEntryState
from homeassistant.const import CONF_NAME
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er

from .backup import ACTIONS, REASON_MANUAL, BackupError, BackupManager
from .compat import vol
from .const import (
    CONF_AGGREGATION,
    CONF_AREA_ID,
    CONF_LIMITS,
    CONF_POT,
    CONF_PRESET_REF,
    CONF_ROUTINES,
    CONF_SOURCES,
    DATA_BACKUPS,
    DATA_PRESETS,
    DOMAIN,
    POT_SIZES,
)
from .metrics import METRICS
from .plant import (
    PlantValidationError,
    async_apply_area_move,
    async_create_plant,
    build_plant_data,
    exclusive_sources_in_use,
    normalize_sources,
    own_entity_ids,
    plant_subentries,
    suggest_area_sources,
    validate_basics,
)
from .presets import DEFAULT_WATER_ROUTINE, TRIGGERS, Preset, PresetLibrary


@callback
def async_register_websocket_commands(hass: HomeAssistant) -> None:
    """Register the websocket commands."""
    websocket_api.async_register_command(hass, ws_list_plants)
    websocket_api.async_register_command(hass, ws_create_plant)
    websocket_api.async_register_command(hass, ws_list_presets)
    websocket_api.async_register_command(hass, ws_plant_form)
    websocket_api.async_register_command(hass, ws_update_plant)
    websocket_api.async_register_command(hass, ws_delete_plant)
    websocket_api.async_register_command(hass, ws_reload_plant_type)
    for command in (
        ws_list_backups,
        ws_create_backup,
        ws_get_backup,
        ws_import_backup,
        ws_review_backup,
        ws_restore_backup,
        ws_watered_amount,
    ):
        websocket_api.async_register_command(hass, command)


@callback
def _get_hub(hass: HomeAssistant) -> ConfigEntry | None:
    """Return the loaded hub entry, if any."""
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED:
            return entry
    return None


def _library(hass: HomeAssistant) -> PresetLibrary:
    library: PresetLibrary = hass.data[DOMAIN][DATA_PRESETS]
    return library


@callback
def _plant_entities(hass: HomeAssistant, entry: ConfigEntry) -> dict[str, dict[str, str]]:
    """plant_id -> {key: entity_id}, keys like status, mark_watered, soil_moisture."""
    result: dict[str, dict[str, str]] = {}
    plant_ids = {p.subentry_id for p in plant_subentries(entry)}
    for reg in er.async_entries_for_config_entry(er.async_get(hass), entry.entry_id):
        plant_id, _, key = (reg.unique_id or "").partition("_")
        if plant_id in plant_ids and key:
            result.setdefault(plant_id, {})[key] = reg.entity_id
    return result


@callback
def _plant_dict(
    subentry_id: str, title: str, data: Any, entities: dict[str, str] | None = None
) -> dict[str, Any]:
    routines = data.get(CONF_ROUTINES) or [DEFAULT_WATER_ROUTINE]
    return {
        "plant_id": subentry_id,
        "name": title,
        "area_id": data.get(CONF_AREA_ID),
        "preset_ref": data.get(CONF_PRESET_REF),
        "sources": {
            metric: [s["entity_id"] for s in items]
            for metric, items in data.get(CONF_SOURCES, {}).items()
        },
        "limits": copy.deepcopy(dict(data.get(CONF_LIMITS) or {})),
        "watering": {
            "trigger": routines[0].get("trigger"),
            "every_days": routines[0].get("every_days"),
            # set when the household chose its own amount (else estimated from the pot)
            "amount_ml": (routines[0].get("amount") or {}).get("ml")
            if (routines[0].get("amount") or {}).get("mode") == "fixed"
            else None,
        },
        "pot": dict(data.get(CONF_POT) or {}),
        "entities": entities or {},
    }


@websocket_api.websocket_command({vol.Required("type"): "plantsistant/plants/list"})
@callback
def ws_list_plants(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """List all plants, with their entity ids (for the card)."""
    if (entry := _get_hub(hass)) is None:
        connection.send_error(msg["id"], "not_set_up", "Plantsistant is not set up")
        return
    entities = _plant_entities(hass, entry)
    result = []
    for plant in plant_subentries(entry):
        item = _plant_dict(
            plant.subentry_id, plant.title, plant.data, entities.get(plant.subentry_id)
        )
        item["plant_type"] = _type_status(hass, plant.data)
        item["batteries"] = _batteries(hass, plant.data)
        result.append(item)
    connection.send_result(msg["id"], result)


@callback
def _type_status(hass: HomeAssistant, data: Any) -> dict[str, Any] | None:
    """Return the plant's type, and whether newer values were released since it was set."""
    ref = data.get(CONF_PRESET_REF) or {}
    if not (preset := _library(hass).get(ref.get("key"))):
        return None
    return {
        "key": preset.key,
        "name": preset.name,
        "version": preset.version,
        "update_available": preset.version > int(ref.get("version") or 0),
    }


@websocket_api.websocket_command(
    {vol.Required("type"): "plantsistant/plant/reload_type", vol.Required("plant_id"): str}
)
@callback
def ws_reload_plant_type(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Reload config: give a plant its type's current limits and watering.

    Plantsistant never does this on its own, so a household's adjustments are never
    replaced by an update. Sensors, room, name and pot size stay as they are.
    """
    if (entry := _get_hub(hass)) is None:
        connection.send_error(msg["id"], "not_set_up", "Plantsistant is not set up")
        return
    plant_id = msg["plant_id"]
    if (subentry := entry.subentries.get(plant_id)) is None:
        connection.send_error(msg["id"], "plant_not_found", f"No plant {plant_id}")
        return
    current = dict(subentry.data)
    key = (current.get(CONF_PRESET_REF) or {}).get("key")
    if (preset := _library(hass).get(key)) is None:
        connection.send_error(msg["id"], "preset_not_found", "This plant has no plant type")
        return
    try:
        data = build_plant_data(
            name=current.get(CONF_NAME, subentry.title),
            area_id=current[CONF_AREA_ID],
            sources=copy.deepcopy(dict(current.get(CONF_SOURCES) or {})),
            preset=preset,
            aggregation=current.get(CONF_AGGREGATION),
            pot=current.get(CONF_POT),
        )
    except PlantValidationError as err:
        connection.send_error(msg["id"], err.key, f"Invalid {err.field} {err.placeholders}")
        return
    hass.config_entries.async_update_subentry(entry, subentry, data=data)
    connection.send_result(msg["id"], _plant_dict(plant_id, subentry.title, data))


@websocket_api.websocket_command({vol.Required("type"): "plantsistant/presets/list"})
@callback
def ws_list_presets(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """List presets (household first, then built-in)."""
    if _get_hub(hass) is None:
        connection.send_error(msg["id"], "not_set_up", "Plantsistant is not set up")
        return
    connection.send_result(msg["id"], [p.as_dict() for p in _library(hass).all()])


@websocket_api.websocket_command(
    {
        vol.Required("type"): "plantsistant/plant/form",
        vol.Required("area_id"): str,
        vol.Optional("plant_id"): str,
    }
)
@callback
def ws_plant_form(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Everything the card's add-plant wizard needs for the sensor step.

    Suggested sources for the area, and per metric the entities not to offer
    (Plantsistant's own, and soil sensors already used by another plant).
    """
    if (entry := _get_hub(hass)) is None:
        connection.send_error(msg["id"], "not_set_up", "Plantsistant is not set up")
        return
    plant_id = msg.get("plant_id")
    own = own_entity_ids(hass, entry)
    in_use = list(exclusive_sources_in_use(entry, exclude_plant_id=plant_id))
    connection.send_result(
        msg["id"],
        {
            "suggested": suggest_area_sources(hass, entry, msg["area_id"], plant_id=plant_id),
            "metrics": [
                {
                    "key": key,
                    "group": metric.group,
                    "device_class": metric.device_class.value,
                    "exclusive": metric.exclusive,
                    "unit": metric.unit,
                    "exclude": own + (in_use if metric.exclusive else []),
                }
                for key, metric in METRICS.items()
            ],
            "pot_sizes": dict(POT_SIZES),
            "triggers": list(TRIGGERS),
        },
    )


# Water per watering, in ml: a number overrides the pot-size estimate, None goes back to it.
AMOUNT_ML = vol.Any(None, vol.All(vol.Coerce(float), vol.Range(min=1, max=100000)))


def _apply_watering(
    routine: dict[str, Any], msg: dict[str, Any], plant_type: Preset | None
) -> None:
    """Apply the card's watering fields to `routine` (in place)."""
    if "every_days" in msg:
        routine["every_days"] = msg["every_days"]
    if "trigger" in msg:
        routine["trigger"] = msg["trigger"]
    if "amount_ml" in msg:
        if msg["amount_ml"] is None:  # back to the estimate from the pot size
            source = plant_type.routines[0] if plant_type and plant_type.routines else None
            routine["amount"] = copy.deepcopy((source or DEFAULT_WATER_ROUTINE)["amount"])
        else:
            routine["amount"] = {"mode": "fixed", "ml": float(msg["amount_ml"])}


@websocket_api.websocket_command(
    {
        vol.Required("type"): "plantsistant/plant/create",
        vol.Required("name"): str,
        vol.Required("area_id"): str,
        vol.Optional("preset"): vol.Any(str, None),
        vol.Optional("sources"): dict,
        vol.Optional("use_area_suggestions", default=False): bool,
        vol.Optional("pot_size"): vol.In(list(POT_SIZES)),
        vol.Optional("every_days"): vol.All(vol.Coerce(int), vol.Range(min=1, max=365)),
        vol.Optional("trigger"): vol.In(list(TRIGGERS)),
        vol.Optional("amount_ml"): AMOUNT_ML,
        vol.Optional("limits"): dict,
    }
)
@callback
def ws_create_plant(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Create a plant (same validation as the config subentry flow)."""
    if (entry := _get_hub(hass)) is None:
        connection.send_error(msg["id"], "not_set_up", "Plantsistant is not set up")
        return
    preset = None
    if msg.get("preset") and (preset := _library(hass).get(msg["preset"])) is None:
        connection.send_error(msg["id"], "preset_not_found", f"No preset {msg['preset']}")
        return
    try:
        name, area_id = validate_basics(
            hass, {CONF_NAME: msg["name"], CONF_AREA_ID: msg["area_id"]}
        )
        suggested = suggest_area_sources(hass, entry, area_id)
        raw_sources = msg.get("sources")
        if raw_sources is None and msg["use_area_suggestions"]:
            raw_sources = suggested
        sources = normalize_sources(hass, entry, raw_sources or {}, suggested=suggested)
        routine = copy.deepcopy(
            preset.routines[0] if preset and preset.routines else DEFAULT_WATER_ROUTINE
        )
        _apply_watering(routine, msg, preset)
        data = build_plant_data(
            name=name,
            area_id=area_id,
            sources=sources,
            preset=preset,
            limits=msg.get("limits"),
            routines=[routine],
            pot={"size": msg["pot_size"]} if "pot_size" in msg else None,
        )
    except PlantValidationError as err:
        connection.send_error(msg["id"], err.key, f"Invalid {err.field} {err.placeholders}")
        return

    subentry = async_create_plant(hass, entry, data)
    connection.send_result(
        msg["id"], _plant_dict(subentry.subentry_id, subentry.title, subentry.data)
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "plantsistant/plant/update",
        vol.Required("plant_id"): str,
        vol.Optional("name"): str,
        vol.Optional("area_id"): str,
        vol.Optional("preset"): vol.Any(str, None),
        vol.Optional("sources"): dict,
        vol.Optional("pot_size"): vol.In(list(POT_SIZES)),
        vol.Optional("every_days"): vol.All(vol.Coerce(int), vol.Range(min=1, max=365)),
        vol.Optional("trigger"): vol.In(list(TRIGGERS)),
        vol.Optional("amount_ml"): AMOUNT_ML,
        vol.Optional("limits"): dict,
    }
)
@callback
def ws_update_plant(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Edit a plant from the card. Fields left out keep their value.

    Choosing another plant type loads that type's limits and watering (like the
    Settings flow does); keeping the type keeps the plant's own adjusted limits.
    """
    if (entry := _get_hub(hass)) is None:
        connection.send_error(msg["id"], "not_set_up", "Plantsistant is not set up")
        return
    plant_id = msg["plant_id"]
    if (subentry := entry.subentries.get(plant_id)) is None:
        connection.send_error(msg["id"], "plant_not_found", f"No plant {plant_id}")
        return
    current = dict(subentry.data)
    current_key = (current.get(CONF_PRESET_REF) or {}).get("key")

    preset = None
    new_key = msg.get("preset", current_key) or None
    type_changed = new_key != current_key
    if type_changed and new_key and (preset := _library(hass).get(new_key)) is None:
        connection.send_error(msg["id"], "preset_not_found", f"No preset {new_key}")
        return
    try:
        name, area_id = validate_basics(
            hass,
            {
                CONF_NAME: msg.get("name", current.get(CONF_NAME, subentry.title)),
                CONF_AREA_ID: msg.get("area_id", current.get(CONF_AREA_ID)),
            },
        )
        if "sources" in msg:
            suggested = suggest_area_sources(hass, entry, area_id, plant_id=plant_id)
            sources = normalize_sources(
                hass, entry, msg["sources"], plant_id=plant_id, suggested=suggested
            )
        else:
            sources = copy.deepcopy(dict(current.get(CONF_SOURCES) or {}))

        if type_changed:
            base = preset.instantiate() if preset else {"limits": {}, "preset_ref": None}
            limits = base["limits"]
            routine = copy.deepcopy(
                preset.routines[0] if preset and preset.routines else DEFAULT_WATER_ROUTINE
            )
            preset_ref = base["preset_ref"]
        else:
            limits = copy.deepcopy(dict(current.get(CONF_LIMITS) or {}))
            routine = copy.deepcopy((current.get(CONF_ROUTINES) or [DEFAULT_WATER_ROUTINE])[0])
            preset_ref = current.get(CONF_PRESET_REF)
            preset = _library(hass).get(current_key)
        if "limits" in msg:
            limits = msg["limits"]
        _apply_watering(routine, msg, preset)
        pot = dict(current.get(CONF_POT) or {})
        if "pot_size" in msg:
            pot = {**pot, "size": msg["pot_size"]}
            pot.pop("volume_ml", None)  # a new size replaces an exact volume

        data = build_plant_data(
            name=name,
            area_id=area_id,
            sources=sources,
            preset_ref=preset_ref,
            limits=limits,
            routines=[routine],
            aggregation=current.get(CONF_AGGREGATION),
            pot=pot,
        )
    except PlantValidationError as err:
        connection.send_error(msg["id"], err.key, f"Invalid {err.field} {err.placeholders}")
        return

    async_apply_area_move(
        hass,
        entry,
        plant_id,
        data[CONF_SOURCES],
        old_area_id=current.get(CONF_AREA_ID),
        new_area_id=area_id,
    )
    hass.config_entries.async_update_subentry(entry, subentry, data=data, title=name)
    connection.send_result(msg["id"], _plant_dict(plant_id, name, data))


@websocket_api.websocket_command(
    {vol.Required("type"): "plantsistant/plant/delete", vol.Required("plant_id"): str}
)
@callback
def ws_delete_plant(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Delete a plant (its device, entities and any open watering task go with it)."""
    if (entry := _get_hub(hass)) is None:
        connection.send_error(msg["id"], "not_set_up", "Plantsistant is not set up")
        return
    if msg["plant_id"] not in entry.subentries:
        connection.send_error(msg["id"], "plant_not_found", f"No plant {msg['plant_id']}")
        return
    hass.config_entries.async_remove_subentry(entry, msg["plant_id"])
    connection.send_result(msg["id"])


@callback
def _batteries(hass: HomeAssistant, data: Any) -> list[str]:
    """Battery entities of the devices this plant's sensors are on (low battery warnings)."""
    ent_reg = er.async_get(hass)
    batteries: list[str] = []
    for items in (data.get(CONF_SOURCES) or {}).values():
        for item in items:
            entry = ent_reg.async_get(item["entity_id"])
            if entry is None or entry.device_id is None:
                continue
            for other in er.async_entries_for_device(ent_reg, entry.device_id):
                device_class = other.device_class or other.original_device_class
                if (
                    other.domain == "sensor"
                    and device_class == "battery"
                    and other.entity_id not in batteries
                ):
                    batteries.append(other.entity_id)
    return batteries


# --- backups (SPEC §12) -----------------------------------------------------------


def _backups(hass: HomeAssistant) -> BackupManager:
    backups: BackupManager = hass.data[DOMAIN][DATA_BACKUPS]
    return backups


@websocket_api.websocket_command({vol.Required("type"): "plantsistant/backups/list"})
@callback
def ws_list_backups(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """List backups, newest first."""
    connection.send_result(msg["id"], _backups(hass).summaries())


@websocket_api.websocket_command({vol.Required("type"): "plantsistant/backups/create"})
@websocket_api.async_response
async def ws_create_backup(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Back up all plants now ("Back up now")."""
    connection.send_result(msg["id"], await _backups(hass).async_create(REASON_MANUAL))


@websocket_api.websocket_command(
    {vol.Required("type"): "plantsistant/backups/get", vol.Required("backup_id"): str}
)
@callback
def ws_get_backup(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Return a whole backup (the card saves it as a file)."""
    try:
        connection.send_result(msg["id"], _backups(hass).get(msg["backup_id"]))
    except BackupError as err:
        connection.send_error(msg["id"], err.key, str(err))


@websocket_api.websocket_command(
    {vol.Required("type"): "plantsistant/backups/import", vol.Required("backup"): dict}
)
@websocket_api.async_response
async def ws_import_backup(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Keep an uploaded backup file, so it can be reviewed and restored."""
    try:
        connection.send_result(msg["id"], await _backups(hass).async_import(msg["backup"]))
    except BackupError as err:
        connection.send_error(msg["id"], err.key, str(err))


@websocket_api.websocket_command(
    {vol.Required("type"): "plantsistant/backups/review", vol.Required("backup_id"): str}
)
@callback
def ws_review_backup(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Return what restoring a backup would do, plant by plant (changes nothing)."""
    try:
        connection.send_result(msg["id"], _backups(hass).review(msg["backup_id"]))
    except BackupError as err:
        connection.send_error(msg["id"], err.key, str(err))


@websocket_api.websocket_command(
    {
        vol.Required("type"): "plantsistant/backups/restore",
        vol.Required("backup_id"): str,
        vol.Optional("decisions", default={}): {
            str: {
                vol.Required("action"): vol.In(list(ACTIONS)),
                vol.Optional("area_id"): vol.Any(str, None),
            }
        },
    }
)
@websocket_api.async_response
async def ws_restore_backup(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Restore the plants of a backup as decided in the review."""
    try:
        result = await _backups(hass).async_restore(msg["backup_id"], msg["decisions"])
    except BackupError as err:
        connection.send_error(msg["id"], err.key, str(err))
        return
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "plantsistant/plant/watered_amount",
        vol.Required("plant_id"): str,
        vol.Required("amount_ml"): vol.All(vol.Coerce(float), vol.Range(min=1, max=100000)),
    }
)
@callback
def ws_watered_amount(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Say how much water the plant's last watering was (it learns from it)."""
    if (entry := _get_hub(hass)) is None:
        connection.send_error(msg["id"], "not_set_up", "Plantsistant is not set up")
        return
    runtimes: dict[str, Any] = entry.runtime_data
    if (runtime := runtimes.get(msg["plant_id"])) is None:
        connection.send_error(msg["id"], "plant_not_found", f"No plant {msg['plant_id']}")
        return
    if not runtime.async_set_last_amount(msg["amount_ml"]):
        connection.send_error(msg["id"], "no_recent_watering", "No watering in the last day")
        return
    connection.send_result(msg["id"])
