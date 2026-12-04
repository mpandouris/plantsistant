"""Sensors for Plantsistant plants."""

from __future__ import annotations

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.config_entries import ConfigEntry, ConfigSubentry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import DOMAIN, STATUS_NO_SENSORS, STATUS_OPTIONS, SUBENTRY_PLANT


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Add a status sensor for every plant."""
    for subentry in entry.subentries.values():
        if subentry.subentry_type != SUBENTRY_PLANT:
            continue
        async_add_entities([PlantStatusSensor(subentry)], config_subentry_id=subentry.subentry_id)


class PlantStatusSensor(SensorEntity):
    """Overall plant status (SPEC §7.2). Phase 0: always `no_sensors`."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = "status"
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = STATUS_OPTIONS

    def __init__(self, subentry: ConfigSubentry) -> None:
        """Initialise the sensor."""
        self._attr_unique_id = f"{subentry.subentry_id}_status"
        self._attr_device_info = DeviceInfo(identifiers={(DOMAIN, subentry.subentry_id)})
        self._attr_native_value = STATUS_NO_SENSORS
