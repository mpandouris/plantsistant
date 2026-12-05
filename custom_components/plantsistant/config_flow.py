"""Config flow for Plantsistant: one hub entry, plants as subentries.

Adding and editing a plant use the same three steps (SPEC §10.2):
  1. user    - name, area (required), preset, "show all sensors"
  2. sensors - sources per metric, in a Soil and a Room section
  3. care    - limits for metrics that have a source, watering, pot size
"""

from __future__ import annotations

import copy
from typing import Any

from homeassistant.config_entries import (
    SOURCE_RECONFIGURE,
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    ConfigSubentryFlow,
    OptionsFlow,
    SubentryFlowResult,
)
from homeassistant.const import CONF_NAME
from homeassistant.core import callback
from homeassistant.data_entry_flow import section
from homeassistant.helpers.selector import (
    AreaSelector,
    BooleanSelector,
    EntitySelector,
    EntitySelectorConfig,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectOptionDict,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
)

from .compat import vol
from .const import (
    AGGREGATIONS,
    CONF_AGGREGATION,
    CONF_AREA_ID,
    CONF_ASSIGNEES,
    CONF_LIMITS,
    CONF_ON_CLEAR,
    CONF_POT,
    CONF_PRESET_REF,
    CONF_ROUTINES,
    CONF_SOURCES,
    CONF_TAGS,
    CONF_TODO_ENTITY,
    DATA_PRESETS,
    DEFAULT_AGGREGATION,
    DEFAULT_POT_SIZE,
    DEFAULT_TAGS,
    DOMAIN,
    HUB_TITLE,
    ON_CLEAR_COMPLETE,
    ON_CLEAR_REMOVE,
    ORIGIN_AREA,
    ORIGIN_USER,
    POT_SIZES,
    SUBENTRY_PLANT,
)
from .metrics import METRICS, ROOM_METRICS, SOIL_METRICS, display_unit, from_canonical
from .plant import (
    PlantValidationError,
    async_apply_area_move,
    build_plant_data,
    exclusive_sources_in_use,
    normalize_sources,
    own_entity_ids,
    suggest_area_sources,
    validate_basics,
)
from .presets import DEFAULT_WATER_ROUTINE, TRIGGERS, Preset, PresetLibrary

CONF_PRESET = "preset"
CONF_SHOW_ALL = "show_all_sensors"
PRESET_NONE = "none"
SECTION_SOIL = "soil"
SECTION_ROOM = "room"
CONF_TRIGGER = "watering_trigger"
CONF_EVERY_DAYS = "watering_every_days"
CONF_POT_SIZE = "pot_size"
CONF_AMOUNT = "water_amount_ml"


class PlantsistantConfigFlow(ConfigFlow, domain=DOMAIN):
    """Set up the Plantsistant hub. Only one is allowed (manifest single_config_entry)."""

    VERSION = 1
    MINOR_VERSION = 2

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Confirm adding the hub."""
        if user_input is not None:
            return self.async_create_entry(title=HUB_TITLE, data={})
        return self.async_show_form(step_id="user")

    @classmethod
    @callback
    def async_get_supported_subentry_types(
        cls, config_entry: ConfigEntry
    ) -> dict[str, type[ConfigSubentryFlow]]:
        """Plants are added as subentries of the hub."""
        return {SUBENTRY_PLANT: PlantSubentryFlow}

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        """Hub settings: where care tasks go."""
        return PlantsistantOptionsFlow()


class PlantsistantOptionsFlow(OptionsFlow):
    """Hub settings (SPEC §8): the to-do list for care tasks and how they are filed."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """One page of settings."""
        if user_input is not None:
            return self.async_create_entry(data=user_input)

        options = self.config_entry.options
        schema = vol.Schema(
            {
                vol.Optional(CONF_TODO_ENTITY): EntitySelector(EntitySelectorConfig(domain="todo")),
                vol.Optional(CONF_ASSIGNEES): EntitySelector(
                    EntitySelectorConfig(domain="person", multiple=True)
                ),
                vol.Optional(CONF_TAGS): TextSelector(),
                vol.Required(CONF_ON_CLEAR, default=ON_CLEAR_COMPLETE): SelectSelector(
                    SelectSelectorConfig(
                        options=[ON_CLEAR_COMPLETE, ON_CLEAR_REMOVE], translation_key="on_clear"
                    )
                ),
            }
        )
        suggested = {
            CONF_TODO_ENTITY: options.get(CONF_TODO_ENTITY),
            # no default: who gets the tasks is the household's choice (empty = unassigned)
            CONF_ASSIGNEES: options.get(CONF_ASSIGNEES),
            CONF_TAGS: options.get(CONF_TAGS, DEFAULT_TAGS),
            CONF_ON_CLEAR: options.get(CONF_ON_CLEAR, ON_CLEAR_COMPLETE),
        }
        return self.async_show_form(
            step_id="init", data_schema=self.add_suggested_values_to_schema(schema, suggested)
        )


class PlantSubentryFlow(ConfigSubentryFlow):
    """Add or edit a plant."""

    def __init__(self) -> None:
        """Initialise the flow."""
        self._data: dict[str, Any] = {}
        self._preset: Preset | None = None
        self._show_all = False
        self._area_changed = False

    @property
    def _library(self) -> PresetLibrary:
        library: PresetLibrary = self.hass.data[DOMAIN][DATA_PRESETS]
        return library

    @property
    def _editing(self) -> bool:
        return self.source == SOURCE_RECONFIGURE

    @property
    def _plant_id(self) -> str | None:
        return self._get_reconfigure_subentry().subentry_id if self._editing else None

    # --- step 1: name, area, preset -------------------------------------------------

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Edit a plant: same steps, pre-filled."""
        self._data = copy.deepcopy(dict(self._get_reconfigure_subentry().data))
        self._preset = self._library.get((self._data.get(CONF_PRESET_REF) or {}).get("key"))
        return await self.async_step_user()

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> SubentryFlowResult:
        """Plant type, name (defaults to the type's name) and room."""
        errors: dict[str, str] = {}
        if user_input is not None:
            type_key = user_input.get(CONF_PRESET) or PRESET_NONE
            plant_type = self._library.get(type_key) if type_key != PRESET_NONE else None
            if type_key != PRESET_NONE and plant_type is None:
                # the field is searchable, so free text can arrive
                errors[CONF_PRESET] = "unknown_type"
            if not str(user_input.get(CONF_NAME) or "").strip() and plant_type is not None:
                user_input = {**user_input, CONF_NAME: plant_type.name}
            if not errors:  # a name can only default to a type that exists
                try:
                    name, area_id = validate_basics(self.hass, user_input)
                except PlantValidationError as err:
                    errors[err.field] = err.key
            if not errors:
                self._apply_preset(type_key)
                self._area_changed = self._editing and area_id != self._data.get(CONF_AREA_ID)
                self._data[CONF_NAME] = name
                self._data[CONF_AREA_ID] = area_id
                self._show_all = bool(user_input.get(CONF_SHOW_ALL, False))
                return await self.async_step_sensors()

        current_preset = (self._data.get(CONF_PRESET_REF) or {}).get("key") or PRESET_NONE
        options = [SelectOptionDict(value=PRESET_NONE, label="Other / not sure")]
        options += [
            SelectOptionDict(value=p.key, label=p.label)
            for p in sorted(self._library.all(), key=lambda p: p.label.casefold())
        ]
        schema = vol.Schema(
            {
                # custom_value makes the dropdown a searchable combo box
                vol.Required(CONF_PRESET, default=PRESET_NONE): SelectSelector(
                    SelectSelectorConfig(
                        options=options, mode=SelectSelectorMode.DROPDOWN, custom_value=True
                    )
                ),
                vol.Optional(CONF_NAME): TextSelector(),
                vol.Required(CONF_AREA_ID): AreaSelector(),
                vol.Optional(CONF_SHOW_ALL, default=False): BooleanSelector(),
            }
        )
        suggested = user_input or {
            CONF_NAME: self._data.get(CONF_NAME),
            CONF_AREA_ID: self._data.get(CONF_AREA_ID),
            CONF_PRESET: current_preset,
        }
        return self.async_show_form(
            step_id="user",
            data_schema=self.add_suggested_values_to_schema(schema, suggested),
            errors=errors,
        )

    def _apply_preset(self, key: str) -> None:
        """Copy the preset's care values, unless editing and the preset is unchanged."""
        current = (self._data.get(CONF_PRESET_REF) or {}).get("key")
        new_key = None if key == PRESET_NONE else key
        if self._editing and new_key == current:
            return
        self._preset = self._library.get(new_key)
        if self._preset is not None:
            self._data.update(self._preset.instantiate())
        else:
            self._data[CONF_PRESET_REF] = None
            self._data[CONF_LIMITS] = {}
            self._data[CONF_ROUTINES] = [copy.deepcopy(DEFAULT_WATER_ROUTINE)]

    # --- step 2: sensors --------------------------------------------------------------

    async def async_step_sensors(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Link sources to metrics."""
        entry = self._get_entry()
        suggested = suggest_area_sources(
            self.hass, entry, self._data[CONF_AREA_ID], plant_id=self._plant_id
        )
        errors: dict[str, str] = {}
        placeholders: dict[str, str] = {}
        if user_input is not None:
            raw = {**user_input.get(SECTION_SOIL, {}), **user_input.get(SECTION_ROOM, {})}
            try:
                sources = normalize_sources(
                    self.hass, entry, raw, plant_id=self._plant_id, suggested=suggested
                )
            except PlantValidationError as err:
                errors["base"] = err.key
                placeholders = {"entity": "", "plant": "", **err.placeholders}
            else:
                self._data[CONF_SOURCES] = sources
                return await self.async_step_care()

        defaults = self._default_sources(suggested)
        exclude_own = own_entity_ids(self.hass, entry)
        in_use = list(exclusive_sources_in_use(entry, exclude_plant_id=self._plant_id))

        def selector(metric_key: str) -> EntitySelector:
            metric = METRICS[metric_key]
            entity_filter: dict[str, Any] = {"domain": "sensor"}
            if not self._show_all:
                entity_filter["device_class"] = metric.device_class.value
            return EntitySelector(
                EntitySelectorConfig(
                    multiple=True,
                    filter=entity_filter,  # type: ignore[typeddict-item]
                    exclude_entities=exclude_own + (in_use if metric.exclusive else []),
                )
            )

        schema = vol.Schema(
            {
                vol.Required(SECTION_SOIL): section(
                    vol.Schema({vol.Optional(m): selector(m) for m in SOIL_METRICS}),
                    {"collapsed": False},
                ),
                vol.Required(SECTION_ROOM): section(
                    vol.Schema({vol.Optional(m): selector(m) for m in ROOM_METRICS}),
                    {"collapsed": False},
                ),
            }
        )
        suggested_values: dict[str, Any] = {
            SECTION_SOIL: {m: defaults[m] for m in SOIL_METRICS if defaults.get(m)},
            SECTION_ROOM: {m: defaults[m] for m in ROOM_METRICS if defaults.get(m)},
        }
        if user_input is not None:
            suggested_values = user_input
        return self.async_show_form(
            step_id="sensors",
            data_schema=self.add_suggested_values_to_schema(schema, suggested_values),
            errors=errors,
            description_placeholders=placeholders or None,
        )

    def _default_sources(self, suggested: dict[str, list[str]]) -> dict[str, list[str]]:
        """Pre-fill: area suggestions for a new plant; current sources when editing.

        When editing and the area changed, room sources that came from the old area are
        swapped for the new area's suggestions; soil sources (in the pot) and sources the
        user picked stay.
        """
        current: dict[str, list[dict[str, str]]] = self._data.get(CONF_SOURCES) or {}
        if not self._editing:
            return {m: list(ids) for m, ids in suggested.items()}
        defaults: dict[str, list[str]] = {}
        for metric_key in METRICS:
            items = current.get(metric_key, [])
            keep = [s["entity_id"] for s in items if s["origin"] == ORIGIN_USER]
            from_area = [s["entity_id"] for s in items if s["origin"] == ORIGIN_AREA]
            # soil sensors sit in the pot and move with the plant; room sensors don't
            if self._area_changed and from_area and METRICS[metric_key].group == "room":
                from_area = suggested.get(metric_key, [])
            ids = keep + [e for e in from_area if e not in keep]
            if ids:
                defaults[metric_key] = ids
        return defaults

    # --- step 3: limits and care ----------------------------------------------------

    async def async_step_care(self, user_input: dict[str, Any] | None = None) -> SubentryFlowResult:
        """Limits for the linked metrics, watering and pot."""
        sources: dict[str, list[Any]] = self._data.get(CONF_SOURCES, {})
        linked = [m for m in METRICS if m in sources]
        temperature_unit = self.hass.config.units.temperature_unit
        routine = (self._data.get(CONF_ROUTINES) or [DEFAULT_WATER_ROUTINE])[0]
        errors: dict[str, str] = {}

        if user_input is not None:
            limits = copy.deepcopy(self._data.get(CONF_LIMITS, {}))  # keeps dormant limits
            for metric_key in linked:
                metric = METRICS[metric_key]
                unit = display_unit(metric, temperature_unit)
                values: dict[str, float] = {}
                for name in metric.limits:
                    raw = user_input.get(f"{metric_key}_{name}")
                    if raw is not None:
                        values[name] = _to_canonical(metric_key, float(raw), unit)
                if values:
                    limits[metric_key] = values
                else:
                    limits.pop(metric_key, None)
            aggregation = {
                m: user_input.get(f"{m}_aggregation", DEFAULT_AGGREGATION)
                for m in linked
                if len(sources[m]) > 1
            }
            new_routine = {
                **copy.deepcopy(routine),
                "trigger": user_input.get(CONF_TRIGGER, routine["trigger"]),
                "every_days": int(user_input.get(CONF_EVERY_DAYS, routine["every_days"])),
            }
            if (amount := user_input.get(CONF_AMOUNT)) not in (None, ""):
                new_routine["amount"] = {"mode": "fixed", "ml": float(amount)}
            elif routine.get("amount", {}).get("mode") == "fixed":
                # cleared: back to the estimate from the pot size
                source = (
                    self._preset.routines[0] if self._preset and self._preset.routines else None
                )
                new_routine["amount"] = copy.deepcopy((source or DEFAULT_WATER_ROUTINE)["amount"])
            pot = {**(self._data.get(CONF_POT) or {}), "size": user_input.get(CONF_POT_SIZE)}
            try:
                data = build_plant_data(
                    name=self._data[CONF_NAME],
                    area_id=self._data[CONF_AREA_ID],
                    sources=sources,
                    preset_ref=self._data.get(CONF_PRESET_REF),
                    limits=limits,
                    routines=[new_routine],
                    aggregation=aggregation,
                    pot=pot,
                )
            except PlantValidationError as err:
                errors["base"] = err.key
            else:
                return self._finish(data)

        fields: dict[Any, Any] = {}
        suggested: dict[str, Any] = {}
        limits_now: dict[str, dict[str, float]] = self._data.get(CONF_LIMITS, {})
        for metric_key in linked:
            metric = METRICS[metric_key]
            unit = display_unit(metric, temperature_unit)
            lo = round(from_canonical(metric, metric.min_value, unit), 1)
            hi = round(from_canonical(metric, metric.max_value, unit), 1)
            for name in metric.limits:
                key = f"{metric_key}_{name}"
                fields[vol.Optional(key)] = NumberSelector(
                    NumberSelectorConfig(
                        min=min(lo, hi),
                        max=max(lo, hi),
                        step=metric.step,
                        unit_of_measurement=unit or "",
                        mode=NumberSelectorMode.BOX,
                    )
                )
                if (value := limits_now.get(metric_key, {}).get(name)) is not None:
                    suggested[key] = round(from_canonical(metric, value, unit), 1)
            if len(sources[metric_key]) > 1:
                fields[vol.Required(f"{metric_key}_aggregation", default=DEFAULT_AGGREGATION)] = (
                    SelectSelector(
                        SelectSelectorConfig(
                            options=list(AGGREGATIONS), translation_key="aggregation"
                        )
                    )
                )
                suggested[f"{metric_key}_aggregation"] = self._data.get(CONF_AGGREGATION, {}).get(
                    metric_key, DEFAULT_AGGREGATION
                )
        fields[vol.Required(CONF_TRIGGER)] = SelectSelector(
            SelectSelectorConfig(options=list(TRIGGERS), translation_key="watering_trigger")
        )
        fields[vol.Required(CONF_EVERY_DAYS)] = NumberSelector(
            NumberSelectorConfig(
                min=1, max=365, step=1, unit_of_measurement="days", mode=NumberSelectorMode.BOX
            )
        )
        fields[vol.Required(CONF_POT_SIZE)] = SelectSelector(
            SelectSelectorConfig(options=list(POT_SIZES), translation_key="pot_size")
        )
        fields[vol.Optional(CONF_AMOUNT)] = NumberSelector(
            NumberSelectorConfig(
                min=1, max=100000, step=10, unit_of_measurement="mL", mode=NumberSelectorMode.BOX
            )
        )
        if (routine.get("amount") or {}).get("mode") == "fixed":
            suggested[CONF_AMOUNT] = routine["amount"]["ml"]
        suggested[CONF_TRIGGER] = routine["trigger"]
        suggested[CONF_EVERY_DAYS] = routine["every_days"]
        suggested[CONF_POT_SIZE] = (self._data.get(CONF_POT) or {}).get("size", DEFAULT_POT_SIZE)

        preset_name = self._preset.name if self._preset else "other / not sure"
        notes = self._preset.notes if self._preset and self._preset.notes else "-"
        return self.async_show_form(
            step_id="care",
            data_schema=self.add_suggested_values_to_schema(
                vol.Schema(fields), user_input or suggested
            ),
            errors=errors,
            description_placeholders={"preset": preset_name, "notes": notes},
        )

    def _finish(self, data: dict[str, Any]) -> SubentryFlowResult:
        if not self._editing:
            return self.async_create_entry(title=data[CONF_NAME], data=data)
        entry = self._get_entry()
        subentry = self._get_reconfigure_subentry()
        async_apply_area_move(
            self.hass,
            entry,
            subentry.subentry_id,
            data[CONF_SOURCES],
            old_area_id=subentry.data.get(CONF_AREA_ID),
            new_area_id=data[CONF_AREA_ID],
        )
        return self.async_update_and_abort(entry, subentry, title=data[CONF_NAME], data=data)


def _to_canonical(metric_key: str, value: float, unit: str | None) -> float:
    metric = METRICS[metric_key]
    if unit is None or (conversion := metric.units.get(unit)) is None:
        return value
    factor, offset = conversion
    return round(value * factor + offset, 2)
