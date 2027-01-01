"""Intellect Dashboard (domain quint) – Savant-style sidebar dashboard for Home Assistant."""
from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import HomeAssistantView, StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import DOMAIN, OLD_PANEL_PATH, PANEL_PATH, STATIC_URL, STORE, VERSION

_LOGGER = logging.getLogger(__name__)
from .neon import async_setup_neon, async_unload_neon
from .updater import QuintUpdater, read_disk_version
from .push import QuintPush
from .panels import PanelMonitor
from .knx import FUNCS as KNX_FUNCS, KD_KINDS, QuintKnx, clean_kd, clean_kt, is_ga
from .automations import QuintAutos
from . import agent
from .util import clean_perms, kt_all, clean_scenes, inherit_perms, clean_thermo_cond, clean_thermo_map, guess_thermo, is_newer, thermo_call, thermo_cond_ok, valid_image, valid_new_user


class QuintConfigView(HomeAssistantView):
    """Shared dashboard settings (rooms, device map, custom cards)."""

    url = "/api/quint/config"
    name = "api:quint:config"
    requires_auth = True

    def __init__(self, store: Store, hass: HomeAssistant | None = None) -> None:
        self._store = store
        self._hass = hass

    async def get(self, request):
        return self.json(await self._store.async_load() or {})

    async def post(self, request):
        user = request.get("hass_user")
        if user is None or not user.is_admin:
            return self.json_message("Admin required", 403)
        data = await request.json()
        if not isinstance(data, dict):
            return self.json_message("Bad settings", 400)
        old = await self._store.async_load() or {}
        # the Intellect admin, user limits and update switches are changed only through their own endpoints
        for key in ("perms", "manager", "upInstall", "upRestart"):
            if key in old:
                data[key] = old[key]
            else:
                data.pop(key, None)
        if "ktAll" in data:
            data["ktAll"] = {k: v for k, v in kt_all(data).items()}
        if isinstance(data.get("thermo"), dict):
            data["thermo"]["map"] = clean_thermo_map(data["thermo"].get("map"))
            data["thermo"]["cond"] = clean_thermo_cond(data["thermo"].get("cond"))
        if "kt" in data:
            data["kt"] = clean_kt(data["kt"])
            # the built-in setpoint is changed on the thermostat, never by saving the settings: keep the one that runs
            old_sp = {x.get("id"): x.get("sp") for x in old.get("kt") or [] if isinstance(x, dict) and x.get("sp") is not None}
            for x in data["kt"]:
                if x.get("spOwn") and x["id"] in old_sp:
                    x["sp"] = old_sp[x["id"]]
            old_on = {x.get("id"): x.get("on") for x in old.get("kt") or [] if isinstance(x, dict) and x.get("on") is False}
            for x in data["kt"]:
                if x.get("onOwn"):
                    x.pop("on", None)
                    if x["id"] in old_on:
                        x["on"] = False
            # whether the auto fan is on is changed on the thermostat, never by saving the settings: keep the one that runs
            old_fa = {x.get("id") for x in old.get("kt") or [] if isinstance(x, dict) and x.get("fa") is True}
            for x in data["kt"]:
                x.pop("fa", None)
                if x.get("fanAuto") and x["id"] in old_fa:
                    x["fa"] = True
        if "kd" in data:
            data["kd"] = clean_kd(data["kd"])
        await self._store.async_save(data)
        knx = (self._hass.data.get(DOMAIN, {}) if self._hass else {}).get("knx")
        if knx is not None:
            self._hass.async_create_task(knx.async_sync(data))
        push = (self._hass.data.get(DOMAIN, {}) if self._hass else {}).get("push")
        if push is not None:
            await push.async_refresh()
        return self.json({"ok": True})


class QuintUsersView(HomeAssistantView):
    """People: the Intellect admin (a normal user chosen in Settings) and Home Assistant admins
    can list, add and remove normal users and choose which services and rooms each may use."""

    url = "/api/quint/users"
    name = "api:quint:users"
    requires_auth = True

    def __init__(self, hass: HomeAssistant, store: Store) -> None:
        self._hass = hass
        self._store = store

    async def _caller(self, request):
        user = request.get("hass_user")
        cfg = await self._store.async_load() or {}
        is_admin = bool(user and user.is_admin)
        is_mgr = bool(user and not is_admin and cfg.get("manager") and cfg.get("manager") == user.id)
        return user, cfg, is_admin, is_mgr

    async def get(self, request):
        user, cfg, is_admin, is_mgr = await self._caller(request)
        if not (is_admin or is_mgr):
            return self.json_message("Not allowed", 403)
        users = await self._hass.auth.async_get_users()
        return self.json(
            [
                {"id": u.id, "name": u.name, "is_admin": u.is_admin, "is_active": u.is_active, "is_owner": u.is_owner}
                for u in users
                if not u.system_generated
            ]
        )

    async def post(self, request):
        user, cfg, is_admin, is_mgr = await self._caller(request)
        if not (is_admin or is_mgr):
            return self.json_message("Not allowed", 403)
        try:
            body = await request.json()
        except ValueError:
            return self.json_message("Bad request", 400)
        action = body.get("action") if isinstance(body, dict) else None
        auth = self._hass.auth

        if action == "perms":
            cfg["perms"] = clean_perms(body.get("perms"), cfg.get("perms"), user.id if is_mgr else "")
            await self._store.async_save(cfg)
            return self.json({"ok": True, "perms": cfg["perms"]})

        if action == "manager":
            if not is_admin:
                return self.json_message("Admin required", 403)
            uid = body.get("user_id") or ""
            if uid:
                target = await auth.async_get_user(uid)
                if target is None or target.system_generated or target.is_admin or not target.is_active:
                    return self.json_message("Pick a normal user", 400)
                cfg["manager"] = uid
            else:
                cfg.pop("manager", None)
            await self._store.async_save(cfg)
            return self.json({"ok": True, "manager": cfg.get("manager", "")})

        if action == "create":
            msg = valid_new_user(body.get("name"), body.get("username"), body.get("password"))
            if msg:
                return self.json_message(msg, 400)
            from homeassistant.auth.providers import homeassistant as auth_ha

            username = body["username"].strip().lower()
            provider = auth_ha.async_get_provider(self._hass)
            new_user = await auth.async_create_user(body["name"].strip(), group_ids=["system-users"])
            try:
                await provider.async_add_auth(username, body["password"])
                creds = await provider.async_get_or_create_credentials({"username": username})
                await auth.async_link_user(new_user, creds)
            except Exception as err:  # noqa: BLE001 - undo the half-made user, tell the person
                await auth.async_remove_user(new_user)
                return self.json_message(f"Could not add the user ({err})", 400)
            if is_mgr:
                cfg["perms"] = inherit_perms(cfg.get("perms"), user.id, new_user.id)
                await self._store.async_save(cfg)
            return self.json({"ok": True, "id": new_user.id})

        if action == "delete":
            target = await auth.async_get_user(str(body.get("user_id") or ""))
            if (
                target is None
                or target.system_generated
                or target.is_admin
                or target.is_owner
                or target.id == user.id
                or target.id == cfg.get("manager")
            ):
                return self.json_message("That user cannot be removed here", 400)
            await auth.async_remove_user(target)
            if isinstance(cfg.get("perms"), dict):
                cfg["perms"].pop(target.id, None)
                await self._store.async_save(cfg)
            return self.json({"ok": True})

        return self.json_message("Unknown action", 400)


def _thermo_items(hass: HomeAssistant) -> list[dict]:
    """Every entity with its device, class and name, for the thermostat helper."""
    from homeassistant.helpers import entity_registry as er

    reg = er.async_get(hass)
    items = [
        {
            "entity_id": e.entity_id,
            "device_id": e.device_id,
            "device_class": e.device_class or e.original_device_class or "",
            "name": e.name or e.original_name or "",
        }
        for e in reg.entities.values()
        if not e.disabled
    ]
    known = {e["entity_id"] for e in items}
    for st in hass.states.async_all():
        if st.entity_id not in known:
            items.append({"entity_id": st.entity_id, "device_id": None, "device_class": st.attributes.get("device_class") or "", "name": st.attributes.get("friendly_name") or ""})
    return items


async def async_thermo_set(hass: HomeAssistant, store: Store, climate: str, fn: str, value, user=None) -> dict:
    """Set one thermostat function through the entity chosen for it in Intellect (or the thermostat itself).
    A person may only change what Home Assistant allows them to control."""
    from homeassistant.auth.permissions.const import POLICY_CONTROL
    from homeassistant.exceptions import HomeAssistantError, Unauthorized

    if not str(climate).startswith("climate.") or hass.states.get(climate) is None:
        raise HomeAssistantError("Unknown thermostat")
    cfg = await store.async_load() or {}
    ent = (((cfg.get("thermo") or {}).get("map") or {}).get(climate) or {}).get(fn, "")
    if ent and hass.states.get(ent) is None:
        ent = ""
    cond = (((cfg.get("thermo") or {}).get("cond") or {}).get(climate) or {}).get(fn)
    if ent and cond:
        cs = hass.states.get(cond.get("e", ""))
        if not thermo_cond_ok(cond, cs.state if cs else None):
            ent = ""
    try:
        domain, service, data = thermo_call(fn, ent, value, climate)
    except ValueError as err:
        raise HomeAssistantError(str(err)) from err
    if user is not None and not user.is_admin and not user.permissions.check_entity(data["entity_id"], POLICY_CONTROL):
        raise Unauthorized(user_id=user.id)
    await hass.services.async_call(domain, service, data, blocking=True)
    return {"ok": True, "entity": data["entity_id"], "service": f"{domain}.{service}"}


class QuintThermoView(HomeAssistantView):
    """Thermostat helper.
    GET  /api/quint/thermo[?climate=id]  finds the entities of the same device for every thermostat function (admin)
    GET  /api/quint/thermo?status=1      the chosen entities with their state, for every thermostat
    POST /api/quint/thermo {climate, function, value}  sets one function through its entity, with the person's rights"""

    url = "/api/quint/thermo"
    name = "api:quint:thermo"
    requires_auth = True

    def __init__(self, hass: HomeAssistant, store: Store) -> None:
        self._hass = hass
        self._store = store

    async def get(self, request):
        user = request.get("hass_user")
        if request.query.get("status"):
            cfg = await self._store.async_load() or {}
            out = {}
            for cid, m in ((cfg.get("thermo") or {}).get("map") or {}).items():
                st = {}
                for fn, ent in m.items():
                    s = self._hass.states.get(ent)
                    st[fn] = {"entity": ent, "state": s.state if s else None}
                out[cid] = st
            return self.json(out)
        if user is None or not user.is_admin:
            return self.json_message("Admin required", 403)
        items = _thermo_items(self._hass)
        only = request.query.get("climate")
        ids = [only] if only else sorted(i["entity_id"] for i in items if i["entity_id"].startswith("climate."))
        return self.json({cid: guess_thermo(cid, items) for cid in ids})

    async def post(self, request):
        from homeassistant.exceptions import HomeAssistantError, Unauthorized

        user = request.get("hass_user")
        body = await request.json()
        if not isinstance(body, dict):
            return self.json_message("Bad request", 400)
        try:
            return self.json(await async_thermo_set(self._hass, self._store, str(body.get("climate", "")), str(body.get("function", "")), body.get("value"), user))
        except Unauthorized:
            return self.json_message("Not allowed", 403)
        except HomeAssistantError as err:
            return self.json_message(str(err), 400)


class QuintKnxView(HomeAssistantView):
    """Own thermostats from KNX group addresses.
    GET  /api/quint/knx   the latest value of every followed group address
    POST /api/quint/knx   {thermostat, function, value}: writes the group address chosen for that function"""

    url = "/api/quint/knx"
    name = "api:quint:knx"
    requires_auth = True

    def __init__(self, knx: QuintKnx, store: Store) -> None:
        self._knx = knx
        self._store = store

    async def get(self, request):
        return self.json({"knx": self._knx.available, "values": self._knx.values()})

    async def post(self, request):
        from homeassistant.exceptions import HomeAssistantError

        body = await request.json()
        if not isinstance(body, dict):
            return self.json_message("Bad request", 400)
        cfg = await self._store.async_load() or {}
        if isinstance(body.get("items"), list):
            # group command from the Home page: [{device, function, value}, ...] (all lights off, all shutters open ...)
            kd = {x.get("id"): x for x in cfg.get("kd") or [] if isinstance(x, dict)}
            todo = []
            for it in body["items"][:1000]:
                if not isinstance(it, dict):
                    continue
                dv = kd.get(it.get("device"))
                fn = str(it.get("function", ""))
                spec = KD_KINDS.get((dv or {}).get("kind"), {}).get(fn)
                sl = ((dv or {}).get("s") or {}).get(fn)
                if not spec or not spec[1] or not sl or not is_ga(sl.get("w")) or fn == "scn":
                    continue
                todo.append((sl["w"], sl.get("t", spec[0]), it.get("value")))
            if not todo:
                return self.json_message("No group address to write for these devices", 400)
            try:
                return self.json(await self._knx.async_send_many(todo))
            except HomeAssistantError as err:
                return self.json_message(str(err), 400)
        if body.get("device"):
            dv = next((x for x in cfg.get("kd") or [] if x.get("id") == body.get("device")), None)
            fn = str(body.get("function", ""))
            spec = KD_KINDS.get((dv or {}).get("kind"), {}).get(fn)
            sl = ((dv or {}).get("s") or {}).get(fn)
            if not spec or not spec[1] or not sl or not is_ga(sl.get("w")):
                return self.json_message("No group address to write for this function", 400)
            val = body.get("value")
            if fn == "scn":
                try:
                    if not 0 <= int(val) <= 63:
                        raise ValueError
                except (TypeError, ValueError):
                    return self.json_message("Scene number is 1 to 64", 400)
            try:
                return self.json(await self._knx.async_send(sl["w"], sl.get("t", spec[0]), val))
            except HomeAssistantError as err:
                return self.json_message(str(err), 400)
        t = next((x for x in cfg.get("kt") or [] if x.get("id") == body.get("thermostat")), None)
        fn = str(body.get("function", ""))
        if t and t.get("onOwn") and fn == "onoff":
            try:
                return self.json({"ok": True, "value": int(await self._knx.async_set_on(t["id"], body.get("value")))})
            except HomeAssistantError as err:
                return self.json_message(str(err), 400)
        if t and t.get("spOwn") and fn == "target":
            try:
                return self.json({"ok": True, "value": await self._knx.async_set_sp(t["id"], body.get("value"))})
            except HomeAssistantError as err:
                return self.json_message(str(err), 400)
        if t and t.get("fanAuto") and fn == "fauto":
            try:
                return self.json({"ok": True, "value": int(await self._knx.async_set_fauto(t["id"], body.get("value")))})
            except HomeAssistantError as err:
                return self.json_message(str(err), 400)
        if t and t.get("fanAuto") and fn in ("fan_auto", "fan_1", "fan_2", "fan_3", "fan") and self._knx.fauto_on(t["id"]) and (fn == "fan" or str(body.get("value")).strip().lower() not in ("0", "false", "off")):
            await self._knx.async_set_fauto(t["id"], False)   # a speed chosen by hand switches the auto fan off
        sl = ((t or {}).get("s") or {}).get(fn)
        if not sl or fn not in KNX_FUNCS or not KNX_FUNCS[fn][1] or not is_ga(sl.get("w")):
            return self.json_message("No group address to write for this function", 400)
        try:
            res = await self._knx.async_send(sl["w"], sl.get("t", KNX_FUNCS[fn][0]), body.get("value"))
            if fn == "onoff" and str(body.get("value")).strip().lower() in ("0", "false", "off"):
                await self._knx.async_fan_off(t)   # off means every fan speed off
            elif fn == "onoff" and str(body.get("value")).strip().lower() in ("1", "true", "on"):
                await self._knx.async_fan_start(t)   # on means a fan speed runs
            elif fn in ("fan_auto", "fan_1", "fan_2", "fan_3") and str(body.get("value")).strip().lower() in ("1", "true", "on"):
                self._knx.note_fan(t["id"], fn)
            return self.json(res)
        except HomeAssistantError as err:
            return self.json_message(str(err), 400)


class QuintVersionView(HomeAssistantView):
    """Running / installed version (the browser reloads itself when it is out of date)."""

    url = "/api/quint/version"
    name = "api:quint:version"
    requires_auth = True

    def __init__(self, hass: HomeAssistant, updater: QuintUpdater) -> None:
        self._hass = hass
        self._updater = updater

    async def get(self, request):
        user = request.get("hass_user")
        if request.query.get("full") and await self._updater.can_manage(user):
            return self.json(await self._updater.status())
        disk = await self._hass.async_add_executor_job(read_disk_version)
        return self.json({"running": VERSION, "disk": disk, "pending": is_newer(disk, VERSION)})


class QuintUpdateView(HomeAssistantView):
    """Admin and Intellect admin actions: check now, install now, restart now, automatic-update switches."""

    url = "/api/quint/update"
    name = "api:quint:update"
    requires_auth = True

    def __init__(self, updater: QuintUpdater) -> None:
        self._updater = updater

    async def post(self, request):
        user = request.get("hass_user")
        if not await self._updater.can_manage(user):
            return self.json_message("Admin required", 403)
        body = await request.json()
        action = body.get("action") if isinstance(body, dict) else ""
        up = self._updater
        up.last_error = ""
        if action == "settings":
            await up.set_settings(body.get("install"), body.get("restart"))
        elif action == "check":
            await up.refresh()
        elif action == "install":
            await up.refresh()
            if not await up.install():
                up.last_action = "nothing to install"
        elif action == "restart":
            await up.restart("restart requested")
        else:
            return self.json_message("Unknown action", 400)
        return self.json(await up.status())


class QuintBackgroundView(HomeAssistantView):
    """Optional custom background photo shared by every user."""

    url = "/api/quint/background"
    name = "api:quint:background"
    requires_auth = True

    def __init__(self, store: Store) -> None:
        self._store = store

    async def get(self, request):
        data = await self._store.async_load() or {}
        return self.json({"data": data.get("data", "")})

    async def post(self, request):
        user = request.get("hass_user")
        if user is None or not user.is_admin:
            return self.json_message("Admin required", 403)
        body = await request.json()
        image = body.get("data", "") if isinstance(body, dict) else ""
        if not valid_image(image):
            return self.json_message("Invalid image", 400)
        await self._store.async_save({"data": image})
        return self.json({"ok": True})

    async def delete(self, request):
        user = request.get("hass_user")
        if user is None or not user.is_admin:
            return self.json_message("Admin required", 403)
        await self._store.async_remove()
        return self.json({"ok": True})


class QuintRoomImageView(HomeAssistantView):
    """Optional photo per room, shared by every user (set by an admin)."""

    url = "/api/quint/roomimg"
    name = "api:quint:roomimg"
    requires_auth = True

    def __init__(self, store: Store) -> None:
        self._store = store

    async def get(self, request):
        return self.json(await self._store.async_load() or {})

    async def post(self, request):
        user = request.get("hass_user")
        if user is None or not user.is_admin:
            return self.json_message("Admin required", 403)
        body = await request.json()
        rid = body.get("id", "") if isinstance(body, dict) else ""
        image = body.get("data", "") if isinstance(body, dict) else ""
        if not isinstance(rid, str) or not 0 < len(rid) <= 64 or not valid_image(image):
            return self.json_message("Invalid image", 400)
        data = await self._store.async_load() or {}
        data[rid] = image
        await self._store.async_save(data)
        return self.json({"ok": True})

    async def delete(self, request):
        user = request.get("hass_user")
        if user is None or not user.is_admin:
            return self.json_message("Admin required", 403)
        data = await self._store.async_load() or {}
        data.pop(request.query.get("id", ""), None)
        await self._store.async_save(data)
        return self.json({"ok": True})


class QuintHeartbeatView(HomeAssistantView):
    """A wall panel says it is alive (once a minute). Any signed-in user: wall screens use a normal, non-admin account.
    Every field is checked and shortened by the monitor."""

    url = "/api/quint/heartbeat"
    name = "api:quint:heartbeat"
    requires_auth = True

    def __init__(self, monitor) -> None:
        self._mon = monitor

    async def post(self, request):
        try:
            body = await request.json()
        except ValueError:
            return self.json_message("Bad heartbeat", 400)
        if not isinstance(body, dict):
            return self.json_message("Bad heartbeat", 400)
        return self.json(await self._mon.heartbeat(request.get("hass_user"), body))


class QuintPanelsView(HomeAssistantView):
    """Wall panels for Home Assistant admins: the list, and every button of the control page. Checked here on the server."""

    url = "/api/quint/panels"
    name = "api:quint:panels"
    requires_auth = True

    def __init__(self, monitor) -> None:
        self._mon = monitor

    def _all(self) -> dict:
        return {"panels": self._mon.listing(), "tablets": self._mon.notify_targets(), "portal": self._mon.portal_info()}

    async def get(self, request):
        user = request.get("hass_user")
        if user is None or not user.is_admin:
            return self.json_message("Admin required", 403)
        return self.json(self._all())

    async def post(self, request):
        user = request.get("hass_user")
        if user is None or not user.is_admin:
            return self.json_message("Admin required", 403)
        try:
            body = await request.json()
        except ValueError:
            return self.json_message("Bad request", 400)
        if not isinstance(body, dict):
            return self.json_message("Bad request", 400)
        res = await self._mon.action(body)
        return self.json({**res, **self._all()})


class QuintPushView(HomeAssistantView):
    """The alerts sent to phones (for the bell) and the phones that can be chosen; an admin can send a test."""

    url = "/api/quint/push"
    name = "api:quint:push"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass

    def _push(self):
        return self._hass.data.get(DOMAIN, {}).get("push")

    async def get(self, request):
        push = self._push()
        phones = sorted(
            n for n in (self._hass.services.async_services().get("notify") or {}) if isinstance(n, str) and n.startswith("mobile_app_")
        )
        return self.json({"log": push.log() if push else [], "phones": phones})

    async def post(self, request):
        user = request.get("hass_user")
        if user is None or not user.is_admin:
            return self.json_message("Admin required", 403)
        push = self._push()
        if push is None:
            return self.json_message("Not running", 503)
        await push.async_refresh()
        return self.json(await push.async_test())


class QuintAutoView(HomeAssistantView):
    """Timed automations (schedules). Admins and the Intellect manager can use them; an admin can allow every user.
    GET  /api/quint/auto   {can, items}
    POST /api/quint/auto   {op: save | del | run | on, ...}"""

    url = "/api/quint/auto"
    name = "api:quint:auto"
    requires_auth = True

    def __init__(self, autos: QuintAutos, store: Store) -> None:
        self._autos = autos
        self._store = store

    async def _who(self, request):
        user = request.get("hass_user")
        cfg = await self._store.async_load() or {}
        if user is None:
            return None, cfg, False
        admin = bool(user.is_admin)
        mgr = bool(not admin and cfg.get("manager") and cfg.get("manager") == user.id)
        return user, cfg, bool(admin or mgr or cfg.get("schedAll"))

    async def get(self, request):
        user, cfg, can = await self._who(request)
        if user is None:
            return self.json_message("Login required", 401)
        return self.json({"can": can, "items": self._autos.items() if can else []})

    async def post(self, request):
        user, cfg, can = await self._who(request)
        if user is None:
            return self.json_message("Login required", 401)
        if not can:
            return self.json_message("Not allowed", 403)
        try:
            body = await request.json()
        except Exception:
            return self.json_message("Bad request", 400)
        if not isinstance(body, dict):
            return self.json_message("Bad request", 400)
        op, aid = body.get("op"), str(body.get("id") or "")
        if op == "save":
            auto = body.get("auto")
            if isinstance(auto, dict) and not user.is_admin:
                off = set(((cfg.get("perms") or {}).get(user.id) or {}).get("devOff") or [])
                if any(isinstance(i, dict) and i.get("id") in off for i in auto.get("items") or []):
                    return self.json_message("One of these devices is switched off for you", 403)
            n = await self._autos.async_upsert(auto, (user.name or "")[:40]) if isinstance(auto, dict) else None
            if n is None:
                return self.json_message("The schedule is not valid (a time like 07:30 is needed)", 400)
            return self.json({"ok": True, "items": self._autos.items()})
        if op == "del":
            await self._autos.async_delete(aid)
            return self.json({"ok": True, "items": self._autos.items()})
        if op == "on":
            await self._autos.async_enable(aid, bool(body.get("on")))
            return self.json({"ok": True, "items": self._autos.items()})
        if op == "run":
            a = self._autos.get(aid)
            if a is None:
                return self.json_message("Not found", 404)
            await self._autos.async_run(a)
            return self.json({"ok": True, "items": self._autos.items()})
        return self.json_message("Bad request", 400)


class QuintPrefsView(HomeAssistantView):
    """What belongs to one login (for now the own scenes), so every device of that user shows the same."""

    url = "/api/quint/prefs"
    name = "api:quint:prefs"
    requires_auth = True

    def __init__(self, store: Store) -> None:
        self._store = store

    async def get(self, request):
        user = request.get("hass_user")
        if user is None:
            return self.json_message("Login required", 401)
        d = ((await self._store.async_load()) or {}).get("users", {}).get(user.id) or {}
        return self.json({"scenes": d.get("scenes"), "ts": d.get("ts", 0)})

    async def post(self, request):
        user = request.get("hass_user")
        if user is None:
            return self.json_message("Login required", 401)
        try:
            body = await request.json()
        except Exception:
            return self.json_message("Bad request", 400)
        if not isinstance(body, dict) or not isinstance(body.get("scenes"), list):
            return self.json_message("Bad request", 400)
        all_ = (await self._store.async_load()) or {}
        users = all_.setdefault("users", {})
        old = users.get(user.id) or {}
        try:
            ts = int(body.get("ts") or 0)
        except (TypeError, ValueError):
            ts = 0
        if ts and ts < int(old.get("ts") or 0):
            return self.json({"ok": False, "newer": True})
        users[user.id] = {"scenes": clean_scenes(body["scenes"]), "ts": ts or int(old.get("ts") or 0) + 1}
        await self._store.async_save(all_)
        return self.json({"ok": True})


def _register_services(hass: HomeAssistant, store: Store) -> None:
    """quint.thermostat_set: set a thermostat function (also from automations and scripts)."""
    import voluptuous as vol
    from homeassistant.core import ServiceCall
    from homeassistant.helpers import config_validation as cv

    if hass.services.has_service(DOMAIN, "thermostat_set"):
        return

    async def _set(call: ServiceCall) -> None:
        user = await hass.auth.async_get_user(call.context.user_id) if call.context.user_id else None
        await async_thermo_set(hass, store, call.data["entity_id"], call.data["function"], call.data.get("value"), user)

    hass.services.async_register(
        DOMAIN,
        "thermostat_set",
        _set,
        schema=vol.Schema({vol.Required("entity_id"): cv.entity_id, vol.Required("function"): cv.string, vol.Optional("value"): vol.Any(str, int, float, bool)}),
    )


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    family = hass.data.setdefault("_quint_family", DOMAIN)   # the Quint and the Intellect package share everything: only one of them can run
    if family != DOMAIN:
        _LOGGER.error("Quint (domain quint) and Intellect (domain intellect) cannot run together: %s is running, remove the %s entry", family, DOMAIN)
        return False
    data = hass.data.setdefault(DOMAIN, {})
    if not data.get("static"):
        store = Store(hass, 1, f"{STORE}.config")
        hass.http.register_view(QuintConfigView(store, hass))
        hass.http.register_view(QuintPushView(hass))
        hass.http.register_view(QuintPrefsView(Store(hass, 1, f"{STORE}.prefs")))
        hass.http.register_view(QuintThermoView(hass, store))
        knx = QuintKnx(hass, store)
        data["knx"] = knx
        hass.http.register_view(QuintKnxView(knx, store))
        data["store"] = store
        autos = QuintAutos(hass, store, knx)
        data["autos"] = autos
        hass.http.register_view(QuintAutoView(autos, store))
        _register_services(hass, store)
        data["push"] = QuintPush(hass, store)
        updater = QuintUpdater(hass, store)
        data["updater"] = updater
        monitor = PanelMonitor(hass)
        await monitor.load()
        data["panels"] = monitor
        hass.http.register_view(QuintHeartbeatView(monitor))
        hass.http.register_view(QuintPanelsView(monitor))
        hass.http.register_view(QuintUsersView(hass, store))
        hass.http.register_view(QuintVersionView(hass, updater))
        hass.http.register_view(QuintUpdateView(updater))
        hass.http.register_view(QuintBackgroundView(Store(hass, 1, f"{STORE}.background")))
        hass.http.register_view(QuintRoomImageView(Store(hass, 1, f"{STORE}.roomimg")))
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(Path(__file__).parent / "frontend"), False)]
        )
        data["static"] = True
    data["updater"].start()
    await data["push"].async_start()
    await data["knx"].async_start()
    await data["autos"].async_start()
    if not data.get("agent_off"):
        # the panel as an AI tool set: the MCP server offers it at /api/mcp/intellect (Muse, Claude, ChatGPT ...)
        data["agent_off"] = agent.async_register(hass, data["store"], data["knx"])
    title = entry.data.get("title", "Intellect")
    data["panels"].start()
    neon = await async_setup_neon(hass, entry)
    # the wall panels are devices of their own: binary_sensor always, sensor too when the 3D house (which forwards it) is not running
    data["platforms"] = ["binary_sensor"] + ([] if (neon or {}).get("mode") == "embedded" else ["sensor"])
    await hass.config_entries.async_forward_entry_setups(entry, data["platforms"])
    js = Path(__file__).parent / "frontend" / "quint-panel.js"
    stamp = int((await hass.async_add_executor_job(js.stat)).st_mtime)
    guard = f"{STATIC_URL}/quint-guard.js?v={VERSION}.{stamp}"
    frontend.add_extra_js_url(hass, guard)
    data["guard"] = guard
    await panel_custom.async_register_panel(
        hass,
        webcomponent_name="quint-panel",
        frontend_url_path=PANEL_PATH,
        module_url=f"{STATIC_URL}/quint-panel.js?v={VERSION}.{stamp}",
        sidebar_title=title,
        sidebar_icon="mdi:home-automation",
        require_admin=False,
        config={"title": title, "neon": neon},
    )
    if OLD_PANEL_PATH != PANEL_PATH:
        # the old address, without a sidebar entry: it only sends the browser on to the new one
        await panel_custom.async_register_panel(
            hass,
            webcomponent_name="quint-go",
            frontend_url_path=OLD_PANEL_PATH,
            module_url=f"{STATIC_URL}/quint-go.js?v={VERSION}.{stamp}",
            require_admin=False,
            config={"to": "/" + PANEL_PATH},
        )
        data["old_panel"] = True
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    if hass.data.get("_quint_family") == DOMAIN:
        hass.data.pop("_quint_family", None)
    frontend.async_remove_panel(hass, PANEL_PATH)
    if hass.data.get(DOMAIN, {}).pop("old_panel", None):
        frontend.async_remove_panel(hass, OLD_PANEL_PATH)
    await async_unload_neon(hass, entry)
    if hass.data.get(DOMAIN, {}).get("platforms"):
        await hass.config_entries.async_unload_platforms(entry, hass.data[DOMAIN].pop("platforms"))
    panels = hass.data.get(DOMAIN, {}).get("panels")
    if panels:
        panels.stop()
    updater = hass.data.get(DOMAIN, {}).get("updater")
    if updater:
        updater.stop()
    push = hass.data.get(DOMAIN, {}).get("push")
    if push:
        push.stop()
    knx = hass.data.get(DOMAIN, {}).get("knx")
    if knx:
        knx.stop()
    autos = hass.data.get(DOMAIN, {}).get("autos")
    if autos:
        autos.stop()
    agent_off = hass.data.get(DOMAIN, {}).pop("agent_off", None)
    if agent_off:
        agent_off()
    guard = hass.data.get(DOMAIN, {}).pop("guard", None)
    if guard:
        frontend.remove_extra_js_url(hass, guard)
    return True
