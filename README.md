# Intellect Dashboard for Home Assistant

A dashboard for your home that lives in the Home Assistant sidebar: lights, shades, climate, KNX thermostats, scenes, schedules, cameras, intercom and a voice assistant in one panel.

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
2. Copy the folder `custom_components/quint` (or `custom_components/intellect` from the Intellect package) into the `custom_components` folder of your Home Assistant configuration, next to `configuration.yaml`. Create `custom_components` if it does not exist.
3. Restart Home Assistant and do step 6 above.

**Update:** HACS shows an update when a new version is published. Click **Update**, restart Home Assistant and reload the page in your browser.

**Only one of the two packages:** Quint (`quint`) and Intellect (`intellect`) cannot run together. Install one of them.



## Your own Android app

Building a WebView app around Intellect? See [ANDROID_APP.md](ANDROID_APP.md) for the settings that give sound, the microphone and the right layout.

## Voice assistant

A microphone button at the top opens the voice assistant. Say or type a command such as "turn off the kitchen lights", "close all shades", "set the living room thermostat to 22", "dim the bedroom lights to 30 percent" or "activate Movie Night". Intellect understands these commands itself (English, no cloud, no API key) for Home Assistant devices, KNX lights, shutters and thermostats. Commands it does not know are passed to the conversation agent of Home Assistant (an AI agent if you have set one up there), for admins only. Locks, doors, the garage and the alarm are never operated by voice. Switch it off or change the language in Settings, AI assistant. Speech recognition depends on the browser: Chrome and Edge have it, many app WebViews do not (typing and the keyboard microphone still work).

**Wake word:** in the voice window switch on "Wake word" (per device). While Intellect is open and visible, it then listens all the time and acts on sentences that start with the wake word, for example "Intellect, turn off the kitchen lights". Saying only "Intellect" and then the command also works, and the answer to "Which room?" needs no wake word. The word can be changed in Settings, AI assistant (default "quint" and "intellect"). It works only where the browser has speech recognition (Chrome, Edge), only while the page is open and in front, and the browser may show the microphone indicator all the time.

If the voice does not work on a device, open Settings, AI assistant, Voice check on that device: it shows whether the page is https, whether speech recognition, the microphone and speech output work, and what the wake word listener last heard. "Test speaker" and "Test microphone" try each one.

**Alexa-style assistant:** after the wake word a bubble at the bottom shows Listening, Thinking and the answer, with a short chime. For 7 seconds after an answer you can keep talking without the wake word. Besides controlling devices you can ask about the home ("Is the kitchen light on?", "Which lights are on?", "How many lights are on?", "What is the temperature in the bedroom?", "Is the front door locked?"), ask for the time, the date and the weather (from a Home Assistant weather entity), and set timers ("set a timer for 10 minutes"; timers run on the device that heard them while the panel is open). Locks, doors and windows can be asked about but never operated by voice. Settings, AI assistant lets you switch the bubble, chime, follow-up and short "OK" confirmations, and choose the voice and speed for each device.

The wake word listener checks itself: a session that never started or sat idle is replaced, and a fresh one starts after each command. Settings, AI assistant, Voice check shows how often that was needed and has a "Restart listener" button.

## Schedules (timed automations)

Settings → **Schedules** (admins, the Intellect manager, and every user when an admin switches *Allow all users* on). In the editor the **＋** button adds more schedules on the same page (each with its own time, days and devices); *Copy to a new schedule* starts from the same devices, for example on at 18:00 and off at 23:00. All of them are saved together. A schedule has a name, a time of day, the days of the week (none chosen = every day), an optional *only once*, and the devices with what to do: turn on or off, open or close, set a position, brightness or temperature, run a scene or script. Home Assistant lights, shades, climate, switches, fans, scenes and scripts can be chosen, and also the KNX devices and KNX thermostats made in Intellect.

The schedules run on the Home Assistant server (checked every 20 seconds), so they work with no panel open. The time is the clock of your home. A run is skipped when Home Assistant is off at that minute. *Run now* tries a schedule at once and shows how many devices worked. Locks, alarm panels and garage, door, gate and window covers are never operated by a schedule. A user with limits only sees the devices that user may use in the picker; the server also refuses devices switched off for that user.

## Own scenes follow your login

The own scenes of a user are kept on the server for that login, so a scene made on one phone shows on the tablet and the PC of the same user. Scenes that were only on one device are moved to the server the first time that device opens the panel.

## Icons, KNX on / off, thermostats as normal climate devices

- Every device type (Irrigation, Pump, Pool, Boiler, Washer, ...) now has its own drawn icon on its card, its tab and its Home tile. Before, the types without a Home Assistant icon showed nothing or a generic dot.
- A KNX thermostat with the built-in on / off still has the "On / off on KNX" row: an optional write address and status address. Intellect writes each change to the write address and follows both addresses, so an on / off written in ETS or from a wall unit switches the thermostat here.
- KNX thermostats are ordinary climate devices now: they are in the Climate section of their room (no separate "Thermostats" block) and in the room sections of the Climate page (no separate "KNX thermostats" section). Thermostats without a room are listed under "Other".

## "Good to know" notes

The "Good to know" notes in Settings, Access and Users are shown to the main (Home Assistant) admin only. The Intellect admin and normal users do not see them.

## Names and order

Settings → Advanced → Names: *Tidy device names* shows "Roller 3 (148)" as "Roller 3" and drops the room name in front of a device name (two devices that would look the same keep their numbers). *Sort by name* lists rooms and devices A to Z with numbers in order. Both can be switched off. The room list shows "N on" for lights, "Active" when something else runs in the room (shades are not counted; media playing, heating or cooling, switches and fans on are), and "Off" otherwise.

## Auto fan (built in) for the KNX thermostat

In the thermostat editor switch on *Use the built-in auto fan*. The card then has an **Auto** button next to Off / 1 / 2 / 3. In Auto the speed follows how far the room is from the setpoint (heating: below it; cooling: above it): 3 speeds start at 0.5, 1.5 and 3 degrees, 2 speeds at 0.5 and 2, 1 speed at 0.5; the fan stops when the room is past the setpoint, and a speed only changes when the room moved a little past its limit. With valve control the fan runs only while a valve is open. Power off switches the fan off; power on lets Auto pick the speed. Choosing a speed or Off by hand in Intellect switches Auto off (a speed pressed on a wall switch is not noticed by Intellect). It needs the fan speed addresses (1, 2, 3), or a 1 byte fan address together with the fan on / off address.

## Rooms

The floor buttons on the room page are now rounded buttons that wrap onto more lines instead of squeezing the names, and the room header has **All on** next to **All off** for the lights of the room.

## Device type

Settings → Devices → *Your devices*: every device has a **Type** list next to its switch, in groups: Lighting (light, ceiling light, lamp, spotlight, LED strip, garden light), Appliances (socket, fan, ventilation, extractor, heater, towel heater, boiler, pump, pool, irrigation, washing machine, dryer, dishwasher, oven, coffee machine, kettle, fridge, dehumidifier, humidifier, air purifier, EV charger, TV power, computer, other appliance), Shades (blind, curtain, roller shutter, awning, skylight), Security (garage door, gate, door, security sensor), Climate (thermostat, air conditioner, underfloor heating, radiator, fan coil), Media (TV, speaker, AV receiver) and Other device. Lights, switches, plugs and fans offer Lighting and Appliances (30 types), shades offer Shades and Security, thermostats offer Climate, media players offer Media; a type that needs controls the device does not have (a curtain position on a switch) is not offered. Lighting types show the device with the lights; the other types give it a group of its own named after the type, also on its card. *Automatic* goes back to the type Intellect finds itself. A switch that is shown as a light is still switched with its own Home Assistant service.

A device with an **appliance type** (pump, irrigation, washing machine, fan...) gets a card in its room and a tab in the bottom bar named after its type (for example *Irrigation*), made by Intellect as a custom card; *Other device* goes to *More*. The device needs a room (an area in Home Assistant, or a room chosen in Intellect). Choosing a type also adds the device. *Type: automatic* removes the card and the tab again. Lighting, shade, security, climate and media types use the tabs that already exist.

## Back key and the keypad

When a text field is being edited and the on-screen keypad is up, the back key closes the keypad only; the window or page stays. A second back key closes the window as before.

## A light that is really something else, and the back key

- A light entity that you gave another type (for example Irrigation) now shows that type on its card, has a plain on/off switch that works, and is listed in the schedule picker and the scene list.
- Back with the keypad up: the back key now closes the keypad first, also in apps whose window does not shrink when the keypad opens (a focused text field counts as keypad up), and also when your own app calls `window.quintBack()`. If the keypad was already closed by the system while the field kept focus, one extra back press may be needed.

## All KNX thermostats together

Settings, KNX thermostat, "All thermostats together":

- **Same limits for all**: one lowest and highest setpoint for every KNX thermostat. It is written into each thermostat, so the + and − buttons, voice commands and schedules all stay inside it. The range fields in a thermostat's own window are locked while it is on.
- **One setpoint for all**: when you set the setpoint of one KNX thermostat, every other KNX thermostat that has that setpoint gets the same value. Schedules that set a temperature do the same.

This works for thermostats written through KNX group addresses and for Intellect's built-in setpoint. A thermostat whose setpoint is a Home Assistant entity is not linked.

## Simpler thermostat window

The KNX thermostat window no longer has "Setpoints of the modes" and "Information and switches" (comfort, standby, economy and frost setpoints, humidity, valve output, window contact, presence, heating and cooling active, outdoor and floor temperature, child lock, boost). Addresses already saved for them are removed when you open Intellect as admin or save a thermostat. The valves still follow the setpoint and room temperature, but no longer close for a window contact.

The "Setpoint shift" address and the Shift buttons are gone. A thermostat that only had a shift address now uses the built-in setpoint: the card shows a Target with + and −, Intellect keeps the value, and valve control compares it with the room temperature. A thermostat that has its own setpoint address keeps it.

## Valve control: stop at the setpoint

With "Control the valves by itself", the valve (and the fan, which follows the valve) now switch off as soon as the room reaches the setpoint, and start again when the room is 2° away (the "switching distance" you can change). Heating: starts at 2° below the setpoint, stops at the setpoint. Cooling: starts at 2° above it, stops at the setpoint. The heating / cooling address (or the two valves) decides which one is active. The new switch "Stop at the setpoint" can be turned off to get the old behaviour (stop only when the room is the switching distance past the setpoint). The power state of the thermostat itself is not changed.

With the built-in setpoint on, a new row "Send the setpoint to KNX" takes a group address that gets the setpoint every time it changes.

## Setpoint written on the KNX bus

A setpoint written on the bus (from ETS, a wall unit or another controller) now shows up in Intellect:

- **Built-in setpoint:** Intellect follows the write and the status address you enter in "Setpoint on KNX". A value written to either becomes the setpoint (inside the limits), the valves and the auto fan use it at once, and it is kept after a restart.
- **Setpoint with its own addresses:** when it has a write and a status address, a value written to the write address is shown at once, without waiting for the device to answer on the status address.

It works only for group telegrams that reach Home Assistant's KNX integration. A setting changed inside a device's application parameters in ETS (a download) is not visible on the bus.

## AI apps control the panel (Muse, Claude, ChatGPT)

Intellect adds its own tool set to Home Assistant's Model Context Protocol Server. An AI app such as Meta's Muse that connects to `https://<your Home Assistant address>/api/mcp/intellect` sees only the Intellect panel and controls only that:

- **What it reaches:** the Home Assistant devices added to the panel (without the hidden ones), the KNX thermostats and KNX devices of Intellect, and the shared scenes plus the own scenes of the user who signs in.
- **Two tools:** IntellectDevices lists every device with its room, state and actions. IntellectControl does one action: on, off, brightness, open, close, stop, position, temperature, heat, cool, auto, run or press.
- **Limits:** a user with limits in Settings, Users keeps them in the AI app. Locks, alarm panels, doors, gates, garages and windows are only read, never changed.

Set-up: add the Model Context Protocol Server integration once (Settings, Devices and services). In the AI app, add a custom connector with the address above and sign in with a Home Assistant user. Settings, AI assistant shows the address to copy. Assist's own address (`/api/mcp/assist`) still reaches every device exposed to Assist.

## Name

The integration now shows as **Intellect** in Home Assistant (Settings, Devices & services; the sidebar entry keeps the title you chose when you added it, the default for new installs is "Intellect"), and as **Intellect Dashboard** in HACS. The internal name (domain) stays `quint`, so nothing has to be re-added. Since 1.138.0 the dashboard opens at `/intellect`; the old address `/quint` is still there without a sidebar entry and sends the browser on to `/intellect` (with anything after it), so bookmarks, kiosk screens, apps and a default dashboard set to Intellect keep working. Source: https://github.com/Moiz6649/Intellect-dashboard

## Two packages, one source: Quint and Intellect

`tools/build_intellect.py <folder>` builds the **Intellect** package from this source: the same code with the folder and domain `intellect`, the panel at `/intellect` (as in Quint), the API at `/api/intellect/...` and the name "Intellect". It keeps the settings files (`.storage/quint.*`) and the browser storage keys, so an install of Quint can switch: remove the Quint integration, install Intellect, add **Intellect** in Settings, Devices & services. Quint and Intellect cannot run together (the second one refuses to start and writes why into the log). `window.quintBack()` keeps working, `window.intellectBack()` does the same.

The update entity of HACS is now also found when its name says Intellect.

## Back key in the Home Assistant app

The back key now goes back step by step inside Intellect (service page, room, room list, Home) and only the last step, at Home, asks "Press back again to exit"; a second press within two seconds closes the app. The cause was that the first history step was made when the page loaded, before anything was touched, and Android's browser engine skips such steps, so the back key left at once. The step is now made at the first touch. Until the first touch there is nothing to go back to inside Intellect, so back leaves as before.

All the wording on screen, in notifications and in the log now says Intellect instead of Quint. The phone notification channels are now named "Intellect alarm", "Intellect doorbell" and "Intellect alerts", so the phone creates them new: set their sound again if you changed it.
