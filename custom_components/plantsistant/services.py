"""Services: plantsistant.mark_watered."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, ServiceCall, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv, device_registry as dr

from .compat import vol
from .const import DOMAIN, SERVICE_MARK_WATERED
from .runtime import PlantRuntime

ATTR_DEVICE_ID = "device_id"

MARK_WATERED_SCHEMA = vol.Schema(
    {vol.Required(ATTR_DEVICE_ID): vol.All(cv.ensure_list, [cv.string])}
)


@callback
def async_register_services(hass: HomeAssistant) -> None:
    """Register the integration's services."""

    @callback
    def _runtime_for_device(device_id: str) -> PlantRuntime:
        device = dr.async_get(hass).async_get(device_id)
        plant_ids = [i[1] for i in (device.identifiers if device else ()) if i[0] == DOMAIN]
        for entry in hass.config_entries.async_entries(DOMAIN):
            if entry.state is not ConfigEntryState.LOADED:
                continue
            runtimes: dict[str, PlantRuntime] = entry.runtime_data
            for plant_id in plant_ids:
                if (runtime := runtimes.get(plant_id)) is not None:
                    return runtime
        raise ServiceValidationError(
            translation_domain=DOMAIN,
            translation_key="not_a_plant",
            translation_placeholders={"device_id": device_id},
        )

    @callback
    def mark_watered(call: ServiceCall) -> None:
        runtimes = [_runtime_for_device(d) for d in call.data[ATTR_DEVICE_ID]]
        for runtime in runtimes:
            runtime.async_mark_watered(source="user", user_id=call.context.user_id)

    hass.services.async_register(
        DOMAIN, SERVICE_MARK_WATERED, mark_watered, schema=MARK_WATERED_SCHEMA
    )
