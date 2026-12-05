"""Readings and status of plants, and the 0.0.1 -> 0.1 migration."""

from __future__ import annotations

from datetime import timedelta
from typing import Any

from freezegun.api import FrozenDateTimeFactory
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed

from custom_components.plantsistant.const import DOMAIN, HUB_TITLE, SUBENTRY_PLANT
from custom_components.plantsistant.plant import (
    async_create_plant,
    build_plant_data,
    normalize_sources,
)
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar

from .helpers import SensorFactory, assert_plant, plant_entity, plants


@pytest.fixture
def sensors(hass: HomeAssistant) -> SensorFactory:
    """Fake sensors."""
    return SensorFactory(hass)


async def _plant(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    area: ar.AreaEntry,
    sources: dict[str, list[str]],
    limits: dict[str, Any],
    aggregation: dict[str, str] | None = None,
) -> Any:
    data = build_plant_data(
        name="Test plant",
        area_id=area.id,
        sources=normalize_sources(hass, hub, sources),
        limits=limits,
        aggregation=aggregation,
    )
    async_create_plant(hass, hub, data)
    await hass.async_block_till_done()
    [plant] = plants(hass, hub.entry_id)
    return plant


def _state(hass: HomeAssistant, plant: Any, key: str) -> Any:
    entity_id = plant_entity(hass, plant, key)
    assert entity_id is not None
    state = hass.states.get(entity_id)
    assert state is not None
    return state


async def test_readings_and_status(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
) -> None:
    """Readings are converted; status follows the limits (after the debounce)."""
    moisture = sensors.sensor("probe", "moisture", "%", 45)
    temp = sensors.sensor("room", "temperature", "°F", 68)
    plant = await _plant(
        hass,
        hub,
        office,
        {"soil_moisture": [moisture], "air_temperature": [temp]},
        {"soil_moisture": {"min": 30, "max": 70}, "air_temperature": {"min": 15, "max": 28}},
    )
    assert _state(hass, plant, "status").state == "ok"
    temp_state = _state(hass, plant, "air_temperature")
    assert float(temp_state.state) == pytest.approx(20.0)
    assert temp_state.attributes["min"] == 15
    assert temp_state.attributes["sources"] == [temp]

    sensors.set(temp, 95)  # 35 °C
    await hass.async_block_till_done()
    assert _state(hass, plant, "status").state == "ok"  # not yet: debounce
    freezer.tick(timedelta(minutes=31))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    status = _state(hass, plant, "status")
    assert status.state == "attention"
    assert status.attributes["problems"][0]["metric"] == "air_temperature"
    assert status.attributes["problems"][0]["status"] == "high"

    sensors.set(moisture, 20)  # dry beats too warm
    await hass.async_block_till_done()
    freezer.tick(timedelta(minutes=31))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert _state(hass, plant, "status").state == "needs_water"
    assert _state(hass, plant, "soil_moisture").attributes["status"] == "low"


async def test_offline_after_grace(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
) -> None:
    """An unavailable source is 'unknown' for 2 h, then 'offline' (never needs_water)."""
    moisture = sensors.sensor("probe", "moisture", "%", 45)
    plant = await _plant(
        hass, hub, office, {"soil_moisture": [moisture]}, {"soil_moisture": {"min": 30}}
    )
    sensors.set(moisture, "unavailable")
    await hass.async_block_till_done()
    assert _state(hass, plant, "soil_moisture").attributes["status"] == "unknown"
    assert _state(hass, plant, "status").state == "unknown"

    freezer.tick(timedelta(hours=2, seconds=5))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert _state(hass, plant, "soil_moisture").attributes["status"] == "offline"
    assert _state(hass, plant, "status").state == "sensor_issue"

    sensors.set(moisture, 40)
    await hass.async_block_till_done()
    assert _state(hass, plant, "status").state == "ok"


@pytest.mark.parametrize(("mode", "expected"), [("mean", 40.0), ("min", 30.0), ("max", 50.0)])
async def test_aggregation(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    mode: str,
    expected: float,
) -> None:
    """Several sources for one metric are combined as configured."""
    a = sensors.sensor("probe_a", "moisture", "%", 30)
    b = sensors.sensor("probe_b", "moisture", "%", 50)
    plant = await _plant(
        hass, hub, office, {"soil_moisture": [a, b]}, {}, aggregation={"soil_moisture": mode}
    )
    assert float(_state(hass, plant, "soil_moisture").state) == expected

    sensors.set(b, "unavailable")  # the other probe keeps it going
    await hass.async_block_till_done()
    assert float(_state(hass, plant, "soil_moisture").state) == 30.0


async def test_migrate_phase0_plant(hass: HomeAssistant, office: ar.AreaEntry) -> None:
    """A plant from 0.0.1 (name and area only) gets the care fields."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title=HUB_TITLE,
        data={},
        version=1,
        minor_version=1,
        subentries_data=[
            {
                "data": {"name": "Spiky - Snake Plant", "area_id": office.id},
                "subentry_id": "spiky",
                "subentry_type": SUBENTRY_PLANT,
                "title": "Spiky - Snake Plant",
                "unique_id": None,
            }
        ],
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    assert entry.minor_version == 2
    [plant] = plants(hass, entry.entry_id)
    assert plant.data["sources"] == {}
    assert plant.data["routines"][0]["kind"] == "water"
    assert plant.data["pot"] == {"size": "medium"}
    assert_plant(hass, plant, "Spiky - Snake Plant", office.id, status="no_sensors")


async def test_darkness_is_not_a_problem(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
) -> None:
    """Night-time darkness never flags a plant; only too much light does (until DLI)."""
    lux = sensors.sensor("window_lux", "illuminance", "lx", 0)
    plant = await _plant(
        hass, hub, office, {"illuminance": [lux]}, {"illuminance": {"min": 800, "max": 10800}}
    )
    freezer.tick(timedelta(hours=3))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert _state(hass, plant, "status").state == "ok"

    sensors.set(lux, 40000)  # direct sun on a shade plant
    await hass.async_block_till_done()
    freezer.tick(timedelta(minutes=31))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert _state(hass, plant, "status").state == "attention"
