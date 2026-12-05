"""Care logic: debounce, hysteresis, watering due/detected, button, service, events."""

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

from custom_components.plantsistant.care import (
    METRIC_HIGH,
    METRIC_LOW,
    METRIC_OK,
    evaluate_limits,
    water_amount_ml,
)
from custom_components.plantsistant.const import (
    DOMAIN,
    EVENT_CARE_CLEARED,
    EVENT_CARE_DUE,
    EVENT_SENSOR_ISSUE,
    EVENT_STATUS_CHANGED,
    EVENT_WATERED,
)
from custom_components.plantsistant.metrics import METRICS
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import area_registry as ar, entity_registry as er

from .helpers import SensorFactory, create_plant, entity_state, plant_device

MOISTURE_LIMITS = {"soil_moisture": {"min": 30, "max": 70}}


@pytest.fixture
def sensors(hass: HomeAssistant) -> SensorFactory:
    """Fake sensors."""
    return SensorFactory(hass)


async def _tick(hass: HomeAssistant, freezer: FrozenDateTimeFactory, **delta: Any) -> None:
    freezer.tick(timedelta(**delta))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()


# --- pure maths ---------------------------------------------------------------------


@pytest.mark.parametrize(
    ("routine_amount", "pot", "expected"),
    [
        ({"mode": "pot_fraction", "fraction": 0.2}, {"size": "medium"}, 300.0),
        ({"mode": "pot_fraction", "fraction": 0.15}, {"size": "small"}, 80.0),
        ({"mode": "pot_fraction", "fraction": 0.2}, {"size": "xl"}, 2000.0),
        ({"mode": "pot_fraction", "fraction": 0.2}, {"size": "small", "volume_ml": 2600}, 500.0),
        ({"mode": "fixed", "ml": 333}, {"size": "large"}, 330.0),
        ({"mode": "until_drain"}, {"size": "large"}, None),
    ],
)
def test_water_amount(
    routine_amount: dict[str, Any], pot: dict[str, Any], expected: float | None
) -> None:
    assert water_amount_ml({"amount": routine_amount}, pot) == expected


def test_hysteresis() -> None:
    moisture = METRICS["soil_moisture"]  # margin 3
    limits = {"min": 30, "max": 70}
    assert evaluate_limits(moisture, 29, limits, METRIC_OK) == METRIC_LOW
    assert evaluate_limits(moisture, 31, limits, METRIC_OK) == METRIC_OK
    assert evaluate_limits(moisture, 31, limits, METRIC_LOW) == METRIC_LOW  # not past min + 3
    assert evaluate_limits(moisture, 33.5, limits, METRIC_LOW) == METRIC_OK
    assert evaluate_limits(moisture, 68, limits, METRIC_HIGH) == METRIC_HIGH
    assert evaluate_limits(moisture, 66, limits, METRIC_HIGH) == METRIC_OK


# --- sensor-driven watering ---------------------------------------------------------


async def test_dry_soil_after_debounce(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
) -> None:
    """Dry soil counts after 30 min and announces watering once, with the amount."""
    moisture = sensors.sensor("probe", "moisture", "%", 45)
    plant = await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, MOISTURE_LIMITS)
    due = async_capture_events(hass, EVENT_CARE_DUE)
    changed = async_capture_events(hass, EVENT_STATUS_CHANGED)

    sensors.set(moisture, 20)
    await hass.async_block_till_done()
    await _tick(hass, freezer, minutes=29)
    assert entity_state(hass, plant, "status").state == "ok"
    assert not due

    await _tick(hass, freezer, minutes=2)
    status = entity_state(hass, plant, "status")
    assert status.state == "needs_water"
    assert status.attributes["due_reason"] == "sensor"
    assert len(due) == 1
    assert due[0].data == {
        "plant_id": plant.subentry_id,
        "name": "Test plant",
        "area_id": office.id,
        "routine": "water",
        "reason": "sensor",
        "amount_ml": 300.0,
    }
    assert [(e.data["old"], e.data["new"]) for e in changed] == [("ok", "needs_water")]
    assert float(entity_state(hass, plant, "water_amount").state) == 300.0
    assert entity_state(hass, plant, "next_watering").state == "unknown"  # the sensor decides

    # staying dry doesn't announce it again
    sensors.set(moisture, 19)
    await _tick(hass, freezer, hours=3)
    assert len(due) == 1


async def test_short_dip_is_ignored(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
) -> None:
    """A reading that dips below the limit for less than 30 min doesn't count."""
    moisture = sensors.sensor("probe", "moisture", "%", 45)
    plant = await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, MOISTURE_LIMITS)
    due = async_capture_events(hass, EVENT_CARE_DUE)
    sensors.set(moisture, 25)
    await _tick(hass, freezer, minutes=20)
    sensors.set(moisture, 40)
    await _tick(hass, freezer, minutes=20)
    assert entity_state(hass, plant, "status").state == "ok"
    assert not due


async def test_dry_at_startup_counts_immediately(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry, sensors: SensorFactory
) -> None:
    """No waiting at start-up: a plant that is already dry needs water right away."""
    moisture = sensors.sensor("probe", "moisture", "%", 12)
    plant = await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, MOISTURE_LIMITS)
    assert entity_state(hass, plant, "status").state == "needs_water"


async def test_recovery_needs_margin(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
) -> None:
    """A dry plant only clears once moisture is back above min + margin."""
    moisture = sensors.sensor("probe", "moisture", "%", 20)
    plant = await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, MOISTURE_LIMITS)
    cleared = async_capture_events(hass, EVENT_CARE_CLEARED)
    assert entity_state(hass, plant, "status").state == "needs_water"

    # slow rises (more than an hour apart) are not a watering
    await _tick(hass, freezer, minutes=61)
    sensors.set(moisture, 26)
    await _tick(hass, freezer, minutes=61)
    sensors.set(moisture, 31)
    await hass.async_block_till_done()
    assert entity_state(hass, plant, "status").state == "needs_water"
    await _tick(hass, freezer, minutes=61)
    sensors.set(moisture, 34)
    await hass.async_block_till_done()
    assert entity_state(hass, plant, "status").state == "ok"
    assert [e.data["reason"] for e in cleared] == ["recovered"]


async def test_watering_detected_from_moisture_rise(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
) -> None:
    """A quick rise of 10+ points counts as watered."""
    moisture = sensors.sensor("probe", "moisture", "%", 18)
    plant = await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, MOISTURE_LIMITS)
    watered = async_capture_events(hass, EVENT_WATERED)
    cleared = async_capture_events(hass, EVENT_CARE_CLEARED)

    await _tick(hass, freezer, minutes=5)
    sensors.set(moisture, 24)
    await _tick(hass, freezer, minutes=5)
    sensors.set(moisture, 46)
    await hass.async_block_till_done()

    assert [e.data["source"] for e in watered] == ["sensor"]
    assert [e.data["reason"] for e in cleared] == ["watered"]
    assert entity_state(hass, plant, "status").state == "ok"
    last = entity_state(hass, plant, "last_watered")
    assert last.state not in ("unknown", "unavailable")
    assert last.attributes["source"] == "sensor"


async def test_sensor_issue_event(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
) -> None:
    """A source offline for 2 h fires a sensor-issue event."""
    moisture = sensors.sensor("probe", "moisture", "%", 45)
    await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, MOISTURE_LIMITS)
    issues = async_capture_events(hass, EVENT_SENSOR_ISSUE)
    sensors.set(moisture, "unavailable")
    await hass.async_block_till_done()
    await _tick(hass, freezer, hours=2, seconds=5)
    assert [(e.data["metric"], e.data["entities"]) for e in issues] == [
        ("soil_moisture", [moisture])
    ]


# --- interval-driven watering -------------------------------------------------------


async def test_interval_watering_and_button(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    freezer: FrozenDateTimeFactory,
) -> None:
    """Without sensors the interval decides; the button records the watering."""
    plant = await create_plant(
        hass,
        hub,
        office.id,
        {},
        routines=[
            {
                "kind": "water",
                "trigger": "sensor_or_interval",
                "every_days": 3,
                "amount": {"mode": "fixed", "ml": 250},
            }
        ],
    )
    due = async_capture_events(hass, EVENT_CARE_DUE)
    cleared = async_capture_events(hass, EVENT_CARE_CLEARED)
    watered = async_capture_events(hass, EVENT_WATERED)
    assert entity_state(hass, plant, "status").state == "no_sensors"
    assert entity_state(hass, plant, "next_watering").state not in ("unknown", "unavailable")

    await _tick(hass, freezer, days=3, minutes=1)
    assert entity_state(hass, plant, "status").state == "needs_water"
    assert [(e.data["reason"], e.data["amount_ml"]) for e in due] == [("interval", 250.0)]

    button = er.async_get(hass).async_get_entity_id(
        "button", DOMAIN, f"{plant.subentry_id}_mark_watered"
    )
    assert button is not None
    await hass.services.async_call("button", "press", {"entity_id": button}, blocking=True)
    await hass.async_block_till_done()
    assert entity_state(hass, plant, "status").state == "no_sensors"
    assert [e.data["reason"] for e in cleared] == ["watered"]
    assert [e.data["source"] for e in watered] == ["user"]

    await _tick(hass, freezer, days=2)
    assert entity_state(hass, plant, "status").state == "no_sensors"
    await _tick(hass, freezer, days=1, minutes=1)
    assert entity_state(hass, plant, "status").state == "needs_water"
    assert len(due) == 2


async def test_interval_fallback_when_sensor_offline(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
) -> None:
    """sensor_or_interval: an offline moisture sensor hands over to the interval."""
    moisture = sensors.sensor("probe", "moisture", "%", 45)
    plant = await create_plant(
        hass,
        hub,
        office.id,
        {"soil_moisture": [moisture]},
        MOISTURE_LIMITS,
        routines=[
            {
                "kind": "water",
                "trigger": "sensor_or_interval",
                "every_days": 2,
                "amount": {"mode": "until_drain"},
            }
        ],
    )
    assert entity_state(hass, plant, "next_watering").state == "unknown"
    sensors.set(moisture, "unavailable")
    await hass.async_block_till_done()
    await _tick(hass, freezer, hours=2, seconds=5)
    assert entity_state(hass, plant, "status").state == "sensor_issue"
    assert entity_state(hass, plant, "next_watering").state not in ("unknown", "unavailable")
    await _tick(hass, freezer, days=2)
    status = entity_state(hass, plant, "status")
    assert status.state == "needs_water"
    assert status.attributes["due_reason"] == "interval"
    assert entity_state(hass, plant, "water_amount").state == "unknown"  # until it drains


async def test_sensor_only_never_falls_back(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
) -> None:
    """trigger=sensor: an offline sensor is a sensor issue, never a watering reminder."""
    moisture = sensors.sensor("probe", "moisture", "%", 45)
    plant = await create_plant(
        hass,
        hub,
        office.id,
        {"soil_moisture": [moisture]},
        MOISTURE_LIMITS,
        routines=[{"kind": "water", "trigger": "sensor", "every_days": 1}],
    )
    sensors.set(moisture, "unavailable")
    await hass.async_block_till_done()
    await _tick(hass, freezer, days=3)
    assert entity_state(hass, plant, "status").state == "sensor_issue"


# --- persistence, service -----------------------------------------------------------


async def test_no_duplicate_announcement_after_restart(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry, sensors: SensorFactory
) -> None:
    """A plant that was already due is not announced again after a reload."""
    moisture = sensors.sensor("probe", "moisture", "%", 12)
    plant = await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, MOISTURE_LIMITS)
    due = async_capture_events(hass, EVENT_CARE_DUE)
    assert entity_state(hass, plant, "status").state == "needs_water"

    assert await hass.config_entries.async_reload(hub.entry_id)
    await hass.async_block_till_done()
    assert entity_state(hass, plant, "status").state == "needs_water"
    assert not due


async def test_mark_watered_service(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    freezer: FrozenDateTimeFactory,
) -> None:
    """plantsistant.mark_watered takes plant devices and credits the caller."""
    plant = await create_plant(hass, hub, office.id, {})
    await _tick(hass, freezer, days=7, minutes=1)
    assert entity_state(hass, plant, "status").state == "needs_water"
    watered = async_capture_events(hass, EVENT_WATERED)

    device = plant_device(hass, plant)
    await hass.services.async_call(DOMAIN, "mark_watered", {"device_id": device.id}, blocking=True)
    await hass.async_block_till_done()
    assert entity_state(hass, plant, "status").state == "no_sensors"
    assert len(watered) == 1

    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "mark_watered", {"device_id": "not-a-device"}, blocking=True
        )


async def test_due_since_and_waterer_name(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
    hass_admin_user: Any,
) -> None:
    """The status shows since when water is due; a button press records the person's name."""
    hass.states.async_set(
        "person.sam", "home", {"user_id": hass_admin_user.id, "friendly_name": "Sam"}
    )
    moisture = sensors.sensor("probe", "moisture", "%", 12)
    plant = await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, MOISTURE_LIMITS)
    status = entity_state(hass, plant, "status")
    assert status.attributes["due_since"] is not None

    button = er.async_get(hass).async_get_entity_id(
        "button", DOMAIN, f"{plant.subentry_id}_mark_watered"
    )
    assert button is not None
    from homeassistant.core import Context

    await hass.services.async_call(
        "button",
        "press",
        {"entity_id": button},
        blocking=True,
        context=Context(user_id=hass_admin_user.id),
    )
    await hass.async_block_till_done()
    last = entity_state(hass, plant, "last_watered")
    assert last.attributes["by"] == "Sam"
    assert entity_state(hass, plant, "status").attributes["due_since"] is None
