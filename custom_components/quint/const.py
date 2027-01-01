"""Constants for Intellect Dashboard (the domain stays "quint" so existing installs keep working)."""
DOMAIN = "quint"
STORE = "quint"   # the names of the files in .storage; the same in the Quint and the Intellect package, so the settings carry over
VERSION = "1.140.0"
PANEL_PATH = "intellect"   # the dashboard's address: /intellect
OLD_PANEL_PATH = "quint"   # the old address /quint stays as a hidden page that sends the browser on to /intellect (bookmarks, kiosk screens, apps, default dashboards)
STATIC_URL = "/quint_static"
