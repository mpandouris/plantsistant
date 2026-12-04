"""Plantsistant: plant care for Home Assistant."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import (
    area_registry as ar,
    config_validation as cv,
    device_registry as dr,
)
from homeassistant.helpers.typing import ConfigType

from .compat import async_get_device_by_identifier
from .const import CONF_AREA_ID, DOMAIN, SUBENTRY_PLANT
from .websocket import async_register_websocket_commands

PLATFORMS: list[Platform] = [Platform.SENSOR]

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Set up the integration (websocket API is available even before the hub exists)."""
    async_register_websocket_commands(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up the hub and one device per plant."""
    _async_sync_plant_devices(hass, entry)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    # Adding, editing or removing a plant updates the entry: reload to pick it up.
    entry.async_on_unload(entry.add_update_listener(_async_update_listener))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload the hub."""
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)


async def _async_update_listener(hass: HomeAssistant, entry: ConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


@callback
def _async_sync_plant_devices(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Create a device per plant and put new ones in the plant's area.

    The area is only set when the device is first created; after that the device's
    area is the user's to change in HA's device settings.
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
