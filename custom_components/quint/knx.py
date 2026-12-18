"""Own thermostats from KNX group addresses (like an ABB EAE room temperature controller).

Quint reads and writes group addresses through the Home Assistant KNX integration:
  - writing: the knx.send service
  - reading: the knx.event_register service (so telegrams of the group address are decoded and sent
    as knx_event) and knx.read (asks the devices for their value when Quint starts or settings change)
Anything that has no group address can use a Home Assistant entity instead.
"""
from __future__ import annotations

import asyncio
import logging
import re

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store

_LOG = logging.getLogger(__name__)

GA_RE = re.compile(r"^(\d{1,2}/\d{1,2}/\d{1,3}|\d{1,2}/\d{1,4})$")
ENT_RE = re.compile(r"^[a-z0-9_]+\.[a-z0-9_]+$")
ID_RE = re.compile(r"^[a-z0-9_]{1,24}$")
TYPES = ("bool", "temp", "percent", "humidity", "mode", "u8", "s8", "lux", "power", "ppm", "speed")
XKNX = {"temp": "temperature", "percent": "percent", "humidity": "humidity", "lux": "illuminance", "power": "power", "ppm": "ppm", "speed": "wind_speed_ms"}

# own KNX devices (light, switch, shutter, sensor ...): kind -> {function: (default type, can be written, is followed)}
KD_KINDS = {
    "light": {"sw": ("bool", True, True), "dim": ("percent", True, True)},
    "switch": {"sw": ("bool", True, True)},
    "shutter": {"move": ("bool", True, False), "stop": ("bool", True, False), "pos": ("percent", True, True)},
    "sensor": {"val": ("temp", False, True)},
    "binary": {"st": ("bool", False, True)},
    "button": {"btn": ("bool", True, False)},
    "scene": {"scn": ("u8", True, False)},
}
KD_SENSOR = ("temp", "humidity", "percent", "lux", "power", "ppm", "speed", "u8", "s8")
KD_CLASSES = ("generic", "door", "window", "motion", "presence", "smoke", "water")

# function -> (default type, can be written)
FUNCS = {
    "temp": ("temp", False), "target": ("temp", True), "shift": ("s8", True), "opmode": ("mode", True),
    "onoff": ("bool", True), "hc": ("bool", True), "fan": ("u8", True),
    "m_comfort": ("bool", True), "m_standby": ("bool", True), "m_eco": ("bool", True), "m_frost": ("bool", True),
    "sp_comfort": ("temp", True), "sp_standby": ("temp", True), "sp_eco": ("temp", True), "sp_frost": ("temp", True),
    "hum": ("humidity", False), "valve": ("percent", False), "window": ("bool", False), "presence": ("bool", False),
    "heat_st": ("bool", False), "cool_st": ("bool", False), "outdoor": ("temp", False), "floor": ("temp", False),
    "lock": ("bool", True), "boost": ("bool", True),
    # the fan by 1-bit addresses (fan coil actuators with one switch object for every speed)
    "fan_on": ("bool", True), "fan_auto": ("bool", True), "fan_1": ("bool", True), "fan_2": ("bool", True), "fan_3": ("bool", True),
    # the valve command: Quint opens and closes the valve by itself around the setpoint
    "vcmd": ("bool", True), "vcmd2": ("bool", True),
}

VBAND_DEFAULT = 2.0   # degrees below / above the setpoint where the valve opens and closes


def valve_decision(temp, target, band, heating=True, on=True, window_open=False):
    """True = open the valve, False = close it, None = keep it as it is.

    Heating: the valve opens when the room is `band` degrees below the setpoint and closes when it is `band`
    above it (in between nothing changes, so the valve does not chatter). Cooling is the other way round.
    A thermostat that is off, or a window that is open, closes the valve."""
    if not on or window_open:
        return False
    if temp is None or target is None:
        return None
    if heating:
        if temp <= target - band:
            return True
        if temp >= target + band:
            return False
    else:
        if temp >= target + band:
            return True
        if temp <= target - band:
            return False
    return None


CTL_IN = ("temp", "target", "onoff", "hc", "window")   # what a valve control reads
FAN_ALL = ("fan_on", "fan_auto", "fan_1", "fan_2", "fan_3", "vcmd", "vcmd2")   # every fan address and valve that is switched off with the thermostat
FAN_BITS = ("fan_auto", "fan_1", "fan_2", "fan_3")      # fan speeds by 1-bit addresses: only one of them can be on
SP_DEFAULT = 21.0   # the built-in setpoint of a thermostat until somebody sets it
VALVES = ("vcmd", "vcmd2")                              # the valve commands (an FCU can have two)


def _src(sl):
    return (sl or {}).get("r") or (sl or {}).get("w") or ""


def sp_limits(t) -> tuple:
    """(lowest, highest) setpoint of a thermostat."""
    def num(k, d):
        try:
            return float(t[k])
        except (KeyError, TypeError, ValueError):
            return d
    lo, hi = num("min", 5.0), num("max", 35.0)
    return (lo, hi) if hi > lo else (5.0, 35.0)


def sp_of(t) -> float:
    """The built-in setpoint of a thermostat (the start value inside its range until somebody sets it)."""
    lo, hi = sp_limits(t)
    try:
        v = float(t["sp"])
    except (KeyError, TypeError, ValueError):
        v = SP_DEFAULT
    return max(lo, min(hi, v))


def is_ga(text) -> bool:
    return bool(GA_RE.match(str(text or "")))


def clean_kt(raw) -> list:
    """Own thermostats: [{id, name, room, s: {function: {w, r, t}}}]; w / r is a group address or an entity id."""
    out = []
    if not isinstance(raw, list):
        return out
    seen = set()
    for t in raw[:20]:
        if not isinstance(t, dict) or not ID_RE.match(str(t.get("id", ""))) or t["id"] in seen:
            continue
        seen.add(t["id"])
        slots = {}
        for fn, sl in (t.get("s") or {}).items() if isinstance(t.get("s"), dict) else []:
            if fn not in FUNCS or not isinstance(sl, dict):
                continue
            row = {}
            for k in ("w", "r"):
                v = str(sl.get(k, "")).strip().lower()
                if is_ga(v) or ENT_RE.match(v):
                    row[k] = v
            if row:
                row["t"] = sl.get("t") if sl.get("t") in TYPES else FUNCS[fn][0]
                slots[fn] = row
        item = {"id": t["id"], "name": str(t.get("name", ""))[:40], "room": str(t.get("room", ""))[:64], "s": slots}
        for k in ("min", "max", "step"):
            try:
                item[k] = float(t[k])
            except (KeyError, TypeError, ValueError):
                pass
        if t.get("spOwn") is True:
            item["spOwn"] = True    # the setpoint is kept by Quint itself, no KNX address needed
            try:
                item["sp"] = max(-40.0, min(100.0, float(t["sp"])))
            except (KeyError, TypeError, ValueError):
                pass
        if t.get("onOwn") is True:
            item["onOwn"] = True    # the on / off state is kept by Quint itself, no KNX address needed
            if t.get("on") is False:
                item["on"] = False
        if t.get("fanOn") in FAN_BITS or t.get("fanOn") == "last":
            item["fanOn"] = t["fanOn"]   # the fan speed that starts when the thermostat is switched on (default: speed 1)
        if t.get("vctl") is True:
            item["vctl"] = True
        if t.get("vmode") in ("hc", "both"):
            item["vmode"] = t["vmode"]
        try:
            item["vband"] = max(0.1, min(10.0, float(t["vband"])))
        except (KeyError, TypeError, ValueError):
            pass
        out.append(item)
    return out


KD_MAX = 1000      # own KNX devices that can be saved (an ETS import adds hundreds at a time)
READ_CHUNK = 20    # group addresses asked for their value in one go
READ_PAUSE = 0.6   # seconds between two such requests, so a big project does not flood the bus
SEND_PAUSE = 0.05  # seconds between two writes of a group command (all lights off, all shutters open)
SEND_MAX = 1000    # writes in one group command


def clean_kd(raw) -> list:
    """Own KNX devices: [{id, name, room, kind, home, s: {function: {w, r, t}}, ...}]; w / r are group addresses."""
    out = []
    if not isinstance(raw, list):
        return out
    seen = set()
    for d in raw[:KD_MAX]:
        if not isinstance(d, dict) or not ID_RE.match(str(d.get("id", ""))) or d["id"] in seen or d.get("kind") not in KD_KINDS:
            continue
        seen.add(d["id"])
        kind = d["kind"]
        slots = {}
        for fn, sl in (d.get("s") or {}).items() if isinstance(d.get("s"), dict) else []:
            if fn not in KD_KINDS[kind] or not isinstance(sl, dict):
                continue
            row = {}
            for k in ("w", "r"):
                v = str(sl.get(k, "")).strip().lower()
                if is_ga(v):
                    row[k] = v
            if "w" in row and not KD_KINDS[kind][fn][1]:
                del row["w"]
            if row:
                t = sl.get("t")
                row["t"] = t if (t in KD_SENSOR if kind == "sensor" else t == KD_KINDS[kind][fn][0]) else KD_KINDS[kind][fn][0]
                slots[fn] = row
        item = {"id": d["id"], "name": str(d.get("name", ""))[:40], "room": str(d.get("room", ""))[:64], "kind": kind, "home": d.get("home") is not False, "s": slots}
        if kind == "sensor":
            item["unit"] = str(d.get("unit", ""))[:8]
        if kind == "binary":
            item["cls"] = d.get("cls") if d.get("cls") in KD_CLASSES else "generic"
        if kind == "scene":
            try:
                item["sn"] = max(1, min(64, int(d.get("sn", 1))))
            except (TypeError, ValueError):
                item["sn"] = 1
        out.append(item)
    return out


def watch_map(kt, kd=None) -> dict:
    """Group addresses to follow: {address: type}. A function without a status address follows its write address."""
    out: dict = {}
    for t in kt or []:
        for sl in (t.get("s") or {}).values():
            src = sl.get("r") or sl.get("w")
            if is_ga(src):
                out.setdefault(src, sl.get("t", "bool"))
    for d in kd or []:
        for fn, sl in (d.get("s") or {}).items():
            spec = KD_KINDS.get(d.get("kind"), {}).get(fn)
            src = sl.get("r") or (sl.get("w") if spec and spec[2] else None)
            if is_ga(src):
                out.setdefault(src, sl.get("t", "bool"))
    return out


def decode(t: str, value, data):
    """The value of a telegram: decoded by the KNX integration (value) or the raw bytes (data)."""
    if t in XKNX:
        try:
            return float(value)
        except (TypeError, ValueError):
            return None
    raw = data
    if isinstance(raw, (list, tuple)):
        raw = raw[0] if raw else None
    try:
        raw = int(raw)
    except (TypeError, ValueError):
        try:
            raw = int(value)
        except (TypeError, ValueError):
            return None
    if t == "s8" and raw > 127:
        raw -= 256
    return raw


def encode(t: str, value):
    """(payload, type) for knx.send. Raises ValueError for values that do not fit."""
    if t == "bool":
        v = str(value).strip().lower() in ("1", "true", "on", "yes") if not isinstance(value, bool) else value
        return (1 if v else 0), None
    try:
        n = float(value)
    except (TypeError, ValueError):
        raise ValueError("Needs a number")
    if t == "temp":
        if not -40 <= n <= 100:
            raise ValueError("Temperature out of range")
        return round(n, 2), XKNX[t]
    if t in ("percent", "humidity"):
        if not 0 <= n <= 100:
            raise ValueError("Needs 0 to 100")
        return round(n, 1), XKNX[t]
    if t in ("lux", "power", "ppm", "speed"):
        return round(n, 2), XKNX[t]
    i = int(n)
    if t == "mode":
        if not 1 <= i <= 4:
            raise ValueError("Mode is 1 (comfort) to 4 (frost protection)")
        return [i], None
    if t == "s8":
        if not -128 <= i <= 127:
            raise ValueError("Needs -128 to 127")
        return [i & 0xFF], None
    if t == "u8":
        if not 0 <= i <= 255:
            raise ValueError("Needs 0 to 255")
        return [i], None
    if t in ("lux", "power", "ppm", "speed"):
        return round(n, 2), XKNX[t]
    raise ValueError("Unknown type")


class QuintKnx:
    def __init__(self, hass: HomeAssistant, store: Store) -> None:
        self._hass = hass
        self._store = store
        self.cache: dict = {}
        self._watch: dict = {}
        self._reader = None
        self._unsub = None
        self._send_lock = asyncio.Lock()
        self._send_tasks: set = set()
        self._ctl: dict = {}        # thermostat id -> thermostat with valve control switched on
        self._ctl_ents: set = set()  # Home Assistant entities those thermostats read
        self._vstate: dict = {}     # (thermostat id, valve function) -> last valve command sent (True open / False closed)
        self._sp: dict = {}         # thermostat id -> built-in setpoint (only for thermostats that use it)
        self._on: dict = {}         # thermostat id -> built-in on / off state (only for thermostats that use it)
        self._pwr: dict = {}        # address / entity of the on-off function -> thermostat that has fans to switch off with it
        self._lastfan: dict = {}    # thermostat id -> the fan speed (function) that ran last
        self._speed: dict = {}      # address of a fan speed -> (thermostat id, function), to remember the last speed
        self._fan: dict = {}        # address of a fan speed -> (thermostat, function), for thermostats with two or more speeds
        self._unsub_state = None

    async def async_start(self) -> None:
        self._unsub = self._hass.bus.async_listen("knx_event", self._on_event)
        self._unsub_state = self._hass.bus.async_listen("state_changed", self._on_state)
        if self._hass.is_running:
            self._hass.async_create_task(self.async_sync())
        else:
            self._hass.bus.async_listen_once("homeassistant_started", lambda _e: self._hass.async_create_task(self.async_sync()))

    def stop(self) -> None:
        if self._unsub:
            self._unsub()
            self._unsub = None
        if self._unsub_state:
            self._unsub_state()
            self._unsub_state = None
        if self._reader is not None and not self._reader.done():
            self._reader.cancel()
        for t in list(self._send_tasks):
            t.cancel()

    @property
    def available(self) -> bool:
        return self._hass.services.has_service("knx", "send")

    async def async_sync(self, cfg: dict | None = None) -> None:
        """Follow the group addresses of the own thermostats and ask the devices for their value."""
        cfg = cfg if cfg is not None else (await self._store.async_load() or {})
        self._watch = watch_map(cfg.get("kt"), cfg.get("kd"))
        self._ctl = {t["id"]: t for t in cfg.get("kt") or [] if isinstance(t, dict) and t.get("vctl") and any(((t.get("s") or {}).get(f) or {}).get("w") for f in VALVES)}
        self._ctl_ents = {src for t in self._ctl.values() for fn in CTL_IN for src in [_src((t.get("s") or {}).get(fn))] if src and not is_ga(src)}
        self._vstate = {k: v for k, v in self._vstate.items() if k[0] in self._ctl}
        self._sp = {t["id"]: sp_of(t) for t in cfg.get("kt") or [] if isinstance(t, dict) and t.get("spOwn")}
        self._on = {t["id"]: t.get("on") is not False for t in cfg.get("kt") or [] if isinstance(t, dict) and t.get("onOwn")}
        self._pwr = {}
        for t in cfg.get("kt") or []:
            sl = (t or {}).get("s") or {}
            src = _src(sl.get("onoff"))
            if src and any(is_ga((sl.get(f) or {}).get("w")) for f in FAN_ALL + ("fan",)):
                self._pwr[src] = t
        self._ctl_ents |= {k for k in self._pwr if not is_ga(k)}
        self._speed = {}
        for t in cfg.get("kt") or []:
            for f in FAN_BITS:
                src = _src(((t or {}).get("s") or {}).get(f))
                if is_ga(src):
                    self._speed[src] = (t.get("id"), f)
        self._fan = {}
        for t in cfg.get("kt") or []:
            sl = (t or {}).get("s") or {}
            if len([f for f in FAN_BITS if is_ga((sl.get(f) or {}).get("w"))]) < 2:
                continue
            for f in FAN_BITS:
                src = _src(sl.get(f))
                if is_ga(src):
                    self._fan[src] = (t, f)
        self.cache = {k: v for k, v in self.cache.items() if k in self._watch}
        for t in list(self._ctl.values()):
            self._hass.async_create_task(self.async_valve(t))
        if not self._watch or not self._hass.services.has_service("knx", "event_register"):
            return
        by_type: dict = {}
        for ga, t in self._watch.items():
            by_type.setdefault(XKNX.get(t), []).append(ga)
        for xt, gas in by_type.items():
            data: dict = {"address": gas}
            if xt:
                data["type"] = xt
            try:
                await self._hass.services.async_call("knx", "event_register", data, blocking=True)
            except Exception as err:  # the KNX integration may not be ready yet
                _LOG.warning("Quint: could not follow %s: %s", gas, err)
        if self._hass.services.has_service("knx", "read"):
            if self._reader is not None and not self._reader.done():
                self._reader.cancel()
            self._reader = self._hass.async_create_task(self._read_all(list(self._watch)))

    async def _read_all(self, gas: list) -> None:
        """Ask the devices for their value in small batches with a pause, so hundreds of addresses do not flood the KNX bus."""
        for i in range(0, len(gas), READ_CHUNK):
            try:
                await self._hass.services.async_call("knx", "read", {"address": gas[i:i + READ_CHUNK]}, blocking=False)
            except Exception as err:
                _LOG.debug("Quint: knx.read failed: %s", err)
            if i + READ_CHUNK < len(gas):
                await asyncio.sleep(READ_PAUSE)

    @callback
    def _on_event(self, event) -> None:
        d = event.data or {}
        ga = d.get("destination")
        t = self._watch.get(ga)
        if t is None or d.get("telegramtype") not in (None, "GroupValueWrite", "GroupValueResponse"):
            return
        v = decode(t, d.get("value"), d.get("data"))
        if v is not None:
            before = self.cache.get(ga)
            self.cache[ga] = v
            self._ctl_changed(ga)
            if v == 0 and ga in self._pwr:
                self._hass.async_create_task(self.async_fan_off(self._pwr[ga]))
            if v == 1 and before == 0 and ga in self._pwr:   # switched on (a status that only repeats "on" starts nothing)
                self._hass.async_create_task(self.async_fan_start(self._pwr[ga]))
            if v == 1 and ga in self._speed:
                self._lastfan[self._speed[ga][0]] = self._speed[ga][1]
            if v == 1 and ga in self._fan:
                self._hass.async_create_task(self.async_fan_exclusive(*self._fan[ga]))

    @callback
    def _on_state(self, event) -> None:
        eid = (event.data or {}).get("entity_id")
        if self._ctl_ents and eid in self._ctl_ents:
            self._ctl_changed(eid)
            ns = (event.data or {}).get("new_state")
            if eid in self._pwr and ns is not None and str(ns.state).lower() in ("off", "false", "closed", "unlocked"):
                self._hass.async_create_task(self.async_fan_off(self._pwr[eid]))
            os_ = (event.data or {}).get("old_state")
            if eid in self._pwr and ns is not None and str(ns.state).lower() in ("on", "true") and os_ is not None and str(os_.state).lower() in ("off", "false"):
                self._hass.async_create_task(self.async_fan_start(self._pwr[eid]))

    def _ctl_changed(self, src) -> None:
        """A value that a valve control reads has changed: look at those thermostats again."""
        for t in self._ctl.values():
            if any(_src((t.get("s") or {}).get(fn)) == src for fn in CTL_IN):
                self._hass.async_create_task(self.async_valve(t))

    def _val(self, t, fn):
        """The value of a thermostat function: from its group address or its Home Assistant entity; None when unknown."""
        if fn == "target" and t.get("spOwn"):
            return self._sp.get(t.get("id"), sp_of(t))
        if fn == "onoff" and t.get("onOwn"):
            return 1.0 if self._on.get(t.get("id"), t.get("on") is not False) else 0.0
        src = _src((t.get("s") or {}).get(fn))
        if not src:
            return None
        if is_ga(src):
            v = self.cache.get(src)
            return None if v is None else float(v)
        st = self._hass.states.get(src)
        if st is None or st.state in ("unavailable", "unknown"):
            return None
        if ((t.get("s") or {}).get(fn) or {}).get("t") == "bool":
            return 1.0 if str(st.state).lower() in ("on", "true", "open", "home", "heat", "heating", "locked") else 0.0
        try:
            return float(st.state)
        except (TypeError, ValueError):
            return None

    async def async_valve(self, t: dict) -> None:
        """Open or close the valve (or the two valves of a fan coil) of one thermostat around its setpoint."""
        sl = t.get("s") or {}
        valves = [f for f in VALVES if is_ga((sl.get(f) or {}).get("w"))]
        if not valves:
            return
        try:
            band = float(t.get("vband", VBAND_DEFAULT))
        except (TypeError, ValueError):
            band = VBAND_DEFAULT
        on, hc, win = self._val(t, "onoff"), self._val(t, "hc"), self._val(t, "window")
        heating = hc is None or hc != 0
        dec = valve_decision(self._val(t, "temp"), self._val(t, "target"), band, heating=heating, on=(on is None or on != 0), window_open=(win == 1))
        if len(valves) == 2 and t.get("vmode", "hc") == "hc":
            # valve 1 is the heating valve and valve 2 the cooling valve: the one that is not needed stays closed
            want = {"vcmd": dec if heating else False, "vcmd2": False if heating else dec}
        else:
            want = {f: dec for f in valves}
        for fn in valves:
            await self._valve_set(t, fn, want[fn])

    def values(self) -> dict:
        """What the screens show: the followed group addresses, and the built-in setpoints as "q:<thermostat>:target"."""
        return {**self.cache, **{f"q:{k}:target": v for k, v in self._sp.items()}, **{f"q:{k}:onoff": 1 if v else 0 for k, v in self._on.items()}}

    async def async_set_sp(self, tid: str, value) -> float:
        """Set the built-in setpoint of a thermostat; the valves are looked at again with the new value."""
        from homeassistant.exceptions import HomeAssistantError

        cfg = await self._store.async_load() or {}
        t = next((x for x in cfg.get("kt") or [] if isinstance(x, dict) and x.get("id") == tid and x.get("spOwn")), None)
        if t is None:
            raise HomeAssistantError("This thermostat has no built-in setpoint")
        try:
            v = float(value)
        except (TypeError, ValueError):
            raise HomeAssistantError("Needs a number") from None
        lo, hi = sp_limits(t)
        v = round(max(lo, min(hi, v)), 2)
        t["sp"] = v
        await self._store.async_save(cfg)
        self._sp[tid] = v
        if tid in self._ctl:
            self._hass.async_create_task(self.async_valve(self._ctl[tid]))
        return v

    async def async_set_on(self, tid: str, value) -> bool:
        """Switch a thermostat with the built-in on / off. Off also switches the fan speeds off and closes the valves."""
        from homeassistant.exceptions import HomeAssistantError

        cfg = await self._store.async_load() or {}
        t = next((x for x in cfg.get("kt") or [] if isinstance(x, dict) and x.get("id") == tid and x.get("onOwn")), None)
        if t is None:
            raise HomeAssistantError("This thermostat has no built-in on / off")
        on = str(value).strip().lower() in ("1", "true", "on", "yes")
        if on:
            t.pop("on", None)
        else:
            t["on"] = False
        await self._store.async_save(cfg)
        self._on[tid] = on
        if not on:
            await self.async_fan_off(t)
        else:
            await self.async_fan_start(t)
        if tid in self._ctl:
            self._hass.async_create_task(self.async_valve(self._ctl[tid]))
        return on

    async def async_fan_off(self, t: dict) -> None:
        """The thermostat was switched off: every fan speed (and the fan on/off address) is switched off and the valves are closed."""
        sl = t.get("s") or {}
        for f in FAN_ALL:
            o = sl.get(f) or {}
            if not is_ga(o.get("w")) or self.cache.get(_src(o)) == 0:
                continue
            try:
                await self.async_send(o["w"], "bool", 0)
                if f in VALVES:
                    self._vstate[(t.get("id"), f)] = False
            except Exception as err:  # noqa: BLE001
                _LOG.warning("Quint: %s of %s could not be switched off: %s", f, t.get("name") or t.get("id"), err)

    def note_fan(self, tid: str, fn: str) -> None:
        """Remember the fan speed that was switched on last."""
        if fn in FAN_BITS:
            self._lastfan[tid] = fn

    async def async_fan_start(self, t: dict) -> None:
        """The thermostat was switched on: the fan starts at speed 1 (or the speed chosen for this, or the last one used).
        Nothing happens when a speed is already on."""
        sl = t.get("s") or {}
        speeds = [f for f in FAN_BITS if is_ga((sl.get(f) or {}).get("w"))]
        fan_on = sl.get("fan_on") or {}
        byte = sl.get("fan") or {}
        if not speeds and not is_ga(fan_on.get("w")) and not is_ga(byte.get("w")):
            return
        if any(self.cache.get(_src(sl.get(f))) == 1 for f in speeds):
            return
        pick = None
        if speeds:
            want = t.get("fanOn")
            if want == "last":
                want = self._lastfan.get(t.get("id"))
            pick = want if want in speeds else next((f for f in ("fan_1", "fan_2", "fan_3", "fan_auto") if f in speeds), None)
        try:
            if is_ga(fan_on.get("w")):
                await self.async_send(fan_on["w"], "bool", 1)
            if pick:
                await self.async_send(sl[pick]["w"], "bool", 1)
                self._lastfan[t.get("id")] = pick
                await self.async_fan_exclusive(t, pick)
            elif is_ga(byte.get("w")):
                await self.async_send(byte["w"], byte.get("t") if byte.get("t") in ("u8", "percent") else "u8", 1)   # the 1 byte fan: 1 = speed 1 (0 is Auto)
        except Exception as err:  # noqa: BLE001
            _LOG.warning("Quint: the fan of %s could not be started: %s", t.get("name") or t.get("id"), err)

    async def async_fan_exclusive(self, t: dict, fn: str) -> None:
        """A fan speed was switched on: the other speeds of that fan are switched off (only one speed runs at a time)."""
        sl = t.get("s") or {}
        for f in FAN_BITS:
            o = sl.get(f) or {}
            if f == fn or not is_ga(o.get("w")):
                continue
            if self.cache.get(_src(o)) == 0:
                continue
            try:
                await self.async_send(o["w"], "bool", 0)
            except Exception as err:  # noqa: BLE001
                _LOG.warning("Quint: fan speed %s of %s could not be switched off: %s", f, t.get("name") or t.get("id"), err)

    async def _valve_set(self, t: dict, fn: str, want) -> None:
        if want is None:
            return
        vc = (t.get("s") or {}).get(fn) or {}
        key = (t["id"], fn)
        cur = self.cache.get(vc["r"]) if is_ga(vc.get("r")) else None
        known = (cur > 0) if cur is not None else self._vstate.get(key)
        if known is want:
            self._vstate[key] = want
            return
        prev = self._vstate.get(key)
        self._vstate[key] = want
        try:
            await self.async_send(vc["w"], "bool", 1 if want else 0)
        except Exception as err:  # noqa: BLE001 - KNX not ready: try again at the next value
            self._vstate[key] = prev
            _LOG.warning("Quint: valve of %s could not be switched: %s", t.get("name") or t["id"], err)

    async def async_send_many(self, items: list) -> dict:
        """Group command: items are (group address, type, value). Every value is checked first; the writes then go out in the
        background one after the other with a short pause, so a project with hundreds of lights does not flood the bus."""
        from homeassistant.exceptions import HomeAssistantError

        if not self.available:
            raise HomeAssistantError("The KNX integration is not running in Home Assistant")
        todo = list(items)[:SEND_MAX]
        for _ga, t, value in todo:
            try:
                encode(t, value)
            except ValueError as err:
                raise HomeAssistantError(str(err)) from err
        task = self._hass.async_create_task(self._send_all(todo))
        self._send_tasks.add(task)
        task.add_done_callback(self._send_tasks.discard)
        return {"ok": True, "sent": len(todo)}

    async def _send_all(self, todo: list) -> None:
        from homeassistant.exceptions import HomeAssistantError

        async with self._send_lock:
            for ga, t, value in todo:
                try:
                    await self.async_send(ga, t, value)
                except HomeAssistantError as err:
                    _LOG.warning("Quint group command: %s could not be written: %s", ga, err)
                await asyncio.sleep(SEND_PAUSE)

    async def async_send(self, ga: str, t: str, value) -> dict:
        from homeassistant.exceptions import HomeAssistantError

        if not self.available:
            raise HomeAssistantError("The KNX integration is not running in Home Assistant")
        try:
            payload, xt = encode(t, value)
        except ValueError as err:
            raise HomeAssistantError(str(err)) from err
        data: dict = {"address": ga, "payload": payload}
        if xt:
            data["type"] = xt
        await self._hass.services.async_call("knx", "send", data, blocking=True)
        if ga in self._watch:
            self.cache[ga] = value if t != "bool" else (1 if payload else 0)
        return {"ok": True}
