"""Shared fixtures for Plantsistant tests."""

from __future__ import annotations

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.plantsistant.const import DOMAIN, HUB_TITLE
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations: None) -> None:
    """Load custom_components/ in every test."""


@pytest.fixture
async def hub(hass: HomeAssistant) -> MockConfigEntry:
    """A set-up Plantsistant hub entry."""
    entry = MockConfigEntry(domain=DOMAIN, title=HUB_TITLE, data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


@pytest.fixture
def office(hass: HomeAssistant) -> ar.AreaEntry:
    """An area to put plants in."""
    return ar.async_get(hass).async_create("Office")
