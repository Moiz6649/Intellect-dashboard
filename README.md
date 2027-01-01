# Intellect Dashboard

## Install on Home Assistant

You need Home Assistant 2025.1.0 or newer and [HACS](https://hacs.xyz) (the Home Assistant Community Store).

**With HACS (recommended)**

1. In Home Assistant open **HACS**.
2. Click the three dots at the top right and choose **Custom repositories**.
3. Paste `https://github.com/Moiz6649/Intellect-dashboard`, choose the type **Integration** and click **Add**.
4. Search for **Intellect Dashboard** in HACS and click **Download** (choose the newest version).
5. **Restart Home Assistant** (Settings, System, the power button at the top right, Restart).
6. Go to **Settings, Devices & services, Add integration**, search for **Intellect** and add it. Type the title you want in the sidebar (the default is "Intellect") and click **Submit**.
7. **Intellect** now appears in the sidebar and opens at `https://<your-home-assistant>/intellect`. Press Ctrl+F5 (or clear the browser cache) if the page looks old.

If you also want KNX thermostats and KNX devices, the Home Assistant **KNX** integration must already be set up.

**Without HACS (manual)**

1. Download the newest zip from the [Releases page](https://github.com/Moiz6649/Intellect-dashboard/releases) and unpack it.
2. Copy the folder inside `custom_components` (`quint` or `intellect`) into the `custom_components` folder of your Home Assistant configuration, next to `configuration.yaml`. Create `custom_components` if it does not exist.
3. Restart Home Assistant and do step 6 above.

**Update:** HACS shows an update when a new version is published. Click **Update**, restart Home Assistant and reload the page in your browser.

**Only one of the two packages:** Quint (`quint`) and Intellect (`intellect`) cannot run together. Install one of them.

## Set up a wall panel

Wall panels show up in **Settings, Wall panels** (Home Assistant admins only). Every panel also becomes a Home Assistant device with a connectivity sensor, battery and last seen.

**A panel with the Home Assistant Companion app**

1. In the Companion app sign in with a normal (non-admin) Home Assistant user. Settings, Companion app, Servers: **Persistent connection: Always**. Android Settings, Apps, Home Assistant: battery **Unrestricted**, and allow **Display over other apps**.
2. In the app open `https://<your-home-assistant>/intellect?panel=Kitchen` (the name of the screen).
3. In Intellect open **Settings, Wall panels**, choose the tablet under **Companion app**, and press **Apply wall settings**.

**A panel with the Quinteca app**

1. Install the Quinteca app and sign in with a normal (non-admin) Home Assistant user.
2. The app opens `/intellect?panel=Kitchen&app=quinteca`, so the panel name is set. It appears in Settings, Wall panels within a minute.
3. Press **Apply wall settings** there once.

For the alert emails of Quinteca fill in the **Site code** and **Portal key** under Settings, Wall panels, Quinteca alerts.

