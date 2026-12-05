"""Hub config flow and the add/edit plant flow."""

from __future__ import annotations

from typing import Any

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.plantsistant.const import CONF_AREA_ID, DOMAIN, SUBENTRY_PLANT
from homeassistant.config_entries import SOURCE_RECONFIGURE, SOURCE_USER
from homeassistant.const import CONF_NAME
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType, InvalidData
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er
from homeassistant.util.unit_system import US_CUSTOMARY_SYSTEM

from .helpers import (
    SensorFactory,
    assert_plant,
    field_names,
    plant_device,
    plants,
    section_field,
    suggested,
)


async def test_user_flow_creates_hub(hass: HomeAssistant) -> None:
    """The hub is created after a confirm step."""
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert result["type"] is FlowResultType.FORM
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "Plantsistant"


async def test_only_one_hub(hass: HomeAssistant) -> None:
    """A second hub is refused."""
    MockConfigEntry(domain=DOMAIN, data={}).add_to_hass(hass)
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "single_instance_allowed"


# --- helpers -------------------------------------------------------------------------


@pytest.fixture
def sensors(hass: HomeAssistant) -> SensorFactory:
    """Fake sensors."""
    return SensorFactory(hass)


@pytest.fixture
def office_setup(
    hass: HomeAssistant, office: ar.AreaEntry, sensors: SensorFactory
) -> dict[str, str]:
    """Office with a Third Reality-like soil sensor and room sensors."""
    soil = sensors.device("Soil sensor 1", area_id=office.id)
    ids = {
        "moisture": sensors.sensor("soil1_moisture", "moisture", "%", 45, device=soil),
        "soil_temp": sensors.sensor("soil1_temperature", "temperature", "°C", 19, device=soil),
        "room_temp": sensors.sensor(
            "office_temperature", "temperature", "°C", 21, area_id=office.id
        ),
        "humidity": sensors.sensor("office_humidity", "humidity", "%", 50, area_id=office.id),
        "lux": sensors.sensor("office_lux", "illuminance", "lx", 4000, area_id=office.id),
    }
    ar.async_get(hass).async_update(
        office.id, temperature_entity_id=ids["room_temp"], humidity_entity_id=ids["humidity"]
    )
    return ids


async def _start(hass: HomeAssistant, hub: MockConfigEntry) -> dict[str, Any]:
    return await hass.config_entries.subentries.async_init(
        (hub.entry_id, SUBENTRY_PLANT), context={"source": SOURCE_USER}
    )


async def _configure(hass: HomeAssistant, flow_id: str, data: dict[str, Any]) -> dict[str, Any]:
    return await hass.config_entries.subentries.async_configure(flow_id, data)


async def _add_plant(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    name: str,
    area_id: str,
    *,
    preset: str = "none",
    soil: dict[str, Any] | None = None,
    room: dict[str, Any] | None = None,
    care: dict[str, Any] | None = None,
) -> dict[str, Any]:
    result = await _start(hass, hub)
    result = await _configure(
        hass, result["flow_id"], {CONF_NAME: name, CONF_AREA_ID: area_id, "preset": preset}
    )
    assert result["step_id"] == "sensors", result
    result = await _configure(hass, result["flow_id"], {"soil": soil or {}, "room": room or {}})
    assert result["step_id"] == "care", result
    # like the frontend: submit what the form pre-fills, plus the test's changes
    prefilled = {
        name: value
        for name in field_names(result["data_schema"])
        if (value := suggested(result["data_schema"], None, name)) is not None
    }
    result = await _configure(hass, result["flow_id"], prefilled | (care or {}))
    await hass.async_block_till_done()
    return result


# --- add ----------------------------------------------------------------------------


async def test_add_plant_full_flow(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry, office_setup: dict[str, str]
) -> None:
    """Preset + suggested sensors + adjusted limit -> a plant with its own copy."""
    result = await _start(hass, hub)
    assert result["step_id"] == "user"
    result = await _configure(
        hass,
        result["flow_id"],
        {CONF_NAME: "Spiky", CONF_AREA_ID: office.id, "preset": "builtin:snake_plant"},
    )
    assert result["step_id"] == "sensors"
    schema = result["data_schema"]
    # suggestions: the only soil sensor in the room, its own thermometer as soil
    # temperature, and the area's room sensors
    assert suggested(schema, "soil", "soil_moisture") == [office_setup["moisture"]]
    assert suggested(schema, "soil", "soil_temperature") == [office_setup["soil_temp"]]
    assert suggested(schema, "room", "air_temperature") == [office_setup["room_temp"]]
    assert suggested(schema, "room", "air_humidity") == [office_setup["humidity"]]
    assert suggested(schema, "room", "illuminance") == [office_setup["lux"]]

    result = await _configure(
        hass,
        result["flow_id"],
        {
            "soil": {"soil_moisture": [office_setup["moisture"]]},
            "room": {"air_temperature": [office_setup["room_temp"]]},
        },
    )
    assert result["step_id"] == "care"
    names = field_names(result["data_schema"])
    assert "soil_moisture_min" in names
    assert "air_temperature_max" in names
    assert "illuminance_min" not in names  # no light sensor linked
    assert suggested(result["data_schema"], None, "soil_moisture_min") == 15
    assert suggested(result["data_schema"], None, "watering_every_days") == 14

    result = await _configure(
        hass,
        result["flow_id"],
        {
            "soil_moisture_min": 20,
            "soil_moisture_max": 60,
            "air_temperature_min": 13,
            "air_temperature_max": 32,
            "watering_trigger": "sensor_or_interval",
            "watering_every_days": 10,
            "pot_size": "large",
        },
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()

    [plant] = plants(hass, hub.entry_id)
    data = plant.data
    assert data["preset_ref"] == {"key": "builtin:snake_plant", "version": 1}
    assert data["sources"] == {
        "soil_moisture": [{"entity_id": office_setup["moisture"], "origin": "area"}],
        "air_temperature": [{"entity_id": office_setup["room_temp"], "origin": "area"}],
    }
    assert data["limits"]["soil_moisture"] == {"min": 20.0, "max": 60.0}
    # dormant: kept from the preset for a light sensor linked later
    assert data["limits"]["illuminance"] == {"min": 500.0, "max": 30000.0}
    assert data["routines"][0]["every_days"] == 10
    assert data["pot"] == {"size": "large"}
    assert_plant(hass, plant, "Spiky", office.id, status="ok")

    # the preset itself is untouched
    library = hass.data[DOMAIN]["presets"]
    assert library.get("builtin:snake_plant").limits["soil_moisture"]["min"] == 15


async def test_add_plant_basics_errors(hass: HomeAssistant, hub: MockConfigEntry) -> None:
    """Bad name/area shows the error on the right field and creates nothing."""
    result = await _start(hass, hub)
    result = await _configure(
        hass, result["flow_id"], {CONF_NAME: "Basil", CONF_AREA_ID: "no_such_area"}
    )
    assert result["errors"] == {CONF_AREA_ID: "area_not_found"}
    result = await _configure(hass, result["flow_id"], {CONF_NAME: "  ", CONF_AREA_ID: "x"})
    assert result["errors"] == {CONF_NAME: "name_required"}
    assert plants(hass, hub.entry_id) == []


async def test_plant_without_sensors(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry
) -> None:
    """No sensors: the care step only asks about watering; status is no_sensors."""
    result = await _add_plant(hass, hub, "Fern", office.id, preset="builtin:fern")
    assert result["type"] is FlowResultType.CREATE_ENTRY
    [plant] = plants(hass, hub.entry_id)
    assert plant.data["sources"] == {}
    assert plant.data["limits"]["soil_moisture"] == {"min": 50.0, "max": 85.0}  # dormant
    assert_plant(hass, plant, "Fern", office.id, status="no_sensors")


async def test_soil_sensor_is_exclusive(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry, office_setup: dict[str, str]
) -> None:
    """A soil sensor linked to one plant is hidden from, and refused for, the next."""
    await _add_plant(
        hass, hub, "Spiky", office.id, soil={"soil_moisture": [office_setup["moisture"]]}
    )

    result = await _start(hass, hub)
    result = await _configure(
        hass, result["flow_id"], {CONF_NAME: "Basil", CONF_AREA_ID: office.id}
    )
    schema = result["data_schema"]
    assert suggested(schema, "soil", "soil_moisture") is None  # no longer suggested
    _, moisture_selector = section_field(schema, "soil", "soil_moisture")
    assert office_setup["moisture"] in moisture_selector.config["exclude_entities"]
    _, room_selector = section_field(schema, "room", "air_temperature")
    assert office_setup["room_temp"] not in room_selector.config["exclude_entities"]

    # HA's picker itself refuses an excluded sensor
    with pytest.raises(InvalidData):
        await _configure(
            hass,
            result["flow_id"],
            {"soil": {"soil_moisture": [office_setup["moisture"]]}, "room": {}},
        )

    # room sensors can be shared
    result = await _configure(
        hass,
        result["flow_id"],
        {"soil": {}, "room": {"air_temperature": [office_setup["room_temp"]]}},
    )
    assert result["step_id"] == "care"


async def test_own_sensors_are_not_offered(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry, office_setup: dict[str, str]
) -> None:
    """Plantsistant's own metric sensors are excluded from the pickers."""
    await _add_plant(
        hass, hub, "Spiky", office.id, soil={"soil_moisture": [office_setup["moisture"]]}
    )
    [plant] = plants(hass, hub.entry_id)
    own = "sensor.office_spiky_soil_moisture"
    result = await _start(hass, hub)
    result = await _configure(
        hass, result["flow_id"], {CONF_NAME: "Basil", CONF_AREA_ID: office.id}
    )
    _, selector = section_field(result["data_schema"], "soil", "soil_moisture")
    own_ids = [e for e in selector.config["exclude_entities"] if "spiky" in e]
    assert own_ids, (own, plant.subentry_id)


async def test_multiple_sources_ask_for_aggregation(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    sensors: SensorFactory,
) -> None:
    """Two probes in one pot: the care step asks how to combine them."""
    a = sensors.sensor("probe_a", "moisture", "%", 30)
    b = sensors.sensor("probe_b", "moisture", "%", 50)
    result = await _start(hass, hub)
    result = await _configure(
        hass, result["flow_id"], {CONF_NAME: "Planter", CONF_AREA_ID: office.id}
    )
    result = await _configure(
        hass, result["flow_id"], {"soil": {"soil_moisture": [a, b]}, "room": {}}
    )
    assert "soil_moisture_aggregation" in field_names(result["data_schema"])
    result = await _configure(
        hass,
        result["flow_id"],
        {
            "soil_moisture_aggregation": "min",
            "watering_trigger": "sensor",
            "watering_every_days": 7,
            "pot_size": "xl",
        },
    )
    await hass.async_block_till_done()
    [plant] = plants(hass, hub.entry_id)
    assert plant.data["aggregation"] == {"soil_moisture": "min"}


async def test_min_must_be_below_max(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry, sensors: SensorFactory
) -> None:
    """Crossed limits are refused."""
    probe = sensors.sensor("probe", "moisture", "%", 30)
    result = await _start(hass, hub)
    result = await _configure(hass, result["flow_id"], {CONF_NAME: "X", CONF_AREA_ID: office.id})
    result = await _configure(
        hass, result["flow_id"], {"soil": {"soil_moisture": [probe]}, "room": {}}
    )
    result = await _configure(
        hass,
        result["flow_id"],
        {
            "soil_moisture_min": 70,
            "soil_moisture_max": 40,
            "watering_trigger": "sensor",
            "watering_every_days": 7,
            "pot_size": "small",
        },
    )
    assert result["type"] is FlowResultType.FORM
    assert result["errors"] == {"base": "min_not_below_max"}


async def test_fahrenheit_limits(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry, office_setup: dict[str, str]
) -> None:
    """Limits are shown and entered in °F, stored in °C."""
    hass.config.units = US_CUSTOMARY_SYSTEM
    result = await _start(hass, hub)
    result = await _configure(
        hass,
        result["flow_id"],
        {CONF_NAME: "Monstera", CONF_AREA_ID: office.id, "preset": "builtin:monstera"},
    )
    result = await _configure(
        hass,
        result["flow_id"],
        {"soil": {}, "room": {"air_temperature": [office_setup["room_temp"]]}},
    )
    _, selector = section_field(result["data_schema"], None, "air_temperature_min")
    assert selector.config["unit_of_measurement"] == "°F"
    assert suggested(result["data_schema"], None, "air_temperature_min") == 59.0  # 15 °C
    result = await _configure(
        hass,
        result["flow_id"],
        {
            "air_temperature_min": 50,
            "air_temperature_max": 86,
            "watering_trigger": "interval",
            "watering_every_days": 7,
            "pot_size": "medium",
        },
    )
    await hass.async_block_till_done()
    [plant] = plants(hass, hub.entry_id)
    assert plant.data["limits"]["air_temperature"] == {"min": 10.0, "max": 30.0}


# --- edit ---------------------------------------------------------------------------


async def test_edit_plant_moves_area_and_swaps_room_sensors(
    hass: HomeAssistant,
    hub: MockConfigEntry,
    office: ar.AreaEntry,
    office_setup: dict[str, str],
    sensors: SensorFactory,
) -> None:
    """Moving a plant swaps area-suggested room sensors; user-picked ones stay."""
    await _add_plant(
        hass,
        hub,
        "Spiky",
        office.id,
        preset="builtin:snake_plant",
        soil={"soil_moisture": [office_setup["moisture"]]},
        room={"air_temperature": [office_setup["room_temp"]]},
    )
    [plant] = plants(hass, hub.entry_id)

    lounge = ar.async_get(hass).async_create("Lounge")
    lounge_temp = sensors.sensor("lounge_temperature", "temperature", "°C", 22, area_id=lounge.id)
    ar.async_get(hass).async_update(lounge.id, temperature_entity_id=lounge_temp)

    result = await hass.config_entries.subentries.async_init(
        (hub.entry_id, SUBENTRY_PLANT),
        context={"source": SOURCE_RECONFIGURE, "subentry_id": plant.subentry_id},
    )
    assert result["step_id"] == "user"
    assert suggested(result["data_schema"], None, "preset") == "builtin:snake_plant"
    result = await _configure(
        hass,
        result["flow_id"],
        {CONF_NAME: "Spiky", CONF_AREA_ID: lounge.id, "preset": "builtin:snake_plant"},
    )
    schema = result["data_schema"]
    assert suggested(schema, "soil", "soil_moisture") == [office_setup["moisture"]]  # kept
    assert suggested(schema, "room", "air_temperature") == [lounge_temp]  # swapped
    result = await _configure(
        hass,
        result["flow_id"],
        {
            "soil": {"soil_moisture": [office_setup["moisture"]]},
            "room": {"air_temperature": [lounge_temp]},
        },
    )
    # limits are kept because the preset did not change
    assert suggested(result["data_schema"], None, "soil_moisture_min") == 15
    result = await _configure(
        hass,
        result["flow_id"],
        {
            "soil_moisture_min": 18,
            "soil_moisture_max": 60,
            "air_temperature_min": 13,
            "air_temperature_max": 32,
            "watering_trigger": "sensor_or_interval",
            "watering_every_days": 14,
            "pot_size": "medium",
        },
    )
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "reconfigure_successful"
    await hass.async_block_till_done()

    [plant] = plants(hass, hub.entry_id)
    assert plant.data[CONF_AREA_ID] == lounge.id
    assert plant.data["sources"]["air_temperature"] == [
        {"entity_id": lounge_temp, "origin": "area"}
    ]
    assert plant.data["limits"]["soil_moisture"]["min"] == 18
    assert plant_device(hass, plant).area_id == lounge.id

    # the soil sensor is in the pot and moved too; the room thermometer stays
    ent_reg = er.async_get(hass)
    soil_entity = ent_reg.async_get(office_setup["moisture"])
    assert soil_entity is not None
    soil_device = dr.async_get(hass).async_get(soil_entity.device_id or "")
    assert soil_device is not None
    assert soil_device.area_id == lounge.id
    room_entity = ent_reg.async_get(office_setup["room_temp"])
    assert room_entity is not None
    assert room_entity.area_id == office.id


async def test_edit_plant_change_preset_reloads_values(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry, office_setup: dict[str, str]
) -> None:
    """Choosing another preset while editing loads that preset's values."""
    await _add_plant(
        hass, hub, "Mystery", office.id, soil={"soil_moisture": [office_setup["moisture"]]}
    )
    [plant] = plants(hass, hub.entry_id)
    result = await hass.config_entries.subentries.async_init(
        (hub.entry_id, SUBENTRY_PLANT),
        context={"source": SOURCE_RECONFIGURE, "subentry_id": plant.subentry_id},
    )
    result = await _configure(
        hass,
        result["flow_id"],
        {CONF_NAME: "Mystery", CONF_AREA_ID: office.id, "preset": "builtin:fern"},
    )
    result = await _configure(
        hass, result["flow_id"], {"soil": {"soil_moisture": [office_setup["moisture"]]}, "room": {}}
    )
    assert suggested(result["data_schema"], None, "soil_moisture_min") == 50
    assert suggested(result["data_schema"], None, "watering_every_days") == 4


async def test_edit_without_moving_leaves_sensors_alone(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry, office_setup: dict[str, str]
) -> None:
    """Sensors only move when the plant moves: renaming keeps everything in place."""
    await _add_plant(
        hass, hub, "Spiky", office.id, soil={"soil_moisture": [office_setup["moisture"]]}
    )
    ent_reg = er.async_get(hass)
    soil_entity = ent_reg.async_get(office_setup["moisture"])
    assert soil_entity is not None
    lounge = ar.async_get(hass).async_create("Lounge")
    # the user moved the sensor device on purpose; editing the plant must not undo that
    dr.async_get(hass).async_update_device(soil_entity.device_id or "", area_id=lounge.id)

    [plant] = plants(hass, hub.entry_id)
    result = await hass.config_entries.subentries.async_init(
        (hub.entry_id, SUBENTRY_PLANT),
        context={"source": SOURCE_RECONFIGURE, "subentry_id": plant.subentry_id},
    )
    result = await _configure(
        hass, result["flow_id"], {CONF_NAME: "Spiky the Second", CONF_AREA_ID: office.id}
    )
    result = await _configure(
        hass, result["flow_id"], {"soil": {"soil_moisture": [office_setup["moisture"]]}, "room": {}}
    )
    prefilled = {
        name: value
        for name in field_names(result["data_schema"])
        if (value := suggested(result["data_schema"], None, name)) is not None
    }
    result = await _configure(hass, result["flow_id"], prefilled)
    assert result["reason"] == "reconfigure_successful"
    await hass.async_block_till_done()

    soil_device = dr.async_get(hass).async_get(soil_entity.device_id or "")
    assert soil_device is not None
    assert soil_device.area_id == lounge.id  # untouched
    [plant] = plants(hass, hub.entry_id)
    assert plant.title == "Spiky the Second"
    assert plant_device(hass, plant).area_id == office.id


async def test_plant_type_search_and_default_name(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry
) -> None:
    """Plant type is searchable (free text refused); an empty name takes the type's name."""
    result = await _start(hass, hub)
    _, type_selector = section_field(result["data_schema"], None, "preset")
    assert type_selector.config["custom_value"] is True
    assert field_names(result["data_schema"])[0] == "preset"  # type comes first

    result = await _configure(
        hass, result["flow_id"], {"preset": "monstera-ish", CONF_AREA_ID: office.id}
    )
    assert result["errors"] == {"preset": "unknown_type"}

    result = await _configure(
        hass, result["flow_id"], {"preset": "builtin:zz_plant", CONF_AREA_ID: office.id}
    )
    assert result["step_id"] == "sensors"
    result = await _configure(hass, result["flow_id"], {"soil": {}, "room": {}})
    result = await _configure(
        hass,
        result["flow_id"],
        {"watering_trigger": "sensor_or_interval", "watering_every_days": 14, "pot_size": "small"},
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "ZZ plant"
