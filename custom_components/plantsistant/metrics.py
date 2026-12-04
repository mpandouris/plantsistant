"""Metric registry (SPEC §4): the kinds of measurement a plant can have.

A metric says which entities are suggested for it (device classes), its canonical unit,
how other units convert to it, which limits it has and whether a source can be shared
between plants. Adding a metric later needs no migration: plants only store limits and
sources for the metrics they use.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from types import MappingProxyType
from typing import Final, Literal

from homeassistant.components.sensor import SensorDeviceClass
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN

# canonical = value * factor + offset
Linear = tuple[float, float]
_SAME: Final[Linear] = (1.0, 0.0)

TEMPERATURE_UNITS: Final[MappingProxyType[str, Linear]] = MappingProxyType(
    {"°C": _SAME, "°F": (5 / 9, -160 / 9), "K": (1.0, -273.15)}
)


@dataclass(frozen=True, slots=True)
class Metric:
    """A kind of measurement."""

    key: str
    group: Literal["soil", "room"]
    unit: str | None
    """Canonical unit. Values and limits are stored in it."""
    device_class: SensorDeviceClass
    """Device class used to suggest sources, and of the plant's own metric sensor."""
    units: MappingProxyType[str, Linear]
    """Accepted source units and how they convert to the canonical unit."""
    exclusive: bool
    """True: a source can only belong to one plant (soil readings)."""
    limits: tuple[str, ...] = ("min", "max")
    min_value: float = 0
    max_value: float = 100
    step: float = 1
    hysteresis: float = 0
    """Margin a reading must recover by before low/high clears (used in care logic)."""
    unitless_ok: bool = field(default=False)
    """True: a source without a unit is read as the canonical unit."""


METRICS: Final[MappingProxyType[str, Metric]] = MappingProxyType(
    {
        m.key: m
        for m in (
            Metric(
                key="soil_moisture",
                group="soil",
                unit="%",
                device_class=SensorDeviceClass.MOISTURE,
                units=MappingProxyType({"%": _SAME}),
                exclusive=True,
                hysteresis=3,
            ),
            Metric(
                key="soil_temperature",
                group="soil",
                unit="°C",
                device_class=SensorDeviceClass.TEMPERATURE,
                units=TEMPERATURE_UNITS,
                exclusive=True,
                min_value=-10,
                max_value=50,
                step=0.5,
                hysteresis=0.5,
            ),
            Metric(
                key="soil_conductivity",
                group="soil",
                unit="µS/cm",
                device_class=SensorDeviceClass.CONDUCTIVITY,
                units=MappingProxyType(
                    {"µS/cm": _SAME, "μS/cm": _SAME, "uS/cm": _SAME, "mS/cm": (1000.0, 0.0)}
                ),
                exclusive=True,
                max_value=10000,
                step=10,
                hysteresis=50,
            ),
            Metric(
                key="soil_ph",
                group="soil",
                unit=None,
                device_class=SensorDeviceClass.PH,
                units=MappingProxyType({"pH": _SAME}),
                exclusive=True,
                max_value=14,
                step=0.1,
                hysteresis=0.1,
                unitless_ok=True,
            ),
            Metric(
                key="illuminance",
                group="room",
                unit="lx",
                device_class=SensorDeviceClass.ILLUMINANCE,
                units=MappingProxyType({"lx": _SAME, "klx": (1000.0, 0.0)}),
                exclusive=False,
                max_value=200000,
                step=100,
                hysteresis=100,
            ),
            Metric(
                key="air_temperature",
                group="room",
                unit="°C",
                device_class=SensorDeviceClass.TEMPERATURE,
                units=TEMPERATURE_UNITS,
                exclusive=False,
                min_value=-10,
                max_value=50,
                step=0.5,
                hysteresis=0.5,
            ),
            Metric(
                key="air_humidity",
                group="room",
                unit="%",
                device_class=SensorDeviceClass.HUMIDITY,
                units=MappingProxyType({"%": _SAME}),
                exclusive=False,
                hysteresis=3,
            ),
            Metric(
                key="co2",
                group="room",
                unit="ppm",
                device_class=SensorDeviceClass.CO2,
                units=MappingProxyType({"ppm": _SAME}),
                exclusive=False,
                limits=("max",),
                max_value=5000,
                step=50,
                hysteresis=50,
            ),
        )
    }
)

SOIL_METRICS: Final = tuple(k for k, m in METRICS.items() if m.group == "soil")
ROOM_METRICS: Final = tuple(k for k, m in METRICS.items() if m.group == "room")


def to_canonical(metric: Metric, state: str | None, unit: str | None) -> float | None:
    """Convert a source state to the metric's canonical unit.

    Returns None for unknown/unavailable/non-numeric states and unknown units.
    """
    if state is None or state in (STATE_UNKNOWN, STATE_UNAVAILABLE, ""):
        return None
    try:
        value = float(state)
    except ValueError:
        return None
    if value != value:  # NaN
        return None
    if unit in (None, "") and (metric.unitless_ok or metric.unit is None):
        return value
    if unit is None or (conversion := metric.units.get(unit)) is None:
        return None
    factor, offset = conversion
    return value * factor + offset


def from_canonical(metric: Metric, value: float, unit: str | None) -> float:
    """Convert a canonical value to `unit` (for showing limits in the user's units)."""
    if unit is None or (conversion := metric.units.get(unit)) is None:
        return value
    factor, offset = conversion
    return (value - offset) / factor


def display_unit(metric: Metric, temperature_unit: str) -> str | None:
    """Return the unit to show limits in (HA's temperature unit, else canonical)."""
    if metric.units is TEMPERATURE_UNITS:
        return temperature_unit
    return metric.unit
