#!/usr/bin/env python3
"""Builds the Intellect package (domain "intellect") from this Quint source.

    python3 tools/build_intellect.py <output folder>

The output is a complete repository: custom_components/intellect, hacs.json, README.md, LICENSE, ANDROID_APP.md.
What changes: the folder, the domain, the panel path /intellect, the API paths /api/intellect/..., the static path and the name.
What does not change on purpose: the files in .storage (quint.*) and the browser storage keys, so a Quint install can switch to
Intellect and keeps all its settings; the custom element name quint-panel; window.quintBack() (window.intellectBack() is added).
"""
import json
import re
import shutil
import sys
from pathlib import Path

SRC = Path(__file__).resolve().parent.parent
OLD, NEW = "quint", "intellect"


def sub(path: Path, pairs, regex=False):
    s = path.read_text()
    for old, new in pairs:
        if regex:
            s, n = re.subn(old, new, s)
        else:
            n = s.count(old)
            s = s.replace(old, new)
        if n == 0:
            raise SystemExit(f"build_intellect: nothing to replace in {path}: {old!r}")
    path.write_text(s)


def main(out: Path) -> None:
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    for f in ("README.md", "hacs.json", "LICENSE", "ANDROID_APP.md"):
        if (SRC / f).exists():
            shutil.copy2(SRC / f, out / f)
    cc = out / "custom_components" / NEW
    shutil.copytree(SRC / "custom_components" / OLD, cc, ignore=shutil.ignore_patterns("__pycache__"))

    sub(cc / "const.py", [('DOMAIN = "quint"', 'DOMAIN = "intellect"'), ('PANEL_PATH = "quint"', 'PANEL_PATH = "intellect"'), ('STATIC_URL = "/quint_static"', 'STATIC_URL = "/intellect_static"')])
    sub(cc / "__init__.py", [("/api/quint/", "/api/intellect/"), ('"api:quint:', '"api:intellect:'), ("quint.thermostat_set", "intellect.thermostat_set"), ('(domain quint)', '(domain intellect)')])
    sub(cc / "push.py", [('PANEL_URL = "/quint"', 'PANEL_URL = "/intellect"')])
    sub(cc / "neon3d" / "const.py", [('URL_BASE = "/quint_static/neon3d"', 'URL_BASE = "/intellect_static/neon3d"'), ('PANEL_URL_PATH = "quint"', 'PANEL_URL_PATH = "intellect"')])
    man = json.loads((cc / "manifest.json").read_text())
    man["domain"] = NEW
    man["name"] = "Intellect"
    (cc / "manifest.json").write_text(json.dumps(man, indent=2) + "\n")
    hac = json.loads((out / "hacs.json").read_text())
    hac["name"] = "Intellect Dashboard"
    (out / "hacs.json").write_text(json.dumps(hac, indent=2) + "\n")
    sub(cc / "frontend" / "quint-panel.js", [(r'(callApi\(\s*"[A-Z]+",\s*)"quint/', r'\1"intellect/')], regex=True)
    sub(cc / "frontend" / "quint-panel.js", [("window.quintBack = this._qb;", "window.quintBack = this._qb; window.intellectBack = this._qb;")])
    sub(cc / "frontend" / "quint-guard.js", [('const PATH = "/quint";', 'const PATH = "/intellect";'), ('callApi("GET", "quint/config")', 'callApi("GET", "intellect/config")')])
    sub(out / "ANDROID_APP.md", [("/quint", "/intellect")]) if (out / "ANDROID_APP.md").exists() else None
    note = ("> **Intellect package.** This is the same dashboard as Quint with the name `intellect` (folder `custom_components/intellect`, panel `/intellect`). "
            "It keeps the settings files of Quint, so an install of Quint can switch: remove the Quint integration, install this one, add **Intellect** in Settings, Devices & services. "
            "Do not run both at the same time. `window.quintBack()` still works in apps of your own; `window.intellectBack()` does the same.\n\n")
    (out / "README.md").write_text(note + (out / "README.md").read_text())

    # nothing of the old names may be left where Home Assistant or the browser sees them
    bad = []
    for p in cc.rglob("*"):
        if p.is_file() and p.suffix in (".py", ".js", ".json", ".yaml"):
            t = p.read_text(errors="ignore")
            for pat in (r"/api/quint", r"api:quint", r'"quint/(config|knx|auto|prefs|push|users|thermo|version|update|background|roomimg)', r'PATH = "/quint"', r"/quint_static", r'DOMAIN = "quint"'):
                if re.search(pat, t):
                    bad.append((str(p.relative_to(out)), pat))
    if bad:
        raise SystemExit(f"build_intellect: old names left: {bad}")
    print("Intellect package built in", out)


if __name__ == "__main__":
    main(Path(sys.argv[1] if len(sys.argv) > 1 else "intellect-dashboard"))
