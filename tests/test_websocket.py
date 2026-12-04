"""Websocket API: the subentry spike (PLAN Phase 0.5).

Proves the dashboard card can create plant subentries, including as a non-admin user.
"""

from __future__ import annotations

from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.plantsistant.const import DOMAIN
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar
from homeassistant.setup import async_setup_component

from .helpers import assert_plant, plants


async def test_create_plant_as_non_admin(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
) -> None:
    """A non-admin user can add a plant from the card."""
    client = await hass_ws_client(hass, hass_read_only_access_token)
    await client.send_json_auto_id(
        {"type": "plantsistant/plant/create", "name": "Basil", "area_id": office.id}
    )
    msg = await client.receive_json()
    assert msg["success"], msg
    await hass.async_block_till_done()

    [plant] = plants(hass, hub.entry_id)
    assert msg["result"] == {
        "plant_id": plant.subentry_id,
        "name": "Basil",
        "area_id": office.id,
    }
    assert_plant(hass, plant, "Basil", office.id)

    await client.send_json_auto_id({"type": "plantsistant/plants/list"})
    msg = await client.receive_json()
    assert msg["success"]
    assert msg["result"] == [{"plant_id": plant.subentry_id, "name": "Basil", "area_id": office.id}]


async def test_create_plant_invalid(
    hass: HomeAssistant, hub: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    """Invalid input returns the validation key as the error code."""
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": "plantsistant/plant/create", "name": "Basil", "area_id": "nope"}
    )
    msg = await client.receive_json()
    assert not msg["success"]
    assert msg["error"]["code"] == "area_not_found"
    assert plants(hass, hub.entry_id) == []


async def test_commands_without_hub(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator
) -> None:
    """Without a loaded hub the commands answer `not_set_up`."""
    assert await async_setup_component(hass, DOMAIN, {})
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "plantsistant/plants/list"})
    msg = await client.receive_json()
    assert not msg["success"]
    assert msg["error"]["code"] == "not_set_up"
