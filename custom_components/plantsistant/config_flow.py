"""Config flow for Plantsistant: one hub entry, plants as subentries."""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    ConfigSubentryFlow,
    SubentryFlowResult,
)
from homeassistant.const import CONF_NAME
from homeassistant.core import callback
from homeassistant.helpers.selector import AreaSelector, TextSelector

from .compat import vol
from .const import CONF_AREA_ID, DOMAIN, HUB_TITLE, SUBENTRY_PLANT
from .plant import PlantValidationError, validate_plant_input


class PlantsistantConfigFlow(ConfigFlow, domain=DOMAIN):
    """Set up the Plantsistant hub. Only one is allowed (manifest single_config_entry)."""

    VERSION = 1
    MINOR_VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Confirm adding the hub."""
        if user_input is not None:
            return self.async_create_entry(title=HUB_TITLE, data={})
        return self.async_show_form(step_id="user")

    @classmethod
    @callback
    def async_get_supported_subentry_types(
        cls, config_entry: ConfigEntry
    ) -> dict[str, type[ConfigSubentryFlow]]:
        """Plants are added as subentries of the hub."""
        return {SUBENTRY_PLANT: PlantSubentryFlow}


class PlantSubentryFlow(ConfigSubentryFlow):
    """Add a plant (Phase 0: name and area; sensors and presets come in Phase 1)."""

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> SubentryFlowResult:
        """Ask for the plant's name and area."""
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                data = validate_plant_input(self.hass, user_input)
            except PlantValidationError as err:
                errors[err.field] = err.key
            else:
                return self.async_create_entry(title=data[CONF_NAME], data=data)

        schema = vol.Schema(
            {
                vol.Required(CONF_NAME): TextSelector(),
                vol.Required(CONF_AREA_ID): AreaSelector(),
            }
        )
        return self.async_show_form(
            step_id="user",
            data_schema=self.add_suggested_values_to_schema(schema, user_input or {}),
            errors=errors,
        )
