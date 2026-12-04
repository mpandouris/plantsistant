"""Constants for Plantsistant."""

from __future__ import annotations

from typing import Final

DOMAIN: Final = "plantsistant"
HUB_TITLE: Final = "Plantsistant"

# Subentry types
SUBENTRY_PLANT: Final = "plant"

# Plant data keys
CONF_AREA_ID: Final = "area_id"

# Plant status values (SPEC §7.2)
STATUS_OK: Final = "ok"
STATUS_NEEDS_WATER: Final = "needs_water"
STATUS_NEEDS_CARE: Final = "needs_care"
STATUS_ATTENTION: Final = "attention"
STATUS_SENSOR_ISSUE: Final = "sensor_issue"
STATUS_NO_SENSORS: Final = "no_sensors"
STATUS_OPTIONS: Final = [
    STATUS_OK,
    STATUS_NEEDS_WATER,
    STATUS_NEEDS_CARE,
    STATUS_ATTENTION,
    STATUS_SENSOR_ISSUE,
    STATUS_NO_SENSORS,
]
