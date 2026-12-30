"""muse.ai videos (muse.ai is now called Skiv) on their own Intellect page.

The API key is typed once by an admin in Settings and stays on the server: the
browser only ever gets the list of videos and plays them in the Skiv embed player.
"""
from __future__ import annotations

import asyncio
import re
import time
from urllib.parse import urljoin

import aiohttp

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store

from .const import DOMAIN

API = "https://skiv.com/api"
CACHE_S = 300
# only these can be played in the embed player by someone who is not signed in to Skiv
PLAYABLE = ("public", "unlisted", "hidden")
_ID = re.compile(r"^[A-Za-z0-9_-]{3,64}$")
_KEY = re.compile(r"^[A-Za-z0-9_.\-]{8,200}$")


class MuseError(Exception):
    """A message that can be shown to the admin."""


def _txt(v, n: int) -> str:
    return re.sub(r"[<>]", "", str(v or "")).strip()[:n]


def _num(v) -> float:
    try:
        return max(0.0, float(v))
    except (TypeError, ValueError):
        return 0.0


def clean_video(v) -> dict | None:
    """The parts of one API video that the page needs, or None when it cannot be shown."""
    if not isinstance(v, dict):
        return None
    vid = v.get("svid") or v.get("fid")
    if not isinstance(vid, str) or not _ID.match(vid):
        return None
    if (v.get("visibility") or "public") not in PLAYABLE or v.get("ingesting") is True:
        return None
    url = v.get("url")
    thumb = urljoin(url if url.endswith("/") else url + "/", "thumbnails/thumbnail.jpg") if isinstance(url, str) and url.startswith("https://") else ""
    return {
        "id": vid,
        "t": _txt(v.get("title") or v.get("filename") or "Video", 120),
        "d": round(_num(v.get("duration"))),
        "ts": int(_num(v.get("tcreated"))),
        "a": v.get("media") == "audio",
        "img": thumb,
    }


def clean_collections(cols, ids: set[str]) -> list[dict]:
    """Collections that hold at least one video of the list, with the ids of those videos."""
    out = []
    for c in cols if isinstance(cols, list) else []:
        if not isinstance(c, dict) or not isinstance(c.get("scid"), str) or not _ID.match(c["scid"]):
            continue
        vids = []
        for v in c.get("videos") or []:
            vid = isinstance(v, dict) and (v.get("svid") or v.get("fid"))
            if vid in ids and vid not in vids:
                vids.append(vid)
        if vids:
            out.append({"id": c["scid"], "n": _txt(c.get("name") or "Collection", 60), "v": vids})
    return out[:50]


class QuintMuse:
    """Keeps the key, asks the API and caches the list for a few minutes."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._store = Store(hass, 1, f"{DOMAIN}.muse")
        self._cache: dict | None = None
        self._ts = 0.0
        self._lock = asyncio.Lock()

    async def _key(self) -> str:
        return ((await self._store.async_load()) or {}).get("key", "")

    async def _get(self, path: str, key: str):
        session = async_get_clientsession(self._hass)
        try:
            async with session.get(API + path, headers={"Key": key, "Accept": "application/json"}, timeout=aiohttp.ClientTimeout(total=20)) as r:
                if r.status in (401, 403):
                    raise MuseError("muse.ai refused the API key")
                if r.status == 402:
                    raise MuseError("the muse.ai account has no credits left")
                if r.status != 200:
                    raise MuseError(f"muse.ai answered with error {r.status}")
                return await r.json(content_type=None)
        except (aiohttp.ClientError, asyncio.TimeoutError) as err:
            raise MuseError("muse.ai could not be reached") from err
        except ValueError as err:
            raise MuseError("muse.ai sent an answer that could not be read") from err

    async def _fetch(self, key: str) -> dict:
        vids, cols = await asyncio.gather(self._get("/files/videos", key), self._get("/files/collections", key), return_exceptions=True)
        if isinstance(vids, Exception):
            raise vids if isinstance(vids, MuseError) else MuseError("muse.ai could not be reached")
        raw = vids if isinstance(vids, list) else []
        videos = [x for x in (clean_video(v) for v in raw) if x]
        videos.sort(key=lambda x: -x["ts"])
        videos = videos[:500]
        return {
            "on": True,
            "videos": videos,
            "cols": clean_collections(cols if not isinstance(cols, Exception) else [], {v["id"] for v in videos}),
            "skipped": max(0, len(raw) - len(videos)),
            "err": "",
            "at": int(time.time()),
        }

    async def status(self, force: bool = False) -> dict:
        key = await self._key()
        if not key:
            return {"on": False}
        async with self._lock:
            if not force and self._cache and time.monotonic() - self._ts < CACHE_S:
                return self._cache
            try:
                self._cache = await self._fetch(key)
            except MuseError as err:
                old = self._cache or {"on": True, "videos": [], "cols": [], "skipped": 0}
                self._cache = {**old, "err": str(err)}
            self._ts = time.monotonic()
            return self._cache

    async def set_key(self, key) -> dict:
        key = key.strip() if isinstance(key, str) else ""
        if not _KEY.match(key):
            raise MuseError("that does not look like a muse.ai API key")
        data = await self._fetch(key)   # only a key that works is saved
        await self._store.async_save({"key": key})
        self._cache, self._ts = data, time.monotonic()
        return data

    async def clear(self) -> dict:
        await self._store.async_remove()
        self._cache = None
        return {"on": False}
