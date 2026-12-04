"""Plant validation and creation, shared by the config flow and the websocket API.

Both ways of adding a plant (HA's "+ Add plant" and the dashboard card) go through
these functions, so a plant created in either place is validated the same way.
"""

from __future__ import annotations

from types import MappingProxyType
from typing import Any

from homeassistant.config_entries import ConfigEntry, ConfigSubentry
from homeassistant.const import CONF_NAME
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import area_registry as ar

from .const import CONF_AREA_ID, SUBENTRY_PLANT


class PlantValidationError(Exception):
    """Raised when plant input is invalid.

    `field` is the form field the error belongs to, `key` the translation key.
    """

    def __init__(self, field: str, key: str) -> None:
        """Initialise the error."""
        super().__init__(key)
        self.field = field
        self.key = key


@callback
def validate_plant_input(hass: HomeAssistant, user_input: dict[str, Any]) -> dict[str, Any]:
    """Validate and normalise plant input. Returns the data to store."""
    name = str(user_input.get(CONF_NAME) or "").strip()
    if not name:
        raise PlantValidationError(CONF_NAME, "name_required")

    area_id = user_input.get(CONF_AREA_ID)
    if not area_id:
        raise PlantValidationError(CONF_AREA_ID, "area_required")
    if ar.async_get(hass).async_get_area(area_id) is None:
        raise PlantValidationError(CONF_AREA_ID, "area_not_found")

    return {CONF_NAME: name, CONF_AREA_ID: area_id}


@callback
def async_create_plant(
    hass: HomeAssistant, entry: ConfigEntry, data: dict[str, Any]
) -> ConfigSubentry:
    """Add a plant subentry to the hub entry. `data` must be validated first."""
    subentry = ConfigSubentry(
        data=MappingProxyType(data),
        subentry_type=SUBENTRY_PLANT,
        title=data[CONF_NAME],
        unique_id=None,
    )
    hass.config_entries.async_add_subentry(entry, subentry)
    return subentry
