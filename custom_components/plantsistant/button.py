"""Buttons for Plantsistant plants: mark as watered."""

from __future__ import annotations

from homeassistant.components.button import ButtonEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import DOMAIN
from .runtime import PlantRuntime


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Add a 'mark as watered' button for every plant."""
    runtimes: dict[str, PlantRuntime] = entry.runtime_data
    for plant_id, runtime in runtimes.items():
        async_add_entities([MarkWateredButton(plant_id, runtime)], config_subentry_id=plant_id)


class MarkWateredButton(ButtonEntity):
    """Press after watering the plant."""

    _attr_has_entity_name = True
    _attr_translation_key = "mark_watered"

    def __init__(self, plant_id: str, runtime: PlantRuntime) -> None:
        """Initialise the button."""
        self._runtime = runtime
        self._attr_unique_id = f"{plant_id}_mark_watered"
        self._attr_device_info = DeviceInfo(identifiers={(DOMAIN, plant_id)})

    async def async_press(self) -> None:
        """Record the watering, crediting the user who pressed it."""
        user_id = self._context.user_id if self._context else None
        self._runtime.async_mark_watered(source="user", user_id=user_id)
