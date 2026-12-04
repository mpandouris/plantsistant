"""Hub config flow and plant subentry flow."""

from __future__ import annotations

from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.plantsistant.const import CONF_AREA_ID, DOMAIN, SUBENTRY_PLANT
from homeassistant.config_entries import SOURCE_USER
from homeassistant.const import CONF_NAME
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import area_registry as ar

from .helpers import assert_plant, plants


async def test_user_flow_creates_hub(hass: HomeAssistant) -> None:
    """The hub is created after a confirm step."""
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "user"

    result = await hass.config_entries.flow.async_configure(result["flow_id"], {})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "Plantsistant"
    assert result["data"] == {}


async def test_only_one_hub(hass: HomeAssistant) -> None:
    """A second hub is refused."""
    MockConfigEntry(domain=DOMAIN, data={}).add_to_hass(hass)
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "single_instance_allowed"


async def test_add_plant_subentry(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry
) -> None:
    """Adding a plant through HA's '+ Add plant' creates a device in its area."""
    result = await hass.config_entries.subentries.async_init(
        (hub.entry_id, SUBENTRY_PLANT), context={"source": SOURCE_USER}
    )
    assert result["type"] is FlowResultType.FORM

    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {CONF_NAME: "  Monstera ", CONF_AREA_ID: office.id}
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()

    [plant] = plants(hass, hub.entry_id)
    assert dict(plant.data) == {CONF_NAME: "Monstera", CONF_AREA_ID: office.id}
    assert_plant(hass, plant, "Monstera", office.id)


async def test_add_plant_errors(hass: HomeAssistant, hub: MockConfigEntry) -> None:
    """Bad input shows the error on the right field and creates nothing."""
    result = await hass.config_entries.subentries.async_init(
        (hub.entry_id, SUBENTRY_PLANT), context={"source": SOURCE_USER}
    )
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {CONF_NAME: "Basil", CONF_AREA_ID: "no_such_area"}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["errors"] == {CONF_AREA_ID: "area_not_found"}

    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {CONF_NAME: "   ", CONF_AREA_ID: "no_such_area"}
    )
    assert result["errors"] == {CONF_NAME: "name_required"}
    assert plants(hass, hub.entry_id) == []


async def test_plants_survive_reload(
    hass: HomeAssistant, hub: MockConfigEntry, office: ar.AreaEntry
) -> None:
    """Plants and their devices come back after a reload."""
    result = await hass.config_entries.subentries.async_init(
        (hub.entry_id, SUBENTRY_PLANT), context={"source": SOURCE_USER}
    )
    await hass.config_entries.subentries.async_configure(
        result["flow_id"], {CONF_NAME: "Fern", CONF_AREA_ID: office.id}
    )
    await hass.async_block_till_done()

    assert await hass.config_entries.async_reload(hub.entry_id)
    await hass.async_block_till_done()

    [plant] = plants(hass, hub.entry_id)
    assert_plant(hass, plant, "Fern", office.id)
