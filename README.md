

## Your own Android app

Building a WebView app around Quint? See [ANDROID_APP.md](ANDROID_APP.md) for the settings that give sound, the microphone and the right layout.

## Voice assistant

A microphone button at the top opens the voice assistant. Say or type a command such as "turn off the kitchen lights", "close all shades", "set the living room thermostat to 22", "dim the bedroom lights to 30 percent" or "activate Movie Night". Quint understands these commands itself (English, no cloud, no API key) for Home Assistant devices, KNX lights, shutters and thermostats. Commands it does not know are passed to the conversation agent of Home Assistant (an AI agent if you have set one up there), for admins only. Locks, doors, the garage and the alarm are never operated by voice. Switch it off or change the language in Settings, AI assistant. Speech recognition depends on the browser: Chrome and Edge have it, many app WebViews do not (typing and the keyboard microphone still work).

**Wake word:** in the voice window switch on "Wake word" (per device). While Quint is open and visible, it then listens all the time and acts on sentences that start with the wake word, for example "Quint, turn off the kitchen lights". Saying only "Quint" and then the command also works, and the answer to "Which room?" needs no wake word. The word can be changed in Settings, AI assistant (default "quint" and "intellect"). It works only where the browser has speech recognition (Chrome, Edge), only while the page is open and in front, and the browser may show the microphone indicator all the time.

If the voice does not work on a device, open Settings, AI assistant, Voice check on that device: it shows whether the page is https, whether speech recognition, the microphone and speech output work, and what the wake word listener last heard. "Test speaker" and "Test microphone" try each one.
