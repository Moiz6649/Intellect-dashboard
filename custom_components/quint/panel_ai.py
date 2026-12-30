"""What an AI agent (Muse, Claude, ChatGPT ... through Home Assistant's MCP server) may see and do: only the Intellect panel.

Pure functions, no Home Assistant imports, so they can be tested alone.

A device of the panel has an id:
  light.kitchen     a Home Assistant entity that the panel shows
  kt:<id>           a KNX thermostat of Intellect (Settings, KNX thermostat)
  kd:<id>           a KNX device of Intellect (Settings, KNX devices)
  scene:<id>        an Intellect scene (shared, or the own scene of the person signed in)
"""
from __future__ import annotations

from .autos import SAFE_BLOCK_COVER, SAFE_BLOCK_DOMAINS

# Home Assistant entities the agent can work with; locks and alarm panels are only reported, never changed
DOMAINS = (
    "light", "switch", "cover", "climate", "fan", "scene", "script", "media_player", "input_boolean",
    "valve", "humidifier", "water_heater", "vacuum", "lock", "alarm_control_panel", "sensor", "binary_sensor",
)
READ_ONLY = ("lock", "alarm_control_panel", "sensor", "binary_sensor")
ACTIONS = ("on", "off", "open", "close", "stop", "position", "brightness", "temperature", "heat", "cool", "auto", "run", "press")
NEEDS_VALUE = ("position", "brightness", "temperature")
MAX_DEVICES = 600

KD_TYPE = {"light": "light", "switch": "switch", "shutter": "cover", "sensor": "sensor", "binary": "binary_sensor", "button": "button", "scene": "scene"}
KD_ACTIONS = {
    "light": ("on", "off", "brightness"),
    "switch": ("on", "off"),
    "shutter": ("open", "close", "stop", "position"),
    "button": ("press",),
    "scene": ("run",),
}
E_ACTIONS = {
    "light": ("on", "off", "brightness"),
    "cover": ("open", "close", "stop", "position"),
    "climate": ("on", "off", "temperature", "heat", "cool", "auto"),
    "scene": ("run",),
    "script": ("run",),
}


def num(v):
    try:
        f = float(v)
    except (TypeError, ValueError):
        return None
    return f if f == f and abs(f) < 1e6 else None


def user_limits(cfg: dict, user_id: str | None, is_admin: bool) -> dict:
    """The limits that Intellect gives this person (Settings, Users); an admin has none."""
    if is_admin or not user_id:
        return {}
    p = ((cfg or {}).get("perms") or {}).get(user_id)
    return p if isinstance(p, dict) else {}


def _off(lim: dict, key: str) -> set:
    v = (lim or {}).get(key)
    return set(v) if isinstance(v, list) else set()


def blocked_entity(entity_id: str, device_class: str | None) -> bool:
    """Locks, alarm panels, doors, gates, garages and windows are never changed by the agent."""
    dom = entity_id.split(".")[0]
    return dom in SAFE_BLOCK_DOMAINS or (dom == "cover" and (device_class or "") in SAFE_BLOCK_COVER)


def entity_actions(entity_id: str, device_class: str | None) -> tuple:
    dom = entity_id.split(".")[0]
    if dom in READ_ONLY or blocked_entity(entity_id, device_class):
        return ()
    return E_ACTIONS.get(dom, ("on", "off"))


def panel_entities(cfg: dict, states: dict, room_of, lim: dict) -> list:
    """The Home Assistant entities the panel shows: the added ones (or all, when "Add devices myself" is off), without the hidden ones."""
    cfg = cfg or {}
    manual = cfg.get("manual") is not False
    added = cfg.get("added") if isinstance(cfg.get("added"), list) else []
    hide = set(cfg.get("hide") if isinstance(cfg.get("hide"), list) else [])
    dev_off, room_off = _off(lim, "devOff"), _off(lim, "roomOff")
    ids = [i for i in added if isinstance(i, str)] if manual else sorted(states)
    out = []
    for eid in ids:
        if eid in hide or eid in dev_off or eid not in states or eid.split(".")[0] not in DOMAINS:
            continue
        room = room_of(eid)
        if room and room in room_off:
            continue
        out.append(eid)
    return out[:MAX_DEVICES]


def room_names(cfg: dict) -> dict:
    return {r.get("id"): r.get("name") for r in (cfg or {}).get("rooms") or [] if isinstance(r, dict) and r.get("id")}


def scenes_for(cfg: dict, own: list | None) -> list:
    """Shared scenes and the own scenes of the person signed in: [(id, name, room, items)]."""
    out, seen = [], set()
    for src in ((cfg or {}).get("scenes") or [], own or []):
        for sc in src if isinstance(src, list) else []:
            if isinstance(sc, dict) and sc.get("id") and sc["id"] not in seen and isinstance(sc.get("items"), list):
                seen.add(sc["id"])
                out.append((str(sc["id"]), str(sc.get("name") or "Scene")[:60], str(sc.get("room") or ""), sc["items"]))
    return out


def scene_call(item: dict, device_class: str | None = None):
    """(domain, service, data) that puts one entity of a scene back the way the scene stored it, or None."""
    if not isinstance(item, dict) or not isinstance(item.get("e"), str) or "." not in item["e"]:
        return None
    e, st = item["e"], str(item.get("st") or "")
    dom = e.split(".")[0]
    if dom not in DOMAINS or dom in READ_ONLY or blocked_entity(e, device_class):
        return None
    d = {"entity_id": e}
    if dom == "light":
        if st != "on":
            return ("light", "turn_off", d)
        if num(item.get("b")) is not None:
            d["brightness"] = int(max(1, min(255, num(item["b"]))))
        if num(item.get("k")) is not None:
            d["color_temp_kelvin"] = int(num(item["k"]))
        elif isinstance(item.get("rgb"), list) and len(item["rgb"]) == 3 and all(num(x) is not None for x in item["rgb"]):
            d["rgb_color"] = [int(max(0, min(255, num(x)))) for x in item["rgb"]]
        return ("light", "turn_on", d)
    if dom == "cover":
        if num(item.get("p")) is not None:
            d["position"] = int(max(0, min(100, num(item["p"]))))
            return ("cover", "set_cover_position", d)
        if st in ("open", "opening"):
            return ("cover", "open_cover", d)
        if st in ("closed", "closing"):
            return ("cover", "close_cover", d)
        return None
    if dom == "climate":
        if st == "off":
            return ("climate", "turn_off", d)
        if num(item.get("t")) is not None:
            d["temperature"] = num(item["t"])
            if st in ("heat", "cool", "auto", "heat_cool", "dry", "fan_only"):
                d["hvac_mode"] = st
            return ("climate", "set_temperature", d)
        return ("climate", "set_hvac_mode", {**d, "hvac_mode": st}) if st else None
    if dom == "fan" and st == "on" and num(item.get("p")) is not None:
        return ("fan", "set_percentage", {**d, "percentage": int(max(0, min(100, num(item["p"]))))})
    if dom in ("scene", "script"):
        return None   # a scene does not start other scenes or scripts
    if st in ("on", "off"):
        return ("homeassistant", "turn_on" if st == "on" else "turn_off", d)
    return None


def entity_call(entity_id: str, action: str, value=None, device_class: str | None = None):
    """(domain, service, data) for an action on a Home Assistant entity, or a reason (str) why it cannot be done."""
    dom = entity_id.split(".")[0]
    allowed = entity_actions(entity_id, device_class)
    if not allowed:
        return f"{entity_id} can only be read, not changed"
    if action not in allowed:
        return f"{entity_id} takes these actions: {', '.join(allowed)}"
    v = num(value)
    if action in NEEDS_VALUE and v is None:
        return f"{action} needs a value"
    d = {"entity_id": entity_id}
    if dom == "light":
        if action == "off":
            return ("light", "turn_off", d)
        if action == "brightness":
            if v <= 0:
                return ("light", "turn_off", d)
            d["brightness_pct"] = int(max(1, min(100, v)))
        return ("light", "turn_on", d)
    if dom == "cover":
        if action == "position":
            return ("cover", "set_cover_position", {**d, "position": int(max(0, min(100, v)))})
        return ("cover", {"open": "open_cover", "close": "close_cover", "stop": "stop_cover"}[action], d)
    if dom == "climate":
        if action == "temperature":
            return ("climate", "set_temperature", {**d, "temperature": v})
        if action in ("heat", "cool", "auto"):
            return ("climate", "set_hvac_mode", {**d, "hvac_mode": action})
        return ("climate", "turn_on" if action == "on" else "turn_off", d)
    if dom in ("scene", "script"):
        return (dom, "turn_on", d)
    return ("homeassistant", "turn_on" if action == "on" else "turn_off", d)


def kd_write(dv: dict, action: str, value=None):
    """(function, value) to write on the bus for an Intellect KNX device, or a reason (str)."""
    kind = (dv or {}).get("kind")
    allowed = KD_ACTIONS.get(kind, ())
    if not allowed:
        return f"{dv.get('name') or 'this device'} can only be read, not changed"
    if action not in allowed:
        return f"{dv.get('name') or 'this device'} takes these actions: {', '.join(allowed)}"
    v = num(value)
    if action in NEEDS_VALUE and v is None:
        return f"{action} needs a value"
    if action in ("on", "off"):
        fn, val = "sw", 1 if action == "on" else 0
    elif action == "brightness":
        fn, val = ("dim", int(max(0, min(100, v)))) if v > 0 else ("sw", 0)
    elif action in ("open", "close"):
        fn, val = "move", 0 if action == "open" else 1
    elif action == "stop":
        fn, val = "stop", 1
    elif action == "position":
        fn, val = "pos", int(max(0, min(100, v)))
    elif action == "press":
        fn, val = "btn", 1
    else:   # run a KNX scene: the number set on the device (1 to 64 in ETS is 0 to 63 on the bus)
        n = num(dv.get("sn"))
        fn, val = "scn", max(0, min(63, int(n) - 1)) if n is not None else 0
    sl = (dv.get("s") or {}).get(fn) or {}
    if not sl.get("w"):
        return f"{dv.get('name') or 'this device'} has no group address for {action}"
    return (fn, val)


def kt_write(t: dict, action: str, value=None):
    """(function, value) for an Intellect KNX thermostat, or a reason (str)."""
    if action in ("on", "off"):
        if not (t.get("onOwn") or ((t.get("s") or {}).get("onoff") or {}).get("w")):
            return f"{t.get('name') or 'this thermostat'} has no on / off address"
        return ("onoff", 1 if action == "on" else 0)
    if action == "temperature":
        v = num(value)
        if v is None:
            return "temperature needs a value"
        if not (t.get("spOwn") or ((t.get("s") or {}).get("target") or {}).get("w")):
            return f"{t.get('name') or 'this thermostat'} has no setpoint address"
        return ("target", v)
    return f"{t.get('name') or 'this thermostat'} takes these actions: on, off, temperature"


def kt_actions(t: dict) -> tuple:
    s = t.get("s") or {}
    a = []
    if t.get("onOwn") or (s.get("onoff") or {}).get("w"):
        a += ["on", "off"]
    if t.get("spOwn") or (s.get("target") or {}).get("w"):
        a.append("temperature")
    return tuple(a)


def kd_actions(dv: dict) -> tuple:
    s = dv.get("s") or {}
    need = {"on": "sw", "off": "sw", "brightness": "dim", "open": "move", "close": "move", "stop": "stop", "position": "pos", "press": "btn", "run": "scn"}
    return tuple(a for a in KD_ACTIONS.get(dv.get("kind"), ()) if (s.get(need[a]) or {}).get("w"))


def kv(values: dict, sl) -> object:
    """The latest bus value of a function of an Intellect KNX device or thermostat."""
    sl = sl or {}
    for k in (sl.get("r"), sl.get("w")):
        if k and k in values:
            return values[k]
    return None
