"""Stand-ins for other integrations: a to-do list and Better ToDo's services."""

from __future__ import annotations

from typing import Any

from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    MockModule,
    MockPlatform,
    mock_integration,
    mock_platform,
)

from homeassistant import config_entries
from homeassistant.components.todo import TodoItem, TodoListEntity, TodoListEntityFeature
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, ServiceCall, ServiceResponse, SupportsResponse
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.entity_platform import AddEntitiesCallback


class _FakeFlow(config_entries.ConfigFlow):
    """Config flow stub: HA needs a handler for the fake integration's entry."""

    VERSION = 1


class FakeTodoList(TodoListEntity):
    """An in-memory to-do list."""

    _attr_supported_features = (
        TodoListEntityFeature.CREATE_TODO_ITEM
        | TodoListEntityFeature.UPDATE_TODO_ITEM
        | TodoListEntityFeature.DELETE_TODO_ITEM
        | TodoListEntityFeature.SET_DESCRIPTION_ON_ITEM
        | TodoListEntityFeature.SET_DUE_DATE_ON_ITEM
    )

    def __init__(self, name: str) -> None:
        """Initialise the list."""
        self._attr_name = name
        self._attr_unique_id = f"fake_{name}"
        self._attr_todo_items: list[TodoItem] = []
        self._n = 0

    @property
    def items(self) -> list[TodoItem]:
        """All items."""
        return list(self._attr_todo_items or [])

    async def async_create_todo_item(self, item: TodoItem) -> None:
        """Add an item."""
        self._n += 1
        item.uid = f"item{self._n}"
        self._attr_todo_items.append(item)
        self.async_write_ha_state()

    async def async_update_todo_item(self, item: TodoItem) -> None:
        """Replace an item."""
        self._attr_todo_items = [item if i.uid == item.uid else i for i in self._attr_todo_items]
        self.async_write_ha_state()

    async def async_delete_todo_items(self, uids: list[str]) -> None:
        """Delete items."""
        self._attr_todo_items = [i for i in self._attr_todo_items if i.uid not in uids]
        self.async_write_ha_state()


async def setup_fake_todo(hass: HomeAssistant, name: str = "Chores") -> FakeTodoList:
    """Set up a fake integration providing one to-do list (todo.<name>)."""
    entity = FakeTodoList(name)

    async def setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
        await hass.config_entries.async_forward_entry_setups(entry, [Platform.TODO])
        return True

    async def platform_setup_entry(
        hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback
    ) -> None:
        async_add_entities([entity])

    mock_integration(hass, MockModule("fake_todo", async_setup_entry=setup_entry))
    mock_platform(hass, "fake_todo.config_flow")
    config_entries.HANDLERS["fake_todo"] = _FakeFlow  # test-only domain
    mock_platform(hass, "fake_todo.todo", MockPlatform(async_setup_entry=platform_setup_entry))
    entry = MockConfigEntry(domain="fake_todo")
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entity


class FakeBetterTodo:
    """Better ToDo's task services (as seen on HA 2026.11 with Better ToDo 1.2)."""

    def __init__(self, hass: HomeAssistant, list_name: str = "Shared Chores") -> None:
        """Register the services and a Better ToDo list entity (todo.shared_chores)."""
        self.hass = hass
        self.calls: list[tuple[str, dict[str, Any]]] = []
        self.tasks: dict[str, dict[str, Any]] = {}
        self._n = 0
        self.entity_id = (
            er.async_get(hass)
            .async_get_or_create(
                "todo",
                "better_todo",
                "list_1",
                suggested_object_id="shared_chores",
                original_name=list_name,
            )
            .entity_id
        )
        hass.services.async_register(
            "better_todo", "add_task", self._add, supports_response=SupportsResponse.OPTIONAL
        )
        for name in ("update_task", "complete_task", "remove_task"):
            hass.services.async_register("better_todo", name, self._other)

    async def _add(self, call: ServiceCall) -> ServiceResponse:
        self.calls.append(("add_task", dict(call.data)))
        self._n += 1
        task_id = f"bt{self._n}"
        self.tasks[task_id] = dict(call.data)
        return {"task_id": task_id}

    async def _other(self, call: ServiceCall) -> None:
        self.calls.append((call.service, dict(call.data)))
        task_id = call.data["task_id"]
        if task_id not in self.tasks:
            raise ServiceValidationError(f"No task {task_id}")
        if call.service == "complete_task":
            self.complete(task_id, by=None)
        elif call.service == "remove_task":
            del self.tasks[task_id]

    def complete(self, task_id: str, by: str | None) -> None:
        """Tick a task off (like the user would), firing Better ToDo's event."""
        self.tasks[task_id]["done"] = True
        self.hass.bus.async_fire(
            "better_todo_item_completed", {"task_id": task_id, "title": "", "by": by}
        )

    def called(self, service: str) -> list[dict[str, Any]]:
        """Data of every call to `service`."""
        return [data for name, data in self.calls if name == service]
