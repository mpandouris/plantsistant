"""Metric registry and unit conversion."""

from __future__ import annotations

import pytest

from custom_components.plantsistant.metrics import (
    METRICS,
    ROOM_METRICS,
    SOIL_METRICS,
    display_unit,
    from_canonical,
    to_canonical,
)


@pytest.mark.parametrize(
    ("metric", "state", "unit", "expected"),
    [
        ("soil_moisture", "42", "%", 42.0),
        ("air_temperature", "68", "°F", 20.0),
        ("air_temperature", "293.15", "K", 20.0),
        ("soil_conductivity", "1.2", "mS/cm", 1200.0),
        ("soil_conductivity", "800", "µS/cm", 800.0),
        ("illuminance", "2.5", "klx", 2500.0),
        ("soil_ph", "6.5", None, 6.5),
        ("soil_ph", "6.5", "pH", 6.5),
    ],
)
def test_to_canonical(metric: str, state: str, unit: str | None, expected: float) -> None:
    value = to_canonical(METRICS[metric], state, unit)
    assert value == pytest.approx(expected)


@pytest.mark.parametrize(
    ("state", "unit"),
    [
        ("unavailable", "%"),
        ("unknown", "%"),
        ("", "%"),
        ("wet", "%"),
        ("nan", "%"),
        (None, "%"),
        ("40", "gallons"),
        ("40", None),  # moisture without a unit is not trusted
    ],
)
def test_to_canonical_rejects(state: str | None, unit: str | None) -> None:
    assert to_canonical(METRICS["soil_moisture"], state, unit) is None


def test_round_trip_and_display_unit() -> None:
    temp = METRICS["air_temperature"]
    assert from_canonical(temp, 15.0, "°F") == pytest.approx(59.0)
    assert display_unit(temp, "°F") == "°F"
    assert display_unit(METRICS["soil_moisture"], "°F") == "%"


def test_registry_shape() -> None:
    assert set(SOIL_METRICS) == {
        "soil_moisture",
        "soil_temperature",
        "soil_conductivity",
        "soil_ph",
    }
    assert set(ROOM_METRICS) == {"illuminance", "air_temperature", "air_humidity", "co2"}
    assert all(METRICS[m].exclusive for m in SOIL_METRICS)
    assert not any(METRICS[m].exclusive for m in ROOM_METRICS)
    assert METRICS["co2"].limits == ("max",)
