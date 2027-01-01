"""Binary sensor platform of Intellect: the connectivity of every wall panel."""
from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    from .panel_entities import binary_factory

    mon = hass.data.get(DOMAIN, {}).get("panels")
    if mon is not None:
        mon.register_platform("binary_sensor", async_add_entities, binary_factory)
