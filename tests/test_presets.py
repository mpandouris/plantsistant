"""Preset library: built-in set, household presets, copy semantics."""

from __future__ import annotations

from typing import Any

import pytest

from custom_components.plantsistant.presets import (
    STORE_KEY,
    PresetError,
    PresetLibrary,
    normalize_limits,
)
from homeassistant.core import HomeAssistant


async def _library(hass: HomeAssistant) -> PresetLibrary:
    library = PresetLibrary(hass)
    await library.async_load()
    return library


async def test_builtin_presets_are_valid(hass: HomeAssistant) -> None:
    library = await _library(hass)
    presets = library.all()
    assert len(presets) >= 18
    assert len({p.key for p in presets}) == len(presets)
    for preset in presets:
        assert preset.source == "builtin"
        assert preset.limits["soil_moisture"]["min"] < preset.limits["soil_moisture"]["max"]
        assert preset.routines[0]["kind"] == "water"
    assert library.get("builtin:snake_plant") is not None


async def test_instantiate_is_a_copy(hass: HomeAssistant) -> None:
    library = await _library(hass)
    preset = library.get("builtin:monstera")
    assert preset is not None
    copy = preset.instantiate()
    copy["limits"]["soil_moisture"]["min"] = 1
    copy["routines"][0]["every_days"] = 99
    assert preset.limits["soil_moisture"]["min"] == 30
    assert preset.routines[0]["every_days"] == 7
    assert copy["preset_ref"] == {"key": "builtin:monstera", "version": 1}


async def test_household_presets_persist(hass: HomeAssistant, hass_storage: dict[str, Any]) -> None:
    library = await _library(hass)
    raw = {
        "name": "Big Monstera",
        "limits": {"soil_moisture": {"min": 35, "max": 65}},
        "routines": [
            {
                "kind": "water",
                "trigger": "sensor",
                "every_days": 6,
                "amount": {"mode": "fixed", "ml": 400},
            }
        ],
    }
    first = await library.async_save_household(raw)
    second = await library.async_save_household(raw)
    assert first.key == "household:big_monstera"
    assert second.key == "household:big_monstera_2"
    assert library.all()[0].source == "household"  # household listed first

    updated = await library.async_save_household({**raw, "notes": "by the window"}, key=first.key)
    assert updated.version == 2

    await library.async_delete_household(second.key)
    await hass.async_block_till_done()

    reloaded = await _library(hass)
    preset = reloaded.get(first.key)
    assert preset is not None
    assert preset.notes == "by the window"
    assert preset.version == 2
    assert preset.routines[0]["amount"] == {"mode": "fixed", "ml": 400.0}
    assert reloaded.get(second.key) is None
    assert STORE_KEY in hass_storage

    with pytest.raises(PresetError):
        await reloaded.async_delete_household("builtin:monstera")


@pytest.mark.parametrize(
    ("limits", "key"),
    [
        ({"leaf_shine": {"min": 1}}, "invalid_limits"),
        ({"soil_moisture": {"min": 50, "max": 40}}, "min_not_below_max"),
        ({"co2": {"min": 400}}, "invalid_limits"),
        ({"soil_moisture": {"min": "wet"}}, "invalid_limits"),
    ],
)
def test_normalize_limits_rejects(limits: dict[str, Any], key: str) -> None:
    with pytest.raises(PresetError) as err:
        normalize_limits(limits)
    assert err.value.key == key


def test_normalize_limits_drops_empty() -> None:
    assert normalize_limits({"soil_moisture": {"min": None}, "co2": {"max": 1200}}) == {
        "co2": {"max": 1200.0}
    }
