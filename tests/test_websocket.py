"""Websocket API used by the card (and the Phase 0 subentry spike)."""

from __future__ import annotations

from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.plantsistant.const import DOMAIN
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar
from homeassistant.setup import async_setup_component

from .helpers import SensorFactory, assert_plant, plants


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
    expected = {
        "plant_id": plant.subentry_id,
        "name": "Basil",
        "area_id": office.id,
        "preset_ref": None,
        "sources": {},
    }
    assert msg["result"] == expected
    assert_plant(hass, plant, "Basil", office.id)

    await client.send_json_auto_id({"type": "plantsistant/plants/list"})
    msg = await client.receive_json()
    assert msg["success"]
    assert msg["result"] == [expected]


async def test_create_plant_with_preset_and_area_sensors(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """The card can pass a preset and accept the room's sensor suggestions."""
    sensors = SensorFactory(hass)
    soil = sensors.device("Soil sensor", area_id=office.id)
    moisture = sensors.sensor("soil_moisture_1", "moisture", "%", 50, device=soil)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {
            "type": "plantsistant/plant/create",
            "name": "Peace lily",
            "area_id": office.id,
            "preset": "builtin:peace_lily",
            "use_area_suggestions": True,
        }
    )
    msg = await client.receive_json()
    assert msg["success"], msg
    assert msg["result"]["preset_ref"] == {"key": "builtin:peace_lily", "version": 1}
    assert msg["result"]["sources"] == {"soil_moisture": [moisture]}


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

    await client.send_json_auto_id(
        {"type": "plantsistant/plant/create", "name": "Basil", "area_id": "x", "preset": "nope"}
    )
    msg = await client.receive_json()
    assert msg["error"]["code"] == "preset_not_found"
    assert plants(hass, hub.entry_id) == []


async def test_list_presets(
    hass: HomeAssistant, hub: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    """Presets are listed with their care values."""
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "plantsistant/presets/list"})
    msg = await client.receive_json()
    assert msg["success"]
    by_key = {p["key"]: p for p in msg["result"]}
    assert by_key["builtin:basil"]["limits"]["soil_moisture"] == {"min": 40.0, "max": 75.0}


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


async def test_create_plant_refuses_used_soil_sensor(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """The card path checks soil-sensor exclusivity itself (no picker in between)."""
    moisture = SensorFactory(hass).sensor("probe", "moisture", "%", 40)
    client = await hass_ws_client(hass)
    for name in ("First", "Second"):
        await client.send_json_auto_id(
            {
                "type": "plantsistant/plant/create",
                "name": name,
                "area_id": office.id,
                "sources": {"soil_moisture": [moisture]},
            }
        )
        msg = await client.receive_json()
        await hass.async_block_till_done()
    assert not msg["success"]
    assert msg["error"]["code"] == "sensor_in_use"
    assert [p.title for p in plants(hass, hub.entry_id)] == ["First"]
