"""Compatibility across the supported Home Assistant versions.

Schema library: HA 2026.x replaced voluptuous with probatio, which has the same API.
Older HA versions (from 2025.8, our minimum) only ship voluptuous. Always import the
schema library from here as `vol`.
"""

from __future__ import annotations

from homeassistant.core import callback
from homeassistant.helpers import device_registry as dr

try:
    import probatio as vol
except ImportError:  # HA before probatio
    import voluptuous as vol  # type: ignore[no-redef]

__all__ = ["async_get_device_by_identifier", "vol"]


@callback
def async_get_device_by_identifier(
    dev_reg: dr.DeviceRegistry, identifier: tuple[str, str], config_entry_id: str
) -> dr.DeviceEntry | None:
    """Find our device by identifier.

    HA 2026.x added `async_get_device_by_identifier` (identifiers are only unique per
    config entry) and deprecated `async_get_device(identifiers=...)`, which stops
    working in HA 2027.8. Older HA only has the latter.
    """
    if hasattr(dev_reg, "async_get_device_by_identifier"):
        return dev_reg.async_get_device_by_identifier(identifier, config_entry_id)
    return dev_reg.async_get_device(identifiers={identifier})
