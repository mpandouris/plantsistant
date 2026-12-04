"""Per-plant runtime: follows the plant's sources and works out readings and status.

Event-driven: listens to state changes of the source entities, plus one timer for the
offline grace period. Debounce, hysteresis and watering logic come with the care-logic
milestone; for now a reading outside its limits counts immediately.
"""

from __future__ import annotations

from collections.abc import Callable, Mapping
from dataclasses import dataclass, field
from datetime import datetime
import logging
from statistics import fmean
from typing import Any

from homeassistant.const import ATTR_UNIT_OF_MEASUREMENT
from homeassistant.core import CALLBACK_TYPE, Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.helpers.event import async_call_later, async_track_state_change_event
from homeassistant.util import dt as dt_util

from .const import (
    CONF_AGGREGATION,
    CONF_LIMITS,
    CONF_SOURCES,
    DEFAULT_AGGREGATION,
    OFFLINE_GRACE,
    STATUS_ATTENTION,
    STATUS_NEEDS_WATER,
    STATUS_NO_SENSORS,
    STATUS_OK,
    STATUS_SENSOR_ISSUE,
)
from .metrics import METRICS, to_canonical

_LOGGER = logging.getLogger(__name__)

METRIC_OK = "ok"
METRIC_LOW = "low"
METRIC_HIGH = "high"
METRIC_OFFLINE = "offline"
METRIC_UNKNOWN = "unknown"


@dataclass(slots=True)
class MetricReading:
    """Current reading of one metric of a plant."""

    value: float | None = None
    status: str = METRIC_UNKNOWN
    invalid_since: datetime | None = None
    sources_ok: int = 0
    sources_total: int = 0


@dataclass(slots=True)
class PlantRuntime:
    """Live state of one plant."""

    hass: HomeAssistant
    plant_id: str
    data: Mapping[str, Any]
    readings: dict[str, MetricReading] = field(default_factory=dict)
    status: str | None = None
    _listeners: list[Callable[[], None]] = field(default_factory=list)
    _unsubs: list[CALLBACK_TYPE] = field(default_factory=list)
    _timer: CALLBACK_TYPE | None = None

    @property
    def sources(self) -> dict[str, list[dict[str, str]]]:
        """Metric -> sources."""
        return dict(self.data.get(CONF_SOURCES) or {})

    @property
    def limits(self) -> dict[str, dict[str, float]]:
        """Metric -> limits (canonical units)."""
        return dict(self.data.get(CONF_LIMITS) or {})

    @callback
    def async_start(self) -> None:
        """Start following the sources."""
        entity_ids = sorted({s["entity_id"] for items in self.sources.values() for s in items})
        if entity_ids:
            self._unsubs.append(
                async_track_state_change_event(self.hass, entity_ids, self._on_source_change)
            )
        self._evaluate()

    @callback
    def async_stop(self) -> None:
        """Stop following the sources."""
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        if self._timer:
            self._timer()
            self._timer = None

    @callback
    def async_add_listener(self, update: Callable[[], None]) -> CALLBACK_TYPE:
        """Call `update` whenever readings or status change."""
        self._listeners.append(update)

        @callback
        def remove() -> None:
            self._listeners.remove(update)

        return remove

    @callback
    def _on_source_change(self, event: Event[EventStateChangedData]) -> None:
        self._evaluate()

    @callback
    def _on_timer(self, _now: datetime) -> None:
        self._timer = None
        self._evaluate()

    @callback
    def _evaluate(self) -> None:
        now = dt_util.utcnow()
        sources = self.sources
        limits = self.limits
        aggregation = dict(self.data.get(CONF_AGGREGATION) or {})
        next_check: datetime | None = None

        for metric_key, items in sources.items():
            metric = METRICS.get(metric_key)
            if metric is None:
                continue
            reading = self.readings.setdefault(metric_key, MetricReading())
            values: list[float] = []
            for item in items:
                state = self.hass.states.get(item["entity_id"])
                value = (
                    to_canonical(
                        metric, state.state, state.attributes.get(ATTR_UNIT_OF_MEASUREMENT)
                    )
                    if state is not None
                    else None
                )
                if value is not None:
                    values.append(value)
            reading.sources_total = len(items)
            reading.sources_ok = len(values)

            if values:
                reading.invalid_since = None
                reading.value = _aggregate(values, aggregation.get(metric_key, DEFAULT_AGGREGATION))
                lim = limits.get(metric_key, {})
                if "min" in lim and reading.value < lim["min"]:
                    reading.status = METRIC_LOW
                elif "max" in lim and reading.value > lim["max"]:
                    reading.status = METRIC_HIGH
                else:
                    reading.status = METRIC_OK
                continue

            # no valid value: unknown during the grace period, then offline
            reading.value = None
            if reading.invalid_since is None:
                reading.invalid_since = now
            offline_at = reading.invalid_since + OFFLINE_GRACE
            if now >= offline_at:
                reading.status = METRIC_OFFLINE
            else:
                reading.status = METRIC_UNKNOWN
                next_check = offline_at if next_check is None else min(next_check, offline_at)

        for metric_key in [m for m in self.readings if m not in sources]:
            del self.readings[metric_key]

        self.status = self._plant_status()
        if self._timer:
            self._timer()
            self._timer = None
        if next_check is not None:
            self._timer = async_call_later(
                self.hass, max((next_check - now).total_seconds(), 0) + 1, self._on_timer
            )
        for update in list(self._listeners):
            update()

    def _plant_status(self) -> str | None:
        """Plant status (SPEC §7.2), most actionable first."""
        if not self.readings:
            return STATUS_NO_SENSORS
        statuses = {k: r.status for k, r in self.readings.items()}
        if statuses.get("soil_moisture") == METRIC_LOW:
            return STATUS_NEEDS_WATER
        if any(s in (METRIC_LOW, METRIC_HIGH) for s in statuses.values()):
            return STATUS_ATTENTION
        if any(s == METRIC_OFFLINE for s in statuses.values()):
            return STATUS_SENSOR_ISSUE
        if all(s == METRIC_UNKNOWN for s in statuses.values()):
            return None
        return STATUS_OK

    def problems(self) -> list[dict[str, Any]]:
        """Return the readings that are not ok (status sensor attributes)."""
        limits = self.limits
        return [
            {
                "metric": key,
                "status": r.status,
                "value": r.value,
                **{f"limit_{k}": v for k, v in limits.get(key, {}).items()},
            }
            for key, r in self.readings.items()
            if r.status in (METRIC_LOW, METRIC_HIGH, METRIC_OFFLINE)
        ]


def _aggregate(values: list[float], mode: str) -> float:
    if mode == "min":
        return min(values)
    if mode == "max":
        return max(values)
    if mode == "first":
        return values[0]
    return round(fmean(values), 2)
