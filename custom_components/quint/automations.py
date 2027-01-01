"""Timed automations that run on the Home Assistant server, so they work with no Intellect page open."""
from __future__ import annotations

import logging
from datetime import timedelta

from homeassistant.core import HomeAssistant
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store

from .autos import blocked, clean_autos, ha_call, is_due, kd_op
from .knx import KD_KINDS, is_ga
from .util import kt_targets, kt_value

_LOG = logging.getLogger(__name__)
TICK = timedelta(seconds=20)


class QuintAutos:
    def __init__(self, hass: HomeAssistant, cfg_store: Store, knx) -> None:
        self._hass = hass
        self._cfg = cfg_store
        self._knx = knx
        self._store = Store(hass, 1, "quint.automations")
        self._list: list = []
        self._ran: dict = {}      # schedule id -> the minute it ran last ("YYYY-MM-DD HH:MM")
        self._last: dict = {}     # schedule id -> {"at", "ok", "fail", "why"}
        self._unsub = None

    async def async_start(self) -> None:
        d = await self._store.async_load() or {}
        self._list = clean_autos(d.get("list"))
        if self._unsub is None:
            self._unsub = async_track_time_interval(self._hass, self._tick, TICK)

    def stop(self) -> None:
        if self._unsub:
            self._unsub()
            self._unsub = None

    def items(self) -> list:
        out = []
        for a in self._list:
            b = dict(a)
            b["last"] = self._last.get(a["id"])
            out.append(b)
        return out

    async def _save(self) -> None:
        await self._store.async_save({"list": self._list})

    async def async_upsert(self, auto: dict, by: str) -> dict | None:
        new = clean_autos([auto], by)
        if not new:
            return None
        n = new[0]
        old = next((x for x in self._list if x["id"] == n["id"]), None)
        if old:
            n["by"] = old.get("by") or n["by"]
            self._list = [n if x["id"] == n["id"] else x for x in self._list]
        elif len(self._list) >= 100:
            return None
        else:
            self._list.append(n)
        self._ran.pop(n["id"], None)
        await self._save()
        return n

    async def async_delete(self, aid: str) -> None:
        self._list = [x for x in self._list if x["id"] != aid]
        self._last.pop(aid, None)
        await self._save()

    async def async_enable(self, aid: str, on: bool) -> None:
        for x in self._list:
            if x["id"] == aid:
                x["on"] = bool(on)
        await self._save()

    async def _tick(self, _now=None) -> None:
        from homeassistant.util import dt as dt_util

        loc = dt_util.as_local(dt_util.utcnow())
        key, hhmm = loc.strftime("%Y-%m-%d %H:%M"), loc.strftime("%H:%M")
        changed = False
        for a in list(self._list):
            if not is_due(a, hhmm, loc.weekday()) or self._ran.get(a["id"]) == key:
                continue
            self._ran[a["id"]] = key
            await self.async_run(a)
            if a.get("once"):
                a["on"] = False
                changed = True
        if changed:
            await self._save()

    async def async_run(self, a: dict) -> dict:
        """Run every device of a schedule once. A device that fails does not stop the others."""
        from homeassistant.util import dt as dt_util

        cfg = await self._cfg.async_load() or {}
        kd = {x.get("id"): x for x in cfg.get("kd") or [] if isinstance(x, dict)}
        kt = {x.get("id"): x for x in cfg.get("kt") or [] if isinstance(x, dict)}
        ok = fail = 0
        why = ""
        for it in a.get("items") or []:
            try:
                if it["t"] == "e":
                    st = self._hass.states.get(it["id"])
                    if st is None:
                        raise ValueError(f"{it['id']} was not found")
                    if blocked(it, st.attributes.get("device_class")):
                        raise ValueError(f"{it['id']} is a lock, alarm, door or garage: not done by a clock")
                    call = ha_call(it, st.attributes.get("device_class"))
                    if call is None:
                        raise ValueError(f"{it['id']}: nothing to do for {it['a']}")
                    await self._hass.services.async_call(call[0], call[1], call[2], blocking=False)
                elif it["t"] == "kd":
                    dv = kd.get(it["id"])
                    op = kd_op((dv or {}).get("kind"), it) if dv else None
                    sl = ((dv or {}).get("s") or {}).get(op[0]) if op else None
                    if not op or not sl or not is_ga(sl.get("w")):
                        raise ValueError(f"KNX device {it['id']}: no address for {it['a']}")
                    await self._knx.async_send(sl["w"], sl.get("t", KD_KINDS[dv["kind"]][op[0]][0]), op[1])
                else:
                    t = kt.get(it["id"])
                    if t is None:
                        raise ValueError(f"KNX thermostat {it['id']} was not found")
                    if it["a"] in ("on", "off"):
                        await self._knx.async_thermo_write(t, "onoff", 1 if it["a"] == "on" else 0)
                    else:
                        for x in kt_targets(cfg, t):   # one setpoint for all: every thermostat gets it, inside the shared range
                            await self._knx.async_thermo_write(x, "target", kt_value(cfg, it.get("v")))
                ok += 1
            except Exception as err:  # one device must not stop the rest
                fail += 1
                why = str(err)[:160]
                _LOG.warning("Intellect schedule %s: %s", a.get("name"), err)
        self._last[a["id"]] = {"at": dt_util.as_local(dt_util.utcnow()).strftime("%Y-%m-%d %H:%M"), "ok": ok, "fail": fail, "why": why}
        return self._last[a["id"]]

    def get(self, aid: str):
        return next((x for x in self._list if x["id"] == aid), None)
