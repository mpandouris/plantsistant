"""Websocket API used by the Plantsistant card.

Plant-level commands deliberately do NOT require admin rights, so every household
member can add and look after plants (SPEC §10.4). Hub settings will require admin.
"""

from __future__ import annotations

from typing import Any

from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntry, ConfigEntryState
from homeassistant.const import CONF_NAME
from homeassistant.core import HomeAssistant, callback

from .compat import vol
from .const import CONF_AREA_ID, DOMAIN, SUBENTRY_PLANT
from .plant import PlantValidationError, async_create_plant, validate_plant_input


@callback
def async_register_websocket_commands(hass: HomeAssistant) -> None:
    """Register the websocket commands."""
    websocket_api.async_register_command(hass, ws_list_plants)
    websocket_api.async_register_command(hass, ws_create_plant)


@callback
def _get_hub(hass: HomeAssistant) -> ConfigEntry | None:
    """Return the loaded hub entry, if any."""
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED:
            return entry
    return None


@callback
def _plant_dict(subentry_id: str, title: str, data: Any) -> dict[str, Any]:
    return {"plant_id": subentry_id, "name": title, "area_id": data.get(CONF_AREA_ID)}


@websocket_api.websocket_command({vol.Required("type"): "plantsistant/plants/list"})
@callback
def ws_list_plants(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """List all plants."""
    if (entry := _get_hub(hass)) is None:
        connection.send_error(msg["id"], "not_set_up", "Plantsistant is not set up")
        return
    connection.send_result(
        msg["id"],
        [
            _plant_dict(sub.subentry_id, sub.title, sub.data)
            for sub in entry.subentries.values()
            if sub.subentry_type == SUBENTRY_PLANT
        ],
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "plantsistant/plant/create",
        vol.Required("name"): str,
        vol.Required("area_id"): str,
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
    try:
        data = validate_plant_input(hass, {CONF_NAME: msg["name"], CONF_AREA_ID: msg["area_id"]})
    except PlantValidationError as err:
        connection.send_error(msg["id"], err.key, f"Invalid {err.field}")
        return

    subentry = async_create_plant(hass, entry, data)
    connection.send_result(
        msg["id"], _plant_dict(subentry.subentry_id, subentry.title, subentry.data)
    )
