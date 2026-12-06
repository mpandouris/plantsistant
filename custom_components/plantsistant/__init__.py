"""Plantsistant: plant care for Home Assistant."""

from __future__ import annotations

import copy
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import (
    area_registry as ar,
    config_validation as cv,
    device_registry as dr,
)
from homeassistant.helpers.start import async_at_started
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration

from .backup import BackupManager
from .card import async_register_card
from .care import CareStore
from .compat import async_get_device_by_identifier
from .const import (
    CONF_AGGREGATION,
    CONF_AREA_ID,
    CONF_LIMITS,
    CONF_POT,
    CONF_PRESET_REF,
    CONF_ROUTINES,
    CONF_SOURCES,
    DATA_BACKUPS,
    DATA_CARE_STORE,
    DATA_PRESETS,
    DEFAULT_POT_SIZE,
    DOMAIN,
    SUBENTRY_PLANT,
)
from .presets import DEFAULT_WATER_ROUTINE, PresetLibrary
from .runtime import PlantRuntime
from .services import async_register_services
from .tasks import TaskManager
from .websocket import async_register_websocket_commands

PLATFORMS: list[Platform] = [Platform.BUTTON, Platform.SENSOR]

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Set up the integration: preset library, care state, websocket API, services."""
    library = PresetLibrary(hass)
    await library.async_load()
    care_store = CareStore(hass)
    await care_store.async_load()
    version = str((await async_get_integration(hass, DOMAIN)).version or "0.0.0")
    backups = BackupManager(hass, library, care_store, version)
    await backups.async_load()
    hass.data.setdefault(DOMAIN, {}).update(
        {DATA_PRESETS: library, DATA_CARE_STORE: care_store, DATA_BACKUPS: backups}
    )
    # A new version may migrate the plants: keep a copy of them as they were first.
    await backups.async_backup_on_update()
    async_register_websocket_commands(hass)
    async_register_services(hass)
    await async_register_card(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up the hub: one device and one runtime per plant."""
    _async_sync_plant_devices(hass, entry)
    backups: BackupManager = hass.data[DOMAIN][DATA_BACKUPS]
    backups.async_start()
    entry.async_on_unload(backups.async_stop)
    care_store: CareStore = hass.data[DOMAIN][DATA_CARE_STORE]
    runtimes: dict[str, PlantRuntime] = {}
    for subentry in entry.subentries.values():
        if subentry.subentry_type != SUBENTRY_PLANT:
            continue
        runtime = PlantRuntime(hass, subentry.subentry_id, subentry.data, care_store)
        runtime.async_start()
        entry.async_on_unload(runtime.async_stop)
        runtimes[subentry.subentry_id] = runtime
    entry.runtime_data = runtimes
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    # Care tasks in the to-do list chosen in the hub options. Wait until HA has started,
    # so the list (and Better ToDo's services) exist; runs at once if already started.
    async def _start_tasks(_hass: HomeAssistant) -> None:
        tasks = TaskManager(hass, entry, runtimes, care_store)
        entry.async_on_unload(tasks.async_stop)
        await tasks.async_start()

    entry.async_on_unload(async_at_started(hass, _start_tasks))

    # Adding, editing or removing a plant (or changing options) updates the entry:
    # reload to pick it up.
    entry.async_on_unload(entry.add_update_listener(_async_update_listener))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload the hub."""
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)


async def async_migrate_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Migrate the hub entry and its plants.

    1.1 -> 1.2: plants from 0.0.1 only had name and area; add the care fields.
    """
    if entry.version > 1:
        return False  # downgrade from a future major version
    if entry.minor_version < 2:
        for subentry in list(entry.subentries.values()):
            if subentry.subentry_type != SUBENTRY_PLANT:
                continue
            hass.config_entries.async_update_subentry(
                entry, subentry, data=_with_care_defaults(dict(subentry.data))
            )
        hass.config_entries.async_update_entry(entry, minor_version=2)
    return True


def _with_care_defaults(data: dict[str, Any]) -> dict[str, Any]:
    data.setdefault(CONF_PRESET_REF, None)
    data.setdefault(CONF_SOURCES, {})
    data.setdefault(CONF_AGGREGATION, {})
    data.setdefault(CONF_LIMITS, {})
    data.setdefault(CONF_ROUTINES, [copy.deepcopy(DEFAULT_WATER_ROUTINE)])
    data.setdefault(CONF_POT, {"size": DEFAULT_POT_SIZE})
    return data


async def _async_update_listener(hass: HomeAssistant, entry: ConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


@callback
def _async_sync_plant_devices(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Create a device per plant and put new ones in the plant's area.

    The area is only set when the device is first created; after that the device's
    area is the user's to change in HA's device settings (editing the plant's area
    in Plantsistant also moves the device).
    """
    dev_reg = dr.async_get(hass)
    area_reg = ar.async_get(hass)
    for subentry in entry.subentries.values():
        if subentry.subentry_type != SUBENTRY_PLANT:
            continue
        identifier = (DOMAIN, subentry.subentry_id)
        is_new = async_get_device_by_identifier(dev_reg, identifier, entry.entry_id) is None
        device = dev_reg.async_get_or_create(
            config_entry_id=entry.entry_id,
            config_subentry_id=subentry.subentry_id,
            identifiers={identifier},
            name=subentry.title,
            manufacturer="Plantsistant",
            model="Plant",
        )
        area_id = subentry.data.get(CONF_AREA_ID)
        if is_new and area_id and area_reg.async_get_area(area_id):
            dev_reg.async_update_device(device.id, area_id=area_id)
