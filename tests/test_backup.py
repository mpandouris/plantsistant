"""Backups: daily, on demand, before updates; restore with a review (SPEC §12)."""

from __future__ import annotations

from datetime import timedelta
from typing import Any

from freezegun.api import FrozenDateTimeFactory
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
)
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.plantsistant.backup import KEEP, REASON_DAILY, BackupManager
from custom_components.plantsistant.const import DATA_BACKUPS, DOMAIN, HUB_TITLE
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar, entity_registry as er
from homeassistant.util import dt as dt_util

from .helpers import SensorFactory, create_plant, plants


async def _ws(client: Any, **msg: Any) -> Any:
    await client.send_json_auto_id(msg)
    reply = await client.receive_json()
    assert reply["success"], reply
    return reply["result"]


def _manager(hass: HomeAssistant) -> BackupManager:
    manager: BackupManager = hass.data[DOMAIN][DATA_BACKUPS]
    return manager


async def test_back_up_now_and_list(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
) -> None:
    """Anyone in the household can back up; the backup holds every plant."""
    await create_plant(hass, hub, office.id, {}, name="Basil")
    await create_plant(hass, hub, office.id, {}, name="Mint")
    client = await hass_ws_client(hass, hass_read_only_access_token)

    created = await _ws(client, type="plantsistant/backups/create")
    assert created["reason"] == "manual"
    assert sorted(created["plants"]) == ["Basil", "Mint"]

    [listed] = await _ws(client, type="plantsistant/backups/list")
    assert listed["id"] == created["id"]

    full = await _ws(client, type="plantsistant/backups/get", backup_id=created["id"])
    assert {p["title"] for p in full["plants"]} == {"Basil", "Mint"}
    assert all(p["data"]["area_id"] == office.id for p in full["plants"])


async def test_backup_service(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry
) -> None:
    """plantsistant.backup backs up from an automation."""
    await create_plant(hass, hub, office.id, {}, name="Basil")
    await hass.services.async_call(DOMAIN, "backup", blocking=True)
    [backup] = _manager(hass).summaries()
    assert backup["plants"] == ["Basil"]


async def test_daily_backup(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    freezer: FrozenDateTimeFactory,
) -> None:
    """A backup is taken every night at 03:00, and only the last week is kept."""
    await create_plant(hass, hub, office.id, {}, name="Basil")
    # a night or two later (whatever the time now), then a week and more of nights
    now = dt_util.now()
    next_night = (now + timedelta(days=1)).replace(hour=2, minute=59, second=0, microsecond=0)
    freezer.move_to(dt_util.as_utc(next_night))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()

    for _ in range(KEEP[REASON_DAILY] + 2):
        freezer.tick(timedelta(days=1))
        async_fire_time_changed(hass)
        await hass.async_block_till_done()
    backups = _manager(hass).summaries()
    assert len(backups) == KEEP[REASON_DAILY]
    assert {b["reason"] for b in backups} == {REASON_DAILY}


async def test_backup_before_update(
    hass: HomeAssistant, hass_storage: dict[str, Any], office: ar.AreaEntry
) -> None:
    """Running another version backs up the plants first, as they were."""
    hass_storage["plantsistant.backups"] = {
        "version": 1,
        "minor_version": 1,
        "key": "plantsistant.backups",
        "data": {"last_version": "0.0.1", "backups": []},
    }
    plant_data = {
        "name": "Basil",
        "area_id": office.id,
        "preset_ref": None,
        "sources": {},
        "aggregation": {},
        "limits": {},
        "routines": [
            {"kind": "water", "trigger": "interval", "every_days": 4, "amount": {"mode": "drain"}}
        ],
        "pot": {"size": "small"},
    }
    entry = MockConfigEntry(
        domain=DOMAIN,
        title=HUB_TITLE,
        data={},
        minor_version=2,
        subentries_data=[
            {"data": plant_data, "subentry_type": "plant", "title": "Basil", "unique_id": None}
        ],
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    [backup] = _manager(hass).summaries()
    assert backup["reason"] == "update"
    assert backup["from_version"] == "0.0.1"
    full = _manager(hass).get(backup["id"])
    assert full["plants"][0]["data"] == plant_data

    # the same version again: no new backup
    await _manager(hass).async_backup_on_update()
    assert len(_manager(hass).summaries()) == 1


async def test_restore_deleted_plant_without_missing_sensor(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """A deleted plant comes back under its old id; a sensor that is gone is left out."""
    sensors = SensorFactory(hass)
    moisture = sensors.sensor("pot_moisture", "moisture", "%", 40)
    temperature = sensors.sensor("pot_temperature", "temperature", "°C", 21)
    plant = await create_plant(
        hass,
        hub,
        office.id,
        {"soil_moisture": [moisture], "soil_temperature": [temperature]},
        name="Basil",
    )
    await _manager(hass).async_create("manual")
    [backup] = _manager(hass).summaries()

    hass.config_entries.async_remove_subentry(hub, plant.subentry_id)
    er.async_get(hass).async_remove(temperature)
    hass.states.async_remove(temperature)
    await hass.async_block_till_done()
    assert plants(hass, hub.entry_id) == []

    client = await hass_ws_client(hass)
    review = await _ws(client, type="plantsistant/backups/review", backup_id=backup["id"])
    [item] = review["plants"]
    assert item["state"] == "new"
    assert item["default"] == "restore"
    assert item["needs_decision"] is True
    assert item["missing_sensors"] == [{"metric": "soil_temperature", "entity_id": temperature}]
    assert plants(hass, hub.entry_id) == []  # reviewing changes nothing

    result = await _ws(
        client,
        type="plantsistant/backups/restore",
        backup_id=backup["id"],
        decisions={plant.subentry_id: {"action": "restore"}},
    )
    await hass.async_block_till_done()
    assert result["restored"] == ["Basil"]

    [restored] = plants(hass, hub.entry_id)
    assert restored.subentry_id == plant.subentry_id
    assert restored.data["sources"] == {
        "soil_moisture": [{"entity_id": moisture, "origin": "user"}]
    }
    # the plants as they were just before the restore were backed up too
    assert [b["reason"] for b in _manager(hass).summaries()] == ["before_restore", "manual"]


async def test_restore_skip_and_bulk(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """Skipped plants stay out; changed plants are kept unless replacing is chosen."""
    basil = await create_plant(hass, hub, office.id, {}, name="Basil")
    mint = await create_plant(hass, hub, office.id, {}, name="Mint")
    thyme = await create_plant(hass, hub, office.id, {}, name="Thyme")
    await _manager(hass).async_create("manual")
    [backup] = _manager(hass).summaries()

    hass.config_entries.async_remove_subentry(hub, basil.subentry_id)
    hass.config_entries.async_remove_subentry(hub, mint.subentry_id)
    hass.config_entries.async_update_subentry(
        hub, thyme, title="Lemon thyme", data={**thyme.data, "name": "Lemon thyme"}
    )
    await hass.async_block_till_done()

    client = await hass_ws_client(hass)
    review = await _ws(client, type="plantsistant/backups/review", backup_id=backup["id"])
    states = {p["name"]: (p["state"], p["default"]) for p in review["plants"]}
    assert states == {
        "Basil": ("new", "restore"),
        "Mint": ("new", "restore"),
        "Thyme": ("changed", "skip"),
    }

    result = await _ws(
        client,
        type="plantsistant/backups/restore",
        backup_id=backup["id"],
        decisions={mint.subentry_id: {"action": "skip"}},
    )
    await hass.async_block_till_done()
    assert result["restored"] == ["Basil"]
    assert sorted(result["skipped"]) == ["Mint", "Thyme"]
    assert sorted(p.title for p in plants(hass, hub.entry_id)) == ["Basil", "Lemon thyme"]

    result = await _ws(
        client,
        type="plantsistant/backups/restore",
        backup_id=backup["id"],
        decisions={thyme.subentry_id: {"action": "restore"}},
    )
    await hass.async_block_till_done()
    assert result["replaced"] == ["Thyme"]
    assert sorted(p.title for p in plants(hass, hub.entry_id)) == ["Basil", "Mint", "Thyme"]


async def test_restore_into_another_room(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """A plant whose room was deleted needs a room to come back to."""
    kitchen = ar.async_get(hass).async_create("Kitchen")
    basil = await create_plant(hass, hub, kitchen.id, {}, name="Basil")
    await _manager(hass).async_create("manual")
    [backup] = _manager(hass).summaries()
    hass.config_entries.async_remove_subentry(hub, basil.subentry_id)
    ar.async_get(hass).async_delete(kitchen.id)
    await hass.async_block_till_done()

    client = await hass_ws_client(hass)
    [item] = (await _ws(client, type="plantsistant/backups/review", backup_id=backup["id"]))[
        "plants"
    ]
    assert item["area_missing"] is True
    assert item["area_id"] is None

    # without a room it is skipped
    result = await _ws(client, type="plantsistant/backups/restore", backup_id=backup["id"])
    assert result["skipped"] == ["Basil"]

    result = await _ws(
        client,
        type="plantsistant/backups/restore",
        backup_id=backup["id"],
        decisions={basil.subentry_id: {"action": "restore", "area_id": office.id}},
    )
    await hass.async_block_till_done()
    assert result["restored"] == ["Basil"]
    [restored] = plants(hass, hub.entry_id)
    assert restored.data["area_id"] == office.id


async def test_sensor_now_used_by_another_plant(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """A soil sensor that moved to another plant is not taken back."""
    moisture = SensorFactory(hass).sensor("pot_moisture", "moisture", "%", 40)
    basil = await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, name="Basil")
    await _manager(hass).async_create("manual")
    [backup] = _manager(hass).summaries()
    hass.config_entries.async_remove_subentry(hub, basil.subentry_id)
    await hass.async_block_till_done()
    await create_plant(hass, hub, office.id, {"soil_moisture": [moisture]}, name="Mint")

    client = await hass_ws_client(hass)
    [item] = (await _ws(client, type="plantsistant/backups/review", backup_id=backup["id"]))[
        "plants"
    ]
    assert item["sensors_in_use"] == [
        {"metric": "soil_moisture", "entity_id": moisture, "plant": "Mint"}
    ]
    await _ws(client, type="plantsistant/backups/restore", backup_id=backup["id"])
    await hass.async_block_till_done()
    restored = {p.title: p for p in plants(hass, hub.entry_id)}
    assert restored["Basil"].data["sources"] == {}
    assert restored["Mint"].data["sources"]["soil_moisture"][0]["entity_id"] == moisture


async def test_export_and_import(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """A backup saved as a file can be loaded again; other files are refused."""
    await create_plant(hass, hub, office.id, {}, name="Basil")
    client = await hass_ws_client(hass)
    created = await _ws(client, type="plantsistant/backups/create")
    exported = await _ws(client, type="plantsistant/backups/get", backup_id=created["id"])

    imported = await _ws(client, type="plantsistant/backups/import", backup=exported)
    assert imported["reason"] == "imported"
    assert imported["plants"] == ["Basil"]

    await client.send_json_auto_id(
        {"type": "plantsistant/backups/import", "backup": {"hello": "world"}}
    )
    reply = await client.receive_json()
    assert not reply["success"]
    assert reply["error"]["code"] == "invalid_backup"
