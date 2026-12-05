"""Websocket API used by the card (and the Phase 0 subentry spike)."""

from __future__ import annotations

from typing import Any

from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.plantsistant.const import DOMAIN
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar, device_registry as dr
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
        "watering": {"trigger": "sensor_or_interval", "every_days": 7, "amount_ml": None},
        "pot": {"size": "medium"},
    }
    assert {k: v for k, v in msg["result"].items() if k != "entities"} == expected
    assert_plant(hass, plant, "Basil", office.id)

    await client.send_json_auto_id({"type": "plantsistant/plants/list"})
    msg = await client.receive_json()
    assert msg["success"]
    [listed] = msg["result"]
    assert {
        k: v for k, v in listed.items() if k not in ("entities", "plant_type", "batteries")
    } == expected
    assert listed["batteries"] == []
    assert listed["plant_type"] is None  # created without a plant type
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
    assert msg["result"]["preset_ref"] == {"key": "builtin:peace_lily", "version": 3}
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
    assert result["watering"] == {"trigger": "interval", "every_days": 10, "amount_ml": None}
    assert result["limits"]["soil_moisture"] == {"min": 8.0, "max": 40.0}  # from the preset


async def _create(client: Any, **fields: Any) -> dict[str, Any]:
    await client.send_json_auto_id({"type": "plantsistant/plant/create", **fields})
    msg = await client.receive_json()
    assert msg["success"], msg
    return msg["result"]


async def _send(client: Any, **fields: Any) -> dict[str, Any]:
    await client.send_json_auto_id(fields)
    result: dict[str, Any] = await client.receive_json()
    return result


async def test_update_plant_from_card(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
) -> None:
    """Rename, move rooms and swap the soil sensor, as a non-admin; limits are kept."""
    sensors = SensorFactory(hass)
    soil = sensors.device("Soil sensor", area_id=office.id)
    probe = sensors.sensor("probe_1", "moisture", "%", 40, device=soil)
    lounge = ar.async_get(hass).async_create("Lounge")
    client = await hass_ws_client(hass, hass_read_only_access_token)
    created = await _create(
        client,
        name="Snake plant",
        area_id=office.id,
        preset="builtin:snake_plant",
        sources={"soil_moisture": [probe]},
    )
    await hass.async_block_till_done()

    msg = await _send(
        client,
        type="plantsistant/plant/update",
        plant_id=created["plant_id"],
        name="Spiky",
        area_id=lounge.id,
        pot_size="large",
        every_days=10,
    )
    assert msg["success"], msg
    await hass.async_block_till_done()

    [plant] = plants(hass, hub.entry_id)
    assert plant.title == "Spiky"
    assert plant.data["area_id"] == lounge.id
    assert plant.data["sources"]["soil_moisture"][0]["entity_id"] == probe  # kept
    assert plant.data["limits"]["soil_moisture"] == {"min": 8.0, "max": 40.0}  # kept
    assert plant.data["routines"][0]["every_days"] == 10
    assert plant.data["pot"] == {"size": "large"}
    # the plant and its soil sensor moved rooms together
    assert_plant(hass, plant, "Spiky", lounge.id, status=None)
    assert dr.async_get(hass).async_get(soil.id).area_id == lounge.id  # type: ignore[union-attr]


async def test_update_plant_type_loads_its_values(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """Choosing another plant type loads that type's limits and watering."""
    client = await hass_ws_client(hass)
    created = await _create(client, name="Mystery", area_id=office.id)
    await hass.async_block_till_done()
    msg = await _send(
        client,
        type="plantsistant/plant/update",
        plant_id=created["plant_id"],
        preset="builtin:fern",
    )
    assert msg["success"], msg
    assert msg["result"]["preset_ref"] == {"key": "builtin:fern", "version": 3}
    assert msg["result"]["limits"]["soil_moisture"] == {"min": 40.0, "max": 75.0}
    assert msg["result"]["watering"]["every_days"] == 5

    msg = await _send(client, type="plantsistant/plant/update", plant_id="nope", name="x")
    assert msg["error"]["code"] == "plant_not_found"


async def test_delete_plant_from_card(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
) -> None:
    """A non-admin can delete a plant; its device goes with it."""
    client = await hass_ws_client(hass, hass_read_only_access_token)
    created = await _create(client, name="Basil", area_id=office.id)
    await hass.async_block_till_done()
    msg = await _send(client, type="plantsistant/plant/delete", plant_id=created["plant_id"])
    assert msg["success"], msg
    await hass.async_block_till_done()
    assert plants(hass, hub.entry_id) == []
    devices = dr.async_entries_for_config_entry(dr.async_get(hass), hub.entry_id)
    assert devices == []

    msg = await _send(client, type="plantsistant/plant/delete", plant_id=created["plant_id"])
    assert msg["error"]["code"] == "plant_not_found"


async def test_tweak_limits_and_amount_from_card(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """Own limits and water amount, for this plant only; None goes back to the estimate."""
    client = await hass_ws_client(hass)
    created = await _create(
        client,
        name="Spiky",
        area_id=office.id,
        preset="builtin:snake_plant",
        limits={"soil_moisture": {"min": 20, "max": 55}},
        amount_ml=250,
    )
    await hass.async_block_till_done()
    assert created["limits"] == {"soil_moisture": {"min": 20.0, "max": 55.0}}
    assert created["watering"]["amount_ml"] == 250.0
    [plant] = plants(hass, hub.entry_id)
    assert plant.data["routines"][0]["amount"] == {"mode": "fixed", "ml": 250.0}

    msg = await _send(
        client,
        type="plantsistant/plant/update",
        plant_id=created["plant_id"],
        amount_ml=None,
        limits={"soil_moisture": {"min": 25, "max": 60}, "air_temperature": {"min": 14}},
    )
    assert msg["success"], msg
    await hass.async_block_till_done()
    [plant] = plants(hass, hub.entry_id)
    assert plant.data["routines"][0]["amount"] == {"mode": "pot_fraction", "fraction": 0.1}
    assert plant.data["limits"]["air_temperature"] == {"min": 14.0}

    # the plant type itself is untouched
    snake = hass.data[DOMAIN]["presets"].get("builtin:snake_plant")
    assert snake.limits["soil_moisture"] == {"min": 8.0, "max": 40.0}

    msg = await _send(
        client,
        type="plantsistant/plant/update",
        plant_id=created["plant_id"],
        limits={"soil_moisture": {"min": 70, "max": 40}},
    )
    assert msg["error"]["code"] == "min_not_below_max"


async def test_reload_config(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """A plant set up with older type values is offered, and can take, the new ones."""
    sensors = SensorFactory(hass)
    probe = sensors.sensor("probe", "moisture", "%", 40)
    client = await hass_ws_client(hass)
    created = await _create(
        client,
        name="Spiky",
        area_id=office.id,
        preset="builtin:snake_plant",
        sources={"soil_moisture": [probe]},
        limits={"soil_moisture": {"min": 15, "max": 60}},
        amount_ml=250,
        pot_size="large",
    )
    await hass.async_block_till_done()
    # pretend it was created from an older release of the plant types
    [plant] = plants(hass, hub.entry_id)
    hass.config_entries.async_update_subentry(
        hub, plant, data={**plant.data, "preset_ref": {"key": "builtin:snake_plant", "version": 1}}
    )
    await hass.async_block_till_done()

    msg = await _send(client, type="plantsistant/plants/list")
    [listed] = msg["result"]
    assert listed["plant_type"]["name"] == "Snake plant"
    assert listed["plant_type"]["update_available"] is True

    msg = await _send(client, type="plantsistant/plant/reload_type", plant_id=created["plant_id"])
    assert msg["success"], msg
    await hass.async_block_till_done()
    [plant] = plants(hass, hub.entry_id)
    assert plant.data["limits"]["soil_moisture"] == {"min": 8.0, "max": 40.0}  # the type's again
    assert plant.data["routines"][0]["amount"] == {"mode": "pot_fraction", "fraction": 0.1}
    assert plant.data["preset_ref"]["version"] == 3
    # kept: sensors, pot, name
    assert plant.data["sources"]["soil_moisture"][0]["entity_id"] == probe
    assert plant.data["pot"] == {"size": "large"}
    assert plant.title == "Spiky"

    msg = await _send(client, type="plantsistant/plants/list")
    assert msg["result"][0]["plant_type"]["update_available"] is False


async def test_sensor_batteries_listed(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """The battery of a plant's soil sensor device is listed (for low-battery warnings)."""
    sensors = SensorFactory(hass)
    soil = sensors.device("Soil sensor", area_id=office.id)
    probe = sensors.sensor("probe_1", "moisture", "%", 40, device=soil)
    battery = sensors.sensor("probe_1_battery", "battery", "%", 12, device=soil)
    client = await hass_ws_client(hass)
    await _create(client, name="Spiky", area_id=office.id, sources={"soil_moisture": [probe]})
    await hass.async_block_till_done()
    msg = await _send(client, type="plantsistant/plants/list")
    assert msg["result"][0]["batteries"] == [battery]
