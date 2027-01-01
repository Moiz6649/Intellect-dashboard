"""The entities of the wall panels: every panel is a Home Assistant device with a connectivity sensor, a battery and a last-seen time.
The unique ids come from the panel's stable id, so renaming a panel never leaves an old sensor behind."""
from __future__ import annotations

import time
from datetime import UTC, datetime

from homeassistant.components.binary_sensor import BinarySensorDeviceClass, BinarySensorEntity
from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.const import PERCENTAGE, EntityCategory
from homeassistant.core import callback
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from .const import DOMAIN
from .panels import SIGNAL_UPDATE, PanelMonitor


class _PanelEntity:
    _attr_has_entity_name = True
    _attr_should_poll = False
    kind = ""

    def __init__(self, mon: PanelMonitor, uid: str) -> None:
        self._mon = mon
        self._uid = uid
        self._attr_unique_id = f"{DOMAIN}_panel_{uid}_{self.kind}"

    @property
    def _v(self) -> dict | None:
        return self._mon.view(self._uid)

    @property
    def available(self) -> bool:
        return self._v is not None

    @property
    def device_info(self) -> DeviceInfo:
        v = self._v or {}
        return DeviceInfo(identifiers={(DOMAIN, self._uid)}, name=v.get("name") or "Wall panel", manufacturer="Quinteca", model="Wall panel",
                          sw_version=v.get("ver") or None)

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_UPDATE.format(self._uid), self._changed))

    @callback
    def _changed(self) -> None:
        self.async_write_ha_state()


class PanelConnectivity(_PanelEntity, BinarySensorEntity):
    kind = "connectivity"
    _attr_name = "Connectivity"
    _attr_device_class = BinarySensorDeviceClass.CONNECTIVITY

    @property
    def is_on(self) -> bool | None:
        v = self._v
        return None if v is None else v["status"] != "offline"

    @property
    def extra_state_attributes(self) -> dict:
        v = self._v or {}
        return {"status": v.get("status"), "app": v.get("app"), "version": v.get("ver"), "page": v.get("page"), "errors": v.get("err"),
                "self_heals": v.get("heals"), "screensaver": v.get("ss"), "page_frozen": v.get("frozen")}


class PanelBattery(_PanelEntity, SensorEntity):
    kind = "battery"
    _attr_name = "Battery"
    _attr_device_class = SensorDeviceClass.BATTERY
    _attr_native_unit_of_measurement = PERCENTAGE
    _attr_entity_category = EntityCategory.DIAGNOSTIC

    @property
    def native_value(self):
        v = self._v
        return None if v is None else v.get("battery")


class PanelLastSeen(_PanelEntity, SensorEntity):
    kind = "last_seen"
    _attr_name = "Last seen"
    _attr_device_class = SensorDeviceClass.TIMESTAMP
    _attr_entity_category = EntityCategory.DIAGNOSTIC

    @property
    def native_value(self):
        v = self._v
        if v is None or v.get("ago", 999999) >= 999999:
            return None
        return datetime.fromtimestamp(time.time() - v["ago"], UTC).replace(microsecond=0)


def binary_factory(mon: PanelMonitor, uid: str) -> list:
    return [PanelConnectivity(mon, uid)]


def sensor_factory(mon: PanelMonitor, uid: str) -> list:
    return [PanelBattery(mon, uid), PanelLastSeen(mon, uid)]
