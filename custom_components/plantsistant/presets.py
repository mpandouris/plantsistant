"""Preset library (SPEC §6): built-in presets plus the household's own.

Picking a preset *copies* its limits and routines into the plant. Later edits to the
plant never touch the preset and vice versa; the plant keeps `preset_ref` (key and
version) only to compare with or re-apply the preset later.
"""

from __future__ import annotations

import copy
from dataclasses import dataclass, field
import json
from pathlib import Path
from typing import Any, Final

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store
from homeassistant.util import slugify

from .const import DOMAIN
from .metrics import METRICS

SOURCE_BUILTIN: Final = "builtin"
SOURCE_HOUSEHOLD: Final = "household"
STORE_VERSION: Final = 1
STORE_KEY: Final = f"{DOMAIN}.presets"
BUILTIN_FILE: Final = Path(__file__).parent / "data" / "presets.json"

ROUTINE_WATER: Final = "water"
TRIGGERS: Final = ("sensor_or_interval", "sensor", "interval")
AMOUNT_MODES: Final = ("pot_fraction", "fixed", "until_drain")

DEFAULT_WATER_ROUTINE: Final[dict[str, Any]] = {
    "kind": ROUTINE_WATER,
    "trigger": "sensor_or_interval",
    "every_days": 7,
    "amount": {"mode": "pot_fraction", "fraction": 0.2},
}


class PresetError(ValueError):
    """Invalid preset or plant care data. `key` is a translation key."""

    def __init__(self, key: str, detail: str = "") -> None:
        """Initialise the error."""
        super().__init__(f"{key}: {detail}" if detail else key)
        self.key = key
        self.detail = detail


def normalize_limits(raw: Any) -> dict[str, dict[str, float]]:
    """Validate limits {metric: {min, max}} and return a clean copy."""
    if not isinstance(raw, dict):
        raise PresetError("invalid_limits", "limits must be a mapping")
    limits: dict[str, dict[str, float]] = {}
    for metric_key, values in raw.items():
        if (metric := METRICS.get(metric_key)) is None:
            raise PresetError("invalid_limits", f"unknown metric {metric_key}")
        if not isinstance(values, dict):
            raise PresetError("invalid_limits", f"{metric_key} must be a mapping")
        clean: dict[str, float] = {}
        for name, value in values.items():
            if name not in metric.limits:
                raise PresetError("invalid_limits", f"{metric_key} has no {name} limit")
            if value is None:
                continue
            try:
                clean[name] = float(value)
            except (TypeError, ValueError) as err:
                raise PresetError("invalid_limits", f"{metric_key}.{name}") from err
        if "min" in clean and "max" in clean and clean["min"] >= clean["max"]:
            raise PresetError("min_not_below_max", metric_key)
        if clean:
            limits[metric_key] = clean
    return limits


def normalize_routines(raw: Any) -> list[dict[str, Any]]:
    """Validate care routines. 0.1 supports one watering routine."""
    if not isinstance(raw, list):
        raise PresetError("invalid_routines", "routines must be a list")
    routines: list[dict[str, Any]] = []
    for routine in raw:
        if not isinstance(routine, dict) or routine.get("kind") != ROUTINE_WATER:
            raise PresetError("invalid_routines", "only watering routines are supported")
        trigger = routine.get("trigger", DEFAULT_WATER_ROUTINE["trigger"])
        if trigger not in TRIGGERS:
            raise PresetError("invalid_routines", f"trigger {trigger}")
        try:
            every_days = int(routine.get("every_days", DEFAULT_WATER_ROUTINE["every_days"]))
        except (TypeError, ValueError) as err:
            raise PresetError("invalid_routines", "every_days") from err
        if not 1 <= every_days <= 365:
            raise PresetError("invalid_routines", "every_days must be 1-365")
        routines.append(
            {
                "kind": ROUTINE_WATER,
                "trigger": trigger,
                "every_days": every_days,
                "amount": _normalize_amount(routine.get("amount", DEFAULT_WATER_ROUTINE["amount"])),
            }
        )
    if len(routines) > 1:
        raise PresetError("invalid_routines", "only one watering routine is supported")
    return routines


def _normalize_amount(raw: Any) -> dict[str, Any]:
    if not isinstance(raw, dict) or raw.get("mode") not in AMOUNT_MODES:
        raise PresetError("invalid_routines", "amount.mode")
    mode = raw["mode"]
    try:
        if mode == "pot_fraction":
            fraction = float(raw["fraction"])
            if not 0 < fraction <= 1:
                raise PresetError("invalid_routines", "amount.fraction must be 0-1")
            return {"mode": mode, "fraction": fraction}
        if mode == "fixed":
            ml = float(raw["ml"])
            if ml <= 0:
                raise PresetError("invalid_routines", "amount.ml must be > 0")
            return {"mode": mode, "ml": ml}
    except (KeyError, TypeError, ValueError) as err:
        raise PresetError("invalid_routines", f"amount for {mode}") from err
    return {"mode": mode}


@dataclass(slots=True)
class Preset:
    """A care template."""

    id: str
    source: str
    name: str
    version: int = 1
    aliases: list[str] = field(default_factory=list)
    icon: str | None = None
    limits: dict[str, dict[str, float]] = field(default_factory=dict)
    routines: list[dict[str, Any]] = field(
        default_factory=lambda: [copy.deepcopy(DEFAULT_WATER_ROUTINE)]
    )
    notes: str = ""
    care: dict[str, str] | None = None
    """Published care codes (built-in types): light, temperature, humidity, water."""
    reference: dict[str, str] | None = None
    """Where the care values come from: {title, url}."""

    @property
    def key(self) -> str:
        """Library-wide unique key, e.g. `builtin:monstera`."""
        return f"{self.source}:{self.id}"

    @classmethod
    def from_dict(cls, source: str, raw: dict[str, Any]) -> Preset:
        """Build and validate a preset."""
        if not raw.get("id") or not raw.get("name"):
            raise PresetError("invalid_preset", "id and name are required")
        return cls(
            id=str(raw["id"]),
            source=source,
            name=str(raw["name"]),
            version=int(raw.get("version", 1)),
            aliases=[str(a) for a in raw.get("aliases", [])],
            icon=raw.get("icon"),
            limits=normalize_limits(raw.get("limits", {})),
            routines=normalize_routines(raw.get("routines", [DEFAULT_WATER_ROUTINE])),
            notes=str(raw.get("notes", "")),
            care=raw.get("care"),
            reference=raw.get("reference"),
        )

    @property
    def label(self) -> str:
        """Name for pickers, with the best-known other name so search finds it.

        e.g. "Snake plant (Sansevieria)", "Monstera (Swiss cheese plant)".
        """
        label = self.name
        if (
            self.aliases
            and "(" not in self.name
            and self.aliases[0].casefold() not in self.name.casefold()
        ):
            label = f"{self.name} ({self.aliases[0]})"
        if self.source == SOURCE_HOUSEHOLD:
            label += " · yours"
        return label

    def as_dict(self) -> dict[str, Any]:
        """Serialise (also used by the websocket API)."""
        return {
            "key": self.key,
            "id": self.id,
            "source": self.source,
            "name": self.name,
            "label": self.label,
            "version": self.version,
            "aliases": list(self.aliases),
            "icon": self.icon,
            "limits": copy.deepcopy(self.limits),
            "routines": copy.deepcopy(self.routines),
            "notes": self.notes,
            "care": copy.deepcopy(self.care),
            "reference": copy.deepcopy(self.reference),
        }

    def instantiate(self) -> dict[str, Any]:
        """Deep copies of what a plant takes over from this preset."""
        return {
            "limits": copy.deepcopy(self.limits),
            "routines": copy.deepcopy(self.routines),
            "preset_ref": {"key": self.key, "version": self.version},
        }


def _load_builtin() -> list[Preset]:
    data = json.loads(BUILTIN_FILE.read_text(encoding="utf-8"))
    scales: dict[str, Any] = data["scales"]
    references: dict[str, dict[str, str]] = data.get("sources", {})
    return [
        Preset.from_dict(
            SOURCE_BUILTIN,
            {"version": data["version"], **_resolve_care(raw, scales, references)},
        )
        for raw in data["presets"]
    ]


def _codes(value: str) -> list[int]:
    """'2-4' -> [2, 3, 4]; '1' -> [1]."""
    first, _, last = str(value).partition("-")
    lo, hi = sorted((int(first), int(last or first)))
    return list(range(lo, hi + 1))


def _resolve_care(
    raw: dict[str, Any], scales: dict[str, Any], references: dict[str, dict[str, str]]
) -> dict[str, Any]:
    """Turn a plant's published care codes into limits and a watering routine.

    The codes (light, temperature, humidity, water) come from the plant's source;
    `scales` (in presets.json) converts them into Plantsistant's numbers. A plant's own
    `limits`, `every_days` and `fraction` override the converted values.
    """
    care = raw.get("care")
    if not care:
        return raw
    try:
        light = [scales["light"][str(c)] for c in _codes(care["light"])]
        temp = [scales["temperature"][str(c)] for c in _codes(care["temperature"])]
        humidity = scales["humidity"][str(care["humidity"])]
        water_scales = scales["water"]
        water = (
            water_scales.get(care.get("mix", "default"), {}).get(str(care["water"]))
            or water_scales["default"][str(care["water"])]
        )
    except (KeyError, ValueError) as err:
        raise PresetError("invalid_preset", f"{raw.get('id')}: bad care code {err}") from err

    limits: dict[str, dict[str, float]] = {
        "soil_moisture": {"min": water["min"], "max": water["max"]},
        "air_temperature": {
            "min": min(t["min"] for t in temp),
            "max": max(t["max"] for t in temp),
        },
        "illuminance": {
            "min": min(level["min"] for level in light),
            "max": max(level["max"] for level in light),
        },
    }
    if humidity is not None:
        limits["air_humidity"] = {"min": humidity}
    for metric, values in raw.get("limits", {}).items():
        limits[metric] = {**limits.get(metric, {}), **values}

    reference = references.get(raw.get("source", ""))
    return {
        **{
            k: v
            for k, v in raw.items()
            if k not in ("care", "source", "limits", "every_days", "fraction")
        },
        "limits": limits,
        "routines": [
            {
                "kind": ROUTINE_WATER,
                "trigger": "sensor_or_interval",
                "every_days": raw.get("every_days", water["every_days"]),
                "amount": {
                    "mode": "pot_fraction",
                    "fraction": raw.get("fraction", water["fraction"]),
                },
            }
        ],
        "care": dict(care),
        "reference": dict(reference) if reference else None,
    }


class PresetLibrary:
    """Built-in presets (read-only) plus household presets (stored in .storage)."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialise the library. Call `async_load` before use."""
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, STORE_VERSION, STORE_KEY)
        self._builtin: dict[str, Preset] = {}
        self._household: dict[str, Preset] = {}

    async def async_load(self) -> None:
        """Load both layers."""
        builtin = await self.hass.async_add_executor_job(_load_builtin)
        self._builtin = {p.key: p for p in builtin}
        stored = await self._store.async_load() or {}
        self._household = {}
        for raw in stored.get("presets", []):
            preset = Preset.from_dict(SOURCE_HOUSEHOLD, raw)
            self._household[preset.key] = preset

    def all(self) -> list[Preset]:
        """Household presets first, then built-in, each sorted by name."""
        return [
            *sorted(self._household.values(), key=lambda p: p.name.casefold()),
            *sorted(self._builtin.values(), key=lambda p: p.name.casefold()),
        ]

    def get(self, key: str | None) -> Preset | None:
        """Look up a preset by key."""
        if not key:
            return None
        return self._household.get(key) or self._builtin.get(key)

    async def async_save_household(self, raw: dict[str, Any], key: str | None = None) -> Preset:
        """Create (no key) or update (household key) a household preset."""
        if key is not None:
            if (existing := self._household.get(key)) is None:
                raise PresetError("preset_not_found", key)
            raw = {**raw, "id": existing.id, "version": existing.version + 1}
        else:
            raw = {**raw, "id": self._new_id(str(raw.get("name", ""))), "version": 1}
        preset = Preset.from_dict(SOURCE_HOUSEHOLD, raw)
        self._household[preset.key] = preset
        await self._async_write()
        return preset

    async def async_restore_household(self, raw: dict[str, Any]) -> Preset:
        """Bring back a household preset from a backup, under its old id and version."""
        preset = Preset.from_dict(SOURCE_HOUSEHOLD, raw)
        self._household[preset.key] = preset
        await self._async_write()
        return preset

    async def async_delete_household(self, key: str) -> None:
        """Delete a household preset. Plants created from it keep their copy."""
        if self._household.pop(key, None) is None:
            raise PresetError("preset_not_found", key)
        await self._async_write()

    def _new_id(self, name: str) -> str:
        base = slugify(name) or "preset"
        candidate, n = base, 2
        while f"{SOURCE_HOUSEHOLD}:{candidate}" in self._household:
            candidate, n = f"{base}_{n}", n + 1
        return candidate

    async def _async_write(self) -> None:
        await self._store.async_save(
            {
                "presets": [
                    {k: v for k, v in p.as_dict().items() if k not in ("key", "source")}
                    for p in self._household.values()
                ]
            }
        )
