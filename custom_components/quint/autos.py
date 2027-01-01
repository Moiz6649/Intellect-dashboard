"""Timed automations (schedules): the rules without Home Assistant. Pure functions, no Home Assistant imports, so they can be tested alone.

A schedule is {id, name, on, time "HH:MM", days [0..6] (0 = Monday, empty = every day), once, items [...], by}
An item is {t: "e" | "kd" | "kt", id, a: action, v: value}
  e   a Home Assistant entity: on, off, open, close, pos (v 0..100), bright (v 1..100), temp (v), heat, cool, auto, run
  kd  a KNX device of Intellect: on, off, dim (v 0..100), open, close, press
  kt  a KNX thermostat of Intellect: on, off, sp (v)
"""
from __future__ import annotations

import re

MAX_AUTOS = 100
MAX_ITEMS = 100
ACTIONS = ("on", "off", "open", "close", "pos", "bright", "temp", "heat", "cool", "auto", "run", "dim", "press", "sp")
NEEDS_VALUE = ("pos", "bright", "temp", "dim", "sp")
# things that are never done by the clock: opening a door, a garage or a window, a lock or an alarm panel
SAFE_BLOCK_DOMAINS = ("lock", "alarm_control_panel")
SAFE_BLOCK_COVER = ("garage", "door", "gate", "window")
_TIME = re.compile(r"^([01]\d|2[0-3]):[0-5]\d$")


def _num(v):
    try:
        f = float(v)
    except (TypeError, ValueError):
        return None
    return f if f == f and abs(f) < 1e6 else None


def clean_item(it):
    if not isinstance(it, dict):
        return None
    t, i, a = it.get("t"), it.get("id"), it.get("a")
    if t not in ("e", "kd", "kt") or not isinstance(i, str) or not 0 < len(i) <= 120 or a not in ACTIONS:
        return None
    if t == "e" and "." not in i:
        return None
    out = {"t": t, "id": i, "a": a}
    if a in NEEDS_VALUE:
        v = _num(it.get("v"))
        if v is None:
            return None
        out["v"] = round(v, 2)
    elif a in ("run",) and _num(it.get("v")) is not None:
        out["v"] = int(_num(it.get("v")))
    return out


def clean_autos(raw, by_default: str = "") -> list:
    """Sanitise a list of schedules that comes from the browser."""
    out, seen = [], set()
    if not isinstance(raw, list):
        return out
    for a in raw[:MAX_AUTOS]:
        if not isinstance(a, dict):
            continue
        aid = str(a.get("id") or "")[:40]
        tm = a.get("time")
        if not aid or aid in seen or not isinstance(tm, str) or not _TIME.match(tm):
            continue
        seen.add(aid)
        days = sorted({int(d) for d in (a.get("days") if isinstance(a.get("days"), list) else []) if isinstance(d, (int, float)) and 0 <= int(d) <= 6})
        items = [x for x in (clean_item(i) for i in (a.get("items") if isinstance(a.get("items"), list) else [])[:MAX_ITEMS]) if x]
        out.append(
            {
                "id": aid,
                "name": str(a.get("name") or "").replace("<", "").replace(">", "")[:40] or "Schedule",
                "on": a.get("on") is not False,
                "time": tm,
                "days": [] if len(days) == 7 else days,
                "once": bool(a.get("once")),
                "items": items,
                "by": str(a.get("by") or by_default)[:40],
            }
        )
    return out


def is_due(a: dict, hhmm: str, weekday: int) -> bool:
    """Is this schedule to run at this minute (local time of the home)?"""
    if not a.get("on", True) or a.get("time") != hhmm or not a.get("items"):
        return False
    days = a.get("days") or []
    return not days or weekday in days


def blocked(item: dict, dc: str | None = None) -> bool:
    """True for the things the clock must never do alone."""
    if item.get("t") != "e":
        return False
    dom = item["id"].split(".")[0]
    if dom in SAFE_BLOCK_DOMAINS:
        return True
    return dom == "cover" and (dc or "") in SAFE_BLOCK_COVER


def ha_call(item: dict, dc: str | None = None):
    """(domain, service, data) for an item that is a Home Assistant entity, or None."""
    if item.get("t") != "e" or blocked(item, dc):
        return None
    e, a, v = item["id"], item.get("a"), item.get("v")
    dom = e.split(".")[0]
    d = {"entity_id": e}
    if dom == "light":
        if a == "off":
            return ("light", "turn_off", d)
        if a in ("on", "bright"):
            if v is not None:
                d["brightness_pct"] = int(max(1, min(100, v)))
            return ("light", "turn_on", d)
    elif dom == "cover":
        if a == "open":
            return ("cover", "open_cover", d)
        if a == "close":
            return ("cover", "close_cover", d)
        if a == "pos" and v is not None:
            d["position"] = int(max(0, min(100, v)))
            return ("cover", "set_cover_position", d)
    elif dom == "climate":
        if a == "off":
            return ("climate", "turn_off", d)
        if a == "temp" and v is not None:
            d["temperature"] = v
            return ("climate", "set_temperature", d)
        if a in ("heat", "cool", "auto"):
            d["hvac_mode"] = a
            return ("climate", "set_hvac_mode", d)
    elif dom in ("scene", "script"):
        if a in ("run", "on"):
            return (dom, "turn_on", d)
    elif dom == "automation":
        if a in ("run", "on"):
            return ("automation", "trigger", d)
    elif dom in ("media_player", "fan", "switch", "input_boolean", "humidifier", "siren", "valve", "water_heater", "vacuum"):
        if a in ("on", "off"):
            return ("homeassistant", "turn_on" if a == "on" else "turn_off", d)
    elif a in ("on", "off"):
        return ("homeassistant", "turn_on" if a == "on" else "turn_off", d)
    return None


def kd_op(kind: str, item: dict):
    """(function, value) to write for a KNX device of this kind, or None."""
    a, v = item.get("a"), item.get("v")
    if kind in ("light", "switch"):
        if a in ("on", "off"):
            return ("sw", 1 if a == "on" else 0)
        if kind == "light" and a == "dim" and v is not None:
            return ("dim", int(max(0, min(100, v))))
    elif kind == "shutter":
        if a in ("open", "close"):
            return ("move", 0 if a == "open" else 1)
    elif kind == "button" and a == "press":
        return ("btn", 1)
    elif kind == "scene" and a == "run" and item.get("v") is not None:
        return ("scn", int(item["v"]))
    return None
