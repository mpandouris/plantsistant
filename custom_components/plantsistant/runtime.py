"""Per-plant runtime: follows the plant's sources and looks after its care (SPEC §5-§8).

Event-driven: it listens to state changes of the source entities and keeps a single
timer for the next moment something can change on its own (a debounce ending, a
sensor going offline, an interval watering falling due).

- Readings: units converted, several sources combined, unknown -> offline after 2 h.
- Limits: a reading must stay out of range for DEBOUNCE before it counts (except right
  after start-up or when a sensor comes back), and must recover past a margin to clear.
- Watering: due by sensor, by interval, or by sensor with the interval as fallback.
- Watering detection: a moisture rise of WATER_RISE within WATER_RISE_WINDOW, or the
  "mark as watered" button/service.
- Events: care due / cleared, watered, status changed, sensor issue.
"""

from __future__ import annotations

from collections import deque
from collections.abc import Callable, Mapping
from dataclasses import dataclass
from datetime import datetime, timedelta
import logging
from statistics import fmean
from typing import Any

from homeassistant.const import ATTR_UNIT_OF_MEASUREMENT, CONF_NAME
from homeassistant.core import CALLBACK_TYPE, Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.helpers.event import async_call_later, async_track_state_change_event
from homeassistant.util import dt as dt_util

from .care import (
    LEARN_MAX_SAMPLES,
    METRIC_HIGH,
    METRIC_LOW,
    METRIC_OFFLINE,
    METRIC_OK,
    METRIC_UNKNOWN,
    CareStore,
    evaluate_limits,
    moisture_target,
    parse_dt,
    points_per_100ml,
    suggested_amount_ml,
    water_amount_ml,
)
from .const import (
    AMOUNT_EDIT_WINDOW,
    CONF_AGGREGATION,
    CONF_AREA_ID,
    CONF_LIMITS,
    CONF_POT,
    CONF_ROUTINES,
    CONF_SOURCES,
    DEBOUNCE,
    DEFAULT_AGGREGATION,
    EVENT_CARE_CLEARED,
    EVENT_CARE_DUE,
    EVENT_SENSOR_ISSUE,
    EVENT_STATUS_CHANGED,
    EVENT_WATERED,
    LEARN_WINDOW,
    OFFLINE_GRACE,
    STATUS_ATTENTION,
    STATUS_NEEDS_WATER,
    STATUS_NO_SENSORS,
    STATUS_OK,
    STATUS_SENSOR_ISSUE,
    WATER_RISE,
    WATER_RISE_WINDOW,
    WATERED_GRACE,
)
from .metrics import METRICS, to_canonical
from .presets import DEFAULT_WATER_ROUTINE

_LOGGER = logging.getLogger(__name__)

# re-exported for the sensor platform and tests
__all__ = [
    "METRIC_HIGH",
    "METRIC_LOW",
    "METRIC_OFFLINE",
    "METRIC_OK",
    "METRIC_UNKNOWN",
    "MetricReading",
    "PlantRuntime",
]

REASON_SENSOR = "sensor"
REASON_INTERVAL = "interval"


@dataclass(slots=True)
class MetricReading:
    """Current reading of one metric of a plant."""

    value: float | None = None
    status: str = METRIC_UNKNOWN
    """Effective status (after debounce)."""
    candidate: str | None = None
    """low/high waiting for the debounce to pass."""
    candidate_since: datetime | None = None
    invalid_since: datetime | None = None
    sources_ok: int = 0
    sources_total: int = 0


class PlantRuntime:
    """Live state and care of one plant."""

    def __init__(
        self,
        hass: HomeAssistant,
        plant_id: str,
        data: Mapping[str, Any],
        store: CareStore,
    ) -> None:
        """Initialise the runtime. Call `async_start` to begin."""
        self.hass = hass
        self.plant_id = plant_id
        self.data = data
        self.readings: dict[str, MetricReading] = {}
        self.status: str | None = None
        self.next_watering: datetime | None = None
        self._store = store
        self._care = store.plant(plant_id)
        self._listeners: list[Callable[[], None]] = []
        self._unsubs: list[CALLBACK_TYPE] = []
        self._timer: CALLBACK_TYPE | None = None
        self._moisture_window: deque[tuple[datetime, float]] = deque()
        self._started = False
        self._clear_reason: str | None = None

    # --- data -------------------------------------------------------------------------

    @property
    def name(self) -> str:
        """Plant name."""
        return str(self.data.get(CONF_NAME, ""))

    @property
    def sources(self) -> dict[str, list[dict[str, str]]]:
        """Metric -> sources."""
        return dict(self.data.get(CONF_SOURCES) or {})

    @property
    def limits(self) -> dict[str, dict[str, float]]:
        """Metric -> limits (canonical units)."""
        return dict(self.data.get(CONF_LIMITS) or {})

    @property
    def routine(self) -> dict[str, Any]:
        """The watering routine."""
        routines = self.data.get(CONF_ROUTINES) or [DEFAULT_WATER_ROUTINE]
        return dict(routines[0])

    @property
    def estimated_amount(self) -> float | None:
        """Millilitres per watering from the pot size (None = until it drains)."""
        return water_amount_ml(self.routine, self.data.get(CONF_POT))

    @property
    def water_amount(self) -> float | None:
        """Millilitres to give now.

        The household's own amount when they set one; otherwise learned from past
        waterings (enough to bring the soil to the middle of its range), falling back
        to the estimate from the pot size.
        """
        estimate = self.estimated_amount
        if (self.routine.get("amount") or {}).get("mode") == "fixed":
            return estimate
        learning = self.learning
        moisture = self.readings.get("soil_moisture")
        return suggested_amount_ml(
            estimate,
            moisture.value if moisture else None,
            learning["target_moisture"],
            learning["points_per_100ml"],
        )

    @property
    def waterings(self) -> list[dict[str, Any]]:
        """Recent waterings, oldest first: {at, amount_ml, assumed, source, before, after}."""
        return list(self._care.get("waterings") or [])

    @property
    def learning(self) -> dict[str, Any]:
        """What was learned from past waterings."""
        rate, samples = points_per_100ml(self.waterings)
        return {
            "points_per_100ml": round(rate, 2) if rate is not None else None,
            "samples": samples,
            "target_moisture": moisture_target(self.limits),
        }

    @property
    def last_watered(self) -> datetime | None:
        """When the plant was last watered."""
        return parse_dt(self._care.get("last_watered"))

    @property
    def care_state(self) -> dict[str, Any]:
        """Persisted care state (read-only use)."""
        return dict(self._care)

    @property
    def water_due(self) -> bool:
        """Whether watering is due now."""
        return bool(self._care.get("water_due"))

    @property
    def due_since(self) -> datetime | None:
        """When watering became due (None when not due)."""
        return parse_dt(self._care.get("due_since")) if self.water_due else None

    @property
    def due_reason(self) -> str | None:
        """Why watering is due: `sensor` or `interval`."""
        return self._care.get("due_reason") if self.water_due else None

    # --- lifecycle --------------------------------------------------------------------

    @callback
    def async_start(self) -> None:
        """Start following the sources."""
        if self.water_due and not self._care.get("due_since"):
            # due from before this version (no start time stored): count from now
            self._care["due_since"] = dt_util.utcnow().isoformat()
            self._store.async_schedule_save()
        entity_ids = sorted({s["entity_id"] for items in self.sources.values() for s in items})
        if entity_ids:
            self._unsubs.append(
                async_track_state_change_event(self.hass, entity_ids, self._on_source_change)
            )
        self._evaluate(source_changed=False)
        self._started = True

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
        """Call `update` whenever readings, status or care change."""
        self._listeners.append(update)

        @callback
        def remove() -> None:
            self._listeners.remove(update)

        return remove

    @callback
    def async_mark_watered(
        self,
        source: str = "user",
        user_id: str | None = None,
        by: str | None = None,
        amount_ml: float | None = None,
    ) -> None:
        """Record a watering (button, service or to-do tick) and re-evaluate.

        `user_id` is the HA user when known; `by` a display name (e.g. from a to-do list
        that only reports names). Without `amount_ml` the suggested amount is assumed
        (and can be corrected with `async_set_last_amount`).
        """
        moisture = self.readings.get("soil_moisture")
        self._record_watering(
            source, user_id, by, amount_ml=amount_ml, before=moisture.value if moisture else None
        )
        self._evaluate(source_changed=False)

    @callback
    def async_set_last_amount(self, amount_ml: float) -> bool:
        """Say how much water the last watering was ("How much did you give?").

        Only for a watering in the last day. Returns whether it was recorded.
        """
        waterings = self.waterings
        if not waterings:
            return False
        last = waterings[-1]
        at = parse_dt(last.get("at"))
        if at is None or dt_util.utcnow() - at > AMOUNT_EDIT_WINDOW:
            return False
        last["amount_ml"] = float(amount_ml)
        last["assumed"] = False
        self._care["waterings"] = waterings
        self._store.async_schedule_save()
        for update in list(self._listeners):
            update()
        return True

    def _record_watering(
        self,
        source: str,
        user_id: str | None = None,
        by: str | None = None,
        *,
        amount_ml: float | None = None,
        before: float | None = None,
    ) -> None:
        if by is None and user_id:
            by = _person_name(self.hass, user_id)
        now = dt_util.utcnow()
        assumed = amount_ml is None and source != "sensor"
        if assumed:
            amount_ml = self.water_amount
        self._care["last_watered"] = now.isoformat()
        self._care["last_watered_source"] = source
        self._care["last_watered_by"] = user_id
        self._care["last_watered_by_name"] = by
        waterings = self.waterings
        waterings.append(
            {
                "at": now.isoformat(),
                "amount_ml": amount_ml,
                "assumed": assumed,
                "source": source,
                "before": before,
                "after": None,
            }
        )
        self._care["waterings"] = waterings[-LEARN_MAX_SAMPLES:]
        self._store.async_schedule_save()
        self._moisture_window.clear()
        self._fire(
            EVENT_WATERED,
            {
                "source": source,
                "user_id": user_id,
                "by": by,
                # a watering only the sensor saw: report the amount that was suggested
                "amount_ml": amount_ml if amount_ml is not None else self.water_amount,
            },
        )
        self._clear_reason = "watered"

    def _follow_watering(self, now: datetime, value: float) -> None:
        """Keep the highest moisture in the hours after the last watering (for learning)."""
        waterings = self._care.get("waterings") or []
        if not waterings:
            return
        last = waterings[-1]
        at = parse_dt(last.get("at"))
        if at is None or now - at > LEARN_WINDOW:
            return
        if last.get("after") is None or value > last["after"]:
            last["after"] = value
            self._store.async_schedule_save()

    # --- evaluation -------------------------------------------------------------------

    @callback
    def _on_source_change(self, event: Event[EventStateChangedData]) -> None:
        self._evaluate(source_changed=True)

    @callback
    def _on_timer(self, _now: datetime) -> None:
        self._timer = None
        self._evaluate(source_changed=False)

    @callback
    def _evaluate(self, *, source_changed: bool) -> None:
        now = dt_util.utcnow()
        checks: list[datetime] = []
        sources = self.sources
        limits = self.limits
        aggregation = dict(self.data.get(CONF_AGGREGATION) or {})

        for metric_key, items in sources.items():
            metric = METRICS.get(metric_key)
            if metric is None:
                continue
            reading = self.readings.setdefault(metric_key, MetricReading())
            before = reading.status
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
                current = (
                    reading.status if reading.status in (METRIC_LOW, METRIC_HIGH) else METRIC_OK
                )
                metric_limits = dict(limits.get(metric_key, {}))
                if metric_key == "illuminance":
                    # A light sensor reads ~0 every night, so an instantaneous minimum would
                    # flag every plant each evening. Only "too bright" counts until the
                    # daily light total (DLI) is evaluated instead (Phase 3).
                    metric_limits.pop("min", None)
                target = evaluate_limits(metric, reading.value, metric_limits, current)
                if target == METRIC_OK or target == reading.status:
                    reading.status = target
                    reading.candidate = reading.candidate_since = None
                elif reading.status in (METRIC_UNKNOWN, METRIC_OFFLINE):
                    # start-up, or a sensor coming back: no reason to wait
                    reading.status = target
                    reading.candidate = reading.candidate_since = None
                else:
                    if reading.candidate != target:
                        reading.candidate, reading.candidate_since = target, now
                    assert reading.candidate_since is not None
                    if now - reading.candidate_since >= DEBOUNCE:
                        reading.status = target
                        reading.candidate = reading.candidate_since = None
                    else:
                        checks.append(reading.candidate_since + DEBOUNCE)
                if metric_key == "soil_moisture":
                    self._follow_watering(now, reading.value)
                    if source_changed:
                        self._detect_watering(now, reading.value)
                    elif not self._moisture_window:
                        # start-up (or after a watering): this reading is the baseline
                        self._moisture_window.append((now, reading.value))
            else:
                reading.value = None
                reading.candidate = reading.candidate_since = None
                if reading.invalid_since is None:
                    reading.invalid_since = now
                offline_at = reading.invalid_since + OFFLINE_GRACE
                if now >= offline_at:
                    reading.status = METRIC_OFFLINE
                else:
                    reading.status = METRIC_UNKNOWN
                    checks.append(offline_at)

            if reading.status == METRIC_OFFLINE and before != METRIC_OFFLINE and self._started:
                self._fire(
                    EVENT_SENSOR_ISSUE,
                    {"metric": metric_key, "entities": [s["entity_id"] for s in items]},
                )

        for metric_key in [m for m in self.readings if m not in sources]:
            del self.readings[metric_key]

        self._update_water_due(now, checks)

        old_status = self.status
        self.status = self._plant_status()
        if self._started and old_status != self.status:
            self._fire(
                EVENT_STATUS_CHANGED,
                {"old": old_status, "new": self.status, "problems": self.problems()},
            )

        if self._timer:
            self._timer()
            self._timer = None
        if checks:
            delay = max((min(checks) - now).total_seconds(), 0) + 1
            self._timer = async_call_later(self.hass, delay, self._on_timer)
        for update in list(self._listeners):
            update()

    def _detect_watering(self, now: datetime, value: float) -> None:
        """Count a quick moisture rise as a watering."""
        window = self._moisture_window
        while window and now - window[0][0] > WATER_RISE_WINDOW:
            window.popleft()
        lowest = min((v for _, v in window), default=value)
        window.append((now, value))
        if value - lowest >= WATER_RISE:
            last = self.last_watered
            if last is not None and now - last <= LEARN_WINDOW:
                # the rise of a watering someone already recorded: keep who and how much
                window.clear()
                window.append((now, value))
                return
            _LOGGER.debug(
                "%s: moisture rose %.1f -> %.1f, counting as watered", self.name, lowest, value
            )
            self._record_watering("sensor", before=lowest)
            self._follow_watering(now, value)
            window.append((now, value))

    def _update_water_due(self, now: datetime, checks: list[datetime]) -> None:
        routine = self.routine
        trigger = routine.get("trigger", "sensor_or_interval")
        moisture = self.readings.get("soil_moisture")
        moisture_online = moisture is not None and moisture.status in (
            METRIC_OK,
            METRIC_LOW,
            METRIC_HIGH,
        )
        use_sensor = trigger == "sensor" or (trigger == "sensor_or_interval" and moisture_online)
        last = self.last_watered
        since = parse_dt(self._care.get("since")) or now

        if use_sensor:
            self.next_watering = None
            recently = last is not None and now - last < WATERED_GRACE
            due = moisture_online and moisture is not None and moisture.status == METRIC_LOW
            if due and recently and last is not None:
                due = False
                checks.append(last + WATERED_GRACE)
            reason = REASON_SENSOR
        else:
            due_at = (last or since) + timedelta(days=int(routine.get("every_days", 7)))
            self.next_watering = due_at
            due = now >= due_at
            if not due:
                checks.append(due_at)
            reason = REASON_INTERVAL

        if due and not self.water_due:
            self._care["water_due"] = True
            self._care["due_reason"] = reason
            self._care["due_since"] = now.isoformat()
            self._store.async_schedule_save()
            self._fire(
                EVENT_CARE_DUE,
                {"routine": "water", "reason": reason, "amount_ml": self.water_amount},
            )
        elif not due and self.water_due:
            self._care["water_due"] = False
            self._care["due_reason"] = None
            self._care["due_since"] = None
            self._store.async_schedule_save()
            self._fire(
                EVENT_CARE_CLEARED,
                {"routine": "water", "reason": self._clear_reason or "recovered"},
            )
        self._clear_reason = None

    def _plant_status(self) -> str | None:
        """Plant status (SPEC §7.2), most actionable first."""
        statuses = {k: r.status for k, r in self.readings.items()}
        if self.water_due:
            return STATUS_NEEDS_WATER
        if any(s in (METRIC_LOW, METRIC_HIGH) for k, s in statuses.items() if k != "soil_moisture"):
            return STATUS_ATTENTION
        if statuses.get("soil_moisture") == METRIC_HIGH:
            return STATUS_ATTENTION  # too wet
        if any(s == METRIC_OFFLINE for s in statuses.values()):
            return STATUS_SENSOR_ISSUE
        if not statuses:
            return STATUS_NO_SENSORS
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

    def _fire(self, event_type: str, extra: dict[str, Any]) -> None:
        self.hass.bus.async_fire(
            event_type,
            {
                "plant_id": self.plant_id,
                "name": self.name,
                "area_id": self.data.get(CONF_AREA_ID),
                **extra,
            },
        )


def _aggregate(values: list[float], mode: str) -> float:
    if mode == "min":
        return min(values)
    if mode == "max":
        return max(values)
    if mode == "first":
        return values[0]
    return round(fmean(values), 2)


def _person_name(hass: HomeAssistant, user_id: str) -> str | None:
    """Return the name of the person (person.*) linked to an HA user, if any."""
    for state in hass.states.async_all("person"):
        if state.attributes.get("user_id") == user_id:
            return state.name
    return None
