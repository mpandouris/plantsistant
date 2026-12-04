"""Test helpers."""

from __future__ import annotations

from typing import Any

from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.plantsistant.const import DOMAIN, SUBENTRY_PLANT
from homeassistant.config_entries import ConfigSubentry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr, entity_registry as er


def plants(hass: HomeAssistant, entry_id: str) -> list[ConfigSubentry]:
    """Return the plant subentries of the hub."""
    entry = hass.config_entries.async_get_entry(entry_id)
    assert entry is not None
    return [s for s in entry.subentries.values() if s.subentry_type == SUBENTRY_PLANT]


def plant_device(hass: HomeAssistant, plant: ConfigSubentry) -> dr.DeviceEntry:
    """The device of a plant."""
    dev_reg = dr.async_get(hass)
    [device] = [
        d
        for entry in hass.config_entries.async_entries(DOMAIN)
        for d in dr.async_entries_for_config_entry(dev_reg, entry.entry_id)
        if (DOMAIN, plant.subentry_id) in d.identifiers
    ]
    return device


def plant_entity(hass: HomeAssistant, plant: ConfigSubentry, key: str) -> str | None:
    """Entity id of one of a plant's sensors (`status` or a metric key)."""
    return er.async_get(hass).async_get_entity_id("sensor", DOMAIN, f"{plant.subentry_id}_{key}")


def assert_plant(
    hass: HomeAssistant,
    plant: ConfigSubentry,
    name: str,
    area_id: str,
    status: str | None = "no_sensors",
) -> None:
    """Check a plant has a device in the right area and a status sensor."""
    assert plant.title == name
    device = plant_device(hass, plant)
    assert device.name == name
    assert device.area_id == area_id

    entity_id = plant_entity(hass, plant, "status")
    assert entity_id is not None
    state = hass.states.get(entity_id)
    assert state is not None
    if status is not None:
        assert state.state == status


class SensorFactory:
    """Creates fake sensors (registry entry + state) owned by a 'test' integration."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialise the factory."""
        self.hass = hass
        self.entry = MockConfigEntry(domain="test")
        self.entry.add_to_hass(hass)

    def device(self, name: str, area_id: str | None = None) -> dr.DeviceEntry:
        """A device, optionally in an area."""
        dev_reg = dr.async_get(self.hass)
        device = dev_reg.async_get_or_create(
            config_entry_id=self.entry.entry_id, identifiers={("test", name)}, name=name
        )
        if area_id:
            device = dev_reg.async_update_device(device.id, area_id=area_id) or device
        return device

    def sensor(
        self,
        object_id: str,
        device_class: str,
        unit: str | None,
        state: Any,
        *,
        device: dr.DeviceEntry | None = None,
        area_id: str | None = None,
    ) -> str:
        """A sensor with a registry entry and a state. Returns its entity id."""
        ent_reg = er.async_get(self.hass)
        entry = ent_reg.async_get_or_create(
            "sensor",
            "test",
            object_id,
            suggested_object_id=object_id,
            original_device_class=device_class,
            device_id=device.id if device else None,
            config_entry=self.entry,
        )
        if area_id:
            ent_reg.async_update_entity(entry.entity_id, area_id=area_id)
        self.set(entry.entity_id, state, unit, device_class)
        return entry.entity_id

    def set(
        self, entity_id: str, state: Any, unit: str | None = None, device_class: str | None = None
    ) -> None:
        """Change a sensor's state (keeps the unit if not given)."""
        old = self.hass.states.get(entity_id)
        attrs = dict(old.attributes) if old else {}
        if unit is not None:
            attrs["unit_of_measurement"] = unit
        if device_class is not None:
            attrs["device_class"] = device_class
        self.hass.states.async_set(entity_id, str(state), attrs)


def section_field(data_schema: Any, section_key: str | None, field: str) -> tuple[Any, Any]:
    """(marker, selector) of a field, optionally inside a section."""
    schema = data_schema.schema
    if section_key is not None:
        [sect] = [v for k, v in schema.items() if str(k) == section_key]
        schema = sect.schema.schema
    [(marker, value)] = [(k, v) for k, v in schema.items() if str(k) == field]
    return marker, value


def suggested(data_schema: Any, section_key: str | None, field: str) -> Any:
    """Suggested value of a form field."""
    marker, _ = section_field(data_schema, section_key, field)
    return (marker.description or {}).get("suggested_value")


def field_names(data_schema: Any) -> list[str]:
    """Top-level field names of a form."""
    return [str(k) for k in data_schema.schema]


async def create_plant(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    area_id: str,
    sources: dict[str, list[str]],
    limits: dict[str, Any] | None = None,
    *,
    name: str = "Test plant",
    aggregation: dict[str, str] | None = None,
    routines: list[dict[str, Any]] | None = None,
    pot: dict[str, Any] | None = None,
) -> ConfigSubentry:
    """Create a plant directly (no flow) and wait for the hub to reload."""
    from custom_components.plantsistant.plant import (
        async_create_plant,
        build_plant_data,
        normalize_sources,
    )

    data = build_plant_data(
        name=name,
        area_id=area_id,
        sources=normalize_sources(hass, hub, sources),
        limits=limits or {},
        aggregation=aggregation,
        routines=routines,
        pot=pot,
    )
    subentry = async_create_plant(hass, hub, data)
    await hass.async_block_till_done()
    return subentry


def entity_state(
    hass: HomeAssistant, plant: ConfigSubentry, key: str, domain: str = "sensor"
) -> Any:
    """State of one of a plant's entities."""
    entity_id = er.async_get(hass).async_get_entity_id(domain, DOMAIN, f"{plant.subentry_id}_{key}")
    assert entity_id is not None, key
    state = hass.states.get(entity_id)
    assert state is not None
    return state
