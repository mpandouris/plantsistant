"""Care tasks in a to-do list (SPEC §8).

When a plant needs water, a task like "Water Spiky (Living Room), about 300 ml" is put in
the to-do list chosen in the hub options. It is ticked off (or removed) when the plant is
watered, and ticking it in the list counts as watering the plant.

Backends:
- Generic: any `todo.*` entity, through HA's standard todo services.
- Better ToDo: when the list belongs to Better ToDo, its own services are used so tasks
  can be assigned to people and tagged.

One task per plant at most: the task id is stored with the plant's care state and the
task is updated rather than added again. On start-up the manager reconciles the list
with what is actually due.
"""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from dataclasses import dataclass
from datetime import date
import logging
from typing import Any, Protocol

from homeassistant.components.todo import TodoListEntityFeature
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import ATTR_SUPPORTED_FEATURES
from homeassistant.core import CALLBACK_TYPE, Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import area_registry as ar, entity_registry as er
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.util import dt as dt_util
from homeassistant.util.unit_system import US_CUSTOMARY_SYSTEM

from .care import CareStore
from .const import (
    CONF_AREA_ID,
    CONF_ASSIGNEES,
    CONF_ON_CLEAR,
    CONF_TAGS,
    CONF_TODO_ENTITY,
    DEFAULT_TAGS,
    EVENT_CARE_CLEARED,
    EVENT_CARE_DUE,
    ON_CLEAR_COMPLETE,
)
from .runtime import PlantRuntime

_LOGGER = logging.getLogger(__name__)

BETTER_TODO = "better_todo"
BETTER_TODO_COMPLETED = "better_todo_item_completed"
ML_PER_FL_OZ = 29.5735


@dataclass(slots=True)
class TaskContent:
    """What a care task says."""

    title: str
    notes: str
    due: date


OnCompleted = Callable[[str, str | None], None]
"""Called with (task_id, who) when a watched task is ticked off in the list."""
OnMissing = Callable[[str], None]
"""Called with a task_id that disappeared from the list."""


class TaskBackend(Protocol):
    """A to-do list care tasks can be put in."""

    entity_id: str

    async def async_create(self, content: TaskContent) -> str | None:
        """Add a task; return its id."""

    async def async_update(self, task_id: str, content: TaskContent) -> bool:
        """Update a task; False if it no longer exists."""

    async def async_close(self, task_id: str, *, complete: bool) -> None:
        """Tick off (complete=True) or remove a task."""

    @callback
    def async_listen(
        self, watched: Callable[[], set[str]], on_completed: OnCompleted, on_missing: OnMissing
    ) -> CALLBACK_TYPE:
        """Report ticks (and deletions, where the list can tell) of watched tasks."""


class GenericTodoBackend:
    """Any `todo.*` entity, through HA's todo services."""

    def __init__(self, hass: HomeAssistant, entity_id: str) -> None:
        """Initialise the backend."""
        self.hass = hass
        self.entity_id = entity_id

    def _supports(self, feature: TodoListEntityFeature) -> bool:
        state = self.hass.states.get(self.entity_id)
        features = int(state.attributes.get(ATTR_SUPPORTED_FEATURES, 0)) if state else 0
        return bool(features & feature)

    async def _items(self, statuses: list[str]) -> list[dict[str, Any]]:
        response = await self.hass.services.async_call(
            "todo",
            "get_items",
            {"entity_id": self.entity_id, "status": statuses},
            blocking=True,
            return_response=True,
        )
        result: dict[str, Any] = (response or {}).get(self.entity_id, {})  # type: ignore[assignment]
        items: list[dict[str, Any]] = result.get("items", [])
        return items

    async def async_create(self, content: TaskContent) -> str | None:
        """Add the item, then look up its uid (the add service doesn't return it)."""
        data: dict[str, Any] = {"entity_id": self.entity_id, "item": content.title}
        if self._supports(TodoListEntityFeature.SET_DESCRIPTION_ON_ITEM):
            data["description"] = content.notes
        if self._supports(TodoListEntityFeature.SET_DUE_DATE_ON_ITEM):
            data["due_date"] = content.due
        await self.hass.services.async_call("todo", "add_item", data, blocking=True)
        matches = [
            i for i in await self._items(["needs_action"]) if i.get("summary") == content.title
        ]
        return str(matches[-1]["uid"]) if matches else None

    async def async_update(self, task_id: str, content: TaskContent) -> bool:
        """Rename / re-describe the item."""
        open_ids = {str(i.get("uid")) for i in await self._items(["needs_action"])}
        if task_id not in open_ids:
            return False
        data: dict[str, Any] = {
            "entity_id": self.entity_id,
            "item": task_id,
            "rename": content.title,
        }
        if self._supports(TodoListEntityFeature.SET_DESCRIPTION_ON_ITEM):
            data["description"] = content.notes
        await self.hass.services.async_call("todo", "update_item", data, blocking=True)
        return True

    async def async_close(self, task_id: str, *, complete: bool) -> None:
        """Tick off or remove the item."""
        try:
            if complete:
                await self.hass.services.async_call(
                    "todo",
                    "update_item",
                    {"entity_id": self.entity_id, "item": task_id, "status": "completed"},
                    blocking=True,
                )
            else:
                await self.hass.services.async_call(
                    "todo",
                    "remove_item",
                    {"entity_id": self.entity_id, "item": [task_id]},
                    blocking=True,
                )
        except HomeAssistantError as err:
            _LOGGER.debug("Could not close task %s in %s: %s", task_id, self.entity_id, err)

    @callback
    def async_listen(
        self, watched: Callable[[], set[str]], on_completed: OnCompleted, on_missing: OnMissing
    ) -> CALLBACK_TYPE:
        """Check the list whenever its state (open count) changes: a tick or a delete."""

        async def _check() -> None:
            ids = watched()
            if not ids:
                return
            items = {str(i.get("uid")): i for i in await self._items(["needs_action", "completed"])}
            for task_id in ids:
                item = items.get(task_id)
                if item is None:
                    on_missing(task_id)
                elif item.get("status") == "completed":
                    on_completed(task_id, None)

        @callback
        def _on_change(event: Event[EventStateChangedData]) -> None:
            self.hass.async_create_task(_check())

        return async_track_state_change_event(self.hass, [self.entity_id], _on_change)


class BetterTodoBackend:
    """A Better ToDo list: tasks get assignees and tags."""

    def __init__(
        self,
        hass: HomeAssistant,
        entity_id: str,
        list_name: str,
        assignees: list[str],
        tags: str,
    ) -> None:
        """Initialise the backend."""
        self.hass = hass
        self.entity_id = entity_id
        self.list_name = list_name
        self.assignees = assignees
        self.tags = tags

    async def async_create(self, content: TaskContent) -> str | None:
        """Add a task with assignees and tags."""
        data: dict[str, Any] = {
            "list": self.list_name,
            "title": content.title,
            "notes": content.notes,
            "due_date": content.due.isoformat(),
        }
        if self.assignees:
            data["assigned_to"] = self.assignees
        if self.tags:
            data["tags"] = self.tags
        response = await self.hass.services.async_call(
            BETTER_TODO, "add_task", data, blocking=True, return_response=True
        )
        task_id = (response or {}).get("task_id")
        return str(task_id) if task_id else None

    async def async_update(self, task_id: str, content: TaskContent) -> bool:
        """Update title and notes; False if the task is gone."""
        try:
            await self.hass.services.async_call(
                BETTER_TODO,
                "update_task",
                {"task_id": task_id, "new_title": content.title, "notes": content.notes},
                blocking=True,
            )
        except HomeAssistantError:
            return False
        return True

    async def async_close(self, task_id: str, *, complete: bool) -> None:
        """Complete or remove the task."""
        try:
            await self.hass.services.async_call(
                BETTER_TODO,
                "complete_task" if complete else "remove_task",
                {"task_id": task_id},
                blocking=True,
            )
        except HomeAssistantError as err:
            _LOGGER.debug("Could not close Better ToDo task %s: %s", task_id, err)

    @callback
    def async_listen(
        self, watched: Callable[[], set[str]], on_completed: OnCompleted, on_missing: OnMissing
    ) -> CALLBACK_TYPE:
        """Better ToDo fires an event on completion (with who did it, when known)."""

        @callback
        def _on_completed(event: Event[dict[str, Any]]) -> None:
            task_id = str(event.data.get("task_id"))
            if task_id in watched():
                on_completed(task_id, event.data.get("by"))

        return self.hass.bus.async_listen(BETTER_TODO_COMPLETED, _on_completed)


@callback
def async_get_backend(hass: HomeAssistant, options: dict[str, Any]) -> TaskBackend | None:
    """Return the backend for the configured list, or None if care tasks are off."""
    entity_id = options.get(CONF_TODO_ENTITY)
    if not entity_id:
        return None
    entry = er.async_get(hass).async_get(entity_id)
    if (
        entry is not None
        and entry.platform == BETTER_TODO
        and hass.services.has_service(BETTER_TODO, "add_task")
    ):
        # Better ToDo addresses lists by name. Use the name Better ToDo gave the entity
        # (not a name the user may have given it in HA), or a new list would be created.
        list_name = entry.original_name or entry.name
        if not list_name and (state := hass.states.get(entity_id)):
            list_name = state.name
        if list_name:
            return BetterTodoBackend(
                hass,
                entity_id,
                list_name,
                list(options.get(CONF_ASSIGNEES) or []),
                str(options.get(CONF_TAGS, DEFAULT_TAGS) or ""),
            )
    return GenericTodoBackend(hass, entity_id)


class TaskManager:
    """Keeps one care task per due plant in the chosen to-do list."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        runtimes: dict[str, PlantRuntime],
        store: CareStore,
    ) -> None:
        """Initialise the manager."""
        self.hass = hass
        self.runtimes = runtimes
        self.store = store
        self.options = dict(entry.options)
        self.backend = async_get_backend(hass, self.options)
        self._unsubs: list[CALLBACK_TYPE] = []
        self._lock = asyncio.Lock()
        # tasks we are closing ourselves: their "completed" echo is not a watering
        self._closing: set[str] = set()

    async def async_start(self) -> None:
        """Listen for care events and bring the list in line with what is due.

        Also forgets the care state of deleted plants (after removing their tasks).
        """
        if self.backend is not None:
            await self._remove_orphan_tasks()
            self._unsubs.append(self.hass.bus.async_listen(EVENT_CARE_DUE, self._on_care_event))
            self._unsubs.append(self.hass.bus.async_listen(EVENT_CARE_CLEARED, self._on_care_event))
            self._unsubs.append(
                self.backend.async_listen(
                    self._watched, self._on_task_completed, self._on_task_missing
                )
            )
            await self.async_reconcile()
        self.store.prune(set(self.runtimes))

    @callback
    def async_stop(self) -> None:
        """Stop listening."""
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()

    async def _remove_orphan_tasks(self) -> None:
        """Remove the tasks of plants that were deleted (from the card or from Settings)."""
        assert self.backend is not None
        for plant_id in self.store.known_plants():
            if plant_id in self.runtimes:
                continue
            task = self.store.task(plant_id)
            if not task or task.get("entity_id") != self.backend.entity_id:
                continue
            self._closing.add(task["id"])
            try:
                await self.backend.async_close(task["id"], complete=False)
            finally:
                self._closing.discard(task["id"])
                self.store.set_task(plant_id, None)

    async def async_reconcile(self) -> None:
        """One task for every due plant, none for the others."""
        for runtime in list(self.runtimes.values()):
            await self._sync(runtime)

    # --- events -----------------------------------------------------------------------

    @callback
    def _on_care_event(self, event: Event[dict[str, Any]]) -> None:
        if event.data.get("routine") != "water":
            return
        if (runtime := self.runtimes.get(str(event.data.get("plant_id")))) is not None:
            self.hass.async_create_task(self._sync(runtime))

    @callback
    def _watched(self) -> set[str]:
        assert self.backend is not None
        return {
            task["id"]
            for plant_id in self.runtimes
            if (task := self.store.task(plant_id))
            and task.get("entity_id") == self.backend.entity_id
            and task["id"] not in self._closing
        }

    @callback
    def _plant_for_task(self, task_id: str) -> str | None:
        for plant_id in self.runtimes:
            if (task := self.store.task(plant_id)) and task.get("id") == task_id:
                return plant_id
        return None

    @callback
    def _on_task_completed(self, task_id: str, by: str | None) -> None:
        """Ticked off in the list: the plant was watered."""
        if task_id in self._closing or (plant_id := self._plant_for_task(task_id)) is None:
            return
        self.store.set_task(plant_id, None)  # done in the list already: nothing to close
        self.runtimes[plant_id].async_mark_watered(source="todo", by=by)

    @callback
    def _on_task_missing(self, task_id: str) -> None:
        """Forget a task deleted from the list (a new one comes if still due later)."""
        if (plant_id := self._plant_for_task(task_id)) is not None:
            self.store.set_task(plant_id, None)

    # --- syncing ----------------------------------------------------------------------

    async def _sync(self, runtime: PlantRuntime) -> None:
        assert self.backend is not None
        async with self._lock:
            task = self.store.task(runtime.plant_id)
            if task and task.get("entity_id") != self.backend.entity_id:
                task = None  # the list changed in the options; old tasks stay where they are
                self.store.set_task(runtime.plant_id, None)
            if runtime.water_due:
                content = self._content(runtime)
                if task and await self.backend.async_update(task["id"], content):
                    return
                task_id = await self.backend.async_create(content)
                self.store.set_task(
                    runtime.plant_id,
                    {"entity_id": self.backend.entity_id, "id": task_id} if task_id else None,
                )
            elif task:
                complete = self.options.get(CONF_ON_CLEAR, ON_CLEAR_COMPLETE) == ON_CLEAR_COMPLETE
                self._closing.add(task["id"])
                try:
                    await self.backend.async_close(task["id"], complete=complete)
                    self.store.set_task(runtime.plant_id, None)
                    await asyncio.sleep(0)  # let the list's own echo pass while ignored
                finally:
                    self._closing.discard(task["id"])

    def _content(self, runtime: PlantRuntime) -> TaskContent:
        area = ar.async_get(self.hass).async_get_area(runtime.data.get(CONF_AREA_ID) or "")
        title = f"Water {runtime.name}"
        if area is not None:
            title += f" ({area.name})"
        title += f", {self._amount_text(runtime.water_amount)}"

        lines: list[str] = []
        moisture = runtime.readings.get("soil_moisture")
        limit = runtime.limits.get("soil_moisture", {}).get("min")
        if runtime.due_reason == "sensor" and moisture and moisture.value is not None:
            reason = f"Soil moisture is {moisture.value:.0f}%"
            if limit is not None:
                reason += f" (minimum {limit:.0f}%)"
            lines.append(reason + ".")
        else:
            every = int(runtime.routine.get("every_days", 7))
            last = runtime.last_watered
            if last is not None:
                when = dt_util.as_local(last).strftime("%d %b")
                lines.append(f"Watered every {every} days; last watered {when}.")
            else:
                lines.append(f"Watered every {every} days; no watering recorded yet.")
        lines.append(f"Ticking this off counts as watering {runtime.name}.")
        lines.append(f"plantsistant:{runtime.plant_id}")
        return TaskContent(title=title, notes="\n".join(lines), due=dt_util.now().date())

    def _amount_text(self, ml: float | None) -> str:
        if ml is None:
            return "until it drains"
        if self.hass.config.units is US_CUSTOMARY_SYSTEM:
            return f"about {max(1, round(ml / ML_PER_FL_OZ))} fl oz"
        return f"about {ml:.0f} ml"
