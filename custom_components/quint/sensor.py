"""Sensor platform of Intellect: the battery and last-seen time of every wall panel, and the room sensors of the embedded NeonPlan 3D locating feature."""
from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    from .panel_entities import sensor_factory

    mon = hass.data.get(DOMAIN, {}).get("panels")
    if mon is not None:
        mon.register_platform("sensor", async_add_entities, sensor_factory)
    # the room sensors of the embedded 3D house (only when it is running; it forwards this platform itself)
    from .neon3d.sensor import async_setup_entry as setup

    await setup(hass, entry, async_add_entities)
