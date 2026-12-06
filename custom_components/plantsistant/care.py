"""Care maths and persisted care state (SPEC §7).

Pure helpers (amounts, limit evaluation) are kept free of Home Assistant so they are
easy to test; `CareStore` keeps what must survive a restart: when each plant was last
watered and whether it is currently due (so a restart never announces it twice).
"""

from __future__ import annotations

from datetime import datetime
import math
from typing import Any, Final

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN, POT_SIZES
from .metrics import Metric

METRIC_OK: Final = "ok"
METRIC_LOW: Final = "low"
METRIC_HIGH: Final = "high"
METRIC_OFFLINE: Final = "offline"
METRIC_UNKNOWN: Final = "unknown"

STORE_VERSION: Final = 1
STORE_KEY: Final = f"{DOMAIN}.state"
SAVE_DELAY: Final = 10  # seconds


def evaluate_limits(metric: Metric, value: float, limits: dict[str, float], current: str) -> str:
    """Return low/high/ok for `value`, with hysteresis.

    A reading that is already low only clears once it is back above min + margin
    (and the same for high), so a value hovering at the limit doesn't flap.
    """
    lo = limits.get("min")
    hi = limits.get("max")
    margin = metric.hysteresis
    if current == METRIC_LOW and lo is not None and value < lo + margin:
        return METRIC_LOW
    if current == METRIC_HIGH and hi is not None and value > hi - margin:
        return METRIC_HIGH
    if lo is not None and value < lo:
        return METRIC_LOW
    if hi is not None and value > hi:
        return METRIC_HIGH
    return METRIC_OK


def pot_volume_ml(pot: dict[str, Any] | None) -> float:
    """Pot volume: the exact volume if given, else the size's typical volume."""
    pot = pot or {}
    if volume := pot.get("volume_ml"):
        return float(volume)
    return float(POT_SIZES.get(pot.get("size", "medium"), POT_SIZES["medium"]))


def water_amount_ml(routine: dict[str, Any], pot: dict[str, Any] | None) -> float | None:
    """Estimated water to give, rounded to a friendly number. None = "until it drains"."""
    amount = routine.get("amount") or {}
    mode = amount.get("mode")
    if mode == "fixed":
        ml = float(amount["ml"])
    elif mode == "pot_fraction":
        ml = float(amount["fraction"]) * pot_volume_ml(pot)
    else:
        return None
    return round_amount(ml)


def round_amount(ml: float) -> float:
    """Round millilitres to a friendly number (10 ml steps, 50 ml from half a litre)."""
    step = 10 if ml < 500 else 50
    return float(max(step, math.floor(ml / step + 0.5) * step))  # halves round up


# --- learned amounts (SPEC §7.4) -----------------------------------------------------
#
# Each watering is kept with the moisture just before it and the highest moisture in the
# hours after it. From waterings with a known amount Plantsistant learns how many
# percentage points 100 ml raise this plant's soil, and suggests the amount that brings
# the soil from where it is now to the middle of its good range.

LEARN_MIN_SAMPLES: Final = 2  # waterings needed before amounts are learned
LEARN_MAX_SAMPLES: Final = 10  # waterings kept per plant
LEARN_MIN_RISE: Final = 1.0  # smaller rises say nothing (sensor noise, water ran off)


def moisture_target(limits: dict[str, Any]) -> float | None:
    """Moisture to water up to: the middle of the plant's good range."""
    soil = limits.get("soil_moisture") or {}
    lo, hi = soil.get("min"), soil.get("max")
    if lo is not None and hi is not None:
        return (float(lo) + float(hi)) / 2
    return None


def points_per_100ml(samples: list[dict[str, Any]]) -> tuple[float | None, int]:
    """Learned moisture rise per 100 ml (median), and how many waterings it is from."""
    rates = sorted(
        (s["after"] - s["before"]) / s["amount_ml"] * 100
        for s in samples
        if s.get("amount_ml")
        and s.get("before") is not None
        and s.get("after") is not None
        and s["after"] - s["before"] >= LEARN_MIN_RISE
    )
    if len(rates) < LEARN_MIN_SAMPLES:
        return None, len(rates)
    mid = len(rates) // 2
    median = rates[mid] if len(rates) % 2 else (rates[mid - 1] + rates[mid]) / 2
    return median, len(rates)


def suggested_amount_ml(
    estimate: float | None, current: float | None, target: float | None, rate: float | None
) -> float | None:
    """Water to give now: learned from past waterings when possible, else the estimate.

    Kept between a quarter and three times the estimate, so one odd reading never asks
    for a flood.
    """
    if rate is None or rate <= 0 or current is None or target is None or current >= target:
        return estimate
    ml = (target - current) / rate * 100
    if estimate:
        ml = min(max(ml, estimate / 4), estimate * 3)
    return round_amount(ml)


class CareStore:
    """Persisted care state per plant."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialise the store. Call `async_load` before use."""
        self._store: Store[dict[str, Any]] = Store(hass, STORE_VERSION, STORE_KEY)
        self._plants: dict[str, dict[str, Any]] = {}

    async def async_load(self) -> None:
        """Load from disk."""
        data = await self._store.async_load() or {}
        self._plants = data.get("plants", {})

    def plant(self, plant_id: str) -> dict[str, Any]:
        """Care state of a plant (created on first use)."""
        if plant_id not in self._plants:
            self._plants[plant_id] = {
                "since": dt_util.utcnow().isoformat(),
                "last_watered": None,
                "last_watered_source": None,
                "last_watered_by": None,
                "water_due": False,
                "due_reason": None,
            }
            self.async_schedule_save()
        return self._plants[plant_id]

    def task(self, plant_id: str) -> dict[str, Any] | None:
        """Return the plant's open care task {entity_id, id}, if any."""
        task: dict[str, Any] | None = self.plant(plant_id).get("task")
        return task

    def set_task(self, plant_id: str, task: dict[str, Any] | None) -> None:
        """Remember (or forget) the plant's care task."""
        self.plant(plant_id)["task"] = task
        self.async_schedule_save()

    def known_plants(self) -> list[str]:
        """Plant ids with stored care state (including deleted plants not yet pruned)."""
        return list(self._plants)

    def prune(self, keep: set[str]) -> None:
        """Forget plants that no longer exist."""
        removed = [p for p in self._plants if p not in keep]
        for plant_id in removed:
            del self._plants[plant_id]
        if removed:
            self.async_schedule_save()

    def async_schedule_save(self) -> None:
        """Save soon (batched)."""
        self._store.async_delay_save(lambda: {"plants": self._plants}, SAVE_DELAY)


def parse_dt(value: str | None) -> datetime | None:
    """Parse a stored ISO timestamp."""
    return dt_util.parse_datetime(value) if value else None
