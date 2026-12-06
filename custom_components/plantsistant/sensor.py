"""Sensors for Plantsistant plants: overall status, and one sensor per linked metric."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.config_entries import ConfigEntry, ConfigSubentry
from homeassistant.const import UnitOfVolume
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import DOMAIN, STATUS_OPTIONS
from .metrics import METRICS
from .runtime import PlantRuntime


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Add the sensors of every plant."""
    runtimes: dict[str, PlantRuntime] = entry.runtime_data
    for plant_id, runtime in runtimes.items():
        subentry = entry.subentries[plant_id]
        entities: list[SensorEntity] = [PlantStatusSensor(subentry, runtime)]
        entities += [
            PlantMetricSensor(subentry, runtime, metric_key)
            for metric_key in METRICS
            if metric_key in runtime.sources
        ]
        entities += [
            LastWateredSensor(subentry, runtime),
            NextWateringSensor(subentry, runtime),
            WaterAmountSensor(subentry, runtime),
        ]
        async_add_entities(entities, config_subentry_id=plant_id)


class _PlantEntity(SensorEntity):
    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, subentry: ConfigSubentry, runtime: PlantRuntime, key: str) -> None:
        self._runtime = runtime
        self._attr_unique_id = f"{subentry.subentry_id}_{key}"
        self._attr_device_info = DeviceInfo(identifiers={(DOMAIN, subentry.subentry_id)})

    async def async_added_to_hass(self) -> None:
        """Follow the runtime."""
        self._update_from_runtime()
        self.async_on_remove(self._runtime.async_add_listener(self._on_update))

    @callback
    def _on_update(self) -> None:
        self._update_from_runtime()
        self.async_write_ha_state()

    @callback
    def _update_from_runtime(self) -> None:
        raise NotImplementedError


class PlantStatusSensor(_PlantEntity):
    """Overall plant status (SPEC §7.2)."""

    _attr_translation_key = "status"
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = STATUS_OPTIONS

    def __init__(self, subentry: ConfigSubentry, runtime: PlantRuntime) -> None:
        """Initialise the sensor."""
        super().__init__(subentry, runtime, "status")

    @callback
    def _update_from_runtime(self) -> None:
        self._attr_native_value = self._runtime.status
        self._attr_extra_state_attributes = {
            "problems": self._runtime.problems(),
            "water_due": self._runtime.water_due,
            "due_reason": self._runtime.due_reason,
            "due_since": due.isoformat() if (due := self._runtime.due_since) else None,
            "water_amount_ml": self._runtime.water_amount,
        }


class PlantMetricSensor(_PlantEntity):
    """The plant's reading for one metric, combined from its sources."""

    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, subentry: ConfigSubentry, runtime: PlantRuntime, metric_key: str) -> None:
        """Initialise the sensor."""
        super().__init__(subentry, runtime, metric_key)
        metric = METRICS[metric_key]
        self._metric_key = metric_key
        self._attr_translation_key = metric_key
        self._attr_device_class = metric.device_class
        self._attr_native_unit_of_measurement = metric.unit
        self._attr_suggested_display_precision = 0 if metric.step >= 1 else 1

    @callback
    def _update_from_runtime(self) -> None:
        reading = self._runtime.readings.get(self._metric_key)
        self._attr_native_value = reading.value if reading else None
        attrs: dict[str, Any] = {
            "status": reading.status if reading else None,
            "sources": [s["entity_id"] for s in self._runtime.sources.get(self._metric_key, [])],
        }
        for name, value in self._runtime.limits.get(self._metric_key, {}).items():
            attrs[name] = value
        self._attr_extra_state_attributes = attrs


class LastWateredSensor(_PlantEntity):
    """When the plant was last watered, and how it was noticed."""

    _attr_translation_key = "last_watered"
    _attr_device_class = SensorDeviceClass.TIMESTAMP

    def __init__(self, subentry: ConfigSubentry, runtime: PlantRuntime) -> None:
        """Initialise the sensor."""
        super().__init__(subentry, runtime, "last_watered")

    @callback
    def _update_from_runtime(self) -> None:
        self._attr_native_value = self._runtime.last_watered
        care = self._runtime.care_state
        self._attr_extra_state_attributes = {
            "source": care.get("last_watered_source"),
            "user_id": care.get("last_watered_by"),
            "by": care.get("last_watered_by_name"),
        }


class NextWateringSensor(_PlantEntity):
    """When watering is due by the interval (unknown while the moisture sensor decides)."""

    _attr_translation_key = "next_watering"
    _attr_device_class = SensorDeviceClass.TIMESTAMP

    def __init__(self, subentry: ConfigSubentry, runtime: PlantRuntime) -> None:
        """Initialise the sensor."""
        super().__init__(subentry, runtime, "next_watering")

    @callback
    def _update_from_runtime(self) -> None:
        self._attr_native_value = self._runtime.next_watering


class WaterAmountSensor(_PlantEntity):
    """Water to give now: learned from past waterings, else estimated from the pot."""

    _attr_translation_key = "water_amount"
    _attr_device_class = SensorDeviceClass.VOLUME
    _attr_native_unit_of_measurement = UnitOfVolume.MILLILITERS
    _attr_suggested_display_precision = 0

    def __init__(self, subentry: ConfigSubentry, runtime: PlantRuntime) -> None:
        """Initialise the sensor."""
        super().__init__(subentry, runtime, "water_amount")

    @callback
    def _update_from_runtime(self) -> None:
        self._attr_native_value = self._runtime.water_amount
        learning = self._runtime.learning
        waterings = self._runtime.waterings
        last = waterings[-1] if waterings else None
        self._attr_extra_state_attributes = {
            "estimate_ml": self._runtime.estimated_amount,
            "learned_from": learning["samples"],
            "points_per_100ml": learning["points_per_100ml"],
            "target_moisture": learning["target_moisture"],
            "last_watering": dict(last) if last else None,
        }
