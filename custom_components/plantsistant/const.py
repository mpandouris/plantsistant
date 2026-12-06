"""Constants for Plantsistant."""

from __future__ import annotations

from datetime import timedelta
from typing import Final

DOMAIN: Final = "plantsistant"
HUB_TITLE: Final = "Plantsistant"
DATA_PRESETS: Final = "presets"  # hass.data[DOMAIN][DATA_PRESETS] -> PresetLibrary

# Subentry types
SUBENTRY_PLANT: Final = "plant"

# Plant data keys (subentry data, SPEC §5-§7)
CONF_AREA_ID: Final = "area_id"
CONF_PRESET_REF: Final = "preset_ref"
CONF_SOURCES: Final = "sources"
CONF_AGGREGATION: Final = "aggregation"
CONF_LIMITS: Final = "limits"
CONF_ROUTINES: Final = "routines"
CONF_POT: Final = "pot"

# Source origins: picked by the user, or suggested from the plant's area (swapped when
# the plant moves to another area).
ORIGIN_USER: Final = "user"
ORIGIN_AREA: Final = "area"

# Aggregation of several sources for one metric (SPEC §5.2)
AGGREGATIONS: Final = ("mean", "min", "max", "first")
DEFAULT_AGGREGATION: Final = "mean"

# Pot sizes and the volume they stand for (SPEC §7.4). Household-adjustable later.
POT_SIZES: Final = {"small": 500, "medium": 1500, "large": 4000, "xl": 10000}
DEFAULT_POT_SIZE: Final = "medium"

# A source that reports nothing valid for this long counts as offline (SPEC §5.6)
OFFLINE_GRACE: Final = timedelta(hours=2)

# Care logic (SPEC §7)
DEBOUNCE: Final = timedelta(minutes=30)  # a reading must stay out of range this long
WATERED_GRACE: Final = timedelta(hours=2)  # after watering, the sensor gets time to catch up
WATER_RISE: Final = 10.0  # moisture rise (percentage points) that counts as watering...
WATER_RISE_WINDOW: Final = timedelta(minutes=60)  # ...within this time
LEARN_WINDOW: Final = timedelta(hours=3)  # highest moisture after a watering, for learning
AMOUNT_EDIT_WINDOW: Final = timedelta(hours=24)  # "how much did you give?" stays open

# Events (SPEC §8)
EVENT_CARE_DUE: Final = f"{DOMAIN}_care_due"
EVENT_CARE_CLEARED: Final = f"{DOMAIN}_care_cleared"
EVENT_WATERED: Final = f"{DOMAIN}_watered"
EVENT_STATUS_CHANGED: Final = f"{DOMAIN}_status_changed"
EVENT_SENSOR_ISSUE: Final = f"{DOMAIN}_sensor_issue"

DATA_CARE_STORE: Final = "care_store"  # hass.data[DOMAIN][DATA_CARE_STORE] -> CareStore
SERVICE_MARK_WATERED: Final = "mark_watered"
SERVICE_BACKUP: Final = "backup"
DATA_BACKUPS: Final = "backups"  # hass.data[DOMAIN][DATA_BACKUPS] -> BackupManager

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

# Hub options: care tasks in a to-do list (SPEC §8)
CONF_TODO_ENTITY: Final = "todo_entity"
CONF_ASSIGNEES: Final = "assignees"  # Better ToDo only
CONF_TAGS: Final = "tags"  # Better ToDo only
CONF_ON_CLEAR: Final = "on_clear"
ON_CLEAR_COMPLETE: Final = "complete"
ON_CLEAR_REMOVE: Final = "remove"
DEFAULT_TAGS: Final = "plants"
DATA_TASKS: Final = "tasks"  # hass.data[DOMAIN][DATA_TASKS] -> TaskManager (when running)
