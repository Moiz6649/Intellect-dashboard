"""The Intellect panel as an AI tool set ("LLM API") of Home Assistant.

Home Assistant's Model Context Protocol Server lists every tool set at its own address, so an agent such as
Meta's Muse that connects to /api/mcp/intellect sees only the devices of the panel and controls only those:
the Home Assistant devices added to the panel, the KNX thermostats and KNX devices of Intellect and the
Intellect scenes. The limits set for a user in Intellect (Settings, Users) also hold for the agent that signs
in as that user. Locks, alarm panels, doors, gates, garages and windows are only reported, never changed.
"""
from __future__ import annotations

import logging

import voluptuous as vol

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er, llm
from homeassistant.helpers.storage import Store
from homeassistant.util.json import JsonObjectType

from .const import DOMAIN
from .knx import KD_KINDS
from .panel_ai import (
    ACTIONS,
    KD_TYPE,
    blocked_entity,
    entity_actions,
    entity_call,
    kd_actions,
    kd_write,
    kt_actions,
    kt_write,
    kv,
    num,
    panel_entities,
    room_names,
    scene_call,
    scenes_for,
    user_limits,
)
from .util import kt_targets, kt_value

_LOG = logging.getLogger(__name__)

API_ID = "intellect"
API_NAME = "Intellect panel"
PROMPT = (
    "You control the smart home through its Intellect panel. Only the devices that IntellectDevices lists exist for you. "
    "Call IntellectDevices first to learn their ids, rooms, current state and the actions each one takes, then call "
    "IntellectControl with the id of one device and one of its actions. Lights take brightness 0 to 100, covers "
    "(curtains, shutters, blinds) take position 0 (closed) to 100 (open), thermostats take a temperature in degrees. "
    "Irrigation zones, pumps and other appliances can be shown as lights or switches: use on and off for them. "
    "Locks, alarms, doors, gates, garages and windows can only be read. When the person names a room, act on the "
    "devices of that room. Tell the person what you did, or why a device could not be changed."
)


class _Ctx:
    """What the tools share: the stores of Intellect and the KNX link."""

    def __init__(self, hass: HomeAssistant, cfg_store: Store, knx) -> None:
        self.hass = hass
        self.cfg = cfg_store
        self.prefs = Store(hass, 1, f"{DOMAIN}.prefs")
        self.knx = knx

    async def user(self, llm_context: llm.LLMContext):
        uid = llm_context.context.user_id if llm_context and llm_context.context else None
        u = await self.hass.auth.async_get_user(uid) if uid else None
        return u

    async def load(self, llm_context: llm.LLMContext):
        cfg = await self.cfg.async_load() or {}
        u = await self.user(llm_context)
        lim = user_limits(cfg, u.id if u else None, bool(u and u.is_admin))
        own = []
        if u:
            own = (((await self.prefs.async_load()) or {}).get("users", {}).get(u.id) or {}).get("scenes") or []
        return cfg, lim, own

    def room_of(self, cfg: dict):
        ents, devs = er.async_get(self.hass), dr.async_get(self.hass)
        cmap = cfg.get("map") if isinstance(cfg.get("map"), dict) else {}

        def f(eid: str) -> str:
            if cmap.get(eid):
                return cmap[eid]
            e = ents.async_get(eid)
            if not e:
                return ""
            if e.area_id:
                return e.area_id
            d = devs.async_get(e.device_id) if e.device_id else None
            return (d.area_id if d else "") or ""

        return f

    def room_name(self, cfg: dict):
        names, areas = room_names(cfg), ar.async_get(self.hass)

        def f(rid: str) -> str:
            if not rid:
                return ""
            if names.get(rid):
                return names[rid]
            a = areas.async_get_area(rid)
            return a.name if a else rid

        return f


def _entity_row(hass: HomeAssistant, eid: str, room: str) -> dict:
    st = hass.states.get(eid)
    a = st.attributes if st else {}
    row = {"id": eid, "name": a.get("friendly_name") or eid, "room": room, "type": eid.split(".")[0], "state": st.state if st else "unknown"}
    if a.get("device_class"):
        row["kind"] = a["device_class"]
    if eid.startswith("light.") and a.get("brightness") is not None:
        row["brightness"] = round(a["brightness"] / 2.55)
    if eid.startswith("cover.") and a.get("current_position") is not None:
        row["position"] = a["current_position"]
    if eid.startswith("climate."):
        for k in ("current_temperature", "temperature", "hvac_action"):
            if a.get(k) is not None:
                row[k] = a[k]
    if eid.startswith("sensor.") and a.get("unit_of_measurement"):
        row["unit"] = a["unit_of_measurement"]
    row["actions"] = list(entity_actions(eid, a.get("device_class")))
    return row


class DevicesTool(llm.Tool):
    name = "IntellectDevices"
    description = "Lists every device of the Intellect panel with its id, room, type, current state and the actions it takes. Call it before IntellectControl, and to answer questions about the home."
    parameters = vol.Schema({vol.Optional("room", description="only the devices of this room (part of its name is enough)"): str})

    def __init__(self, ctx: _Ctx) -> None:
        self._ctx = ctx

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> JsonObjectType:
        cfg, lim, own = await self._ctx.load(llm_context)
        room_of, rname = self._ctx.room_of(cfg), self._ctx.room_name(cfg)
        room_off = set(lim.get("roomOff") or [])
        want = str(tool_input.tool_args.get("room") or "").strip().lower()
        vals = self._ctx.knx.values() if self._ctx.knx else {}
        rows = [_entity_row(hass, eid, rname(room_of(eid))) for eid in panel_entities(cfg, {s.entity_id: s for s in hass.states.async_all()}, room_of, lim)]
        for t in cfg.get("kt") or []:
            if not isinstance(t, dict) or t.get("room") in room_off:
                continue
            s = t.get("s") or {}
            tgt = vals.get(f"q:{t['id']}:target") if t.get("spOwn") else kv(vals, s.get("target"))
            on = vals.get(f"q:{t['id']}:onoff") if t.get("onOwn") else kv(vals, s.get("onoff"))
            rows.append({"id": f"kt:{t['id']}", "name": t.get("name") or "Thermostat", "room": rname(t.get("room")), "type": "climate",
                         "state": "unknown" if on is None else ("on" if num(on) else "off"), "current_temperature": kv(vals, s.get("temp")),
                         "temperature": tgt, "actions": list(kt_actions(t))})
        for d in cfg.get("kd") or []:
            if not isinstance(d, dict) or d.get("room") in room_off or d.get("kind") not in KD_TYPE:
                continue
            s, kind = d.get("s") or {}, d["kind"]
            row = {"id": f"kd:{d['id']}", "name": d.get("name") or kind, "room": rname(d.get("room")), "type": KD_TYPE[kind], "actions": list(kd_actions(d))}
            if kind in ("light", "switch"):
                v = kv(vals, s.get("sw"))
                row["state"] = "unknown" if v is None else ("on" if num(v) else "off")
                if kind == "light" and kv(vals, s.get("dim")) is not None:
                    row["brightness"] = kv(vals, s.get("dim"))
            elif kind == "shutter":
                if kv(vals, s.get("pos")) is not None:
                    row["position"] = 100 - num(kv(vals, s.get("pos")))   # KNX: 0 is open, 100 is closed
            elif kind == "sensor":
                row["state"], row["unit"] = kv(vals, s.get("val")), d.get("unit") or ""
            elif kind == "binary":
                v = kv(vals, s.get("st"))
                row["state"], row["kind"] = ("unknown" if v is None else ("on" if num(v) else "off")), d.get("cls") or "generic"
            rows.append(row)
        for sid, name, room, _items in scenes_for(cfg, own):
            if room in room_off:
                continue
            rows.append({"id": f"scene:{sid}", "name": name, "room": rname(room), "type": "scene", "actions": ["run"]})
        if want:
            rows = [r for r in rows if want in str(r.get("room") or "").lower()]
        return {"success": True, "devices": rows[:800], "count": len(rows)}


class ControlTool(llm.Tool):
    name = "IntellectControl"
    description = "Does one action on one device of the Intellect panel. Use an id from IntellectDevices and one of the actions it lists for that device."
    parameters = vol.Schema(
        {
            vol.Required("device", description="the id from IntellectDevices"): str,
            vol.Required("action", description="one of the actions IntellectDevices lists for the device"): vol.In(list(ACTIONS)),
            vol.Optional("value", description="brightness 0-100, position 0-100 (100 is open) or temperature in degrees"): vol.Coerce(float),
        }
    )

    def __init__(self, ctx: _Ctx) -> None:
        self._ctx = ctx

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> JsonObjectType:
        args = tool_input.tool_args
        dev, action, value = str(args.get("device") or ""), str(args.get("action") or ""), args.get("value")
        cfg, lim, own = await self._ctx.load(llm_context)
        room_off = set(lim.get("roomOff") or [])
        try:
            if dev.startswith("kt:"):
                t = next((x for x in cfg.get("kt") or [] if isinstance(x, dict) and x.get("id") == dev[3:] and x.get("room") not in room_off), None)
                if t is None:
                    return {"success": False, "error": f"{dev} is not a device of the panel"}
                w = kt_write(t, action, value)
                if isinstance(w, str):
                    return {"success": False, "error": w}
                if w[0] == "target":
                    for x in kt_targets(cfg, t):   # one setpoint for all: every thermostat gets it, inside the shared range
                        await self._ctx.knx.async_thermo_write(x, "target", kt_value(cfg, w[1]))
                else:
                    await self._ctx.knx.async_thermo_write(t, "onoff", w[1])
                return {"success": True, "done": f"{t.get('name') or 'Thermostat'}: {action}" + (f" {value}" if value is not None else "")}
            if dev.startswith("kd:"):
                d = next((x for x in cfg.get("kd") or [] if isinstance(x, dict) and x.get("id") == dev[3:] and x.get("room") not in room_off), None)
                if d is None:
                    return {"success": False, "error": f"{dev} is not a device of the panel"}
                if d.get("kind") == "shutter" and action == "position" and num(value) is not None:
                    value = 100 - num(value)   # KNX: 0 is open, 100 is closed
                w = kd_write(d, action, value)
                if isinstance(w, str):
                    return {"success": False, "error": w}
                sl = (d.get("s") or {})[w[0]]
                await self._ctx.knx.async_send(sl["w"], sl.get("t", KD_KINDS[d["kind"]][w[0]][0]), w[1])
                return {"success": True, "done": f"{d.get('name') or 'Device'}: {action}" + (f" {args.get('value')}" if args.get("value") is not None else "")}
            if dev.startswith("scene:"):
                sc = next((x for x in scenes_for(cfg, own) if x[0] == dev[6:] and x[2] not in room_off), None)
                if sc is None:
                    return {"success": False, "error": f"{dev} is not a scene of the panel"}
                if action != "run":
                    return {"success": False, "error": "a scene takes the action run"}
                allowed = set(panel_entities(cfg, {s.entity_id: s for s in hass.states.async_all()}, self._ctx.room_of(cfg), lim))
                ok = skip = 0
                for it in sc[3]:
                    st = hass.states.get(it.get("e")) if isinstance(it, dict) and isinstance(it.get("e"), str) else None
                    call = scene_call(it, st.attributes.get("device_class") if st else None) if st and it["e"] in allowed else None
                    if call is None:
                        skip += 1
                        continue
                    try:
                        await hass.services.async_call(call[0], call[1], call[2], blocking=False)
                        ok += 1
                    except Exception as err:  # one device must not stop the rest of the scene
                        skip += 1
                        _LOG.warning("Intellect scene %s: %s", sc[1], err)
                return {"success": ok > 0 or not sc[3], "done": f"scene {sc[1]}: {ok} devices set" + (f", {skip} left out" if skip else "")}
            allowed = panel_entities(cfg, {s.entity_id: s for s in hass.states.async_all()}, self._ctx.room_of(cfg), lim)
            if dev not in allowed:
                return {"success": False, "error": f"{dev} is not a device of the panel"}
            st = hass.states.get(dev)
            dc = st.attributes.get("device_class") if st else None
            if blocked_entity(dev, dc):
                return {"success": False, "error": f"{dev} is a lock, alarm, door, gate, garage or window: it is only read, never changed"}
            call = entity_call(dev, action, value, dc)
            if isinstance(call, str):
                return {"success": False, "error": call}
            await hass.services.async_call(call[0], call[1], call[2], blocking=True)
            return {"success": True, "done": f"{(st.attributes.get('friendly_name') if st else None) or dev}: {action}" + (f" {value}" if value is not None else "")}
        except HomeAssistantError as err:
            return {"success": False, "error": str(err)[:200]}


class IntellectAPI(llm.API):
    """The tool set that the MCP server offers at /api/mcp/intellect."""

    def __init__(self, hass: HomeAssistant, ctx: _Ctx) -> None:
        super().__init__(hass=hass, id=API_ID, name=API_NAME)
        self._ctx = ctx

    async def async_get_api_instance(self, llm_context: llm.LLMContext) -> llm.APIInstance:
        return llm.APIInstance(api=self, api_prompt=PROMPT, llm_context=llm_context, tools=[DevicesTool(self._ctx), ControlTool(self._ctx)])


def async_register(hass: HomeAssistant, cfg_store: Store, knx):
    """Register the tool set; returns the function that removes it again (or None when it cannot be registered)."""
    try:
        return llm.async_register_api(hass, IntellectAPI(hass, _Ctx(hass, cfg_store, knx)))
    except HomeAssistantError as err:
        _LOG.warning("Intellect could not add its AI tool set: %s", err)
        return None
