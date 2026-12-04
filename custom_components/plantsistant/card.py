"""Serve the Plantsistant dashboard card (SPEC §10.1).

The card is bundled with the integration (www/plantsistant-card.js, built from
frontend/) and loaded on every dashboard, so there is no separate card to install or
resource to add. The URL carries the integration version so browsers pick up a new card
after an update with a normal page refresh.
"""

from __future__ import annotations

import logging
from pathlib import Path
from typing import Final

from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

CARD_URL: Final = f"/{DOMAIN}/plantsistant-card.js"
CARD_FILE: Final = Path(__file__).parent / "www" / "plantsistant-card.js"


async def async_register_card(hass: HomeAssistant) -> None:
    """Serve the card and add it to the frontend (skipped without http/frontend)."""
    if getattr(hass, "http", None) is None or not CARD_FILE.is_file():
        return
    from homeassistant.components.http import StaticPathConfig

    await hass.http.async_register_static_paths(
        [StaticPathConfig(CARD_URL, str(CARD_FILE), cache_headers=False)]
    )
    if "frontend" not in hass.config.components:
        _LOGGER.debug("Frontend not loaded; card served at %s but not added", CARD_URL)
        return
    from homeassistant.components.frontend import add_extra_js_url

    version = (await async_get_integration(hass, DOMAIN)).version
    add_extra_js_url(hass, f"{CARD_URL}?v={version}")
