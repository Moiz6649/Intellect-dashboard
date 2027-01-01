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
