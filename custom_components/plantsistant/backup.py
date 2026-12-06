"""Backups of the household's plants (SPEC §12).

Plantsistant never throws a household's plants away. Snapshots of every plant (its
settings, its sensors, when it was last watered) and of the household's own plant
types are kept in `.storage/plantsistant.backups`:

- every day at 03:00 (the last 7 are kept),
- when someone presses "Back up now" (the last 10),
- before an update to another Plantsistant version (the last 5),
- before a restore (the last 5).

Restoring is a two-step, non-destructive process. `async_review` compares a backup
with the plants as they are now and lists, per plant, what would happen and what is in
the way (sensors that no longer exist, a room that was deleted, a plant that has
changed since). The household then decides per plant (or for several at once), and
`async_restore` applies only those decisions, after backing up the current plants.
Plants that are not in the backup are never touched.
"""

from __future__ import annotations

from collections.abc import Callable
import copy
from datetime import datetime
import logging
from types import MappingProxyType
from typing import Any, Final

from homeassistant.config_entries import ConfigEntry, ConfigEntryState, ConfigSubentry
from homeassistant.const import CONF_NAME
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import area_registry as ar, entity_registry as er
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util, ulid as ulid_util

from .care import CareStore
from .const import CONF_AREA_ID, CONF_PRESET_REF, CONF_SOURCES, DOMAIN, SUBENTRY_PLANT
from .metrics import METRICS
from .plant import exclusive_sources_in_use
from .presets import SOURCE_HOUSEHOLD, PresetLibrary

_LOGGER = logging.getLogger(__name__)

STORE_VERSION: Final = 1
STORE_KEY: Final = f"{DOMAIN}.backups"

REASON_DAILY: Final = "daily"
REASON_MANUAL: Final = "manual"
REASON_UPDATE: Final = "update"
REASON_BEFORE_RESTORE: Final = "before_restore"
REASON_IMPORTED: Final = "imported"
KEEP: Final = {
    REASON_DAILY: 7,
    REASON_MANUAL: 10,
    REASON_UPDATE: 5,
    REASON_BEFORE_RESTORE: 5,
    REASON_IMPORTED: 5,
}
DAILY_AT: Final = {"hour": 3, "minute": 0, "second": 0}

# Care state worth restoring (a due flag or an open to-do task is worked out again).
CARE_FIELDS: Final = (
    "since",
    "last_watered",
    "last_watered_source",
    "last_watered_by",
    "last_watered_by_name",
    "waterings",
)

# Review outcomes per plant
STATE_NEW: Final = "new"  # not in HA any more: will be added back
STATE_SAME: Final = "same"  # unchanged since the backup: nothing to do
STATE_CHANGED: Final = "changed"  # edited since the backup: keep or replace

ACTION_RESTORE: Final = "restore"  # add back / replace (without anything missing)
ACTION_SKIP: Final = "skip"  # leave as it is now
ACTIONS: Final = (ACTION_RESTORE, ACTION_SKIP)


class BackupError(Exception):
    """A backup could not be found or read."""

    def __init__(self, key: str, detail: str = "") -> None:
        """Initialise the error with a translation key."""
        super().__init__(f"{key}: {detail}" if detail else key)
        self.key = key


def _plant_snapshot(subentry: ConfigSubentry) -> dict[str, Any]:
    return {
        "plant_id": subentry.subentry_id,
        "title": subentry.title,
        "data": copy.deepcopy(dict(subentry.data)),
    }


def _summary(backup: dict[str, Any]) -> dict[str, Any]:
    """Return a backup without its contents (for lists)."""
    return {
        "id": backup["id"],
        "created": backup["created"],
        "reason": backup["reason"],
        "version": backup.get("version"),
        "plants": [p["title"] for p in backup.get("plants", [])],
        **({"from_version": backup["from_version"]} if backup.get("from_version") else {}),
    }


class BackupManager:
    """Takes, keeps and restores backups of the household's plants."""

    def __init__(
        self,
        hass: HomeAssistant,
        library: PresetLibrary,
        care_store: CareStore,
        version: str,
    ) -> None:
        """Initialise the manager. Call `async_load` before use."""
        self.hass = hass
        self._library = library
        self._care = care_store
        self.version = version
        self._store: Store[dict[str, Any]] = Store(hass, STORE_VERSION, STORE_KEY)
        self._backups: list[dict[str, Any]] = []
        self._last_version: str | None = None
        self._unsub: Callable[[], None] | None = None

    async def async_load(self) -> None:
        """Load the backups from disk."""
        stored = await self._store.async_load() or {}
        self._backups = list(stored.get("backups", []))
        self._last_version = stored.get("last_version")

    @callback
    def async_start(self) -> None:
        """Back up every day."""

        async def _daily(_now: datetime) -> None:
            if self._hub() is not None:
                await self.async_create(REASON_DAILY)

        self._unsub = async_track_time_change(self.hass, _daily, **DAILY_AT)

    @callback
    def async_stop(self) -> None:
        """Stop the daily backup."""
        if self._unsub is not None:
            self._unsub()
            self._unsub = None

    async def async_backup_on_update(self) -> dict[str, Any] | None:
        """Back up the plants as they were, when Plantsistant runs a new version.

        Runs before the hub is set up (and so before any migration of its data).
        Returns the backup, or None when the version did not change or there is
        nothing to back up.
        """
        previous = self._last_version
        if previous == self.version:
            return None
        backup = None
        entry = self._hub(loaded=False)
        # No version recorded yet: either a first install (no plants) or an update
        # from a version without backups (plants), which is backed up too.
        if entry is not None and any(
            s.subentry_type == SUBENTRY_PLANT for s in entry.subentries.values()
        ):
            backup = await self.async_create(
                REASON_UPDATE, from_version=previous or "an earlier version"
            )
            _LOGGER.info(
                "Plantsistant %s -> %s: backed up %d plants first",
                previous,
                self.version,
                len(backup["plants"]),
            )
        self._last_version = self.version
        await self._async_write()
        return backup

    # --- reading -------------------------------------------------------------

    def summaries(self) -> list[dict[str, Any]]:
        """All backups, newest first, without their contents."""
        return [_summary(b) for b in reversed(self._backups)]

    def get(self, backup_id: str) -> dict[str, Any]:
        """Return a backup with its contents (also what is exported to a file)."""
        for backup in self._backups:
            if backup["id"] == backup_id:
                return copy.deepcopy(backup)
        raise BackupError("backup_not_found", backup_id)

    # --- taking --------------------------------------------------------------

    async def async_create(self, reason: str, **extra: Any) -> dict[str, Any]:
        """Back up all plants now. Returns the backup."""
        entry = self._hub(loaded=False)
        plants = (
            [
                _plant_snapshot(s)
                for s in entry.subentries.values()
                if s.subentry_type == SUBENTRY_PLANT
            ]
            if entry is not None
            else []
        )
        care = {}
        for plant in plants:
            if plant["plant_id"] in self._care.known_plants():
                state = self._care.plant(plant["plant_id"])
                care[plant["plant_id"]] = {k: state.get(k) for k in CARE_FIELDS}
        backup = {
            "id": ulid_util.ulid_now(),
            "created": dt_util.utcnow().isoformat(),
            "reason": reason,
            "version": self.version,
            **extra,
            "plants": plants,
            "care": care,
            "plant_types": self._household_types(),
        }
        self._backups.append(backup)
        self._rotate()
        await self._async_write()
        return _summary(backup)

    async def async_import(self, raw: Any) -> dict[str, Any]:
        """Keep a backup file the household uploaded (restored like any other backup)."""
        if not isinstance(raw, dict) or not isinstance(raw.get("plants"), list):
            raise BackupError("invalid_backup", "not a Plantsistant backup")
        plants = []
        for item in raw["plants"]:
            if (
                not isinstance(item, dict)
                or not isinstance(item.get("data"), dict)
                or not isinstance(item.get("plant_id"), str)
            ):
                raise BackupError("invalid_backup", "a plant is incomplete")
            title = str(item.get("title") or item["data"].get(CONF_NAME) or "Plant")
            plants.append({"plant_id": item["plant_id"], "title": title, "data": item["data"]})
        backup: dict[str, Any] = {
            "id": ulid_util.ulid_now(),
            "created": dt_util.utcnow().isoformat(),
            "reason": REASON_IMPORTED,
            "version": str(raw.get("version") or ""),
            "original_created": raw.get("created"),
            "plants": plants,
            "care": raw.get("care") if isinstance(raw.get("care"), dict) else {},
            "plant_types": raw.get("plant_types")
            if isinstance(raw.get("plant_types"), list)
            else [],
        }
        self._backups.append(backup)
        self._rotate()
        await self._async_write()
        return _summary(backup)

    # --- restoring -----------------------------------------------------------

    def review(self, backup_id: str) -> dict[str, Any]:
        """Return what restoring `backup_id` would do, plant by plant. Changes nothing."""
        backup = self.get(backup_id)
        entry = self._require_hub()
        plants = [self._review_plant(entry, backup, item) for item in backup["plants"]]
        return {"backup": _summary(backup), "plants": plants}

    async def async_restore(
        self, backup_id: str, decisions: dict[str, dict[str, Any]]
    ) -> dict[str, Any]:
        """Restore the plants of `backup_id` as decided by the household.

        `decisions` maps plant_id -> {"action": "restore" | "skip", "area_id"?}.
        Plants without a decision get the default from the review (restore new
        plants, leave changed ones as they are). The current plants are backed up
        first. Returns {restored, replaced, skipped, before_restore}.
        """
        backup = self.get(backup_id)
        entry = self._require_hub()
        reviews = {
            item["plant_id"]: self._review_plant(entry, backup, item) for item in backup["plants"]
        }
        before = await self.async_create(REASON_BEFORE_RESTORE)
        await self._async_restore_types(backup)

        result: dict[str, Any] = {
            "restored": [],
            "replaced": [],
            "skipped": [],
            "before_restore": before["id"],
        }
        for item in backup["plants"]:
            review = reviews[item["plant_id"]]
            decision = decisions.get(item["plant_id"]) or {}
            action = decision.get("action") or review["default"]
            area_id = decision.get("area_id") or review["area_id"]
            if (
                review["state"] == STATE_SAME
                or action != ACTION_RESTORE
                or not area_id
                or ar.async_get(self.hass).async_get_area(area_id) is None
            ):
                result["skipped"].append(item["title"])
                continue
            data = copy.deepcopy(item["data"])
            data[CONF_AREA_ID] = area_id
            data[CONF_SOURCES] = _without(data.get(CONF_SOURCES) or {}, review["dropped"])
            if review["state"] == STATE_NEW:
                self._add_plant(entry, item, data, backup.get("care", {}))
                result["restored"].append(item["title"])
            else:
                current = entry.subentries[item["plant_id"]]
                self.hass.config_entries.async_update_subentry(
                    entry, current, data=data, title=item["title"]
                )
                result["replaced"].append(item["title"])
        return result

    @callback
    def _review_plant(
        self, entry: ConfigEntry, backup: dict[str, Any], item: dict[str, Any]
    ) -> dict[str, Any]:
        """Compare one backed-up plant with HA as it is now."""
        data = item["data"]
        current = entry.subentries.get(item["plant_id"])
        if current is not None and current.subentry_type != SUBENTRY_PLANT:
            current = None
        if current is None:
            state = STATE_NEW
        elif dict(current.data) == data and current.title == item["title"]:
            state = STATE_SAME
        else:
            state = STATE_CHANGED

        ent_reg = er.async_get(self.hass)
        in_use = exclusive_sources_in_use(entry, exclude_plant_id=item["plant_id"])
        missing: list[dict[str, str]] = []
        in_use_by: list[dict[str, str]] = []
        for metric, sources in (data.get(CONF_SOURCES) or {}).items():
            for source in sources:
                entity_id = source.get("entity_id", "")
                if ent_reg.async_get(entity_id) is None and self.hass.states.get(entity_id) is None:
                    missing.append({"metric": metric, "entity_id": entity_id})
                elif (m := METRICS.get(metric)) is not None and m.exclusive and entity_id in in_use:
                    in_use_by.append(
                        {"metric": metric, "entity_id": entity_id, "plant": in_use[entity_id]}
                    )

        area_id = data.get(CONF_AREA_ID)
        area_missing = not area_id or ar.async_get(self.hass).async_get_area(area_id) is None
        type_key = (data.get(CONF_PRESET_REF) or {}).get("key")
        type_missing = bool(type_key) and self._library.get(type_key) is None
        type_in_backup = any(
            f"{SOURCE_HOUSEHOLD}:{t.get('id')}" == type_key for t in backup.get("plant_types", [])
        )
        default = ACTION_RESTORE if state == STATE_NEW else ACTION_SKIP
        return {
            "plant_id": item["plant_id"],
            "name": item["title"],
            "state": state,
            "area_id": None if area_missing else area_id,
            "area_missing": area_missing,
            "missing_sensors": missing,
            "sensors_in_use": in_use_by,
            "dropped": [s["entity_id"] for s in missing + in_use_by],
            # a household type that was deleted comes back with the plant
            "type_missing": type_missing and not type_in_backup,
            "needs_decision": state != STATE_SAME
            and bool(missing or in_use_by or area_missing or state == STATE_CHANGED),
            "default": default,
        }

    @callback
    def _add_plant(
        self,
        entry: ConfigEntry,
        item: dict[str, Any],
        data: dict[str, Any],
        care: dict[str, Any],
    ) -> None:
        """Add a plant back, under its old id (so its entities and history come back)."""
        plant_id = item["plant_id"]
        subentry = ConfigSubentry(
            data=MappingProxyType(data),
            subentry_type=SUBENTRY_PLANT,
            title=item["title"],
            unique_id=None,
            subentry_id=plant_id,
        )
        if plant_id not in self._care.known_plants() and isinstance(care.get(plant_id), dict):
            state = self._care.plant(plant_id)
            state.update({k: care[plant_id].get(k) for k in CARE_FIELDS if k in care[plant_id]})
            self._care.async_schedule_save()
        self.hass.config_entries.async_add_subentry(entry, subentry)

    async def _async_restore_types(self, backup: dict[str, Any]) -> None:
        """Bring back the household's own plant types that were deleted since."""
        for raw in backup.get("plant_types", []):
            if not isinstance(raw, dict) or not raw.get("id"):
                continue
            if self._library.get(f"{SOURCE_HOUSEHOLD}:{raw['id']}") is None:
                await self._library.async_restore_household(raw)

    # --- helpers -------------------------------------------------------------

    def _household_types(self) -> list[dict[str, Any]]:
        return [
            {k: v for k, v in p.as_dict().items() if k not in ("key", "source", "label")}
            for p in self._library.all()
            if p.source == SOURCE_HOUSEHOLD
        ]

    @callback
    def _hub(self, loaded: bool = True) -> ConfigEntry | None:
        for entry in self.hass.config_entries.async_entries(DOMAIN):
            if not loaded or entry.state is ConfigEntryState.LOADED:
                return entry
        return None

    def _require_hub(self) -> ConfigEntry:
        if (entry := self._hub()) is None:
            raise BackupError("not_set_up")
        return entry

    def _rotate(self) -> None:
        """Keep the newest few backups of each kind."""
        keep: list[dict[str, Any]] = []
        counts: dict[str, int] = {}
        for backup in reversed(self._backups):
            reason = backup.get("reason", REASON_MANUAL)
            counts[reason] = counts.get(reason, 0) + 1
            if counts[reason] <= KEEP.get(reason, KEEP[REASON_MANUAL]):
                keep.append(backup)
        self._backups = list(reversed(keep))

    async def _async_write(self) -> None:
        await self._store.async_save({"last_version": self._last_version, "backups": self._backups})


def _without(
    sources: dict[str, list[dict[str, str]]], dropped: list[str]
) -> dict[str, list[dict[str, str]]]:
    """Return sources without the dropped entities (and without metrics left empty)."""
    result = {}
    for metric, items in sources.items():
        kept = [s for s in items if s.get("entity_id") not in dropped]
        if kept:
            result[metric] = kept
    return result
