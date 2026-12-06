"""Generate custom_components/plantsistant/translations/en.json.

Run: python scripts/gen_translations.py custom_components/plantsistant/translations/en.json
Keeps the many per-metric labels consistent. Edit here, not in en.json.
"""

import json
from pathlib import Path
import sys

out = Path(sys.argv[1])

METRIC_NAMES = {
    "soil_moisture": "Soil moisture",
    "soil_temperature": "Soil temperature",
    "soil_conductivity": "Soil conductivity (fertility)",
    "soil_ph": "Soil pH",
    "illuminance": "Light",
    "air_temperature": "Room temperature",
    "air_humidity": "Air humidity",
    "co2": "CO₂",
}
LIMITS = {k: ("min", "max") for k in METRIC_NAMES}
LIMITS["co2"] = ("max",)
SOIL = ["soil_moisture", "soil_temperature", "soil_conductivity", "soil_ph"]
ROOM = ["illuminance", "air_temperature", "air_humidity", "co2"]

care_data = {}
care_desc = {}
for key, name in METRIC_NAMES.items():
    for lim in LIMITS[key]:
        care_data[f"{key}_{lim}"] = f"{name}: {'minimum' if lim == 'min' else 'maximum'}"
    care_data[f"{key}_aggregation"] = f"{name}: combine the sensors as"
care_data.update(
    {
        "watering_trigger": "When to water",
        "watering_every_days": "Water every",
        "pot_size": "Pot size",
        "water_amount_ml": "Water amount (optional)",
    }
)
care_desc.update(
    {
        "watering_trigger": "With a soil moisture sensor, the sensor decides. Without one (or while it is offline), the interval does.",
        "watering_every_days": "Used when there is no moisture reading.",
        "pot_size": "Used to estimate how much water to give.",
        "water_amount_ml": "Your own amount per watering. Leave empty to estimate it from the pot size and plant type, then learn it from your waterings.",
    }
)

data = {
    "config": {
        "step": {
            "user": {
                "title": "Set up Plantsistant",
                "description": "Adds Plantsistant to Home Assistant. You add your plants afterwards, here or from the Plantsistant card.",
            }
        },
        "abort": {
            "single_instance_allowed": "Plantsistant is already set up. Add plants to it instead."
        },
    },
    "options": {
        "step": {
            "init": {
                "title": "Plantsistant settings",
                "description": "When a plant needs water, Plantsistant can put a task in a to-do list. Ticking the task off counts as watering the plant.",
                "data": {
                    "todo_entity": "To-do list for watering tasks",
                    "assignees": "Assign tasks to",
                    "tags": "Tags",
                    "on_clear": "When the plant has been watered",
                },
                "data_description": {
                    "todo_entity": "Leave empty to turn tasks off. Plantsistant still fires its events (plantsistant_care_due and others) for your own automations.",
                    "assignees": "Better ToDo lists only: who the task is assigned to. Leave empty to leave tasks unassigned.",
                    "tags": "Better ToDo lists only: comma-separated tags for the task.",
                    "on_clear": "What happens to the task when the plant gets water some other way (the button, or the sensor noticing).",
                },
            }
        }
    },
    "config_subentries": {
        "plant": {
            "initiate_flow": {"user": "Add plant", "reconfigure": "Edit plant"},
            "entry_type": "Plant",
            "step": {
                "user": {
                    "title": "Plant",
                    "data": {
                        "name": "Name",
                        "area_id": "Room",
                        "preset": "Plant type",
                        "show_all_sensors": "Show all sensors",
                    },
                    "data_description": {
                        "name": 'Leave empty to use the plant type, or give it your own name, e.g. "Spiky".',
                        "area_id": "The room (area) the plant is in.",
                        "preset": 'Type to search, e.g. "snake". Fills in sensible limits and watering for this kind of plant; changes only affect this plant.',
                        "show_all_sensors": "Normally only sensors of the right type are listed. Turn on to pick from every sensor.",
                    },
                },
                "sensors": {
                    "title": "Sensors",
                    "description": "Link the sensors that measure this plant. Leave a field empty if you have no sensor for it; the plant still gets watering reminders on an interval. Room sensors were filled in from the plant's room where possible.",
                    "sections": {
                        "soil": {
                            "name": "Soil (in the pot)",
                            "description": "A soil sensor belongs to one plant, so sensors already used by another plant are not listed.",
                            "data": {k: METRIC_NAMES[k] for k in SOIL},
                        },
                        "room": {
                            "name": "Room",
                            "description": "Room sensors can be shared by any number of plants.",
                            "data": {k: METRIC_NAMES[k] for k in ROOM},
                        },
                    },
                },
                "care": {
                    "title": "Limits and watering",
                    "description": "Plant type: {preset}. {notes}\n\nLimits are only asked for measurements that have a sensor. Leave a field empty for no limit.",
                    "data": care_data,
                    "data_description": care_desc,
                },
            },
            "error": {
                "name_required": "Give the plant a name.",
                "area_required": "Choose the room the plant is in.",
                "area_not_found": "That room no longer exists. Choose another one.",
                "sensor_in_use": "{entity} is already the soil sensor of {plant}. Pick another one.",
                "own_entity": "That is one of Plantsistant's own sensors. Pick the original sensor instead.",
                "invalid_entity": "That is not a valid sensor.",
                "unknown_metric": "Unknown measurement.",
                "min_not_below_max": "A minimum must be lower than its maximum.",
                "unknown_type": "Pick a plant type from the list, or Other / not sure.",
                "invalid_limits": "One of the limits is not valid.",
                "invalid_routines": "The watering settings are not valid.",
                "invalid_aggregation": "Choose how to combine the sensors.",
                "invalid_pot_size": "Choose a pot size.",
                "invalid_pot_volume": "The pot volume must be more than 0.",
            },
            "abort": {"reconfigure_successful": "Plant updated."},
        }
    },
    "selector": {
        "on_clear": {
            "options": {
                "complete": "Tick the task off",
                "remove": "Remove the task",
            }
        },
        "aggregation": {
            "options": {
                "mean": "Average",
                "min": "Lowest",
                "max": "Highest",
                "first": "First that reports (others are backups)",
            }
        },
        "watering_trigger": {
            "options": {
                "sensor_or_interval": "Sensor, or the interval when there is no reading",
                "sensor": "Only the moisture sensor",
                "interval": "Only the interval",
            }
        },
        "pot_size": {
            "options": {
                "small": "Small (about 0.5 L)",
                "medium": "Medium (about 1.5 L)",
                "large": "Large (about 4 L)",
                "xl": "Extra large (about 10 L)",
            }
        },
    },
    "entity": {
        "sensor": {
            "status": {
                "name": "Status",
                "state": {
                    "ok": "OK",
                    "needs_water": "Needs water",
                    "needs_care": "Needs care",
                    "attention": "Needs attention",
                    "sensor_issue": "Sensor issue",
                    "no_sensors": "No sensors",
                },
            },
            **{k: {"name": v} for k, v in METRIC_NAMES.items()},
            "last_watered": {"name": "Last watered"},
            "next_watering": {"name": "Next watering"},
            "water_amount": {"name": "Water amount"},
        },
        "button": {"mark_watered": {"name": "Mark as watered"}},
    },
    "services": {
        "mark_watered": {
            "name": "Mark as watered",
            "description": "Records that a plant was watered: clears its watering reminder and restarts its interval.",
            "fields": {
                "device_id": {"name": "Plant", "description": "The plant (or plants) you watered."},
                "amount_ml": {
                    "name": "Amount",
                    "description": "How much water you gave, in ml. Leave empty to assume the suggested amount. Plantsistant learns from it.",
                },
            },
        },
        "backup": {
            "name": "Back up plants",
            "description": "Saves a backup of all plants now (also done every day). Restore it from the Plantsistant card.",
        },
    },
    "exceptions": {"not_a_plant": {"message": "Device {device_id} is not a Plantsistant plant."}},
}
out.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print("written", out)
