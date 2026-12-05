"""Care tasks in a to-do list: hub options, generic lists and Better ToDo."""

from __future__ import annotations

from datetime import timedelta
from typing import Any

from freezegun.api import FrozenDateTimeFactory
import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_capture_events,
    async_fire_time_changed,
)

from custom_components.plantsistant.const import DOMAIN, EVENT_WATERED, HUB_TITLE
from homeassistant.components.todo import TodoItemStatus
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import area_registry as ar
from homeassistant.util import dt as dt_util

from .fakes import FakeBetterTodo, FakeTodoList, setup_fake_todo
from .helpers import SensorFactory, create_plant, entity_state

LIMITS = {"soil_moisture": {"min": 30, "max": 70}}


async def _hub(hass: HomeAssistant, **options: Any) -> MockConfigEntry:
    entry = MockConfigEntry(domain=DOMAIN, title=HUB_TITLE, data={}, options=options)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def _tick(hass: HomeAssistant, freezer: FrozenDateTimeFactory, **delta: Any) -> None:
    freezer.tick(timedelta(**delta))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()


def _open(todo: FakeTodoList) -> list[Any]:
    return [i for i in todo.items if i.status == TodoItemStatus.NEEDS_ACTION]


@pytest.fixture
def sensors(hass: HomeAssistant) -> SensorFactory:
    """Fake sensors."""
    return SensorFactory(hass)


# --- options --------------------------------------------------------------------------


async def test_options_flow(hass: HomeAssistant) -> None:
    """The hub's settings page stores the list and how tasks are filed."""
    hub = await _hub(hass)
    hass.states.async_set("person.alex", "home")
    hass.states.async_set("person.sam", "home")
    result = await hass.config_entries.options.async_init(hub.entry_id)
    assert result["type"] is FlowResultType.FORM
    # nobody is pre-selected: who gets the tasks is the household's choice
    [assignees] = [k for k in result["data_schema"].schema if str(k) == "assignees"]
    assert (assignees.description or {}).get("suggested_value") is None

    result = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {
            "todo_entity": "todo.chores",
            "assignees": ["person.alex"],
            "tags": "plants, house",
            "on_clear": "remove",
        },
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert hub.options == {
        "todo_entity": "todo.chores",
        "assignees": ["person.alex"],
        "tags": "plants, house",
        "on_clear": "remove",
    }


async def test_no_list_no_tasks(
    hass: HomeAssistant, office: ar.AreaEntry, sensors: SensorFactory
) -> None:
    """Without a list in the options nothing is filed (and nothing breaks)."""
    todo = await setup_fake_todo(hass)
    hub = await _hub(hass)
    moisture = sensors.sensor("probe", "moisture", "%", 12)
    plant = await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, LIMITS)
    assert entity_state(hass, plant, "status").state == "needs_water"
    assert todo.items == []


# --- generic to-do list -----------------------------------------------------------------


async def test_generic_task_lifecycle(
    hass: HomeAssistant,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
) -> None:
    """Dry -> one task (with amount and reason); watered -> ticked off."""
    todo = await setup_fake_todo(hass)
    hub = await _hub(hass, todo_entity="todo.chores")
    moisture = sensors.sensor("probe", "moisture", "%", 12)
    plant = await create_plant(
        hass, hub, office.id, {"soil_moisture": [moisture]}, LIMITS, name="Spiky"
    )
    await hass.async_block_till_done()

    [item] = _open(todo)
    assert item.summary == "Water Spiky (Office), about 300 ml"
    assert "Soil moisture is 12% (minimum 30%)." in (item.description or "")
    assert f"plantsistant:{plant.subentry_id}" in (item.description or "")
    assert item.due == dt_util.now().date()

    # watering noticed by the sensor ticks the task off
    await _tick(hass, freezer, minutes=5)
    sensors.set(moisture, 45)
    await hass.async_block_till_done()
    assert _open(todo) == []
    assert [i.status for i in todo.items] == [TodoItemStatus.COMPLETED]


async def test_generic_remove_on_clear(
    hass: HomeAssistant,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
) -> None:
    """on_clear=remove deletes the task instead of ticking it off."""
    todo = await setup_fake_todo(hass)
    hub = await _hub(hass, todo_entity="todo.chores", on_clear="remove")
    moisture = sensors.sensor("probe", "moisture", "%", 12)
    await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, LIMITS)
    await hass.async_block_till_done()
    assert len(todo.items) == 1
    await _tick(hass, freezer, minutes=5)
    sensors.set(moisture, 45)
    await hass.async_block_till_done()
    assert todo.items == []


async def test_tick_in_list_counts_as_watered(
    hass: HomeAssistant, office: ar.AreaEntry, freezer: FrozenDateTimeFactory
) -> None:
    """Ticking the task off in the list waters the plant (interval plant)."""
    todo = await setup_fake_todo(hass)
    hub = await _hub(hass, todo_entity="todo.chores")
    plant = await create_plant(hass, hub, office.id, {}, name="Fern")
    await _tick(hass, freezer, days=7, minutes=1)
    [item] = _open(todo)
    assert item.summary == "Water Fern (Office), about 300 ml"
    assert "no watering recorded yet" in (item.description or "")
    watered = async_capture_events(hass, EVENT_WATERED)

    await hass.services.async_call(
        "todo",
        "update_item",
        {"entity_id": "todo.chores", "item": item.uid, "status": "completed"},
        blocking=True,
    )
    await hass.async_block_till_done()
    assert [e.data["source"] for e in watered] == ["todo"]
    assert entity_state(hass, plant, "status").state == "no_sensors"
    assert entity_state(hass, plant, "last_watered").attributes["source"] == "todo"


async def test_no_duplicate_tasks_after_reload(
    hass: HomeAssistant, office: ar.AreaEntry, sensors: SensorFactory
) -> None:
    """Reloading (or restarting) keeps one task per plant."""
    todo = await setup_fake_todo(hass)
    hub = await _hub(hass, todo_entity="todo.chores")
    moisture = sensors.sensor("probe", "moisture", "%", 12)
    await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, LIMITS)
    await hass.async_block_till_done()
    assert await hass.config_entries.async_reload(hub.entry_id)
    await hass.async_block_till_done()
    assert len(_open(todo)) == 1


async def test_deleted_task_is_recreated(
    hass: HomeAssistant, office: ar.AreaEntry, sensors: SensorFactory
) -> None:
    """A task deleted from the list comes back if the plant is still dry."""
    todo = await setup_fake_todo(hass)
    hub = await _hub(hass, todo_entity="todo.chores")
    moisture = sensors.sensor("probe", "moisture", "%", 12)
    await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, LIMITS)
    await hass.async_block_till_done()
    [item] = todo.items
    await hass.services.async_call(
        "todo", "remove_item", {"entity_id": "todo.chores", "item": [item.uid]}, blocking=True
    )
    await hass.async_block_till_done()
    assert todo.items == []
    assert await hass.config_entries.async_reload(hub.entry_id)
    await hass.async_block_till_done()
    assert len(_open(todo)) == 1


# --- Better ToDo ----------------------------------------------------------------------


async def test_better_todo_assigns_and_tags(
    hass: HomeAssistant,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
) -> None:
    """Better ToDo lists get assignees and tags; Better ToDo's own tick counts as watered."""
    better = FakeBetterTodo(hass)
    hub = await _hub(
        hass,
        todo_entity=better.entity_id,
        assignees=["person.alex", "person.sam"],
        tags="plants",
    )
    moisture = sensors.sensor("probe", "moisture", "%", 12)
    plant = await create_plant(
        hass, hub, office.id, {"soil_moisture": [moisture]}, LIMITS, name="Spiky"
    )
    await hass.async_block_till_done()

    [added] = better.called("add_task")
    assert added["list"] == "Shared Chores"  # by name, as Better ToDo expects
    assert added["title"] == "Water Spiky (Office), about 300 ml"
    assert added["assigned_to"] == ["person.alex", "person.sam"]
    assert added["tags"] == "plants"
    assert added["due_date"] == dt_util.now().date().isoformat()

    watered = async_capture_events(hass, EVENT_WATERED)
    better.complete("bt1", by="Sam")
    await hass.async_block_till_done()
    assert [(e.data["source"], e.data["by"]) for e in watered] == [("todo", "Sam")]
    assert entity_state(hass, plant, "last_watered").attributes["by"] == "Sam"
    assert better.called("complete_task") == []  # already done in the list


async def test_better_todo_completed_by_plantsistant(
    hass: HomeAssistant,
    office: ar.AreaEntry,
    sensors: SensorFactory,
    freezer: FrozenDateTimeFactory,
) -> None:
    """When the sensor notices the watering, the task is completed, without a second watering."""
    better = FakeBetterTodo(hass)
    hub = await _hub(hass, todo_entity=better.entity_id)
    moisture = sensors.sensor("probe", "moisture", "%", 12)
    await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, LIMITS)
    await hass.async_block_till_done()
    watered = async_capture_events(hass, EVENT_WATERED)

    await _tick(hass, freezer, minutes=5)
    sensors.set(moisture, 45)
    await hass.async_block_till_done()
    assert [d["task_id"] for d in better.called("complete_task")] == ["bt1"]
    assert [e.data["source"] for e in watered] == ["sensor"]  # not also "todo"


async def test_better_todo_update_instead_of_duplicate(
    hass: HomeAssistant, office: ar.AreaEntry, sensors: SensorFactory
) -> None:
    """An existing task is updated on reload, not added again."""
    better = FakeBetterTodo(hass)
    hub = await _hub(hass, todo_entity=better.entity_id)
    moisture = sensors.sensor("probe", "moisture", "%", 12)
    await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, LIMITS)
    await hass.async_block_till_done()
    assert await hass.config_entries.async_reload(hub.entry_id)
    await hass.async_block_till_done()
    assert len(better.called("add_task")) == 1
    assert [d["task_id"] for d in better.called("update_task")] == ["bt1"]


async def test_better_todo_unassigned_by_default(
    hass: HomeAssistant, office: ar.AreaEntry, sensors: SensorFactory
) -> None:
    """With nobody chosen, Better ToDo tasks are created unassigned."""
    better = FakeBetterTodo(hass)
    hub = await _hub(hass, todo_entity=better.entity_id)
    moisture = sensors.sensor("probe", "moisture", "%", 12)
    await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, LIMITS)
    await hass.async_block_till_done()
    [added] = better.called("add_task")
    assert "assigned_to" not in added


async def test_deleted_plant_task_is_removed(
    hass: HomeAssistant, office: ar.AreaEntry, sensors: SensorFactory
) -> None:
    """Deleting a plant that needs water removes its task from the list."""
    todo = await setup_fake_todo(hass)
    hub = await _hub(hass, todo_entity="todo.chores")
    moisture = sensors.sensor("probe", "moisture", "%", 12)
    plant = await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, LIMITS)
    await hass.async_block_till_done()
    assert len(_open(todo)) == 1

    hass.config_entries.async_remove_subentry(hub, plant.subentry_id)
    await hass.async_block_till_done()
    assert todo.items == []
    store = hass.data[DOMAIN]["care_store"]
    assert plant.subentry_id not in store.known_plants()
