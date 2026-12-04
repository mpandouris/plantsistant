"""Test helpers."""

from __future__ import annotations

from custom_components.plantsistant.const import DOMAIN, SUBENTRY_PLANT
from homeassistant.config_entries import ConfigSubentry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr, entity_registry as er


def plants(hass: HomeAssistant, entry_id: str) -> list[ConfigSubentry]:
    """Return the plant subentries of the hub."""
    entry = hass.config_entries.async_get_entry(entry_id)
    assert entry is not None
    return [s for s in entry.subentries.values() if s.subentry_type == SUBENTRY_PLANT]


def assert_plant(hass: HomeAssistant, plant: ConfigSubentry, name: str, area_id: str) -> None:
    """Check a plant has a device in the right area and a status sensor."""
    assert plant.title == name
    dev_reg = dr.async_get(hass)
    [device] = [
        d
        for entry in hass.config_entries.async_entries(DOMAIN)
        for d in dr.async_entries_for_config_entry(dev_reg, entry.entry_id)
        if (DOMAIN, plant.subentry_id) in d.identifiers
    ]
    assert device.name == name
    assert device.area_id == area_id

    entity_id = er.async_get(hass).async_get_entity_id(
        "sensor", DOMAIN, f"{plant.subentry_id}_status"
    )
    assert entity_id is not None
    state = hass.states.get(entity_id)
    assert state is not None
    assert state.state == "no_sensors"
