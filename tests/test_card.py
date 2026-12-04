"""The bundled dashboard card is served and added to the frontend."""

from __future__ import annotations

from unittest.mock import AsyncMock, MagicMock, patch

from custom_components.plantsistant.card import CARD_FILE, CARD_URL, async_register_card
from homeassistant.core import HomeAssistant


def test_card_is_bundled() -> None:
    """The built card ships inside the integration."""
    assert CARD_FILE.is_file()
    assert "plantsistant-card" in CARD_FILE.read_text(encoding="utf-8")


async def test_card_registered(hass: HomeAssistant) -> None:
    """With http and frontend loaded, the card is served and added, versioned."""
    http = MagicMock()
    http.async_register_static_paths = AsyncMock()
    hass.http = http
    hass.config.components.add("frontend")
    with patch("homeassistant.components.frontend.add_extra_js_url") as add_js:
        await async_register_card(hass)
    [paths] = http.async_register_static_paths.call_args.args
    assert paths[0].url_path == CARD_URL
    assert paths[0].path == str(CARD_FILE)
    [(_, url)] = [c.args for c in add_js.call_args_list]
    assert url.startswith(f"{CARD_URL}?v=")


async def test_card_skipped_without_http(hass: HomeAssistant) -> None:
    """No web server (e.g. tests, safe mode): nothing to register, no error."""
    hass.http = None
    await async_register_card(hass)
