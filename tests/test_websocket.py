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
        "limits": {},
        "watering": {"trigger": "sensor_or_interval", "every_days": 7},
        "pot": {"size": "medium"},
    }
    assert {k: v for k, v in msg["result"].items() if k != "entities"} == expected
    assert_plant(hass, plant, "Basil", office.id)

    await client.send_json_auto_id({"type": "plantsistant/plants/list"})
    msg = await client.receive_json()
    assert msg["success"]
    [listed] = msg["result"]
    assert {k: v for k, v in listed.items() if k != "entities"} == expected
    # the card reads live values from these entities
    assert set(listed["entities"]) == {
        "status",
        "mark_watered",
        "last_watered",
        "next_watering",
        "water_amount",
    }
    assert listed["entities"]["status"].startswith("sensor.")
    assert listed["entities"]["mark_watered"].startswith("button.")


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


async def test_plant_form_for_the_wizard(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
) -> None:
    """The wizard gets room suggestions and what not to offer, as a non-admin."""
    sensors = SensorFactory(hass)
    used = sensors.sensor("probe_used", "moisture", "%", 40)
    soil = sensors.device("Soil sensor", area_id=office.id)
    free = sensors.sensor("probe_free", "moisture", "%", 50, device=soil)
    room = sensors.sensor("office_temp", "temperature", "°C", 21, area_id=office.id)
    client = await hass_ws_client(hass, hass_read_only_access_token)
    await client.send_json_auto_id(
        {
            "type": "plantsistant/plant/create",
            "name": "First",
            "area_id": office.id,
            "sources": {"soil_moisture": [used]},
        }
    )
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()

    await client.send_json_auto_id({"type": "plantsistant/plant/form", "area_id": office.id})
    msg = await client.receive_json()
    assert msg["success"], msg
    form = msg["result"]
    assert form["suggested"]["soil_moisture"] == [free]
    assert form["suggested"]["air_temperature"] == [room]
    metrics = {m["key"]: m for m in form["metrics"]}
    assert used in metrics["soil_moisture"]["exclude"]  # soil sensors are exclusive
    assert used not in metrics["air_temperature"]["exclude"]
    assert any(
        e.startswith("sensor.") and "first" in e for e in metrics["air_temperature"]["exclude"]
    )
    assert metrics["soil_moisture"]["device_class"] == "moisture"
    assert form["pot_sizes"]["medium"] == 1500
    assert "sensor_or_interval" in form["triggers"]


async def test_create_plant_with_watering_settings(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """The wizard's last step: pot size and watering override the preset's."""
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {
            "type": "plantsistant/plant/create",
            "name": "Spiky",
            "area_id": office.id,
            "preset": "builtin:snake_plant",
            "pot_size": "large",
            "every_days": 10,
            "trigger": "interval",
        }
    )
    msg = await client.receive_json()
    assert msg["success"], msg
    result = msg["result"]
    assert result["pot"] == {"size": "large"}
    assert result["watering"] == {"trigger": "interval", "every_days": 10}
    assert result["limits"]["soil_moisture"] == {"min": 15.0, "max": 60.0}  # from the preset
