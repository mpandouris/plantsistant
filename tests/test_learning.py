"""Learned watering amounts (SPEC §7.4)."""

from __future__ import annotations

from datetime import timedelta
from typing import Any

from freezegun.api import FrozenDateTimeFactory
import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_capture_events,
    async_fire_time_changed,
)
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.plantsistant.care import (
    moisture_target,
    points_per_100ml,
    suggested_amount_ml,
)
from custom_components.plantsistant.const import DOMAIN, EVENT_WATERED
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar

from .helpers import SensorFactory, create_plant, entity_state, plant_device

LIMITS = {"soil_moisture": {"min": 20, "max": 30}}
# small pot, 20% of it: 100 ml estimated
ROUTINES = [
    {
        "kind": "water",
        "trigger": "sensor",
        "every_days": 7,
        "amount": {"mode": "pot_fraction", "fraction": 0.2},
    }
]


async def _tick(hass: HomeAssistant, freezer: FrozenDateTimeFactory, **delta: Any) -> None:
    freezer.tick(timedelta(**delta))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()


def test_learning_maths() -> None:
    """Median rise per 100 ml, from at least two waterings with a known amount."""
    assert moisture_target(LIMITS) == 25
    assert moisture_target({}) is None
    one = [{"amount_ml": 100, "before": 15, "after": 22}]
    assert points_per_100ml(one) == (None, 1)
    samples = [
        *one,
        {"amount_ml": 200, "before": 10, "after": 26},  # 8 per 100 ml
        {"amount_ml": 100, "before": 18, "after": 18.5},  # too small to count
        {"amount_ml": None, "before": 10, "after": 30},  # amount unknown
        {"amount_ml": 100, "before": 12, "after": 21},  # 9
    ]
    assert points_per_100ml(samples) == (8, 3)
    # from 19% to 25% at 8 points per 100 ml: 75 ml -> 80 ml
    assert suggested_amount_ml(100, 19, 25, 8) == 80
    # never below a quarter or above three times the estimate
    assert suggested_amount_ml(100, 24.9, 25, 8) == 30  # 25 ml, rounded up
    assert suggested_amount_ml(100, 0, 25, 1) == 300
    # nothing learned, or already moist enough: the estimate
    assert suggested_amount_ml(100, 19, 25, None) == 100
    assert suggested_amount_ml(100, 26, 25, 8) == 100


async def test_learns_from_waterings(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    freezer: FrozenDateTimeFactory,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """Two waterings with their amounts teach the plant's rise per 100 ml."""
    sensors = SensorFactory(hass)
    moisture = sensors.sensor("probe", "moisture", "%", 15)
    plant = await create_plant(
        hass,
        hub,
        office.id,
        {"soil_moisture": [moisture]},
        LIMITS,
        routines=ROUTINES,
        pot={"size": "small"},
    )
    amount = entity_state(hass, plant, "water_amount")
    assert amount.state == "100.0"
    assert amount.attributes["learned_from"] == 0
    device = plant_device(hass, plant)
    watered = async_capture_events(hass, EVENT_WATERED)

    for given, after in ((200, 31), (100, 23)):  # 8 points per 100 ml both times
        await hass.services.async_call(
            DOMAIN, "mark_watered", {"device_id": device.id}, blocking=True
        )
        # "How much did you give?" (the websocket command is tested below)
        assert hub.runtime_data[plant.subentry_id].async_set_last_amount(given)
        await _tick(hass, freezer, minutes=20)
        sensors.set(moisture, after)  # the water reaches the probe
        await _tick(hass, freezer, minutes=40)
        sensors.set(moisture, after - 1)  # settles a little: the peak is kept
        await _tick(hass, freezer, days=3)
        sensors.set(moisture, 15)  # dries out again
        await _tick(hass, freezer, hours=1)

    # the sensor saw the rises too, but they were already recorded by hand
    assert [e.data["source"] for e in watered] == ["user", "user"]
    amount = entity_state(hass, plant, "water_amount")
    assert amount.attributes["learned_from"] == 2
    assert amount.attributes["points_per_100ml"] == 8
    assert amount.attributes["last_watering"]["after"] == 23
    # from 15% to 25% at 8 points per 100 ml: 125 ml -> 130 ml
    assert amount.state == "130.0"


async def test_amount_given_when_marking(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry
) -> None:
    """The service takes the amount; without it the suggestion is assumed."""
    plant = await create_plant(hass, hub, office.id, {}, routines=ROUTINES, pot={"size": "small"})
    device = plant_device(hass, plant)
    await hass.services.async_call(
        DOMAIN, "mark_watered", {"device_id": device.id, "amount_ml": 150}, blocking=True
    )
    last = entity_state(hass, plant, "water_amount").attributes["last_watering"]
    assert (last["amount_ml"], last["assumed"]) == (150, False)

    await hass.services.async_call(DOMAIN, "mark_watered", {"device_id": device.id}, blocking=True)
    last = entity_state(hass, plant, "water_amount").attributes["last_watering"]
    assert (last["amount_ml"], last["assumed"]) == (100, True)


async def test_fixed_amount_is_kept(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry
) -> None:
    """An amount the household set themselves is never replaced by a learned one."""
    routines = [{**ROUTINES[0], "amount": {"mode": "fixed", "ml": 250}}]
    plant = await create_plant(hass, hub, office.id, {}, LIMITS, routines=routines)
    assert entity_state(hass, plant, "water_amount").state == "250.0"


@pytest.mark.parametrize("hours", [25])
async def test_amount_only_for_a_recent_watering(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    freezer: FrozenDateTimeFactory,
    hass_ws_client: WebSocketGenerator,
    hours: int,
) -> None:
    """'How much did you give?' is for the last day's watering only."""
    plant = await create_plant(hass, hub, office.id, {}, routines=ROUTINES)
    client = await hass_ws_client(hass)
    msg = {"type": "plantsistant/plant/watered_amount", "plant_id": plant.subentry_id}

    await client.send_json_auto_id({**msg, "amount_ml": 100})
    assert (await client.receive_json())["error"]["code"] == "no_recent_watering"

    await hass.services.async_call(
        DOMAIN, "mark_watered", {"device_id": plant_device(hass, plant).id}, blocking=True
    )
    await _tick(hass, freezer, hours=hours)
    await client.send_json_auto_id({**msg, "amount_ml": 100})
    assert (await client.receive_json())["error"]["code"] == "no_recent_watering"
