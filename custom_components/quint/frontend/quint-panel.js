/* Intellect Dashboard – Savant-style full-page dashboard for Home Assistant (HACS plugin) */
const ic = (p) => `<svg class="si" viewBox="0 0 24 24">${p}</svg>`;
const DEVS = { n: "Devices", c: "#9aa7c7", i: ic('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 14v7M14 17.5h7"/>') };
const SV = {
  security:{ n: "Security", c: "#34c98b", i: ic('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>') },
  cameras: { n: "Cameras",  c: "#4aa3ff", i: ic('<path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>') },
  clock:   { n: "Clock", c: "#e8c98f", i: ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>') },
  camwall: { n: "Cam wall", c: "#38bdf8", i: ic('<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>') },
  intercom: { n: "Intercom", c: "#4ade80", i: ic('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>') },
  lights:  { n: "Lighting", c: "#f5a623", i: ic('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>') },
  climate: { n: "Climate",  c: "#ff7a59", i: ic('<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/>') },
  media:   { n: "Media",    c: "#b388ff", i: ic('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>') },
  shades:  { n: "Shades",   c: "#2dd4bf", i: ic('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 8h18M3 13h18M12 13v6"/>') },
  automations: { n: "Automations", c: "#fbbf24", i: ic('<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>') },
  more:    { n: "More",     c: "#ff6fae", i: ic('<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>') },
};
SV.house = { n: "3D house", c: "#22d3ee", i: ic('<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 12l9-5M12 12v10M12 12L3 7"/>') };

const H3D_DEF = {
  show: false, home: "full", page: true, switch: false, tap: "quint", height: 360,
  theme: "auto", bg: "auto", bright: "soft", real: true, pool: true, solid: true, land: true, garden: true, motion: true, quality: "auto", walls: "auto", roof: true, roof_fade: true, explode: true, floor_stack: "dim", floor_thumbs: true, room_names: true,
  markers: "important", marker_size: "normal", marker_names: false, heatmap: "none", clock: "off", controls_side: "left",
  controls: true, central: true, walk: true, scenes: true, camera_wall: null, fullscreen_button: true, keep_view: false, angle_lock: false, controls_hidden: false, controls_hide_after: 0, stats: false,
  alerts: true, alert_jump: false, energy: true, flows: "auto", holograms: "auto", weather: true, household_card: true, motion_trail: false, pets: true, ghost: true,
  time_travel: null, time_travel_range: "24h", voice: true, director: null, screen: "",
  idle_return: 0, idle_orbit: false, night: "off", floor: "", room: "",
  look: "auto",
  layout: "immersive", bar: "open", bar_hide: 0, cam: "default", fx: "live", color: true,
};
const H3D_OPT = {
  home: ["off", "full", "block"], tap: ["quint", "panel", "both"], height: [280, 360, 440, 520, 640], theme: ["auto", "day"], quality: ["auto", "low", "high", "ultra"], walls: ["auto", "cut"],
  floor_stack: ["dim", "stacked", "single"], markers: ["none", "important", "all", "room"], marker_size: ["small", "normal", "large"], heatmap: ["none", "temperature", "humidity", "co2"],
  clock: ["off", "tl", "tr", "bl", "br"], controls_side: ["left", "right"], controls_hide_after: [0, 5, 15, 30], flows: ["auto", "on", "off"], holograms: ["auto", "on", "off"],
  time_travel_range: ["24h", "7d"], idle_return: [0, 30, 60, 120, 300], night: ["off", "sun"],
  look: ["auto", "cozy", "soft"], bg: ["auto", "studio", "light", "slate", "dark", "native"], bright: ["dim", "soft", "normal"],
  layout: ["immersive", "classic"], bar: ["open", "closed"], bar_hide: [0, 10, 30, 60], cam: ["default", "top", "corner", "dollhouse", "front", "side"], fx: ["live", "off"],
};
const SV_DEF = Object.fromEntries(Object.entries(SV).map(([k, v]) => [k, v.n]));
const HOME_I = ic('<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>');
const GEAR_I = ic('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>');
const SHIELD_I = ic('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>');
const SUN_I = ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>');
const MOON_I = ic('<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>');
const CLOUD_I = ic('<path d="M18 18H7a4 4 0 1 1 .9-7.9A6 6 0 0 1 19 11a3.5 3.5 0 0 1-1 7z"/>');
const MUSIC_I = ic('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>');
const PREV_I = ic('<path d="M19 20L9 12l10-8z"/><path d="M5 19V5"/>');
const NEXT_I = ic('<path d="M5 4l10 8-10 8z"/><path d="M19 5v14"/>');
const PLAY_I = ic('<path d="M7 4l13 8-13 8z" fill="currentColor"/>');
const PWR_I = ic('<path d="M12 3v9"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/>');
const DB_PERSON = ic('<circle cx="12" cy="7" r="3.5"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/>');
const DB_WARN = ic('<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>');
const PAUSE_I = ic('<path d="M8 5v14M16 5v14" stroke-width="3"/>');
const PHONE_I = SV.intercom.i;
const VIDEO_I = SV.cameras.i;
const LOCK_I = ic('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>');
const MIC_I = ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>');
const KEY_I = ic('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-1.5"/>');
const CHEV_I = ic('<path d="M15 5l-7 7 7 7"/>');
const RAIN_I = ic('<path d="M18 14H7a4 4 0 1 1 .9-7.9A6 6 0 0 1 19 7a3.5 3.5 0 0 1-1 7z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>');
const PART_I = ic('<circle cx="8" cy="8" r="3"/><path d="M8 2v1M2 8h1M3.8 3.8l.7.7M12.2 3.8l-.7.7"/><path d="M19 20H10a3.5 3.5 0 1 1 .8-6.9A5 5 0 0 1 20 15a2.5 2.5 0 0 1-1 5z"/>');
const DROP_I = ic('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>');
const GRID_I = ic('<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>');
const MORE_I = ic('<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>');
const PALETTE_I = ic('<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 1 0 0 20 2 2 0 0 0 2-2 2 2 0 0 1 2-2h2a4 4 0 0 0 4-4A10 10 0 0 0 12 2z"/>');
const TILES_I = ic('<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="5" rx="1"/><rect x="13" y="10" width="8" height="11" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/>');
const SCENE_I = ic('<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"/>');
const VMUTE_I = ic('<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M16 9l5 6M21 9l-5 6"/>');
const VOL_I = ic('<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>');
const WX = { "clear-night": "Clear night", cloudy: "Cloudy", exceptional: "Exceptional", fog: "Foggy", hail: "Hail", lightning: "Thunderstorm", "lightning-rainy": "Thunderstorm", partlycloudy: "Partly cloudy", pouring: "Heavy rain", rainy: "Rain", snowy: "Snow", "snowy-rainy": "Sleet", sunny: "Sunny", windy: "Windy", "windy-variant": "Windy" };
(() => {
  try {
    if (document.getElementById("quint-fonts")) return;
    const l = document.createElement("link"); l.id = "quint-fonts"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(l);
  } catch (e) {}
})();
const ICONS = {
  bulb: SV.lights.i, plug: ic('<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>'),
  fan: ic('<circle cx="12" cy="12" r="2"/><path d="M12 10C12 4 17 3 17 6s-3 4-5 4zM14 12c6 0 7 5 4 5s-4-3-4-5zM12 14c0 6-5 7-5 4s3-4 5-4zM10 12C4 12 3 7 6 7s4 3 4 5z"/>'),
  tv: ic('<rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 21h8"/>'),
  speaker: ic('<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="15" r="3"/><circle cx="12" cy="7" r="1"/>'),
  door: ic('<path d="M5 21V3h10l4 2v16M5 21h14"/><circle cx="13" cy="12" r=".8"/>'),
  water: ic('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>'),
  flame: ic('<path d="M12 22c4 0 7-3 7-7 0-3-2-5-3-7-1 2-2 3-3 3 0-4-2-7-4-9 0 5-4 7-4 12 0 4 3 8 7 8z"/>'),
  snow: ic('<path d="M12 2v20M4 7l16 10M20 7L4 17"/>'),
  bell: ic('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M10 21h4"/>'),
  power: ic('<path d="M12 3v9M6.4 6.6a8 8 0 1 0 11.2 0"/>'),
  lock: ic('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  camera: ic('<path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>'),
  home: ic('<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>'),
};
const LOGO_I = ic('<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 8v8M8 10l4 2 4-2"/>');
/* schedules: names of the actions, and the value (unit, lowest, highest, start) of the ones that need one */
const AU_N = { on: "Turn on", off: "Turn off", open: "Open", close: "Close", pos: "Set position to", bright: "Turn on at brightness", dim: "Dim to", temp: "Set temperature to", sp: "Set temperature to", heat: "Heat mode", cool: "Cool mode", auto: "Auto mode", run: "Run", press: "Press" };
const AU_V = { pos: ["%", 0, 100, 50], bright: ["%", 1, 100, 100], dim: ["%", 0, 100, 50], temp: ["°", 5, 35, 21], sp: ["°", 5, 35, 21] };
/* the device types a person can choose for a device (Settings, Devices): key: [name, category it belongs to, group in the list] */
const KINDS = {
  light: ["Light", "lights", "Lighting"], ceiling: ["Ceiling light", "lights", "Lighting"], lamp: ["Lamp", "lights", "Lighting"], spot: ["Spotlight", "lights", "Lighting"], strip: ["LED strip", "lights", "Lighting"], garden: ["Garden light", "lights", "Lighting"],
  blind: ["Blind", "shades", "Shades"], curtain: ["Curtain", "shades", "Shades"], shutter: ["Roller shutter", "shades", "Shades"], awning: ["Awning", "shades", "Shades"], skylight: ["Skylight shade", "shades", "Shades"],
  garage: ["Garage door", "security", "Security"], gate: ["Gate", "security", "Security"], door: ["Door", "security", "Security"], secsensor: ["Security sensor", "security", "Security"],
  thermostat: ["Thermostat", "climate", "Climate"], ac: ["Air conditioner", "climate", "Climate"], floorheat: ["Underfloor heating", "climate", "Climate"], radiator: ["Radiator", "climate", "Climate"], fcu: ["Fan coil", "climate", "Climate"],
  tv: ["TV", "media", "Media"], speaker: ["Speaker", "media", "Media"], receiver: ["AV receiver", "media", "Media"],
  plug: ["Socket or plug", "other", "Appliances"], fan: ["Fan", "other", "Appliances"], vent: ["Ventilation", "other", "Appliances"], extractor: ["Extractor hood", "other", "Appliances"], heater: ["Heater", "other", "Appliances"], towel: ["Towel heater", "other", "Appliances"], boiler: ["Boiler or water heater", "other", "Appliances"],
  pump: ["Pump", "other", "Appliances"], pool: ["Pool equipment", "other", "Appliances"], irrig: ["Irrigation", "other", "Appliances"], washer: ["Washing machine", "other", "Appliances"], dryer: ["Dryer", "other", "Appliances"], dishwasher: ["Dishwasher", "other", "Appliances"], oven: ["Oven or stove", "other", "Appliances"],
  coffee: ["Coffee machine", "other", "Appliances"], kettle: ["Kettle", "other", "Appliances"], fridge: ["Fridge or freezer", "other", "Appliances"], dehumid: ["Dehumidifier", "other", "Appliances"], humid: ["Humidifier", "other", "Appliances"], purifier: ["Air purifier", "other", "Appliances"],
  charger: ["EV charger", "other", "Appliances"], tvplug: ["TV or audio power", "other", "Appliances"], computer: ["Computer or server", "other", "Appliances"], appliance: ["Other appliance", "other", "Appliances"], misc: ["Other device", "other", "Other"],
};
/* the icon of the tab that an appliance type gets */
const KT_GONE = ["shift", "sp_comfort", "sp_standby", "sp_eco", "sp_frost", "hum", "valve", "window", "presence", "heat_st", "cool_st", "outdoor", "floor", "lock", "boost"];
const KIND_IC = { plug: "power-socket-eu", fan: "fan", vent: "hvac", extractor: "range-hood", heater: "radiator", towel: "radiator", boiler: "water-boiler", pump: "pump", pool: "pool", irrig: "sprinkler", washer: "washing-machine", dryer: "tumble-dryer", dishwasher: "dishwasher", oven: "stove", coffee: "coffee-maker", kettle: "kettle", fridge: "fridge", dehumid: "air-humidifier-off", humid: "air-humidifier", purifier: "air-purifier", charger: "ev-station", tvplug: "television", computer: "server", appliance: "toy-brick-outline" };
/* drawn icons of the appliance types (a card and a tab show them without needing Home Assistant's icon set) */
const KIND_SVG = {
  pump: '<circle cx="10" cy="14" r="5"/><path d="M10 9V5h5M15 14h6M7.5 14h5M10 11.5v5"/>',
  irrig: '<path d="M12 21v-6M9 21h6"/><rect x="9.5" y="12" width="5" height="3" rx="1"/><path d="M12 12V8M9 12 6 9M15 12l3-3M7 6.5 4.5 5.5M17 6.5l2.5-1M12 5V3"/>',
  pool: '<path d="M8 13V5a2 2 0 0 1 4 0M15 13V5a2 2 0 0 1 4 0M8 9h7"/><path d="M3 17c2 0 2-1.5 4.5-1.5S10 17 12 17s2-1.5 4.5-1.5S19 17 21 17M3 21c2 0 2-1.5 4.5-1.5S10 21 12 21s2-1.5 4.5-1.5S19 21 21 21"/>',
  boiler: '<rect x="6" y="3" width="12" height="18" rx="3"/><path d="M12 9c2.5 2.5 3 4.5 0 7-3-2.5-2.5-4.5 0-7z"/>',
  heater: '<rect x="3" y="6" width="18" height="12" rx="1.5"/><path d="M8 6v12M12 6v12M16 6v12"/>',
  washer: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M7 6.5h2M15 6.5h2"/>',
  dryer: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M9.5 13c1-1 2-1 2.5 0s1.500 1 2.500 0M7 6.5h2"/>',
  dishwasher: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16M7 5.500h1M10 5.500h1"/><circle cx="12" cy="14.500" r="3"/>',
  oven: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16"/><circle cx="8" cy="5.500" r=".6"/><circle cx="12" cy="5.500" r=".6"/><rect x="7" y="11" width="10" height="7" rx="1"/>',
  coffee: '<path d="M5 8h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 9h2a2 2 0 0 1 0 4h-2M8 3c0 1.500 1.500 1.500 1.500 3M12 3c0 1.500 1.500 1.500 1.500 3"/>',
  kettle: '<path d="M6 20h11l1-10H5zM9 10V7a3 3 0 0 1 6 0v3M18 12h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2"/>',
  fridge: '<rect x="6" y="2.500" width="12" height="19" rx="2"/><path d="M6 10h12M9 6v1.500M9 13v2.500"/>',
  humid: '<path d="M12 3c3.500 4 5 6.500 5 9a5 5 0 0 1-10 0c0-2.500 1.500-5 5-9z"/><path d="M9.500 14.500a2.500 2.500 0 0 0 2.500 2"/>',
  dehumid: '<path d="M12 3c3.500 4 5 6.500 5 9a5 5 0 0 1-10 0c0-2.500 1.500-5 5-9z"/><path d="M4 4l16 16"/>',
  purifier: '<rect x="5" y="3" width="14" height="18" rx="2.500"/><path d="M8.500 8h7M8.500 12h7M8.500 16h7"/>',
  charger: '<path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5"/>',
  computer: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  vent: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M6 9h12M6 12h12M6 15h12"/>',
  extractor: '<path d="M4 8h16l-2 6H6zM12 14v3M8 20h8"/>',
  towel: '<path d="M7 4v16M11 4v16M15 4v16M19 4v16M5 7h16M5 17h16"/>',
  appliance: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="12" cy="12" r="3.500"/><path d="M12 4v2"/>',
};
/* the drawn icon of a type: the key of ICONS ("k_pump"); a tab keeps it as "svg:k_pump" */
Object.keys(KIND_IC).forEach((k) => { ICONS["k_" + k] = k === "plug" ? ICONS.plug : k === "fan" ? ICONS.fan : k === "tvplug" ? ICONS.tv : ic(KIND_SVG[k] || KIND_SVG.appliance); });
const SET_I = {
  sched: ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  ntf: ic('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'),
  h3d: SV.house.i,
  adv: ic('<path d="M12 3l2.1 5.2L19.5 9l-4 3.7 1.1 5.5L12 15.6 7.4 18.2l1.1-5.5-4-3.7 5.4-.8z"/>'),
  health: ic('<path d="M3 12h4l2-6 4 12 2-6h6"/>'),
  general: ic('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),
  pages: ic('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 17h7M17.5 14v7"/>'),
  rooms: ICONS.door, devices: ICONS.plug, home: ICONS.home,
  cards: ic('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/>'),
};
SET_I.security = SV.security.i;
SET_I.thermo = ic('<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>'); SET_I.knxt = SET_I.thermo; SET_I.knxd = SET_I.thermo; SET_I.wall = ICONS.camera; SET_I.updates = ic('<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>'); SET_I.access = ICONS.door; SET_I.rdev = ICONS.plug; SET_I.srooms = ICONS.door; SET_I.users = ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M17 5.5a3.2 3.2 0 0 1 0 6M18.5 14.8c1.9.7 3.1 2.4 3.5 5.2"/>');  SET_I.autos = SV.automations.i; SET_I.bg = PALETTE_I; SET_I.rphoto = ICONS.camera; SET_I.tiles = TILES_I; SET_I.intercom = SV.intercom.i; SET_I.scenes = SCENE_I;
const SHADE_DC = ["shutter", "blind", "curtain", "shade", "awning", "window"];
const SEC_BS = ["door", "window", "opening", "garage_door", "lock", "occupancy", "motion", "tamper"];
const OFF = ["off", "unavailable", "unknown", "standby", "closed", "locked", "idle"];
const KEY = "quint_cfg";
const KD_MAX = 1000;   /* KNX devices that can be saved (the server keeps the same number) */
const VER = "1.142.0";
const HOLD_MS = 1000;
// z = how much a tile and its contents are scaled, m = how wide its column is (small sizes keep a little more room so the text still fits)
const BELL_I = ic('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>');
const NT = {
  alarm: { n: "Alarm triggered", d: "when the alarm goes off", on: true },
  safety: { n: "Smoke, gas or water leak", d: "smoke, carbon monoxide, gas and leak sensors", on: true },
  open: { n: "Left open", d: "a door, gate or window that stays open for too long", on: true },
  unlock: { n: "Door unlocked", d: "when a lock is unlocked", on: false },
  motion: { n: "Motion", d: "when a motion sensor detects movement", on: false },
  offline: { n: "Device offline", d: "a device stops answering for 2 minutes", on: false },
  battery: { n: "Low battery", d: "a battery falls below 15%", on: true },
  ha: { n: "Home Assistant messages", d: "messages from automations and Home Assistant", on: true },
  doorbell: { n: "Doorbell", d: "when someone rings an intercom. Needs the doorbell sensor of the intercom (Settings → Intercom)", on: true },
};
const NT_SAFE = { smoke: "Smoke detected", gas: "Gas detected", carbon_monoxide: "Carbon monoxide detected", moisture: "Water leak", heat: "Heat alert", safety: "Safety alert", tamper: "" };
const TZ_AUTO = { phone: 0.92, tablet: 0.96, desktop: 1 };   // the size nobody picked: a little smaller on small screens
const TSIZES = { xl: { n: "Extra large", z: 1.3, m: 1.3 }, l: { n: "Large", z: 1, m: 1 }, m: { n: "Medium", z: 0.9, m: 0.95 }, s: { n: "Small", z: 0.8, m: 0.88 }, xs: { n: "Extra small", z: 0.62, m: 0.78 } };
const isCs = (s) => typeof s === "string" && (s === "more" || s.startsWith("cs:"));
const BG = {
  midnight: "radial-gradient(900px 560px at 88% -6%,rgba(176,122,74,.55),transparent),radial-gradient(760px 620px at -6% 92%,rgba(46,104,150,.50),transparent),linear-gradient(160deg,#17233a,#0c1220 55%,#0a0e18)",
  graphite: "linear-gradient(160deg,#15171c,#2b2f38)",
  aurora: "radial-gradient(900px 600px at 20% 0%,rgba(52,201,139,.30),transparent),radial-gradient(800px 600px at 90% 100%,rgba(179,136,255,.26),transparent),linear-gradient(160deg,#07121a,#10202c)",
  sunset: "radial-gradient(900px 600px at 80% 0%,rgba(255,122,89,.36),transparent),radial-gradient(800px 600px at 0% 100%,rgba(179,136,255,.26),transparent),linear-gradient(160deg,#1a0f1f,#2a1a2e)",
  ocean: "radial-gradient(900px 600px at 10% 0%,rgba(74,163,255,.38),transparent),linear-gradient(160deg,#04111f,#0a2540)",
  forest: "radial-gradient(900px 600px at 90% 0%,rgba(52,201,139,.30),transparent),linear-gradient(160deg,#07140f,#10261c)",
};
const SWATCH = {
  midnight: "linear-gradient(135deg,#2e6896,#0c1220 55%,#b07a4a)",
  graphite: "linear-gradient(135deg,#454b58,#15171c)",
  aurora: "linear-gradient(135deg,#34c98b,#07121a 58%,#b388ff)",
  sunset: "linear-gradient(135deg,#ff7a59,#2a1a2e 58%,#b388ff)",
  ocean: "linear-gradient(135deg,#4aa3ff,#04111f)",
  forest: "linear-gradient(135deg,#34c98b,#07140f)",
};
const FRESH = () => ({ rooms: [], floors: [], map: {}, hide: [], name: "", custom: {}, order: {} });

/* default room pictures: drawn pictures in one style, picked from the words of the room name; nobody has to add a photo */
const ART_KINDS = [
  ["living", /living|lounge|wohn|salon|sitting|family|saloon|majlis|reception|sala\b|sofa/i],
  ["bath", /bath|\bwc\b|toilet|shower|\bbad\b|\bbad(?=\w)|wash|lavat|powder|sauna|\bspa\b/i],
  ["bedroom", /bed|schlaf|master|guest|gäste|gaeste|suite|sleep|dorm|chambre/i],
  ["kids", /kid|child|nursery|baby|play|kinder|boy|girl/i],
  ["kitchen", /kitchen|küche|kueche|pantry|cuisine|cook|scullery/i],
  ["dining", /dining|esszimmer|\beat\b|breakfast/i],
  ["garage", /garage|carport|\bcar\b|parking|workshop|werkstatt/i],
  ["office", /office|study|büro|buero|\bwork|library|desk|arbeits|\bden\b/i],
  ["media", /music|cinema|media|theat|\btv\b|movie|audio|studio|game|gaming/i],
  ["garden", /garden|garten|terrace|terrasse|patio|balcon|balkon|outdoor|pool|yard|porch|veranda|roof|deck|lawn/i],
  ["hall", /hall|entry|entrance|foyer|corridor|flur|stair|lobby|landing|vestibule|diele|gang/i],
  ["gym", /gym|fitness|sport|training|yoga/i],
  ["utility", /storage|store|safe|tech|utility|boiler|plant|server|laundry|wasch|keller|basement|cellar|closet|dress|wardrobe|heating|\bhwr\b|mechanical|\brack\b|\bups\b/i],
];
/* free photos of Pexels (free licence, no sign-in) that fill in when a room has no photo of its own; they are loaded online and a drawn picture shows until one has loaded or when it cannot */
const ART_PHOTOS = { living: 36353267, bedroom: 14101565, kitchen: 19857237, dining: 6238682, bath: 8089093, garage: 17181949, office: 20588687, media: 8583821, garden: 41010562, hall: 7167984, home: 13752348 };
const artPhoto = (k) => (ART_PHOTOS[k] ? `https://images.pexels.com/photos/${ART_PHOTOS[k]}/pexels-photo-${ART_PHOTOS[k]}.jpeg?auto=compress&cs=tinysrgb&w=700` : "");
const artKind = (name) => ((ART_KINDS.find((x) => x[1].test(String(name || ""))) || [])[0]) || "generic";
const ART_MEMO = {};
function roomArt(name, kind) {
  const k = kind || artKind(name);
  if (ART_MEMO[k]) return ART_MEMO[k];
  const P = {
    living: ["#2b3a72", "#171f45", "#2a2547", "#f5b86a"], bedroom: ["#3a3070", "#1c1840", "#2b2250", "#f0a6c8"],
    kids: ["#2f5a86", "#1a2f5a", "#3a3a66", "#ffd166"], kitchen: ["#24506a", "#142a44", "#27354f", "#ffc97a"],
    dining: ["#4a3066", "#241a40", "#2e2147", "#ffcf7a"], bath: ["#1f5f78", "#123a52", "#1f4a63", "#8fe3ff"],
    garage: ["#394662", "#1b2236", "#252c40", "#ffb35c"], office: ["#25406d", "#142645", "#232d4a", "#9ad0ff"],
    media: ["#3b2466", "#1a1038", "#251a47", "#ff7ad9"], garden: ["#12385a", "#0c2038", "#14412f", "#ffd98a"],
    hall: ["#34416f", "#1a2145", "#2a2f52", "#ffd08a"], gym: ["#2a4a66", "#152842", "#222c46", "#ff8a5c"],
    utility: ["#2b3b5e", "#151f38", "#202a43", "#7be0a8"], generic: ["#2c3d70", "#171f43", "#2a2a4c", "#ffd08a"], home: ["#1a2d5e", "#0d1330", "#14301f", "#ffd08a"],
  }[k] || [];
  const [w1, w2, fl, ac] = P;
  const glow = (x, y, r, o) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#g)" opacity="${o || 0.9}"/>`;
  const win = (x, y, w, h) => `<rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" rx="10" fill="#0a1020" opacity=".55"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="url(#sky)"/><circle cx="${x + w * 0.72}" cy="${y + h * 0.28}" r="${Math.min(w, h) * 0.11}" fill="#fff3cf"/><circle cx="${x + w * 0.72 + 4}" cy="${y + h * 0.28 - 3}" r="${Math.min(w, h) * 0.1}" fill="#3a3568" opacity=".5"/>${[[0.2, 0.2], [0.35, 0.45], [0.12, 0.6], [0.5, 0.15]].map((s) => `<circle cx="${x + w * s[0]}" cy="${y + h * s[1]}" r="1.6" fill="#fff" opacity=".8"/>`).join("")}<path d="M${x} ${y + h} L${x} ${y + h * 0.78} L${x + w * 0.18} ${y + h * 0.7} L${x + w * 0.3} ${y + h * 0.8} L${x + w * 0.5} ${y + h * 0.66} L${x + w * 0.7} ${y + h * 0.82} L${x + w} ${y + h * 0.72} L${x + w} ${y + h} Z" fill="#0e1634" opacity=".75"/><rect x="${x + w / 2 - 2}" y="${y}" width="4" height="${h}" fill="#0a1020" opacity=".7"/><rect x="${x}" y="${y + h / 2 - 2}" width="${w}" height="4" fill="#0a1020" opacity=".7"/><path d="M${x + 6} ${y + h} L${x + w - 6} ${y + h} L${x + w + 70} 520 L${x - 70} 520 Z" fill="${ac}" opacity=".06"/>`;
  const lamp = (x, y, s) => `${glow(x, y - 30 * s, 70 * s, 0.55)}<rect x="${x - 2}" y="${y}" width="4" height="${60 * s}" fill="#0b1226" opacity=".8"/><path d="M${x - 22 * s} ${y} L${x + 22 * s} ${y} L${x + 14 * s} ${y - 36 * s} L${x - 14 * s} ${y - 36 * s} Z" fill="${ac}"/>`;
  const plant = (x, y) => `<path d="M${x - 16} ${y} L${x + 16} ${y} L${x + 11} ${y + 34} L${x - 11} ${y + 34} Z" fill="#c9825a"/><path d="M${x} ${y} C${x - 34} ${y - 14} ${x - 30} ${y - 54} ${x - 6} ${y - 60} C${x - 8} ${y - 36} ${x - 4} ${y - 18} ${x} ${y} Z M${x} ${y} C${x + 36} ${y - 10} ${x + 34} ${y - 50} ${x + 8} ${y - 66} C${x + 10} ${y - 38} ${x + 4} ${y - 18} ${x} ${y} Z" fill="#3f9b6a"/>`;
  const frame = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#0a1020" opacity=".6"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="2" fill="${ac}" opacity=".35"/><path d="M${x + 5} ${y + h - 5} L${x + w * 0.4} ${y + h * 0.45} L${x + w * 0.62} ${y + h * 0.7} L${x + w * 0.78} ${y + h * 0.55} L${x + w - 5} ${y + h - 5} Z" fill="#0e1634" opacity=".55"/>`;
  const shadow = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.09}" fill="#000" opacity=".35"/>`;
  const rug = (x, y, w, c) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.17}" fill="${c || ac}" opacity=".22"/>`;
  let B = "";
  if (k === "living") B = win(40, 70, 150, 170) + frame(250, 90, 100, 70) + rug(200, 440, 190) + shadow(200, 392, 150) +
    `<rect x="62" y="300" width="276" height="92" rx="24" fill="#3c4f93"/><rect x="74" y="262" width="252" height="70" rx="26" fill="#4a5fa8"/><rect x="62" y="296" width="44" height="96" rx="20" fill="#344685"/><rect x="294" y="296" width="44" height="96" rx="20" fill="#344685"/><rect x="112" y="300" width="84" height="56" rx="16" fill="#5870b9"/><rect x="204" y="300" width="84" height="56" rx="16" fill="#5870b9"/><circle cx="138" cy="296" r="0" /><rect x="86" y="270" width="40" height="40" rx="12" fill="${ac}" opacity=".85" transform="rotate(-8 106 290)"/>` +
    `<rect x="120" y="420" width="160" height="22" rx="8" fill="#1d2748"/><rect x="132" y="440" width="8" height="26" fill="#141c38"/><rect x="260" y="440" width="8" height="26" fill="#141c38"/>` + lamp(372, 220, 1.1) + plant(36, 330);
  else if (k === "bedroom") B = win(238, 66, 130, 150) + frame(60, 92, 110, 78) + rug(200, 450, 200) + shadow(200, 402, 170) +
    `<rect x="52" y="214" width="296" height="120" rx="16" fill="#2c2457"/><rect x="40" y="320" width="320" height="86" rx="22" fill="#4d3f8f"/><rect x="40" y="316" width="320" height="34" rx="16" fill="#6a5bb4"/><rect x="62" y="278" width="110" height="50" rx="20" fill="#f2e9ff" opacity=".92"/><rect x="190" y="278" width="110" height="50" rx="20" fill="#e6dcff" opacity=".92"/><path d="M40 360 H360 V392 Q360 406 346 406 H54 Q40 406 40 392 Z" fill="${ac}" opacity=".5"/><rect x="40" y="392" width="320" height="16" rx="8" fill="#241c4c"/>` + lamp(18, 262, 0.9) + lamp(384, 262, 0.9);
  else if (k === "kids") B = win(236, 76, 130, 140) + `<path d="M60 60 Q80 100 60 140" stroke="${ac}" stroke-width="3" fill="none" opacity=".6"/>${[[60, 70], [76, 110], [60, 140]].map((p) => `<path d="M${p[0]} ${p[1] - 12} l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1 z" fill="${ac}"/>`).join("")}` + rug(200, 450, 180, "#ff8ab5") + shadow(130, 392, 110) +
    `<rect x="40" y="290" width="190" height="104" rx="16" fill="#4a7bd0"/><rect x="40" y="270" width="26" height="124" rx="10" fill="#3a66b8"/><rect x="72" y="292" width="150" height="44" rx="16" fill="#ffffff" opacity=".9"/><rect x="40" y="338" width="190" height="52" rx="14" fill="#ff8ab5" opacity=".85"/><rect x="262" y="342" width="52" height="52" rx="8" fill="#ffd166"/><rect x="296" y="300" width="46" height="46" rx="8" fill="#ff6b8b"/><rect x="280" y="256" width="40" height="40" rx="8" fill="#5ad1c0"/><circle cx="352" cy="378" r="16" fill="#8f7cff"/>` + glow(60, 250, 60, 0.3);
  else if (k === "kitchen") B = `<rect x="0" y="330" width="400" height="12" fill="#0a1020" opacity=".4"/>` + win(250, 150, 110, 100) + `<rect x="20" y="40" width="190" height="86" rx="6" fill="#2d4a7a"/><rect x="26" y="46" width="88" height="74" rx="4" fill="#38588f"/><rect x="118" y="46" width="86" height="74" rx="4" fill="#38588f"/>${[104, 130].map((x) => `<rect x="${x}" y="78" width="3" height="16" rx="1.5" fill="#cbd7ff"/>`).join("")}<rect x="0" y="290" width="400" height="14" fill="#cfd8f5" opacity=".9"/><rect x="0" y="304" width="400" height="120" fill="#2a4373"/><rect x="8" y="312" width="124" height="104" rx="4" fill="#32528a"/><rect x="138" y="312" width="124" height="104" rx="4" fill="#32528a"/><rect x="268" y="312" width="124" height="104" rx="4" fill="#32528a"/>${[60, 190, 320].map((x) => `<rect x="${x}" y="322" width="28" height="3" rx="1.5" fill="#cbd7ff"/>`).join("")}<rect x="150" y="268" width="100" height="22" rx="6" fill="#1a2748"/>${[170, 230].map((x) => `<circle cx="${x}" cy="279" r="6" fill="#ff8a5c" opacity=".9"/>`).join("")}` + `<rect x="60" y="196" width="3" height="40" fill="#0a1020" opacity=".6"/><path d="M40 236 H84 L76 218 H48 Z" fill="${ac}"/>` + glow(62, 242, 70, 0.55) + `<rect x="290" y="450" width="44" height="12" rx="6" fill="#ffffff" opacity=".12"/>` + `<rect x="30" y="440" width="50" height="12" rx="6" fill="#fff" opacity="0.1"/>`;
  else if (k === "dining") B = frame(40, 70, 90, 120) + frame(270, 70, 90, 120) + rug(200, 440, 200) + `<rect x="198" y="0" width="4" height="120" fill="#0a1020" opacity=".7"/><path d="M150 120 Q200 70 250 120 Z" fill="${ac}"/>` + glow(200, 150, 140, 0.55) + shadow(200, 410, 160) +
    `<ellipse cx="200" cy="330" rx="150" ry="34" fill="#4b3a7e"/><ellipse cx="200" cy="322" rx="150" ry="32" fill="#6a56a8"/><rect x="190" y="340" width="20" height="62" fill="#2a2050"/><ellipse cx="200" cy="404" rx="52" ry="8" fill="#2a2050"/>${[[78, 300], [322, 300]].map((p) => `<rect x="${p[0] - 24}" y="${p[1] - 20}" width="48" height="70" rx="14" fill="#3b2d6b"/><rect x="${p[0] - 20}" y="${p[1] + 40}" width="40" height="10" rx="4" fill="#2a2050"/>`).join("")}<rect x="150" y="364" width="100" height="70" rx="16" fill="#3b2d6b"/><rect x="164" y="360" width="72" height="14" rx="6" fill="#4d3d8b"/>` + `<circle cx="180" cy="314" r="9" fill="#fff" opacity=".85"/><circle cx="220" cy="314" r="9" fill="#fff" opacity=".85"/>` + plant(374, 316);
  else if (k === "bath") B = `${Array.from({ length: 8 }, (_, i) => `<line x1="${i * 50}" y1="0" x2="${i * 50}" y2="350" stroke="#fff" stroke-width="1" opacity=".06"/>`).join("")}${Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${i * 50}" x2="400" y2="${i * 50}" stroke="#fff" stroke-width="1" opacity=".06"/>`).join("")}` +
    `<circle cx="120" cy="150" r="72" fill="#0a1020" opacity=".5"/><circle cx="120" cy="150" r="64" fill="url(#sky)"/><path d="M84 196 L132 100" stroke="#fff" opacity=".16" stroke-width="10" stroke-linecap="round"/><path d="M104 206 L146 126" stroke="#fff" opacity=".1" stroke-width="5" stroke-linecap="round"/>` + glow(120, 150, 130, 0.35) + shadow(260, 410, 160) +
    `<rect x="200" y="300" width="190" height="100" rx="46" fill="#e9f3ff"/><rect x="212" y="310" width="166" height="70" rx="34" fill="#7fc8ee" opacity=".85"/><path d="M222 340 Q250 326 280 340 T338 340 T370 336" stroke="#fff" opacity=".5" fill="none" stroke-width="3"/><rect x="226" y="396" width="14" height="18" rx="4" fill="#9fb1d8"/><rect x="350" y="396" width="14" height="18" rx="4" fill="#9fb1d8"/><rect x="346" y="240" width="8" height="60" rx="4" fill="#cdd9f5"/><path d="M350 240 q-30 0 -30 -26" stroke="#cdd9f5" stroke-width="7" fill="none" stroke-linecap="round"/>` +
    `<rect x="20" y="300" width="150" height="14" rx="6" fill="#cfd8f5"/><rect x="30" y="314" width="130" height="96" rx="6" fill="#2d4f7e"/><ellipse cx="95" cy="296" rx="38" ry="9" fill="#e9f3ff"/><rect x="90" y="262" width="10" height="34" rx="4" fill="#cdd9f5"/>` + `<rect x="30" y="200" width="46" height="70" rx="6" fill="#ff9d8a" opacity=".85"/><rect x="30" y="200" width="46" height="12" rx="4" fill="#fff" opacity=".4"/>`;
  else if (k === "garage") B = `<rect x="40" y="60" width="320" height="290" rx="8" fill="#2b3550"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="48" y="${68 + i * 56}" width="304" height="50" rx="4" fill="#394662"/><rect x="48" y="${68 + i * 56}" width="304" height="8" rx="4" fill="#fff" opacity=".07"/>`).join("")}<rect x="150" y="30" width="100" height="14" rx="7" fill="${ac}"/>` + glow(200, 40, 130, 0.45) + shadow(200, 420, 190) +
    `<path d="M50 400 L60 352 Q64 332 90 326 L140 308 Q160 292 200 292 L270 292 Q300 292 316 316 L336 330 Q356 336 356 360 L356 400 Z" fill="#c33f5b"/><path d="M148 316 L168 300 L268 300 L290 322 Z" fill="#1a2748"/><rect x="50" y="384" width="306" height="22" rx="8" fill="#2a1c34"/><circle cx="116" cy="404" r="30" fill="#0b1226"/><circle cx="116" cy="404" r="14" fill="#7b86a8"/><circle cx="296" cy="404" r="30" fill="#0b1226"/><circle cx="296" cy="404" r="14" fill="#7b86a8"/><rect x="332" y="346" width="24" height="10" rx="4" fill="#ffe29a"/><rect x="54" y="350" width="20" height="10" rx="4" fill="#ff5252"/>`;
  else if (k === "office") B = win(250, 66, 120, 140) + `<rect x="30" y="60" width="170" height="12" rx="4" fill="#cfd8f5" opacity=".7"/><rect x="30" y="130" width="170" height="12" rx="4" fill="#cfd8f5" opacity=".7"/>${[[38, 20, "#5aa0ff"], [62, 16, "#ff7a8a"], [82, 22, "#ffd166"], [108, 14, "#5ad1c0"], [126, 20, "#a78bff"], [150, 16, "#5aa0ff"]].map((b) => `<rect x="${b[0]}" y="${72 - 34 + (22 - b[1]) / 2}" width="${b[1] / 2 + 8}" height="${34 - (22 - b[1]) / 2}" fill="${b[2]}" opacity=".8"/><rect x="${b[0]}" y="${142 - 38}" width="${b[1] / 2 + 8}" height="38" fill="${b[2]}" opacity=".55"/>`).join("")}` + rug(200, 448, 190) + shadow(200, 396, 170) +
    `<rect x="40" y="318" width="320" height="16" rx="6" fill="#5a7bc4"/><rect x="56" y="334" width="12" height="62" fill="#2b3b66"/><rect x="332" y="334" width="12" height="62" fill="#2b3b66"/><rect x="130" y="224" width="140" height="84" rx="8" fill="#0a1020"/><rect x="136" y="230" width="128" height="72" rx="4" fill="#4aa3ff"/><path d="M136 290 L170 262 L196 280 L230 246 L264 280 L264 302 L136 302 Z" fill="#1d3f8a" opacity=".7"/><rect x="194" y="308" width="12" height="12" fill="#0a1020"/><rect x="170" y="312" width="60" height="6" rx="3" fill="#0a1020"/>` + glow(200, 266, 150, 0.3) + `<rect x="150" y="360" width="100" height="14" rx="6" fill="#2a2050" opacity="0"/><rect x="164" y="356" width="72" height="12" rx="6" fill="#1a2748"/>` + lamp(66, 258, 0.9) + plant(372, 300);
  else if (k === "media") B = `<rect x="60" y="80" width="280" height="160" rx="8" fill="#050816"/><rect x="68" y="88" width="264" height="144" rx="4" fill="url(#scr)"/><path d="M68 232 L130 170 L180 210 L240 140 L332 232 Z" fill="#fff" opacity=".12"/><circle cx="262" cy="130" r="20" fill="#fff" opacity=".35"/>` + glow(200, 160, 230, 0.45) + `<path d="M60 240 H340 L380 520 H20 Z" fill="${ac}" opacity=".07"/>` + rug(200, 450, 190, "#7b4dff") + shadow(200, 420, 170) +
    `<rect x="30" y="140" width="22" height="120" rx="8" fill="#0b1026"/><circle cx="41" cy="170" r="7" fill="#2a3160"/><circle cx="41" cy="220" r="11" fill="#2a3160"/><rect x="348" y="140" width="22" height="120" rx="8" fill="#0b1026"/><circle cx="359" cy="170" r="7" fill="#2a3160"/><circle cx="359" cy="220" r="11" fill="#2a3160"/><rect x="60" y="336" width="280" height="84" rx="26" fill="#5a2f8f"/><rect x="72" y="306" width="256" height="62" rx="24" fill="#6e3fae"/><rect x="60" y="330" width="40" height="90" rx="18" fill="#4b2679"/><rect x="300" y="330" width="40" height="90" rx="18" fill="#4b2679"/><circle cx="170" cy="318" r="0"/>${[0, 1, 2, 3].map((i) => `<circle cx="${130 + i * 46}" cy="352" r="3" fill="#ff7ad9" opacity=".7"/>`).join("")}`;
  else if (k === "garden") B = `<circle cx="300" cy="90" r="34" fill="#fff3cf"/><circle cx="312" cy="82" r="32" fill="#12385a"/>${Array.from({ length: 22 }, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 190 + 10}" r="${i % 3 ? 1.2 : 1.8}" fill="#fff" opacity=".7"/>`).join("")}<path d="M0 300 Q60 230 120 280 Q180 200 240 270 Q310 210 400 290 V520 H0 Z" fill="#0d2c3a"/><path d="M0 330 Q100 290 200 320 Q300 290 400 330 V520 H0 Z" fill="#14412f"/><circle cx="60" cy="230" r="0"/><rect x="56" y="250" width="10" height="90" fill="#0a1a22"/><circle cx="62" cy="232" r="42" fill="#0f3a35"/><rect x="334" y="270" width="10" height="80" fill="#0a1a22"/><circle cx="340" cy="254" r="36" fill="#0f3a35"/><path d="M0 420 L400 420 L420 520 L-20 520 Z" fill="#1a6f9a" opacity=".85"/><path d="M60 450 Q120 440 180 452 T300 452" stroke="#fff" opacity=".35" stroke-width="3" fill="none"/><path d="M80 484 Q140 474 200 486 T320 486" stroke="#fff" opacity=".25" stroke-width="3" fill="none"/>` + `<path d="M0 250 Q200 290 400 250" stroke="#0a1a22" stroke-width="2" fill="none"/>${Array.from({ length: 9 }, (_, i) => { const x = i * 50, y = 250 + 40 * Math.sin((i / 8) * Math.PI); return glow(x, y + 10, 22, 0.9) + `<circle cx="${x}" cy="${y + 10}" r="4" fill="#fff6d6"/>`; }).join("")}`;
  else if (k === "hall") B = `<rect x="120" y="50" width="160" height="290" rx="8" fill="#0a1020" opacity=".55"/><rect x="128" y="58" width="144" height="282" rx="4" fill="#4a3a78"/><rect x="142" y="76" width="50" height="110" rx="3" fill="#3c2f66"/><rect x="208" y="76" width="50" height="110" rx="3" fill="#3c2f66"/><rect x="142" y="200" width="50" height="120" rx="3" fill="#3c2f66"/><rect x="208" y="200" width="50" height="120" rx="3" fill="#3c2f66"/><circle cx="256" cy="200" r="7" fill="${ac}"/>` + glow(256, 200, 50, 0.4) + `<rect x="40" y="90" width="60" height="150" rx="4" fill="#0a1020" opacity=".5"/><rect x="46" y="96" width="48" height="138" rx="2" fill="url(#sky)"/><rect x="300" y="90" width="60" height="150" rx="4" fill="#0a1020" opacity=".5"/><rect x="306" y="96" width="48" height="138" rx="2" fill="url(#sky)"/>` + `<path d="M150 350 L250 350 L330 520 L70 520 Z" fill="${ac}" opacity=".16"/><path d="M170 350 L230 350 L282 520 L118 520 Z" fill="#7b4dff" opacity=".25"/>` + `<rect x="288" y="300" width="100" height="10" rx="4" fill="#6a56a8"/><rect x="298" y="310" width="8" height="60" fill="#3c2f66"/><rect x="370" y="310" width="8" height="60" fill="#3c2f66"/>` + lamp(338, 262, 0.75) + plant(40, 320);
  else if (k === "gym") B = `<rect x="0" y="40" width="400" height="230" fill="#fff" opacity=".04"/><rect x="40" y="70" width="320" height="180" rx="6" fill="#9ad0ff" opacity=".14"/><path d="M60 250 L200 100 L340 250" stroke="#fff" opacity=".1" stroke-width="2" fill="none"/>` + rug(200, 450, 200, "#ff8a5c") + shadow(200, 410, 180) +
    `<rect x="60" y="330" width="280" height="12" rx="6" fill="#1a2748"/><rect x="80" y="342" width="8" height="60" fill="#141c38"/><rect x="312" y="342" width="8" height="60" fill="#141c38"/>${[[100, 36, "#ff8a5c"], [160, 28, "#ffd166"], [220, 28, "#ffd166"], [280, 36, "#ff8a5c"]].map((d) => `<rect x="${d[0] - 22}" y="${316 - 0}" width="44" height="12" rx="6" fill="#5a6590"/><rect x="${d[0] - 26}" y="${290}" width="12" height="${d[1] + 14}" rx="5" fill="${d[2]}"/><rect x="${d[0] + 14}" y="${290}" width="12" height="${d[1] + 14}" rx="5" fill="${d[2]}"/>`).join("")}<circle cx="200" cy="180" r="48" fill="#0a1020" opacity=".45"/><circle cx="200" cy="180" r="42" fill="none" stroke="${ac}" stroke-width="5" opacity=".8"/><path d="M200 180 L200 146 M200 180 L224 194" stroke="${ac}" stroke-width="5" stroke-linecap="round"/>`;
  else if (k === "utility") B = `<rect x="30" y="50" width="340" height="300" rx="6" fill="#0a1020" opacity=".4"/>${[0, 1, 2, 3].map((i) => `<rect x="34" y="${96 + i * 72}" width="332" height="8" rx="3" fill="#5a6c9e"/>`).join("")}${[[50, 70, 40, 30], [96, 66, 54, 34], [160, 74, 36, 26], [210, 60, 60, 40], [284, 70, 50, 30], [50, 140, 56, 32], [118, 130, 44, 42], [172, 142, 50, 30], [236, 134, 40, 38], [286, 140, 58, 32], [60, 214, 66, 34], [140, 206, 40, 42], [190, 218, 60, 30], [260, 208, 44, 40], [310, 220, 44, 28], [48, 286, 40, 34], [100, 276, 70, 44], [186, 288, 52, 32], [254, 280, 46, 40], [314, 290, 40, 30]].map((b, i) => `<rect x="${b[0]}" y="${b[1] + (i < 5 ? 0 : 0)}" width="${b[2]}" height="${b[3]}" rx="3" fill="${["#c98f5a", "#7b8fd8", "#5ad1a0", "#d8788f", "#e0c05a"][i % 5]}" opacity=".78"/>`).join("")}` + `<path d="M210 166 l-14 22 h14 l-8 20 24 -28 h-15 l10 -14 z" fill="${ac}"/>` + glow(214, 190, 60, 0.45) + shadow(200, 408, 170);
  else if (k === "home") B = `<circle cx="300" cy="80" r="32" fill="#fff3cf"/><circle cx="312" cy="72" r="30" fill="#1a2d5e"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 89) % 400}" cy="${(i * 47) % 200 + 8}" r="${i % 3 ? 1.1 : 1.8}" fill="#fff" opacity=".7"/>`).join("")}<path d="M0 360 Q120 320 220 350 T400 340 V520 H0 Z" fill="#12361f"/>` +
    `<path d="M70 250 L200 150 L330 250 Z" fill="#3a2e66"/><path d="M70 250 L200 150 L200 160 L90 250 Z" fill="#fff" opacity=".08"/><rect x="92" y="250" width="216" height="130" fill="#2c3a72"/><rect x="92" y="250" width="216" height="8" fill="#fff" opacity=".07"/><rect x="262" y="168" width="22" height="44" fill="#2a2252"/>` +
    `${[[112, 276], [226, 276], [112, 322], [250, 322]].map((p) => `<rect x="${p[0]}" y="${p[1]}" width="40" height="34" rx="3" fill="${ac}"/><rect x="${p[0] + 19}" y="${p[1]}" width="2" height="34" fill="#7a5a2a"/>`).join("")}` + glow(132, 293, 50, 0.4) + glow(246, 293, 50, 0.4) + `<rect x="178" y="320" width="44" height="60" rx="4" fill="#4a3a78"/><circle cx="214" cy="352" r="3" fill="${ac}"/><path d="M190 380 L210 380 L250 520 L120 520 Z" fill="${ac}" opacity=".18"/>` +
    `<rect x="40" y="320" width="10" height="64" fill="#0a1a22"/><circle cx="45" cy="304" r="34" fill="#0f3a35"/><rect x="346" y="326" width="10" height="58" fill="#0a1a22"/><circle cx="351" cy="312" r="28" fill="#0f3a35"/>`;
  else B = win(60, 70, 150, 170) + frame(260, 100, 90, 70) + rug(220, 448, 170) + shadow(220, 396, 120) +
    `<rect x="150" y="318" width="140" height="76" rx="26" fill="#43579e"/><rect x="164" y="268" width="112" height="74" rx="28" fill="#5268b4"/><rect x="146" y="310" width="30" height="84" rx="14" fill="#394a88"/><rect x="264" y="310" width="30" height="84" rx="14" fill="#394a88"/>` + lamp(350, 224, 1.05) + plant(40, 326);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${w1}"/><stop offset="1" stop-color="${w2}"/></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${fl}"/><stop offset="1" stop-color="#0a0f22"/></linearGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16224f"/><stop offset="1" stop-color="#5a4a8a"/></linearGradient><linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7ad9"/><stop offset="1" stop-color="#4a7bff"/></linearGradient><radialGradient id="g"><stop offset="0" stop-color="${ac}" stop-opacity=".95"/><stop offset=".45" stop-color="${ac}" stop-opacity=".25"/><stop offset="1" stop-color="${ac}" stop-opacity="0"/></radialGradient></defs><rect width="400" height="520" fill="url(#w)"/>${k === "garden" || k === "home" ? "" : `<rect y="350" width="400" height="170" fill="url(#f)"/><rect y="346" width="400" height="6" fill="#fff" opacity=".06"/>`}${B}<rect width="400" height="520" fill="url(#vg)" opacity="0"/></svg>`;
  return (ART_MEMO[k] = "data:image/svg+xml;utf8," + encodeURIComponent(svg).replace(/'/g, "%27"));
}

/* ---------- voice commands: understands what was said (no network, no AI service needed) ---------- */
const VO_NUM = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100 };
const VO_TYPES = {   /* the words that name a kind of device */
  lights: ["light", "lights", "lamp", "lamps", "lighting", "bulb", "bulbs", "spot", "spots", "led", "leds", "downlight", "downlights", "chandelier"],
  shades: ["shade", "shades", "blind", "blinds", "curtain", "curtains", "shutter", "shutters", "cover", "covers", "roller", "rollers", "drape", "drapes", "awning", "awnings"],
  climate: ["thermostat", "thermostats", "heating", "heater", "cooling", "ac", "aircon", "hvac", "fcu", "climate", "temperature", "radiator", "radiators", "underfloor"],
  media: ["tv", "television", "music", "speaker", "speakers", "media", "radio", "player"],
  switches: ["switch", "switches", "plug", "plugs", "socket", "sockets", "outlet", "outlets"],
  fans: ["fan", "fans", "ventilation", "extractor"],
  locks: ["lock", "locks", "locked", "unlocked"],
  doors: ["door", "doors", "window", "windows", "garage", "gate"],
};
const VO_UNIT = { second: 1, sec: 1, s: 1, minute: 60, min: 60, m: 60, hour: 3600, hr: 3600, h: 3600 };
/* things that need no device: small talk, time, weather, timers. L = the sentence with only numbers turned to digits */
function voMisc(L, ctx) {
  const has = (re) => re.test(L);
  if (/^(stop|cancel|never ?mind|forget it|quiet|be quiet|shut up|enough|thats all|nothing|no thanks?|no thank you)$/.test(L)) return { kind: "misc", mk: "stop" };
  if (has(/\btimer\b/)) {
    if (has(/\b(cancel|stop|delete|clear|remove|end)\b/)) return { kind: "misc", mk: "timercancel" };
    if (has(/\b(how (much|long)|time left|left on|remaining)\b/)) return { kind: "misc", mk: "timerleft" };
    let secs = 0, m; const t2 = L.replace(/\bhalf an? hour\b/g, "30 minutes").replace(/\ban? hour and a half\b/g, "90 minutes").replace(/\b(an?|one) (hour|minute|second)\b/g, "1 $2"), re = /(\d+(?:\.\d+)?)\s*(seconds?|secs?|minutes?|mins?|hours?|hrs?)\b/g;
    while ((m = re.exec(t2))) secs += +m[1] * VO_UNIT[m[2].replace(/s$/, "")] || 0;
    if (secs > 0) return { kind: "misc", mk: "timer", secs: Math.round(secs) };
    return { kind: "none", say: "For how long? Say for example: set a timer for 5 minutes." };
  }
  if (/^(thank you|thanks|thank you so much|thanks a lot|cheers)( very much)?$/.test(L)) return { kind: "misc", mk: "thanks" };
  if (/^(hello|hi|hey|hey there|hi there|hello there|are you there|you there|good (morning|afternoon|evening)|yo)$/.test(L) && !(ctx.scenes || []).some((x) => voName(x).length && voName(x).every((w) => L.split(" ").map(voStem).includes(w)))) return { kind: "misc", mk: "hello" };
  if (has(/\b(what can you do|what do you do|help me|help|what can i say|how do you work)\b/) && L.split(" ").length < 8) return { kind: "misc", mk: "help" };
  if (has(/\b(what time is it|what is the time|the time|time is it|current time)\b/) && !has(/\b(set|timer|alarm)\b/)) return { kind: "misc", mk: "time" };
  if (has(/\b(what is (the )?(date|day)|what day is it|todays date|what is today|whats today|the date today|what is the date)\b/)) return { kind: "misc", mk: "date" };
  if (has(/\b(weather|outside temperature|temperature outside|how (hot|cold|warm) is it( outside)?|is it (hot|cold|warm) outside)\b/) && !has(/\b(tomorrow|rain|forecast|week|later|tonight|will)\b/)) return { kind: "misc", mk: "weather" };
  return null;
}
const VO_STOP = new Set(["the", "a", "an", "my", "our", "in", "on", "off", "of", "at", "to", "for", "and", "all", "every", "everything", "please", "it", "them", "that", "this", "those", "these", "here", "up", "down", "is", "are", "be", "by", "from", "with", "room", "rooms", "floor", "percent", "degrees", "degree", "set", "turn", "switch", "make", "put", "open", "close", "raise", "lower", "start", "stop", "dim", "brighten", "activate", "run", "scene", "mode"]);
const voStem = (w) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);
function voNorm(t, lite) {
  t = String(t || "").toLowerCase().replace(/['’`]/g, "").replace(/%/g, " percent ").replace(/°/g, " degrees ").replace(/[^\p{L}\p{N}. ]+/gu, " ").replace(/\.(?!\d)/g, " ").replace(/(\d)\s*\.\s+/g, "$1 ");
  const w = t.split(/\s+/).filter(Boolean), o = [];
  for (let i = 0; i < w.length; i++) {
    if (VO_NUM[w[i]] != null && !(w[i] === "one" && /^(light|lamp|shade|blind|curtain|more|of)/.test(w[i + 1] || ""))) {
      let n = VO_NUM[w[i]];
      if (n >= 20 && n < 100 && VO_NUM[w[i + 1]] != null && VO_NUM[w[i + 1]] > 0 && VO_NUM[w[i + 1]] < 10) n += VO_NUM[w[++i]];
      o.push(String(n));
    } else o.push(w[i]);
  }
  const base = o.join(" ").replace(/\b(hey|ok|okay) (quint|kwint|quinn|intellect)\b/g, " ").replace(/\b(quint|kwint|quinn|intellect)\b/g, " ");
  if (lite) return base.replace(/\s+/g, " ").trim();
  return base
    .replace(/\b(please|kindly|just|now|for me|can you|could you|would you|will you|i want you to|i want to|i would like to|i d like to|i need you to|go ahead and|lets|let us|thanks|thank you)\b/g, " ").replace(/\s+/g, " ").trim();
}
/* ctx: { rooms: [{id,name}], targets: [{id,name,room,type,src}], scenes: [{key,name}], room: id of the room on screen, pending } */
function voiceParse(text, ctx) {
  const L = voNorm(text, true); if (!L) return { kind: "none" };
  const misc = voMisc(L, ctx); if (misc) return misc;
  const s = voNorm(text); if (!s) return { kind: "none" };
  const isQ = /^(?:(?:please|can you|could you|tell me|let me know|i want to know|do you know)\s+)*(is|are|was|were|which|what|whats|how|do|does|any|anything|check)\b/.test(L) || /\b(tell me|let me know|i want to know|do you know|check)\b.*\b(if|whether)\b/.test(L);
  const tok = s.split(" "), tset = new Set(tok.map(voStem)), has = (re) => re.test(s);
  const rooms = ctx.rooms || [], targets = ctx.targets || [];
  const typeOf = (w) => Object.keys(VO_TYPES).find((k) => VO_TYPES[k].includes(w));
  const typeWords = new Set([].concat(...Object.values(VO_TYPES)).map(voStem));
  /* locks, doors, garage and alarms are never operated by voice (asking about them is fine) */
  if (!isQ && has(/\b(unlock|lock|locked|unlocked|garage|gate|alarm|arm|disarm|siren)\b/) && !targets.some((t) => voName(t).every((x) => tset.has(x)) && voName(t).length > 1)) return { kind: "blocked", say: "For safety I do not operate locks, doors, the garage or the alarm by voice." };
  const numM = /\b(\d{1,3}(?:\.\d)?)\b/.exec(s), num = numM ? +numM[1] : null;
  /* a scene */
  const scWord = has(/\b(scene|mode|activate|run|play|apply|trigger|launch|start|enable)\b/) || has(/\b(turn on|switch on)\b/), sc = (ctx.scenes || []).map((x) => ({ x, n: voName(x) })).filter((o) => o.n.length && o.n.every((w) => tset.has(w)));
  const scBest = sc.sort((a, b) => b.n.length - a.n.length)[0];
  /* the room(s) named: every word of its name, or its main word ("bedroom" finds "Master Bedroom" and "Kids Bedroom") */
  const GEN = new Set(["room", "floor", "area", "zone", "space"]), head = (r) => { const n = voName(r).filter((w) => !GEN.has(w)); return n[n.length - 1] || voName(r)[0]; };
  const full = rooms.filter((r) => voName(r).length && voName(r).every((w) => tset.has(w)));
  const rms = full.length ? [full.sort((a, b) => voName(b).length - voName(a).length)[0]] : rooms.filter((r) => voName(r).length && tset.has(head(r)));
  const rm = rms[0], rmIds = new Set(rms.map((r) => r.id));
  if (scBest && (scWord || has(/\bscene\b/) || tok.length === scBest.n.length) && !(rm && scBest.n.length <= voName(rm).length && !has(/\bscene\b/) && targets.some((t) => rmIds.has(t.room) && voName(t).length && voName(t).every((w) => tset.has(w))))) return { kind: "scene", scene: scBest.x, say: "Scene " + scBest.x.name };
  /* what to do */
  let act = null;
  if (has(/\boff\b/) || has(/\b(disable|deactivate|extinguish|kill)\b/)) act = "off";
  else if (has(/\b(close|lower|shut|drop)\b/)) act = "close";
  else if (has(/\b(open|raise|lift)\b/)) act = "open";
  else if (has(/\bon\b/) || has(/\b(start|enable|activate|light up|power up)\b/)) act = "on";
  else if (has(/\b(stop|halt)\b/)) act = "stop";
  else if (has(/\bpause\b/)) act = "pause";
  else if (has(/\b(play|resume)\b/)) act = "play";
  else if (has(/\btoggle\b/)) act = "toggle";
  const dimW = has(/\b(dim|dimmer|darker|lower the brightness)\b/), briW = has(/\b(brighten|brighter|full brightness|maximum|max|brightness)\b/);
  const rel = has(/\b(warmer|hotter|increase|raise|higher|up)\b/) && has(/\b(temperature|heating|thermostat|warmer|hotter)\b/) ? 1 : has(/\b(cooler|colder|decrease|lower|reduce|down)\b/) && has(/\b(temperature|cooling|thermostat|cooler|colder)\b/) ? -1 : 0;
  let types = [...new Set(tok.map(voStem).concat(tok).map(typeOf).filter(Boolean))];
  if (has(/\bfan coil\b/)) types = types.filter((x) => x !== "fans").concat(types.includes("climate") ? [] : ["climate"]);
  if (has(/\beverything\b/) && !types.length) types = ["lights"];
  const all = has(/\b(all|every|everything|whole house|entire house|everywhere)\b/);
  const pron = has(/\b(it|them|that|those|these)\b/) && !types.length;
  /* a named device ("desk lamp", "island light") */
  const roomToks = (id) => { const r = rooms.find((z) => z.id === id); return r ? voName(r) : []; };
  const distinct = (t) => voName(t).filter((w) => !VO_STOP.has(w) && !typeWords.has(w) && !roomToks(t.room).includes(w) && !rooms.some((r) => voName(r).includes(w) && false));
  const pool = isQ ? targets.concat(ctx.watch || []) : targets;
  let named = pool.map((t) => ({ t, d: distinct(t) })).filter((o) => o.d.length && o.d.every((w) => tset.has(w)));
  if (types.length) named = named.filter((o) => types.includes(o.t.type));
  if (named.length) { const mx = Math.max(...named.map((o) => o.d.length)); named = named.filter((o) => o.d.length === mx); if (rm && named.some((o) => rmIds.has(o.t.room))) named = named.filter((o) => rmIds.has(o.t.room)); }
  /* a level (brightness, shade position) or a temperature */
  const pct = has(/\bpercent\b/) || has(/\b(to|at)\s+\d/) || /^\d+$/.test(tok[tok.length - 1] || "");
  const tempHit = (types.includes("climate") || named.some((o) => o.t.type === "climate")) && num != null && num >= 5 && num <= 35 && !has(/\bpercent\b/);
  const secT = types.some((x) => x === "locks" || x === "doors");
  if (!isQ) types = types.filter((x) => x !== "locks" && x !== "doors");
  if (!isQ && secT && !types.length && !named.length && act) return { kind: "blocked", say: "For safety I do not operate locks, doors, the garage or the alarm by voice." };
  const pick = (ty) => {
    if (named.length) return named.map((o) => o.t).filter((t) => !ty || t.type === ty);
    let L = pool.filter((t) => t.type === ty);
    if (rm) L = L.filter((t) => rmIds.has(t.room)); else if (!all && ctx.room) L = L.filter((t) => t.room === ctx.room);
    return L;
  };
  /* a question about the home: is it on, which ones are on, how many, how warm */
  if (isQ) {
    const want = has(/\bunlocked\b/) ? "unlocked" : has(/\blocked\b/) ? "locked" : has(/\b(closed|shut)\b/) ? "closed" : has(/\bopen(ed)?\b/) ? "open" : has(/\boff\b/) ? "off" : has(/\b(on|running|playing|lit)\b/) ? "on" : null;
    const scope = (LL) => { if (named.length) return LL; if (rm) return LL.filter((t) => rmIds.has(t.room)); if (!all && !has(/\b(which|any|anything|how many)\b/) && ctx.room) { const f = LL.filter((t) => t.room === ctx.room); if (f.length) return f; } return LL; };
    const tempQ = has(/\b(temperature|warm|hot|cold|cool|degrees)\b/) && !has(/\b(set|make|turn|change)\b/);
    if (tempQ) {
      const TT = named.length ? named.map((o) => o.t).filter((t) => t.type === "climate" || t.type === "temp") : scope(pool.filter((t) => t.type === "climate" || t.type === "temp"));
      return TT.length ? { kind: "query", qk: "temp", targets: TT, room: rm ? rm.id : "" } : { kind: "none", say: "I did not find a thermostat or temperature sensor" + (rm ? " in " + rm.name : "") + "." };
    }
    let qt = types.length ? types : named.length ? [...new Set(named.map((o) => o.t.type))] : [];
    if (!qt.length && has(/\b(which|what|whats|anything|everything)\b/) && want) qt = want === "on" || want === "off" ? ["lights", "switches", "fans", "media"] : want === "open" || want === "closed" ? ["shades", "doors"] : ["locks"];
    if (qt.length && (want || named.length || has(/\b(status|state)\b/))) {
      const TT = named.length ? named.map((o) => o.t) : qt.flatMap((ty) => scope(pool.filter((t) => t.type === ty)));
      const mode = has(/\bhow many\b/) ? "count" : has(/\b(which|what|whats)\b/) && !named.length ? "list" : has(/\b(any|anything)\b/) ? "any" : has(/\b(all|every|everything)\b/) && !named.length ? "all" : "state";
      if (!TT.length) return { kind: "none", say: "I did not find any " + qt.join(" or ") + (rm ? " in " + rm.name : "") + "." };
      return { kind: "query", qk: mode, want, types: qt, targets: TT, room: rm ? rm.id : "" };
    }
  }
  const roomName = (id) => (rooms.find((r) => r.id === id) || {}).name || "";
  const needRoom = !rm && !all && !named.length && !ctx.room;
  /* answering the question "which room?" */
  if (ctx.pending && !act && !types.length && !tempHit) {
    const p = ctx.pending;
    if (rm || all) { const T = p.types.flatMap((ty) => targets.filter((t) => t.type === ty && (all || rmIds.has(t.room))).map((t) => (p.act ? { ...t, _act: ty === "shades" && (p.act === "on" || p.act === "off") ? (p.act === "on" ? "open" : "close") : p.act } : t))); if (!T.length) return { kind: "ask", question: "I found nothing like that in " + (rm ? rm.name : "there") + ". Which other room? Or say all.", pending: p }; return { ...p, kind: p.kind, targets: T, room: rm && !all ? rm.id : "", say: "" }; }
  }
  if (rel && !act || (rel && /\b(temperature|thermostat)\b/.test(s) && !has(/\b(open|close)\b/))) {
    const T = pick("climate"); if (!T.length) return { kind: "none", say: "I did not find a thermostat" + (rm ? " in " + rm.name : "") + "." };
    return { kind: "temp", delta: num && /\bby\b/.test(s) ? rel * num : rel, targets: T, room: rm ? rm.id : "" };
  }
  if (tempHit && (has(/\b(set|change|make|put|to|at)\b/) || act == null)) {
    const T = pick("climate"); if (!T.length) return { kind: "none", say: "I did not find a thermostat" + (rm ? " in " + rm.name : "") + "." };
    return { kind: "temp", value: num, targets: T, room: rm ? rm.id : "" };
  }
  if (num != null && pct && (has(/\b(set|dim|brighten|make|change|to|at)\b/)) && !tempHit && (types.includes("lights") || types.includes("shades") || named.length)) {
    const ty = types.includes("shades") && !types.includes("lights") ? "shades" : named.length ? named[0].t.type : "lights";
    if (ty === "lights" || ty === "shades") { const T = pick(ty); if (needRoom) return { kind: "ask", question: "Which room? Or say all " + ty + ".", pending: { kind: "level", level: Math.max(0, Math.min(100, num)), types: [ty] } }; return T.length ? { kind: "level", level: Math.max(0, Math.min(100, num)), type: ty, targets: T, room: rm ? rm.id : "" } : { kind: "none", say: "I did not find any " + ty + (rm ? " in " + rm.name : "") + "." }; }
  }
  if ((dimW || briW) && !act) {
    const ty = "lights", T = pick(ty), lv = dimW ? 30 : 100;
    if (needRoom) return { kind: "ask", question: "Which room? Or say all lights.", pending: { kind: "level", level: lv, types: [ty] } };
    return T.length ? { kind: "level", level: lv, type: ty, targets: T, room: rm ? rm.id : "" } : { kind: "none", say: "I did not find any lights." };
  }
  if (!act) return pron && ctx.last ? { kind: "none" } : { kind: "none" };
  /* on / off / open / close of a kind of device */
  let ts = named.length ? [...new Set(named.map((o) => o.t.type))] : types;
  if (!ts.length && pron && ctx.last) return { kind: "act", act, targets: ctx.last.filter((t) => targets.some((x) => x.id === t.id)), room: "", last: true };
  if (!ts.length && rm) ts = ["lights"];
  if (!ts.length) return { kind: "none" };
  const A = { on: { shades: "open", media: "on" }, off: { shades: "close" }, open: {}, close: {} };
  let T = [];
  for (const ty of ts) {
    let a = act; if (ty === "shades" && (a === "on" || a === "off")) a = a === "on" ? "open" : "close";
    if (ty !== "shades" && (a === "open" || a === "close")) { if (ty === "lights" || ty === "climate") continue; a = a === "open" ? "on" : "off"; }
    if (ty !== "media" && (a === "pause" || a === "play")) continue;
    if (ty !== "shades" && ty !== "media" && a === "stop") a = "off";
    const L = pick(ty); T = T.concat(L.map((t) => ({ ...t, _act: a })));
  }
  if (!T.length) {
    if (needRoom && ts.length) return { kind: "ask", question: "Which room? Or say all " + (ts[0] === "lights" ? "lights" : ts[0]) + ".", pending: { kind: "act", act, types: ts } };
    return { kind: "none", say: "I did not find " + (ts.length ? ts.join(" or ") : "that") + (rm ? " in " + rm.name : "") + "." };
  }
  if (!named.length && !rm && !all && !ctx.room && T.length > 0 && needRoom) return { kind: "ask", question: "Which room? Or say all " + (ts[0] === "lights" ? "lights" : ts[0]) + ".", pending: { kind: "act", act, types: ts } };
  return { kind: "act", act, targets: T, room: rm ? rm.id : named.length ? "" : all ? "" : ctx.room || "" };
}
function voName(x) { return String((x && x.name) || "").toLowerCase().replace(/['’`]/g, "").replace(/[^\p{L}\p{N} ]+/gu, " ").split(/\s+/).filter(Boolean).map(voStem); }

const CSS = `
.vodlg{width:min(520px,100%)}.vohist{max-height:42vh;overflow:auto;display:flex;flex-direction:column;gap:8px;margin-bottom:12px}.voq{align-self:flex-end;max-width:85%;background:rgba(255,255,255,.14);border-radius:14px 14px 4px 14px;padding:8px 12px;font-size:14px}.voa{align-self:flex-start;max-width:90%;background:rgba(80,200,140,.16);border-radius:14px 14px 14px 4px;padding:8px 12px;font-size:14px}.voa.bad{background:rgba(255,120,120,.16)}.vohelp{font-size:13px;opacity:.75}.vochips{display:flex;flex-wrap:wrap;gap:6px}.vochip{border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.07);color:inherit;border-radius:999px;padding:6px 12px;font-size:12px;cursor:pointer}.vomic{display:flex;align-items:center;gap:14px;margin:6px 0 12px}.vobtn{width:64px;height:64px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;display:grid;place-items:center;cursor:pointer;flex:none}.vobtn .si{font-size:30px;stroke-width:1.6}.vobtn.on{background:#e5484d;animation:vopulse 1.2s infinite}.vobtn:disabled{opacity:.35}.volive{font-size:14px;opacity:.85;min-width:0;overflow-wrap:anywhere}.voin{display:flex;gap:8px}.voin input{flex:1;min-width:0;font-size:16px}.voerr{font-size:12px;color:#ff9a9a;margin:0 0 8px}.voorb{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(92px + env(safe-area-inset-bottom));z-index:98;display:flex;align-items:center;gap:14px;max-width:min(560px,92vw);min-width:200px;padding:12px 20px 12px 14px;border-radius:999px;background:rgba(12,18,34,.92);border:1px solid rgba(255,255,255,.16);box-shadow:0 10px 40px rgba(0,0,0,.5);backdrop-filter:blur(14px);cursor:pointer;animation:voin .22s ease-out}.voorbo{flex:none;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#9fe8ff,#1f8fff 60%,#1451c9)}.voorbt{font-size:15px;line-height:1.3;min-width:0;overflow-wrap:anywhere;max-height:6.5em;overflow:hidden}.voorb.listening .voorbo{animation:vopulse2 1.1s infinite}.voorb.thinking .voorbo{background:conic-gradient(#5ec8ff,#7a5cff,#ff5ca8,#5ec8ff);animation:vospin 1s linear infinite}.voorb.speaking .voorbo{background:radial-gradient(circle at 35% 30%,#b8ffd6,#2fd08a 60%,#138a5a);animation:vowave .7s ease-in-out infinite alternate}@keyframes voin{from{opacity:0;transform:translate(-50%,14px)}to{opacity:1;transform:translate(-50%,0)}}@keyframes vopulse2{0%{box-shadow:0 0 0 0 rgba(47,160,255,.7)}100%{box-shadow:0 0 0 16px rgba(47,160,255,0)}}@keyframes vospin{to{transform:rotate(360deg)}}@keyframes vowave{from{transform:scale(.88)}to{transform:scale(1.12)}}.vowk{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0 0 12px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.06)}.vowk b{display:block;font-size:13px}.vowk small{display:block;font-size:11px;opacity:.7;margin-top:2px}.vow.wait{color:#ffd166!important}.vow.wait::after{background:#ffd166;box-shadow:0 0 6px #ffd166}.vow{color:#7dffb0!important}.vow::after{content:"";position:absolute;top:8px;right:8px;width:8px;height:8px;border-radius:50%;background:#7dffb0;box-shadow:0 0 6px #7dffb0}.gb.vow{position:relative}.vost{font-size:11px;opacity:.75;margin:-6px 0 10px;overflow-wrap:anywhere}.vofoot{display:flex;gap:10px;align-items:center;margin-top:10px;font-size:11px;opacity:.7}@keyframes vopulse{0%{box-shadow:0 0 0 0 rgba(229,72,77,.6)}100%{box-shadow:0 0 0 18px rgba(229,72,77,0)}}
:host{display:block;--vh:100vh;height:var(--vh);overflow-y:auto;--ac:#e8c98f;--ok:#5fd39a;--warn:#f0b35a;--bad:#ff6b6b;--mu:#9aa6bd;--tx:#eef1f6;--bd:rgba(255,255,255,.10);--cd:rgba(12,16,26,.55);--ta:.55;--tc:rgba(12,16,26,var(--ta));--tbd:rgba(255,255,255,calc(var(--ta) * .18));--serif:"Cormorant Garamond","Intellect Serif",Georgia,"Times New Roman",serif;color:var(--tx);font-family:"Inter","Intellect Sans",-apple-system,"SF Pro Display","Segoe UI",Roboto,sans-serif}
@supports (height:100dvh){:host{--vh:100dvh}}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
.si{width:1em;height:1em;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;vertical-align:-.12em}
.app{flex:1 0 auto;display:flex;flex-direction:column;position:relative;z-index:1}
#r{position:relative;display:flex;flex-direction:column;min-height:100%}
.bgl{flex:none;position:sticky;top:0;height:var(--vh,100vh);margin-bottom:calc(var(--vh,100vh) * -1);overflow:hidden;pointer-events:none;z-index:0;background:#0b1220}
.bgl i{position:absolute;inset:-30px;background-image:var(--qbg-img,none);background-size:cover;background-position:center;filter:blur(var(--qbg-blur,0px))}
.bgl::after{content:"";position:absolute;inset:0;background:rgba(5,8,16,var(--qbg-dim,0))}
button{font:inherit;color:inherit;cursor:pointer}
main{flex:1;display:flex;flex-direction:column;min-width:0}
.serif{font-family:var(--serif)}
.brand{display:flex;align-items:center;gap:12px;font-size:19px;letter-spacing:7px;font-weight:500;text-transform:uppercase;min-height:34px}
.ib{background:rgba(255,255,255,.07);border:1px solid var(--bd);border-radius:50%;width:38px;height:38px;font-size:18px;display:grid;place-items:center;padding:0;flex:none;letter-spacing:0}
.top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}
.page{padding:8px 44px 30px;max-width:1500px;width:100%;margin:0 auto;flex:1}
h1{font-family:var(--serif);font-weight:400;font-size:46px;line-height:1.05;margin:6px 0 8px}
.page>h1,.page>.top+h1{margin-bottom:14px}
h2{font-weight:600;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:var(--mu);margin:30px 0 12px}
.sub{color:var(--mu);font-size:15px;margin-top:4px}.lbl{color:var(--mu);font-size:13px}
.cap{font-size:11px;letter-spacing:2.5px;text-transform:uppercase;font-weight:600;color:#a9b4c9;margin-bottom:12px}
.back{background:rgba(255,255,255,.07);border:1px solid var(--bd);border-radius:10px;color:#fff;padding:9px 16px;font-size:14px}
/* ===== home ===== */
.home{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;padding:0 18px 22px;flex:1;align-content:start}
/* readable text when the tiles are see-through */:host([data-tl="1"]) .bc,:host([data-tl="1"]) .card,:host([data-tl="1"]) .tile{text-shadow:0 1px 10px rgba(0,0,0,.6)}
.hgr{margin:-14px 4px 10px;text-shadow:0 2px 18px rgba(0,0,0,.55)}.hh{margin-top:-42px;min-height:40px;display:flex;align-items:center;padding:0 60px 0 4px;position:relative;z-index:2}.hall{min-width:0;display:flex;flex-direction:column;min-height:120px}.hbt .wx{margin-top:6px;font-size:14px}.hbt .dt{margin-top:0}.hbt .scn .cap{margin-bottom:10px}.bcol>.cw{zoom:var(--z,1)}.bwide+.bento,.bento+.bwide,.bento+.addg,.bwide+.addg{margin-top:16px}.addg{margin-top:16px}
.clk{font-family:var(--serif);font-size:56px;font-weight:400;line-height:1.12;margin-top:20px;letter-spacing:-.5px;white-space:nowrap;max-width:100%}
.clk2{font-family:var(--serif);font-size:44px;font-weight:400;line-height:1;letter-spacing:-1px;white-space:nowrap}
.clk2 small{font-family:"Inter",sans-serif;font-size:.24em;font-weight:600;letter-spacing:2px;margin-left:.45em;color:#c3cbdb;vertical-align:.85em}
.ctk .dt{margin-top:10px}.ctk .aclk{margin:2px 0}
.aclk{color:var(--tx)}.aclk svg{display:block;width:100%;height:100%}.aclk.left{width:150px;height:150px;margin-top:20px}.aclk.tl{width:min(100%,190px);aspect-ratio:1}
.aclk .fc{fill:rgba(255,255,255,.04);stroke:rgba(255,255,255,.2);stroke-width:1.5}.aclk .tm1{stroke:rgba(255,255,255,.28);stroke-width:1}.aclk .tm5{stroke:rgba(255,255,255,.7);stroke-width:2.2;stroke-linecap:round}
.aclk text{fill:#c3cbdb;font:600 11px var(--serif);}.aclk g{transform-origin:100px 100px;transform-box:view-box}
.aclk .ahh line{stroke:var(--tx);stroke-width:6;stroke-linecap:round}.aclk .amh line{stroke:var(--tx);stroke-width:3.8;stroke-linecap:round}.aclk .ash line{stroke:var(--ac);stroke-width:1.6;stroke-linecap:round}.aclk .cd{fill:var(--ac)}
:host([data-dev="phone"]) .aclk.left{width:120px;height:120px;margin-top:14px}:host([data-wide="1"]) .aclk.left{width:clamp(150px,12vw,190px);height:clamp(150px,12vw,190px);margin-top:30px}
.clk small{font-family:"Inter",sans-serif;font-size:.2em;font-weight:600;letter-spacing:2px;margin-left:.45em;color:#c3cbdb;vertical-align:.85em}
.dt{font-size:16px;color:#d3d9e6;margin-top:8px}
.wx{display:flex;align-items:center;gap:10px;margin-top:16px;color:#d3d9e6;font-size:15px}.wx .si{font-size:20px;color:var(--ac);flex:none}
.gr{font-family:var(--serif);font-style:italic;font-size:34px;margin-top:26px;font-weight:400;line-height:1.1}
.scn{margin-top:0}
.scg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.scb{display:flex;align-items:center;gap:10px;text-align:left;padding:14px 14px;border-radius:8px;border:1px solid rgba(120,160,220,.22);background:rgba(28,52,90,.50);font-size:14px;font-weight:500;min-width:0;transition:background .15s}
.scb i{width:8px;height:8px;border-radius:50%;border:1.5px solid #cfd8ea;flex:none}
.scb span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.scb.on{background:#f1efec;color:#12151c;border-color:#f1efec}.scb.on i{background:#12151c;border-color:#12151c}
.scb:active{transform:scale(.98)}
.bento{display:grid;grid-template-columns:repeat(var(--cols,1),minmax(0,1fr));gap:16px;align-items:start}
.bcol{display:flex;flex-direction:column;gap:16px;min-width:0}
.bwide{margin-top:16px}
/* matrix home: every tile is the same size and sits on a grid */
.mxs{display:grid;gap:16px;margin-bottom:16px;min-width:0}
.mxs{--mxt:repeat(auto-fill,minmax(calc(176px*var(--z,1)*var(--mxk,1)),1fr))}
.mxs.g{grid-template-columns:var(--mxt);grid-auto-rows:calc(142px*var(--z,1)*var(--mxk,1))}
.mxs.b .bc{zoom:1}.mxs.b .bc.hbt:not(.h3b){background:none;border:0;padding:0;box-shadow:none;backdrop-filter:none}.mxs.b .scg{grid-template-columns:var(--mxt)!important;gap:16px;max-height:none;overflow:visible}.mxs.b .scn .cap{margin-bottom:10px}
.mxs.k{grid-template-columns:repeat(auto-fill,minmax(calc(340px*var(--z,1)),1fr));align-items:start}
.mxs.b{display:block}
.ptg.scq{grid-template-columns:repeat(var(--mxn,2),minmax(0,1fr))}
.ptg.scq .ptl{aspect-ratio:auto;height:54px;flex-direction:row;align-items:center;justify-content:flex-start;gap:10px;padding:0 12px}
.ptg.scq .ptl i{flex:none;padding:0;display:grid;place-items:center;width:26px;height:26px;font-size:24px}
.ptg.scq .ptl i svg{width:100%;height:100%}.ptg.scq .ptl span{padding:0;flex:1;min-width:0;font-size:14px}
.mxs.g.mcd{grid-auto-rows:calc(325px*var(--mxk,1)*var(--mxz,1));zoom:var(--z,1)}.mxs.mcd .hbt .clk2{font-size:54px}
.mxs.mcd>.bc{zoom:var(--mxz,1);height:100%;min-height:0;overflow:auto;scrollbar-width:none;grid-column:auto}.mxs.mcd>.bc::-webkit-scrollbar{display:none}
.mxs.mcd>.bc.mxc{overflow:hidden}.mxs.mcd>.bc.wide{grid-column:auto}
.mxs.mcd>.bc[data-sk]{background:linear-gradient(160deg,color-mix(in srgb,var(--sc,#8d9ab8) 16%,var(--tc)) 0%,var(--tc) 62%);border-color:color-mix(in srgb,var(--sc,#8d9ab8) 28%,var(--tbd))}
.mxs.mcd>.bc[data-sk] .bh>span:first-child{color:color-mix(in srgb,var(--sc,#8d9ab8) 62%,#fff);font-weight:700}
.mxs.mcd>.bc.hbt{background:linear-gradient(160deg,color-mix(in srgb,#e8c98f 12%,var(--tc)) 0%,var(--tc) 62%)}
.mxs.mcd .hbt .ckr{flex-direction:column;align-items:flex-start;gap:6px}.mxs.mcd .hbt .ckr .clk2{font-size:68px;line-height:1}.mxs.mcd .hbt .ckd .dt{font-size:17px;opacity:.9}.mxs.mcd .hbt .ckd .wx{font-size:15px}.mxs.mcd>.hbt:not(.h3b){justify-content:center}
.mxs.mcd .scb{padding:14px 12px;font-size:15px}
.mxs.mcd .scn{display:flex;flex-direction:column;height:100%;min-height:0}.mxs.mcd .scg{flex:1;min-height:0;max-height:none;margin-top:10px;align-content:start}
.mxs.mcd .md{display:grid;grid-template-columns:56px minmax(0,1fr);gap:8px 14px;align-items:center}
.mxs.mcd .art{width:56px;height:56px}.mxs.mcd .mt{min-width:0}.mxs.mcd .mt .tt{font-size:22px}
.mxs.mcd .mc{grid-column:1/-1;justify-content:center;gap:22px}.mxs.mcd .vol{grid-column:1/-1;flex:none;min-width:0}
.dvh{display:flex;align-items:center;justify-content:space-between;margin:22px 4px 10px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:var(--mu);font-weight:600}.dvh small{font-size:12px;letter-spacing:0;color:var(--mu);font-weight:500;text-transform:none}.dvh button{background:none;border:0;color:var(--ac);font-size:13px;letter-spacing:.3px;text-transform:none;font-weight:600;padding:2px 4px}
.mxs.g.dvg{margin-bottom:6px}
.mxmore{position:relative;z-index:2;align-self:flex-start;margin-top:4px;padding:3px 10px;border-radius:999px;border:1px solid color-mix(in srgb,var(--c) 45%,transparent);background:color-mix(in srgb,var(--c) 14%,transparent);color:var(--c);font-size:calc(11px*var(--z,1));font-weight:600}
.chips.dvc{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.chips.dvc .scb{width:auto;flex:none;padding:8px 16px;min-height:0;border-radius:999px}.chips.dvc .scb i{display:none}.chips.dvc .scb.on{background:var(--ac);color:#10131c;border-color:var(--ac)}
.mxc.dvn .mxv{font-size:calc(19px*var(--z,1)*var(--mxk,1));white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.2;letter-spacing:-.1px}
.mxc.dvn .mxn{color:var(--c);font-weight:700;opacity:1}.mxc.dvn:not(.on) .mxn{color:var(--mu)}
.mxs.dvg .mxl{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.bc.mxc.off{opacity:.55}.dsl{max-height:60vh;overflow:auto}.dsc{margin:0 0 12px}.dsc:last-child{margin-bottom:0}
.abody.mxr{grid-template-columns:var(--mxt);grid-auto-rows:calc(345px*var(--mxk,1)*var(--mxz,1));align-items:stretch;grid-auto-flow:row;zoom:var(--z,1)}
.abody.mxr>.bc,.abody.mxr>.tile{zoom:var(--mxz,1);height:100%;min-height:0;overflow:auto;scrollbar-width:none;grid-column:auto;grid-row:auto}.abody.mxr>.bc::-webkit-scrollbar{display:none}
.abody.mxr .cl{margin-top:auto;margin-bottom:auto}.abody.mxr .bc .grid,.abody.mxr .shg{grid-template-columns:minmax(0,1fr)}.abody.mxr>.tile.add{min-height:0}
.mxs.mcd .cam1{padding:8px}.mxs.mcd .cam1 .cvw{height:100%;aspect-ratio:auto}
.mxs.mcd .wrow{margin:2px 0}.mxs.mcd .sbig{font-size:60px}
.mxs.g.mxp{margin-bottom:6px;gap:9px;grid-auto-rows:calc(118px*var(--z,1)*var(--mxk,1))}
.mxs.g.dbd{gap:12px;grid-template-columns:var(--mxt);grid-auto-rows:calc(62px*var(--mxk,1));grid-auto-flow:dense;zoom:var(--z,1)}
.mxs.dbd>.bc{zoom:1;height:100%;min-height:0}
.dbt{padding:7px 12px;border-radius:18px;gap:8px;justify-content:center;overflow:hidden}
.dbt.d1{grid-row:span 1}.dbt.dl,.dbt.dc,.dbt.dm{grid-row:span 2}.dbt.dk{grid-row:span 3}.dbt.dv{grid-row:span 2;grid-column:span 2;padding:0}.dbt.dbw{grid-column:span 2;grid-row:span 3;justify-content:space-between}.dbt.dbw.nw{grid-row:span 2;justify-content:center}
.dbt.dba{cursor:pointer;border-style:dashed}.dbt.off{opacity:.55}
.dbh{display:flex;align-items:center;gap:10px;min-width:0;cursor:pointer}
.dbi{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;flex:none;background:rgba(255,255,255,.09);color:var(--mu);font-style:normal;font-size:20px}.dbi svg{width:20px;height:20px}
.dbt.on .dbi{background:color-mix(in srgb,var(--c) 26%,transparent);color:var(--c)}
.dbn{display:flex;flex-direction:column;min-width:0;flex:1;line-height:1.25}.dbn b{font-size:14px;font-weight:600;line-height:1.15;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;word-break:break-word}.dbn small{font-size:12px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dbt.on .dbn small{color:color-mix(in srgb,var(--c) 70%,var(--tx))}
.dbt.warn .dbi,.dbt.warn .dbn small{color:var(--warn)}.dbt.bad .dbi,.dbt.bad .dbn small{color:var(--bad)}
.dbs{position:relative;height:30px;border-radius:12px;background:rgba(255,255,255,.12);overflow:hidden;--v:0%;flex:none}
.dbs::before{content:"";position:absolute;inset:0 auto 0 0;width:var(--v);background:var(--c)}
.dbs.str::before{background:repeating-linear-gradient(90deg,var(--c) 0 5px,color-mix(in srgb,var(--c) 68%,#000) 5px 8px)}
.dbs::after{content:"";position:absolute;top:7px;bottom:7px;left:calc(var(--v) - 9px);width:3px;border-radius:2px;background:rgba(255,255,255,.95);box-shadow:0 0 4px rgba(0,0,0,.35)}
.dbs input{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;cursor:pointer;z-index:2}
.dbb{display:flex;gap:8px;flex:none}.dbb button{flex:1;height:30px;border-radius:10px;border:0;background:rgba(255,255,255,.1);color:var(--tx);font:inherit;font-size:15px;cursor:pointer;display:grid;place-items:center;padding:0}.dbb button svg{width:16px;height:16px}.dbb button:active{transform:scale(.96)}
.dbb button.pw.on,.dbt.on .dbb button.pp{background:var(--c);color:#10131c}
.dkh{justify-content:center}.dkh b{font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dkg{position:relative;flex:1;min-height:0;display:grid;place-items:center}.dkg svg{height:100%;max-height:110px;aspect-ratio:1}
.dkg circle{fill:none;stroke-width:9;stroke-linecap:round}.dtr{stroke:rgba(255,255,255,.12)}.dvl{stroke:var(--dc)}
.dkc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.15;pointer-events:none}.dkc small{font-size:11px;color:var(--dc);font-weight:600}.dkc b{font-size:26px;font-weight:600}.dkc b sup{font-size:12px;vertical-align:top}.dkc span{font-size:11px;color:var(--mu)}
.dbt.dv img.cam{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;margin:0;border-radius:0;aspect-ratio:auto;pointer-events:none}
.dvn{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:space-between;padding:10px 12px;background:linear-gradient(180deg,transparent 45%,rgba(8,10,18,.8));cursor:pointer}.dvn b{font-size:14px}
.dcr{display:flex;flex-direction:column;align-items:flex-end;gap:8px}.dcs,.dct{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.dcr .dcs input,.dcr .dcs select{width:142px!important;min-width:0;flex:none;max-width:142px}
.dbsh{display:flex;flex-direction:column;gap:10px}.dbsh .dsc{margin:0}.dbsh .dbt{min-height:62px}.dbsh .dbt.dl,.dbsh .dbt.dc,.dbsh .dbt.dm{min-height:92px}.dbsh .dbt.dc{min-height:130px}.dbsh .dbt.dk{min-height:230px}.dbsh .dbt.dv{min-height:190px}.dbsh .dbt.dv .dvn{position:absolute}.dbsh .dbt .dbh:not([data-act]){cursor:default}
.dbr .mxs.k{margin-top:4px}
.thm{display:flex;flex-direction:column;gap:12px;padding:16px 16px 14px}
.thh{display:flex;align-items:center;gap:10px}.thn{display:flex;flex-direction:column;flex:1;min-width:0}.thn b{font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.thn small{font-size:12px;color:var(--dc)}
.thh{gap:8px}.thp.the2{background:transparent;opacity:.55;margin-left:auto}.thp.the2:hover{opacity:1}.thh .thn{margin-right:0}.thp.the2+.thp{margin-left:0}
.cdl{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:6px}.cdl small{font-size:11px;color:var(--mu)}.cdl input,.cdl select{width:auto;min-width:0}.cdl .cde{width:150px}.cdl .cdv{width:80px}
.ktg{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px;margin:6px 0 14px}.kte{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.kte input{width:132px!important;min-width:0;flex:none}.kte select{width:auto!important;max-width:170px;flex:none}.kte input.kn{width:72px!important}.kte em{font-style:normal;font-size:11px;color:var(--mu)}
.card.sc{display:block;padding:18px;text-transform:none}.sc .st{text-transform:none}.sr button.sk{background:rgba(255,255,255,.1);color:var(--tx);border:0;border-radius:10px}.sc .seg button:disabled,.sr button:disabled{opacity:.4}
.sc .sch0{display:flex;gap:12px;align-items:center;margin-bottom:10px}.sc .st.ok{color:#34c98b}.sc .st.warn{color:#ffb04a}.sc .st.bad{color:#ff6b6b}.sc.bad{box-shadow:0 0 0 1px rgba(255,107,107,.55),0 0 28px rgba(255,107,107,.18)}
.sal{margin:8px 0}.sar,.sr{display:flex;align-items:center;gap:10px;justify-content:space-between;margin:6px 0}.sr .sn,.sar .sn{font-weight:600}.ss{font-size:12px;color:var(--mu)}.ss.w{color:#ffb04a}.ss.b{color:#ff6b6b}.sr button.sk{flex:none;padding:6px 14px}.sal .seg{width:100%}
.sgh{display:flex;justify-content:space-between;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--mu);margin:14px 0 6px}.sgh .w{color:#ffb04a}
.scc{display:flex;flex-wrap:wrap;gap:6px}.scc .sch{display:flex;flex-direction:column;align-items:flex-start;gap:0;padding:6px 12px;border-radius:12px;border:0;background:rgba(255,255,255,.07);color:var(--tx);font:inherit;font-size:13px;cursor:pointer}.scc .sch small{font-size:11px;color:var(--mu)}.scc .sch.w{background:rgba(255,176,74,.2)}.scc .sch.w small{color:#ffc678}.scc .sch.b{background:rgba(255,107,107,.25)}
.sev{display:flex;justify-content:space-between;gap:10px;font-size:13px;padding:3px 0;border-top:1px solid rgba(255,255,255,.05)}.sev small{color:var(--mu);white-space:nowrap}.sab{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 12px}.sab .sbtn{flex:0 0 auto;padding:10px 16px;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.08);color:var(--tx,#fff);font:inherit;font-size:13px;font-weight:600;cursor:pointer}.sab .sbtn:hover{background:rgba(255,255,255,.14)}.sab .sbtn[disabled]{opacity:.4;cursor:default}.sab input{flex:1 1 160px}.secw{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:16px;align-items:start;margin:0 0 6px}
.spv{text-align:center;font-size:26px;letter-spacing:.3em;min-height:38px;margin:6px 0}.spk{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:6px 0 12px}.spk button{padding:14px 0;font-size:20px}
.secparts{display:grid;grid-template-columns:1fr 1fr;gap:6px}.secpt{display:flex;gap:8px;align-items:center;font-size:14px}.secpt input{width:auto!important}
.sr .sw{flex:none}.sr .seg{flex:none;width:auto}.sadd{padding:4px 12px;border:0;border-radius:10px;background:rgba(255,255,255,.1);color:var(--tx);font:inherit;font-size:11px;text-transform:none;letter-spacing:0;cursor:pointer}.sch.sx{display:inline-flex;flex-direction:row;align-items:center;gap:8px;padding:5px 6px 5px 12px;border-radius:12px;background:rgba(255,255,255,.07)}.sch.sx button{border:0;background:transparent;color:var(--mu);cursor:pointer;padding:0 6px;font-size:13px}.scg{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px}.scg .cvw{position:relative;aspect-ratio:16/10;border-radius:12px;overflow:hidden;background:#0b0f18;cursor:pointer}.scg .cvw img{width:100%;height:100%;object-fit:cover}.scg .cvw .cn{position:absolute;left:8px;bottom:6px;font-size:12px;text-shadow:0 1px 4px #000}
.thp{width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:var(--tx);display:grid;place-items:center;padding:0;cursor:pointer;flex:none}.thp svg{width:18px;height:18px}.thp.on{background:var(--dc);color:#10131c}
.thb{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.thd{position:relative;width:132px;height:132px;flex:none}.thd svg{width:100%;height:100%}.thd circle{fill:none;stroke-width:9;stroke-linecap:round}.thd .dvl{stroke:var(--dc)}.thd .dtg{stroke:#fff;stroke-width:13;stroke-linecap:butt}
.thc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.15;pointer-events:none}.thc small{font-size:11px;color:var(--dc);font-weight:600}.thc b{font-size:32px;font-weight:600}.thc b sup{font-size:14px;vertical-align:top}.thc span{font-size:11px;color:var(--mu)}
.thy{display:flex;flex-direction:column;gap:10px;flex:1;min-width:130px}
.ths{display:flex;flex-direction:column;gap:4px}.ths small{font-size:11px;color:var(--mu);text-transform:uppercase;letter-spacing:.8px}.ths>div{display:flex;align-items:center;gap:10px}.ths b{font-size:22px;font-weight:600;min-width:64px;text-align:center}
.ths button{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.08);color:var(--tx);font:inherit;font-size:20px;line-height:1;cursor:pointer;padding:0}.ths button:active{transform:scale(.93)}
.thf{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.thx{font-size:11px;padding:3px 10px;border-radius:999px;background:rgba(255,255,255,.08);color:var(--mu)}.thx.vo{background:rgba(255,185,110,.22);color:#ffc994}.thx.w{background:rgba(255,138,61,.2);color:#ffb27a}
.thsp{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 10px}.thsp .ths{flex:1 1 130px}.thx.tb{border:0;font:inherit;font-size:11px;cursor:pointer;color:var(--tx)}.thx.tb.on{background:var(--ac,#e8c98f);color:#1a1408}
.the{display:flex;flex-wrap:nowrap;gap:8px;align-items:center}.the input{width:230px;min-width:0}.the em{font-style:normal;font-size:11px;color:var(--mu)}.the em.bad{color:#ff8a8a}
.thg{display:flex;flex-direction:column;gap:6px}.thg>small{font-size:11px;color:var(--mu);text-transform:uppercase;letter-spacing:.8px}
.thr{display:flex;flex-wrap:wrap;gap:6px}.thr button{padding:7px 12px;border-radius:999px;border:1px solid var(--bd);background:rgba(255,255,255,.07);color:var(--tx);font:inherit;font-size:13px;cursor:pointer}.thr button.on{background:var(--dc);color:#10131c;border-color:transparent;font-weight:600}
.dbw .dw1{display:flex;align-items:center;gap:12px}.dwi{width:44px;height:44px;color:#ffd166;flex:none;font-style:normal}.dwi svg{width:100%;height:100%}.dwc{display:flex;flex-direction:column;flex:1;min-width:0}.dwc b{font-size:19px;font-weight:600}.dwc small{font-size:12px;color:var(--mu)}.dwc small svg{width:11px;height:11px;vertical-align:-1px}
.dwt{font-size:34px;font-weight:600;line-height:1}.dwt sup{font-size:15px;vertical-align:top}
.dwk{display:flex;align-items:baseline;gap:12px}.dwk .clk2{font-size:40px;line-height:1;font-weight:600;margin:0}.dwk small{color:var(--mu);font-size:13px}
.dwf{display:flex;justify-content:space-between;gap:6px}.dwf>div{display:flex;flex-direction:column;align-items:center;gap:3px;flex:1;font-size:12px}.dwf span{color:var(--mu)}.dwf i{width:22px;height:22px;font-style:normal;color:var(--tx)}.dwf i svg{width:100%;height:100%}.dwf b{font-weight:600}
:host([data-dev="phone"]) .mxs.g{gap:9px}:host([data-dev="phone"]) .bc.mxc{padding:12px 13px}:host([data-dev="phone"]) .mxv{font-size:calc(23px*var(--z,1)*var(--mxk,1))}:host([data-dev="phone"]) .mxc .clk2{font-size:calc(26px*var(--z,1)*var(--mxk,1))}
.bc.mxc>.mxt,.bc.mxc>.mxb{position:relative;z-index:1}
.bc.mxc.hasbg{background:#0b0e16}.bc.mxc .cam.mxbg{position:absolute;inset:0;width:100%;height:100%;margin:0;border-radius:0;aspect-ratio:auto;object-fit:cover;opacity:.42;z-index:0;pointer-events:none;cursor:inherit}
.bc.mxc.hasbg::before{content:"";position:absolute;inset:0;z-index:0;background:linear-gradient(180deg,rgba(8,10,18,.12) 0%,rgba(8,10,18,.82) 100%);pointer-events:none}
.bc.mxc.hasbg .mxv,.bc.mxc.hasbg .mxn,.bc.mxc.hasbg .mxl{text-shadow:0 1px 8px rgba(0,0,0,.7)}
.mxq2{display:inline-flex;gap:6px}
.mxq{width:calc(32px*var(--z,1)*var(--mxk,1));height:calc(32px*var(--z,1)*var(--mxk,1));border-radius:50%;border:1px solid color-mix(in srgb,var(--c) 45%,transparent);background:color-mix(in srgb,var(--c) 16%,transparent);color:var(--c);display:inline-grid;place-items:center;padding:0;font:inherit;font-size:calc(17px*var(--z,1)*var(--mxk,1));line-height:1;cursor:pointer;flex:none}
.mxq svg{width:50%;height:50%}.mxq:active{transform:scale(.92)}.mxc.on .mxq{background:var(--c);color:#10131c}
.bc.mxc{zoom:1;padding:calc(14px*var(--z,1)*var(--mxk,1)) calc(16px*var(--z,1)*var(--mxk,1));justify-content:space-between;overflow:hidden;cursor:pointer;transition:transform .15s,border-color .2s,box-shadow .2s;--c:#8d9ab8}
.bc.mxc:hover{transform:translateY(-2px)}
.bc.mxc.on{border-color:color-mix(in srgb,var(--c) 55%,transparent);box-shadow:0 0 0 1px color-mix(in srgb,var(--c) 30%,transparent),0 10px 30px -14px var(--c)}
.bc.mxc.warn{border-color:var(--wn,#f5a623)}.bc.mxc.bad{border-color:var(--er,#ff5d5d)}.bc.mxc.ringing{border-color:var(--ok)}
.mxt{display:flex;align-items:center;justify-content:space-between;gap:8px}
.mxi{width:calc(38px*var(--z,1)*var(--mxk,1));height:calc(38px*var(--z,1)*var(--mxk,1));border-radius:12px;display:grid;place-items:center;background:rgba(255,255,255,.08);background:color-mix(in srgb,var(--c) 22%,transparent);color:var(--c);flex:none;font-style:normal}
.mxi svg{width:55%;height:55%}.mxi .si{width:55%;height:55%}
.mxc.on .mxi{background:var(--c);color:#10131c}
.mxb{display:flex;flex-direction:column;min-width:0;gap:1px}
.mxv{font-size:calc(26px*var(--z,1)*var(--mxk,1));font-weight:700;line-height:1.1;letter-spacing:-.4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mxn{font-size:calc(14px*var(--z,1)*var(--mxk,1));font-weight:600;opacity:.92;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mxl{font-size:calc(12px*var(--z,1)*var(--mxk,1));color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mxc .clk2{font-size:calc(32px*var(--z,1)*var(--mxk,1));line-height:1.05;font-weight:700;margin:0;padding:0}
.mxc .mxwx{display:inline-flex;align-items:center;gap:6px;font-size:calc(13px*var(--z,1)*var(--mxk,1));color:var(--mu)}.mxc .mxwx svg{width:1.3em;height:1.3em}
.mxdot{width:10px;height:10px;border-radius:50%;background:var(--mu);opacity:.5}.mxc.on .mxdot{background:var(--c);opacity:1;box-shadow:0 0 10px var(--c)}.mxc.warn .mxdot{background:var(--wn,#f5a623);opacity:1}.mxc.bad .mxdot{background:var(--er,#ff5d5d);opacity:1}
.mxc .sw{margin:0}.bc.mxadd{background:none;border-style:dashed;--c:#8d9ab8}.bc.mxadd .mxi{font-size:22px;font-weight:300}
.bc.cam1{padding:8px}
.cam1 .cvw{aspect-ratio:16/9;min-height:0;flex:none}
.wallpage{max-width:none;padding-top:0;padding-bottom:20px}
.wallg{display:grid;width:100%}
.wallg .wt{min-height:0;height:100%;border-radius:12px}
.wallg .wt .wo{font-size:13px;color:#8b7d6c}
.wallg.sm .wt .cn{font-size:10px;left:7px;top:6px}.wallg.sm .wt .live{font-size:9px;right:7px;top:6px}
.wallg .wt img.wallx{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;margin:0}
.scb{width:100%}
.cvw .tsnd{position:absolute;left:10px;bottom:10px;z-index:3;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;padding:0;border:1px solid rgba(255,255,255,.35);background:rgba(8,12,20,.6);color:#fff;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);cursor:pointer}.cvw .tsnd .si{width:20px;height:20px}.cvw .tsnd.on{background:#e8c98a;color:#141c2e;border-color:#e8c98a}.cvw .hav{position:absolute;inset:0;width:100%;height:100%;border-radius:0}.cvw .xp{position:absolute;right:12px;bottom:8px;z-index:1;font-size:18px;text-shadow:0 1px 4px #000a;opacity:.9}
.bc{background:var(--tc);border:1px solid var(--tbd);border-radius:20px;padding:20px 22px 20px;position:relative;min-width:0;display:flex;flex-direction:column}
.bc.wide{grid-column:1/-1}
.bh{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;font-size:11px;letter-spacing:2px;text-transform:uppercase;font-weight:600;color:#aeb8cc;cursor:pointer}
.bh .bs{letter-spacing:0;text-transform:none;font-weight:500;font-size:13px;color:#c3cbdb;display:flex;align-items:center;gap:6px}.bh .si{font-size:17px}
.rw{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:5px 0;font-size:15px;min-height:36px}
.rw .nmx{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#dde2ec}
.rw .rr{display:flex;align-items:center;gap:14px;flex:none}.rw .mu{color:#b7c0d1;font-size:14px}
.rw .v{font-weight:600;color:#fff;text-align:right}.rw .v.w{color:var(--warn)}.rw .v.b{color:var(--bad)}
.st2{font-family:var(--serif);font-size:34px;display:flex;align-items:center;gap:12px;margin:0 0 12px;line-height:1.1}
.sd{width:14px;height:14px;border-radius:50%;background:var(--ok);box-shadow:0 0 0 4px rgba(95,211,154,.18);flex:none}.sd.w{background:var(--warn);box-shadow:0 0 0 4px rgba(240,179,90,.2)}.sd.b{background:var(--bad);box-shadow:0 0 0 4px rgba(255,107,107,.22)}
.seg{display:flex;background:rgba(0,0,0,.30);border:1px solid var(--bd);border-radius:12px;padding:4px;margin-top:auto}
.seg button{flex:1;padding:11px 0;border:0;background:none;border-radius:9px;font-weight:600;font-size:14px;color:#dfe4ee}
.seg button.on{background:#f1efec;color:#12151c}
.bc>.rows{margin-bottom:12px}
.cvw{position:relative;border-radius:14px;overflow:hidden;flex:1 1 auto;min-height:190px;background:linear-gradient(135deg,#2b2016,#14100c);cursor:pointer;display:grid;place-items:center;color:#8b7d6c}
.cvw img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cvw .cn{position:absolute;left:12px;top:10px;font-size:12px;font-weight:600;text-shadow:0 1px 4px #000a;z-index:1}
.cvw .live{position:absolute;right:12px;top:10px;z-index:1;text-shadow:0 1px 4px #000a}
.live{display:inline-flex;gap:6px;align-items:center;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase}.live::before{content:"";width:7px;height:7px;border-radius:50%;background:#ff5d5d}
.cb{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.wb,.ob{padding:13px 10px;border-radius:9px;font-weight:600;font-size:14px;border:1px solid rgba(255,255,255,.28);background:none;color:#fff}.wb{background:#f1efec;color:#12151c;border-color:#f1efec}
.cl{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-top:auto;padding-top:10px}
.sbig{font-family:var(--serif);font-size:68px;line-height:.9;font-weight:400}.sbig sup{font-size:.5em;vertical-align:.75em;margin-left:2px}
.cap2{font-size:13px;color:#c3cbdb;margin-top:8px}
.rb2{width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:none;font-size:22px;line-height:1;padding:0;display:grid;place-items:center;flex:none}.rb2:active{background:var(--ac);color:#000}
.rbs{display:flex;gap:12px}
.md{display:flex;align-items:center;gap:20px;flex-wrap:wrap}
.art{width:68px;height:68px;border-radius:9px;background:rgba(255,255,255,.1);display:grid;place-items:center;font-size:28px;color:var(--ac);flex:none;overflow:hidden}.art img{width:100%;height:100%;object-fit:cover}
.mt{flex:1 1 200px;min-width:0}.mt .pc{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#aeb8cc;font-weight:600}
.mt .tt{font-family:var(--serif);font-size:30px;line-height:1.1;margin-top:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mt .ar{color:#b7c0d1;font-size:14px;margin-top:2px}
.mc{display:flex;align-items:center;gap:14px}.mc button{background:none;border:0;padding:6px;font-size:22px;color:#e6eaf2;display:grid;place-items:center}
.mc button.pp{width:54px;height:54px;border-radius:50%;background:#f1efec;color:#12151c;padding:0;font-size:22px}
.vol{display:flex;align-items:center;gap:10px;flex:1 1 150px;min-width:130px;color:#b7c0d1;font-size:16px}
/* ===== window / shutter / curtain cards ===== */
.win{position:relative;width:104px;aspect-ratio:3/4;flex:none;border-radius:10px;overflow:hidden;background:linear-gradient(180deg,#6fa8d8 0%,#bfdcf0 58%,#f3dcae 100%);box-shadow:0 10px 22px rgba(0,0,0,.38);touch-action:none;-webkit-user-select:none;user-select:none}
.win.cd{cursor:ns-resize}.win.cd.k-curtain{cursor:ew-resize}
.win .wg{position:absolute;inset:0;background:radial-gradient(circle at 72% 26%,#fff6c7 0 13%,rgba(255,246,199,0) 14%),radial-gradient(ellipse at 30% 105%,rgba(255,255,255,.35),transparent 60%)}
.win::before{content:"";position:absolute;left:50%;top:0;bottom:0;width:4px;margin-left:-2px;background:#aeb3bf;z-index:1}
.win::after{content:"";position:absolute;left:0;right:0;top:46%;height:4px;background:#aeb3bf;z-index:1}
.win.night{background:linear-gradient(180deg,#0f1a3a 0%,#1e2f5c 60%,#31407a 100%)}
.win.night .wg{background:radial-gradient(circle at 72% 26%,#f4f1dc 0 9%,rgba(244,241,220,0) 10%),radial-gradient(circle at 20% 20%,#fff 0 1.5%,transparent 2%),radial-gradient(circle at 40% 45%,#fff 0 1.2%,transparent 2%),radial-gradient(circle at 12% 60%,#fff 0 1.2%,transparent 2%)}
.win .wc,.win .wl,.win .wr{position:absolute;z-index:2;transition:height .55s cubic-bezier(.3,.7,.2,1),width .55s cubic-bezier(.3,.7,.2,1)}
.win .wc{left:0;right:0;top:0;height:calc((100 - var(--p)) * 1%);background:repeating-linear-gradient(180deg,#e3e5ea 0 5px,#a4a8b3 5px 7px);border-bottom:4px solid #6e727e;box-shadow:0 8px 12px rgba(0,0,0,.35)}
.win.k-curtain .wc,.win.k-awning .wl,.win.k-awning .wr,.win.k-slats .wl,.win.k-slats .wr{display:none}
.win.k-curtain .wl,.win.k-curtain .wr{top:0;bottom:0;width:calc(13% + (100 - var(--p)) * .37%);background:repeating-linear-gradient(90deg,#d7c4ab 0 7px,#a8957c 7px 14px);box-shadow:inset -6px 0 10px rgba(0,0,0,.25)}
.win.k-curtain .wl{left:0}.win.k-curtain .wr{right:0;box-shadow:inset 6px 0 10px rgba(0,0,0,.25)}
.win.k-awning .wc{background:repeating-linear-gradient(90deg,#e8554e 0 12px,#f6f1ec 12px 24px);height:calc(14% + (100 - var(--p)) * .5%);border-bottom:0;border-radius:0 0 14px 14px;box-shadow:0 10px 14px rgba(0,0,0,.3)}
.win .wf{position:absolute;inset:0;border-radius:10px;box-shadow:inset 0 0 0 3px #dfe2e8,inset 0 0 0 5px #8b909c;z-index:4;pointer-events:none}
.win.mvg .wc,.win.mvg .wl,.win.mvg .wr{transition-duration:2.4s;transition-timing-function:linear}
.win.mini{width:100%;max-width:92px}
.wrow{display:flex;gap:12px;justify-content:space-around;margin:6px 0 4px}
.wm{display:flex;flex-direction:column;align-items:center;gap:6px;flex:1;min-width:0}
.wm .wn{font-size:12px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.wm .wp{font-weight:600;font-size:13px}
.shg{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px;margin-top:6px}
.shc{display:flex;gap:18px;align-items:center;padding:16px}
.shc .shr{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.shc .nm{font-size:16px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.shc .st{font-size:12px;color:var(--mu)}
.shc .bigs{font-size:44px}.shc .bigs small{display:inline;font-size:13px;margin-left:6px}
.pre{display:flex;gap:5px;flex-wrap:wrap;margin-top:2px}
.pre button{padding:5px 9px;border-radius:999px;border:1px solid var(--bd);background:rgba(255,255,255,.05);font-size:11.5px;font-weight:500}
.pre button.on{background:var(--ac);color:#12151c;border-color:var(--ac)}.pre button:active{background:var(--ac);color:#000}
.shb{display:flex;gap:10px;margin-top:6px}
.shb button{width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.06);padding:0;display:grid;place-items:center;font-size:15px}
.shb button:active{background:var(--ac);color:#000}
.shc .tlt{margin-top:8px}.shc .tlt .lbl{margin-bottom:2px}
.shv{width:62px;height:70px;border:1px solid rgba(255,255,255,.35);border-radius:6px;overflow:hidden;flex:none;background:rgba(255,255,255,.04)}
.shv i{display:block;background:repeating-linear-gradient(#8f8f93 0 4px,#4f5157 4px 7px);transition:height .3s}
.bigs{font-family:var(--serif);font-size:48px;line-height:1;font-weight:400}.bigs small{display:block;font-family:inherit;font-size:14px;color:#c3cbdb;margin-top:6px}
.cen{display:flex;align-items:flex-start;gap:18px}
.btn3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:auto;padding-top:14px}
.btn3.two{grid-template-columns:repeat(2,1fr)}
.btn3 button{padding:12px 6px;border-radius:8px;border:1px solid rgba(255,255,255,.28);background:none;font-size:14px;font-weight:500}.btn3 button:active{background:var(--ac);color:#000}
.cnt{font-family:var(--serif);font-size:56px;line-height:1}
/* ===== common cards (service pages / custom cards) ===== */
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(250px * var(--tm,1)),1fr));gap:16px}
/* tile size (Settings): everything inside a tile or card is scaled by --z */
.bc,.grid>.kw,.grid>.cw,.grid>.tile,.grid>.card,.abody>.kw,.abody>.cw,.abody>.tile,.abody>.card{zoom:var(--z,1)}
.bc .kw,.bc .cw,.bc .tile,.bc .card{zoom:1}
.tile,.card{position:relative;background:var(--tc);border:1px solid var(--tbd);border-radius:18px;padding:18px}
.tile{cursor:pointer;min-height:120px;display:flex;flex-direction:column;justify-content:space-between}
.tile:active{transform:scale(.98)}
.bdg{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-size:22px;flex:none;background:color-mix(in srgb,var(--c) 16%,transparent);color:var(--c);transition:.2s}
.card.on .bdg{background:var(--c);color:#10131c}
.num{font-size:38px;font-weight:300;line-height:1.05}.nm{font-weight:500;font-size:16px}
.card.on{border-color:rgba(232,201,143,.38)}
.row{display:flex;align-items:center;gap:14px}.grow{flex:1;min-width:0}
.st{color:var(--mu);font-size:13px;margin-top:2px;text-transform:capitalize}
.btns{display:flex;gap:8px;margin-top:14px}
.btns button{flex:1;background:rgba(255,255,255,.09);border:0;border-radius:12px;padding:11px;min-width:44px;transition:.15s}
.btns button:active{background:var(--ac);color:#000}
input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:20px;background:transparent;margin:0;outline:0}
input[type=range]::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:rgba(255,255,255,.2)}
input[type=range]::-moz-range-track{height:4px;border-radius:2px;background:rgba(255,255,255,.2)}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;margin-top:-8px;border-radius:50%;background:var(--ac);border:2px solid #14110c;box-shadow:0 1px 6px #0008}
input[type=range]::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:var(--ac);border:2px solid #14110c}
.card input[type=range]{margin-top:14px}
.sw{width:46px;height:28px;border-radius:14px;background:#4b505b;position:relative;border:0;flex:none;transition:.2s;padding:0}
.sw::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#d7dae1;transition:.2s}
.sw.on{background:var(--ac)}.sw.on::after{left:21px;background:#15120d}
.big{font-size:44px;font-weight:200;margin-top:10px}
img.cam{width:100%;border-radius:14px;margin-top:12px;background:#000;aspect-ratio:16/9;object-fit:cover;cursor:pointer}
.cvw img.cam{margin:0;border-radius:0;aspect-ratio:auto}
.tabs{display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap}.tabs button{display:flex;gap:7px;align-items:center;background:rgba(255,255,255,.07);border:1px solid var(--bd);border-radius:10px;padding:9px 18px}.tabs button.act{background:#f1efec;color:#12151c;border-color:#f1efec}
input[type=text],select{width:100%;background:rgba(0,0,0,.3);border:1px solid var(--bd);color:#eef2fa;border-radius:10px;padding:11px;font:inherit}
table{width:100%;border-collapse:collapse;font-size:14px}td{padding:8px 6px;border-bottom:1px solid var(--bd)}
.dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--bad);margin-right:6px}.dot.ok{background:var(--ok)}
.cw{position:relative}.cwoff>.card,.cwoff>.cw{opacity:.4}.hdn{position:absolute;left:12px;bottom:8px;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--mu);pointer-events:none}.rm.eye{right:40px}.rm.pin{right:72px}.rm.pin.on{background:var(--ac);color:#1a1408;opacity:1}.ctile{padding:10px!important}.rm{position:absolute;top:8px;right:8px;width:26px;height:26px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:12px;opacity:.55;z-index:2}.rm:hover{opacity:1;background:var(--bad)}
.tile.add{min-height:96px;border-style:dashed;background:transparent;opacity:.85;align-items:flex-start}.lvw{grid-column:span 2}
.ov{position:fixed;inset:0;background:rgba(5,8,16,.7);display:grid;place-items:center;z-index:99;padding:16px}
.kdlg{width:min(680px,100%)!important}.kdlg .srow{margin-bottom:8px}.kdlg .shd{margin-bottom:10px}.kdim{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;align-items:center}.kdim input[type=text]{width:100%}.dlg{width:min(520px,100%);background:#141c2e;border:1px solid var(--bd);border-radius:24px;padding:24px;max-height:90vh;overflow:auto}.dlg input{margin-top:4px}
textarea{width:100%;min-height:96px;background:rgba(0,0,0,.3);border:1px solid var(--bd);color:#eef2fa;border-radius:10px;padding:11px;font:13px monospace;margin-top:4px}
.err{color:var(--bad);font-size:13px;min-height:18px;margin-top:6px}.pri{background:var(--ac)!important;color:#000!important;font-weight:600}
.rh{display:flex;align-items:center;gap:12px;margin:26px 0 12px}.rh .grow{cursor:pointer}.rn{font-family:var(--serif);font-size:30px;font-weight:400}.rb{margin:0}.rb button{flex:none;padding:8px 14px;font-size:13px}
.kw{position:relative}.kw,.cw{border-radius:18px;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
.holding{animation:hold 1s linear forwards}@keyframes hold{from{box-shadow:0 0 0 0 transparent}to{box-shadow:0 0 0 5px var(--ac)}}
[data-sk],[data-k],[data-hi]{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}.dtgt{outline:3px dashed var(--ac);outline-offset:3px}[data-hz].dtgt{outline-offset:8px;border-radius:18px}
.moving{opacity:.28;outline:2px dashed var(--ac);outline-offset:-2px}
/* free placement on Home: one grid, every item has its own cell */
.mxs.fr{display:grid;column-gap:var(--fg);row-gap:0;margin-bottom:6px;grid-template-columns:var(--mxt);grid-auto-rows:var(--fp);position:relative;--fp:calc((var(--fu) + var(--fg))/2)}
.mxs.fr.dbd{--fu:calc(62px*var(--mxk,1));--fg:12px;zoom:var(--z,1)}
.mxs.fr.tl{--fu:calc(142px*var(--z,1)*var(--mxk,1));--fg:16px}
.mxs.fr>.fi{margin:0;padding:0 0 var(--fg);box-sizing:border-box;min-width:0;position:relative;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
.mxs.fr>.fi.ft{display:flex;flex-direction:column}
.mxs.fr>.fi.ft>.bc{zoom:1;flex:1;min-height:0;height:auto}
.mxs.fr>.fi.fa{align-self:start}
.mxs.fr.dbd>.fi.fa{zoom:calc(1/var(--z,1))}
.mxs.fr>.fi.k{grid-template-columns:minmax(0,1fr);gap:0}
.bc.scs{padding:14px 14px 16px}.scsh{display:flex;align-items:center;gap:8px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:var(--mu);font-weight:600;margin:0 2px 10px}.scsh i{display:grid;place-items:center;width:16px;height:16px}.scsh i svg{width:100%;height:100%}.scsh small{margin-left:auto;letter-spacing:0;font-size:12px}
.dbn small em{font-style:normal;color:var(--c);font-weight:600}.dbn small em.gw{color:#ff6b6b}.gtp{height:4px;border-radius:2px;background:rgba(255,255,255,.12);overflow:hidden;margin:auto 0 0;flex:none}.gtp i{display:block;height:100%;background:var(--c);border-radius:2px;transition:width .3s}
.dbt.gt .dbn small{white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.scg2{display:flex;flex-direction:column;min-width:0;overflow:hidden}.scg2 .scs2{flex:1;grid-auto-rows:minmax(44px,1fr)}.scg2 .scs .scb,.scg2 .scb{min-height:44px;padding:8px 12px}.dbt.dba[data-go]{cursor:pointer}.dbb button.gtb{font-size:13px;font-weight:600;white-space:nowrap}.dbb button:disabled,.mxq:disabled,.mxc .sw:disabled{opacity:.35;cursor:default}.dbt.dc .gtp+.dbb{margin-top:10px}
.scs2{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:8px;align-items:stretch}.scs .scw{display:flex}.scs .scw .scb{flex:1}.scs .scw{min-width:0}.scs .scb{padding:11px 12px;min-height:46px}.scs .scb span{white-space:normal;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.ptg.scq .ptl span{white-space:normal;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.mxs.fr.lp{--fu:0px;--fg:16px;--fp:8px;margin-bottom:0}
.mxs.fr.lp>.fi>.kw{zoom:var(--z,1)}
.fpr{grid-column:1;grid-row:1;border:2px dashed var(--ac);border-radius:18px;background:color-mix(in srgb,var(--ac) 12%,transparent);margin-bottom:var(--fg);pointer-events:none;z-index:0;box-sizing:border-box}
.gh{position:fixed;left:0;top:0;z-index:140;pointer-events:none;will-change:transform}
.gh.carry{left:50%;top:auto;bottom:150px;transform:translateX(-50%) scale(.5)!important;transform-origin:bottom center;pointer-events:none}
.hint.hc{display:flex;align-items:center;gap:12px;pointer-events:auto}.hint.hc button{background:#12151c;color:#fff;border:0;border-radius:16px;padding:6px 14px;font-weight:600}
.gh>*{transform:scale(1.04) rotate(-1.2deg);opacity:.97;margin:0!important;height:auto!important;align-self:auto}
.gh>.bc,.gh>.tile,.gh>.card,.gh>.kw>*,.gh>.cw>*{box-shadow:0 26px 60px -12px #000d,0 0 0 3px var(--ac);background:#151b29!important}
.hint{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:var(--ac);color:#000;padding:10px 18px;border-radius:24px;font-weight:600;z-index:130;white-space:nowrap}
ha-icon{--mdc-icon-size:24px;display:inline-flex}.tpl{cursor:pointer;min-height:96px}.tv{font-size:30px;font-weight:300;line-height:1.15;margin:4px 0 2px;word-break:break-word}
/* ===== rooms page ===== */
.area{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;padding:0 16px 20px;flex:1;align-content:start}
.rl{display:flex;flex-direction:column;min-width:0}
.rlist{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}
.rli{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:11px 14px;border-radius:10px;background:rgba(255,255,255,.06);border:1px solid var(--bd);color:#e3e7ef;font-size:15px;text-align:left;flex:none;white-space:nowrap}
.rli.act{background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.18)}
.rli small{color:var(--ac);font-weight:600;font-size:13px}.rli small.off{color:var(--mu)}
.rl .ft{display:none;margin-top:auto;padding-top:20px;color:#b9c2d3;font-size:13px}
.ah{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}
.ah h1{font-size:46px;margin:0}
.seg.fl{margin:0 0 14px;display:flex;flex-wrap:wrap;gap:6px;padding:0;background:none;border:0}
.seg.fl button{flex:1 1 auto;padding:9px 14px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid var(--bd);color:#dfe4ee;font-size:13px;font-weight:600;white-space:nowrap;text-align:center}
.seg.fl button.on{background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.34);color:#fff}
.auch{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 8px}.auch button{display:flex;flex-direction:column;align-items:flex-start;gap:1px;padding:7px 12px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid var(--bd);color:#dfe4ee;min-width:74px;max-width:150px}.auch button b{font-size:15px}.auch button small{font-size:11px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:130px}.auch button.on{background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.34);color:#fff}.auch button.auadd{align-items:center;justify-content:center;min-width:44px;font-size:22px;font-weight:600}
.rpv{width:84px;height:52px;border-radius:8px;object-fit:cover;background:rgba(255,255,255,.06);border:1px solid var(--bd);flex:none}
.ahb{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;flex:none}
.ob2{padding:11px 20px;border-radius:8px;border:1px solid rgba(255,255,255,.32);background:none;font-weight:600;font-size:14px;flex:none}
.chips{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin:16px 0}
.abody{display:grid;grid-template-columns:repeat(var(--abn,1),minmax(0,1fr));gap:16px;align-items:start;grid-auto-flow:row dense}
.lr{display:grid;grid-template-columns:minmax(70px,30%) minmax(0,1fr) 52px;align-items:center;gap:14px;padding:13px 0;border-top:1px solid var(--bd)}.lr:first-of-type{border-top:0}
.lr .ln{background:none;border:0;text-align:left;padding:0;font-size:15px;font-weight:500;color:#e6eaf2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lr .lp{text-align:right;font-size:14px;color:#c3cbdb}
.bc .grid{grid-template-columns:repeat(auto-fill,minmax(calc(230px * var(--tm,1)),1fr))}.bc .card{background:rgba(255,255,255,.05)}
.span2{grid-column:1/-1}
.tall{grid-row:span 2}
:host([data-dev="phone"]) .tall{grid-row:auto}

/* ===== lighting tile ===== */
.lts{display:flex;flex-direction:column;gap:16px}
.lt1{display:flex;align-items:center;justify-content:space-between;gap:12px}
.ltn{min-width:0}.ltn b{font-weight:500;font-size:15px;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ltn small{color:var(--mu);font-size:12px}
.lt input[type=range]{margin-top:10px}
.btn2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:auto;padding-top:16px}
.btn2 button{padding:11px 6px;border-radius:9px;border:1px solid rgba(255,255,255,.26);background:none;font-size:13px;font-weight:600}.btn2 button:active{background:var(--ac);color:#000}
.seg.sm{margin-top:12px;padding:3px;flex-wrap:wrap;gap:3px}.seg.sm button{flex:1 1 auto;padding:8px 12px;font-size:12px;white-space:nowrap}
/* ===== intercom ===== */
.abk{border:1px solid var(--bd);border-radius:14px;padding:8px 12px 10px;margin:8px 0}.abk .abh{display:flex;align-items:center;margin-bottom:2px}.abk input[type=time],.abk input[type=number]{color-scheme:dark;background:rgba(0,0,0,.28);color:inherit;border:1px solid var(--bd);border-radius:10px;padding:11px 12px;font:inherit}.abk input,.abk select,.abk textarea{width:100%;margin:3px 0}.abc{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 4px}.abc button{padding:8px 12px;font-size:12px;background:rgba(255,255,255,.09);border:0;border-radius:10px;color:inherit}.abc button.pri{background:var(--ac);color:#1a1408}.abk .rb2{background:rgba(255,255,255,.09);border:0;border-radius:50%;color:inherit}.abt{font-size:15px;margin:18px 0 2px;display:flex;gap:8px;align-items:baseline}
.aul{display:flex;flex-direction:column}
.aur{display:flex;align-items:center;gap:12px;padding:11px 0;border-top:1px solid var(--bd)}.aur:first-child{border-top:0}
.aur .nm2{font-size:15px;font-weight:600}.runb{width:34px;height:34px;border-radius:50%;font-size:12px;padding:0;flex:none}
.icgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:18px;align-items:start}
.icr{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px}
.icb{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px;border-radius:12px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.06);font-size:12px;font-weight:600;line-height:1.1;text-align:center;transition:transform .15s,background .2s}
.icb .si{font-size:22px}.icb:active{transform:scale(.95)}.icb.ans{background:#1fb86a;border-color:#1fb86a;color:#04170c;animation:icans 1.1s ease-in-out infinite alternate}@keyframes icans{to{box-shadow:0 0 0 6px rgba(31,184,106,.25)}}.vsay{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;padding:14px 20px 8px}.vsay .icb{flex-direction:row;padding:9px 14px;font-size:13px}.icb.cur{border-color:#3ddc84;background:rgba(61,220,132,.2);color:#9af0bf}.icb.amb{border-color:#ffb020;background:rgba(255,176,32,.2);color:#ffd27a}.icseg{display:grid;grid-template-columns:1fr 1fr;grid-column:1/-1;gap:0}.icseg.one{grid-template-columns:1fr}.icseg .icb{flex-direction:row;justify-content:center;gap:8px;padding:12px 8px}.icseg .icb.lk{border-radius:12px 0 0 12px;border-right-width:0}.icseg .icb.ul{border-radius:0 12px 12px 0}.icseg.one .icb{border-radius:12px}.vic .icseg{min-width:min(260px,100%);max-width:100%;flex:1 1 auto}.dst{display:inline-flex;align-items:center;gap:6px;font-weight:600}.dst::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--ok,#3ddc84)}.dst.open{color:#ffb020}.dst.open::before{background:#ffb020}.icb.isopen{border-color:#ffb020}
.icb.door{background:rgba(95,211,154,.16);border-color:rgba(95,211,154,.5);color:#a8f0cd}
.icb.door.armed{background:var(--warn);border-color:var(--warn);color:#1a1205;animation:armed .6s ease-in-out infinite alternate}
@keyframes armed{from{transform:scale(1)}to{transform:scale(1.04)}}
.bc.ringing{border-color:var(--ok);animation:ringg 1.1s ease-in-out infinite}
@keyframes ringg{0%,100%{box-shadow:0 0 0 0 rgba(95,211,154,.45)}50%{box-shadow:0 0 0 8px rgba(95,211,154,0)}}
.rg{color:var(--ok);font-weight:700;animation:blink 1s steps(2) infinite}@keyframes blink{50%{opacity:.35}}
.bc.icm .cvw{min-height:150px}
.bigic .cvw{min-height:340px}
.almr{display:flex;gap:10px;margin-top:14px}.almr button{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px 8px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid var(--bd);color:#eef2fa;font-size:13px;cursor:pointer;min-width:0}.almr button i{font-style:normal;display:flex}.almr button i svg{width:22px;height:22px}.almr button.on{background:#e8c98a;color:#141c2e;font-weight:600}.almr button:disabled{opacity:.5;cursor:default}.icsb{display:flex;gap:8px;margin-top:10px;width:100%}.icsb input{flex:1;min-width:0;padding:11px 12px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid var(--bd);color:#eef2fa;font-size:14px}.icsb button{flex:none;padding:0 18px;border-radius:12px}.vsay .icsb{flex-basis:100%}.g2f{width:100%;height:min(62vh,520px);border:0;border-radius:12px;background:#000;display:block}.icdlg{max-height:92vh;overflow:auto}.icdlg>.btns:last-child{position:sticky;bottom:-1px;background:#141c2e;padding:12px 0 4px;margin-top:12px;z-index:2}.icm.icg{display:flex;flex-direction:column;min-width:0;overflow:hidden}.icg .cvw{flex:1 1 auto;min-height:140px;aspect-ratio:auto}.icg .icr{flex:none}.ictalk{padding:8px 0 0}.ictk{font-size:12px;opacity:.8;padding:6px 2px}.pic{margin:0 0 12px}.pic .icm{display:block}.vic{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;padding:0 20px 6px;max-height:42%;overflow-y:auto;scrollbar-width:none}.vic .icb{flex-direction:row;gap:8px;padding:11px 20px;font-size:13px}
/* ===== scenes ===== */
.capr{display:flex;justify-content:space-between;align-items:center}
.caps{display:flex;gap:6px}
.mini{width:28px;height:28px;border-radius:8px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.06);font-size:14px;line-height:1;padding:0;color:#dfe4ee;display:grid;place-items:center}
.mini.on{background:var(--ac);color:#000;border-color:var(--ac)}
.scw{position:relative;min-width:0}
.scx{position:absolute;right:4px;top:50%;transform:translateY(-50%);width:26px;height:26px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:12px;padding:0;z-index:2}.scx.r{right:34px}
.scg{max-height:240px;overflow-y:auto;scrollbar-width:thin}
.scn .hintx{font-size:13px;color:var(--mu);line-height:1.4}
.srow2{display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid var(--bd);border-radius:12px;margin-bottom:6px;background:rgba(255,255,255,.04)}
.srow2 .nm2{font-size:14px;font-weight:500}
.dlg .gtl{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:var(--mu);margin:14px 0 6px;font-weight:600}
.swrow{display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 14px}
.dlg .shd{margin-bottom:10px}
/* ===== bottom bar ===== */
.rl .rcap{margin:18px 0 10px}
:host([data-wide="1"]) .rl .rcap{margin:40px 0 12px}
:host([data-wide="1"]) .cr{display:block}
:host([data-wide="1"]) .crm{display:none}
nav{position:sticky;bottom:0;z-index:5;display:flex;align-items:center;gap:10px;padding:8px 8px calc(8px + env(safe-area-inset-bottom));background:linear-gradient(180deg,rgba(14,19,30,.78),rgba(7,10,17,.9));-webkit-backdrop-filter:blur(22px) saturate(1.5);backdrop-filter:blur(22px) saturate(1.5);border-top:1px solid rgba(255,255,255,.12);box-shadow:0 -12px 40px -18px #000}
.tabs2{position:relative;display:flex;gap:2px;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none;padding:2px 0}.tabs2::-webkit-scrollbar{display:none}
.tind{position:absolute;left:0;top:2px;bottom:2px;width:0;border-radius:12px;background:linear-gradient(180deg,#fbfaf8,#e9e6e1);box-shadow:0 6px 22px -6px var(--gl,#fff6),0 0 0 1px rgba(255,255,255,.35) inset;transition:transform .5s cubic-bezier(.25,1.25,.4,1),width .5s cubic-bezier(.25,1.25,.4,1),box-shadow .4s;pointer-events:none;z-index:0;will-change:transform,width}
nav button.t{position:relative;z-index:1;flex:1 1 0;min-width:58px;padding:7px 4px;border-radius:12px;border:0;background:none;color:#cfd5e2;font-size:10px;display:flex;flex-direction:column;align-items:center;gap:3px;white-space:nowrap;transition:color .3s,transform .15s}
nav button.t:active{transform:scale(.93)}
nav button.t .si{font-size:22px;transition:transform .3s}nav button.t ha-icon{--mdc-icon-size:22px}
nav button.t span{overflow:hidden;text-overflow:ellipsis;max-width:100%}
nav button.t.act{color:#12151c;font-weight:600}
nav button.t.act .si{color:var(--c,#12151c);animation:pop .55s cubic-bezier(.3,1.7,.5,1)}
@keyframes pop{0%{transform:scale(.5) translateY(4px)}100%{transform:none}}
@media(hover:hover){nav button.t:not(.act):hover{color:#fff;background:rgba(255,255,255,.07)}}
.nr{display:flex;align-items:center;gap:12px;flex:none;padding-left:10px}
.cr{letter-spacing:2px;font-size:11px;text-transform:uppercase;color:var(--mu);white-space:nowrap;display:none}
.gb{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.04);display:grid;place-items:center;font-size:19px;padding:0;transition:background .2s,transform .15s,border-color .2s}.gb:active{transform:scale(.92)}
@media(hover:hover){.gb:hover{background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.5)}}
.crm{text-align:center;letter-spacing:2px;font-size:11px;text-transform:uppercase;color:var(--mu);padding:10px 0 4px}
/* ===== camera viewer ===== */
.camv{position:fixed;inset:0;z-index:120;background:rgba(3,5,10,.985);display:flex;flex-direction:column}
.camv .vh{display:flex;align-items:center;gap:14px;padding:calc(16px + env(safe-area-inset-top)) 20px 16px}
.camv .vt{font-family:var(--serif);font-size:30px;line-height:1}
.amo{--aw:100vw;--ah:100vh;position:fixed;inset:0;z-index:200;overflow:hidden;color:var(--tx);cursor:pointer;animation:ambin .9s ease;-webkit-user-select:none;user-select:none;background:#070b18}
@keyframes ambin{from{opacity:0}to{opacity:1}}
.amo.pv{position:absolute;inset:auto;left:0;top:0;width:1280px;height:720px;--aw:1280px;--ah:720px;transform-origin:0 0;transform:scale(var(--s,.3));animation:none;pointer-events:none;z-index:0}
.amfg{position:absolute;inset:0}
.amo .ab{font-size:11px;letter-spacing:5px;text-transform:uppercase;font-weight:600;color:#e7ebf4}
.amo .ab.tl{position:absolute;left:clamp(22px,calc(var(--aw)*.04),56px);top:clamp(20px,calc(var(--ah)*.05),44px)}
.amo .awt{position:absolute;right:clamp(22px,calc(var(--aw)*.04),56px);top:clamp(20px,calc(var(--ah)*.05),44px);display:flex;gap:8px;align-items:center;font-size:13px;color:#d3d9e6}.amo .awt .si{font-size:16px;color:var(--ac)}
.amo .atw{position:absolute;left:50%;transform:translateX(-50%);bottom:clamp(14px,calc(var(--ah)*.03),28px);font-size:10px;letter-spacing:3px;text-transform:uppercase;color:rgba(195,203,219,.5);white-space:nowrap}
.amo .acn{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 24px}
.amo .ad{font-family:var(--serif);font-style:italic;font-size:clamp(22px,calc(var(--ah)*.034),34px);margin-top:18px;color:#f1ece0}
.amo .ag{font-size:12px;letter-spacing:5px;text-transform:uppercase;color:#c3cbdb;margin-top:10px}
.amo .ach{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:22px}
.clk2.big{font-size:clamp(72px,calc(var(--aw)*.12),170px);letter-spacing:-2px;line-height:.95}.clk2.big small{font-size:.2em}
.aclk.am{width:min(calc(var(--ah)*.42),calc(var(--aw)*.7),360px);height:min(calc(var(--ah)*.42),calc(var(--aw)*.7),360px)}
/* notifications on the screen saver */
.amo .anf{position:absolute;right:clamp(22px,calc(var(--aw)*.04),56px);bottom:clamp(40px,calc(var(--ah)*.08),72px);display:flex;flex-direction:column;gap:9px;width:min(340px,calc(var(--aw) - 44px))}
.amo .anh{font-size:10px;letter-spacing:3px;text-transform:uppercase;color:rgba(195,203,219,.75);text-align:right}
.amo .anc{display:flex;gap:11px;align-items:flex-start;padding:11px 15px;border-radius:15px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);text-align:left}
.amo .anc i{width:8px;height:8px;border-radius:50%;background:var(--ac);margin-top:5px;flex:none}.amo .anc.crit{background:rgba(120,30,40,.45);border-color:rgba(255,107,107,.55)}.amo .anc.crit i{background:var(--bad)}
.amo .anc b{display:block;font-size:14px;font-weight:600}.amo .anc span{display:block;font-size:12px;color:#c3cbdb;margin-top:2px}
/* 1 Aurora */
.amo.aurora{background:radial-gradient(120% 90% at 50% 0%,#101a3a,#060914 70%)}
.amo .bl{position:absolute;width:72%;aspect-ratio:1;border-radius:50%;will-change:transform;pointer-events:none}
.amo .b1{left:-18%;top:-34%;background:radial-gradient(closest-side,rgba(45,212,191,.55),transparent);animation:dr1 38s ease-in-out infinite alternate}
.amo .b2{right:-22%;top:8%;background:radial-gradient(closest-side,rgba(139,92,246,.55),transparent);animation:dr2 46s ease-in-out infinite alternate}
.amo .b3{left:14%;bottom:-52%;background:radial-gradient(closest-side,rgba(244,114,182,.42),transparent);animation:dr3 54s ease-in-out infinite alternate}
@keyframes dr1{to{transform:translate(34%,22%) scale(1.2)}}@keyframes dr2{to{transform:translate(-30%,18%) scale(.85)}}@keyframes dr3{to{transform:translate(26%,-26%) scale(1.15)}}
.amo.aurora .clk2.big{font-size:clamp(84px,calc(var(--aw)*.15),220px);text-shadow:0 0 60px rgba(160,200,255,.35);font-weight:300}
/* 2 Starry night */
.amo.night{background:radial-gradient(120% 100% at 50% 100%,#0c1630,#03050c 70%);cursor:pointer}
.amo .sk{position:absolute;inset:0}.amo .sk i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;opacity:.2;animation:twk 4s ease-in-out infinite}.amo .sk i.s2{width:3px;height:3px;animation-duration:6s}
@keyframes twk{0%,100%{opacity:.15}50%{opacity:.9}}
.amo .moon{position:absolute;right:calc(var(--aw)*.16);top:calc(var(--ah)*.16);width:clamp(48px,calc(var(--ah)*.12),92px);aspect-ratio:1;border-radius:50%;box-shadow:inset -.32em .1em 0 0 #ebe4cc;font-size:clamp(48px,calc(var(--ah)*.12),92px);opacity:.85;filter:drop-shadow(0 0 22px rgba(235,228,204,.35))}
.amo .nmid{position:absolute;left:clamp(22px,calc(var(--aw)*.07),90px);bottom:calc(var(--ah)*.2);animation:shf 120s ease-in-out infinite alternate}
@keyframes shf{to{transform:translate(18px,-14px)}}
.amo.night .clk2.big{color:rgba(238,241,246,.5);font-size:clamp(64px,calc(var(--aw)*.11),150px)}
.amo.night .ad3{margin-top:12px;font-size:12px;letter-spacing:5px;color:rgba(238,241,246,.32);text-transform:uppercase}
.amo.night .anf{opacity:.7}.amo.night .anc{background:rgba(255,255,255,.04)}
/* 3 Classic analog */
.amo.analog{background:radial-gradient(90% 80% at 50% 38%,#18233f,#070a12 75%)}
.amo.analog .aclk.am{filter:drop-shadow(0 0 44px rgba(232,201,143,.2))}
.amo.analog .aclk .fc{fill:rgba(255,255,255,.05);stroke:rgba(232,201,143,.45);stroke-width:2}
/* 4 Photo frame */
.amo.frame{background:#06090f}
.amo .fb{position:absolute;inset:-6%;background-image:var(--sv-img,var(--qbg-img,none));background-size:cover;background-position:center;filter:var(--sv-flt,none);animation:kb 50s ease-in-out infinite alternate;will-change:transform}
@keyframes kb{from{transform:scale(1) translate(0,0)}to{transform:scale(1.12) translate(-2%,-1.5%)}}
.amo .fs{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.05) 38%,rgba(0,0,0,.78))}
.amo .fmid{position:absolute;left:clamp(22px,calc(var(--aw)*.05),70px);bottom:clamp(40px,calc(var(--ah)*.1),90px);display:flex;flex-direction:column;align-items:flex-start;max-width:62%}
.amo.frame .clk2.big{text-shadow:0 4px 40px rgba(0,0,0,.6)}.amo.frame .ad{margin-top:12px}.amo.frame .ach{justify-content:flex-start;margin-top:16px}
:host([data-dev="phone"]) .amo:not(.pv) .bl{width:140%}
:host([data-dev="phone"]) .amo:not(.pv) .anf{left:16px;right:16px;width:auto;bottom:46px}
:host([data-dev="phone"]) .amo:not(.pv) .fmid{bottom:240px;max-width:none;right:22px}
:host([data-dev="phone"]) .amo:not(.pv) .nmid{bottom:300px}
:host([data-dev="phone"]) .amo:not(.pv) .moon{right:22px}
/* 5 Home overview */
.amo.home .fs{background:linear-gradient(90deg,rgba(4,8,16,.78),rgba(4,8,16,.45) 55%,rgba(4,8,16,.7))}
.amo .hmid{position:absolute;left:clamp(22px,calc(var(--aw)*.05),70px);top:calc(var(--ah)*.2);display:flex;flex-direction:column;align-items:flex-start}
.amo.home .clk2.big{font-size:clamp(64px,calc(var(--aw)*.1),150px)}
.amo.home .ad{margin-top:10px}
.amo .afg{position:absolute;right:clamp(22px,calc(var(--aw)*.04),56px);top:50%;transform:translateY(-52%);display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;width:min(calc(var(--aw)*.5),600px)}
.amo .afc{display:flex;align-items:center;gap:14px;padding:16px 18px;border-radius:20px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.16);min-width:0;text-align:left}
.amo .afc:first-child:nth-last-child(odd){grid-column:1/-1}
.amo .afi{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:rgba(255,255,255,.1);flex:none;font-size:22px;color:#dfe5f1}.amo .afi .si{width:22px;height:22px}
.amo .aft{min-width:0;display:flex;flex-direction:column}.amo .aft small{font-size:10px;letter-spacing:2.5px;text-transform:uppercase;color:rgba(195,203,219,.8)}
.amo .aft b{font-family:var(--serif);font-weight:400;font-size:clamp(20px,calc(var(--aw)*.021),28px);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.amo .aft span{font-size:12px;color:#c3cbdb;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.amo .afc.ok .afi{background:rgba(52,201,139,.22);color:#6ee7b7}.amo .afc.warn .afi{background:rgba(240,179,90,.25);color:#ffd9a0}.amo .afc.bad{border-color:rgba(255,107,107,.55);background:rgba(120,30,40,.4)}.amo .afc.bad .afi{background:rgba(255,107,107,.3);color:#ffc2c2}.amo .afc.on .afi{background:rgba(232,201,143,.22);color:#f1d9a0}
.amo.home .anf{right:auto;left:clamp(22px,calc(var(--aw)*.05),70px)}.amo.home .anh{text-align:left}
:host([data-dev="phone"]) .amo:not(.pv) .afg{right:16px;left:16px;width:auto;top:auto;bottom:216px;transform:none;gap:10px}
:host([data-dev="phone"]) .amo:not(.pv) .afc{padding:11px 12px;gap:10px;border-radius:16px}:host([data-dev="phone"]) .amo:not(.pv) .afi{width:34px;height:34px}
:host([data-dev="phone"]) .amo:not(.pv) .hmid{top:70px;left:22px}:host([data-dev="phone"]) .amo:not(.pv).home .anf{left:16px}
/* choosing a screen saver in Settings */
.ssub{padding:10px 4px 2px}.ssub .sn{font-size:15px;font-weight:600}.ssub .ss{font-size:12px;color:var(--mu);margin-top:3px}
.hbt .ckr{display:flex;align-items:center;gap:18px}.hbt .ckr .aclk.tl{width:104px;flex:none}.hbt .ckr .clk2{font-size:44px;flex:none}.hbt .ckd{min-width:0}.hbt .ckd .dt{margin-top:0;font-size:15px}.hbt .ckd .wx{margin-top:6px}
.svgrid{align-items:start;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;margin:6px 0 16px}
.svc{border:2px solid var(--bd);border-radius:16px;padding:8px 8px 10px;background:rgba(255,255,255,.03);display:flex;flex-direction:column;gap:8px;min-width:0}
.svc.on{border-color:var(--ac);background:rgba(255,255,255,.07)}
.svp{position:relative;aspect-ratio:16/9;overflow:hidden;border-radius:10px;background:#000;cursor:pointer}
.svp.off{display:grid;place-items:center;color:#8d9ab8;font-size:13px;letter-spacing:3px;text-transform:uppercase;background:repeating-linear-gradient(45deg,rgba(255,255,255,.03) 0 8px,transparent 8px 16px)}
.svf{display:flex;flex-direction:column;gap:3px;padding:0 4px}.svf b{font-size:14px}.svf small{font-size:12px;color:var(--mu)}
.svf .sbtn{margin-top:6px;align-self:flex-start}
.pldot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px;background:#8d9ab8}.pldot.ok{background:#4cd98a}.pldot.w{background:#f2b856}.pldot.b{background:#ef5b5b}
.amc{display:inline-flex;align-items:center;gap:9px;padding:9px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);font-size:13px;color:#dfe5f1}
.amc i{width:7px;height:7px;border-radius:50%;background:var(--ok)}.amc.warn{border-color:rgba(240,179,90,.5);background:rgba(240,179,90,.12);color:#ffd9a0}.amc.warn i{background:var(--warn)}.amc.bad{border-color:rgba(255,107,107,.5);background:rgba(255,107,107,.12);color:#ffc2c2}.amc.bad i{background:var(--bad)}
.amo.c .clk2.big{color:rgba(238,241,246,.34);font-size:clamp(64px,10vw,130px)}.amo.c .ad3{margin-top:12px;font-size:12px;letter-spacing:5px;color:rgba(238,241,246,.2)}
:host([data-dev="phone"]) .amo .amid{left:22px;right:22px}
.nbn{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:260;display:flex;flex-direction:column;gap:10px;width:min(440px,calc(100vw - 24px))}
.nb{background:rgba(14,19,32,.97);border:1px solid var(--bd);border-radius:16px;padding:13px 16px;display:grid;gap:3px;box-shadow:0 14px 40px rgba(0,0,0,.5);animation:nbin .35s ease;cursor:pointer}
@keyframes nbin{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}
.nb b{font-size:15px}.nb span{font-size:13px;color:#c3cbdb}.nb small{font-size:11px;color:var(--mu)}
.nb.crit{border-color:rgba(255,107,107,.65);background:rgba(52,17,21,.97)}.nb.crit b{color:#ffb3b3}
.app::before{content:"";display:block;height:46px;flex:none}.nbell.tbell{position:fixed;top:10px;right:14px;z-index:30;background:rgba(14,19,30,.55);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}.nbell{position:relative}.nbd{position:absolute;top:-3px;right:-3px;min-width:17px;height:17px;border-radius:9px;background:var(--bad);color:#fff;font-size:10px;font-weight:700;display:grid;place-items:center;padding:0 4px;font-family:Inter,sans-serif}
.nlist{display:flex;flex-direction:column;gap:8px;max-height:52vh;overflow-y:auto;margin-top:10px}
.nli{display:flex;align-items:flex-start;gap:12px;padding:12px 14px;border:1px solid var(--bd);border-radius:14px;background:rgba(255,255,255,.03)}
.nli>i{width:8px;height:8px;border-radius:50%;background:var(--ac);margin-top:6px;flex:none}.nli.crit>i{background:var(--bad)}
.nlt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.nlt b{font-size:14px}.nlt span{font-size:13px;color:#c3cbdb}.nlt small{font-size:11px;color:var(--mu)}
.hav{position:relative;overflow:hidden;pointer-events:none}.hav>*{display:block;width:100%;height:100%}.camv .hav{width:100%;height:100%;border-radius:12px}.wallh{position:absolute;inset:0}
.camv .vb{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:0 20px;position:relative}.camv video.cvv{max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain;border-radius:12px;background:#000}.camv .cvst{position:absolute;left:20px;right:20px;bottom:10px;text-align:center;font-size:12px;color:#cdd6e6;pointer-events:none;text-shadow:0 1px 3px #000}
.camv img{max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain;border-radius:12px;background:#000}
.camv .vf{display:flex;gap:8px;padding:14px 20px calc(16px + env(safe-area-inset-bottom));overflow-x:auto;justify-content:center;scrollbar-width:none}
.cc2{flex:none;padding:10px 16px;border-radius:9px;border:1px solid rgba(255,255,255,.25);background:none;font-size:13px;font-weight:500}.cc2.on{background:#f1efec;color:#12151c;border-color:#f1efec}
/* ===== settings page ===== */
.sbar{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:6px 0 20px}
.sbar h1{font-size:56px;margin:0;line-height:1}
.sbar .sub{font-size:14px;margin:8px 0 0}
.sbtns{display:flex;gap:10px;flex-wrap:wrap}
.sbtn{border:0;border-radius:10px;padding:13px 22px;background:rgba(255,255,255,.14);color:#fff;font-weight:700;font-size:12px;letter-spacing:1.5px;text-transform:uppercase}
.sbtn.pri2{background:var(--ac);color:#000}
.sc .sbtn{padding:9px 16px;font-size:12px}
.sg{display:grid;grid-template-columns:270px minmax(0,1fr);gap:18px;align-items:start}
.snav{display:flex;flex-direction:column;gap:8px}
.sti{display:flex;gap:14px;align-items:center;text-align:left;width:100%;padding:14px 16px;border-radius:14px;border:1px solid var(--bd);background:rgba(255,255,255,.06)}
.sti.act{background:rgba(255,255,255,.2)}
.sti .si{font-size:22px;flex:none;color:#cfd6e6}
.sti b{display:block;font-size:16px;font-weight:600}.sti small{display:block;color:var(--mu);font-size:12px;margin-top:2px}
.ssec{background:var(--cd);border:1px solid var(--bd);border-radius:20px;padding:22px;margin-bottom:18px}
.shd{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:14px;font-size:12px;letter-spacing:3px;text-transform:uppercase;font-weight:700}
.shd small{letter-spacing:0;text-transform:none;font-weight:400;color:var(--mu);font-size:12px;text-align:right}
.ulim{margin:-2px 0 10px 18px;padding-left:12px;border-left:2px solid var(--bd)}
.srow{display:grid;grid-template-columns:minmax(0,34%) minmax(0,1fr);gap:16px;align-items:center;background:rgba(255,255,255,.05);border:1px solid var(--bd);border-radius:14px;padding:12px 16px;margin-bottom:8px}
.sn{font-weight:600}.ss{color:var(--mu);font-size:12px;margin-top:2px;overflow-wrap:anywhere}
.sc{display:flex;gap:8px;align-items:center;flex-wrap:wrap;min-width:0}.sc>input[type=text],.sc>select{flex:1;min-width:120px}
.sc input[type=range]{flex:1;min-width:140px}.sc input[type=file]{color:var(--mu);font-size:13px;max-width:100%}
.ib2{background:rgba(255,255,255,.1);border:0;border-radius:10px;width:36px;height:36px;flex:none}.ib2:disabled{opacity:.3}
.swt{width:44px;height:44px;border-radius:50%;border:2px solid rgba(255,255,255,.18);cursor:pointer;padding:0;flex:none}.swt.sel{border-color:#fff;box-shadow:0 0 0 2px var(--ac)}
/* ===== screen sizes (set by JS from the panel width): phone / tablet / desktop, plus data-wide for the two-column layouts ===== */
:host([data-dev="phone"]) .brand{font-size:15px;letter-spacing:5px}
:host([data-dev="phone"]) .page{padding:18px 14px 20px}
:host([data-dev="phone"]) h1{font-size:36px}
:host([data-dev="phone"]) .clk{font-size:46px;margin-top:14px}
:host([data-dev="phone"]) .bc{padding:16px 16px 16px;border-radius:18px}
:host([data-dev="phone"]) .grid{grid-template-columns:repeat(var(--pc,2),minmax(0,1fr));gap:10px}
:host([data-dev="phone"]) .grid[data-grid^="list:cameras"]{grid-template-columns:minmax(0,1fr)!important}
:host([data-dev="phone"]) .bc .grid{grid-template-columns:repeat(var(--pc2,1),minmax(0,1fr))}
:host([data-dev="phone"]) .card{padding:14px;border-radius:16px}
:host([data-dev="phone"]) .rn{font-size:24px}
:host([data-dev="phone"]) .rh{flex-wrap:wrap;margin:20px 0 10px}
:host([data-dev="phone"]) .ov{place-items:end center;padding:0}
:host([data-dev="phone"]) .dlg{width:100%;max-height:92vh;border-radius:24px 24px 0 0}
:host([data-dev="phone"]) .hint{bottom:78px}
:host([data-dev="phone"]) .sg{grid-template-columns:minmax(0,1fr)}
:host([data-dev="phone"]) .snav{flex-direction:row;overflow-x:auto;padding-bottom:4px}
:host([data-dev="phone"]) .sti{width:auto;flex:none;white-space:nowrap;padding:10px 14px}
:host([data-dev="phone"]) .sti small{display:none}
:host([data-dev="phone"]) .srow{grid-template-columns:minmax(0,1fr);gap:8px}
:host([data-dev="phone"]) .sbar h1{font-size:38px}
:host([data-dev="phone"]) .sbtn{padding:11px 16px}
:host([data-dev="phone"]) .ssec{padding:16px;border-radius:18px}
:host([data-dev="phone"]) .ah h1{font-size:38px}
:host([data-dev="phone"]) .gr{font-size:30px}
:host([data-dev="phone"]) .lr{grid-template-columns:minmax(60px,28%) minmax(0,1fr) 44px;gap:10px}
:host([data-dev="phone"]) .camv .vt{font-size:24px}
:host([data-dev="tablet"]) .home,:host([data-dev="tablet"]) .area{padding:28px 28px 22px}
:host([data-dev="tablet"]) .page{padding:28px 28px 24px}
:host([data-dev="tablet"]) .clk{font-size:56px}
:host([data-dev="phone"]) .scg{grid-template-columns:repeat(2,minmax(0,1fr))}
/* ===== phone: clean and friendly ===== */
input[type=file]{max-width:100%;font-size:13px;color:var(--mu)}
input[type=file]::file-selector-button{border:0;border-radius:10px;padding:10px 14px;margin-right:10px;background:rgba(255,255,255,.14);color:#fff;font-weight:700;font-size:12px;letter-spacing:1px;text-transform:uppercase}
.mgrab{width:40px;height:4px;border-radius:2px;background:rgba(255,255,255,.25);margin:0 auto 14px}
.mgr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.mi{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:14px 6px;border-radius:18px;border:1px solid var(--bd);background:rgba(255,255,255,.06);color:#fff;font-size:13px;min-height:96px;transition:transform .15s,background .2s}
.mi:active{transform:scale(.95)}.mi.act{border-color:var(--c);background:rgba(255,255,255,.12)}
.mi i{font-style:normal;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 18%,transparent);color:var(--c);font-size:22px}
.mi span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mo .dlg{padding:12px 16px calc(18px + env(safe-area-inset-bottom))}
:host([data-dev="phone"]) .app::before{height:0}
:host([data-dev="phone"]) .nbell.tbell{top:8px;right:12px;width:44px;height:44px}
:host([data-dev="phone"]) .page{padding:8px 14px 28px}
:host([data-dev="phone"]) .top{min-height:48px;margin-bottom:8px;padding-right:56px}
:host([data-dev="phone"]) .hh{margin-top:0;min-height:48px;padding:0 56px 0 2px}
:host([data-dev="phone"]) .hgr{margin:4px 2px 14px;font-size:28px}
:host([data-dev="phone"]) .back{padding:11px 16px;min-height:44px;border-radius:14px;font-size:15px}
:host([data-dev="phone"]) .ib{width:44px;height:44px}
:host([data-dev="phone"]) nav{padding:6px 6px calc(6px + env(safe-area-inset-bottom));gap:0}
:host([data-dev="phone"]) .tabs2{overflow:visible;gap:0;padding:0}
:host([data-dev="phone"]) .tind{top:0;bottom:0;border-radius:16px}
:host([data-dev="phone"]) nav button.t{min-width:0;min-height:56px;padding:8px 2px 6px;font-size:11px;border-radius:16px;gap:4px}
:host([data-dev="phone"]) nav button.t .si{font-size:24px}:host([data-dev="phone"]) nav button.t ha-icon{--mdc-icon-size:24px}
:host([data-dev="phone"]) .card .row:has(>.sw){flex-wrap:wrap;row-gap:10px}
:host([data-dev="phone"]) .card .row:has(>.sw)>.bdg{order:1}
:host([data-dev="phone"]) .card .row:has(>.sw)>.sw{order:2;margin-left:auto}
:host([data-dev="phone"]) .card .row:has(>.sw)>.grow{order:3;flex:1 1 100%}
:host([data-dev="phone"]) .nm{overflow-wrap:anywhere}
:host([data-dev="phone"]) .sw{width:54px;height:32px;border-radius:16px}
:host([data-dev="phone"]) .sw::after{width:26px;height:26px;top:3px;left:3px}
:host([data-dev="phone"]) .sw.on::after{left:25px}
:host([data-dev="phone"]) .btns button{min-height:46px;font-size:15px}
:host([data-dev="phone"]) input[type=range]{height:32px}
:host([data-dev="phone"]) input[type=range]::-webkit-slider-thumb{width:28px;height:28px;margin-top:-12px}
:host([data-dev="phone"]) .sbar{margin:0 0 14px;gap:10px}
:host([data-dev="phone"]) .sbar h1{font-size:34px}
:host([data-dev="phone"]) .sbtns{display:grid;grid-template-columns:1fr 1fr;width:100%;gap:8px}
:host([data-dev="phone"]) .sbtn{padding:13px 10px;min-height:46px;text-align:center}
:host([data-dev="phone"]) .snav{margin:0 -14px;padding:2px 14px 10px;gap:8px;scrollbar-width:none}
:host([data-dev="phone"]) .snav::-webkit-scrollbar{display:none}
:host([data-dev="phone"]) .sti{padding:11px 16px;border-radius:999px;gap:8px;min-height:46px}
:host([data-dev="phone"]) .sti .si{font-size:18px}:host([data-dev="phone"]) .sti b{font-size:14px}
:host([data-dev="phone"]) .ssec{padding:16px 14px}
:host([data-dev="phone"]) .shd small{text-align:left}
.h3b{padding:0!important;overflow:hidden}.h3b .h3h{margin:0;padding:14px 16px 10px}
.h3d{display:block;position:relative;min-height:200px;width:100%}.h3d>neonplan3d-card{display:block;width:100%}
.h3ld{display:grid;place-items:center;min-height:220px;color:var(--mu);font-size:14px}
.h3d>.h3chip{position:absolute;top:12px;left:50%;transform:translateX(-50%);z-index:5;border:0;border-radius:999px;padding:9px 18px;background:var(--ac);color:#12151c;font-weight:600;font-size:14px;box-shadow:0 8px 22px -8px #000;width:auto}.h3chip[hidden]{display:none}
.home.h3full,:host([data-dev]) .home.h3full{display:flex;flex-direction:column;gap:8px;padding:0 24px 10px}.h3full .hh{margin:0}.h3top{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.h3full .h3top .gr{margin:0!important;font-size:26px!important;flex:1 1 auto}.h3meta{display:flex;align-items:center;gap:14px;color:var(--mu);font-size:15px}.h3meta .tm{font-family:var(--serif);font-size:26px;color:var(--tx)}.h3meta .wx{display:flex;align-items:center;gap:6px}
.h3d.full,.h3d.pfull,.h3d.page{border-radius:18px;overflow:hidden;border:1px solid var(--tbd)}
.h3swr{display:flex;justify-content:flex-end;margin:0 0 6px}.h3sw{flex:none}
.phero.ph3{padding-bottom:6px}.phouse.full{margin:0 -2px 4px}
.app.ed nav,.app.ed .pbar,.app.ed .tbell{display:none}.app.ed::before{display:none}
/* full-screen 3D Home */
.app.imm{min-height:var(--vh,100vh)}.app.imm>nav,.app.imm>.tbell{display:none}.app.imm::before{display:none}.app.imm>main{position:absolute;inset:0}
.home.h3imm,:host([data-dev]) .home.h3imm{position:absolute;inset:0;padding:0;display:block;gap:0}
.h3imm>.h3d.imm{position:absolute;inset:0;border:0;border-radius:0;overflow:hidden}
.h3bar{position:absolute;left:14px;top:14px;bottom:14px;width:272px;z-index:4;display:flex;flex-direction:column;gap:16px;padding:92px 18px 18px;border-radius:24px;background:linear-gradient(180deg,rgba(14,19,30,.72),rgba(8,11,18,.78));-webkit-backdrop-filter:blur(24px) saturate(1.5);backdrop-filter:blur(24px) saturate(1.5);border:1px solid rgba(255,255,255,.12);box-shadow:0 26px 60px -20px #000;overflow:hidden;transition:transform .38s cubic-bezier(.2,.8,.2,1),opacity .28s}
.h3imm[data-bar="0"] .h3bar{transform:translateX(calc(-100% - 28px));opacity:0;pointer-events:none}
.h3tog{position:absolute;left:28px;top:28px;z-index:6;width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.22);background:rgba(14,19,30,.6);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);display:grid;place-items:center;padding:0;color:var(--tx);box-shadow:0 8px 22px -8px #000}.h3tog .si{width:22px;height:22px}.h3tog:active{transform:scale(.93)}
.h3clk{display:flex;flex-direction:column;gap:4px;padding:0 4px}.h3clk b{font-family:var(--serif);font-weight:300;font-size:54px;letter-spacing:1px;line-height:1}.h3clk span{color:var(--mu);font-size:13px}
.h3pages{display:flex;flex-direction:column;gap:2px;flex:1 1 auto;min-height:0;overflow:auto;scrollbar-width:none}.h3pages::-webkit-scrollbar{display:none}
.h3pg{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:10px 14px;border:0;border-radius:16px;background:transparent;color:var(--tx);font-size:16px;letter-spacing:.3px;text-align:left;transition:background .2s}.h3pg i{display:grid;place-items:center;width:30px;height:30px;color:var(--c,var(--ac));opacity:.9}.h3pg .si{width:24px;height:24px}.h3pg:hover{background:rgba(255,255,255,.06)}.h3pg.act{background:rgba(255,255,255,.1);font-weight:600}
.h3ppl{display:flex;flex-wrap:wrap;gap:10px;padding:6px 4px}.h3av{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;overflow:hidden;background:rgba(255,255,255,.08);border:2px dashed rgba(255,255,255,.25);font-size:14px;font-weight:600;color:var(--mu)}.h3av.at{border:2px solid var(--ok);color:var(--tx)}.h3av img{width:100%;height:100%;object-fit:cover}
.h3sp{display:none}.h3wx{display:flex;align-items:center;gap:12px;color:var(--tx);font-size:15px}.h3wx i{display:grid;place-items:center;width:30px;height:30px;color:var(--mu)}.h3wx .si{width:26px;height:26px}.h3cr{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--mu);opacity:.8}
.h3bell{position:absolute;left:84px;top:28px;z-index:6;width:46px;height:46px}.h3bell .si{width:22px;height:22px}.h3acts{display:flex;justify-content:space-between;gap:8px}.h3acts .h3rb{width:46px;height:46px;flex:none}.h3acts .h3rb .si{width:22px;height:22px}
.h3rb{position:relative;width:54px;height:54px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:rgba(10,14,22,.66);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);display:grid;place-items:center;padding:0;color:var(--tx);box-shadow:0 10px 26px -10px #000;transition:transform .15s,background .2s}.h3rb .si{width:26px;height:26px}.h3rb:hover{background:rgba(30,40,60,.8)}.h3rb:active{transform:scale(.92)}.h3rb .nbd{top:-2px;right:-2px;min-width:20px;height:20px;font-size:11px}
.h3hr{position:absolute;right:12px;bottom:12px;z-index:6;background:rgba(10,16,34,.72);backdrop-filter:blur(8px)}.h3hr button{padding:5px 10px;font-size:12px}
.h3swi{position:absolute;left:50%;transform:translateX(-50%);top:16px;z-index:4}
:host([data-dev="phone"]) .h3imm{display:none}
/* rendered-picture house */
.app.pim{min-height:var(--vh,100vh)}.app.pim>.pbar{display:none}.app.pim>main{position:absolute;inset:0;padding:0;overflow:hidden}
.home.h3pim{position:absolute;inset:0;padding:0;display:block;gap:0}.h3pim>.h3d.pimm{position:absolute;inset:0;border:0;border-radius:0;overflow:hidden;min-height:0}
.pmtop{position:absolute;left:12px;right:12px;top:calc(10px + env(safe-area-inset-top));z-index:20;display:flex;gap:10px;align-items:center;pointer-events:none}.pmtop>*{pointer-events:auto}
.pmb,.pmr{position:relative;flex:none;width:46px;height:46px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;background:rgba(16,20,34,.74);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fff;box-shadow:0 6px 20px -8px rgba(0,0,0,.7)}
.pmb .si,.pmr .si{font-size:24px;stroke-width:1.6}.pmr.act{background:#19b8e8;color:#04202a}
.pmpill{flex:1;min-width:0;display:flex;align-items:center;gap:10px;padding:6px 8px 6px 8px;border-radius:999px;border:0;text-align:left;background:rgba(16,20,34,.74);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fff;box-shadow:0 6px 20px -8px rgba(0,0,0,.7)}
.pmpill>i{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.12);font-style:normal}.pmpill>i .si{font-size:20px}
.pmpill span{display:flex;flex-direction:column;min-width:0;flex:1}.pmpill b{font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pmpill small{font-size:12px;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pmppl{flex:none;display:flex;gap:6px;align-items:center;font-style:normal;padding-right:4px}.pmppl .h3av{flex:none;width:34px;height:34px;font-size:12px;border-width:2px}
.pmbar{position:absolute;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:20;display:flex;gap:10px;align-items:center}
.pmcap{flex:1;min-width:0;height:56px;display:flex;align-items:center;gap:10px;padding:0 16px 0 12px;border-radius:999px;border:0;text-align:left;color:#fff;background:rgba(16,20,34,.74);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 6px 20px -8px rgba(0,0,0,.7)}
.pmcap>i{font-style:normal;flex:none;color:#ffb347}.pmcap>i .si{font-size:26px}.pmcap span{display:flex;flex-direction:column;min-width:0}.pmcap b{font-size:19px;font-weight:600}.pmcap small{font-size:12px;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pmbar .pmr{width:52px;height:52px}.pmn{position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;border-radius:10px;background:#ffb020;color:#241600;font-size:12px;font-weight:700;display:grid;place-items:center;padding:0 5px}
.h3d.pimm .h3hr{bottom:auto;top:calc(68px + env(safe-area-inset-top));right:12px}
.h3d>canvas.fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:4;border-radius:inherit}
.hal{display:flex;flex-direction:column;gap:10px;padding:4px 0 10px}.haf{border:1px solid var(--tbd);border-radius:14px;overflow:hidden}
.har{display:flex;align-items:center;gap:10px;padding:8px 12px;border-top:1px solid rgba(255,255,255,.06)}.har:first-child{border-top:0}.har.off .han,.har.off small{opacity:.45}
.har.hah{background:rgba(255,255,255,.05)}.han{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;font-size:14px}.har small{opacity:.6;font-size:11px;white-space:nowrap}.har.hah b{flex:1}
.hab{flex:0 0 auto;width:26px;height:26px;border-radius:8px;border:2px solid rgba(255,255,255,.3);background:transparent;color:#000;font-weight:900;font-size:15px;line-height:1;cursor:pointer;padding:0}.hab.on{background:var(--ac);border-color:var(--ac)}
.has{flex:0 0 auto}.has button{padding:4px 9px;min-width:0}
.h3e{display:flex;flex-direction:column;height:var(--vh);width:100%}.h3eb{display:flex;align-items:center;gap:14px;padding:8px 14px;background:rgba(7,10,17,.9);border-bottom:1px solid var(--bd)}.h3eb span{color:var(--mu);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.h3ep{flex:1;min-height:0;overflow:hidden;background:#070b14}.h3ep>neonplan3d-panel{display:block;height:100%}
.phouse{margin:0 0 4px;border-radius:2px;overflow:hidden;background:var(--tc)}
.housepg{padding:0!important}.housepg .h3d{min-height:60vh}
.h3n{display:flex;flex-direction:column;gap:10px;align-items:flex-start;padding:18px;background:var(--tc);border:1px dashed rgba(255,255,255,.25);border-radius:10px}.h3n b{font-size:16px}.h3n span{color:var(--mu);font-size:14px;line-height:1.4}.h3n a{text-decoration:none;color:#000}
/* ===== phone: Basalte-style ===== */
:host([data-dev="phone"]){--serif:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;--tc:rgba(24,38,82,calc(var(--ta,.6) + .06));--tbd:rgba(255,255,255,.07)}
.pbar{position:sticky;top:0;z-index:40;flex:none;display:flex;align-items:center;gap:2px;height:calc(58px + env(safe-area-inset-top));padding:env(safe-area-inset-top) 6px 0;background:rgba(17,26,58,.97);box-shadow:0 2px 14px rgba(0,0,0,.4)}
.pb{position:relative;width:46px;height:46px;border:0;border-radius:50%;background:none;color:#fff;display:grid;place-items:center;font-size:25px;padding:0;flex:none}
.pb:active{background:rgba(255,255,255,.14)}
.pb .si{font-size:26px;stroke-width:1.5}
.pt{flex:1;min-width:0;display:flex;align-items:center;gap:10px;padding-left:4px;overflow:hidden}
.pt b{font-size:23px;font-weight:700;letter-spacing:-.4px;text-transform:lowercase;white-space:nowrap}
.pt i{width:2px;height:24px;background:#f08c2c;flex:none}
.pt span{font-size:22px;font-weight:300;color:#cdd5e8}
.pt .pn{font-size:21px;font-weight:400;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pr{display:flex;align-items:center;flex:none}
.pb.nbell{background:none;border:0;-webkit-backdrop-filter:none;backdrop-filter:none}
.pb .nbd{top:6px;right:5px}
:host([data-dev="phone"]) .top,:host([data-dev="phone"]) .hh,:host([data-dev="phone"]) .hgr{display:none}
:host([data-dev="phone"]) .page>h1,:host([data-dev="phone"]) .sbar h1{display:none}
:host([data-dev="phone"]) .page{padding:14px 14px 28px}
:host([data-dev="phone"]) main{padding-bottom:20px}
.psec{display:flex;align-items:center;gap:14px;margin:26px 2px 12px;font-size:26px;font-weight:300;color:rgba(255,255,255,.82);text-shadow:0 1px 10px rgba(0,0,0,.5)}
.psec::after{content:"";flex:1;height:1px;background:rgba(255,255,255,.28)}
.psep{height:1px;background:rgba(255,255,255,.2);margin:22px 2px}
.ptg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
.ptl{position:relative;aspect-ratio:1/1;border:0;border-radius:2px;background:var(--tc);color:#fff;text-align:left;padding:0;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;box-shadow:0 4px 14px -6px rgba(0,0,0,.55);transition:transform .15s,background .2s}
.ptl:active{transform:scale(.96)}
.ptl i{flex:1;display:grid;place-items:center;font-style:normal;font-size:clamp(40px,13vw,58px);color:#eef1f8;padding-top:16px}
.ptl i .si{stroke-width:.9;font-size:1em}.ptl i ha-icon{--mdc-icon-size:clamp(40px,13vw,58px)}
.ptl span{padding:0 10px 10px;font-size:15px;line-height:1.15;font-weight:400;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ptl small{position:absolute;right:8px;top:8px;font-size:11px;color:#ffd08a;background:rgba(0,0,0,.28);padding:2px 7px;border-radius:9px}
.ptl.sct.on{box-shadow:inset 4px 0 0 #3ddc84,0 4px 14px -6px rgba(0,0,0,.55)}
.ptg.sys{grid-template-columns:repeat(2,minmax(0,1fr))}.ptg.sys .ptl{aspect-ratio:auto;height:54px;flex-direction:row;align-items:center;justify-content:flex-start;gap:10px;padding:0 14px;border-radius:12px}.ptg.sys .ptl i{flex:none;padding:0;font-size:22px;width:24px;height:24px}.ptg.sys .ptl i svg{width:100%;height:100%}.ptg.sys .ptl span{padding:0;font-size:14px}.psep{margin:14px 0 12px}
.ptl.pwr i{color:#fff}.ptl.pwr.on i{color:#ff8a1f}.ptl.pwr.on span{color:#ff8a1f}
.ptg.sys .ptl{background:rgba(20,22,30,.55)}
.phero{margin:12px 2px 4px;text-shadow:0 2px 14px rgba(0,0,0,.45)}
.hgr2{font-size:17px;font-weight:300;color:rgba(255,255,255,.85);margin:4px 0 10px}
.hwx{display:grid;grid-template-columns:1fr auto;grid-template-areas:"i t" "c h";align-items:center;row-gap:8px;margin:4px 0 4px}
.hwi{grid-area:i;font-size:96px;line-height:1}.hwi .si{stroke-width:.9;font-size:1em}
.hwt{grid-area:t;font-size:84px;font-weight:300;line-height:1;letter-spacing:-2px}
.hwc{grid-area:c;font-size:19px;font-weight:500;text-transform:capitalize}
.hwh{grid-area:h;justify-self:end;font-size:19px;display:flex;align-items:center;gap:6px}.hwh .si{font-size:22px}
.hfc{display:grid;grid-template-columns:repeat(4,1fr);margin:18px 0 4px}
.hfc>div{display:flex;flex-direction:column;align-items:center;gap:8px;padding:6px 0;font-size:14px;border-left:1px solid rgba(255,255,255,.5)}.hfc>div:first-child{border-left:0}
.hfc i{font-style:normal;font-size:38px}.hfc i .si{stroke-width:1;font-size:1em}.hfc b{font-weight:400;font-size:22px;margin-top:6px}
.hck{display:flex;align-items:center;gap:16px;margin:18px 0 0}.hck .dt{font-size:16px;color:rgba(255,255,255,.85);font-weight:300}
.hck .clk2,.hck .clk{font-size:54px;font-weight:300}
:host([data-dev="phone"]) .phh .hall{margin-top:0}
.rchips{position:sticky;top:calc(58px + env(safe-area-inset-top));z-index:30;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:12px 14px;margin:0 -14px;background:rgba(32,50,104,.92)}
.rchips::-webkit-scrollbar{display:none}
.rchips button{flex:none;border:0;border-radius:999px;padding:7px 14px;background:none;color:#d4dbef;font-size:15px;min-height:36px}
.rchips button.on{background:rgba(255,255,255,.88);color:#16203f}
.area.rooms{padding:0 14px 24px}
.area.rooms .psec{margin-top:20px}
.rgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.rcard{position:relative;aspect-ratio:3/4;border-radius:2px;background:#25315a center/cover no-repeat;overflow:hidden;display:flex;align-items:flex-end;box-shadow:0 4px 14px -6px rgba(0,0,0,.6)}
.rcard::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(0,0,0,.7))}
.rcard.noimg{background:linear-gradient(160deg,#2a3a76,#18214a)}
.rcard .rci{position:absolute;inset:0;display:grid;place-items:center;font-style:normal;font-size:70px;color:rgba(255,255,255,.22)}.rcard .rci .si{stroke-width:.9}
.rcard>span{position:relative;padding:0 12px 12px;font-size:17px;font-weight:400;text-shadow:0 1px 8px #000a}
.rbd{position:absolute;top:8px;right:8px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(40,44,56,.78);color:#8a93a8;display:grid;place-items:center;font-size:22px;padding:0;z-index:2}
.rbd.on{background:rgba(255,255,255,.92);color:#f5a623}
.rbd .si{stroke-width:1.6}
.proom .rm2{padding:0 14px 28px}
.proom .abody{display:flex;flex-direction:column;gap:12px}
.dial{position:relative;display:grid;grid-template-columns:150px 1fr;align-items:center;gap:8px;padding:14px;border-radius:2px;background:var(--tc);box-shadow:0 4px 14px -6px rgba(0,0,0,.55);margin-bottom:10px}
.dial.hot{background:linear-gradient(160deg,rgba(150,60,70,.78),rgba(90,25,35,.85))}.dial.cool{background:linear-gradient(160deg,rgba(40,100,160,.78),rgba(20,50,100,.85))}
.dial .dr{width:150px;height:150px}.dial .dr circle{fill:none;stroke-width:5;stroke-linecap:round}.dial .d0{stroke:rgba(255,255,255,.25)}.dial .d1{stroke:#fff}
.dial .dv{position:absolute;left:14px;top:14px;width:150px;height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none}
.dial .dv b{font-size:44px;font-weight:300;line-height:1}.dial .dv small{font-size:18px;margin-top:6px;color:rgba(255,255,255,.85)}
.dial .di{font-size:16px;text-transform:capitalize;display:flex;flex-direction:column;gap:6px;padding-left:10px}.dial .dn{color:rgba(255,255,255,.7);font-size:13px}
.dial .dpm{position:absolute;right:12px;bottom:10px;display:flex;gap:8px}
.dial .dpm button{width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.55);background:rgba(255,255,255,.1);color:#fff;font-size:24px;padding:0}
:host([data-dev="phone"]) .bc{border-radius:2px}:host([data-dev="phone"]) .card{border-radius:2px}:host([data-dev="phone"]) .tile{border-radius:2px}
:host([data-dev="phone"]) .btns button,:host([data-dev="phone"]) .rb button{border-radius:2px}
:host([data-dev="phone"]) .rh{border-bottom:1px solid rgba(255,255,255,.22);padding-bottom:8px;margin:22px 0 12px}
:host([data-dev="phone"]) .rn{font-weight:300;font-size:25px}
:host([data-dev="phone"]) .sub{display:block}


:host([data-dev="tablet"]) .scg{grid-template-columns:repeat(3,minmax(0,1fr))}
:host([data-dev="tablet"]) nav{padding:10px 20px calc(10px + env(safe-area-inset-bottom))}
:host([data-dev="tablet"]) nav button.t,:host([data-dev="desktop"]) nav button.t{flex:none;flex-direction:row;font-size:15px;font-weight:500;padding:12px 20px;gap:0}
:host([data-dev="tablet"]) nav button.t .si,:host([data-dev="desktop"]) nav button.t .si,:host([data-dev="tablet"]) nav button.t ha-icon,:host([data-dev="desktop"]) nav button.t ha-icon{display:none}
:host([data-dev="desktop"]) nav{padding:12px 44px calc(12px + env(safe-area-inset-bottom))}
:host([data-dev="desktop"]) .home,:host([data-dev="desktop"]) .area{padding:40px 44px 28px}
:host([data-dev="desktop"]) .abody{gap:18px}
:host([data-dev="desktop"]) .scg{grid-template-columns:repeat(2,minmax(0,1fr))}
:host([data-dev="desktop"]) .camv .vh,:host([data-dev="desktop"]) .camv .vb,:host([data-dev="desktop"]) .camv .vf{padding-left:44px;padding-right:44px}
:host([data-wide="1"]) .scg{grid-template-columns:repeat(2,minmax(0,1fr))}
:host([data-wide="1"]) .clk{font-size:clamp(54px,4.6vw,72px);margin-top:34px}
:host([data-wide="1"]) .gr{font-size:36px;margin-top:34px}
:host([data-wide="1"]) .area{grid-template-columns:minmax(220px,270px) minmax(0,1fr);gap:40px}
:host([data-wide="1"]) .rlist{flex-direction:column;overflow:visible}
:host([data-wide="1"]) .rli{width:100%;padding:13px 14px;background:none;border-color:transparent;font-size:16px}
:host([data-wide="1"]) .rli.act{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.12)}
:host([data-wide="1"]) .rl .ft{display:block}
:host([data-wide="1"]) .ah h1{font-size:clamp(46px,5vw,66px)}
:host([data-wide="1"]) .chips{grid-template-columns:repeat(4,minmax(0,1fr))}
/* every name and text is shown in full: long words wrap onto more lines and are never cut with an ellipsis */
.scb span,.dbn small,.dkh b,.thn b,.mxv,.mxn,.mxl,.rw .nmx,.mt .tt,.wm .wn,.shc .nm,.lr .ln,.ltn b,nav button.t span,.amo .aft b,.amo .aft span,.mi span,.pmpill b,.pmpill small,.pmcap small,.han,.h3eb span,.pt .pn,.ptl span,.dbn b,.scs .scb span,.ptg.scq .ptl span,.mxc.dvn .mxv,.mxs.dvg .mxl,.dbt.gt .dbn small{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;-webkit-line-clamp:unset!important;overflow-wrap:anywhere;line-height:1.2;max-width:100%}
.lr .ln{text-align:left;height:auto}
/* a tile grows with its text instead of cutting it */
.mxs.g.dbd{grid-auto-rows:minmax(calc(62px*var(--mxk,1)),auto)}
.dbt{overflow:visible}
.dbt.dv{overflow:hidden}
/* on = a coloured card, off = a quiet grey card; scenes the same */
.dbt.on,.bc.mxc.on{background:color-mix(in srgb,var(--c,#e8c98f) 20%,rgba(22,28,46,.94));border-color:color-mix(in srgb,var(--c,#e8c98f) 60%,transparent)}
.dbt.off{opacity:1;background:rgba(255,255,255,.035);border-color:rgba(255,255,255,.07)}
.dbt.off .dbi{background:rgba(255,255,255,.06);color:#8f98ad}
.dbt.off .dbn b{color:#a3abbd}
.dbt.off .dbn small{color:#7f889b}
.bc.mxc:not(.on){background:rgba(255,255,255,.035)}
.scb.on{background:var(--ac);color:#10131c;border-color:var(--ac)}
.scb:not(.on){background:rgba(255,255,255,.04);color:#a9b2c6;border-color:rgba(255,255,255,.1)}
.scb:not(.on) i{border-color:#8f98ad}
.ptl.on{background:color-mix(in srgb,var(--ac) 34%,#14203f);box-shadow:inset 0 0 0 2px var(--ac)}
.ptl.on i,.ptl.on span{color:var(--ac)}
.ptl.sct:not(.on){background:rgba(255,255,255,.05)}
.ptl.sct:not(.on) i,.ptl.sct:not(.on) span{color:#a9b2c6}
.dvc{margin:14px 2px 8px;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.6)}
.dvc:first-child{margin-top:4px}
.bc.addh{display:block;padding:14px 16px}.bc.addh b{display:block;font-size:16px}.bc.addh .lbl{margin-top:4px;white-space:normal}
/* phone: tiles grow with their words, nothing is cut, and the last card keeps room above the bottom edge */
.mxs.g:not(.mcd):not(.dbd){grid-auto-rows:minmax(calc(142px*var(--z,1)*var(--mxk,1)),auto)}
.mxs.g.mxp{grid-auto-rows:minmax(calc(118px*var(--z,1)*var(--mxk,1)),auto)}
.mxs.g:not(.mcd)>.bc.mxc{overflow:visible;gap:6px}
:host([data-dev="phone"]) .app{padding-bottom:max(18px,env(safe-area-inset-bottom))}
/* phone room tiles: a tile that is on (scene, All on, Lighting with a light on, shades open, music playing) is filled with its own colour */
.ptl{--c:var(--ac)}
.ptl.on{background:color-mix(in srgb,var(--c) 62%,#0e1528);box-shadow:inset 0 0 0 2px var(--c),0 6px 18px -6px color-mix(in srgb,var(--c) 70%,transparent)}
.ptl.on i,.ptl.on span,.ptl.pwr.on i,.ptl.pwr.on span,.ptl.sct.on i,.ptl.sct.on span{color:#fff}
.ptl.on small{background:rgba(0,0,0,.35);color:#fff}
`;

class QuintDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `<style>${CSS}</style><div id="r"></div>`;
    this._root = this.shadowRoot.getElementById("r");
    this._tres = {}; this._tsub = {};
    this._v = { p: "home" };
    let c = {};
    try { c = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
    this._c = { rooms: [], map: {}, hide: [], name: "", custom: {}, order: {}, ...c };
    this.shadowRoot.addEventListener("click", (e) => this._click(e));
    this.shadowRoot.addEventListener("change", (e) => this._change(e));
    this.shadowRoot.addEventListener("pointerdown", (e) => { if (e.target.type === "range") this._drag = true; this._h3lt = Date.now(); });
    window.addEventListener("pointerup", () => { this._drag = false; });
    const R = this.shadowRoot;
    R.addEventListener("pointerdown", (e) => { if (!this._wdown(e)) this._pdown(e); });
    R.addEventListener("pointermove", (e) => { if (!this._wmove(e)) this._pmove(e); });
    R.addEventListener("pointerup", () => { if (!this._wup()) this._pup(); });
    R.addEventListener("pointercancel", () => { if (!this._wup()) this._pcancel(); });
    R.addEventListener("input", (e) => this._input(e));
    R.addEventListener("touchmove", (e) => { if (this._mv && !this._mv.carry) e.preventDefault(); }, { passive: false });
    R.addEventListener("keydown", (e) => { const t = e.composedPath()[0]; if (e.key === "Enter" && t && t.dataset && t.dataset.voin !== undefined) { e.preventDefault(); this._voAct("send", {}); return; } if (e.key === "Enter" && t && t.dataset && t.dataset.icsayin) { e.preventDefault(); this._icAct("saytxt|" + t.dataset.icsayin); } });
    R.addEventListener("contextmenu", (e) => { if (this._hold || this._mv) e.preventDefault(); });
    R.addEventListener("load", (e) => { const t = e.target; if (t && t.classList && t.classList.contains("camx")) t.dataset.ok = "1"; }, true);
    R.addEventListener("error", (e) => { const t = e.target; if (t && t.classList && t.classList.contains("camx") && !this._camFb) { this._camFb = true; if (t.dataset.snap) t.src = t.dataset.snap; } if (t && t.classList && t.classList.contains("wallx") && t.dataset.wid) { (this._wallFb = this._wallFb || new Set()).add(t.dataset.wid); this._last = null; this._draw(true); } }, true);
  }
  _pdown(e) {
    if (e.button > 0 || e.target.type === "range" || this._mv) return;
    const path = e.composedPath(), kk = path.find((n) => n.dataset && n.dataset.k), tp = path.find((n) => n.dataset && n.dataset.tpl), hin = kk ? null : path.find((n) => n.dataset && n.dataset.hi), fi = tp ? null : path.find((n) => n.classList && n.classList.contains("fi") && n.dataset.fk && n.firstElementChild), k = fi ? fi.firstElementChild : kk || hin;
    if (!k || this._dlg || this._cam || path.some((n) => n.dataset && n.dataset.lv && n.dataset.lv.startsWith("house"))) return;
    if (this._c.noArrange && !this._admin() && !this._mgr()) return;
    this._lp = { x: e.clientX, y: e.clientY };
    this._hold = { k, x: e.clientX, y: e.clientY, id: e.pointerId, pt: e.pointerType, t: Date.now(), tpl: tp ? tp.dataset.tpl : "", hi: !fi && hin ? hin.dataset.hi : "", fi };
    if (!tp) { k.classList.add("holding"); this._ht = setTimeout(() => this._startMove(), HOLD_MS); }
  }
  _startMove() {
    if (!this._hold) return;
    const el = this._hold.k, r = el.getBoundingClientRect(), lp = this._lp || { x: this._hold.x, y: this._hold.y }, z = this._z || 1;
    el.classList.remove("holding"); el.classList.add("moving");
    try { el.setPointerCapture(this._hold.id); } catch (e) {}
    // the lifted copy floats under the finger; the original stays as a faded placeholder
    const gh = document.createElement("div"), cp = el.cloneNode(true);
    const fi = this._hold.fi || null, zz = fi ? r.width / (el.offsetWidth || r.width) : z;
    gh.className = "gh"; gh.style.width = r.width + "px";
    cp.classList.remove("moving", "holding", "dtgt"); ["data-k", "data-sk", "data-id", "data-hb", "data-hi"].forEach((a) => cp.removeAttribute(a));
    cp.style.zoom = zz; cp.style.width = r.width / zz + "px";
    if (fi) { cp.style.setProperty("height", r.height / zz + "px", "important"); ["--mxt", "--mxk"].forEach((v) => gh.style.setProperty(v, fi.parentNode.style.getPropertyValue(v))); }
    gh.appendChild(cp); this.shadowRoot.appendChild(gh);
    const m = (this._mv = { el, hi: this._hold.hi || "", tgt: "", te: null, gh, pt: this._hold.pt, ox: lp.x - r.left, oy: lp.y - r.top });
    this._hold = null;
    if (fi) this._frBegin(m, fi);
    gh.style.transform = `translate(${lp.x - m.ox}px,${lp.y - m.oy}px)`;
    m.as = setInterval(() => this._mvStep(), 30);
    if (navigator.vibrate) navigator.vibrate(40);
    this._hint(m.fr ? "Drag it to any free spot, then release. Nothing else moves" : m.hi ? "Drag it anywhere on the screen, then release. It goes where you drop it" : "Drag onto the card whose place you want, then release");
  }
  _mvStep() {
    const m = this._mv, p = this._lp; if (!m || !p || m.carry) return;
    m.gh.style.transform = `translate(${p.x - m.ox}px,${p.y - m.oy}px)`;
    const box = this.getBoundingClientRect(), yy = p.y - box.top, edge = 90;   // scroll the page when the tile is near the top or bottom
    if (yy < edge) this.scrollTop -= Math.ceil((edge - Math.max(yy, 0)) / 5);
    else if (yy > box.height - edge) this.scrollTop += Math.ceil((yy - (box.height - edge)) / 5);
    if (m.fr) return this._frAt(m, p.x - m.ox, p.y - m.oy);
    const hit = this.shadowRoot.elementFromPoint(p.x, p.y);
    this.shadowRoot.querySelectorAll(".dtgt").forEach((x) => x.classList.remove("dtgt"));
    m.te = null; m.tgt = "";
    if (m.hi) {
      const t = hit && hit.closest && hit.closest("[data-hi]");
      if (t) { if (t.dataset.hi !== m.hi) { m.te = t; m.tgt = t.dataset.hi; } }
      else { const z = hit && hit.closest && hit.closest(".home"); if (z) { const q = this._nearHi(p, m.hi); if (q) { m.te = q.el; m.tgt = q.tgt; } } }   // dropped on empty space: the nearest item decides
    } else {
      const t = hit && hit.closest && hit.closest("[data-k]");
      if (t && t !== m.el && t.parentNode === m.el.parentNode) m.te = t;
    }
    if (m.te) m.te.classList.add("dtgt");
  }
  _nearHi(p, self) {
    let best = null, bd = 1e9, maxB = -1e9;
    this.shadowRoot.querySelectorAll(".hall [data-hi]").forEach((e) => {
      if (e.dataset.hi === self) return;
      const r = e.getBoundingClientRect(); if (!r.width) return;
      maxB = Math.max(maxB, r.bottom);
      const dx = p.x < r.left ? r.left - p.x : p.x > r.right ? p.x - r.right : 0, dy = p.y < r.top ? r.top - p.y : p.y > r.bottom ? p.y - r.bottom : 0, d = Math.hypot(dx, dy);
      if (d < bd) { bd = d; best = e; }
    });
    if (!best) return null;
    if (p.y > maxB) return { el: this.shadowRoot.querySelector(".hall"), tgt: "zone:end" };   // below everything: put it last
    return { el: best, tgt: best.dataset.hi };
  }
  _pmove(e) {
    this._lp = { x: e.clientX, y: e.clientY };
    if (this._hold && !this._mv) {
      if (Math.hypot(e.clientX - this._hold.x, e.clientY - this._hold.y) <= 12) return;
      if (this._hold.tpl && Date.now() - this._hold.t >= HOLD_MS) { clearTimeout(this._ht); this._startMove(); } else return this._cancelHold();
    }
    if (this._mv) this._mvStep();
  }
  _cancelHold() { clearTimeout(this._ht); if (this._hold) this._hold.k.classList.remove("holding"); this._hold = null; this._draw(); }
  _pup() {
    if (this._hold) {
      const h = this._hold;
      if (h.tpl && Date.now() - h.t >= 600) { this._sup = Date.now() + 500; this._details(this._findTpl(h.tpl)); }
      return this._cancelHold();
    }
    if (!this._mv || this._mv.carry) return;
    // a finger lifted over nothing keeps the tile in hand: tap the card where it should go
    if (!this._mv.fr && this._mv.pt === "touch" && (!this._mv.te || this._mv.tgt.startsWith("zone:"))) return this._carry();
    this._endMove(true);
  }
  _pcancel() {
    // on a phone the browser takes over the finger to scroll and cancels it: keep the tile in hand instead of dropping it
    if (this._mv) { if (!this._mv.carry && this._mv.pt === "touch") this._carry(); else if (!this._mv.carry) this._endMove(false); return; }
    this._pup();
  }
  _carry() {
    const m = this._mv; if (!m) return;
    clearInterval(m.as); m.carry = true; m.armed = Date.now() + 600;
    m.gh.classList.add("carry"); m.gh.style.transform = "";
    this.shadowRoot.querySelectorAll(".dtgt").forEach((x) => x.classList.remove("dtgt"));
    m.to = setTimeout(() => this._endMove(false), 90000);
    this._hint(this._mv.fr ? "Tap the free spot where it should go" : this._mv.hi ? "Tap where it should go. It takes the place of the item you tap" : "Tap the card where it should go", true);
  }
  _carryClick(e) {
    const m = this._mv, path = e.composedPath();
    if (Date.now() < m.armed) return;
    if (path.some((n) => n.dataset && n.dataset.carry === "cancel")) return this._endMove(false);
    if (m.fr) { if (path.includes(m.el)) return this._endMove(false); const f = m.fr; this._frAt(m, e.clientX - f.wV / 2, e.clientY - Math.min(f.hV / 2, 30)); return this._endMove(true); }
    const t = m.hi ? path.find((n) => n.dataset && n.dataset.hi) || (path.some((n) => n.classList && n.classList.contains("home")) ? "near" : null) : path.find((n) => n.dataset && n.dataset.k && n.parentNode === m.el.parentNode);
    if (!t) return;
    if (t === m.el) return this._endMove(false);
    if (t === "near") { const q = this._nearHi({ x: e.clientX, y: e.clientY }, m.hi); if (!q) return; m.te = q.el; m.tgt = q.tgt; }
    else { m.te = t; m.tgt = m.hi ? t.dataset.hi : ""; }
    this._endMove(true);
  }
  _endMove(apply) {
    const m = this._mv; if (!m) return;
    clearInterval(m.as); clearTimeout(m.to); m.gh.remove();
    const el = m.el, grid = el.parentNode;
    el.classList.remove("moving");
    this.shadowRoot.querySelectorAll(".dtgt").forEach((x) => x.classList.remove("dtgt"));
    if (m.fr) { m.fr.pv.remove(); m.fr.g.style.marginBottom = ""; }
    if (apply) {
      if (m.fr) { if (m.slot) this._frDrop(m); }
      else if (m.hi) { if (m.tgt) this._hMove(m.hi, m.tgt); }
      else if (m.te) {
        grid.insertBefore(el, m.te.compareDocumentPosition(el) & 2 ? m.te.nextSibling : m.te);   // the card takes the place of the one it was dropped on
        const ctx = grid.dataset.grid; if (ctx) this._ordSet(ctx, Array.from(grid.children).filter((c) => c.dataset && c.dataset.k).map((c) => c.dataset.k));
      }
    }
    this._mv = null; this._sup = Date.now() + 400; this._hint("");
    this._last = null; this._draw(true);
  }
  /* ---------- free placement on Home: every item has its own cell on one grid and is dropped in any free spot ---------- */
  _frOn() { const o = this._c.hfree; return !(o && o.off); }
  _frPhone() { return this.getAttribute("data-dev") === "phone"; }
  /* the Home page: free placement on every screen, on a phone only in the Dashboard style (two columns) */
  _frHome() { return this._frOn() && (!this._frPhone() || this._hmx().style === "dash"); }
  _frPos(key) {
    if (!this._admin()) { try { const o = JSON.parse(localStorage.getItem("quint_hfree") || "null"); if (o && o[key]) return o[key]; } catch (e) {} }
    const o = (this._c.hfree || {}).pos; return (o && o[key]) || {};
  }
  _frSet(key, map) {
    if (this._admin()) { const o = (this._c.hfree = this._c.hfree || {}); o.pos = { ...(o.pos || {}), [key]: map }; this._save(); return; }
    try { const o = JSON.parse(localStorage.getItem("quint_hfree") || "null") || {}; o[key] = map; localStorage.setItem("quint_hfree", JSON.stringify(o)); } catch (e) { this._toast("Not enough space to save the arrangement"); }
  }
  /* one free grid: items = [{ fk, h (html), w (columns), cls, hr (tile rows) or a (measured height) }] */
  _frRender(ctx, items, o) {
    const n = o.n, E = (t) => this._esc(t), pk = ctx === "home" ? String(n) : ctx + "@" + n; this._frH = this._frH || {};
    items.forEach((it) => { it.h2 = it.a ? this._frH[pk + "|" + it.fk] || it.d || 12 : it.hr * 2; });
    const pos = this._frPlace(items.map((it) => ({ fk: it.fk, w: it.w, h: it.h2 })), n, this._frPos(pk));
    return `<div class="mxs fr ${o.cls}" data-pk="${E(pk)}" data-n="${n}" data-p="${o.p}" data-fg="${o.fg}" style="${o.style}">` + items.map((it) => {
      const [c, r] = pos[it.fk];
      return `<div class="${it.cls}" data-id="fi:${E(it.fk)}" data-fk="${E(it.fk)}" data-c="${c}" data-r="${r}" data-w="${it.w}" data-h="${it.h2}" style="grid-column:${c} / span ${it.w};grid-row:${r} / span ${it.h2}">${it.h}</div>`;
    }).join("") + `</div>`;
  }
  /* a page of device cards (Lighting, Climate, Media, Shades, Cameras...): every card can be dropped in any free spot */
  _frList(ctx, ids, minW, tm, classicStyle) {
    const sorted = this._sort(ctx, ids, (i) => "e:" + i);
    if (!this._frOn() || this._frPhone()) return `<div class="grid" data-grid="${ctx}"${classicStyle ? ` style="${classicStyle}"` : ""}>${this._cardsOf(ids, ctx)}</div>`;
    const w = this._w || 1024, area = Math.min(1500, w) - 88, n = Math.max(1, Math.floor((area + 16) / (minW * (tm ? this._m || 1 : 1) + 16)));
    return this._frRender(ctx, sorted.map((i) => ({ fk: "e:" + i, h: this._kw("e:" + i, this._card(i)), w: 1, a: 1, d: 10, cls: "fi fa" })), { n, p: 8, fg: 16, cls: "lp", style: `--mxt:repeat(${n},minmax(0,1fr))` });
  }
  /* first free spot for every item that has no place of its own yet; items with a saved place keep it */
  _frPlace(list, n, stored) {
    const occ = new Set(), out = {};
    const fits = (c, r, w, h) => { for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) if (occ.has(x + "," + y)) return false; return true; };
    const mark = (c, r, w, h) => { for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) occ.add(x + "," + y); };
    list.forEach((it) => {
      const s = stored[it.fk]; if (!Array.isArray(s)) return;
      const c = Math.max(1, Math.min(Math.max(1, n - it.w + 1), s[0] | 0)), r = Math.max(1, s[1] | 0);
      if (fits(c, r, it.w, it.h)) { out[it.fk] = [c, r]; mark(c, r, it.w, it.h); }
    });
    list.forEach((it) => {
      if (out[it.fk]) return;
      for (let r = 1; ; r++) for (let c = 1; c <= Math.max(1, n - it.w + 1); c++) if (fits(c, r, it.w, it.h)) { out[it.fk] = [c, r]; mark(c, r, it.w, it.h); return; }
    });
    return out;
  }
  /* a group of dashboard tiles under a heading (a room page: one group per category) */
  _dbGroup(title, ctx, hs, side) {
    const E = (t) => this._esc(t), hd = `<div class="dvh"><span>${E(title)}</span><small>${hs.length}</small></div>`;
    return hd + (this._frOn() ? this._mxFree([{ t: "g", h: hs }], true, ctx, side) : `<div class="mxs g dbd dvg" style="${this._mxStyle(this._dbCols(side))}">${hs.join("")}</div>`);
  }
  _mxFree(segs, dash, ctx, side) {
    const mo = this._hmx(), k = { s: 0.86, m: 1, l: 1.2 }[mo.size] || 1, z = this._z || 1, items = [], seen = new Set();
    segs.forEach((g) => g.h.forEach((h) => {
      let fk = (/data-id="([^"]+)"/.exec(h) || /data-hi="([^"]+)"/.exec(h) || [])[1] || g.t + items.length;
      while (seen.has(fk)) fk += "'"; seen.add(fk); items.push({ t: g.t, h, fk });
    }));
    const n = dash ? this._dbCols(side) : this._mxCols(items.filter((x) => x.t === "g").length), fg = dash ? 12 : 16, fu = dash ? 62 * k : 142 * z * k, zf = dash ? z : 1, p = (fu + fg) / 2;
    const wide = this.getAttribute("data-wide") === "1", area = (wide ? (this._w || 1024) - 88 : (this._w || 1024) - 56) - (side || 0), gV = fg * zf, colV = (area - gV * (n - 1)) / n;
    items.forEach((it) => {
      if (it.t === "b") { it.w = n; it.a = 1; it.d = 8; it.cls = "mxs b fi fa"; }
      else if (it.t === "f") { it.w = Math.max(1, Math.min(n, +((/data-fw="(\d+)"/.exec(it.h) || [])[1]) || 2)); it.a = 1; it.d = 10; it.cls = "fi fa"; }
      else if (it.t === "k") { it.w = Math.max(1, Math.min(n, Math.ceil((340 * z + gV) / (colV + gV)))); it.a = 1; it.d = 12; it.cls = "mxs k fi fa"; }
      else {
        const cl = ((/^<div class="([^"]*)"/.exec(it.h) || [])[1] || "").split(" "), has = (x) => cl.includes(x);
        let w = 1, r = 1;
        if (has("dbt")) { if (has("dbw")) { w = 2; r = has("nw") ? 2 : 3; } else if (has("dv")) { w = 2; r = 2; } else if (has("dk")) r = 3; else if (has("dl") || has("dc") || has("dm")) r = 2; }
        it.w = Math.min(n, w); it.hr = r; it.cls = "fi ft";
      }
    });
    return this._frRender(ctx || (this._frPhone() ? "homep" : "home"), items, { n, p, fg, cls: dash ? "dbd" : "tl", style: this._mxStyle(n) });
  }
  /* blocks and cards have the height of their content: measure it and give them that many rows, then draw once more */
  _frAfter() {
    const grids = this.shadowRoot.querySelectorAll(".mxs.fr"); this._frN = grids.length; if (!grids.length || this._mv) return;
    let ch = false;
    grids.forEach((g) => {
      const p = +g.dataset.p, pk = g.dataset.pk, gr = g.getBoundingClientRect(), sc = g.offsetWidth ? gr.width / g.offsetWidth : 1;
      g.querySelectorAll(":scope>.fi.fa").forEach((el) => {
        const h = el.getBoundingClientRect().height / sc; if (!h) return;
        const rows = Math.max(2, Math.ceil((h - 0.5) / p));
        if (rows !== +el.dataset.h) { this._frH[pk + "|" + el.dataset.fk] = rows; ch = true; }
      });
    });
    if (!ch) { this._frRe = 0; return; }
    if ((this._frRe = (this._frRe || 0) + 1) > 4) return;
    clearTimeout(this._frRt); this._frRt = setTimeout(() => { this._frRe = 0; }, 2500);
    this._last = null; this._draw(true);
  }
  _frBegin(m, fi) {
    const g = fi.parentNode, gr = g.getBoundingClientRect(), sc = g.offsetWidth ? gr.width / g.offsetWidth : 1, n = +g.dataset.n || 3;
    const gV = (+g.dataset.fg || 12) * sc, pV = (+g.dataset.p || 37) * sc, colV = (gr.width - gV * (n - 1)) / n, w = +fi.dataset.w, h = +fi.dataset.h, occ = [];
    g.querySelectorAll(":scope>.fi").forEach((o) => { if (o !== fi) occ.push({ c: +o.dataset.c, r: +o.dataset.r, w: +o.dataset.w, h: +o.dataset.h }); });
    const pv = document.createElement("div"); pv.className = "fpr"; g.appendChild(pv); g.style.marginBottom = Math.round(pV * 12) + "px";
    m.fi = fi; m.fr = { g, n, w, h, pV, gV, colV, occ, pv, pk: g.dataset.pk, snap: fi.classList.contains("ft"), wV: colV * w + gV * (w - 1), hV: pV * h - gV };
    m.slot = { c: +fi.dataset.c, r: +fi.dataset.r }; this._frShow(m);
  }
  _frShow(m) { const f = m.fr, s = m.slot; f.pv.style.gridColumn = `${s.c} / span ${f.w}`; f.pv.style.gridRow = `${s.r} / span ${f.h}`; }
  /* the item's top-left corner is at (left, top) on the screen: the nearest free spot there */
  _frAt(m, left, top) {
    const f = m.fr, gr = f.g.getBoundingClientRect(), mc = Math.max(1, f.n - f.w + 1), even = f.snap && f.h % 2 === 0;
    let c = Math.round((left - gr.left) / (f.colV + f.gV)) + 1, r = Math.round((top - gr.top) / f.pV) + 1;
    c = Math.max(1, Math.min(mc, c)); r = Math.max(1, r); if (even) r = 2 * Math.round((r - 1) / 2) + 1;
    const ok = (cc, rr) => !f.occ.some((o) => cc < o.c + o.w && cc + f.w > o.c && rr < o.r + o.h && rr + f.h > o.r);
    let s = { c, r };
    if (!ok(c, r)) {
      let bd = 1e15; s = null;
      for (let cc = 1; cc <= mc; cc++) for (let rr = 1; rr <= r + 60; rr += even ? 2 : 1) if (ok(cc, rr)) { const d = ((cc - c) * (f.colV + f.gV)) ** 2 + ((rr - r) * f.pV) ** 2; if (d < bd) { bd = d; s = { c: cc, r: rr }; } }
      if (!s) s = m.slot;
    }
    m.slot = s; this._frShow(m);
  }
  _frDrop(m) {
    const f = m.fr, map = {};
    f.g.querySelectorAll(":scope>.fi").forEach((o) => { map[o.dataset.fk] = [+o.dataset.c, +o.dataset.r]; });
    map[m.fi.dataset.fk] = [m.slot.c, m.slot.r];
    this._frSet(f.pk, map);
  }
  _hint(t, cancel) {
    const old = this.shadowRoot.getElementById("hint"); if (old) old.remove();
    if (!t) return;
    const h = document.createElement("div"); h.id = "hint"; h.className = "hint"; h.textContent = t;
    if (cancel) { const b = document.createElement("button"); b.textContent = "Cancel"; b.dataset.carry = "cancel"; h.appendChild(b); h.classList.add("hc"); }
    this.shadowRoot.appendChild(h);
  }
  _relevant(h) {
    if (Object.keys(h.states).length !== this._n) return true;
    for (const id of this._track) if (h.states[id] !== this._seen[id]) return true;
    return false;
  }
  _attrs(o, n) {
    const nt = (u) => (u || "").replace(/([?&])token=[^&]*&?/, "$1").replace(/[?&]$/, "");
    const keepSrc = o.tagName === "IMG" && nt(o.getAttribute("data-src")) === nt(n.getAttribute("data-src"));
    const ks = o.hasAttribute("data-ks");
    for (const a of Array.from(n.attributes)) {
      if ((keepSrc && a.name === "src") || (ks && a.name === "style")) continue;
      if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value);
    }
    for (const a of Array.from(o.attributes)) {
      if ((keepSrc && a.name === "src") || (ks && a.name === "style")) continue;
      if (!n.hasAttribute(a.name)) o.removeAttribute(a.name);
    }
  }
  _kof(x) { return x.nodeType === 1 ? x.getAttribute("data-k") || x.getAttribute("data-id") : null; }
  _patch(o, n, act) {
    if (n.nodeType === 3) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; return; }
    if (n.nodeType !== 1) return;
    if (o.hasAttribute("data-hl")) return;
    if (o.hasAttribute("data-lv")) { const v = n.getAttribute("data-lv"); if (o.getAttribute("data-lv") !== v) o.setAttribute("data-lv", v); return; }
    this._attrs(o, n);
    this._morph(o, n);
    if (o === act) return;
    if (o.tagName === "INPUT" && (o.type === "range" ? !this._drag : o.hasAttribute("data-rname") || o.hasAttribute("data-fname") || o.hasAttribute("data-uname"))) o.value = n.getAttribute("value") ?? "";
    if (o.tagName === "SELECT") { const sel = n.querySelector("option[selected]"); o.value = sel ? sel.value : ""; }
  }
  _morph(from, to) {
    const act = this.shadowRoot.activeElement, pool = new Map(), used = new Set();
    Array.from(from.childNodes).forEach((o) => { const k = this._kof(o); if (k) pool.set(k, o); });
    let cur = from.firstChild;
    Array.from(to.childNodes).forEach((n) => {
      const k = this._kof(n);
      let o = null, cand = null;
      if (k) { o = pool.get(k) || null; if (o) pool.delete(k); }
      else {
        cand = cur;
        while (cand && (used.has(cand) || this._kof(cand))) cand = cand.nextSibling;
        if (cand && cand.nodeType === n.nodeType && cand.nodeName === n.nodeName && (cand.nodeType !== 1 || !!cand.hasAttribute("data-lv") === !!n.hasAttribute("data-lv"))) o = cand;
      }
      if (o) {
        if (o === cur) cur = cur.nextSibling; else from.insertBefore(o, cur);
        used.add(o); this._patch(o, n, act); return;
      }
      const c = n.cloneNode(true);
      if (cand === cur && cand) { const nx = cur.nextSibling; from.replaceChild(c, cur); cur = nx; }
      else { from.insertBefore(c, cur); if (cand) from.removeChild(cand); }
      used.add(c);
    });
    Array.from(from.childNodes).forEach((x) => { if (!used.has(x)) from.removeChild(x); });
  }
  _h2() {
    if (this._h2v === undefined) {
      try { const e = performance.getEntriesByType("resource").find((x) => x.name.startsWith(location.origin) && x.nextHopProtocol); if (e) this._h2v = /^h[23]/.test(e.nextHopProtocol); } catch (e) {}
    }
    return !!this._h2v;
  }
  _haOn() {
    if (this._haOff === undefined) { try { this._haOff = localStorage.getItem("quint_haoff") === "1"; } catch (e) { this._haOff = false; } }
    return (this._c.eng || "auto") !== "std" && !this._haOff && typeof window.loadCardHelpers === "function";
  }
  _haHost(id, wall, snap) {
    const E = (t) => this._esc(t);
    return `<div class="hav ${wall ? "wallh" : ""}" data-id="ha:${wall ? "w:" : ""}${E(id)}" data-hl="1" data-ha="${E(id)}" style="background:#000 url('${E(snap)}') center/${wall ? "cover" : "contain"} no-repeat"></div>`;
  }
  _deep(root, sel) {
    const f = root.querySelector(sel); if (f) return f;
    for (const e of root.querySelectorAll("*")) { if (e.shadowRoot) { const r = this._deep(e.shadowRoot, sel); if (r) return r; } }
    return null;
  }
  async _mountHa() {
    if (!this._haOn()) return;
    const hosts = Array.from(this.shadowRoot.querySelectorAll(".hav[data-ha]")).filter((h) => !h._m);
    if (!hosts.length) return;
    hosts.forEach((h) => (h._m = true));
    let hp = null; try { hp = await window.loadCardHelpers(); } catch (e) {}
    if (!hp) { this._haFail("api"); return; }
    for (const h of hosts) {
      if (!h.isConnected) continue;
      const id = h.dataset.ha, wall = h.classList.contains("wallh");
      if (wall && hosts.length > 3) await new Promise((r) => setTimeout(r, 250));
      try {
        const card = await hp.createCardElement({ type: "picture-entity", entity: id, camera_view: "live", show_name: false, show_state: false, tap_action: { action: "none" }, hold_action: { action: "none" }, fit_mode: wall ? "cover" : "contain" });
        card.hass = this._h;
        ["--ha-card-border-radius:0", "--ha-card-box-shadow:none", "--ha-card-border-width:0", "--ha-card-background:transparent", "display:block", "width:100%", "height:100%"].forEach((x) => { const [k, v] = x.split(":"); card.style.setProperty(k, v); });
        if (!h.isConnected) continue;
        h._card = card; h.appendChild(card); this._haWatch(h, id, wall ? 28 : 12);
      } catch (e) { this._haFail(id); }
    }
  }
  /* sound of the big camera: the picture card of Home Assistant starts muted, so Intellect turns the sound on (and keeps it on) and offers a Sound button, because phones only allow sound after a tap */
  /* the big camera through the WebRTC of Home Assistant (chosen per intercom): low delay and sound. If Home Assistant cannot do it for this camera, the normal camera stream is shown instead */
  /* automatic: inside an app any camera is played by Intellect's own WebRTC player, so its sound is under Intellect's control; elsewhere the standard picture is kept. An intercom can force either way */
  _cvOn(ic, id) {
    if (!id || typeof RTCPeerConnection !== "function" || (this._cvBad || new Set()).has(id)) return false;
    const v = ic && ic.camera === id ? ic.view : "";
    return v === "webrtc" ? true : v === "std" ? false : this._isApp();
  }
  _cvStop() {
    this._cvtok = (this._cvtok || 0) + 1;
    try { if (this._cvpc) { this._cvpc.ontrack = null; this._cvpc.onconnectionstatechange = null; this._cvpc.close(); } } catch (e) {}
    try { if (this._cvun) this._cvun(); } catch (e) {}
    try { const v = this.shadowRoot && this.shadowRoot.querySelector("video[data-cvv]"); if (v) v.srcObject = null; } catch (e) {}
    this._cvpc = null; this._cvun = null; this._cvstream = null; this._cvKey = null; this._cvMsg = "";
  }
  _cvSet(t) { this._cvMsg = t; this._cvShow(); }
  _cvShow() { const e = this.shadowRoot && this.shadowRoot.querySelector(".camv .cvst"); if (e) e.textContent = this._cvMsg || this._camAud || ""; }
  _cvBind() {
    const v = this.shadowRoot && this.shadowRoot.querySelector("video[data-cvv]");
    if (!v || !this._cvstream || v.srcObject === this._cvstream) return;
    v.srcObject = this._cvstream; v.volume = 1; v.muted = !this._camSndPref();
    v.addEventListener("playing", () => this._camSndApply(), { once: true });
    if (this._camSndPref() && this._sndRoute()) { v.muted = true; try { const p0 = v.play(); if (p0 && p0.catch) p0.catch(() => {}); } catch (e) {} if (this._vRoute(v, true)) return; v.muted = false; }
    try { const pr = v.play(); if (pr && pr.catch) pr.catch(() => { v.muted = true; try { v.play().catch(() => {}); } catch (e) {} if (!this._camBlk) { this._camBlk = true; this._last = null; this._draw(true); } }); } catch (e) {}
  }
  async _cvStart(id) {
    const tok = (this._cvtok = (this._cvtok || 0) + 1), live = () => tok === this._cvtok && this._cam === id;
    const fail = (m) => { if (!live()) return; (this._cvBad = this._cvBad || new Set()).add(id); this._cvStop(); const ic0 = this._icList().find((x) => x.camera === id); if (ic0 && ic0.view === "webrtc") this._toast("Home Assistant WebRTC is not available for this camera" + (m ? ": " + m : "") + ". Showing the camera stream."); this._last = null; this._draw(true); };
    this._cvSet("Connecting…");
    try {
      let cfg = {};
      try { const r0 = await this._h.callWS({ type: "camera/webrtc/get_client_config", entity_id: id }); if (r0 && r0.configuration) cfg = r0.configuration; } catch (e) {}
      if (!live()) return;
      const pc = new RTCPeerConnection(cfg); this._cvpc = pc;
      pc.addTransceiver("video", { direction: "recvonly" }); pc.addTransceiver("audio", { direction: "recvonly" });
      pc.ontrack = (ev) => { if (!live()) return; this._cvstream = ev.streams && ev.streams[0] ? ev.streams[0] : new MediaStream([ev.track]); this._cvBind(); };
      pc.onconnectionstatechange = () => { if (!live()) return; if (pc.connectionState === "connected") this._cvSet(""); else if (pc.connectionState === "failed") fail("no connection"); };
      await pc.setLocalDescription(await pc.createOffer());
      await new Promise((ok) => { if (pc.iceGatheringState === "complete") return ok(); const t = setTimeout(ok, 1500); pc.addEventListener("icegatheringstatechange", () => { if (pc.iceGatheringState === "complete") { clearTimeout(t); ok(); } }); });
      if (!live()) return;
      const c = this._h && this._h.connection; if (!c || !c.subscribeMessage) return fail("");
      const un = await c.subscribeMessage((m) => {
        if (!live() || !m) return;
        if (m.type === "answer" && m.answer) pc.setRemoteDescription({ type: "answer", sdp: m.answer }).catch((e) => fail(e && e.message));
        else if (m.type === "candidate" && m.candidate) { try { Promise.resolve(pc.addIceCandidate(m.candidate)).catch(() => {}); } catch (e) {} }
        else if (m.type === "error") fail(m.message || m.code);
      }, { type: "camera/webrtc/offer", entity_id: id, offer: pc.localDescription.sdp });
      if (live()) this._cvun = un; else { try { un(); } catch (e) {} return; }
      setTimeout(() => { if (live() && !this._cvstream) fail("no picture"); }, 12000);
    } catch (e) { fail(e && (e.message || e.code)); }
  }
  /* sound on the intercom tile: off until you tap the speaker, then the tile shows the live picture with sound; tap again to mute */
  /* the intercom tile shows the quiet picture: sound belongs to the big camera (no speaker button on the tile) */
  _tileSndPref() { return false; }
  _tileVideos() { return Array.from((this.shadowRoot && this.shadowRoot.querySelectorAll(".icm .cvw .hav[data-ha]")) || []).map((h) => this._deep(h, "video")).filter(Boolean); }
  _tileSndApply() {
    const vs = this._tileVideos(); if (!vs.length || !this._tileSndPref()) return;
    vs.forEach((v) => {
      if (this._vOn(v)) return;
      this._vSet(v, true, () => { if (!this._tileBlk) { this._tileBlk = true; this._last = null; this._draw(true); } });
    });
    if (this._tileBlk && vs.every((v) => this._vOn(v) && !v.paused)) { this._tileBlk = false; this._tileBlkClr = Date.now(); this._last = null; this._draw(true); }
  }
  _tileSndToggle() {
    const blk = this._tileBlk || Date.now() - (this._tileBlkClr || 0) < 700;   // the tap itself may just have switched the sound on
    const on = !(this._tileSndPref() && !blk);
    try { localStorage.setItem("quint_tilesnd", on ? "1" : "0"); } catch (e) {}
    this._tileBlk = false; this._last = null; this._draw(true);
    if (on) this._tileSndApply();
  }
  /* the sound is on every time the camera opens; a mute with the speaker button lasts until the camera is closed */
  _camSndPref() { if (this._camMuted === true) return false; if (this._camMuted === false) return true; return !(this._c.snd && this._c.snd.cam === false); }
  _camVideo() { const w = this.shadowRoot && this.shadowRoot.querySelector(".camv video[data-cvv]"); if (w) return w; const h = this.shadowRoot && this.shadowRoot.querySelector(".camv .hav[data-ha]"); return h ? this._deep(h, "video") : null; }
  /* the Home Assistant app (Android WebView) often keeps a video silent even after a tap; there the sound is sent through the page's own audio engine, which the first tap has already switched on */
  _isApp() { try { return /Home ?Assistant|;\s?wv\)/i.test(navigator.userAgent || "") || !!window.externalApp || !!(window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.getExternalAuth); } catch (e) { return false; } }
  /* how camera sound is played: "std" the video itself, "route" through the page's audio engine; auto picks the engine inside an app */
  _sndM() { try { const m = localStorage.getItem("quint_sndm"); return m === "std" || m === "route" ? m : "auto"; } catch (e) { return "auto"; } }
  _sndRoute() { const m = this._sndM(); return m === "route" ? true : m === "std" ? false : this._isApp(); }
  _vAll() { const a = []; const c = this._camVideo(); if (c) a.push(c); this._tileVideos().forEach((v) => a.push(v)); return a; }
  _vInfo() {
    const v = this._vAll()[0];
    if (!v) { const o = this._vSeen; if (!o) return "open the camera or the intercom tile, then come back here"; const m = Math.max(1, Math.round((Date.now() - o.t) / 60000)); return "last seen " + (m < 2 ? "a moment ago" : m + " minutes ago") + ": " + o.s; }
    return this._vDesc(v);
  }
  _vDesc(v) {
    const r = v.__qr, tr = v.srcObject && v.srcObject.getAudioTracks ? v.srcObject.getAudioTracks().length : null;
    return (this._vOn(v) ? "sound on" : "sound off") + (r ? ", page audio" : ", video audio") + ", volume " + Math.round((r ? r.g.gain.value : v.volume) * 100) + "%" + (tr === null ? "" : tr ? ", the camera sends audio" : ", the camera sends no audio") + (this._ac ? ", engine " + this._ac.state : "");
  }
  _sndmSet(m) {
    try { localStorage.setItem("quint_sndm", m); } catch (e) {}
    this._vAll().forEach((v) => { if (v.__qr) this._vRoute(v, false); v.muted = true; });
    this._camBlk = false; this._tileBlk = false; this._last = null; this._draw(true);
    this._camSndGesture();
  }
  _vRoute(v, on) {
    try {
      const A = window.AudioContext || window.webkitAudioContext; if (!A || !v) return false;
      this._audioUnlock(); const ac = this._ac; if (!ac) return false;
      if (ac.state !== "running") { try { const pr = ac.resume(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) {} if (ac.state !== "running") return false; }
      let r = v.__qr; const st = v.srcObject;
      if (r && r.kind === "stream" && r.st !== st) { try { r.src.disconnect(); } catch (e) {} r = v.__qr = null; }
      if (!r) {
        r = { };
        if (st && st.getAudioTracks) { const tr = st.getAudioTracks(); if (!tr.length) return false; r.kind = "stream"; r.st = st; r.src = ac.createMediaStreamSource(new MediaStream(tr)); }
        else { if (!on) return false; r.kind = "el"; r.src = ac.createMediaElementSource(v); }
        r.g = ac.createGain(); r.src.connect(r.g); r.g.connect(ac.destination); v.__qr = r;
      }
      r.g.gain.value = on ? 1 : 0;
      if (r.kind === "stream") v.muted = true; else { v.muted = false; v.volume = 1; }
      if (on && v.paused) { try { const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) {} }
      return true;
    } catch (e) { return false; }
  }
  _vOn(v) { /* true when sound is on for this picture */
    if (v.__qr && v.__qr.g && v.__qr.g.gain.value > 0 && this._ac && this._ac.state === "running") return true;
    return !(v.muted || v.volume === 0);
  }
  _vSet(v, on, cb) {
    if (!on) { if (v.__qr) this._vRoute(v, false); v.muted = true; return; }
    if (this._sndRoute() && this._vRoute(v, true)) return;
    v.muted = false; v.volume = 1;
    try { const pr = v.play(); if (pr && pr.catch) pr.catch(() => { if (this._vRoute(v, true)) return; v.muted = true; try { v.play().catch(() => {}); } catch (e) {} if (cb) cb(); }); } catch (e) {}
  }
  _camSndApply() {
    const v = this._camVideo(); if (!v) return;
    if (!this._camSndPref()) { if (this._vOn(v)) this._vSet(v, false); return; }
    if (!this._vOn(v)) {
      this._vSet(v, true, () => { if (!this._camBlk) { this._camBlk = true; this._last = null; this._draw(true); } });
      if (this._vOn(v) && this._camBlk) { this._camBlk = false; this._last = null; this._draw(true); }
    } else if (this._camBlk) { this._camBlk = false; this._last = null; this._draw(true); }
  }
  /* a tap anywhere while the camera or the Live window is open: the phone allows sound inside a tap, so a muted picture is switched to sound now */
  _camSndGesture() {
    try {
      if (!this._cam && this._tileSndPref()) this._tileSndApply();
      if (this._g2Open && this._g2S && this._g2S.snd === false) { this._g2Snd(); }
      if (!this._cam || !this._camSndPref()) return;
      const v = this._camVideo(); if (!v || !(!this._vOn(v) || v.paused)) return;
      if (this._sndRoute() && this._vRoute(v, true)) { if (this._camBlk) { this._camBlk = false; this._last = null; this._draw(true); } return; }
      v.muted = false; v.volume = 1;
      const pr = v.play(); if (pr && pr.then) pr.then(() => { if (this._camBlk && !v.muted) { this._camBlk = false; this._last = null; this._draw(true); } }, () => { if (this._vRoute(v, true)) { this._camBlk = false; this._last = null; this._draw(true); return; } v.muted = true; try { v.play().catch(() => {}); } catch (e) {} });
    } catch (e) {}
  }
  _camSndTick() { try { const v0 = this._vAll()[0]; if (v0) this._vSeen = { t: Date.now(), s: this._vDesc(v0) }; } catch (e) {} if (!this._cam) { this._camBlk = false; this._camAud = ""; this._camNoA = 0; return; } if (!this._camBlk) this._camSndApply(); this._camAudChk(); }
  /* tells why there is no sound: the phone waits for a tap, or the camera sends no audio at all to Home Assistant */
  _camAudChk() {
    const v = this._camVideo(); let msg = "";
    if (v && this._camSndPref()) {
      if (this._camBlk) msg = "Tap the speaker button for sound";
      else if (v.readyState >= 2 && !v.paused && v.currentTime > 3 && this._vOn(v)) {
        let none = false; const st = v.srcObject;
        if (st && st.getAudioTracks) none = st.getAudioTracks().length === 0;
        else if (typeof v.webkitAudioDecodedByteCount === "number") none = v.webkitAudioDecodedByteCount === 0;
        this._camNoA = none ? (this._camNoA || 0) + 1 : 0;
        if (this._camNoA >= 3) msg = "No sound: this camera is not sending audio to Home Assistant";
      }
    }
    if (msg !== (this._camAud || "")) { this._camAud = msg; this._cvShow(); }
  }
  _camSndToggle() {
    const on = !(this._camSndPref() && !this._camBlk);
    this._camMuted = !on;
    this._camBlk = false;
    const v = this._camVideo();
    if (v) { if (on) { if (!(this._sndRoute() && this._vRoute(v, true))) { v.muted = false; v.volume = 1; try { const pr = v.play(); if (pr && pr.catch) pr.catch(() => { this._vRoute(v, true); }); } catch (e) {} } } else this._vSet(v, false); }
    this._last = null; this._draw(true);
  }
  _haWatch(h, id, lim) {
    let n = 0;
    const iv = setInterval(() => {
      n++;
      if (!h.isConnected) return clearInterval(iv);
      const v = this._deep(h, "video"), im = this._deep(h, "img");
      if ((v && v.readyState >= 2 && !v.paused && v.currentTime > 0) || (im && im.complete && im.naturalWidth > 0)) { clearInterval(iv); this._haOkN = (this._haOkN || 0) + 1; return; }
      if (n >= (lim || 12)) { clearInterval(iv); this._haFail(id); }
    }, 1000);
  }
  _haFail(id) {
    (this._haBad = this._haBad || new Set()).add(id);
    if (!this._haOkN && (this._haBad.size >= 2 || id === "api")) { this._haOff = true; try { localStorage.setItem("quint_haoff", "1"); } catch (e) {} }
    this._last = null; this._draw(true);
  }
  _snapLoad(img, base, cb) {
    const u = base + (base.includes("?") ? "&" : "?") + "t=" + Date.now();
    const old = img._obj, swap = (src, obj) => {
      const go = () => {
        img._obj = obj || null;
        if (old) img.addEventListener("load", () => URL.revokeObjectURL(old), { once: true });
        img.src = src; cb(true);
      };
      const d = new Image(); d.src = src;
      if (d.decode) d.decode().then(go, go); else go();
    };
    if (this._noFetch || typeof fetch !== "function") { const t = new Image(); t.onload = () => swap(u, null); t.onerror = () => cb(false); t.src = u; return; }
    const ac = typeof AbortController !== "undefined" ? new AbortController() : null, to = setTimeout(() => ac && ac.abort(), 12000);
    fetch(u, { cache: "no-store", signal: ac ? ac.signal : undefined }).then((r) => { if (!r.ok) throw new Error("http"); return r.blob(); })
      .then((bl) => { clearTimeout(to); swap(URL.createObjectURL(bl), true); })
      .catch((e) => { clearTimeout(to); if (e && e.name === "TypeError") this._noFetch = true; cb(false); });
  }
  _refreshCams() {
    if (document.hidden || this._cam) return;
    const wall = this._v && this._v.p === "camwall", now = Date.now(), vh = window.innerHeight || 800;
    const n = this.shadowRoot.querySelectorAll(".wallg .wt").length;
    const gap = wall ? (n <= 4 ? 1200 : n <= 9 ? 2200 : n <= 16 ? 3200 : 4500) : 3000;
    let busy = 0;
    const list = Array.from(this.shadowRoot.querySelectorAll("img.cam[data-src]"));
    list.forEach((img) => { if (img._busy && now - img._busy > 12000) { img._busy = 0; } if (img._busy) busy++; });
    const cap = wall ? (n <= 8 ? 2 : 3) : 4;
    list.filter((img) => !img._busy && (img._due || 0) <= now).sort((a, b) => (a._due || 0) - (b._due || 0)).forEach((img) => {
      if (busy >= cap) return;
      const r = img.getBoundingClientRect();
      if (r.bottom < -150 || r.top > vh + 150 || (!r.width && !r.height)) return;
      img._busy = now; busy++;
      this._snapLoad(img, img.dataset.src, (ok) => { img._busy = 0; img._due = Date.now() + (ok ? gap : 5000); });
    });
  }
  /* an app built around a WebView can lay the page out much wider than the screen (zoomed-out look) or give it no height (blank); both are repaired here */
  _viewFix() {
    try {
      const sw = (window.screen && window.screen.width) || 0, iw = window.innerWidth || 0;
      this._zoomed = !!(sw && sw <= 700 && iw >= sw * 1.5);
      if (this._zoomed) {
        let m = document.querySelector('meta[name="viewport"]');
        if (!m) { m = document.createElement("meta"); m.name = "viewport"; document.head.appendChild(m); }
        const want = "width=device-width, initial-scale=1, viewport-fit=cover";
        if (m.getAttribute("content") !== want) m.setAttribute("content", want);
      }
      const ih = window.innerHeight || 0;
      if (this.clientHeight < 120 && ih > 200) { this.style.setProperty("--vh", ih + "px"); this._vhFix = true; }
      else if (this._vhFix && this.clientHeight >= 120) { this.style.removeProperty("--vh"); this._vhFix = false; }
    } catch (e) {}
  }
  _layout() {
    this._viewFix();
    const w = this.clientWidth || window.innerWidth || 1024, auto = this._zoomed ? "phone" : w < 600 ? "phone" : w < 1200 ? "tablet" : "desktop";
    let dev = localStorage.getItem("quint_dev") || "auto";
    if (!["phone", "tablet", "desktop"].includes(dev)) dev = auto;
    const wide = dev !== "phone" && w >= 900 ? "1" : "0";
    if (this.getAttribute("data-dev") !== dev) this.setAttribute("data-dev", dev);
    if (this.getAttribute("data-wide") !== wide) this.setAttribute("data-wide", wide);
    if (this.getAttribute("data-nav") !== "bar") this.setAttribute("data-nav", "bar");
    this._applyTs();
    clearTimeout(this._h3t); this._h3t = setTimeout(() => { if (this._loaded && this._h3dNeedsFit()) this._mountLv(); }, 250);
    if (this._auto !== auto || this._w !== w) { this._auto = auto; this._w = w; this._slide(); if (this._loaded && this._v.p === "home" && (this._cols() !== this._colsN || this._frN)) this._draw(true); if (this._loaded && this._v.p === "camwall") this._draw(true); }
  }
  _slide() {
    try {
      const tb = this.shadowRoot.querySelector(".tabs2"), ind = tb && tb.querySelector(".tind"), a = tb && tb.querySelector("button.t.act");
      if (!ind) return;
      if (!a || !a.offsetWidth) { ind.style.opacity = "0"; return; }
      const first = !this._slid; this._slid = true;
      if (first) ind.style.transition = "none";
      ind.style.opacity = "1"; ind.style.width = a.offsetWidth + "px"; ind.style.transform = `translateX(${a.offsetLeft}px)`; ind.style.setProperty("--gl", (a.dataset.c || "#e8c98f") + "99");
      if (first) { void ind.offsetWidth; ind.style.transition = ""; }
      if (tb.scrollWidth > tb.clientWidth + 2) tb.scrollTo({ left: Math.max(0, a.offsetLeft - (tb.clientWidth - a.offsetWidth) / 2), behavior: first ? "auto" : "smooth" });
    } catch (e) {}
  }
  _time() { return this._clock(); }
  connectedCallback() {
    this._applyBg(); this._layout(); this._hInit(); this._pInit();
    if (typeof ResizeObserver !== "undefined") { this._ro = new ResizeObserver(() => this._layout()); this._ro.observe(this); }
    this._wrs = () => this._layout(); window.addEventListener("resize", this._wrs);
    this._qb = () => this._backJs(); window.quintBack = this._qb;
    this._kd = (e) => { if (e.key === "Escape" && this._cam) { this._cam = null; this._camFb = false; this._draw(true); } };
    window.addEventListener("keydown", this._kd);
    this._iv2 = setInterval(() => { this._refreshCams(); }, 700); this._iv5 = setInterval(() => { if (this._h && this._ics().some((x) => x.bell && x.bell.startsWith("event."))) this._draw(); }, 5000);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this._slide());
    this._iv3 = setInterval(() => {
      if (!this._cam) { this._camId = null; return; }
      if (document.hidden) return;
      const img = this.shadowRoot.querySelector("img.camx"); if (!img || !img.dataset.snap) return;
      if (!this._camFb) { if (!img.dataset.ok && Date.now() - (this._camSince || 0) > 9000) { this._camFb = true; this._draw(true); } return; }
      if (img._busy && Date.now() - img._busy < 8000) return;
      img._busy = Date.now(); this._snapLoad(img, img.dataset.snap, () => { img._busy = 0; });
    }, 1000);
    this._lastAct = Date.now(); this._actf = () => this._act(); this._visf = () => { if (!document.hidden) this._wake(); };
    ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"].forEach((ev) => window.addEventListener(ev, this._actf, { passive: true, capture: true }));
    document.addEventListener("visibilitychange", this._visf);
    /* phones and the Home Assistant app only allow sound after a tap: the first touch switches the alert sound on */
    this._auf = () => { this._audioUnlock(); this._camSndGesture(); if (this._voWakeOn() && !this._voWk) this._voWakeTick(true); this._voPrime(); };
    this._iv7 = setInterval(() => { if (this._cam && Date.now() < (this._camFast || 0)) { try { this._camSndApply(); } catch (e) {} } }, 300);
    ["pointerdown", "touchend", "click", "keydown"].forEach((ev) => window.addEventListener(ev, this._auf, { passive: true, capture: true }));
    this._iv6 = setInterval(() => { this._ambTick(); this._keepAwake(); this._ntfTick(); if (!this._tileBlk) this._tileSndApply(); this._camSndTick(); this._h3dBarTick(); this._fxSync(); this._h3dBackTick(); this._kxTick(); this._hbTick(); }, 1000);
    this._ivV = setInterval(() => { try { this._voWakeTick(); } catch (e) {} try { this._voTimerTick(); } catch (e) {} try { this._voOrbTick(); } catch (e) {} }, 500);   /* the voice assistant has its own clock: a fault in another tick can never stop the listener */
    this._iv = setInterval(() => { const r = this.shadowRoot; this._tickClock(); const m = r.querySelector(".tm"); if (m) m.textContent = this._time(); }, 1000);
  }
  disconnectedCallback() { clearInterval(this._ivP); clearInterval(this._ivV); if (this._pfVis) { document.removeEventListener("visibilitychange", this._pfVis); this._pfVis = null; } this._voWakeStop(); this._g2Stop(); this._cvStop(); this._hOff(); clearInterval(this._iv4); clearInterval(this._iv); clearInterval(this._iv2); clearInterval(this._iv3); clearInterval(this._iv5); clearInterval(this._iv6); clearInterval(this._iv7); clearInterval(this._nsi); this._wakeOff(); if (this._amb) this._ambHide(); if (this._actf) ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"].forEach((ev) => window.removeEventListener(ev, this._actf, true)); if (this._visf) document.removeEventListener("visibilitychange", this._visf); if (this._auf) ["pointerdown", "touchend", "click", "keydown"].forEach((ev) => window.removeEventListener(ev, this._auf, { capture: true })); window.removeEventListener("keydown", this._kd); if (this._ro) { this._ro.disconnect(); this._ro = null; } if (this._wrs) window.removeEventListener("resize", this._wrs); if (window.quintBack === this._qb) delete window.quintBack; Object.values(this._tsub || {}).forEach((p) => p.then((u) => u()).catch(() => {})); this._tsub = {}; this._conn = null; }
  set panel(p) { this._title = (p && p.config && p.config.title) || "Intellect"; this._neon = (p && p.config && p.config.neon) || this._neon || null; }
  set narrow(n) { if (n === this._narrow) return; this._narrow = n; this._draw(true); }
  set route(r) {}
  setConfig(config) { this._title = (config && config.title) || "Intellect"; }
  getCardSize() { return 12; }
  static getStubConfig() { return { title: "Intellect" }; }

  set hass(h) {
    this._h = h;
    if (!this._loading) { this._loading = true; this._loadCfg(); }
    if (this._lvc) Object.values(this._lvc).forEach((e) => (e.hass = h));
    if (this._h3el) Object.values(this._h3el).forEach((e) => (e.hass = h));
    if (this._h3panel) this._h3panel.hass = h;
    if (this.shadowRoot) this.shadowRoot.querySelectorAll("[data-hl]").forEach((x) => { if (x._card) x._card.hass = h; });
    if (this._loaded && h.connection !== this._conn) { this._conn = h.connection; this._tsub = {}; this._syncTpl(); this._ntfSub(); this._nQuiet = Date.now() + 20000; }
    if (this._loaded) this._ntfScan(h);
    if (this._loaded) { try { this._icAutoTick(); } catch (e) {} }
    if (!this._c.rooms.length && h.areas && Object.keys(h.areas).length) this._importRooms(false);
    if (this._loaded && this._track && !this._relevant(h)) return;
    if (this._pending) return;
    this._pending = setTimeout(() => { this._pending = null; this._draw(); }, 250);
  }

  /* ---------- helpers ---------- */
  _save(now) {
    localStorage.setItem(KEY, JSON.stringify(this._c));
    if (this._v.p === "settings" && !now) { this._dirty = true; return; }
    if (now) { this._dirty = false; this._snap = JSON.stringify(this._c); }
    this._push();
  }
  _push() {
    if (!this._h || !this._srv) return;
    clearTimeout(this._st);
    this._st = setTimeout(() => this._h.callApi("POST", "quint/config", this._c).catch(() => {}), 300);
  }
  _revert() {
    try { const pm = { perms: this._c.perms, manager: this._c.manager, upInstall: this._c.upInstall, upRestart: this._c.upRestart }; this._c = { ...FRESH(), ...JSON.parse(this._snap), ...pm }; } catch (e) {}
    localStorage.setItem(KEY, JSON.stringify(this._c));
    this._dirty = false; this._applyBg(); this._applyTs(); this._syncTpl();
  }
  _toast(t) { this._hint(t); clearTimeout(this._tt); this._tt = setTimeout(() => this._hint(""), 1800); }
  _look() { return !(this._c && this._c.noLook && !this._admin() && !this._mgr()); }
  _bgu() { if (!this._look()) return null; try { return JSON.parse(localStorage.getItem("quint_bgu") || "null"); } catch (e) { return null; } }
  _applyBg() {
    if (this._rbgOn) { this.style.setProperty("--qbg-img", `url("${this._rbgOn}")`); const dr = this._rbgOn.startsWith("data:image/svg"); this.style.setProperty("--qbg-dim", dr ? "0.62" : "0.5"); this.style.setProperty("--qbg-blur", dr ? "5px" : "0px"); return; }
    const u = this._bgu(), b = { preset: "midnight", mode: "preset", dim: 0, blur: 0, ...(u || this._c.bg || {}) }, data = u ? u.data : this._bgData;
    const img = b.mode === "image" && data ? `url("${data}")` : BG[b.preset] || BG.midnight;
    this.style.setProperty("--qbg-img", img);
    this.style.setProperty("--qbg-dim", String(Math.max(0, Math.min(80, +b.dim || 0)) / 100));
    this.style.setProperty("--qbg-blur", Math.max(0, Math.min(20, +b.blur || 0)) + "px");
    this._applySv();
  }
  _loadBg() {
    this._h.callApi("GET", "quint/roomimg").then((d) => { this._rsrv = d && typeof d === "object" ? d : {}; this._applySv(); this._draw(); }).catch(() => {});
    this._h.callApi("GET", "quint/background").then((d) => { this._bgData = (d && d.data) || ""; this._applyBg(); this._draw(); }).catch(() => {});
  }
  _bgLocal(patch) {
    try {
      let u = this._bgu();
      if (!u) { const b = { preset: "midnight", mode: "preset", dim: 0, blur: 0, ...(this._c.bg || {}) }; u = { ...b }; if (b.mode === "image" && this._bgData) u.data = this._bgData; else u.mode = "preset"; }
      localStorage.setItem("quint_bgu", JSON.stringify({ ...u, ...patch }));
    } catch (e) { this._toast("Not enough space to save the picture"); }
    this._applyBg();
  }
  async _pickBg(file) {
    try {
      const url = URL.createObjectURL(file), img = new Image();
      await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = url; });
      const sc = Math.min(1, 1920 / Math.max(img.width, img.height)), cv = document.createElement("canvas");
      cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url);
      const data = cv.toDataURL("image/jpeg", 0.8);
      await this._h.callApi("POST", "quint/background", { data });
      this._bgData = data;
      this._c.bg = { dim: 35, ...(this._c.bg || {}), mode: "image" };
      this._save(); this._applyBg(); this._draw(true); this._toast("Photo uploaded — press Save");
    } catch (e) { this._toast("Could not use that photo"); }
  }
  _importCfg(o) {
    const c = this._c;
    (o.rooms || []).forEach((r) => { if (r && r.id && !c.rooms.some((x) => x.id === r.id)) c.rooms.push(r); });
    Object.assign(c.map, o.map || {}); c.hide = [...new Set([...(c.hide || []), ...(o.hide || [])])];
    Object.entries(o.custom || {}).forEach(([k, a]) => { c.custom[k] = c.custom[k] || []; (a || []).forEach((it) => { if (it && !c.custom[k].some((x) => x.uid && x.uid === it.uid)) c.custom[k].push(it); }); });
    c.order = { ...(c.order || {}), ...(o.order || {}) };
    ["name", "title", "bg", "pills"].forEach((k) => { if (o[k]) c[k] = o[k]; });
    if (typeof o.credit === "string") c.credit = o.credit;
    if (o.kinds && typeof o.kinds === "object" && !Array.isArray(o.kinds)) { const T = {}; Object.keys(o.kinds).slice(0, 2000).forEach((k) => { if (/^[a-z_]+\.[a-z0-9_]+$/.test(k) && KINDS[o.kinds[k]]) T[k] = o.kinds[k]; }); c.kinds = T; } if (o.types && typeof o.types === "object" && !Array.isArray(o.types)) { const T = {}; Object.keys(o.types).slice(0, 2000).forEach((k) => { if (/^[a-z_]+\.[a-z0-9_]+$/.test(k) && ["lights", "shades", "climate", "media", "security", "other"].includes(o.types[k])) T[k] = o.types[k]; }); c.types = T; } if (typeof o.schedAll === "boolean") c.schedAll = o.schedAll; if (typeof o.tidyNames === "boolean") c.tidyNames = o.tidyNames; if (typeof o.sortNames === "boolean") c.sortNames = o.sortNames;
    if (o.voice && typeof o.voice === "object") c.voice = { on: o.voice.on !== false, speak: o.voice.speak !== false, ha: o.voice.ha !== false, lang: String(o.voice.lang || "").slice(0, 20), chime: o.voice.chime !== false, follow: o.voice.follow !== false, short: o.voice.short === true, orb: o.voice.orb !== false, agent: String(o.voice.agent || "").slice(0, 60), word: String(o.voice.word || "").slice(0, 60) };
    if (o.snd && typeof o.snd === "object") c.snd = { cam: o.snd.cam !== false, tile: o.snd.tile === true };
    if (Array.isArray(o.hlist)) c.hlist = o.hlist.filter((x) => typeof x === "string");
    else if (o.hlay && Array.isArray(o.hlay.l) && Array.isArray(o.hlay.r)) c.hlist = [...o.hlay.l, ...o.hlay.r].filter((x) => typeof x === "string");
    if (Array.isArray(o.hbOrder)) c.hbOrder = o.hbOrder.filter((x) => ["clock", "wx", "greet", "scenes"].includes(x));
    if (o.tiles) c.tiles = { ...(c.tiles || {}), ...o.tiles };
    if (o.devCards && typeof o.devCards === "object") { const dc = {}; Object.keys(o.devCards).slice(0, 2000).forEach((k) => { const x = o.devCards[k]; if (x && typeof x === "object") dc[k] = { ...(typeof x.home === "boolean" ? { home: x.home } : {}), ...(typeof x.room === "boolean" ? { room: x.room } : {}), ...(["tile", "card", "mini"].includes(x.look) ? { look: x.look } : {}), ...(typeof x.name === "string" && x.name ? { name: x.name.slice(0, 40) } : {}) }; }); c.devCards = dc; }
    if (["room", "home", "both", "none"].includes(o.devNew)) c.devNew = o.devNew;
    if (typeof o.manual === "boolean") c.manual = o.manual;
    if (["photo", "art", "none"].includes(o.rpic)) c.rpic = o.rpic;
    if (Array.isArray(o.added)) c.added = o.added.filter((x) => typeof x === "string").slice(0, 3000);
    if (o.thermo && typeof o.thermo === "object") c.thermo = o.thermo;
    if (o.sec && typeof o.sec === "object") c.sec = o.sec;
    if ([1, 2, 3, 4, 9].includes(+o.scnCols)) c.scnCols = +o.scnCols;
    if (o.grp && typeof o.grp === "object") c.grp = { on: o.grp.on === true, ...(Array.isArray(o.grp.types) ? { types: o.grp.types.filter((x) => typeof x === "string").slice(0, 10) } : {}), ...(Array.isArray(o.grp.groups) ? { groups: o.grp.groups.filter((g) => g && typeof g === "object").slice(0, 30) } : {}) };
    if (Array.isArray(o.kt)) c.kt = o.kt.filter((t) => t && /^[a-z0-9_]{1,24}$/.test(t.id || "")).slice(0, 20);
    if (["tile", "card", "mini"].includes(o.devLook)) c.devLook = o.devLook;
    if (["name", "room", "type"].includes(o.devSort)) c.devSort = o.devSort;
    if (o.devShow && typeof o.devShow === "object") c.devShow = { room: o.devShow.room !== false, sub: !!o.devShow.sub, ctl: o.devShow.ctl !== false };
    if (o.intercoms) c.intercoms = o.intercoms; else if (o.intercom) { c.intercoms = [{ id: "ic1", ...o.intercom }]; delete c.intercom; }
    if (Array.isArray(o.scenes)) o.scenes.forEach((x) => { if (x && x.id && !(c.scenes || []).some((y) => y.id === x.id)) (c.scenes = c.scenes || []).push(x); });
    ["noClock", "noScenes", "noWeather", "noRooms"].forEach((k) => { if (typeof o[k] === "boolean") c[k] = o[k]; });
    if (TSIZES[o.tsz]) c.tsz = o.tsz;
    if (o.tszd && typeof o.tszd === "object") { const d = {}; ["phone", "tablet", "desktop"].forEach((k) => { const v = +o.tszd[k]; if (Number.isFinite(v) && v >= 50 && v <= 150) d[k] = Math.round(v); }); if (Object.keys(d).length) c.tszd = d; }
    if (o.tileAlpha !== undefined && Number.isFinite(+o.tileAlpha)) c.tileAlpha = Math.max(0, Math.min(100, Math.round(+o.tileAlpha)));
    if (o.eng === "std" || o.eng === "auto") c.eng = o.eng;
    if (o.cks === "analog" || o.cks === "digital") c.cks = o.cks;
    if (o.push && typeof o.push === "object") { const tg0 = (Array.isArray(o.push.targets) ? o.push.targets : []).filter((t) => typeof t === "string" && /^mobile_app_[a-z0-9_]{1,60}$/.test(t)).slice(0, 12); c.push = { on: o.push.on === true, targets: tg0, all: "all" in o.push ? o.push.all === true : !tg0.length }; }
    if (o.ntf && typeof o.ntf === "object") { const x = o.ntf, y = {}; if (typeof x.on === "boolean") y.on = x.on; if ([3, 5, 10, 30].includes(+x.mins)) y.mins = +x.mins; if (x.types && typeof x.types === "object") { y.types = {}; Object.keys(NT).forEach((k) => { if (typeof x.types[k] === "boolean") y.types[k] = x.types[k]; }); } c.ntf = y; }
    if (o.scr && typeof o.scr === "object") { const x = o.scr, y = {}; if (typeof x.awake === "boolean") y.awake = x.awake; if (typeof x.night === "boolean") y.night = x.night; if (["off", "aurora", "night", "analog", "frame", "home", "a", "b", "c"].includes(x.idle)) y.idle = { a: "analog", b: "aurora", c: "night" }[x.idle] || x.idle; ["mins", "n1", "n2"].forEach((k) => { if (Number.isFinite(+x[k])) y[k] = +x[k]; }); c.scr = y; }
    if (typeof o.clockTile === "boolean") c.clockTile = o.clockTile;
    if (o.wall && typeof o.wall === "object") c.wall = o.wall;
    c.svcTitle = { ...(c.svcTitle || {}), ...(o.svcTitle || {}) };
    c.svcHide = [...new Set([...(c.svcHide || []), ...(o.svcHide || [])])];
    if (o.svcOrder) c.svcOrder = o.svcOrder;
    this._save(); this._applyBg(); this._syncTpl(); this._draw(true);
  }
  _swap(arr, i, d) { const j = i + d; if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; }
  _sact(a, v) {
    const c = this._c;
    if (a === "icsel") { this._icSel = +v; return this._draw(true); }
    if (a === "rdsel") { this._rd = v; return this._draw(true); }
    if (a === "pl") return this._plAct(v);
    if (a === "pushtest") {
      this._toast("Sending…");
      Promise.resolve(this._h.callApi("POST", "quint/config", c)).then(() => this._h.callApi("POST", "quint/push", {})).then((r) => this._toast(r && r.sent ? "Sent to " + r.sent + " phone" + (r.sent > 1 ? "s" : "") + (r.missing && r.missing.length ? " (not found: " + r.missing.join(", ") + ")" : "") : "No phone could be reached. Check that the Home Assistant app is signed in")).catch((e) => this._toast("Could not send: " + this._err(e, "error")));
      return;
    }
    if (a === "save") { this._push(); this._dirty = false; this._snap = JSON.stringify(c); this._toast("Saved"); this._draw(true); return; }
    if (a === "close") { if (this._dirty && !confirm("Discard unsaved changes?")) return; if (this._dirty) this._revert(); return this._nav("home"); }
    if (a === "reset") {
      if (!confirm("Reset everything? Rooms, device assignments, titles and custom cards are cleared. Press Close afterwards to undo, or Save to keep it.")) return;
      this._c = FRESH(); this._importRooms(false); this._applyBg(); this._syncTpl(); this._save(); this._draw(true); return;
    }
    if (a === "export") {
      const al = document.createElement("a"); al.href = URL.createObjectURL(new Blob([JSON.stringify({ quint: VER, ...c }, null, 2)], { type: "application/json" }));
      al.download = "quint-settings.json"; al.click(); setTimeout(() => URL.revokeObjectURL(al.href), 2000); return;
    }
    if (a === "bgp") c.bg = { ...(c.bg || {}), preset: v, mode: "preset" };
    else if (a === "bgm") c.bg = { ...(c.bg || {}), mode: "image" };
    else if (a === "bgx") { this._h.callApi("DELETE", "quint/background").catch(() => {}); this._bgData = ""; c.bg = { ...(c.bg || {}), mode: "preset" }; }
    else if (a === "svcvis") c.svcHide = (c.svcHide || []).includes(v) ? c.svcHide.filter((x) => x !== v) : [...(c.svcHide || []), v];
    else if (a === "svcup" || a === "svcdn") { const full = this._svcsAll(), ci = full.indexOf("clock"), l = this._svcsList(); this._swap(l, l.indexOf(v), a === "svcup" ? -1 : 1); if (ci >= 0) l.splice(Math.min(ci, l.length), 0, "clock"); c.svcOrder = l; }
    else if (a === "rup" || a === "rdn") this._swap(c.rooms, +v, a === "rup" ? -1 : 1);
    else if (a === "fup" || a === "fdn") this._swap(c.floors, +v, a === "fup" ? -1 : 1);
    else if (a === "pill") { const P = c.pills || ["lights", "climate", "security"]; c.pills = P.includes(v) ? P.filter((x) => x !== v) : [...P, v]; }
    else if (a === "tile") { const i = v.indexOf("|"), k = v.slice(0, i), id = v.slice(i + 1); c.tiles = c.tiles || {}; const cur = new Set(this._tileIds(k)); cur.has(id) ? cur.delete(id) : cur.add(id); c.tiles[k] = [...cur]; }
    else if (a === "tileauto") { if (c.tiles) delete c.tiles[v]; }
    else if (a === "icflag") { const ic = this._icCur(); if (ic) ic[v] = !ic[v]; }
    else if (a === "icunifi") this._icUnifi();
    else if (a === "auto") { const l = new Set(c.autos || []); l.has(v) ? l.delete(v) : l.add(v); c.autos = [...l]; }
    else if (a === "autoclear") c.autos = [];
    else if (a === "spadd") { const pre = this._secPresets()[0][2]; this._spD = { k: "card", i: -1, name: "", page: true, home: false, parts: { ...pre }, recent: 5, extra: [] }; this._spDom = ""; this._spOpen = true; }
    else if (a === "spaddal") { this._spD = { k: "alarm", i: -1, name: "", panel: this._secPanelAuto(), modes: this._secModes().map((m) => m[0]), page: true, home: false }; this._spOpen = true; }
    else if (a === "spm") { const w = this._spD; if (w && w.modes) w.modes = w.modes.includes(v) ? w.modes.filter((x) => x !== v) : [...w.modes, v]; this._last = null; }
    else if (a === "spedit") {
      const o = this._secOpts();
      if (v === "main") this._spD = { k: "main", i: -1, name: o.title, page: o.page, home: this._spHome("main") >= 0, parts: { ...o.show }, recent: o.recent, extra: [] };
      else if (((c.custom.security || [])[+v] || {}).kind === "alarm") { const it = c.custom.security[+v]; this._spD = { k: "alarm", i: +v, uid: it.uid, name: it.name || "", panel: it.panel || "", modes: Array.isArray(it.modes) ? it.modes.slice() : this._secModes().map((m) => m[0]), page: !it.off, home: this._spHome(it.uid) >= 0 }; }
      else { const it = (c.custom.security || [])[+v]; if (!it) return; this._spD = { k: "card", i: +v, uid: it.uid, name: it.name || "", page: !it.off, home: this._spHome(it.uid) >= 0, parts: { ...o.show, ...(it.parts || {}) }, recent: 5, extra: (it.extra || []).slice() }; }
      this._spDom = ""; this._spOpen = true;
    }
    else if (a === "spclose") { this._spOpen = false; this._spD = null; }
    else if (a === "spg") { if (this._spD) this._spD.page = !this._spD.page; this._last = null; }
    else if (a === "sph") { if (this._spD) this._spD.home = !this._spD.home; this._last = null; }
    else if (a === "spp") { if (this._spD && v in this._spD.parts) this._spD.parts[v] = !this._spD.parts[v]; this._last = null; }
    else if (a === "spr") { if (this._spD) this._spD.recent = +v; this._last = null; }
    else if (a === "spxd") { if (this._spD) this._spD.extra = this._spD.extra.filter((x) => x !== v); this._last = null; }
    else if (a === "sphome") { this._spSetHome(v, this._spHome(v) < 0); this._save(true); }
    else if (a === "spmv") { const [i, d] = v.split("|").map(Number); this._swap(c.custom.security || [], i, d); this._save(true); this._syncTpl(); }
    else if (a === "spdel") { const l = c.custom.security || [], it = l[+v]; if (!it) return; this._spSetHome(it.uid, false); l.splice(+v, 1); this._spOpen = false; this._spD = null; this._save(true); this._syncTpl(); }
    else if (a === "spsave") {
      const w = this._spD; if (!w) return;
      const nm = String(w.name || "").replace(/[<>&"'\\]/g, "").trim().slice(0, 30);
      if (w.k === "alarm") {
        if (!w.panel || !this._h.states[w.panel]) return this._toast("Choose the alarm panel");
        const l = (c.custom.security = c.custom.security || []); let it = w.i >= 0 ? l[w.i] : null;
        if (!it) { it = { type: "security", kind: "alarm", uid: this._uid() }; l.push(it); }
        it.name = nm; it.panel = w.panel; it.modes = w.modes.slice(); if (w.page) delete it.off; else it.off = true;
        this._spSetHome(it.uid, w.home); this._spOpen = false; this._spD = null; this._save(true); this._syncTpl(); return this._toast("Saved");
      }
      if (!Object.values(w.parts).some(Boolean)) return this._toast("Choose at least one thing for the card to show");
      if (w.k === "main") { c.sec = { ...(c.sec || {}), title: nm || "Security", page: !!w.page, show: { ...w.parts }, recent: w.recent }; this._spSetHome("main", w.home); }
      else {
        const l = (c.custom.security = c.custom.security || []); let it = w.i >= 0 ? l[w.i] : null;
        if (!it) { it = { type: "security", uid: this._uid() }; l.push(it); }
        it.name = nm; it.parts = { ...w.parts }; it.extra = w.extra.slice(0, 60); if (w.page) delete it.off; else it.off = true;
        this._spSetHome(it.uid, w.home);
      }
      this._spOpen = false; this._spD = null; this._save(true); this._syncTpl(); this._toast("Saved");
    }
    else if (a === "icsclose") { this._icSayOv = null; }
    else if (a === "icmclose") { this._icMsg = null; }
    else if (a === "ictest") { const ic = this._icCur(); if (!ic) return; if (!ic.speaker || !ic.tts) { this._toast("Choose the speaker and the voice first"); return; } this._icSpeak(ic, "This is a test message from Intellect."); return; }
    else if (a === "icmgo") { this._icMsg = null; this._nav("settings", { tab: "intercom" }); return; }
    else if (a === "g2close") { this._g2Stop(); this._g2Open = null; }
    else if (a === "g2mic") { this._g2Mute(); return; }
    else if (a === "g2snd") { this._g2Snd(); return; }
    else if (a === "camsnd") { this._camSndToggle(); return; }
    else if (a === "sndm") { this._sndmSet(v); return; }
    else if (a === "devsnd") { this._audioUnlock(); this._beep(false); setTimeout(() => { this._last = null; this._draw(true); }, 500); return; }
    else if (a === "tilesnd") { this._tileSndToggle(); return; }
    else if (a === "g2tab") { const ic = this._ics().find((x) => x.id === v); if (ic && this._icG2Mode(ic) === "go2rtc") window.open(this._g2Url(ic), "_blank", "noopener"); return; }
    else if (a === "icadd") { this._icDraft = { id: "ic" + Date.now().toString(36) }; this._icIdx = -1; this._icOpen = true; }
    else if (a === "icedit") { const x = this._ics()[+v]; if (!x) return; this._icDraft = JSON.parse(JSON.stringify(x)); this._icIdx = +v; this._icOpen = true; }
    else if (a === "icclose") { this._icOpen = false; this._icDraft = null; }
    else if (a === "icsave") {
      const d = this._icDraft; if (!d) return;
      if (!this._icOk(d)) return this._toast("Choose a camera, a door snapshot, an unlock action or an audio call first");
      d.name = String(d.name || "").trim() || "Intercom"; const l = this._ics(), i = l.findIndex((x) => x.id === d.id);
      if (i >= 0) l[i] = d; else l.push(d);
      delete c.icNoAuto; this._icOpen = false; this._icDraft = null; this._save(true); this._toast("Saved " + d.name);
    }
    else if (a === "icdel") { const l = this._ics(), i = +v; if (!l[i]) return; c.icNoAuto = true; l.splice(i, 1); this._icOpen = false; this._icDraft = null; this._save(true); }
    else if (a === "icfull") { const ic = this._icCur(); if (ic) { ic.small = this._icFull(ic); delete ic.full; } this._last = null; }
    else if (a === "icmv") { const [i, d] = v.split("|").map(Number); this._swap(this._ics(), i, d); this._save(true); }
    else if (a === "ichome") { const x = this._ics()[+v]; if (x) { x.noHome = !x.noHome; this._save(true); } }
    else if (a === "wall") {
      const w = (c.wall = c.wall || {}), i = v.indexOf("|"), k = i < 0 ? v : v.slice(0, i), id = i < 0 ? "" : v.slice(i + 1);
      if (k === "live") w.live = w.live === false;
      else if (k === "max") w.max = +id || 0;
      else if (k === "names") w.names = w.names === false;
      else if (k === "cam") { const l = new Set(w.ids || []); l.has(id) ? l.delete(id) : l.add(id); w.ids = [...l]; }
      else if (k === "auto") w.ids = [];
      else if (k === "up" || k === "dn") { const l = [...(w.ids || [])], j = l.indexOf(id); if (j >= 0) { this._swap(l, j, k === "up" ? -1 : 1); w.ids = l; } }
    }
    else if (a === "manual") { c.manual = !this._manual(); this._last = null; }
    else if (a === "addev") { const l = new Set(c.added || []); l.has(v) ? l.delete(v) : l.add(v); c.added = [...l]; this._last = null; }
    else if (a === "addcat") { const ids = this._addable().filter((x) => x.k === v).map((x) => x.id), l = new Set(c.added || []), all = ids.every((i) => l.has(i)); ids.forEach((i) => all ? l.delete(i) : l.add(i)); c.added = [...l]; this._last = null; }
    else if (a === "addnone") { c.added = []; this._last = null; }
    else if (a === "rpic") { if (["photo", "art", "none"].includes(v)) c.rpic = v; this._last = null; this._applySv(); }
    else if (a === "devnew") { if (["room", "home", "both", "none"].includes(v)) c.devNew = v; this._last = null; }
    else if (a === "devcard") { const i = v.lastIndexOf("|"), key = v.slice(0, i), fl = v.slice(i + 1), d = this._devList().find((x) => x.key === key); if (d && (fl === "home" || fl === "room")) this._devCfgSet(key, { [fl]: !this._devCfg(d)[fl] }); this._last = null; }
    else if (a === "devbulk") { const [fl, on] = v.split("|"); if (fl === "home" || fl === "room") this._devList().forEach((d) => this._devCfgSet(d.key, { [fl]: on === "1" })); this._last = null; }
    else if (a === "thermo") { const cur = this._thOpts(); if (cur[v] !== undefined && typeof cur[v] === "boolean") c.thermo = { ...(c.thermo || {}), [v]: !cur[v] }; this._last = null; }
    else if (a === "thclr") { const m = { ...(this._thOpts().map || {}) }, cm = { ...(this._thOpts().cond || {}) }; delete m[v]; delete cm[v]; c.thermo = { ...(c.thermo || {}), map: m, cond: cm }; this._last = null; }
    else if (a === "thscan") { this._thScan(v); return; }
    else if (a === "ktadd") { const L = this._ktList(); if (L.length >= 20) return this._toast("20 thermostats is the most"); let id; do id = "k" + Math.random().toString(36).slice(2, 8); while (L.some((t) => t.id === id)); this._ktD = { id, name: "Thermostat " + (L.length + 1), room: "", s: {} }; this._ktNewT = true; this._ktOpen = true; return this._draw(true); }
    else if (a === "ktedit") { const x = this._ktList().find((y) => y.id === v); if (!x) return; this._ktD = JSON.parse(JSON.stringify(x)); this._ktNewT = false; this._ktOpen = true; return this._draw(true); }
    else if (a === "ktclose") { this._ktOpen = false; this._ktD = null; return this._draw(true); }
    else if (a === "ktall") { const A = { ...(c.ktAll || {}) }; if (v === "lim") A.lim = !A.lim; else if (v === "link") A.link = !A.link; const R = this._ktAll(); A.min = R.mn; A.max = R.mx; c.ktAll = A; this._ktApplyAll(); this._kxt = 0; this._last = null; }
    else if (a === "ktsave") {
      const d = this._ktD; if (!d) return;
      d.name = String(d.name || "").replace(/[<>&"'\\]/g, "").trim().slice(0, 40) || "Thermostat";
      if (!Object.keys(d.s || {}).length) return this._toast("Enter at least one group address first");
      const L = this._ktList(), i = L.findIndex((y) => y.id === d.id);
      c.kt = i >= 0 ? L.map((y) => (y.id === d.id ? d : y)) : [...L, d]; this._ktApplyAll(); this._ktStrip();
      this._ktOpen = false; this._ktD = null; this._kxt = 0; this._last = null; this._save(true); this._toast("Saved " + d.name); return this._draw(true);
    }
    else if (a === "kdadd") { const w = this._kdNew || {}; this._kdNew = { kind: w.kind || "light", name: "", room: "", s: {} }; this._kdEdId = null; this._kdOpen = true; this._kdImp = null; }
    else if (a === "kdedit") { const x = this._kdList().find((y) => y.id === v); if (!x) return; this._kdNew = { kind: x.kind, name: x.name || "", room: x.room || "", s: JSON.parse(JSON.stringify(x.s || {})), unit: x.unit || "", cls: x.cls || "generic", sn: x.sn || 1 }; this._kdEdId = x.id; this._kdOpen = true; this._kdImp = null; }
    else if (a === "kdclose") { this._kdOpen = false; this._kdImp = null; }
    else if (a === "kdsave") {
      const w = this._kdNew || {}, kind = w.kind || "light", S = {};
      this._kdFns(kind).forEach((f) => { const sl = (w.s || {})[f[0]]; if (sl && (sl.w || sl.r)) S[f[0]] = { ...sl, t: sl.t || f[4] }; });
      if (!Object.keys(S).length) return this._toast("Enter at least one group address first");
      let nm;
      if (this._kdEdId) {
        const x = this._kdList().find((y) => y.id === this._kdEdId);
        if (x) { x.name = (w.name || "").trim().replace(/[<>&"'\\]/g, "").slice(0, 40) || x.name; x.room = w.room || ""; x.s = S; if (kind === "sensor") x.unit = (w.unit || "").replace(/[<>&"'\\]/g, "").slice(0, 8); if (kind === "binary") x.cls = w.cls || "generic"; if (kind === "scene") x.sn = Math.max(1, Math.min(64, parseInt(w.sn, 10) || 1)); c.kd = this._kdList(); nm = x.name; }
      } else { this._kdMake(kind, w.name, w.room, { s: S, unit: w.unit, cls: w.cls, sn: w.sn }); nm = this._kdList().slice(-1)[0].name; }
      this._kdOpen = false; this._kdEdId = null; this._kdNew = { kind, name: "", room: "", s: {} }; this._kxt = 0; this._dvk = null;
      this._save(true); this._toast("Saved " + nm);
    }
    else if (a === "kdimp") { this._kdImp = { step: "pick" }; this._kdOpen = false; }
    else if (a === "kdimpt") { const it = ((this._kdImp || {}).items || [])[+v]; if (it) it.inc = !it.inc; }
    else if (a === "kdimpall") { ((this._kdImp || {}).items || []).forEach((it) => { it.inc = v === "1"; }); }
    else if (a === "kdimpgo") {
      const im = this._kdImp || {}, L = this._kdList(), chosen = (im.items || []).filter((it) => it.inc), take = chosen.filter((it) => it.kind !== "thermostat").slice(0, Math.max(0, KD_MAX - L.length)), over = chosen.filter((it) => it.kind !== "thermostat").length - take.length;
      const KT = this._ktList(), usedT = new Set(KT.map((x) => x.id)), addT = chosen.filter((it) => it.kind === "thermostat").slice(0, Math.max(0, 20 - KT.length)).map((it) => { let id; do id = "k" + Math.random().toString(36).slice(2, 8); while (usedT.has(id)); usedT.add(id); return { id, name: (it.name || "").trim().replace(/[<>&"'\\]/g, "").slice(0, 40) || "Thermostat", room: it.room || im.room || "", s: it.s }; });
      if (!take.length && !addT.length) return this._toast("Nothing chosen");
      if (addT.length) { c.kt = [...KT, ...addT]; this._ktApplyAll(); this._ktStrip(); }
      const used = new Set(L.map((x) => x.id)), add = take.map((it) => { let id; do id = "d" + Math.random().toString(36).slice(2, 8); while (used.has(id)); used.add(id);
        const x = { id, kind: it.kind, name: (it.name || "").trim().replace(/[<>&"'\\]/g, "").slice(0, 40) || it.kind, room: it.room || im.room || "", home: true, s: it.s }; if (it.kind === "sensor") x.unit = ""; if (it.kind === "binary") x.cls = it.cls || "generic"; if (it.kind === "scene") x.sn = it.sn || 1; return x; });
      if (add.length) c.kd = [...L, ...add]; this._kdImp = null; this._kxt = 0; this._dvk = null; this._save(true); const nT = addT.length, nA = add.length; this._toast("Added " + [nA ? nA + " KNX device" + (nA === 1 ? "" : "s") : "", nT ? nT + " thermostat" + (nT === 1 ? "" : "s") : ""].filter(Boolean).join(" and ") + (over > 0 ? ". " + over + " did not fit: the limit is " + KD_MAX + " devices" : ""));
    }
    else if (a === "kddel") { c.kd = this._kdList().filter((x) => x.id !== v); if (c.devCards) { c.devCards = { ...c.devCards }; delete c.devCards["k:" + v]; } this._last = null; }
    else if (a === "kdhome") { const x = this._kdList().find((y) => y.id === v); if (x) x.home = x.home === false; c.kd = this._kdList(); this._last = null; }
    else if (a === "kdhide") { const h = c.hide || []; c.hide = h.includes(v) ? h.filter((i) => i !== v) : [...h, v]; this._last = null; }
    else if (a === "ktv") { const t = this._ktD && this._ktD.id === v ? this._ktD : this._ktList().find((x) => x.id === v); if (t) { t.vctl = !t.vctl; } this._last = null; return this._draw(true); }
    else if (a === "ktvs") { const t = this._ktD && this._ktD.id === v ? this._ktD : null; if (t) { if (t.vstop === false) delete t.vstop; else t.vstop = false; } this._last = null; return this._draw(true); }
    else if (a === "ktsp") { const t = this._ktD && this._ktD.id === v ? this._ktD : null; if (t) { t.spOwn = !t.spOwn; if (!t.spOwn) delete t.sp; } this._last = null; return this._draw(true); }
    else if (a === "ktfa") { const t = this._ktD && this._ktD.id === v ? this._ktD : null; if (t) { t.fanAuto = !t.fanAuto; if (!t.fanAuto) delete t.fa; } this._last = null; return this._draw(true); }
    else if (a === "ktop") { const t = this._ktD && this._ktD.id === v ? this._ktD : null; if (t) { t.onOwn = !t.onOwn; if (!t.onOwn) delete t.on; } this._last = null; return this._draw(true); }
    else if (a === "ktvm") { const i = v.indexOf("|"), t = this._ktD && this._ktD.id === v.slice(0, i) ? this._ktD : null; if (t) t.vmode = v.slice(i + 1) === "both" ? "both" : "hc"; this._last = null; return this._draw(true); }
    else if (a === "ktdel") { c.kt = this._ktList().filter((t) => t.id !== v); this._last = null; }
    else if (a === "grp") { c.grp = { ...(c.grp || {}), on: !this._grpOpts().on }; this._last = null; }
    else if (a === "scnw") { c.scnCols = [1, 2, 3, 4, 9].includes(+v) ? +v : 0; this._last = null; }
    else if (a === "gpadd") { this._gpNew = { id: "", name: "", type: "lights", all: false, ids: [], kd: [] }; this._gpq = ""; this._gpOpen = true; }
    else if (a === "gpedit") { const g = this._grpGroups().find((x) => x.id === v); if (!g) return; this._gpNew = { ...g, ids: g.ids.slice(), kd: g.kd.slice() }; this._gpq = ""; this._gpOpen = true; }
    else if (a === "gpclose") { this._gpOpen = false; }
    else if (a === "gpall") { const w = this._gpNew; if (w) w.all = !w.all; this._last = null; }
    else if (a === "gpt") { const w = this._gpNew; if (!w) return; const f = v[0] === "k" ? "kd" : "ids", id = v.slice(2), l = w[f] || []; w[f] = l.includes(id) ? l.filter((x) => x !== id) : [...l, id]; this._last = null; }
    else if (a === "gpsel") {
      const w = this._gpNew; if (!w) return; const sh = this._gpShown(this._gpItems(w)), pick = (pre) => sh.filter((x) => x.k.startsWith(pre)).map((x) => x.k.slice(2));
      const ei = pick("e:"), ki = pick("k:");
      if (v === "1") { w.ids = [...new Set([...(w.ids || []), ...ei])]; w.kd = [...new Set([...(w.kd || []), ...ki])]; }
      else { const ex = new Set(ei), exk = new Set(ki); w.ids = (w.ids || []).filter((i) => !ex.has(i)); w.kd = (w.kd || []).filter((i) => !exk.has(i)); }
      this._last = null;
    }
    else if (a === "gpsave") {
      const w = this._gpNew; if (!w) return;
      if (!w.all && !(w.ids || []).length && !(w.kd || []).length) return this._toast("Choose at least one device, or switch on All devices of this kind");
      const lab = (this._grpTypes().find((x) => x[0] === w.type) || [0, "Group"])[1], nm = (w.name || "").trim() || lab;
      this._grpEdit((L) => {
        const g = { id: w.id || "g" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: nm, type: w.type, all: !!w.all, ids: w.all ? [] : (w.ids || []).slice(0, 1000), kd: w.all ? [] : (w.kd || []).slice(0, 1000) };
        const i = L.findIndex((x) => x.id === g.id); if (i >= 0) L[i] = g; else if (L.length < 30) L.push(g); else this._toast("Up to 30 groups");
      });
      this._gpOpen = false; this._toast("Saved " + nm);
    }
    else if (a === "gpdel") { this._grpEdit((L) => { const i = L.findIndex((x) => x.id === v); if (i >= 0) L.splice(i, 1); }); }
    else if (a === "gpmv") { const [id, dir] = v.split("|"); this._grpEdit((L) => { const i = L.findIndex((x) => x.id === id), j = i + (+dir); if (i >= 0 && j >= 0 && j < L.length) [L[i], L[j]] = [L[j], L[i]]; }); }
    else if (a === "seca") { const o = this._secOpts(), cur = o.atypes.includes(v) ? o.atypes.filter((k) => k !== v) : [...o.atypes, v]; c.sec = { ...(c.sec || {}), atypes: cur }; if (this._saf && !cur.includes(this._saf)) this._saf = ""; this._last = null; }
    else if (a === "secb") { c.sec = { ...(c.sec || {}), [v]: !(v === "adminOnly" ? this._secOpts().adminOnly : this._secOpts()[v]) }; this._last = null; }
    else if (a === "secp") { const sh = { ...(this._c.sec || {}).show }; sh[v] = !this._secOpts().show[v]; c.sec = { ...(c.sec || {}), show: sh }; this._last = null; }
    else if (a === "secm") { const m = this._secOpts().modes; c.sec = { ...(c.sec || {}), modes: m.includes(v) ? m.filter((x) => x !== v) : [...m, v] }; this._last = null; }
    else if (a === "secr") { c.sec = { ...(c.sec || {}), recent: +v }; this._last = null; }
    else if (a === "sech") { const h = this._secOpts().hide; c.sec = { ...(c.sec || {}), hide: h.includes(v) ? h.filter((x) => x !== v) : [...h, v] }; this._last = null; }
    else if (a === "secxd") { c.sec = { ...(c.sec || {}), extra: this._secOpts().extra.filter((x) => x !== v) }; this._last = null; }
    else if (a === "thscanall") { this._thScan(""); return; }
    else if (a === "thstep") { c.thermo = { ...(c.thermo || {}), step: +v || 0 }; this._last = null; }
    else if (a === "thdec") { c.thermo = { ...(c.thermo || {}), dec: +v === 0 ? 0 : 1 }; this._last = null; }
    else if (a === "devlook") { if (["tile", "card", "mini"].includes(v)) c.devLook = v; this._last = null; }
    else if (a === "devsort") { if (["name", "room", "type"].includes(v)) c.devSort = v; this._last = null; }
    else if (a === "devshow") { if (["room", "sub", "ctl"].includes(v)) { const cur = this._devOpts(); c.devShow = { room: cur.room, sub: cur.sub, ctl: cur.ctl, [v]: !cur[v] }; } this._last = null; }
    else if (a === "hmx") { const i = v.indexOf("|"), k = v.slice(0, i), x = v.slice(i + 1), o = (c.hmx = c.hmx || {}); if (k === "on") o.on = x === "1"; else if (k === "mode") { o.on = true; if (x === "dash" || x === "tiles") o.style = x; } else if (k === "cols") o.cols = +x; else if (k === "size" && ["s", "m", "l"].includes(x)) o.size = x; this._last = null; }
    else if (a === "tsz") { if (TSIZES[v]) { c.tsz = v; delete c.tszd; } }
    else if (a === "tszd0") { delete c.tszd; delete c.tsz; }
    else if (a === "scr") { const i = v.indexOf("|"), k = v.slice(0, i), x = v.slice(i + 1), o = (c.scr = c.scr || {}); if (["awake", "night"].includes(k)) o[k] = x === "1"; else if (["idle"].includes(k)) o.idle = x; else o[k] = +x; this._wkT = 0; this._ambHide(); }
    else if (a === "hbreset") { delete c.hbOrder; delete c.hlay; delete c.hlist; if (c.hfree) delete c.hfree.pos; try { localStorage.removeItem("quint_hbo"); localStorage.removeItem("quint_hlay"); localStorage.removeItem("quint_hlist"); localStorage.removeItem("quint_hfree"); } catch (e) {} this._last = null; }
    else if (a === "hfree") { const o = (c.hfree = c.hfree || {}); if (v === "off") o.off = !o.off; else if (v === "reset") { delete o.pos; try { localStorage.removeItem("quint_hfree"); } catch (e) {} this._toast("Tiles are back in their first places"); } this._last = null; }
    else if (a === "push") { const i = v.indexOf("|"), k = v.slice(0, i), x = v.slice(i + 1), o = (c.push = c.push || { on: false, targets: [] }); if (k === "on") { o.on = x === "1"; if (o.all === undefined) o.all = !(o.targets || []).length; } else if (k === "all") o.all = x === "1"; else if (k === "t" && /^mobile_app_[a-z0-9_]{1,60}$/.test(x)) { const s = new Set(o.targets || []); s.has(x) ? s.delete(x) : s.add(x); o.targets = [...s].slice(0, 12); } }
    else if (a === "ntf") { const i = v.indexOf("|"), k = v.slice(0, i), x = v.slice(i + 1), o = (c.ntf = c.ntf || {}); if (k === "on") o.on = x === "1"; else if (k === "mins") o.mins = +x; else if (k === "sound") { if (["phone", "beep", "off"].includes(x)) { o.sound = x; delete o.snd; } } else if (k.startsWith("t:") && NT[k.slice(2)]) (o.types = o.types || {})[k.slice(2)] = x === "1"; }
    else if (a === "snd") { const i = v.indexOf("|"), k = v.slice(0, i), x = v.slice(i + 1), o = (c.snd = c.snd || {}); if (k === "cam" || k === "tile") o[k] = x === "1"; }
    else if (a === "cks") c.cks = v === "analog" ? "analog" : "digital";
    else if (a === "ctile") c.clockTile = !c.clockTile;
    else if (a === "eng") { c.eng = v === "std" ? "std" : "auto"; this._haOff = false; this._haBad = new Set(); this._haOkN = 0; try { localStorage.removeItem("quint_haoff"); } catch (e) {} this._last = null; }
    else if (a === "clk") c.noClock = !c.noClock;
    else if (a === "flag" && ["noClock", "noScenes", "noWeather", "noRooms", "dflt", "lock", "noArrange", "noLook", "hideUnavail"].includes(v)) c[v] = !c[v];
    else if (a === "aiagents") { this._aiLoad(); return; }
    else if (a === "aitest") { this._aiTry(); return; }
    else if (a === "adv") { const i = v.indexOf("|"), k = v.slice(0, i), x = v.slice(i + 1), q = (c.quiet = c.quiet || {}); if (k === "home") c.homeAfter = [0, 1, 2, 5, 10, 30].includes(+x) ? +x : 0; else if (k === "qon") q.on = x === "1"; else if (k === "qfrom") q.from = +x; else if (k === "qto") q.to = +x; else if (k === "qcrit") q.crit = x === "1"; else if (k === "sched") c.schedAll = x === "1"; else if (k === "tidy") c.tidyNames = x === "1"; else if (k === "sortn") c.sortNames = x === "1"; else if (["von", "vspeak", "vha", "vchime", "vfollow", "vshort", "vorb"].includes(k)) { const o = (c.voice = c.voice && typeof c.voice === "object" ? c.voice : {}); o[{ von: "on", vspeak: "speak", vha: "ha", vchime: "chime", vfollow: "follow", vshort: "short", vorb: "orb" }[k]] = x === "1"; } }
    else if (a === "ah") { if (this._autoAct(v) === false) return; }
    else if (a === "h3d") {
      const i = v.indexOf("|"), k = v.slice(0, i), x = v.slice(i + 1), o = (c.h3d = c.h3d || {}), d = H3D_DEF[k];
      if (k === "reset") { const keep = {}; ["show", "home", "page", "switch", "tap"].forEach((y) => { if (o[y] !== undefined) keep[y] = o[y]; }); c.h3d = keep; }
      else if (k === "night") { const y = x.trim(); if (y === "off" || y === "sun" || /^([01]\d|2[0-3]):[0-5]\d-([01]\d|2[0-3]):[0-5]\d$/.test(y)) o[k] = y; else if (y === "") o[k] = "off"; }
      else if (k === "screen") o[k] = x.replace(/['"<>\\&]/g, "").trim().slice(0, 60);
      else if (k === "floor" || k === "room") o[k] = /^[A-Za-z0-9_.-]{0,64}$/.test(x) ? x : "";
      else if (d === null || typeof d === "boolean") o[k] = x === "1";
      else if (H3D_OPT[k]) { const t = typeof d === "number" ? +x : x; if (H3D_OPT[k].includes(t)) o[k] = t; }
      this._last = null;
    }
    else if (a === "hhide") { if (!c.hide.includes(v)) c.hide.push(v); }
    else if (a === "srsel") { this._sr = v; return this._draw(true); }
    else if (a === "srt" || a === "srempty" || a === "srall") {
      const sv = this._svcsAll().filter((k) => k !== "intercom" && k !== "automations" && k !== "camwall" && k !== "clock"), cur = sv.includes(this._sr) ? this._sr : sv[0]; if (!cur) return;
      const rh = (c.roomHide = c.roomHide || {}), l = new Set(rh[cur] || []), rs = (c.rooms || []).filter((r) => r.on !== false);
      if (a === "srt") l.has(v) ? l.delete(v) : l.add(v);
      else if (a === "srall") l.clear();
      else rs.forEach((r) => { if (!(isCs(cur) ? this._csItems(r.id, cur).length : this._ents(cur, r.id).length)) l.add(r.id); });
      if (l.size) rh[cur] = [...l]; else delete rh[cur];
    }
    else if (a === "rdall") {
      const rid = this._rd || ((c.rooms || []).find((r) => r.on !== false) || {}).id, ids = Object.keys(this._h.states).filter((i) => this._svcOf(i) && this._roomOf(i) === rid);
      c.hide = v === "hide" ? [...new Set([...(c.hide || []), ...ids])] : (c.hide || []).filter((x) => !ids.includes(x));
    }
    else if (a === "rdadd") { const rid = this._rd || ((c.rooms || []).find((r) => r.on !== false) || {}).id; if (rid) c.map[v] = rid; }
    else if (a === "lockuser") { const l = new Set(c.lockUsers || []); l.has(v) ? l.delete(v) : l.add(v); c.lockUsers = [...l]; }
    else return;
    this._save(); this._applyBg(); this._draw(true);
  }
  _input(e) {
    const t = e.target, d = t.dataset;
    if (d.ta !== undefined && this._admin()) { this._c.tileAlpha = +t.value; this._applyTa(); return; }
    if (d.tzd && this._admin()) { this._c.tszd = { ...(this._c.tszd || {}), [d.tzd]: Math.max(50, Math.min(150, Math.round(+t.value))) }; this._applyTs(); const b = t.closest(".srow"); const l = b && b.querySelector("b.tzv"); if (l) l.textContent = this._c.tszd[d.tzd] + "%"; return; }
    if (d.bg && this._admin()) { this._c.bg = { ...(this._c.bg || {}), [d.bg]: +t.value }; this._applyBg(); }
    if (d.sdq !== undefined && this._sd) { this._sd.q = t.value.toLowerCase(); this._draw(true); }
    if (d.adq !== undefined && this._ad) { this._ad.q = t.value.toLowerCase(); this._draw(true); }
    if (d.pbr) { this._bgLocal({ [d.pbr]: +t.value }); }
    if (d.dfilter !== undefined) { this._dflt = t.value; this._draw(true); }
    if ((d.slider || d.kds) && t.parentNode && t.parentNode.classList && t.parentNode.classList.contains("dbs")) t.parentNode.style.setProperty("--v", Math.max(0, Math.min(100, ((+t.value - +t.min) / (+t.max - +t.min)) * 100)) + "%");
  }
  async _loadCfg() {
    try {
      const d = await this._h.callApi("GET", "quint/config");
      this._srv = true;
      if (d && Object.keys(d).length) { this._c = { rooms: [], map: {}, hide: [], name: "", custom: {}, order: {}, ...d }; localStorage.setItem(KEY, JSON.stringify(this._c)); }
      else if (this._c.rooms.length) this._save();
    } catch (e) {}
    let ch = false;
    Object.values(this._c.custom).flat().forEach((it) => { if (!it.uid) { it.uid = this._uid(); ch = true; } });
    if (this._c.kinds && this._admin() && this._kindSync()) ch = true;
    if (this._c.ktAll && this._admin() && this._ktApplyAll()) ch = true;
    if (this._c.kt && this._admin() && this._ktStrip()) ch = true;
    if (ch && this._admin()) this._save();
    if (this._h && !this._c.rooms.length) this._importRooms(false);
    this._loaded = true;
    this._conn = this._h.connection; this._syncTpl();
    this._verCheck(); clearInterval(this._iv4); this._iv4 = setInterval(() => this._verCheck(), 300000);
    this._prefsPull(); clearInterval(this._ivP); this._ivP = setInterval(() => this._prefsPull(), 60000);
    if (!this._pfVis) { this._pfVis = () => { if (!document.hidden) this._prefsPull(); }; document.addEventListener("visibilitychange", this._pfVis); }
    try { this._conn.addEventListener("ready", () => setTimeout(() => this._verCheck(), 1500)); } catch (e) {}
    this._applyBg(); this._loadBg();
    this._applyFull(); this._draw(true);
  }
  /* ---------- updates ---------- */
  _verCheck() {
    if (!this._h || !this._h.callApi) return;
    this._h.callApi("GET", "quint/version").then((d) => {
      if (!d || !d.running || d.running === VER) { try { sessionStorage.removeItem("quint_rl"); } catch (e) {} return; }
      let tried = ""; try { tried = sessionStorage.getItem("quint_rl") || ""; } catch (e) {}
      if (tried === d.running) return;
      try { sessionStorage.setItem("quint_rl", d.running); } catch (e) {}
      this._toast("Intellect " + d.running + " is ready, reloading…");
      setTimeout(() => this._reload(), 1200);
    }).catch(() => {});
  }
  _reload() { location.reload(); }
  _upLoad(force) {
    if (this._upBusy || (this._up && !force)) return;
    this._upBusy = true;
    this._h.callApi("GET", "quint/version?full=1").then((d) => { this._up = d || null; }).catch(() => { this._up = { error: true }; }).finally(() => { this._upBusy = false; this._draw(true); });
  }
  _upAct(a) {
    if (this._upBusy) return;
    if (a === "restart" && !confirm("Restart Home Assistant now?")) return;
    this._upBusy = true; this._upMsg = a === "check" ? "Checking GitHub through HACS…" : a === "install" ? "Asking HACS to install…" : "Restarting Home Assistant…"; this._draw(true);
    this._h.callApi("POST", "quint/update", { action: a }).then((d) => { this._up = d || this._up; this._upMsg = ""; if (a === "restart") this._upMsg = "Home Assistant is restarting. This page reloads when it is back."; })
      .catch((e) => { this._upMsg = a === "restart" ? "Home Assistant is restarting. This page reloads when it is back." : "That did not work: " + ((e && e.body && e.body.message) || (e && e.message) || "error"); })
      .finally(() => { this._upBusy = false; this._draw(true); if (a !== "restart") setTimeout(() => this._upLoad(true), 4000); });
  }
  _goRoot() { location.href = "/"; }
  async _signOut() {
    if (!confirm(this._dirty ? "You have unsaved settings. Sign out anyway?" : "Sign out of Home Assistant on this device?")) return;
    const h = this._h;
    try { if (h && h.auth && typeof h.auth.revoke === "function") await h.auth.revoke(); } catch (e) {}
    try { if (h && h.connection && h.connection.close) h.connection.close(); } catch (e) {}
    try { localStorage.removeItem("hassTokens"); sessionStorage.removeItem("quint_rl"); } catch (e) {}
    this._goRoot();
  }
  _locked() {
    const c = this._c, u = this._h && this._h.user; if (!c || !c.lock || !u || u.is_admin) return false;
    const l = c.lockUsers || []; return !l.length || l.includes(u.id);
  }
  _loadUsers(force) {
    if (force) this._ua = null;
    if (this._ua || this._usersBusy || !(this._admin() || this._mgr())) return;
    this._usersBusy = true;
    this._h.callApi("GET", "quint/users").then((l) => { this._ua = (l || []).filter((x) => x.is_active !== false); }).catch(() => { this._ua = []; }).finally(() => { this._usersBusy = false; this._draw(true); });
  }
  /* the devices that can be switched off for a user: every device the person editing the limits can see themselves, grouped by kind */
  _limDevs() { return this._addable().filter((x) => this._added(x.id) && this._devOk(x.id)); }
  _normUsers() { return (this._ua || []).filter((x) => !x.is_admin); }
  _err(e, d) { return (e && e.body && e.body.message) || (e && e.message) || d; }
  _permPush() {
    try { localStorage.setItem(KEY, JSON.stringify(this._c)); } catch (e) {}
    this._h.callApi("POST", "quint/users", { action: "perms", perms: this._c.perms || {} }).then((d) => { if (d && d.perms) { this._c.perms = d.perms; try { localStorage.setItem(KEY, JSON.stringify(this._c)); } catch (e) {} this._draw(true); } }).catch((e) => this._toast("Could not save the limits: " + this._err(e, "error")));
  }
  _uact(a, v) {
    const c = this._c;
    if (a === "usel") { this._pu = this._pu === v ? "" : v; return this._draw(true); }
    if (a === "usvc" || a === "urm" || a === "udev" || a === "udevcat") {
      const i = v.indexOf("|"), uid = v.slice(0, i); if (this._mgr() && uid === this._h.user.id) return;
      const P = (c.perms = c.perms || {}), p = (P[uid] = P[uid] || { svcOff: [], roomOff: [], devOff: [] }), k = a === "usvc" ? "svcOff" : a === "urm" ? "roomOff" : "devOff", l = new Set(p[k] || []), key = v.slice(i + 1);
      if (a === "udevcat") { const ids = this._limDevs().filter((x) => x.k === key).map((x) => x.id), all = ids.every((d) => !l.has(d)); ids.forEach((d) => all ? l.add(d) : l.delete(d)); }
      else l.has(key) ? l.delete(key) : l.add(key);
      p[k] = [...l];
      if (!(p.svcOff || []).length && !(p.roomOff || []).length && !(p.devOff || []).length) delete P[uid];
      this._permPush(); return this._draw(true);
    }
    if (a === "ureset") { if (c.perms) delete c.perms[v]; this._permPush(); return this._draw(true); }
    if (a === "mgr") {
      if (!this._admin()) return;
      return this._h.callApi("POST", "quint/users", { action: "manager", user_id: c.manager === v ? "" : v }).then((d) => { if (d && d.manager) c.manager = d.manager; else delete c.manager; try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} this._toast(c.manager ? "Intellect admin chosen" : "No Intellect admin"); this._draw(true); }).catch((e) => this._toast("Could not change it: " + this._err(e, "error")));
    }
    if (a === "unew") return this._userNew();
    if (a === "udel") return this._userDel(v);
    if (a === "upd") return this._upAct(v);
    if (a === "upflag") {
      const on = (k) => c[k] !== false, ins = v === "install" ? !on("upInstall") : on("upInstall"), rs = v === "restart" ? !on("upRestart") : on("upRestart");
      c.upInstall = ins; c.upRestart = rs; try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} this._draw(true);
      return this._h.callApi("POST", "quint/update", { action: "settings", install: ins, restart: rs }).catch((e) => this._toast("Could not save: " + this._err(e, "error")));
    }
  }
  async _userNew() {
    const q = (k) => { const el = this.shadowRoot.querySelector(`[data-nu="${k}"]`); return el ? el.value : ""; };
    const name = q("name").trim(), un = q("user").trim().toLowerCase(), pw = q("pass");
    if (!name || !/^[a-z0-9._-]{2,}$/.test(un)) return this._toast("Give a name, and a login name with letters or numbers only");
    if (pw.length < 8) return this._toast("The password needs at least 8 characters");
    this._ubusy = true; this._draw(true);
    try {
      const d = await this._h.callApi("POST", "quint/users", { action: "create", name, username: un, password: pw });
      this._pu = d && d.id; this._toast(`${name} was added`);
      const own = this._perm(); if (this._mgr() && d && d.id && own) { (this._c.perms = this._c.perms || {})[d.id] = { svcOff: [...(own.svcOff || [])], roomOff: [...(own.roomOff || [])], devOff: [...(own.devOff || [])] }; }
      ["name", "user", "pass"].forEach((k) => { const el = this.shadowRoot.querySelector(`[data-nu="${k}"]`); if (el) el.value = ""; });
    } catch (e) { this._toast(this._err(e, "Could not add the user")); }
    this._ubusy = false; this._loadUsers(true); this._draw(true);
  }
  async _userDel(uid) {
    const u = (this._ua || []).find((x) => x.id === uid); if (!u || u.is_admin) return;
    if (!confirm(`Remove ${u.name}? Their Home Assistant account is deleted.`)) return;
    try { await this._h.callApi("POST", "quint/users", { action: "delete", user_id: uid }); } catch (e) { return this._toast(this._err(e, "Could not remove the user")); }
    if (this._c.perms) delete this._c.perms[uid];
    if (this._c.manager === uid) delete this._c.manager;
    if (this._c.lockUsers) { this._c.lockUsers = this._c.lockUsers.filter((x) => x !== uid); this._save(); }
    if (this._pu === uid) this._pu = "";
    this._loadUsers(true); this._draw(true);
  }
  _applyFull() {
    const v = localStorage.getItem("quint_full"); if (v === null && !this._locked()) return;
    const full = v === "1" || this._locked();
    this.dispatchEvent(new CustomEvent("hass-dock-sidebar", { bubbles: true, composed: true, detail: { dock: full ? "always_hidden" : "docked" } }));
  }
  _importRooms(redraw = true) {
    const a = this._h.areas || {};
    const old = Object.fromEntries((this._c.rooms || []).map((r) => [r.id, r])), fl = Object.values(this._h.floors || {}).sort((p, q) => (p.level || 0) - (q.level || 0));
    if (fl.length) this._c.floors = fl.map((f) => ({ id: f.floor_id, name: f.name }));
    this._c.rooms = Object.values(a).map((x) => ({ id: x.area_id, name: x.name, ...(old[x.area_id] && old[x.area_id].pic ? { pic: true } : {}), ...(x.floor_id && fl.length ? { floor: x.floor_id } : old[x.area_id] && old[x.area_id].floor ? { floor: old[x.area_id].floor } : {}) }));
    this._save(); if (redraw) this._draw(true);
  }
  _roomOf(id) {
    if (this._c.map[id]) return this._c.map[id];
    const e = this._h.entities && this._h.entities[id];
    if (!e) return "";
    return e.area_id || (this._h.devices && this._h.devices[e.device_id] && this._h.devices[e.device_id].area_id) || "";
  }
  /* a service call; a switch, plug or fan that is shown as a light (or the other way round) is switched with the service of its own domain */
  _cs(dom, srv, data) {
    const ids = data && data.entity_id != null ? (Array.isArray(data.entity_id) ? data.entity_id : String(data.entity_id).split(",")).map((x) => String(x).trim()).filter(Boolean) : [];
    if (this._c && this._c.types && ["light", "cover", "climate", "media_player"].includes(dom) && ["turn_on", "turn_off", "toggle"].includes(srv) && ids.some((i) => i.split(".")[0] !== dom)) {
      const own = ids.filter((i) => i.split(".")[0] === dom), odd = ids.filter((i) => i.split(".")[0] !== dom);
      if (odd.length) this._h.callService("homeassistant", srv, { entity_id: odd });
      return own.length ? this._h.callService(dom, srv, { ...data, entity_id: own }) : undefined;
    }
    return this._h.callService(dom, srv, data);
  }
  /* the type a person chose for a device (Settings, Devices): the shown category; "other" takes it out of the categories */
  /* a device with an appliance type (pump, irrigation, washer...) gets a card in its room and a tab named after its type: the cards are made here, as custom cards that Intellect marks as its own (kauto) */
  _kindSync() {
    const c = this._c; if (!c || !this._h) return false;
    const before = JSON.stringify(c.custom || {}), cu = (c.custom = c.custom || {}), want = {};
    Object.keys(c.kinds || {}).forEach((id) => {
      const k = c.kinds[id], K = KINDS[k]; if (!K || K[1] !== "other" || !this._h.states[id]) return;
      const rid = this._roomOf(id); if (!rid || !(c.rooms || []).some((r) => r.id === rid)) return;
      (want[rid] = want[rid] || []).push({ type: "entity", entity: id, name: "", style: "auto", icon: KIND_IC[k] ? "k_" + k : "", svc: k === "misc" ? "" : K[0], ...(KIND_IC[k] ? { svcIcon: "svg:k_" + k } : {}), uid: "kauto:" + id, kauto: 1 });
    });
    Object.keys(cu).forEach((r) => { if (Array.isArray(cu[r])) { const keep = cu[r].filter((x) => !x.kauto); if (keep.length !== cu[r].length) cu[r] = keep; } });
    Object.keys(want).forEach((r) => { cu[r] = [...(cu[r] || []), ...want[r]]; });
    Object.keys(cu).forEach((r) => { if (Array.isArray(cu[r]) && !cu[r].length && !["home", "security"].includes(r) && !(c.rooms || []).some((x) => x.id === r)) delete cu[r]; });
    return JSON.stringify(cu) !== before;
  }
  _kindAuto(d) { const k = this._c.kinds; return !!k && [d.main, ...d.ids].some((i) => KINDS[k[i]] && KINDS[k[i]][1] === "other" && this._roomOf(i)); }
  _tyOpts(id) {
    const dom = id.split(".")[0], GR = { onoff: ["Lighting", "Appliances", "Other"], cover: ["Shades", "Security", "Other"], climate: ["Climate", "Other"], media_player: ["Media", "Other"], binary_sensor: ["Security"] };
    const g = ["light", "switch", "input_boolean", "fan"].includes(dom) ? GR.onoff : GR[dom]; if (!g) return null;
    const out = [[ "", "Automatic", ""]]; Object.keys(KINDS).forEach((k) => { const K = KINDS[k]; if (g.includes(K[2]) && !(dom === "binary_sensor" && k !== "secsensor") && !(dom === "cover" && k === "secsensor")) out.push([k, K[0], K[2]]); });
    return out;
  }
  /* the kind shown for a device: the one chosen, or (from an older choice) the first kind of that category */
  _kindOf(id) { const c = this._c, k = c.kinds && c.kinds[id]; if (k && KINDS[k]) return k; const t = c.types && c.types[id]; return t ? Object.keys(KINDS).find((x) => KINDS[x][1] === t && (t !== "other" || x === "appliance")) || "" : ""; }
  _svcOf(id) {
    const s = this._h.states[id]; if (!s) return;
    { const o = this._c && this._c.types && this._c.types[id]; if (o) return o === "other" ? undefined : o; }
    const d = id.split(".")[0], dc = s.attributes.device_class;
    if (d === "light") return "lights";
    if (d === "camera") return "cameras";
    if (d === "climate") return "climate";
    if (d === "media_player") return "media";
    if (d === "cover") return !dc || SHADE_DC.includes(dc) ? "shades" : "security";
    if (d === "lock" || d === "alarm_control_panel") return "security";
    if (d === "binary_sensor" && SEC_BS.includes(dc)) return "security";
  }
  /* devices are added by the person: nothing of Home Assistant shows up by itself (switch "Add devices myself" in Settings, Devices) */
  _manual() { return this._c.manual !== false; }
  _added(id) { return !this._manual() || (this._c.added || []).includes(id); }
  _hid(id) { return (this._c.hide || []).includes(id) || !this._added(id) || !this._devOk(id); }
  _ents(svc, room) {
    if (!this._svOk(svc)) return [];
    const hu = this._c.hideUnavail && !this._admin(), S = this._h.states;
    const out = Object.keys(S).filter((id) => this._svcOf(id) === svc && !this._hid(id) && (!hu || S[id].state !== "unavailable") && (!room || this._roomOf(id) === room) && this._rmOk(this._roomOf(id)));
    return this._srt() ? out.sort((a, b) => this._cmp(this._nm(a), this._nm(b))) : out;
  }
  /* names: "Roller 3 (148)" is shown as "Roller 3", a room name in front of a device name is dropped, and rooms and devices are sorted by name (numbers in natural order) */
  _cmp(a, b) { return (this._col = this._col || new Intl.Collator(undefined, { numeric: true, sensitivity: "base" })).compare(String(a), String(b)); }
  _srt() { return this._c.sortNames !== false; }
  _tnMap() {
    const S = this._h.states; const N = Object.keys(S).length; if (this._tnS === S && this._tnN === N && this._tnR === this._c.rooms) return this._tnM;
    const M = {}, cnt = {}, rn = {}; (this._c.rooms || []).forEach((r) => { rn[r.id] = String(r.name || "").toLowerCase(); });
    Object.keys(S).forEach((id) => {
      const raw = (S[id].attributes && S[id].attributes.friendly_name) || ""; if (!raw) return;
      let n = String(raw).replace(/\s*[(\[]\s*\d+\s*[)\]]\s*$/, "");
      const rid = this._roomOf(id) || "", r = rn[rid] || "";
      if (r && n.toLowerCase().startsWith(r + " ") && n.length > r.length + 1) n = n.slice(r.length + 1);
      n = n.replace(/^[\s\-–:·]+/, "").replace(/\s{2,}/g, " ").trim() || raw;
      M[id] = n; const k = id.split(".")[0] + "|" + rid + "|" + n.toLowerCase(); cnt[k] = (cnt[k] || 0) + 1; M["\0" + id] = k;
    });
    Object.keys(S).forEach((id) => { if (M["\0" + id] && cnt[M["\0" + id]] > 1) M[id] = S[id].attributes.friendly_name; });   /* two devices that would look the same keep their numbers */
    this._tnS = S; this._tnN = N; this._tnR = this._c.rooms; this._tnM = M; return M;
  }
  _nm(id) { const s = this._h.states[id]; if (this._c.tidyNames === false) return (s.attributes && s.attributes.friendly_name) || id; return this._tnMap()[id] || (s.attributes && s.attributes.friendly_name) || id; }
  /* ---------- devices: every device of Home Assistant gets a card by itself; a tap opens the Home Assistant card of it ---------- */
  _moreInfo(id) { if (id) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: id } })); }
  /* every device of the Devices list: the ones of Home Assistant plus the KNX devices of the KNX tab */
  _devList() { const a = this._devListHA(), k = this._kdDevs(); return k.length ? a.concat(k) : a; }
  _kdDevs() {
    const nm = Object.fromEntries(this._kdKinds());
    return this._kdList().map((x) => ({ key: "k:" + x.id, did: "", ids: [], main: "knx." + x.id, kd: x, name: x.name || nm[x.kind] || "KNX device", sub: "KNX", room: x.room || "" })).filter((d) => this._rmOk(d.room));
  }
  _devListHA() {
    const H = this._h; if (!H || !H.states) return [];
    const ck = Object.keys(H.states).length + ":" + ((this._c.hide || []).length) + ":" + Object.keys(H.entities || {}).length + ":" + Object.keys(H.devices || {}).length + ":" + JSON.stringify(this._c.map || {}).length;
    if (this._dvk === ck && this._dvl) return this._dvl;
    const S = H.states, ents = H.entities || {}, devs = H.devices || {}, g = {};
    const SKIP = ["automation", "script", "scene", "person", "zone", "sun", "weather", "update", "tts", "stt", "conversation", "todo", "calendar", "device_tracker", "input_number", "input_select", "input_text", "input_datetime", "input_button", "timer", "counter", "schedule", "event", "number", "select", "text", "image", "notify", "persistent_notification"];
    const OWN = ["light", "switch", "fan", "cover", "climate", "media_player", "lock", "camera", "vacuum", "input_boolean", "humidifier", "water_heater", "alarm_control_panel", "siren", "remote", "valve", "lawn_mower"];
    Object.keys(S).forEach((id) => {
      if ((this._c.hide || []).includes(id)) return;
      const e = ents[id] || {}, dom = id.split(".")[0];
      if (e.hidden || e.disabled_by || e.entity_category === "config" || e.entity_category === "diagnostic") return;
      if (S[id].state === "unavailable" && !e.device_id) return;
      const did = e.device_id && devs[e.device_id] ? e.device_id : "";
      if (!did && !OWN.includes(dom)) return;
      if (did && SKIP.includes(dom) && dom !== "event") return;
      const key = did ? "d:" + did : "e:" + id;
      (g[key] = g[key] || { key, did, ids: [] }).ids.push(id);
    });
    const PRI = ["light", "switch", "climate", "cover", "media_player", "lock", "fan", "camera", "alarm_control_panel", "vacuum", "humidifier", "water_heater", "input_boolean", "valve", "siren", "remote", "lawn_mower", "binary_sensor", "sensor", "button", "event"];
    const rk = (id) => { const i = PRI.indexOf(id.split(".")[0]); return i < 0 ? 99 : i; };
    const out = Object.values(g).map((d) => {
      d.ids.sort((a, b) => rk(a) - rk(b) || a.localeCompare(b));
      d.main = d.ids[0]; const dv = d.did ? devs[d.did] : null;
      d.name = (dv && (dv.name_by_user || dv.name)) || this._nm(d.main);
      d.sub = dv ? [dv.manufacturer, dv.model].filter(Boolean).join(" ") : "";
      d.room = (this._c.map || {})[d.main] || (dv && dv.area_id) || this._roomOf(d.main) || "";
      return d;
    }).filter((d) => this._rmOk(d.room));
    out.sort((a, b) => a.name.localeCompare(b.name));
    this._dvk = ck; this._dvl = out; return out;
  }
  _devType(d) {
    { const k = this._c.kinds && this._c.kinds[d.main]; if (k && KINDS[k]) return ["kind:" + k, KINDS[k][0]]; }
    const dom = d.main.split(".")[0], M = { light: ["lights", "Lights"], switch: ["switches", "Switches"], fan: ["fans", "Fans"], cover: ["covers", "Covers and shades"], climate: ["climate", "Climate"], media_player: ["media", "Media players"], lock: ["locks", "Locks"], camera: ["cameras", "Cameras"], alarm_control_panel: ["alarm", "Alarm panels"], sensor: ["sensors", "Sensors"], binary_sensor: ["bsensors", "Binary sensors (doors, motion, ...)"], vacuum: ["vacuum", "Vacuums"], humidifier: ["humid", "Humidifiers"], water_heater: ["wheater", "Water heaters"], input_boolean: ["inb", "Input switches"] };
    return M[dom] || ["other", "Other devices"];
  }
  /* every device of Home Assistant has a card by itself: the card has its own place (home page, room), look and name */
  _devCfgAll() { return this._c.devCards || {}; }
  _devCfg(d) {
    if (this._c.kinds && this._kindAuto(d)) return { home: false, room: false, look: "", name: (this._devCfgAll()[d.key] || {}).name || "" };
    const o = this._devCfgAll()[d.key] || {}, nw = ["room", "home", "both", "none"].includes(this._c.devNew) ? this._c.devNew : "none";
    return { home: o.home != null ? !!o.home : nw === "home" || nw === "both", room: o.room != null ? !!o.room : nw === "room" || nw === "both", look: ["tile", "card", "mini"].includes(o.look) ? o.look : "", name: o.name || "" };
  }
  _devCfgSet(key, patch) {
    const all = { ...this._devCfgAll() }, o = { ...(all[key] || {}), ...patch };
    Object.keys(o).forEach((k) => { if (o[k] === "" || o[k] == null) delete o[k]; });
    if (Object.keys(o).length) all[key] = o; else delete all[key];
    this._c.devCards = all;
  }
  _devName(d) { return this._devCfg(d).name || d.name; }
  _devHome() { return this._devOrder(this._devList().filter((d) => this._devCfg(d).home && this._devAdded(d))); }
  /* the cards of a room: devices whose own kind (lights, shades, climate...) the room page already shows as tiles are left out */
  /* a room page has no "Devices" section: only the KNX devices that were added and placed in the room show there, inside their own group */
  _devRoomCards(rid) { const L = this._svcs(); return this._devOrder(this._devList().filter((d) => d.kd && d.room === rid && this._devCfg(d).room && this._devAdded(d) && !(this._svcOf(d.main) && L.includes(this._svcOf(d.main))))); }
  /* the devices of the home page: the KNX devices that already sit in the lights / shades tile are not repeated */
  _devHomeList(phone) { return this._devHome().filter((d) => !(d.kd && !phone && this._kdHomeMerge() && this._kdSvcOk(this._kdHomeKey(d.kd.kind)))); }
  /* the phone keeps a heading for them; on the computer they are tiles of the grid itself (see _mxBuild) */
  _devSection(phone) {
    const L = this._devHomeList(phone); if (!L.length) return "";
    return `<div class="dvh"><span>Devices</span></div>${this._devGrid(L, phone)}`;
  }
  /* the device tiles of the Home grid: dashboard layout = tiles, compact layout = small cells (KNX devices of the compact layout keep their own tiles below) */
  _devTiles(dash) { const L = this._devHomeList(false).filter((d) => dash || !d.kd); return L.length ? this._devCellsA(L, false, dash ? "dash" : "mx") : []; }
  _devState(d) {
    const H = this._h.states, id = d.main, s = H[id], dom = id.split(".")[0], a = s.attributes, st = s.state, un = a.unit_of_measurement;
    if (["unavailable", "unknown"].includes(st)) return { v: "Offline", on: false };
    if (dom === "climate") { const c = a.current_temperature != null ? a.current_temperature : a.temperature; return { v: c != null ? this._fmt(c) + "°" : st, on: st !== "off" }; }
    if (dom === "cover") { const p = a.current_position; return { v: p != null ? p + "% open" : st === "open" ? "Open" : st === "closed" ? "Closed" : st, on: st === "open" || st === "opening" }; }
    if (dom === "media_player") return { v: st === "playing" ? "Playing" : st === "paused" ? "Paused" : st === "off" ? "Off" : "Idle", on: st === "playing" };
    if (dom === "lock") return { v: st === "locked" ? "Locked" : st === "unlocked" ? "Unlocked" : st, on: st === "locked" };
    if (dom === "camera") return { v: "Camera", on: st !== "off" };
    if (dom === "alarm_control_panel") return { v: this._sec(id)[0], on: st !== "triggered" };
    if (dom === "sensor") return { v: (this._fmt(st) || st) + (un ? " " + un : ""), on: false };
    if (dom === "binary_sensor") { const dc = a.device_class; const t = this._sec(id)[0]; return { v: SEC_BS.includes(dc) ? t : st === "on" ? "On" : "Off", on: st === "on" }; }
    return { v: st === "on" ? "On" : st === "off" ? "Off" : st, on: st === "on" };
  }
  /* every Home Assistant device the person can add, with its category (made by itself from the kind of device) */
  _addable() {
    const S = this._h.states, EN = this._h.entities || {}, LB = { switch: ["switches", "Switches"], fan: ["fans", "Fans"], lock: ["locks", "Locks"] };
    const out = Object.keys(S).map((id) => { const sv = this._svcOf(id), dom = id.split(".")[0], kd = this._c.kinds && this._c.kinds[id], l = kd && KINDS[kd] ? ["kind:" + kd, KINDS[kd][0]] : sv ? [sv, (SV[sv] || {}).n || sv] : LB[dom] || (this._c.types && this._c.types[id] === "other" ? ["othr", "Other devices"] : null); return l && !(this._c.hide || []).includes(id) && !(EN[id] && (EN[id].entity_category || EN[id].hidden || EN[id].disabled_by)) ? { id, k: l[0], n: l[1] } : null; }).filter(Boolean);
    /* the other devices (sensors, KNX devices...) that can get a card of their own */
    const seen = new Set(out.map((x) => x.id));
    this._devList().forEach((d) => { if (seen.has(d.main) || d.ids.some((i) => seen.has(i))) return; const t = d.kd ? ["kd", "KNX devices"] : this._devType(d); out.push({ id: d.main, k: "dev:" + t[0], n: t[1], name: d.name }); });
    return out;
  }
  /* a device card needs the device to be added (a card that was placed before the panel became manual stays hidden until then) */
  _devAdded(d) { return this._devOk(d.main) && d.ids.every((i) => this._devOk(i)) && (!this._manual() || [d.main, ...d.ids].some((i) => (this._c.added || []).includes(i))); }
  /* a manual panel starts empty: the administrator is pointed to where devices are added */
  _addHint() {
    if (!this._admin() || !this._manual() || (this._c.added || []).length || this._c.noAddHint) return "";
    if (!this._addable().length) return "";
    return `<div class="bc addh" data-go='{"p":"settings","tab":"devices"}' style="cursor:pointer;margin:12px 14px"><b>Add your devices</b><div class="lbl">Intellect shows only the devices you add. Tap here to choose them. Categories like Lighting, Shades and Climate appear by themselves.</div></div>`;
  }
  _devOpts() {
    const c = this._c, sh = c.devShow || {};
    return { look: ["tile", "card", "mini"].includes(c.devLook) ? c.devLook : "tile", room: sh.room !== false, sub: !!sh.sub, ctl: sh.ctl !== false, sort: ["name", "room", "type"].includes(c.devSort) ? c.devSort : "name" };
  }
  _devOrder(list) {
    const o = this._devOpts(), rooms = this._rooms(), rn = (d) => { const r = rooms.find((x) => x.id === d.room); return r ? r.name : "\uffff"; }, nm = (d) => this._devName(d);
    if (o.sort === "room") return list.slice().sort((a, b) => rn(a).localeCompare(rn(b)) || nm(a).localeCompare(nm(b)));
    if (o.sort === "type") return list.slice().sort((a, b) => this._devType(a)[1].localeCompare(this._devType(b)[1]) || nm(a).localeCompare(nm(b)));
    return list.slice().sort((a, b) => nm(a).localeCompare(nm(b)));
  }
  _devCells(list, phone) { return this._devCellsA(list, phone).join(""); }
  _devCellsA(list, phone, mode) {
    const E = (t) => this._esc(t), rooms = this._rooms(), o = this._devOpts();
    return list.map((d) => {
      const room = rooms.find((x) => x.id === d.room), cap = [o.room && room ? room.name : "", o.sub ? d.sub : ""].filter(Boolean).join(" · "), nm = this._devName(d);
      let lk = this._devCfg(d).look || o.look; if (mode === "dash") lk = lk === "mini" ? "mini" : "tile"; else if (mode === "mx") lk = "card";
      if (d.kd) return this._kdTile(d.kd, nm);
      if (lk !== "card") return this._dbTile(d.main, false, { name: nm, note: cap, flat: lk === "mini" || !o.ctl });
      const sv = this._svcOf(d.main), S = sv ? SV[sv] : DEVS, dom = d.main.split(".")[0], r = this._devState(d);
      const tog = o.ctl && ["light", "switch", "fan", "input_boolean"].includes(dom) && r.v !== "Offline" ? this._sw(r.on, dom + ".toggle", [d.main]) : "";
      return this._mxCell("s:devices", { id: "dv:" + d.key, n: r.v, v: nm, l: cap, on: r.on, cls: "dvn" + (r.v === "Offline" ? " off" : ""), go: `data-dsh="${E(d.key)}"`, i: S.i, c: S.c, x: tog || "", nohi: true });
    });
  }
  /* categories are made by themselves: devices are grouped by kind (Lights, Switches, Climate...) and a heading shows only when there is more than one kind */
  _devCat(d) { return d.kd ? this._kdGroup(d.kd.kind)[0] : this._devType(d)[1]; }
  _devGrid(list, phone, cols) {
    if (!list.length) return "";
    const G = {}; list.forEach((d) => { (G[this._devCat(d)] = G[this._devCat(d)] || []).push(d); });
    const ks = Object.keys(G);
    if (ks.length < 2 || cols) return this._devGrid1(list, phone, cols);
    return ks.sort((a, b) => a.localeCompare(b)).map((k) => `<div class="dvc"><span>${this._esc(k)}</span></div>${this._devGrid1(G[k], phone, cols)}`).join("");
  }
  _devGrid1(list, phone, cols) {
    if (!list.length) return "";
    const o = this._devOpts(), big = (d) => (this._devCfg(d).look || o.look) === "card", A = list.filter((d) => !big(d)), B = list.filter(big);
    return (A.length ? `<div class="mxs g dbd" style="${this._mxStyle(cols || this._dbCols())}">${this._devCells(A, phone)}</div>` : "") + (B.length ? `<div class="mxs g dvg${phone ? " mxp" : ""}" style="${this._mxStyle(cols || this._mxCols(B.length))}">${this._devCells(B, phone)}</div>` : "");
  }
  /* the Intellect card of any entity: the service cards when the entity has a service, a plain Intellect card for the rest */
  /* ---------- the full thermostat card (also for KNX): every function the climate device offers ---------- */
  _thOpts() { const o = this._c.thermo || {}, b = (k) => o[k] !== false; return { on: b("on"), modes: b("modes"), presets: b("presets"), fan: b("fan"), swing: b("swing"), hum: b("hum"), power: b("power"), range: b("range"), step: [0.1, 0.5, 1].includes(+o.step) ? +o.step : 0, dec: +o.dec === 0 ? 0 : 1, names: o.names && typeof o.names === "object" ? o.names : {}, map: o.map && typeof o.map === "object" ? o.map : {}, cond: o.cond && typeof o.cond === "object" ? o.cond : {} }; }
  /* the entity the person chose for one thermostat function (temp, hum, target, mode, preset, fan, swing, power, window, valve, shift, action); "" when none or gone */
  _thFns() { return [
    ["temp", "Current temperature", "sensor", "a sensor that measures the room, instead of the one of the thermostat", 0], ["hum", "Humidity", "sensor", "a humidity sensor of the room", 0],
    ["target", "Target temperature", "number", "a number that holds the wanted temperature (setpoint), for example from KNX", 0], ["shift", "Setpoint shift", "number", "a number that moves the wanted temperature up or down; shown as + / − under the target", 0],
    ["low", "Heat to", "number", "the lower target of Heat / Cool mode", 0], ["high", "Cool to", "number", "the upper target of Heat / Cool mode", 0],
    ["mode", "Mode (heat, cool, auto, off)", "select", "a selector with the operating modes", 0], ["preset", "Preset / operation mode", "select", "a selector with Comfort, Standby, Economy, Night and so on", 0],
    ["fan", "Fan speed", "select", "a selector with the fan steps", 0], ["swing", "Swing", "select", "a selector with the swing / louver positions", 0],
    ["power", "On / off", "switch", "a switch that turns the thermostat on and off", 0], ["action", "What it does now", "sensor", "a text sensor like Heating, Cooling or Idle", 0],
    ["comfort", "Comfort temperature", "number", "the temperature of the Comfort operation mode, with + / − on the card", 1], ["standby", "Standby temperature", "number", "the temperature of the Standby (away) mode", 1], ["eco", "Economy / night temperature", "number", "the temperature of the Economy or Night mode", 1], ["frost", "Frost protection temperature", "number", "the temperature of the frost / building protection mode", 1], ["hum_target", "Target humidity", "number", "the wanted humidity, with + / − on the card", 1],
    ["window", "Window contact", "binary", "shows Window open on the card", 2], ["valve", "Valve / heating output", "sensor", "shows the opening of the valve in percent", 2], ["outdoor", "Outdoor temperature", "sensor", "shows the temperature outside", 2], ["floor", "Floor temperature", "sensor", "shows the temperature of the floor (underfloor heating)", 2], ["presence", "Presence", "binary", "shows Occupied or Empty", 2], ["energy", "Power or energy", "sensor", "shows what the heating uses", 2],
    ["lock", "Child lock", "act", "a switch or lock; a button on the card turns the child lock on and off", 2], ["ecosw", "Eco mode switch", "act", "a switch; a button on the card turns eco mode on and off", 2], ["boost", "Boost", "act", "a button or switch; a Boost button on the card", 2]]; }
  _thGroups() { return [["Entity for each function", "optional: choose another Home Assistant entity for a function, for example the separate KNX group addresses. Empty uses the thermostat itself"], ["Preset temperatures", "the temperatures of the operation modes and the wanted humidity, changed with + / − on the card"], ["More information and switches", "small extra chips and buttons on the card"]]; }
  /* "only when": the chosen entity is used only while another entity has a given state (is / is not / above / below) */
  _thCond(id, fn) { return (((this._thOpts().cond || {})[id] || {})[fn]) || null; }
  _thCondOk(c) {
    if (!c || !c.e) return true;
    const st = this._h.states[c.e]; if (!st) return false;
    const a = String(st.state).toLowerCase(), b = String(c.v == null ? "" : c.v).trim().toLowerCase(), x = parseFloat(st.state), y = parseFloat(c.v);
    return c.o === "not" ? a !== b : c.o === "gt" ? Number.isFinite(x) && Number.isFinite(y) && x > y : c.o === "lt" ? Number.isFinite(x) && Number.isFinite(y) && x < y : a === b;
  }
  _thEnt(id, fn) { const e = ((this._thOpts().map || {})[id] || {})[fn]; return e && this._h.states[e] && this._thCondOk(this._thCond(id, fn)) ? e : ""; }
  /* the Intellect backend looks at the entities of the same device and suggests what serves which function; only empty slots are filled */
  async _thScan(id) {
    this._toast("Looking for the entities of the thermostat" + (id ? "" : "s") + "…");
    try {
      const r = (await this._h.callApi("GET", "quint/thermo" + (id ? "?climate=" + encodeURIComponent(id) : ""))) || {}, m = { ...(this._thOpts().map || {}) };
      let n = 0;
      Object.keys(r).forEach((cid) => { const f = (r[cid] && r[cid].entities) || {}, cur = { ...(m[cid] || {}) };
        Object.keys(f).forEach((k) => { if (!cur[k] && this._h.states[f[k]]) { cur[k] = f[k]; n++; } });
        if (Object.keys(cur).length) m[cid] = cur; });
      this._c.thermo = { ...(this._c.thermo || {}), map: m }; if (n) this._save();
      this._toast(n ? n + " function" + (n === 1 ? "" : "s") + " found and set" : "Nothing new found");
    } catch (e) { this._toast("Could not search: " + this._err(e, "error")); }
    this._last = null; this._draw(true);
  }

  /* ---------- own thermostats from KNX group addresses (like an ABB EAE room temperature controller) ---------- */
  /* c.kt = [{id, name, room, min, max, step, s: {function: {w: write address or entity, r: status address or entity, t: type}}}] */
  _KF() { return [
    ["temp", "Room temperature", 0, 0, "the measured temperature (actual value)", "temp"], ["target", "Setpoint", 1, 0, "the wanted temperature", "temp"], ["onoff", "On / off", 1, 0, "1 bit: switches the thermostat on and off", "bool"], ["hc", "Heating / cooling", 1, 0, "1 bit: 1 = heating, 0 = cooling", "bool"], ["fan", "Fan speed", 1, 0, "1 byte: 0 = auto, then 1, 2, 3", "u8"],
    ["opmode", "Operation mode", 1, 1, "one address for all modes (DPT 20.102): 1 comfort, 2 standby, 3 economy, 4 frost protection", "mode"], ["m_comfort", "Comfort", 1, 1, "1 bit: 1 switches Comfort on", "bool"], ["m_standby", "Standby", 1, 1, "1 bit: 1 switches Standby on", "bool"], ["m_eco", "Economy / night", 1, 1, "1 bit: 1 switches Economy on", "bool"], ["m_frost", "Frost protection", 1, 1, "1 bit: 1 switches Frost protection on", "bool"],
    ["sp_comfort", "Comfort setpoint", 1, 2, "the temperature of the Comfort mode", "temp"], ["sp_standby", "Standby setpoint", 1, 2, "the temperature of the Standby mode", "temp"], ["sp_eco", "Economy setpoint", 1, 2, "the temperature of the Economy mode", "temp"], ["sp_frost", "Frost protection setpoint", 1, 2, "the temperature of the Frost protection", "temp"],
    ["hum", "Humidity", 0, 3, "the room humidity", "humidity"], ["valve", "Valve / heating output", 0, 3, "percent", "percent"], ["window", "Window contact", 0, 3, "1 bit: 1 = window open", "bool"], ["presence", "Presence", 0, 3, "1 bit: 1 = somebody is in the room", "bool"], ["heat_st", "Heating active", 0, 3, "1 bit status", "bool"], ["cool_st", "Cooling active", 0, 3, "1 bit status", "bool"], ["outdoor", "Outdoor temperature", 0, 3, "", "temp"], ["floor", "Floor temperature", 0, 3, "", "temp"], ["lock", "Child lock", 1, 3, "1 bit: 1 locks the thermostat", "bool"], ["boost", "Boost", 1, 3, "1 bit: 1 starts boost", "bool"],
    ["vcmd", "Valve 1 open / close", 1, 4, "1 bit: Intellect sends 1 to open the valve and 0 to close it. The status address (optional) is where the actuator reports the valve", "bool"], ["vcmd2", "Valve 2 open / close", 1, 4, "1 bit, only if you have a second valve: for example the cooling valve of a 4-pipe fan coil", "bool"],
    ["fan_on", "Fan on / off", 1, 5, "1 bit: 0 switches the fan off", "bool"], ["fan_auto", "Fan auto", 1, 5, "1 bit: 1 = automatic fan", "bool"], ["fan_1", "Fan speed 1", 1, 5, "1 bit: 1 = speed 1", "bool"], ["fan_2", "Fan speed 2", 1, 5, "1 bit: 1 = speed 2", "bool"], ["fan_3", "Fan speed 3", 1, 5, "1 bit: 1 = speed 3", "bool"]]; }
  _ktTypes() { return [["bool", "1 bit · DPT 1"], ["temp", "Temp · 9.001"], ["percent", "Percent · 5.001"], ["humidity", "Humidity · 9.007"], ["mode", "Mode · 20.102"], ["u8", "1 byte · 5.010"], ["s8", "Signed · 6.010"]]; }
  _ktGA(x) { return /^(\d{1,2}\/\d{1,2}\/\d{1,3}|\d{1,2}\/\d{1,4})$/.test(String(x || "")); }
  /* the setpoints of the modes and the information / switch addresses are gone from the thermostat window: stored ones are removed */
  _ktStrip() { let ch = false; (Array.isArray(this._c.kt) ? this._c.kt : []).forEach((t) => { if (t && t.s && t.s.shift && !t.spOwn && !(t.s.target && (t.s.target.w || t.s.target.r))) { t.spOwn = true; ch = true; } if (t && t.s) KT_GONE.forEach((f) => { if (t.s[f]) { delete t.s[f]; ch = true; } }); }); return ch; }
  _ktList() { return Array.isArray(this._c.kt) ? this._c.kt.filter((t) => t && t.id) : []; }
  _ktSel() { const L = this._ktList(), k = (this._pick || {}).ktsel; return L.find((t) => t.id === k) || L[0] || null; }
  /* c.ktAll = {lim: one setpoint range for every KNX thermostat, min, max, link: a setpoint set on one thermostat is set on all} */
  _ktAll() { const a = this._c.ktAll || {}, n = (v, d) => (Number.isFinite(+v) && v !== "" && v != null ? +v : d); let mn = n(a.min, 16), mx = n(a.max, 28); if (mx <= mn) { mn = 16; mx = 28; } return { lim: a.lim === true, link: a.link === true, mn, mx }; }
  /* the shared range is written into every thermostat, so the screens, the voice commands and the server (schedules) all use the same one */
  _ktApplyAll() { const A = this._ktAll(); if (!A.lim || !Array.isArray(this._c.kt)) return false; let ch = false; this._c.kt.forEach((t) => { if (t && (t.min !== A.mn || t.max !== A.mx)) { t.min = A.mn; t.max = A.mx; ch = true; } }); return ch; }
  _ktLim(t) { const n = (v, d) => (Number.isFinite(+v) && v !== "" && v != null ? +v : d), A = this._ktAll(); return A.lim ? { mn: A.mn, mx: A.mx, st: n(t.step, 0.5) || 0.5 } : { mn: n(t.min, 5), mx: n(t.max, 35), st: n(t.step, 0.5) || 0.5 }; }
  /* the value of a function: from the status address (or the write address), or from the entity; null when unknown */
  /* the auto fan needs speed addresses to switch (1 bit speeds, or a 1 byte fan with an on / off address) */
  _ktFaOk(t) { const S = t.s || {}, w = (f) => !!(S[f] && S[f].w); return w("fan_1") || w("fan_2") || w("fan_3") || (w("fan") && w("fan_on")); }
  _ktFa(t) { const v = (this._kx || {})["q:" + t.id + ":fauto"]; return v != null ? +v === 1 : t.fa === true; }
  _ktVal(t, fn) {
    if (fn === "onoff" && t.onOwn) { const v = (this._kx || {})["q:" + t.id + ":onoff"]; return v != null ? (+v ? 1 : 0) : (t.on === false ? 0 : 1); }
    if (fn === "target" && t.spOwn) { const v = (this._kx || {})["q:" + t.id + ":target"], lim = this._ktLim(t); return v != null ? +v : Math.max(lim.mn, Math.min(lim.mx, Number.isFinite(+t.sp) && t.sp != null ? +t.sp : 21)); }
    const sl = (t.s || {})[fn]; if (!sl) return null;
    const src = sl.r || sl.w; if (!src) return null;
    if (this._ktGA(src)) { const v = (this._kx || {})[src]; return v == null ? null : +v; }
    const st = this._h.states[src]; if (!st || ["unavailable", "unknown"].includes(st.state)) return null;
    if (sl.t === "bool") return ["on", "locked", "true", "open", "home", "heat", "heating"].includes(String(st.state).toLowerCase()) ? 1 : 0;
    const v = parseFloat(st.state); return Number.isFinite(v) ? v : null;
  }
  /* what a button does: a KNX write (data-kx) or a Home Assistant service on the entity chosen for that function */
  _ktAct(t, fn, v) {
    if (fn === "onoff" && t.onOwn) return `data-kx="${this._esc(t.id)}|onoff|${+v ? 1 : 0}"`;
    if (fn === "target" && t.spOwn) return `data-kx="${this._esc(t.id)}|target|${this._esc(String(v))}"`;
    const sl = (t.s || {})[fn]; if (!sl || !sl.w) return "";
    const E = (x) => this._esc(x), w = sl.w;
    if (this._ktGA(w)) return `data-kx="${E(t.id)}|${fn}|${E(String(v))}"`;
    const dm = w.split(".")[0];
    if (sl.t === "bool") { const on = +v ? 1 : 0, svc = dm === "button" || dm === "input_button" ? "press" : dm === "lock" ? (on ? "lock" : "unlock") : on ? "turn_on" : "turn_off"; return `data-act="${dm}.${svc}" data-e="${E(w)}"`; }
    if (["select", "input_select"].includes(dm)) return `data-act="${dm}.select_option" data-e="${E(w)}" data-x='${JSON.stringify({ option: String(v) }).replace(/'/g, "&#39;")}'`;
    return `data-act="${dm}.set_value" data-e="${E(w)}" data-x='${JSON.stringify({ value: +v })}'`;
  }
  /* the fan by 1-bit addresses: the chosen speed gets 1, the speeds that were on get 0, the fan on/off address follows */
  async _ktFanBit(t, key) {
    if (t.fanAuto && this._ktFa(t)) await this._kxSet(t.id, "fauto", 0);   /* a speed (or Off) chosen by hand ends Auto */
    const SP = ["fan_auto", "fan_1", "fan_2", "fan_3"].filter((f) => ((t.s || {})[f] || {}).w), put = (fn, v) => this._ktPut(t, fn, v), on = (fn) => this._ktVal(t, fn) === 1;
    if (key === "off") { for (const f of SP) await put(f, 0); if ((t.s || {}).fan_on && t.s.fan_on.w) await put("fan_on", 0); return; }
    if (key === "on") return put("fan_on", 1);
    if ((t.s || {}).fan_on && t.s.fan_on.w && this._ktVal(t, "fan_on") !== 1) await put("fan_on", 1);
    (this._fanLast = this._fanLast || {})[t.id] = key;
    await put(key, 1);
    for (const f of SP) if (f !== key) await put(f, 0);   /* every other speed is switched off, whatever the screen thinks it is */
  }
  /* one write of a 1-bit function: a group address through KNX, or the switch entity chosen for it */
  async _ktPut(t, fn, v) {
    const sl = (t.s || {})[fn]; if (!sl || !sl.w) return;
    if (this._ktGA(sl.w)) return this._kxSet(t.id, fn, v);
    const dm = sl.w.split(".")[0]; try { await this._cs(dm, +v ? "turn_on" : "turn_off", { entity_id: sl.w }); } catch (e) { this._toast("Could not switch " + sl.w); }
  }
  /* what the screen shows at once when the thermostat is switched on: the start speed runs, the other speeds are off (the server does the same) */
  _ktStartMap(t) {
    const S = t.s || {}, sp = ["fan_auto", "fan_1", "fan_2", "fan_3"].filter((f) => S[f] && S[f].w && this._ktGA(S[f].w)), z = {};
    if (S.fan_on && S.fan_on.w && !S.fan_on.r && this._ktGA(S.fan_on.w)) z[S.fan_on.w] = 1;
    if (!sp.length) return z;
    let want = t.fanOn === "last" ? (this._fanLast || {})[t.id] : t.fanOn; if (!sp.includes(want)) want = ["fan_1", "fan_2", "fan_3", "fan_auto"].find((f) => sp.includes(f));
    sp.forEach((f) => { if (!S[f].r) z[S[f].w] = f === want ? 1 : 0; }); return z;
  }
  /* one setpoint for all: the setpoint of one thermostat is set on every other KNX thermostat that has that setpoint */
  async _kxSet(id, fn, v) {
    await this._kxSet1(id, fn, v);
    if (!["target", "sp_comfort", "sp_standby", "sp_eco", "sp_frost"].includes(fn) || !this._ktAll().link || this._kxLink) return;
    this._kxLink = true;
    try { for (const o of this._ktList()) { if (o.id === id) continue; const sl = (o.s || {})[fn]; if ((fn === "target" && o.spOwn) || (sl && sl.w && this._ktGA(sl.w))) await this._kxSet1(o.id, fn, v); } } finally { this._kxLink = false; }
  }
  async _kxSet1(id, fn, v) {
    { const t1 = this._ktList().find((x) => x.id === id); if (t1 && t1.onOwn && fn === "onoff") {   /* the built-in on / off is kept by Intellect on the server; off also switches the fan speeds off and closes the valves */
      const on = +v ? 1 : 0, z = { ["q:" + id + ":onoff"]: on };
      if (!on) ["fan_on", "fan_auto", "fan_1", "fan_2", "fan_3", "vcmd", "vcmd2"].forEach((f) => { const o = (t1.s || {})[f]; if (o && o.w && !o.r && this._ktGA(o.w)) z[o.w] = 0; });
      else Object.assign(z, this._ktStartMap(t1));
      this._kxW = Date.now(); this._kx = { ...(this._kx || {}), ...z }; this._last = null; this._draw(true);
      try { await this._h.callApi("POST", "quint/knx", { thermostat: id, function: "onoff", value: on }); } catch (e) { this._toast("Could not switch it: " + this._err(e, "error")); this._kxPoll(true); }
      return; } }
    { const t0 = this._ktList().find((x) => x.id === id); if (t0 && t0.spOwn && fn === "target") {   /* the built-in setpoint is kept by Intellect on the server */
      const lim = this._ktLim(t0), val = Math.round(Math.max(lim.mn, Math.min(lim.mx, +v)) * 100) / 100; this._kxW = Date.now(); this._kx = { ...(this._kx || {}), ["q:" + id + ":target"]: val }; this._last = null; this._draw(true);
      try { await this._h.callApi("POST", "quint/knx", { thermostat: id, function: "target", value: val }); } catch (e) { this._toast("Could not set the temperature: " + this._err(e, "error")); this._kxPoll(true); }
      return; } }
    if (fn === "fauto") {   /* the built-in auto fan is kept by Intellect on the server */
      const on = +v ? 1 : 0; this._kxW = Date.now(); this._kx = { ...(this._kx || {}), ["q:" + id + ":fauto"]: on }; this._last = null; this._draw(true);
      try { await this._h.callApi("POST", "quint/knx", { thermostat: id, function: "fauto", value: on }); } catch (e) { this._toast("Could not switch Auto: " + this._err(e, "error")); this._kxPoll(true); }
      return;
    }
    if (fn === "fanbit") { const t = this._ktList().find((x) => x.id === id); return t ? this._ktFanBit(t, v) : undefined; }
    const t = this._ktList().find((x) => x.id === id), sl = t && (t.s || {})[fn]; if (!sl) return;
    const val = sl.t === "bool" ? (+v ? 1 : 0) : +v, src = sl.r || sl.w;
    this._kxW = Date.now();
    if (src === sl.w) { this._kx = { ...(this._kx || {}), [sl.w]: val }; this._last = null; this._draw(true); }
    if (fn === "onoff" && val === 1) { const z = this._ktStartMap(t); if (Object.keys(z).length) { this._kx = { ...(this._kx || {}), ...z }; this._last = null; this._draw(true); } }
    if (fn === "onoff" && val === 0) {   /* off means every fan speed off and the valves closed: the server does it, the screen shows it at once */
      const z = {}; ["fan_on", "fan_auto", "fan_1", "fan_2", "fan_3", "vcmd", "vcmd2"].forEach((f) => { const o = (t.s || {})[f]; if (o && o.w && !o.r && this._ktGA(o.w)) z[o.w] = 0; });
      if (Object.keys(z).length) { this._kx = { ...(this._kx || {}), ...z }; this._last = null; this._draw(true); }
    }
    try { await this._h.callApi("POST", "quint/knx", { thermostat: id, function: fn, value: val }); } catch (e) { this._toast("KNX: " + this._err(e, "could not send")); this._kxPoll(true); }
  }
  async _kxPoll(force) {
    if ((!this._ktList().length && !this._kdList().length) || !this._h || !this._h.callApi) return;
    if (this._kxBusy && !force) return; this._kxBusy = true;
    const t0 = Date.now();
    try {
      const r = await this._h.callApi("GET", "quint/knx");
      if (t0 < (this._kxW || 0)) return; /* a write happened while asking: this answer is older than the screen */
      const vals = (r && r.values) || {}, ok = r ? r.knx !== false : true;
      if (JSON.stringify(vals) !== JSON.stringify(this._kx || {}) || ok !== this._kxOk) {
        this._kx = vals; this._kxOk = ok;
        const ae = this.shadowRoot.activeElement; if (!(ae && ["INPUT", "SELECT"].includes(ae.tagName))) { this._last = null; this._draw(true); }
      }
    } catch (e) {} finally { this._kxBusy = false; }
  }
  /* ---------- wall panel: this device reports to Home Assistant, the admin controls the panels ---------- */
  /* A device is a wall panel once it has a panel name (Settings, General, This device, or the address /intellect?panel=Kitchen). Phones never report. */
  _pname() { try { return localStorage.getItem("quint_pname") || ""; } catch (e) { return ""; } }
  _pid() {
    let v = ""; try { v = localStorage.getItem("quint_pid") || ""; if (!v) { v = "p" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); localStorage.setItem("quint_pid", v); } } catch (e) { v = "p-nostore"; }
    return v;
  }
  /* which app shows Intellect: our own app (its address carries app=quinteca, or its user agent says so) or the Home Assistant Companion app */
  _papp() {
    const ua = navigator.userAgent || "";
    if (/QuintecaHome/.test(ua) || window.QuintecaApp) return "quinteca";
    let a = ""; try { a = localStorage.getItem("quint_papp") || ""; } catch (e) {}
    if (a === "quinteca") return "quinteca";
    if (/Home ?Assistant\//.test(ua)) return "companion";
    return a === "companion" ? "companion" : "";
  }
  _pInit() {
    try {
      const u = new URLSearchParams(location.search), n = (u.get("panel") || "").replace(/[\u0000-\u001f<>"']/g, "").trim().slice(0, 40);
      if (n) localStorage.setItem("quint_pname", n);
      if (u.get("pid")) localStorage.setItem("quint_pid", u.get("pid").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40));
      if (["quinteca", "companion"].includes(u.get("app"))) localStorage.setItem("quint_papp", u.get("app"));
    } catch (e) {}
    if (!this._perrs) { this._perrs = []; this._pon = () => { this._perrs.push(Date.now()); }; window.addEventListener("error", this._pon); window.addEventListener("unhandledrejection", this._pon); }
    this._hbT0 = Date.now() + 5000 - 55e3;   /* the first report goes out 5 seconds after the page opened */
  }
  _hbTick() {
    if (!this._pname() || !this._h || !this._h.callApi || this._hbBusy) return;
    if (Date.now() - (this._hbT0 || 0) >= 55e3) this._hb();
  }
  async _hb() {
    const name = this._pname(); if (!name || !this._h || !this._h.callApi) return;
    this._hbT0 = Date.now(); this._hbBusy = true;
    this._perrs = (this._perrs || []).filter((t) => Date.now() - t < 300e3);
    const body = { pid: this._pid(), name, app: this._papp(), src: "page", ver: VER, page: this._v.p || "", vis: !document.hidden, ss: false, err: this._perrs.length, ua: navigator.userAgent };
    try { if (navigator.getBattery) { const b = await navigator.getBattery(); body.battery = Math.round(b.level * 100); body.charging = !!b.charging; } } catch (e) {}
    try {
      const r = await this._h.callApi("POST", "quint/heartbeat", body);
      this._hbRes = { ok: !!(r && r.ok), at: Date.now(), msg: r && r.ok ? "" : (r && r.error) || "Home Assistant did not accept the report" };
      if (r && r.ok && r.name && r.name !== name) { try { localStorage.setItem("quint_pname", r.name); } catch (e) {} }
      if (r && r.cmd === "reload") location.reload();
    } catch (e) { this._hbRes = { ok: false, at: Date.now(), msg: (e && (e.body && e.body.message || e.message || e.error || e.status_code)) || "could not reach Home Assistant" }; }
    this._hbBusy = false;
    if (this._v.p === "settings" && this._v.tab === "general") this._draw(true);
  }
  async _plLoad(action) {
    try { this._pl = action ? await this._h.callApi("POST", "quint/panels", action) : await this._h.callApi("GET", "quint/panels"); if (this._pl && this._pl.ok === false && this._pl.error) this._toast(this._pl.error); }
    catch (e) { this._pl = { error: "Update Intellect and restart Home Assistant to use wall panels." }; }
    this._plAt = Date.now();
    const R = this.shadowRoot, ae = R && R.activeElement;
    if (!(ae && /^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName) && this._v.tab === "panels")) this._draw(true);
  }
  /* a button of the Wall panels page: "cmd:<id>:<command>", "link:<id>", "forget:<id>", "report:", "refresh:", "save:", "clear:" */
  _plAct(v) {
    const [k, id, cmd] = String(v).split(":");
    if (k === "save") { const R = this.shadowRoot, site = (R.querySelector("[data-pls]") || {}).value || "", key = (R.querySelector("[data-plk]") || {}).value || ""; return this._plLoad({ action: "portal", site, key }).then(() => { const k = this.shadowRoot.querySelector("[data-plk]"); if (k) k.value = ""; this._toast("Saved"); }); }
    if (k === "clear") return this._plLoad({ action: "portal", site: "", clear: true });
    if (k === "report") return this._plLoad({ action: "report" }).then(() => this._toast("Sent"));
    if (k === "refresh") return this._plLoad();
    if (k === "forget") { if (this._plSure !== id) { this._plSure = id; this._toast("Press Forget again to remove this panel"); setTimeout(() => { if (this._plSure === id) this._plSure = ""; }, 4000); return; } this._plSure = ""; return this._plLoad({ action: "forget", id }); }
    if (k === "cmd") {
      const args = cmd === "brightness" ? { level: +((this.shadowRoot.querySelector(`[data-plb="${id}"]`) || {}).value || 100) } : {};
      this._plMsg = { ...(this._plMsg || {}), [id]: "Sending…" }; this._draw(true);
      return this._plLoad({ action: "cmd", id, cmd, args }).then(() => { const r = this._pl || {}; this._plMsg = { ...(this._plMsg || {}), [id]: r.ok === false ? "Not sent: " + (r.error || "") : "Sent" }; this._plPoll(); });
    }
  }
  /* after a button, look every 3 seconds whether the panel answered (for at most 70 seconds) */
  _plPoll() {
    clearTimeout(this._plPT); this._plPollN = (this._plPollN || 0) + 1; const n = this._plPollN;
    const pend = ((this._pl && this._pl.panels) || []).some((p) => p.lc && p.lc.state === "sent");
    if (!pend || this._v.tab !== "panels" || n > 24) { this._plPollN = 0; return; }
    this._plPT = setTimeout(() => { if (this._v.p === "settings" && this._v.tab === "panels") this._plLoad().then(() => this._plPoll()); else this._plPollN = 0; }, 3000);
  }
  _plStatus(p) {
    const lc = p.lc || {}, m = (this._plMsg || {})[p.id] || "";
    if (!lc.cmd) return m;
    const L = { wake: "Wake", show: "Show Intellect", reload: "Reload", restart: "Restart app", brightness: "Brightness", apply: "Wall settings" }[lc.cmd] || lc.cmd;
    const st = { sent: "Sent, waiting for the panel…", answered: "Panel answered", noanswer: "No answer after 60 seconds", noconfirm: "Sent (this app does not confirm it)", failed: "Not sent: " + (lc.err || "") }[lc.state] || "";
    return st ? `${L}${lc.auto ? " (automatic)" : ""}: ${st}` : m;
  }
  _kxTick() { if (!this._ktList().length && !this._kdList().length) return; if (document.hidden) return; const n = Date.now(); if (n - (this._kxt || 0) > 900) { this._kxt = n; this._kxPoll(); } }
  _ktCard(t) {
    const E = (x) => this._esc(x), g = (fn) => this._ktVal(t, fn), can = (fn) => !!(((t.s || {})[fn] || {}).w) || (fn === "target" && !!t.spOwn) || (fn === "onoff" && !!t.onOwn), o = this._thOpts(), lim = this._ktLim(t), has = (fn) => !!(t.s || {})[fn] || (fn === "target" && !!t.spOwn) || (fn === "onoff" && !!t.onOwn);
    const cur = g("temp"), tg = g("target"), onv = g("onoff"), hum = g("hum");
    /* what the valves report: any value above 0 is open (a valve status can be 1 bit or a percent); the card then says Heating / Cooling, also when there is no heating or cooling status address */
    const vo = (fn) => { const v = g(fn); return v == null || Number.isNaN(v) ? null : v > 0; }, v1o = vo("vcmd"), v2o = vo("vcmd2"), vpo = vo("valve"), hcv = g("hc"), twoHC = has("vcmd") && has("vcmd2") && t.vmode !== "both";
    const heatV = twoHC ? v1o === true : (v1o === true || v2o === true || vpo === true) && hcv !== 0, coolV = twoHC ? v2o === true : (v1o === true || v2o === true || vpo === true) && hcv === 0;
    const offRaw = onv === 0, off = offRaw && !heatV && !coolV, heat = g("heat_st") === 1 || heatV, cool = g("cool_st") === 1 || coolV;
    const col = off ? "#8d9ab8" : cool ? "#4da3ff" : heat ? "#ff8a3d" : "#e8c98f", MODES = [[1, "comfort"], [2, "away"], [3, "eco"], [4, "frost"]];
    const om = g("opmode"), omName = om != null && !Number.isNaN(om) ? (MODES.find((m) => m[0] === om) || [0, ""])[1] : "";
    const lab = off ? "Off" : cool ? "Cooling" : heat ? "Heating" : omName ? this._thName(omName) : "Idle";
    const R = 46, C = 2 * Math.PI * R, arc = C * 0.75, fr = (v) => (v != null && lim.mx > lim.mn ? Math.max(0, Math.min(1, (v - lim.mn) / (lim.mx - lim.mn))) : 0);
    const dial = `<div class="thd"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="${R}" class="dtr" stroke-dasharray="${arc} ${C}" transform="rotate(135 60 60)"/><circle cx="60" cy="60" r="${R}" class="dvl" stroke-dasharray="${arc * fr(cur)} ${C}" transform="rotate(135 60 60)"/>${tg != null && !off ? `<circle cx="60" cy="60" r="${R}" class="dtg" stroke-dasharray="3 ${C}" stroke-dashoffset="${-(arc * fr(tg) - 1.5)}" transform="rotate(135 60 60)"/>` : ""}</svg><div class="thc"><small>${E(lab)}</small><b>${cur != null ? this._thF(cur) : "–"}<sup>°</sup></b><span>${o.hum && hum != null ? E(Math.round(hum) + "% humidity") : "now"}</span></div></div>`;
    const cl = (v, a, b) => Math.round(Math.max(a, Math.min(b, v)) * 100) / 100;
    const stp = (label, fn, v, a, b, st, u) => `<div class="ths"><small>${E(label)}</small><div><button ${can(fn) ? this._ktAct(t, fn, cl(v - st, a, b)) : ""}>−</button><b>${u === "°" ? this._thF(v) : Math.round(v * 10) / 10}${u}</b><button ${can(fn) ? this._ktAct(t, fn, cl(+v + st, a, b)) : ""}>+</button></div></div>`;
    let ctl = "";
    if (!off) {
      if (tg != null) ctl += stp("Target", "target", tg, lim.mn, lim.mx, lim.st, "°");
    }
    const pw = has("onoff") && can("onoff") ? `<button class="thp ${offRaw ? "" : "on"}" ${this._ktAct(t, "onoff", offRaw ? 1 : 0)} title="${offRaw ? "Turn on" : "Turn off"}">${PWR_I}</button>` : "";
    const edit = this._admin() ? `<button class="thp the2" data-s="ktedit|${E(t.id)}" title="Edit the thermostat">${GEAR_I}</button>` : "";
    const tb = (fn, label) => { if (!can(fn)) return ""; const on = g(fn) === 1; return `<button class="thx tb ${on ? "on" : ""}" ${this._ktAct(t, fn, on ? 0 : 1)}>${E(label)}</button>`; };
    const unit = (fn) => { const sl = (t.s || {})[fn] || {}, src = sl.r || sl.w; return src && !this._ktGA(src) && this._h.states[src] ? this._h.states[src].attributes.unit_of_measurement || "" : ""; };
    const v1 = (fn) => g(fn), xs = [g("window") === 1 ? '<span class="thx w">Window open</span>' : "", has("presence") && g("presence") != null ? `<span class="thx">${g("presence") === 1 ? "Occupied" : "Empty"}</span>` : "", v1("valve") != null ? `<span class="thx">Valve ${Math.round(v1("valve"))}%</span>` : "", ...[["vcmd", twoHC ? "Heating valve" : has("vcmd2") ? "Valve 1" : "Valve"], ["vcmd2", twoHC ? "Cooling valve" : "Valve 2"]].filter(([f]) => v1(f) != null).map(([f, n]) => `<span class="thx ${vo(f) ? "vo" : ""}">${n} ${vo(f) ? "open" : "closed"}</span>`), v1("outdoor") != null ? `<span class="thx">Outside ${this._thF(v1("outdoor"))}°</span>` : "", v1("floor") != null ? `<span class="thx">Floor ${this._thF(v1("floor"))}°</span>` : "", can("hc") ? `<button class="thx tb on" ${this._ktAct(t, "hc", g("hc") === 1 ? 0 : 1)}>${g("hc") === 0 ? "Cooling" : "Heating"}</button>` : g("hc") != null ? `<span class="thx">${g("hc") === 0 ? "Cooling mode" : "Heating mode"}</span>` : "", tb("lock", "Child lock"), tb("boost", "Boost")].filter(Boolean).join(""), thf = xs ? `<div class="thf">${xs}</div>` : "";
    const sp = [["sp_comfort", "Comfort", "comfort"], ["sp_standby", "Standby", "away"], ["sp_eco", "Economy", "eco"], ["sp_frost", "Frost protection", "frost"]].map(([fn, lb, nk]) => { const v = g(fn); return has(fn) && v != null ? stp(o.names[nk] || lb, fn, v, lim.mn, lim.mx, lim.st, "°") : ""; }).join(""), thsp = sp ? `<div class="thsp">${sp}</div>` : "";
    const rowB = (title, items) => `<div class="thg"><small>${E(title)}</small><div class="thr">${items.join("")}</div></div>`;
    let modes = "";
    if (has("opmode") && can("opmode")) {
      const sl = t.s.opmode, w = sl.w;
      if (this._ktGA(w)) modes = rowB("Mode", MODES.map(([n, k]) => `<button class="${om === n ? "on" : ""}" ${this._ktAct(t, "opmode", n)}>${E(this._thName(k))}</button>`));
      else if (this._h.states[w] && Array.isArray(this._h.states[w].attributes.options)) { const cur2 = this._h.states[sl.r || w] ? this._h.states[sl.r || w].state : ""; modes = rowB("Mode", this._h.states[w].attributes.options.map((m) => `<button class="${cur2 === m ? "on" : ""}" ${this._ktAct(t, "opmode", m)}>${E(this._thName(m))}</button>`)); }
    } else {
      const ms = [["m_comfort", "comfort"], ["m_standby", "away"], ["m_eco", "eco"], ["m_frost", "frost"]].filter(([fn]) => can(fn));
      if (ms.length) modes = rowB("Mode", ms.map(([fn, k]) => `<button class="${g(fn) === 1 ? "on" : ""}" ${this._ktAct(t, fn, 1)}>${E(this._thName(k))}</button>`));
    }
    const fa = !!t.fanAuto && this._ktFaOk(t), faOn = fa && this._ktFa(t), faB = fa ? `<button class="${faOn ? "on" : ""}" data-kx="${E(t.id)}|fauto|${faOn ? 0 : 1}">Auto</button>` : "";
    let fn2 = can("fan") ? rowB("Fan", [...(fa ? [faB] : [[0, "Auto"]].map(([n, l]) => `<button class="${g("fan") === n ? "on" : ""}" ${this._ktAct(t, "fan", n)}>${l}</button>`)), ...[[1, "1"], [2, "2"], [3, "3"]].map(([n, l]) => `<button class="${g("fan") === n ? "on" : ""}" ${this._ktAct(t, "fan", n)}>${l}</button>`)]) : "";
    if (!fn2) {   /* the fan by 1-bit addresses: one button for every speed */
      const FB = [["fan_auto", "Auto"], ["fan_1", "1"], ["fan_2", "2"], ["fan_3", "3"]].filter(([f]) => can(f) && !(fa && f === "fan_auto")), sp = FB.map(([f]) => g(f)), fOff = can("fan_on") ? g("fan_on") === 0 || !sp.some((x) => x === 1) : !sp.some((x) => x === 1);   /* off = no speed runs */
      const bt = (key, label, on) => `<button class="${on ? "on" : ""}" data-kx="${E(t.id)}|fanbit|${key}">${label}</button>`;
      if (FB.length) fn2 = rowB("Fan", [bt("off", "Off", fOff && !faOn), ...(fa ? [faB] : []), ...FB.map(([f, l]) => bt(f, l, g(f) === 1 && !fOff))]);
      else if (can("fan_on")) fn2 = rowB("Fan", [bt("off", "Off", g("fan_on") === 0), bt("on", "On", g("fan_on") === 1)]);
    }
    const warn = this._kxOk === false && Object.values(t.s || {}).some((x) => this._ktGA(x.w) || this._ktGA(x.r)) ? '<div class="thf"><span class="thx w">KNX is not running in Home Assistant</span></div>' : "";
    return `<div class="card thm ${off ? "" : "on"}" data-id="kt:${E(t.id)}" style="--dc:${col}"><div class="thh"><div class="thn"><b>${E(t.name || "Thermostat")}</b><small>${E(lab)}</small></div>${edit}${pw}</div><div class="thb">${dial}<div class="thy">${ctl}</div></div>${warn}${thf}${thsp}${modes}${fn2}</div>`;
  }
  /* the own thermostats of a room (or all of them) as cards */
  _ktN(rid) { return this._svOk("climate") ? this._ktList().filter((t) => t.room === rid && this._rmOk(rid)).length : 0; }
  _ktCards(rid, all, list) { const L = list || this._ktList().filter((t) => (all ? true : rid ? t.room === rid : true)); return L.length ? `<div class="ktg">${L.map((t) => this._ktCard(t)).join("")}</div>` : ""; }

  /* ---------- own KNX devices from group addresses: light, switch, shutter, sensor, contact, button and scene ---------- */
  /* c.kd = [{id, kind, name, room, home, s: {function: {w: write address, r: status address, t: type}}, unit, cls, sn}] */
  _kdKinds() { return [["light", "Light"], ["switch", "Switch"], ["shutter", "Shutter"], ["sensor", "Sensor"], ["binary", "Contact"], ["button", "Button"], ["scene", "Scene"]]; }
  /* [function, name, can be written, hint, default type] */
  _kdFns(kind) {
    return { light: [["sw", "On / off", 1, "1 bit (DPT 1.001): switches the light on and off", "bool"], ["dim", "Brightness", 1, "1 byte percent (DPT 5.001): the dimming value, 0 to 100 %", "percent"]],
      switch: [["sw", "On / off", 1, "1 bit (DPT 1.001): switches on and off", "bool"]],
      shutter: [["move", "Up / down", 1, "1 bit (DPT 1.008): 0 = up, 1 = down", "bool"], ["stop", "Stop", 1, "1 bit (DPT 1.007): stops the movement", "bool"], ["pos", "Position", 1, "percent (DPT 5.001): 0 % = fully open, 100 % = fully closed. The status address tells the real position", "percent"]],
      sensor: [["val", "Value", 0, "the measured value: choose its type on the right", "temp"]],
      binary: [["st", "State", 0, "1 bit: 1 = open, motion or alarm", "bool"]],
      button: [["btn", "Press", 1, "1 bit: sends a 1 when the button is tapped", "bool"]],
      scene: [["scn", "Scene", 1, "one scene address (DPT 17.001): sends the scene number below", "u8"]] }[kind] || [];
  }
  _kdMake(kind, name, room, ex) {
    const L = this._kdList(); if (L.length >= KD_MAX) return this._toast("The limit is " + KD_MAX + " KNX devices"); let id; do id = "d" + Math.random().toString(36).slice(2, 8); while (L.some((x) => x.id === id));
    const nm = Object.fromEntries(this._kdKinds()), x = { id, kind, name: (name || "").trim().replace(/[<>&"'\\]/g, "").slice(0, 40) || nm[kind] + " " + (L.filter((y) => y.kind === kind).length + 1), room: room || "", home: true, s: {} };
    if (kind === "scene") x.sn = 1; if (kind === "sensor") x.unit = ""; if (kind === "binary") x.cls = "generic";
    if (ex) { if (ex.s) x.s = ex.s; if (kind === "sensor") x.unit = (ex.unit || "").replace(/[<>&"'\\]/g, "").slice(0, 8); if (kind === "binary") x.cls = ex.cls || "generic"; if (kind === "scene") x.sn = Math.max(1, Math.min(64, parseInt(ex.sn, 10) || 1)); }
    this._c.kd = [...L, x]; this._pick = { ...(this._pick || {}), kdsel: id }; this._kxt = 0; this._last = null;
  }
  /* the group a KNX device belongs to on the pages: [title, order] */
  _kdGroup(kind) { return { light: ["Lighting", 0], switch: ["Switches", 1], shutter: ["Shades", 2], sensor: ["Sensors", 3], binary: ["Contacts", 4], button: ["Buttons", 5], scene: ["Scenes", 6] }[kind] || ["Devices", 9]; }
  _kdIcon(kind) { return { light: SV.lights, shutter: SV.shades, sensor: SV.climate, scene: SV.scenes || DEVS }[kind] || DEVS; }
  /* the KNX devices of a list, grouped by type with a heading each: "Lighting · KNX" */
  /* the KNX lights and shades that are switched on for the home page join the lights and shades tiles of the dashboard Home */
  _kdHomeMerge() { return this._hmx().on && this._hmx().style === "dash" && !this._frPhone(); }
  /* the lights / shades tile of Home exists for the KNX devices even when Home Assistant has no light or shade of its own; only a service the person switched off stays off */
  _kdSvcOk(svc) { return !!svc && !(this._c.svcHide || []).includes(svc) && this._svOk(svc); }
  _kdHomeTiles(svc) { return this._kdHomeMerge() && this._kdSvcOk(svc) ? this._devHome().filter((d) => d.kd && this._kdHomeKey(d.kd.kind) === svc).map((d) => this._kdTile(d.kd, this._devName(d))) : []; }
  /* lights and shutters join the lights and shades tiles; every other KNX device has its own group of tiles ("kdev") */
  _kdHomeKey(kind) { return this._kdSvc(kind) || "kdev"; }
  _kdSvc(kind) { return { light: "lights", shutter: "shades" }[kind] || ""; }
  /* the tiles of the KNX devices of a room that belong to a category the room page already shows (lights, shades) */
  _kdSvcTiles(rid, svc) { return this._devRoomCards(rid).filter((d) => d.kd && this._kdSvc(d.kd.kind) === svc).map((d) => this._kdTile(d.kd, this._devName(d))); }
  _kdGroups(list, phone, cols, skip) {
    const G = {}; list.filter((d) => !skip || !skip(d)).forEach((d) => { const g = this._kdGroup(d.kd.kind); (G[g[0]] = G[g[0]] || { o: g[1], l: [] }).l.push(d); });
    return Object.entries(G).sort((p, q) => p[1].o - q[1].o).map(([t, g]) => `<div class="${phone ? "psec" : "dvh"}"><span>${this._esc(t)}</span></div>${this._devGrid(g.l, phone, cols)}`).join("");
  }
  /* ---------- KNX devices: popup editor and import of the ETS group address file (CSV) ---------- */
  /* the popup to add or change a KNX thermostat / fan coil: addresses of the temperature, setpoint, valves and fan; Save keeps them, Cancel throws them away */
  _ktSheet() {
    if (!this._ktOpen || !this._ktD) return "";
    const E = (x) => this._esc(x), t = this._ktD, rooms = this._rooms(), TY = this._ktTypes(), lim = this._ktLim(t), at = (k) => `data-ktn="${k}" data-ktid="${E(t.id)}"`, tg = (on, a) => `<button class="sw ${on ? "on" : ""}" ${a}></button>`;
    const row = (l, sub, ctl) => `<div class="srow"><div class="sl"><div class="sn">${l}</div>${sub ? `<div class="ss">${sub}</div>` : ""}</div><div class="sc">${ctl}</div></div>`;
    const one = ([fn, nme, rw, , hint, dt]) => { const sl = (t.s || {})[fn] || {}, at2 = (k) => `data-kts="${fn}|${k}" data-ktid="${E(t.id)}"`, v = sl.w || sl.r ? this._ktVal(t, fn) : null;
      return row(nme, hint, `<div class="kte">${rw ? `<input type="text" ${at2("w")} value="${E(sl.w || "")}" placeholder="write 1/1/6" autocomplete="off">` : ""}${rw === 2 ? "" : `<input type="text" ${at2("r")} value="${E(sl.r || "")}" placeholder="${rw ? "status 1/1/7" : "address 1/1/5"}" autocomplete="off">`}${sl.w || sl.r ? `<select ${at2("t")}>${TY.map(([k, n]) => `<option value="${k}" ${(sl.t || dt) === k ? "selected" : ""}>${n}</option>`).join("")}</select>` : ""}${sl.w || sl.r ? `<em>${v != null ? E(String(Math.round(v * 100) / 100)) : "no value yet"}</em>` : ""}</div>`); };
    const grp = (gi, title) => `<div class="lbl" style="margin:14px 4px 6px"><b>${E(title)}</b></div>` + this._KF().filter((f) => f[3] === gi).map(one).join("");
    const vb = t.vband != null && Number.isFinite(+t.vband) ? +t.vband : 2, two = !!((t.s || {}).vcmd2 || {}).w && !!((t.s || {}).vcmd || {}).w, vm = t.vmode === "both" ? "both" : "hc";
    const vs = t.vstop !== false, valve = row("Control the valves by itself", (vs ? "on: heating: the valve closes when the room reaches the setpoint and opens again when the room is " + vb + "° below it. Cooling: closes at the setpoint and opens again " + vb + "° above it." : "on: a valve opens when the room is " + vb + "° below the setpoint and closes when it is " + vb + "° above it (cooling: the other way round).") + " The fan follows the valve. Needs the room temperature, the setpoint and a valve address. It works also when nobody has Intellect open", tg(!!t.vctl, `data-s="ktv|${E(t.id)}"`)) +
      row("Stop at the setpoint", "on: the valve (and the fan) switch off as soon as the room reaches the setpoint. off: they keep running until the room is the switching distance past it", tg(vs, `data-s="ktvs|${E(t.id)}"`)) +
      row("Switching distance", vs ? "degrees away from the setpoint where it starts again" : "degrees around the setpoint", `<div class="kte"><input class="kn" type="text" inputmode="decimal" ${at("vband")} value="${t.vband != null ? E(t.vband) : ""}" placeholder="2" ></div>`) +
      (two ? row("Two valves work", "how Intellect uses valve 1 and valve 2", `<div class="seg sm"><button class="${vm === "hc" ? "on" : ""}" data-s="ktvm|${E(t.id)}|hc">Heating and cooling</button><button class="${vm === "both" ? "on" : ""}" data-s="ktvm|${E(t.id)}|both">Together</button></div>`) +
        `<div class="lbl" style="padding:0 4px 8px">${vm === "hc" ? "Valve 1 is the heating valve and valve 2 the cooling valve. The one that is not needed stays closed." : "Both valves open and close at the same time."}</div>` : "") +
      (t.vctl && !["vcmd", "vcmd2"].some((f) => ((t.s || {})[f] || {}).w) ? '<div class="lbl" style="padding:2px 4px 8px;color:#ff8a8a">Add the write address of valve 1 below, otherwise nothing is sent.</div>' : "");
    return `<div class="ov" data-ktov="bg"><div class="dlg kdlg"><div class="shd"><span>${this._ktNewT ? "Add a thermostat / FCU" : "Edit " + E(t.name || "thermostat")}</span><small>write address = where Intellect sends; status address = where the device reports back. Press Save when you are done</small></div>` +
      row("Name", "shown on the card", `<input type="text" ${at("name")} value="${E(t.name || "")}" placeholder="Living room FCU" style="width:200px">`) +
      row("Room", "the card shows in this room and on the Climate page", `<select ${at("room")} style="width:200px"><option value="">No room</option>${rooms.map((r) => `<option value="${E(r.id)}" ${t.room === r.id ? "selected" : ""}>${E(r.name)}</option>`).join("")}</select>`) +
      row("Setpoint range and step", this._ktAll().lim ? "lowest and highest are the same for all thermostats (KNX thermostats, All thermostats together). The step is yours" : "lowest, highest and the step of the + / − buttons", `<div class="kte"><input class="kn" type="text" inputmode="decimal" ${at("min")} ${this._ktAll().lim ? "disabled" : ""} value="${this._ktAll().lim ? lim.mn : t.min != null ? E(t.min) : ""}" placeholder="${lim.mn}" ><input class="kn" type="text" inputmode="decimal" ${at("max")} ${this._ktAll().lim ? "disabled" : ""} value="${this._ktAll().lim ? lim.mx : t.max != null ? E(t.max) : ""}" placeholder="${lim.mx}" ><input class="kn" type="text" inputmode="decimal" ${at("step")} value="${t.step != null ? E(t.step) : ""}" placeholder="${lim.st}" ></div>`) +
      row("Use the built-in setpoint", "on: Intellect keeps the wanted temperature itself (the + and − on the card), no KNX address is needed. The valves compare it with the room temperature", tg(!!t.spOwn, `data-s="ktsp|${E(t.id)}"`)) +
      row("Use the built-in on / off", "on: Intellect keeps the power state itself (the power button on the card), no KNX address is needed. Off switches the fan speeds off and closes the valves", tg(!!t.onOwn, `data-s="ktop|${E(t.id)}"`)) +
      row("Use the built-in auto fan", "on: an Auto button appears next to the fan speeds. In Auto, Intellect picks the speed from how far the room is from the setpoint: far away = fast, close = slow, reached = off. It needs the fan speed addresses (speed 1, 2, 3). With valve control the fan runs only while a valve is open. Choosing a speed by hand switches Auto off", tg(!!t.fanAuto, `data-s="ktfa|${E(t.id)}"`)) +
      `<div class="lbl" style="margin:14px 4px 6px"><b>Temperature, setpoint, on / off, fan speed</b></div>` + this._KF().filter((f) => f[3] === 0).map((f) => (t.onOwn && f[0] === "onoff" ? ["onoff", "On / off on KNX", 1, 0, "optional: Intellect writes the on / off state to the write address each time it changes, and follows both addresses: an on / off written on the bus (ETS, a wall unit) switches the thermostat here. Leave empty to keep it inside Intellect", "bool"] : f)).map((f) => (t.spOwn && f[0] === "target" ? ["target", "Setpoint on KNX", 1, 0, "optional: Intellect writes the built-in setpoint to the write address each time it changes, and follows both addresses: a setpoint written on the bus (ETS, a wall unit, another controller) becomes the setpoint here. Leave empty to keep it inside Intellect", "temp"] : f)).map(one).join("") + `<div class="lbl" style="margin:14px 4px 6px"><b>Valves</b></div>` + valve + this._KF().filter((f) => f[3] === 4).map(one).join("") +
      grp(5, "Fan by 1-bit addresses (instead of the 1 byte fan speed)") +
      (["fan_auto", "fan_1", "fan_2", "fan_3"].some((f) => ((t.s || {})[f] || {}).w) ? row("Fan speed when switched on", "when the thermostat is switched on the fan starts at this speed. Off on the card switches every speed off", `<select ${at("fanOn")} style="width:200px"><option value="">${((t.s || {}).fan_1 || {}).w ? "Speed 1" : "The lowest speed"} (default)</option>${[["fan_auto", "Auto"], ["fan_2", "Speed 2"], ["fan_3", "Speed 3"]].filter(([f]) => ((t.s || {})[f] || {}).w).map(([f, n]) => `<option value="${f}" ${t.fanOn === f ? "selected" : ""}>${n}</option>`).join("")}<option value="last" ${t.fanOn === "last" ? "selected" : ""}>The last speed used</option></select>`) : "") + grp(1, "Operation mode") +
      `<div class="btns" style="justify-content:flex-end;margin-top:12px;position:sticky;bottom:-1px;padding:10px 0 4px;background:#1a2136"><button data-s="ktclose|1">Cancel</button><button class="pri" data-s="ktsave|1">Save</button></div></div></div>`;
  }
  _kdSheet() {
    if (this._kdImp) return this._kdImpSheet();
    if (!this._kdOpen) return "";
    const E = (t) => this._esc(t), w = this._kdNew || {}, nk = w.kind || "light", editing = !!this._kdEdId, rooms = this._rooms(), KK = this._kdKinds();
    const row = (l, sub, ctl) => `<div class="srow"><div class="sl"><div class="sn">${l}</div>${sub ? `<div class="ss">${sub}</div>` : ""}</div><div class="sc">${ctl}</div></div>`;
    let rws = row("Device type", editing ? "the type cannot change; delete the device and add it again" : "what the device is: it decides the controls and the group addresses", `<select data-kdnew="kind" ${editing ? "disabled" : ""} style="width:200px">${KK.map(([k, n]) => `<option value="${k}" ${nk === k ? "selected" : ""}>${E(n)}</option>`).join("")}</select>`) +
      row("Name", "shown on the tile; empty uses the type name", `<input type="text" data-kdnew="name" value="${E(w.name || "")}" placeholder="Living room light" style="width:200px">`) +
      row("Room", "where the device shows", `<select data-kdnew="room" style="width:200px"><option value="">No room</option>${rooms.map((r) => `<option value="${E(r.id)}" ${w.room === r.id ? "selected" : ""}>${E(r.name)}</option>`).join("")}</select>`);
    if (nk === "sensor") rws += row("Unit", "shown after the value; empty uses the usual unit of the type", `<input type="text" data-kdnew="unit" value="${E(w.unit || "")}" placeholder="°C" style="width:90px">`);
    if (nk === "binary") rws += row("What it is", "the words on the tile", `<select data-kdnew="cls" style="width:200px">${[["generic", "On / Off"], ["door", "Door (open / closed)"], ["window", "Window (open / closed)"], ["motion", "Motion"], ["presence", "Presence"], ["smoke", "Smoke alarm"], ["water", "Water leak"]].map(([k, n]) => `<option value="${k}" ${(w.cls || "generic") === k ? "selected" : ""}>${n}</option>`).join("")}</select>`);
    if (nk === "scene") rws += row("Scene number", "1 to 64 (the number of the scene in the KNX actuator)", `<input type="text" inputmode="numeric" data-kdnew="sn" value="${E(w.sn || 1)}" style="width:70px">`);
    const ga = this._kdFns(nk).map(([fn, nme, rw, hint, dt]) => { const sl = (w.s || {})[fn] || {}, at2 = (k) => `data-kdng="${fn}|${k}"`;
      return row(nme, hint, `<div class="kte">${rw ? `<input type="text" ${at2("w")} value="${E(sl.w || "")}" placeholder="write 1/1/6" autocomplete="off">` : ""}<input type="text" ${at2("r")} value="${E(sl.r || "")}" placeholder="${rw ? "status 1/1/7" : "address 1/1/5"}" autocomplete="off">${nk === "sensor" ? `<select ${at2("t")}>${this._kdSTypes().map(([k, n]) => `<option value="${k}" ${(sl.t || dt) === k ? "selected" : ""}>${n}</option>`).join("")}</select>` : ""}</div>`); }).join("");
    return `<div class="ov" data-kdov="bg"><div class="dlg kdlg"><div class="shd"><span>${editing ? "Edit KNX device" : "Add a KNX device"}</span><small>write address = where Intellect sends; status address = where the device reports back</small></div>${rws}<div class="lbl" style="margin:12px 4px 6px">Group addresses</div>${ga}<div class="btns" style="justify-content:flex-end"><button data-s="kdclose|1">Cancel</button><button data-s="kdsave|1">Save</button></div></div></div>`;
  }
  /* the popup to add or change a group: name, kind of load, all devices of it or the ones you tick */
  _gpItems(w) {
    const rn = Object.fromEntries(this._rooms().map((r) => [r.id, r.name]));
    return [...this._grpIds(w.type).map((i) => ({ k: "e:" + i, n: this._nm(i), s: [rn[this._roomOf(i)] || "", i].filter(Boolean).join(" · "), on: (w.ids || []).includes(i) })), ...this._grpKd(w.type).map((d) => ({ k: "k:" + d.id, n: d.name || "KNX device", s: [rn[d.room] || "", "KNX"].filter(Boolean).join(" · "), on: (w.kd || []).includes(d.id) }))].sort((a, b) => a.n.localeCompare(b.n));
  }
  _gpShown(items) { const q = (this._gpq || "").toLowerCase(); return items.filter((x) => !q || x.n.toLowerCase().includes(q) || x.s.toLowerCase().includes(q)); }
  _gpSheet() {
    if (!this._gpOpen) return "";
    const E = (t) => this._esc(t), w = this._gpNew || {}, T = this._grpTypes();
    const tg = (on, a) => `<button class="sw ${on ? "on" : ""}" ${a}></button>`;
    const row = (l, sub, ctl) => `<div class="srow"><div class="sl"><div class="sn">${l}</div>${sub ? `<div class="ss">${sub}</div>` : ""}</div><div class="sc">${ctl}</div></div>`;
    const items = this._gpItems(w), shown = this._gpShown(items), nSel = items.filter((x) => x.on).length;
    let h = row("Name", "shown on the Home page", `<input type="text" data-gpn="name" value="${E(w.name || "")}" placeholder="Garden lights" style="width:200px" maxlength="40">`) +
      row("Kind of load", "a group has one kind. Make more groups for more areas of the same kind", `<select data-gpn="type" style="width:200px">${T.map(([k, n]) => `<option value="${k}" ${w.type === k ? "selected" : ""}>${E(n)}</option>`).join("")}</select>`) +
      row("All devices of this kind", "on: every one, also the ones you add later. Off: only the ones you tick below", tg(!!w.all, 'data-s="gpall|1"'));
    if (!w.all) {
      h += `<div class="srow" style="grid-template-columns:minmax(0,1fr)"><div class="sn" style="margin-bottom:6px">Devices in this group <small style="opacity:.7">· ${nSel} of ${items.length} chosen</small></div><input type="text" data-gpq="1" value="${E(this._gpq || "")}" placeholder="Search by name or room" style="width:100%"></div>` +
        `<div class="btns" style="margin:0 0 8px"><button data-s="gpsel|1">Choose all shown</button><button data-s="gpsel|0">Choose none</button></div>` +
        (shown.length ? `<div style="max-height:40vh;overflow:auto;padding-right:2px">${shown.slice(0, 300).map((x) => `<div class="srow" style="grid-template-columns:minmax(0,1fr)"><div class="kdim">${tg(x.on, `data-s="gpt|${E(x.k)}"`)}<div style="min-width:0"><div class="sn">${E(x.n)}</div><div class="ss">${E(x.s)}</div></div></div></div>`).join("")}</div>${shown.length > 300 ? `<div class="lbl" style="padding:6px 4px">Showing 300 of ${shown.length}. Search to find the others.</div>` : ""}` : `<div class="lbl" style="padding:8px 4px">${items.length ? "No device matches the search." : "No device of this kind found yet."}</div>`);
    }
    return `<div class="ov" data-gpov="bg"><div class="dlg kdlg"><div class="shd"><span>${w.id ? "Edit group" : "Add a group"}</span><small>one tap on the Home page switches all its devices</small></div>${h}<div class="btns" style="justify-content:flex-end;margin-top:12px"><button data-s="gpclose|1">Cancel</button><button data-s="gpsave|1">Save</button></div></div></div>`;
  }
  _kdImpSheet() {
    const E = (t) => this._esc(t), im = this._kdImp, rooms = this._rooms(), tg = (on, a) => `<button class="sw ${on ? "on" : ""}" ${a}></button>`;
    if (im.step !== "review") return `<div class="ov" data-kdov="bg"><div class="dlg kdlg"><div class="shd"><span>Import the KNX project</span><small>the group address file of ETS</small></div><div class="lbl" style="padding:2px 4px 12px">In ETS open your project, choose the group addresses, then Export, and save them as CSV. Choose that file here. Intellect finds the lights, switches, shutters, sensors, contacts and scenes by the data type and the name of each address, and shows them for you to check before they are added.</div>${im.err ? `<div class="lbl" style="color:#ff8a8a;padding:0 4px 10px">${E(im.err)}</div>` : ""}<input type="file" accept=".csv,.txt,text/csv,text/plain" data-kdfile="1" style="color:var(--mu);font-size:13px;max-width:100%"><div class="btns" style="justify-content:flex-end"><button data-s="kdclose|1">Cancel</button></div></div></div>`;
    const it = im.items || [], n = it.filter((x) => x.inc).length, kK = { ...Object.fromEntries(this._kdKinds()), thermostat: "Thermostat" }, cnt = {}; it.forEach((x) => { cnt[x.kind] = (cnt[x.kind] || 0) + 1; });
    const sum = Object.entries(cnt).map(([k, v]) => v + " " + (kK[k] || k).toLowerCase() + (v > 1 ? "s" : "")).join(", ");
    return `<div class="ov" data-kdov="bg"><div class="dlg kdlg"><div class="shd"><span>Import the KNX project</span><small>${E(im.file || "")}</small></div>
      <div class="lbl" style="padding:2px 4px 10px">${it.length ? `Found ${it.length} device${it.length === 1 ? "" : "s"}: ${E(sum)}.` : "No device found."} ${im.skipped ? `${im.skipped} address${im.skipped === 1 ? "" : "es"} with a data type that Intellect cannot use were left out. ` : ""}${im.dup ? `${im.dup} already added before. ` : ""}Check the list, change a name if you want, and switch off what you do not need.</div>
      ${it.length ? `<div class="srow"><div class="sl"><div class="sn">Room for all</div><div class="ss">devices whose name has no room in it</div></div><div class="sc"><select data-kdimproom="1" style="width:200px"><option value="">No room</option>${rooms.map((r) => `<option value="${E(r.id)}" ${im.room === r.id ? "selected" : ""}>${E(r.name)}</option>`).join("")}</select></div></div>
      <div class="btns" style="margin:0 0 8px"><button data-s="kdimpall|1">All on</button><button data-s="kdimpall|0">All off</button></div>` : ""}
      <div style="max-height:46vh;overflow:auto;padding-right:2px">${it.map((x, i) => { const rn = (rooms.find((r) => r.id === x.room) || {}).name;
        return `<div class="srow" style="grid-template-columns:minmax(0,1fr)"><div class="kdim">${tg(x.inc, `data-s="kdimpt|${i}"`)}<div style="min-width:0"><input type="text" data-kdimpn="${i}" value="${E(x.name)}"><div class="ss" style="margin-top:4px">${E(kK[x.kind] || x.kind)}${rn ? " · " + E(rn) : ""} · ${E(Object.values(x.s).map((f) => [f.w, f.r].filter(Boolean).join(" / ")).join(", "))}</div></div></div></div>`; }).join("")}</div>
      <div class="btns" style="justify-content:flex-end"><button data-s="kdclose|1">Cancel</button><button data-s="kdimp|1">Another file</button>${n ? `<button data-s="kdimpgo|1">Add ${n} device${n === 1 ? "" : "s"}</button>` : ""}</div></div></div>`;
  }
  /* a CSV text -> array of rows (quotes, ; , or tab as the separator) */
  _kdCsvRows(tx) {
    tx = String(tx || "").replace(/^﻿/, "");
    const first = tx.split(/\r?\n/, 1)[0] || "", cn = (ch) => first.split(ch).length - 1, sep = cn(";") >= cn(",") && cn(";") >= cn("\t") ? ";" : cn("\t") > cn(",") ? "\t" : ",";
    const rows = []; let row = [], cur = "", q = false;
    for (let i = 0; i < tx.length; i++) {
      const ch = tx[i];
      if (q) { if (ch === '"') { if (tx[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
      else if (ch === '"') q = true;
      else if (ch === sep) { row.push(cur); cur = ""; }
      else if (ch === "\n" || ch === "\r") { if (ch === "\r" && tx[i + 1] === "\n") i++; row.push(cur); cur = ""; if (row.some((x) => x.trim())) rows.push(row); row = []; }
      else cur += ch;
    }
    row.push(cur); if (row.some((x) => x.trim())) rows.push(row);
    return rows;
  }
  /* the ETS group address export -> the devices Intellect can make of it, found by the data type, the name of each address and the name of its group */
  _kdDetect(tx) {
    const rows = this._kdCsvRows(tx); if (rows.length < 2) throw new Error("the file is empty");
    let hi = rows.findIndex((r) => r.some((x) => /^\s*(address|adresse)\s*$/i.test(x))); if (hi < 0) hi = 0;
    const H = rows[hi].map((x) => x.trim().toLowerCase()), fi = (re) => H.findIndex((x) => re.test(x));
    let iA = fi(/^(address|adresse)$/), iD = fi(/datapoint|dpt|datenpunkt/), iN = fi(/^(group name|name|gruppenname|groupname)$/);
    if (iA < 0) iA = rows[hi + 1] ? rows[hi + 1].findIndex((x) => /^\d{1,2}\/(\d{1,4}|-)(\/(\d{1,3}|-))?$/.test(x.trim())) : -1;
    if (iA < 0) throw new Error("no group address column found. Export the group addresses from ETS as CSV");
    const G = []; let mainN = "", midN = "", midK = "";
    rows.slice(hi + 1).forEach((r) => {
      const ad = (r[iA] || "").trim();
      let nm = iN >= 0 ? (r[iN] || "").trim() : ""; if (!nm) for (let k = iA - 1; k >= 0; k--) if ((r[k] || "").trim()) { nm = r[k].trim(); break; }
      if (/^\d{1,2}\/-(\/-)?$/.test(ad)) { mainN = nm; midN = ""; midK = ""; return; }      /* a main group line: 0/-/- */
      if (/^\d{1,2}\/\d{1,2}\/-$/.test(ad)) { midN = nm; midK = ad.split("/").slice(0, 2).join("/"); return; }              /* a middle group line: 0/1/- */
      if (!/^\d{1,2}\/\d{1,4}\/\d{1,3}$/.test(ad) || !this._ktGA(ad) || !nm) return;
      const m = /(\d+)(?:[-.](\d+))?/.exec(iD >= 0 ? (r[iD] || "") : ""); G.push({ ad, nm, dm: m ? +m[1] : 0, ds: m && m[2] ? +m[2] : 0, mid: midK === ad.split("/").slice(0, 2).join("/") ? midN : "", main: mainN, mk: ad.split("/").slice(0, 2).join("/") });
    });
    if (!G.length) throw new Error("no group address with three levels (1/2/3) found");
    const ST = /(status|state|feedback|r(ü|ue)ckmeld|\bfb\b|\brm\b|\bist\b|actual|\bis\b)/i, SH = /(shutter|blind|jalousie|rollo|rolladen|roller|shade|cover|curtain|vorhang|markise|awning|raffstore|persienne|store\b)/i, LT = /(light|licht|lamp|leuchte|spot|\bled\b|dimm|beleucht|strahler|downlight|cove)/i, BIN = /(window|fenster|door|t(ü|ue)r|contact|kontakt|motion|bewegung|presence|pr(ä|ae)senz|smoke|rauch|leak|wasser|water)/i;
    const HV = /(hvac|climate|thermo|heiz|klima|raumtemp|room temp|fan ?coil|\bfcu\b|\bac\b|air ?con)/i, SP = /(set ?point|sollwert|soll\b|target|solltemp)/i;
    const cls = (n) => /window|fenster/i.test(n) ? "window" : /door|t(ü|ue)r/i.test(n) ? "door" : /motion|bewegung/i.test(n) ? "motion" : /presence|pr(ä|ae)senz/i.test(n) ? "presence" : /smoke|rauch/i.test(n) ? "smoke" : /leak|wasser|water/i.test(n) ? "water" : "generic";
    const STY = { 1: "temp", 7: "humidity", 4: "lux", 24: "power", 8: "ppm", 5: "speed" };
    const base = (n) => { const b = n.replace(/\b(on\/off|on|off|ein|aus|switch(ing)?|schalten|schaltung|status|state|feedback|r(ü|ue)ckmeldung|dimm(en|ing|wert)?|dim|brightness|helligkeit|value|wert|position|pos|up\/down|up|down|auf\/ab|auf|ab|move|fahren|stop|stopp|step|lamelle[n]?|slat|absolut|relativ|absolute|relative|percent|prozent)\b/gi, " ").replace(/[\-_:\/|·()%]+/g, " ").replace(/\s+/g, " ").trim(); return b || n; };
    const groups = new Map(), out = [], rooms = this._rooms(), used = new Set(); let skipped = 0, dup = 0;
    const have = new Set(); this._kdList().forEach((x) => Object.values(x.s || {}).forEach((f) => { if (f.w) have.add(f.w); if (f.r) have.add(f.r); })); this._ktList().forEach((x) => Object.values(x.s || {}).forEach((f) => { if (f.w) have.add(f.w); if (f.r) have.add(f.r); }));
    const own = (kind, nm, s, ex) => out.push({ inc: true, kind, name: nm, s, ...(ex || {}), names: [nm] });
    /* 1. a thermostat: a group with a set point (or named like HVAC) and a temperature */
    const byMid = new Map(); G.forEach((g) => { if (!byMid.has(g.mk)) byMid.set(g.mk, []); byMid.get(g.mk).push(g); });
    byMid.forEach((E) => {
      const midN = E[0].mid, hasSp = E.some((g) => SP.test(g.nm) && (g.dm === 9 || g.dm === 0)), temps = E.filter((g) => g.dm === 9 && !SP.test(g.nm)), s = {}, take = [];
      if (!(hasSp || (HV.test(midN) && E.some((g) => g.dm === 9)))) return;
      E.forEach((g) => {
        const rd = ST.test(g.nm) ? "r" : "w", set = (fn, t, slot) => { if (!s[fn]) { s[fn] = { t }; s[fn][slot] = g.ad; take.push(g); return true; } return false; };
        if (g.dm === 9 && SP.test(g.nm)) set("target", "temp", rd);
        else if (g.dm === 9 && g.ds === 7) set("hum", "humidity", "r");
        else if (g.dm === 9 && !s.temp && (/(current|actual|\bist\b|room|raum|temp)/i.test(g.nm) || temps.length === 1)) set("temp", "temp", "r");
        else if (/(fan|l(ü|ue)fter|ventilator)/i.test(g.nm) && (g.dm === 5 || g.dm === 0)) set("fan", "u8", "w");
        else if (g.dm === 1 && /(window|fenster)/i.test(g.nm)) set("window", "bool", "r");
        else if (g.dm === 5 && /(valve|ventil|stellgr)/i.test(g.nm)) set("valve", "percent", "r");
        else if (g.dm === 1 && /(on\/off|power|ein\/aus)/i.test(g.nm)) set("onoff", "bool", "w");
      });
      if (!s.target && !s.temp) return;
      take.forEach((g) => used.add(g.ad));
      own("thermostat", midN || base(E[0].nm), s, { names: E.map((g) => g.nm).concat([midN, E[0].main]) });
    });
    /* 2. everything else, address by address */
    G.forEach((g) => {
      if (used.has(g.ad)) return;
      const st = ST.test(g.nm), sh = SH.test(g.nm), put = (fn, t) => ({ fn, t }), ctxL = LT.test(g.mid);
      if (g.dm === 9) { const t = STY[g.ds]; if (!t) { skipped++; return; } own("sensor", g.nm, { val: { r: g.ad, t } }, { names: [g.nm, g.mid] }); return; }
      if (g.dm === 17 || g.dm === 18) { const m = /(\d{1,2})\s*$/.exec(g.nm) || /(\d{1,2})/.exec(g.nm); own("scene", g.nm, { scn: { w: g.ad, t: "u8" } }, { sn: Math.max(1, Math.min(64, m ? +m[1] : 1)), names: [g.nm, g.mid] }); return; }
      let role = null, kindHint = "";
      if (g.dm === 0) {                      /* no data type in the export: the name and the group say what it is, a light is a 1 bit switch */
        if (!sh && (LT.test(g.nm) || ctxL)) { role = put("sw", "bool"); kindHint = "light"; }
      } else if (g.dm === 1) {
        if (g.ds === 8) { role = put("move", "bool"); kindHint = "shutter"; }
        else if ((g.ds === 7 || g.ds === 10) && (sh || /stop|stopp|step|lamelle/i.test(g.nm))) { role = put("stop", "bool"); kindHint = "shutter"; }
        else if ((g.ds === 9 || g.ds === 19 || BIN.test(g.nm)) && !sh && !LT.test(g.nm)) { own("binary", g.nm, { st: { r: g.ad, t: "bool" } }, { cls: cls(g.nm), names: [g.nm, g.mid] }); return; }
        else if (!sh && g.ds !== 8) { role = put("sw", "bool"); kindHint = "light"; }
      } else if (g.dm === 5 && (g.ds === 1 || g.ds === 0)) { role = put(sh ? "pos" : "dim", "percent"); kindHint = sh ? "shutter" : "light"; }
      if (!role) { skipped++; return; }
      const key = g.mk + "|" + (kindHint === "shutter" ? "s|" : "l|") + base(g.nm).toLowerCase();
      if (!groups.has(key)) { const d = { inc: true, kind: kindHint === "shutter" ? "shutter" : "switch", name: base(g.nm), s: {}, names: [g.mid, g.main] }; groups.set(key, d); out.push(d); }
      const d = groups.get(key); d.names.push(g.nm); if (role.fn === "dim") d.kind = "light"; if (d.kind === "switch" && (LT.test(g.nm) || ctxL)) d.kind = "light";
      const sl = d.s[role.fn] = d.s[role.fn] || { t: role.t }, slot = st && ["sw", "dim", "pos"].includes(role.fn) ? "r" : "w";
      if (!sl[slot]) sl[slot] = g.ad; else if (!sl[slot === "w" ? "r" : "w"] && ["sw", "dim", "pos"].includes(role.fn)) sl[slot === "w" ? "r" : "w"] = g.ad;
    });
    const room = Math.max(0, KD_MAX - this._kdList().length);
    const items = out.filter((d) => { const adr = Object.values(d.s).flatMap((f) => [f.w, f.r]).filter(Boolean); if (!adr.length) return false; if (adr.every((a) => have.has(a))) { dup++; return false; } return true; });
    let nd = 0; const kept = items.filter((d) => d.kind === "thermostat" || ++nd <= room);
    kept.forEach((d) => { const hay = (d.names || [d.name]).join(" ").toLowerCase(), r = rooms.find((x) => x.name && hay.includes(String(x.name).toLowerCase())); d.room = r ? r.id : ""; });
    const tmk = new Set(); kept.forEach((d) => { if (d.kind === "thermostat") Object.values(d.s).forEach((f) => { const a = f.w || f.r; if (a) tmk.add(a.split("/").slice(0, 2).join("/")); }); });
    kept.forEach((d) => { if (d.kind !== "thermostat") { const a = Object.values(d.s).map((f) => f.w || f.r).find(Boolean); if (a && tmk.has(a.split("/").slice(0, 2).join("/"))) d.inc = false; } });   /* the rest of a thermostat group (auto mode, ...) is not added unless you switch it on */
    kept.sort((p, q) => (p.kind === "thermostat" ? 0 : 1) - (q.kind === "thermostat" ? 0 : 1));
    return { items: kept, skipped, dup };
  }
  _kdSTypes() { return [["temp", "Temperature · 9.001"], ["humidity", "Humidity · 9.007"], ["percent", "Percent · 5.001"], ["lux", "Brightness lux · 9.004"], ["power", "Power W · 9.024"], ["ppm", "CO₂ ppm · 9.008"], ["speed", "Wind m/s · 9.005"], ["u8", "1 byte · 5.010"], ["s8", "Signed · 6.010"]]; }
  _kdList() { return Array.isArray(this._c.kd) ? this._c.kd.filter((d) => d && d.id && d.kind) : []; }
  _kdSel() { const L = this._kdList(), k = (this._pick || {}).kdsel; return L.find((x) => x.id === k) || L[0] || null; }
  _kdVal(d, fn) { const sl = (d.s || {})[fn]; if (!sl) return null; const src = sl.r || sl.w, v = src ? (this._kx || {})[src] : null; return v == null ? null : +v; }
  async _kdSet(id, fn, v) {
    const d = this._kdList().find((x) => x.id === id), sl = d && (d.s || {})[fn]; if (!sl || !sl.w) return;
    const val = sl.t === "bool" ? (+v ? 1 : 0) : +v; this._kxW = Date.now();
    if (!sl.r && ["sw", "dim", "pos"].includes(fn)) { this._kx = { ...(this._kx || {}), [sl.w]: val }; this._last = null; this._draw(true); }
    try { await this._h.callApi("POST", "quint/knx", { device: id, function: fn, value: val }); } catch (e) { this._toast("KNX: " + this._err(e, "could not send")); this._kxPoll(true); }
  }
  /* one KNX device as a dashboard tile (the same look and size as the tiles of Home Assistant devices) */
  _kdTile(d, name) {
    const E = (x) => this._esc(x), nm = E(name || d.name || "KNX device"), g = (fn) => this._kdVal(d, fn), has = (fn) => !!(d.s || {})[fn], can = (fn) => !!((d.s || {})[fn] || {}).w;
    const act = (fn, v) => (can(fn) ? `data-kd="${E(d.id)}|${fn}|${v}"` : ""), offl = this._kxOk === false;
    const hdr = (ico, state, a) => `<div class="dbh" ${a || ""}><i class="dbi">${ico}</i><span class="dbn"><b>${nm}</b><small>${E(offl ? "Offline" : state)}</small></span></div>`;
    const tile = (cls, inner, on, col) => `<div class="bc dbt ${cls} ${on && !offl ? "on" : ""} ${offl ? "off" : ""}" data-id="kd:${E(d.id)}" style="--c:${col}">${inner}</div>`;
    const sl = (v, fn) => `<div class="dbs" style="--v:${Math.max(0, Math.min(100, v))}%"><input type=range min=0 max=100 value=${Math.round(v)} data-kds="${E(d.id)}|${fn}"></div>`;
    const k = d.kind;
    if (k === "light" || k === "switch") {
      const S = k === "light" ? SV.lights : DEVS, sw = g("sw"), dv = g("dim"), on = sw != null ? sw === 1 : dv != null && dv > 0, pct = dv != null ? Math.round(dv) : on ? 100 : 0;
      const tog = has("sw") ? act("sw", on ? 0 : 1) : act("dim", on ? 0 : 100);
      const state = on ? (dv != null && has("dim") ? pct + "%" : "On") : sw == null && dv == null ? "–" : "Off";
      return k === "light" && can("dim") ? tile("dl", hdr(S.i, state, tog) + sl(on ? pct : 0, "dim"), on, S.c) : tile("d1", hdr(S.i, state, tog), on, S.c);
    }
    if (k === "shutter") {
      const S = SV.shades, p = g("pos"), op = p != null ? Math.round(100 - p) : null, state = op == null ? "–" : op >= 100 ? "Open" : op <= 0 ? "Closed" : "Open " + op + "%";
      const b = (fn, v, ico) => (can(fn) ? `<button ${act(fn, v)}>${ico}</button>` : ""), btns = b("move", 0, "▲") + b("stop", 1, "■") + b("move", 1, "▼");
      const slider = can("pos") ? sl(op != null ? op : 0, "pos") : "";
      return tile(slider && btns ? "dk" : "dc", hdr(S.i, state) + slider + (btns ? `<div class="dbb">${btns}</div>` : ""), op != null && op > 0, S.c);
    }
    if (k === "sensor") {
      const v = g("val"), t = ((d.s || {}).val || {}).t || "temp", un = d.unit || { temp: "°C", humidity: "%", percent: "%", lux: "lx", power: "W", ppm: "ppm", speed: "m/s" }[t] || "";
      const S = ["temp", "humidity"].includes(t) ? SV.climate : t === "lux" ? SV.lights : DEVS;
      return tile("d1", hdr(S.i, v == null ? "No value yet" : this._fmt(Math.round(v * 10) / 10) + (un ? " " + un : "")), v != null, S.c);
    }
    if (k === "binary") {
      const v = g("st"), cl = d.cls || "generic", L = { generic: ["On", "Off"], door: ["Open", "Closed"], window: ["Open", "Closed"], motion: ["Motion", "Clear"], presence: ["Present", "Empty"], smoke: ["Alarm", "OK"], water: ["Wet", "Dry"] }[cl] || ["On", "Off"];
      const ico = ["door", "window"].includes(cl) ? ICONS.door : ["motion", "presence"].includes(cl) ? DB_PERSON : ["smoke", "water"].includes(cl) ? DB_WARN : DEVS.i, act1 = v === 1;
      const tone = act1 ? (["smoke", "water"].includes(cl) ? "bad" : ["door", "window"].includes(cl) ? "warn" : "") : "";
      return tile("d1 " + tone, hdr(ico, v == null ? "No value yet" : L[act1 ? 0 : 1]), act1 && !tone, "#8d9ab8");
    }
    if (k === "button") return tile("d1", hdr(PLAY_I, "Tap", act("btn", 1)), false, "#8d9ab8");
    return tile("d1", hdr(PLAY_I, "Scene " + (d.sn || 1), act("scn", (d.sn || 1) - 1)), false, "#e8c98f");
  }
  /* ---------- group control: one card on Home to switch on, off, open or close every device of a kind at once, with what is on or open now ---------- */
  _grpTypes() {
    return [["lights", "Lighting", SV.lights.i, SV.lights.c], ["shades", "Shades", SV.shades.i, SV.shades.c], ["switches", "Switches", DEVS.i, "#9aa7c7"],
      ["fans", "Fans", ic('<circle cx="12" cy="12" r="1.8"/><path d="M12 10.2c-1.2-4-1.2-7.2 1.6-7.2 3 0 2.8 4-1.6 7.2zM13.8 12c4-1.2 7.2-1.2 7.2 1.6 0 3-4 2.8-7.2-1.6zM12 13.8c1.2 4 1.2 7.2-1.6 7.2-3 0-2.8-4 1.6-7.2zM10.2 12c-4 1.2-7.2 1.2-7.2-1.6 0-3 4-2.8 7.2 1.6z"/>'), "#38bdf8"],
      ["locks", "Locks", SV.security.i, SV.security.c], ["climate", "Climate", SV.climate.i, SV.climate.c], ["media", "Media", SV.media.i, SV.media.c]];
  }
  _grpOpts() {
    const o = this._c.grp || {}, ok = this._grpTypes().map((t) => t[0]);
    return { on: o.on === true, types: Array.isArray(o.types) ? o.types.filter((k) => ok.includes(k)) : ["lights", "shades"] };
  }
  _grpOn() { return this._grpOpts().on; }
  /* the groups: each has one kind of load and either all devices of it or the devices chosen. Before groups were made, one automatic group per kind */
  _grpGroups() {
    const o = this._c.grp || {}, T = this._grpTypes(), lab = (k) => (T.find((t) => t[0] === k) || [0, k])[1], strs = (a) => (Array.isArray(a) ? a.filter((x) => typeof x === "string").slice(0, 1000) : []);
    if (Array.isArray(o.groups)) return o.groups.filter((g) => g && typeof g.id === "string" && /^[A-Za-z0-9_-]{1,24}$/.test(g.id) && T.some((t) => t[0] === g.type)).slice(0, 30).map((g) => ({ id: g.id, name: String(g.name || "").slice(0, 40) || lab(g.type), type: g.type, all: g.all === true, ids: strs(g.ids), kd: strs(g.kd) }));
    return this._grpOpts().types.map((k) => ({ id: "auto-" + k, name: lab(k), type: k, all: true, ids: [], kd: [] }));
  }
  /* change the groups: the automatic ones become real groups the first time */
  _grpEdit(fn) { const o = (this._c.grp = { ...(this._c.grp || {}) }); o.groups = this._grpGroups().map((g) => ({ ...g, ids: g.ids.slice(), kd: g.kd.slice() })); fn(o.groups); this._save(true); this._last = null; }
  _grpPick(g) {
    let ids = this._grpIds(g.type), kd = this._grpKd(g.type);
    if (!g.all) { const a = new Set(g.ids || []), b = new Set(g.kd || []); ids = ids.filter((i) => a.has(i)); kd = kd.filter((d) => b.has(d.id)); }
    return { ids, kd };
  }
  _grpBtns(type) {
    return { lights: [["on", "All on"], ["off", "All off"]], switches: [["on", "All on"], ["off", "All off"]], fans: [["on", "All on"], ["off", "All off"]], climate: [["on", "All on"], ["off", "All off"]],
      shades: [["open", "Open all"], ["stop", "Stop"], ["close", "Close all"]], locks: [["lock", "Lock all"]], media: [["pause", "Pause all"], ["off", "Turn all off"]] }[type] || [];
  }
  /* the Home Assistant devices of one kind that this person may use */
  _grpIds(type) {
    const dom = { switches: "switch", fans: "fan", locks: "lock" }[type], S = this._h.states, EN = this._h.entities || {};
    if (!dom) return this._ents(type);
    if (type === "locks" && !this._svOk("security")) return [];
    return Object.keys(S).filter((id) => id.startsWith(dom + ".") && !this._hid(id) && !(EN[id] && EN[id].entity_category) && this._rmOk(this._roomOf(id)));
  }
  _grpKd(type) { const k = { lights: "light", shades: "shutter", switches: "switch" }[type]; return k ? this._kdList().filter((d) => d.kind === k && this._rmOk(d.room || "")) : []; }
  /* what is on, off or moving among them: { n, on, off, moving, warn, na, pct, ids (usable), kd } */
  _grpInfo(g) {
    const S = this._h.states, type = g.type, { ids, kd } = this._grpPick(g), r = { n: ids.length + kd.length, on: 0, off: 0, moving: 0, warn: 0, na: 0, nv: 0, ids: [], kd }, pos = [];
    ids.forEach((i) => {
      const s = S[i], st = s.state;
      if (st === "unavailable" || st === "unknown") { r.na++; return; }
      r.ids.push(i);
      if (type === "shades") { if (st === "open") { r.on++; if (s.attributes.current_position != null) pos.push(+s.attributes.current_position); } else if (st === "closed") { r.off++; pos.push(0); } else r.moving++; }
      else if (type === "locks") { if (st === "locked") r.on++; else if (st === "unlocked" || st === "open") r.off++; else if (st === "jammed") r.warn++; else r.moving++; }
      else if (type === "climate") { if (st === "off") r.off++; else r.on++; }
      else if (type === "media") { if (st === "playing" || st === "buffering") r.on++; else r.off++; }
      else if (st === "on") r.on++; else r.off++;
    });
    kd.forEach((d) => {
      if (type === "shades") { const p = this._kdVal(d, "pos"); if (p == null) r.nv++; else { const op = Math.round(100 - p); if (op > 0) r.on++; else r.off++; pos.push(op); } return; }
      const sw = this._kdVal(d, "sw"), dv = this._kdVal(d, "dim");
      if (sw == null && dv == null) r.nv++; else if (sw != null ? sw === 1 : dv > 0) r.on++; else r.off++;
    });
    const known = r.on + r.off + r.moving + r.warn;
    r.pct = type === "shades" && pos.length ? Math.round(pos.reduce((a, b) => a + b, 0) / pos.length) : known ? Math.round((r.on / known) * 100) : 0;
    return r;
  }
  _grpWords(type) { return { shades: ["open", "closed"], locks: ["locked", "unlocked"], media: ["playing", "not playing"] }[type] || ["on", "off"]; }
  /* what is on, open or moving in a group, as [text, highlighted] pieces */
  _grpParts(g, r) {
    const k = g.type, [wo, wf] = this._grpWords(k), known = r.on + r.off, tx = [];
    if (known && r.on === known) tx.push([k === "shades" ? "All open" : k === "locks" ? "All locked" : k === "media" ? "All playing" : "All on", 1]);
    else if (known && !r.on) tx.push([k === "shades" ? "All closed" : k === "locks" ? "All unlocked" : k === "media" ? "Nothing playing" : "All off", 0]);
    else if (known) tx.push([r.on + " " + wo, 1], [r.off + " " + wf, 0]);
    if (r.moving) tx.push([r.moving + " moving", 0]);
    if (r.warn) tx.push([r.warn + " jammed", 2]);
    if (r.na) tx.push([r.na + " unavailable", 0]);
    if (r.nv) tx.push([r.nv + " no value yet", 0]);
    return tx;
  }
  _grpShort(type) { return { lights: [["on", "On"], ["off", "Off"]], switches: [["on", "On"], ["off", "Off"]], fans: [["on", "On"], ["off", "Off"]], climate: [["on", "On"], ["off", "Off"]], shades: [["open", "▲"], ["stop", "■"], ["close", "▼"]], locks: [["lock", "Lock"]], media: [["pause", "Pause"], ["off", "Off"]] }[type] || []; }
  /* one tile for each group, like the other tiles of the Home page (compact = the small cell of the compact layout) */
  _grpTiles(compact) {
    if (!this._grpOn()) return [];
    const E = (x) => this._esc(x), out = [];
    this._grpGroups().forEach((g) => {
      const T0 = this._grpTypes().find((t) => t[0] === g.type), r = this._grpInfo(g); if (!r.n) return;
      const can = r.ids.length + r.kd.length > 0, parts = this._grpParts(g, r), lab = Object.fromEntries(this._grpBtns(g.type)), tog = ["lights", "switches", "fans", "climate"].includes(g.type);
      const full = parts.map((x) => x[0]).join(" · ") + " · " + r.n + (r.n === 1 ? " device" : " devices");
      if (compact) {
        const x = tog ? `<button class="sw ${r.on ? "on" : ""}" data-grp="${E(g.id)}|toggle" title="${E(r.on ? "All off" : "All on")}" ${can ? "" : "disabled"}></button>`
          : `<span class="mxq2">${this._grpShort(g.type).map(([a, l]) => `<button class="mxq" data-grp="${E(g.id)}|${a}" title="${E(lab[a])}" ${can ? "" : "disabled"}>${l}</button>`).join("")}</span>`;
        out.push(this._mxCell("s:groups", { id: "g:" + g.id, n: g.name, v: parts[0] ? parts[0][0] : "–", l: parts.slice(1).map((y) => y[0]).join(" · ") || r.n + (r.n === 1 ? " device" : " devices"), on: r.on > 0, i: T0[2], c: T0[3], x, go: 'data-nogo="1"' }));
        return;
      }
      const st = parts.map(([t, h]) => (h === 1 ? `<em>${E(t)}</em>` : h === 2 ? `<em class="gw">${E(t)}</em>` : E(t))).join(" · ");
      const bt = this._grpShort(g.type).map(([a, l]) => `<button class="gtb" data-grp="${E(g.id)}|${a}" title="${E(lab[a])}" ${can ? "" : "disabled"}>${l}</button>`).join("");
      out.push(`<div class="bc dbt dc gt ${r.on ? "on" : ""}" data-id="gt:${E(g.id)}" style="--c:${T0[3]}"><div class="dbh" ${tog && can ? `data-grp="${E(g.id)}|toggle"` : ""} title="${E(full)}"><i class="dbi">${T0[2]}</i><span class="dbn"><b>${E(g.name)}</b><small>${st}</small></span></div><div class="gtp"><i style="width:${r.pct}%"></i></div><div class="dbb">${bt}</div></div>`);
    });
    return out;
  }
  /* on the phone, where the tiles of Home are not in a grid of their own */
  _grpPhone() {
    const dash = this._hmx().style === "dash", L = this._grpTiles(!dash); if (!L.length) return "";
    return dash ? `<div class="mxs g dbd" style="${this._mxStyle(2)}">${L.join("")}</div>` : `<div class="mxs g mxp" style="${this._mxStyle(this._mxCols(L.length))}">${L.join("")}</div>`;
  }
  async _grpDo(gid, act) {
    const g = this._grpGroups().find((x) => x.id === gid); if (!g) return;
    const type = g.type; if (act === "toggle") act = this._grpInfo(g).on ? "off" : "on";
    if (!this._grpBtns(type).some((b) => b[0] === act)) return;
    const H = this._h, r = this._grpInfo(g), nm = g.name, lab = (this._grpBtns(type).find((b) => b[0] === act) || [0, act])[1];
    const SVC = { lights: ["light", { on: "turn_on", off: "turn_off" }], switches: ["switch", { on: "turn_on", off: "turn_off" }], fans: ["fan", { on: "turn_on", off: "turn_off" }], shades: ["cover", { open: "open_cover", close: "close_cover", stop: "stop_cover" }], locks: ["lock", { lock: "lock" }], climate: ["climate", { on: "turn_on", off: "turn_off" }], media: ["media_player", { pause: "media_pause", off: "turn_off" }] }[type];
    const need = type === "shades" ? { open: 1, close: 2, stop: 8 }[act] : type === "media" ? { pause: 1, off: 256 }[act] : 0;
    const ids = r.ids.filter((i) => { if (!need) return true; const f = H.states[i] && H.states[i].attributes.supported_features; return f == null || (f & need) > 0; });
    const kx = [];
    r.kd.forEach((d) => {
      const w = (fn) => !!((d.s || {})[fn] || {}).w;
      if (type === "shades") { if (act === "stop") { if (w("stop")) kx.push([d, "stop", 1]); } else if (w("move")) kx.push([d, "move", act === "open" ? 0 : 1]); }
      else if (w("sw")) kx.push([d, "sw", act === "on" ? 1 : 0]); else if (w("dim")) kx.push([d, "dim", act === "on" ? 100 : 0]);
    });
    if (!ids.length && !kx.length) { this._toast(nm + ": nothing to " + lab.toLowerCase()); return; }
    let bad = "";
    try { for (let i = 0; i < ids.length; i += 100) await this._cs(SVC[0], SVC[1][act], { entity_id: ids.slice(i, i + 100) }); } catch (e) { bad = this._err(e, "some devices did not answer"); }
    if (kx.length) {
      this._kxW = Date.now();
      const x = { ...(this._kx || {}) }; let ch = false;
      kx.forEach(([d, fn, v]) => { const sl = d.s[fn]; if (!sl.r && ["sw", "dim"].includes(fn)) { x[sl.w] = v; ch = true; } });
      if (ch) { this._kx = x; this._last = null; this._draw(true); }
      try { await H.callApi("POST", "quint/knx", { items: kx.map(([d, fn, v]) => ({ device: d.id, function: fn, value: v })) }); } catch (e) { bad = bad || "KNX: " + this._err(e, "could not send"); this._kxPoll(true); }
    }
    this._toast(bad ? nm + ": " + bad : nm + ": " + lab.toLowerCase() + " (" + (ids.length + kx.length) + ")");
  }
  /* ---------- security card: alarm panels, locks, doors, windows, motion, smoke and leaks in one card ---------- */
  /* ready-made card contents: the parts a new Security card starts with */
  _secPresets() {
    const P = (...on) => { const o = {}; this._secParts().forEach(([k]) => { o[k] = on.includes(k); }); return o; }, all = {}; this._secParts().forEach(([k]) => { all[k] = true; });
    return [["all", "Everything", all], ["alarm", "Alarm and locks", P("alarm", "locks")], ["openings", "Doors, windows and garage", P("doors", "windows", "garage")], ["motion", "Motion and presence", P("motion")], ["safety", "Smoke, gas, water and tamper", P("smoke", "water", "tamper")], ["cams", "Cameras", P("cameras")], ["mine", "My own devices (add entities)", P("devices")]];
  }
  /* "Control all devices": every device of the chosen types on the Security page, with filters and bulk buttons */
  _secAllTypes() { return [["light", "Lights"], ["switch", "Switches"], ["cover", "Shades and covers"], ["fan", "Fans"], ["lock", "Locks"], ["climate", "Climate"], ["media_player", "Media players"], ["scene", "Scenes"], ["script", "Scripts"], ["input_boolean", "Toggles"], ["vacuum", "Vacuums"], ["humidifier", "Humidifiers"], ["camera", "Cameras"], ["sensor", "Sensors"], ["binary_sensor", "Binary sensors"]]; }
  _secBulk(t) { return { light: [["turn_on", "All on"], ["turn_off", "All off"]], switch: [["turn_on", "All on"], ["turn_off", "All off"]], fan: [["turn_on", "All on"], ["turn_off", "All off"]], input_boolean: [["turn_on", "All on"], ["turn_off", "All off"]], humidifier: [["turn_on", "All on"], ["turn_off", "All off"]], cover: [["open_cover", "Open all"], ["close_cover", "Close all"]], lock: [["lock", "Lock all"]], media_player: [["media_pause", "Pause all"], ["turn_off", "Turn all off"]], vacuum: [["return_to_base", "Send all home"]] }[t] || []; }
  _secAllIds(t) {
    const o = this._secOpts(), S = this._h.states, q = String(this._sasq || "").toLowerCase().trim();
    return Object.keys(S).filter((i) => { const d = i.split(".")[0]; return (t ? d === t : o.atypes.includes(d)) && !this._c.hide.includes(i) && !["unavailable"].includes(S[i].state) && (!q || (S[i].attributes.friendly_name || i).toLowerCase().includes(q) || i.toLowerCase().includes(q)); }).sort((a, b) => String(this._h.states[a].attributes.friendly_name || a).localeCompare(String(this._h.states[b].attributes.friendly_name || b)));
  }
  _secAllHtml(o, list) {
    const E = (x) => this._esc(x), S = this._h.states, T = this._secAllTypes().filter(([k]) => o.atypes.includes(k) && Object.keys(S).some((i) => i.startsWith(k + ".") && !this._c.hide.includes(i)));
    if (!T.length) return "";
    const f = T.some((t) => t[0] === this._saf) || this._saf === "" ? this._saf || "" : "", ids = this._secAllIds(f), shown = ids.filter((i) => !list.includes(i)), can = !o.adminOnly || this._admin();
    const bulk = f ? this._secBulk(f).map(([sv, l]) => `<button class="sbtn" data-sa="bulk|${E(f)}|${E(sv)}" ${f === "lock" && !can ? "disabled" : ""}>${E(l)}${ids.length ? " (" + ids.length + ")" : ""}</button>`).join("") : "";
    return `<div class="dvh"><span>All devices</span></div><div class="sab"><div class="seg sm" style="flex-wrap:wrap"><button class="${f === "" ? "on" : ""}" data-sa="ft||">All</button>${T.map(([k, n]) => `<button class="${f === k ? "on" : ""}" data-sa="ft|${k}|">${E(n)}</button>`).join("")}</div><input type="text" data-sas="1" value="${E(this._sasq || "")}" placeholder="Search devices" style="max-width:220px"></div>${bulk ? `<div class="sab">${bulk}</div>` : ""}${shown.length ? `<div class="grid" data-grid="list:secall" style="grid-template-columns:repeat(auto-fill,minmax(calc(200px * var(--tm,1)),1fr))">${this._sort("list:secall", shown.slice(0, 150), (i) => "e:" + i).map((i) => this._kw("e:" + i, SV[this._svcOf(i)] ? this._card(i) : this._gen({ entity: i, style: "x" }))).join("")}</div>${shown.length > 150 ? `<div class="lbl" style="padding:8px 2px">Showing 150 of ${shown.length}. Use the search or a type to narrow down.</div>` : ""}` : `<div class="lbl" style="padding:8px 2px">${ids.length ? "These devices are already shown above." : "No device found."}</div>`}`;
  }
  _secParts() { return [["alarm", "Alarm panel"], ["locks", "Locks"], ["doors", "Doors"], ["windows", "Windows"], ["garage", "Garage and gates"], ["motion", "Motion and presence"], ["smoke", "Smoke, gas and CO"], ["water", "Water leaks"], ["tamper", "Tamper"], ["other", "Other sensors"], ["devices", "Added devices"], ["cameras", "Cameras"]]; }
  _secModes() { return [["armed_home", "Home", "alarm_arm_home", 1], ["armed_away", "Away", "alarm_arm_away", 2], ["armed_night", "Night", "alarm_arm_night", 4], ["armed_vacation", "Vacation", "alarm_arm_vacation", 32]]; }
  _secOpts() {
    const o = this._c.sec || {}, show = {}; this._secParts().forEach(([k]) => { show[k] = !(o.show && o.show[k] === false); });
    const ok = this._secModes().map((m) => m[0]);
    return { page: o.page !== false, title: String(o.title || "Security").slice(0, 30), show, modes: Array.isArray(o.modes) ? o.modes.filter((m) => ok.includes(m)) : ["armed_home", "armed_away", "armed_night"], confirm: o.confirm !== false, adminOnly: !!o.adminOnly, recent: [0, 3, 5, 10].includes(+o.recent) ? +o.recent : 5, hide: Array.isArray(o.hide) ? o.hide : [], extra: Array.isArray(o.extra) ? o.extra.filter((i) => typeof i === "string") : [], names: o.names && typeof o.names === "object" ? o.names : {}, list: o.list === true, all: !!o.all, atypes: Array.isArray(o.atypes) ? o.atypes.filter((k) => this._secAllTypes().some((t) => t[0] === k)) : ["light", "switch", "cover", "fan", "lock", "climate", "media_player", "scene"] };
  }
  /* every entity the card may show (before the ones switched off in Settings) */
  _secAll() { const S = this._h.states, o = this._secOpts(), base = this._ents("security"); return [...base, ...o.extra.filter((i) => S[i] && !base.includes(i) && !this._c.hide.includes(i))]; }
  _secIds(it) {
    const o = this._secOpts(), S = this._h.states, base = this._ents("security").filter((i) => !o.hide.includes(i));
    const ex = ((it && it.uid ? it.extra : o.extra) || []).filter((i) => typeof i === "string" && S[i] && !base.includes(i) && !o.hide.includes(i) && !this._c.hide.includes(i));
    const cam = it && it.parts && it.parts.cameras ? this._ents("cameras").filter((i) => i.startsWith("camera.") && S[i] && !base.includes(i) && !ex.includes(i) && !o.hide.includes(i)) : [];   // a card that shows cameras takes every camera
    return [...base, ...ex, ...cam];
  }
  _secGroup(i) {
    const S = this._h.states[i], d = i.split(".")[0], dc = (S && S.attributes.device_class) || "";
    if (d === "camera") return "cameras";
    if (d === "alarm_control_panel") return "alarm";
    if (d === "lock") return "locks";
    if (this._svcOf(i) !== "security" && d !== "binary_sensor") return "devices";
    if (d === "cover") return "garage";
    if (dc === "door" || dc === "opening") return "doors";
    if (dc === "window") return "windows";
    if (dc === "garage_door") return "garage";
    if (["motion", "occupancy", "presence"].includes(dc)) return "motion";
    if (["smoke", "gas", "carbon_monoxide", "safety", "heat"].includes(dc)) return "smoke";
    if (dc === "moisture") return "water";
    if (dc === "tamper" || dc === "vibration") return "tamper";
    return "other";
  }
  /* any entity: its state in words, and the buttons that fit its type */
  _secDevState(i) {
    const S = this._h.states[i], a = S.attributes, d = i.split(".")[0], v = S.state, cap = (x) => String(x).charAt(0).toUpperCase() + String(x).slice(1).replace(/_/g, " ");
    if (["unavailable", "unknown"].includes(v)) return "Unavailable";
    if (d === "light") return v === "on" ? "On" + (a.brightness != null ? " · " + Math.round((a.brightness / 255) * 100) + "%" : "") : "Off";
    if (d === "climate") return a.current_temperature != null ? this._thF(a.current_temperature) + "°" + (a.temperature != null ? " → " + this._thF(a.temperature) + "°" : "") + " · " + cap(v) : cap(v);
    if (d === "cover") return cap(v) + (a.current_position != null ? " · " + a.current_position + "%" : "");
    if (d === "camera") return v === "idle" ? "Online" : cap(v);
    if (d === "media_player") return cap(v) + (a.media_title ? " · " + a.media_title : "");
    if (["sensor", "number", "input_number"].includes(d)) return v + (a.unit_of_measurement ? " " + a.unit_of_measurement : "");
    if (["button", "input_button", "scene", "script"].includes(d)) return "Ready";
    return cap(v);
  }
  _secDevCtl(i) {
    const S = this._h.states[i], d = i.split(".")[0], on = !["off", "closed", "idle", "standby", "unavailable", "unknown", "paused", "docked", "locked"].includes(S.state), E = (x) => this._esc(x);
    const ac = (act, l, ex) => `<button class="${ex || ""}" data-act="${act}" data-e="${E(i)}">${l}</button>`;
    if (["light", "switch", "fan", "input_boolean", "siren", "humidifier", "automation", "group"].includes(d)) return `<button class="sw ${S.state === "on" ? "on" : ""}" data-act="${d === "group" ? "homeassistant" : d}.toggle" data-e="${E(i)}"></button>`;
    if (d === "cover") return `<div class="seg sm">${ac("cover.open_cover", "▲")}${ac("cover.stop_cover", "■")}${ac("cover.close_cover", "▼")}</div>`;
    if (d === "button" || d === "input_button") return ac(d + ".press", "Run", "sk");
    if (d === "scene" || d === "script") return ac(d + ".turn_on", "Run", "sk");
    if (d === "media_player") return `<div class="seg sm">${ac("media_player.media_play_pause", on && S.state === "playing" ? "❚❚" : "▶")}</div>`;
    if (d === "vacuum") return `<div class="seg sm">${ac("vacuum.start", "▶")}${ac("vacuum.return_to_base", "⌂")}</div>`;
    if (d === "lawn_mower") return `<div class="seg sm">${ac("lawn_mower.start_mowing", "▶")}${ac("lawn_mower.dock", "⌂")}</div>`;
    return "";
  }
  _secRow(i, nm) {
    const E = (x) => this._esc(x), ctl = this._secDevCtl(i);
    return `<div class="sr"><span class="sn" data-more="${E(i)}" style="cursor:pointer">${E(nm)}</span><span class="ss">${E(this._secDevState(i))}</span>${ctl}</div>`;
  }
  _secWhen(i) { const lc = this._h.states[i] && this._h.states[i].last_changed, d = lc ? new Date(lc) : null; if (!d || isNaN(d)) return ""; const t = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); return d.toDateString() === new Date().toDateString() ? t : d.toLocaleDateString([], { day: "numeric", month: "short" }) + " " + t; }
  _secCard(it) {
    if (it && it.link) { it = it.link === "main" ? null : this._secCardOf(it.link); }
    if (it && it.kind === "alarm") return this._secAlarm(it);
    const E = (x) => this._esc(x), S = this._h.states, o = this._secOpts(), adm = this._admin(), can = !o.adminOnly || adm;
    const show = { ...o.show, ...((it && it.parts) || {}) }, ids = this._secIds(it), nm = (i) => o.names[i] || S[i].attributes.friendly_name || i, grp = {};
    ids.forEach((i) => { (grp[this._secGroup(i)] = grp[this._secGroup(i)] || []).push(i); });
    const vis = (g) => (show[g] ? grp[g] || [] : []), SG = ["alarm", "locks", "doors", "windows", "garage", "motion", "smoke", "water", "tamper", "other"], all = [].concat(...SG.map((g) => vis(g))), rall = [...all, ...vis("devices")];
    const lv = (i) => this._sec(i)[1], bad = all.filter((i) => lv(i) === "b"), warn = all.filter((i) => lv(i) === "w" && this._secGroup(i) !== "locks");
    const trig = vis("alarm").some((i) => S[i].state === "triggered") || bad.length > 0, unl = vis("locks").filter((i) => lv(i) === "w");
    const panel = vis("alarm").find((i) => S[i].state !== "disarmed" && !["unavailable", "unknown"].includes(S[i].state));
    const cls = trig ? "bad" : warn.length || unl.length ? "warn" : "ok";
    const txt = trig ? (vis("alarm").some((i) => S[i].state === "triggered") ? "Alarm triggered" : nm(bad[0]) + " detected") : warn.length ? (warn.length === 1 ? nm(warn[0]) + " " + this._sec(warn[0])[0].toLowerCase() : warn.length + " open") : unl.length ? (unl.length === 1 ? nm(unl[0]) + " unlocked" : unl.length + " unlocked") : panel ? this._sec(panel)[0] : "All secure";
    const dis = can ? "" : "disabled", b = (a, l, on, ex) => `<button class="${on ? "on" : ""} ${ex || ""}" data-sa="${E(a)}" ${dis}>${E(l)}</button>`;
    let alarm = "";
    vis("alarm").forEach((i) => {
      const a = S[i].attributes, f = a.supported_features, st = S[i].state;
      const ms = this._secModes().filter((m) => o.modes.includes(m[0]) && (f == null || (f & m[3])));
      alarm += `<div class="sal"><div class="sar"><span class="sn">${E(nm(i))}</span><span class="ss ${lv(i)}">${E(this._sec(i)[0])}</span></div><div class="seg sm">${b("disarm|" + i, "Off", st === "disarmed")}${ms.map((m) => b("arm|" + i + "|" + m[0], m[1], st === m[0])).join("")}</div></div>`;
    });
    const locks = vis("locks").map((i) => { const st = S[i].state, l = st === "locked"; return `<div class="sr"><span class="sn">${E(nm(i))}</span><span class="ss ${lv(i)}">${E(this._sec(i)[0])}</span>${["unavailable", "unknown"].includes(st) ? "" : b((l ? "unlock|" : "lock|") + i, l ? "Unlock" : "Lock", false, "sk")}</div>`; }).join("");
    const GL = { doors: "Doors", windows: "Windows", garage: "Garage and gates", motion: "Motion", smoke: "Smoke and gas", water: "Water leaks", tamper: "Tamper", other: "Other" };
    const sens = Object.keys(GL).filter((g) => vis(g).length).map((g) => { const L = vis(g), n = L.filter((i) => lv(i) === "w" || lv(i) === "b").length, ch = L.filter((i) => i.startsWith("binary_sensor.")), rw = L.filter((i) => !i.startsWith("binary_sensor.")); return `<div class="sgh"><span>${GL[g]}</span><span class="${n ? "w" : ""}">${g === "motion" ? n + " active" : n ? n + " of " + L.length + " open" : "all closed"}</span></div>${rw.map((i) => this._secRow(i, nm(i)).replace('class="ss"', 'class="ss ' + lv(i) + '"')).join("")}${ch.length ? `<div class="scc">${ch.map((i) => `<button class="sch ${lv(i)}" data-more="${E(i)}">${E(nm(i))}<small>${E(this._sec(i)[0])}</small></button>`).join("")}</div>` : ""}`.replace("all closed", g === "water" || g === "smoke" ? "all clear" : g === "tamper" ? "all OK" : "all closed"); }).join("");
    const dev = vis("devices").length ? `<div class="sgh"><span>Devices</span></div>${vis("devices").map((i) => this._secRow(i, nm(i))).join("")}` : "";
    const cams = vis("cameras").length ? `<div class="sgh"><span>Cameras</span></div><div class="scg">${vis("cameras").map((i) => { const a = S[i].attributes, off = ["unavailable", "unknown"].includes(S[i].state) || !a.entity_picture, src = off ? "" : this._h.hassUrl(a.entity_picture); return off ? `<div class="cvw" style="cursor:default"><span class="cn">${E(nm(i))}</span><span>Offline</span></div>` : `<div class="cvw" data-cam="${E(i)}"><img class="cam" data-src="${E(src)}" src="${E(src)}" alt=""><span class="cn">${E(nm(i))}</span></div>`; }).join("")}</div>` : "";
    const uid = (it && it.uid) || "page", exs = ((it && it.uid ? it.extra : o.extra) || []).filter((i) => S[i] && !this._ents("security").includes(i)), addb = adm ? `<div class="sgh"><span>Added by you${exs.length ? "" : ""}</span><button class="sk sadd" data-sa="add|${E(uid)}">＋ Add entity</button></div>${exs.length ? `<div class="scc">${exs.map((i) => `<span class="sch sx">${E(nm(i))}<button data-sa="rm|${E(uid)}|${E(i)}" title="Remove from the card">✕</button></span>`).join("")}</div>` : ""}` : "";
    const rc = o.recent ? rall.filter((i) => S[i].last_changed).sort((x, y) => new Date(S[y].last_changed) - new Date(S[x].last_changed)).slice(0, o.recent) : [], recent = rc.length ? `<div class="sgh"><span>Recent</span></div>${rc.map((i) => `<div class="sev"><span>${E(nm(i))} · ${E(this._sec(i)[0].toLowerCase())}</span><small>${E(this._secWhen(i))}</small></div>`).join("")}` : "";
    const empty = !alarm && !locks && !sens && !dev && !cams ? `<div class="lbl" style="padding:8px 2px">${adm ? "Nothing here yet. Use Add entity to put devices on this card." : "Nothing to show yet."}</div>` : "";
    return `<div class="card sc ${cls}" data-id="sec:${E((it && it.uid) || "page")}"><div class="sch0"><div class="bdg" style="--c:${cls === "bad" ? "#ff6b6b" : cls === "warn" ? "#ffb04a" : "#34c98b"}">${SHIELD_I}</div><div class="grow"><div class="nm">${E((it && it.name) || o.title)}</div><div class="st ${cls}">${E(txt)}</div></div></div>${alarm}${locks ? `<div class="sgh"><span>Locks</span></div>${locks}` : ""}${sens}${dev}${cams}${recent}${empty}${addb}</div>`;
  }
  /* security cards: the Home page shows a link to a card (the card itself stays one, so a change shows in both places) */
  _spHome(link) { return (this._c.custom.home || []).findIndex((x) => x.type === "security" && x.link === link); }
  _spDead(x) { return x.type === "security" && x.link && x.link !== "main" && !this._secCardOf(x.link); }
  _spSheet() {
    const w = this._spD; if (!this._spOpen || !w) return "";
    const E = (t) => this._esc(t), S = this._h.states, o = this._secOpts();
    const tg = (on, a) => `<button class="sw ${on ? "on" : ""}" ${a}></button>`, row = (l, sub, ctl) => `<div class="srow"><div class="sl"><div class="sn">${l}</div>${sub ? `<div class="ss">${sub}</div>` : ""}</div><div class="sc">${ctl}</div></div>`;
    if (w.k === "alarm") {
      const pl = this._secPanels(), one = (k, n) => row(n, "", tg(w.modes.includes(k), `data-s="spm|${k}"`));
      const h2 = row("Name", "shown at the top of the card", `<input type="text" data-spn="name" value="${E(w.name || "")}" placeholder="Alarm manager" style="width:200px" maxlength="30">`) +
        row("Alarm panel", "the alarm_control_panel to control, for example the Alarm Manager of UniFi Protect", `<select data-spn="panel" style="width:230px"><option value="">(choose)</option>${pl.map((i) => `<option value="${E(i)}" ${w.panel === i ? "selected" : ""}>${E((S[i].attributes.friendly_name || i) + " · " + i)}</option>`).join("")}</select>`) +
        `<div class="srow" style="grid-template-columns:minmax(0,1fr)"><div class="sn" style="margin-bottom:2px">Modes to choose from</div><div class="ss">Disarmed is always there. Only the modes the panel supports are shown on the card (the UniFi Alarm Manager has Away)</div></div>` + this._secModes().map(([k, n]) => one(k, n)).join("") +
        row("Show on the Security page", "", tg(w.page, 'data-s="spg|1"')) + row("Show on the Home page", "a tile on the Home page with the same buttons", tg(w.home, 'data-s="sph|1"'));
      return `<div class="ov" data-spov="bg"><div class="dlg kdlg icdlg"><div class="shd"><span>${w.i >= 0 ? "Edit alarm manager" : "Add an alarm manager"}</span><small>press Save when you are done</small></div>${h2}<div class="btns" style="justify-content:flex-end;margin-top:12px">${w.i >= 0 ? `<button data-s="spdel|${w.i}">Delete</button>` : ""}<button data-s="spclose|1">Cancel</button><button class="pri" data-s="spsave|1">Save</button></div></div></div>`;
    }
    let h = row("Name", "shown at the top of the card", `<input type="text" data-spn="name" value="${E(w.name || "")}" placeholder="${w.k === "main" ? "Security" : "Doors and windows"}" style="width:200px" maxlength="30">`) +
      row("Show on the Security page", "off: the card is hidden from the Security page", tg(w.page, 'data-s="spg|1"')) +
      row("Show on the Home page", "a tile on the Home page that shows this card", tg(w.home, 'data-s="sph|1"')) +
      `<div class="srow" style="grid-template-columns:minmax(0,1fr)"><div class="sn" style="margin-bottom:6px">What the card shows</div></div>` +
      this._secParts().map(([k, n]) => row(n, "", tg(!!w.parts[k], `data-s="spp|${k}"`))).join("");
    if (w.k === "main") h += row("Recent activity", "the latest changes at the bottom of the card", `<div class="seg sm">${[[0, "Off"], [3, "3"], [5, "5"], [10, "10"]].map(([v, n]) => `<button class="${w.recent === v ? "on" : ""}" data-s="spr|${v}">${n}</button>`).join("")}</div>`) + `<div class="lbl" style="padding:2px 4px 8px">The alarm, locks and sensors of the main card are chosen on this page under Entities.</div>`;
    else {
      const dm = {}; Object.keys(S).forEach((i) => { const k = i.split(".")[0]; dm[k] = (dm[k] || 0) + 1; });
      h += `<div class="srow" style="grid-template-columns:minmax(0,1fr)"><div class="sn" style="margin-bottom:6px">Own devices <small style="opacity:.7">· ${w.extra.length} added</small></div><div class="ss" style="margin-bottom:6px">any entity: a light, switch, shade, camera, sensor… It gets the buttons that fit its type</div><div class="the" style="flex-wrap:wrap"><select data-spd="1" style="width:auto;max-width:170px">${[["", "All types"], ...Object.keys(dm).sort().map((k) => [k, k.replace(/_/g, " ") + " (" + dm[k] + ")"])].map(([v, l]) => `<option value="${v}" ${(this._spDom || "") === v ? "selected" : ""}>${E(l)}</option>`).join("")}</select><input type="text" data-spx="1" list="spx-l" placeholder="Type a name or entity id" autocomplete="off" style="width:230px"><datalist id="spx-l">${this._opts(this._spDom || "")}</datalist></div></div>` +
        w.extra.map((i) => row(E((S[i] && S[i].attributes.friendly_name) || i), E(i), `<button data-s="spxd|${E(i)}" title="Remove">✕</button>`)).join("");
    }
    return `<div class="ov" data-spov="bg"><div class="dlg kdlg icdlg"><div class="shd"><span>${w.k === "main" ? "Edit the main card" : w.i >= 0 ? "Edit security card" : "Add a security card"}</span><small>press Save when you are done</small></div>${h}<div class="btns" style="justify-content:flex-end;margin-top:12px">${w.k === "card" && w.i >= 0 ? `<button data-s="spdel|${w.i}">Delete</button>` : ""}<button data-s="spclose|1">Cancel</button><button class="pri" data-s="spsave|1">Save</button></div></div></div>`;
  }
  _spSetHome(link, on) {
    const l = (this._c.custom.home = this._c.custom.home || []), i = this._spHome(link);
    if (on && i < 0) l.push({ type: "security", uid: this._uid(), link }); else if (!on && i >= 0) l.splice(i, 1);
  }
  /* an alarm manager card: one alarm panel (for example the UniFi Protect Alarm Manager) with big buttons to pick the mode: Disarmed, Away, Home, Night… */
  _secPanels() { return Object.keys(this._h.states).filter((i) => i.startsWith("alarm_control_panel.")); }
  _secPanelAuto() { const l = this._secPanels(); return l.find((i) => /alarm.?manager/i.test(i + " " + (this._h.states[i].attributes.friendly_name || ""))) || l[0] || ""; }
  _secAlarm(it) {
    const E = (x) => this._esc(x), S = this._h.states, o = this._secOpts(), adm = this._admin(), can = !o.adminOnly || adm;
    const id = it.panel && S[it.panel] ? it.panel : this._secPanelAuto(), st = id ? S[id] : null;
    const nm = it.name || (st && st.attributes.friendly_name) || "Alarm";
    if (!st) return `<div class="card sc ok" data-id="sec:${E(it.uid || "alarm")}"><div class="sch0"><div class="bdg" style="--c:#8d9ab8">${SHIELD_I}</div><div class="grow"><div class="nm">${E(nm)}</div><div class="st">No alarm panel found in Home Assistant</div></div></div></div>`;
    const f = st.attributes.supported_features, v = st.state, off = ["unavailable", "unknown"].includes(v);
    const want = Array.isArray(it.modes) ? it.modes : this._secModes().map((m) => m[0]), ms = this._secModes().filter((m) => want.includes(m[0]) && (f == null || (f & m[3])));
    const cls = v === "triggered" ? "bad" : ["arming", "pending", "disarming"].includes(v) ? "warn" : "ok", dis = can && !off ? "" : "disabled";
    const b = (a, l, on, ic) => `<button class="${on ? "on" : ""}" data-sa="${E(a)}" ${dis}><i>${SHIELD_I}</i><span>${E(l)}</span></button>`;
    const when = this._secWhen(id);
    return `<div class="card sc alm ${cls}" data-id="sec:${E(it.uid || "alarm")}"><div class="sch0"><div class="bdg" style="--c:${cls === "bad" ? "#ff6b6b" : cls === "warn" ? "#ffb04a" : "#34c98b"}">${SHIELD_I}</div><div class="grow"><div class="nm">${E(nm)}</div><div class="st ${cls}">${E(this._sec(id)[0])}${when ? " · " + E(when) : ""}</div></div></div><div class="almr">${b("disarm|" + id, "Disarmed", v === "disarmed", "🛡")}${ms.map((m) => b("arm|" + id + "|" + m[0], m[1], v === m[0], "🔒")).join("")}</div>${can ? "" : '<div class="lbl" style="padding:8px 2px 0">Only admins can change the alarm.</div>'}</div>`;
  }
  _secCards(o) {
    const cc = (this._c.custom.security || []).map((it, i) => ({ it, i })).filter((x) => this._admin() || !x.it.off), adm = this._admin();
    if (!o.page && !cc.length && !adm) return "";
    return `<div class="secw">${o.page ? this._secCard() : ""}${cc.map(({ it, i }) => this._ccHtml("security", it, i, false)).join("")}</div>`;
  }
  _secPage() {
    const o = this._secOpts(), list = this._ents("security");
    return `${this._top()}<h1>${SV.security.i} ${SV.security.n}</h1>${this._secCards(o)}${o.list && list.length ? `<div class="dvh"><span>All security devices</span></div>${this._frList("list:security", list, 200, true, "grid-template-columns:repeat(auto-fill,minmax(calc(200px * var(--tm,1)),1fr))")}` : ""}${o.all ? this._secAllHtml(o, list) : ""}`;
  }
  /* arm, disarm, lock, unlock: asks for the code and a confirmation when needed. The code is typed for this one call and never kept */
  _secAct(str) {
    const [act, id, mode] = str.split("|");
    if (act === "add") { if (!this._admin()) return; this._sx = { uid: id, dom: "" }; this._last = null; return this._draw(true); }
    if (act === "rm") { if (this._admin()) this._secRemove(id, mode); return; }
    if (act === "ft") { this._saf = id || ""; this._last = null; return this._draw(true); }
    if (act === "bulk") {
      const o0 = this._secOpts(); if (!o0.all || !this._secAllTypes().some((t) => t[0] === id) || !this._secBulk(id).some((b) => b[0] === mode)) return;
      if (id === "lock" && o0.adminOnly && !this._admin()) return this._toast("Only an admin can do this");
      const ids = this._secAllIds(id); if (!ids.length) return;
      this._cs(id, mode, { entity_id: ids }); this._toast(this._secBulk(id).find((b) => b[0] === mode)[1] + ": " + ids.length + " " + (this._secAllTypes().find((t) => t[0] === id) || [0, id])[1].toLowerCase()); return;
    }
    const S = this._h.states[id], o = this._secOpts();
    if (!S) return;
    if (o.adminOnly && !this._admin()) return this._toast("Only an admin can do this");
    const a = S.attributes, dom = id.split(".")[0], nmx = o.names[id] || a.friendly_name || id;
    let svc, title, needCode = false;
    if (act === "arm") { const m = this._secModes().find((x) => x[0] === mode); if (!m) return; svc = m[2]; title = "Arm " + m[1].toLowerCase() + ": " + nmx; needCode = !!a.code_format && a.code_arm_required !== false; }
    else if (act === "disarm") { svc = "alarm_disarm"; title = "Disarm " + nmx; needCode = !!a.code_format; }
    else if (act === "unlock") { svc = "unlock"; title = "Unlock " + nmx; needCode = !!a.code_format; }
    else if (act === "lock") { svc = "lock"; title = "Lock " + nmx; }
    else return;
    const ask = (act === "unlock" || act === "disarm") && o.confirm;
    if (!needCode && !ask) return this._secCall(dom, svc, id, "");
    this._sp = { dom, svc, id, title, code: needCode, fmt: /^\^?\[?(0-9|\\d)|number/i.test(String(a.code_format || "")) ? "number" : "text", v: "" };
    this._last = null; this._draw(true);
    if (needCode && this._sp.fmt === "text") setTimeout(() => { const i = this.shadowRoot.getElementById("sp-in"); if (i) i.focus(); }, 50);
  }
  _secCardOf(uid) { return uid && uid !== "page" ? Object.values(this._c.custom || {}).flat().find((x) => x.type === "security" && x.uid === uid) : null; }
  _secAdd(uid, id) {
    if (!this._h.states[id]) return false;
    const it = this._secCardOf(uid);
    if (it) { it.extra = [...new Set([...(it.extra || []), id])].slice(0, 60); this._syncTpl(); } else this._c.sec = { ...(this._c.sec || {}), extra: [...new Set([...this._secOpts().extra, id])].slice(0, 60) };
    this._save(true); return true;
  }
  _secRemove(uid, id) {
    const it = this._secCardOf(uid);
    if (it) { it.extra = (it.extra || []).filter((x) => x !== id); this._syncTpl(); } else this._c.sec = { ...(this._c.sec || {}), extra: this._secOpts().extra.filter((x) => x !== id) };
    this._save(true); this._last = null; this._draw(true);
  }
  _sxKey(k) {
    const X = this._sx; if (!X) return;
    if (k === "ok") {
      const i = this.shadowRoot.getElementById("sx-in"), v = i ? i.value.trim().toLowerCase() : "";
      if (!this._h.states[v]) { const er = this.shadowRoot.getElementById("sx-err"); if (er) er.textContent = v ? "No entity " + v + " in Home Assistant" : "Pick an entity"; return; }
      this._secAdd(X.uid, v); this._toast("Added to the card");
    }
    this._sx = null; this._last = null; this._draw(true);
  }
  _secAddDlg() {
    const X = this._sx; if (!X || !this._admin()) return "";
    const doms = {}; Object.keys(this._h.states).forEach((i) => { const k = i.split(".")[0]; doms[k] = (doms[k] || 0) + 1; });
    return `<div class="ov"><div class="dlg" style="max-width:420px"><h1 style="font-size:22px">Add to the security card</h1><div class="lbl" style="margin:2px 0 4px">Any device or sensor. It gets the buttons that fit its type</div><select data-sxd="1" style="width:100%;margin:6px 0">${[["", "All types (" + Object.keys(this._h.states).length + ")"], ...Object.keys(doms).sort().map((k) => [k, k.replace(/_/g, " ") + " (" + doms[k] + ")"])].map(([v, l]) => `<option value="${v}" ${X.dom === v ? "selected" : ""}>${l}</option>`).join("")}</select><input type="text" id="sx-in" list="sx-l" placeholder="Start typing a name or entity id" autocomplete="off" style="width:100%"><datalist id="sx-l">${this._opts(X.dom)}</datalist><div class="err" id="sx-err"></div><div class="btns"><button data-sx="x">Cancel</button><button class="pri" data-sx="ok">Add</button></div></div></div>`;
  }
  async _secCall(dom, svc, id, code) {
    try { await this._cs(dom, svc, code ? { entity_id: id, code } : { entity_id: id }); } catch (e) { this._toast("Security: " + this._err(e, "could not do that")); }
  }
  _spKey(k) {
    const P = this._sp; if (!P) return;
    if (k === "x") { this._sp = null; }
    else if (k === "del") P.v = P.v.slice(0, -1);
    else if (k === "ok") { const i = this.shadowRoot.getElementById("sp-in"), code = P.code ? (P.fmt === "text" && i ? i.value : P.v) : ""; if (P.code && !code) return; this._sp = null; this._secCall(P.dom, P.svc, P.id, code); }
    else if (P.v.length < 12) P.v += k;
    this._last = null; this._draw(true);
  }
  _secPad() {
    const P = this._sp; if (!P) return "";
    const E = (x) => this._esc(x), keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "del", "0", "ok"];
    const pad = P.code ? (P.fmt === "number" ? `<div class="spv">${P.v ? "●".repeat(P.v.length) : "Enter the code"}</div><div class="spk">${keys.map((k) => `<button data-sp="${k}">${k === "del" ? "⌫" : k === "ok" ? "✓" : k}</button>`).join("")}</div>` : `<input id="sp-in" type="password" autocomplete="off" placeholder="Code" style="width:100%;margin:6px 0 4px">`) : "";
    return `<div class="ov"><div class="dlg" style="max-width:340px"><h1 style="font-size:22px">${E(P.title)}</h1><div class="lbl" style="margin:2px 0 8px">${P.code ? "Enter the code to continue" : "Are you sure?"}</div>${pad}<div class="btns"><button data-sp="x">Cancel</button>${P.code && P.fmt === "number" ? "" : '<button class="pri" data-sp="ok">Confirm</button>'}</div></div></div>`;
  }
  _thOn() { return this._thOpts().on; }
  _thStep(a) { return this._thOpts().step || +a.target_temp_step || 0.5; }
  _thF(v) { return this._thOpts().dec === 0 ? String(Math.round(+v)) : this._fmt(v); }
  _thName(k) {
    const n = this._thOpts().names[k]; if (n) return n;
    const M = { comfort: "Comfort", eco: "Economy", away: "Standby", sleep: "Night", home: "Home", boost: "Boost", activity: "Activity", none: "Normal", off: "Off", heat: "Heat", cool: "Cool", auto: "Auto", heat_cool: "Heat / Cool", dry: "Dry", fan_only: "Fan", low: "Low", medium: "Medium", high: "High", middle: "Middle", top: "Top", focus: "Focus", diffuse: "Diffuse", on: "On", vertical: "Vertical", horizontal: "Horizontal", both: "Both" };
    return M[k] || String(k).charAt(0).toUpperCase() + String(k).slice(1).replace(/_/g, " ");
  }
  _thermo(id) {
    const s = this._h.states[id], a = s.attributes, st = s.state, o = this._thOpts(), E = (t) => this._esc(t), gone = ["unavailable", "unknown"].includes(st);
    const M = (fn) => this._thEnt(id, fn), H = this._h.states, num = (e) => { const v = e ? parseFloat(H[e].state) : NaN; return Number.isFinite(v) ? v : null; };
    const sn2 = (e, x) => `data-act="${e.split(".")[0]}.set_value" data-e="${E(e)}" data-x='${JSON.stringify({ value: x })}'`;
    const eT = M("temp"), eG = M("target"), eH = M("hum"), eP = M("power"), eS = M("shift"), eA = M("action"), eW = M("window"), eV = M("valve"), eL = M("low"), eU = M("high");
    const off = eP ? H[eP].state === "off" : st === "off", ga = eG ? H[eG].attributes : {};
    const step = eG ? +ga.step || 0.5 : this._thStep(a), mn = eG && ga.min != null ? +ga.min : a.min_temp != null ? +a.min_temp : 7, mx = eG && ga.max != null ? +ga.max : a.max_temp != null ? +a.max_temp : 35;
    const cur = num(eT) != null ? num(eT) : a.current_temperature, tg = num(eG) != null ? num(eG) : a.temperature, lo = num(eL) != null ? num(eL) : a.target_temp_low, hi = num(eU) != null ? num(eU) : a.target_temp_high, hum = num(eH) != null ? num(eH) : a.current_humidity;
    const act = eA ? H[eA].state : a.hvac_action, col = gone || off ? "#8d9ab8" : act === "heating" ? "#ff8a3d" : act === "cooling" ? "#4da3ff" : "#e8c98f";
    const lab = gone ? "Offline" : off ? "Off" : act === "heating" ? "Heating" : act === "cooling" ? "Cooling" : act === "drying" ? "Drying" : act === "fan" ? "Fan" : act === "idle" ? "Idle" : eA ? this._thName(act) : this._thName(st);
    const R = 46, C = 2 * Math.PI * R, arc = C * 0.75, fr = (v) => (v != null && mx > mn ? Math.max(0, Math.min(1, (v - mn) / (mx - mn))) : 0), shownT = tg != null ? tg : hi != null ? hi : null;
    const dial = `<div class="thd"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="${R}" class="dtr" stroke-dasharray="${arc} ${C}" transform="rotate(135 60 60)"/><circle cx="60" cy="60" r="${R}" class="dvl" stroke-dasharray="${arc * fr(cur)} ${C}" transform="rotate(135 60 60)"/>${shownT != null && !off ? `<circle cx="60" cy="60" r="${R}" class="dtg" stroke-dasharray="3 ${C}" stroke-dashoffset="${-(arc * fr(shownT) - 1.5)}" transform="rotate(135 60 60)"/>` : ""}</svg><div class="thc"><small>${E(lab)}</small><b>${cur != null ? this._thF(cur) : "–"}<sup>°</sup></b><span>${o.hum && hum != null ? E(Math.round(hum) + "% humidity") : "now"}</span></div></div>`;
    const clamp = (v) => Math.round(Math.max(mn, Math.min(mx, v)) * 100) / 100, sv = (x) => eG && x.temperature != null ? `data-act="${eG.split(".")[0]}.set_value" data-e="${E(eG)}" data-x='${JSON.stringify({ value: x.temperature })}'` : `data-act="climate.set_temperature" data-e="${E(id)}" data-x='${JSON.stringify(x)}'`;
    const stp = (label, v, mk) => `<div class="ths"><small>${E(label)}</small><div><button ${mk(clamp(v - step))}>−</button><b>${this._thF(v)}°</b><button ${mk(clamp(+v + step))}>+</button></div></div>`;
    let ctl = "";
    if (!off && !gone) {
      const sn = (e, x) => `data-act="${e.split(".")[0]}.set_value" data-e="${E(e)}" data-x='${JSON.stringify({ value: x })}'`;
      if (o.range && lo != null && hi != null) ctl = stp("Heat to", lo, (x) => (eL ? sn(eL, x) : sv({ target_temp_low: x, target_temp_high: hi }))) + stp("Cool to", hi, (x) => (eU ? sn(eU, x) : sv({ target_temp_low: lo, target_temp_high: x })));
      else if (tg != null) ctl = stp("Target", tg, (x) => sv({ temperature: x }));
      if (eS && num(eS) != null) { const sa = H[eS].attributes, ss = +sa.step || 0.5, smn = sa.min != null ? +sa.min : -10, smx = sa.max != null ? +sa.max : 10, sc = (v) => Math.round(Math.max(smn, Math.min(smx, v)) * 100) / 100, sd = (x) => `data-act="${eS.split(".")[0]}.set_value" data-e="${E(eS)}" data-x='${JSON.stringify({ value: x })}'`, v = num(eS);
        ctl += `<div class="ths"><small>Shift</small><div><button ${sd(sc(v - ss))}>−</button><b>${(v > 0 ? "+" : "") + this._thF(v)}°</b><button ${sd(sc(v + ss))}>+</button></div></div>`; }
    }
    const pw = o.power && eP ? `<button class="thp ${off ? "" : "on"}" data-act="${eP.split(".")[0]}.${off ? "turn_on" : "turn_off"}" data-e="${E(eP)}" title="${off ? "Turn on" : "Turn off"}">${PWR_I}</button>` : o.power && Array.isArray(a.hvac_modes) && a.hvac_modes.includes("off") ? `<button class="thp ${off ? "" : "on"}" data-act="climate.${off ? "turn_on" : "turn_off"}" data-e="${E(id)}" title="${off ? "Turn on" : "Turn off"}">${PWR_I}</button>` : "";
    const row = (title, list, cur2, svc, key) => Array.isArray(list) && list.length > 1 ? `<div class="thg"><small>${E(title)}</small><div class="thr">${list.map((m) => `<button class="${cur2 === m ? "on" : ""}" data-act="climate.${svc}" data-e="${E(id)}" data-x='${JSON.stringify({ [key]: m }).replace(/'/g, "&#39;")}'>${E(this._thName(m))}</button>`).join("")}</div></div>` : "";
    /* a chosen select / input_select replaces the climate's own list for that function */
    const rowE = (title, e) => { const l = H[e].attributes.options; return Array.isArray(l) && l.length > 1 ? `<div class="thg"><small>${E(title)}</small><div class="thr">${l.map((m) => `<button class="${H[e].state === m ? "on" : ""}" data-act="${e.split(".")[0]}.select_option" data-e="${E(e)}" data-x='${JSON.stringify({ option: m }).replace(/'/g, "&#39;")}'>${E(this._thName(m))}</button>`).join("")}</div></div>` : ""; };
    const pick = (fn, title, list, cur2, svc, key) => (M(fn) ? rowE(title, M(fn)) : row(title, list, cur2, svc, key));
    const modes = o.modes ? pick("mode", "Mode", a.hvac_modes, st, "set_hvac_mode", "hvac_mode") : "";
    const pre = o.presets ? pick("preset", "Preset", a.preset_modes, a.preset_mode, "set_preset_mode", "preset_mode") : "";
    const fan = o.fan ? pick("fan", "Fan", a.fan_modes, a.fan_mode, "set_fan_mode", "fan_mode") : "";
    const swg = o.swing ? pick("swing", "Swing", a.swing_modes, a.swing_mode, "set_swing_mode", "swing_mode") : "";
    const un = (e) => E(H[e].attributes.unit_of_measurement || ""), eO = M("outdoor"), eF = M("floor"), eR = M("presence"), eE = M("energy");
    const tg1 = (fn, label) => { const e = M(fn); if (!e) return ""; const dm = e.split(".")[0], on = ["on", "locked"].includes(H[e].state), svc = dm === "button" || dm === "input_button" ? "press" : dm === "lock" ? (on ? "unlock" : "lock") : "toggle"; return `<button class="thx tb ${on && svc !== "press" ? "on" : ""}" data-act="${dm}.${svc}" data-e="${E(e)}">${E(label)}</button>`; };
    const xs = [eW && H[eW].state === "on" ? '<span class="thx w">Window open</span>' : "", eV && num(eV) != null ? `<span class="thx">Valve ${E(this._fmt(num(eV)))}${un(eV) || "%"}</span>` : "", eO && num(eO) != null ? `<span class="thx">Outside ${this._thF(num(eO))}${un(eO) || "°"}</span>` : "", eF && num(eF) != null ? `<span class="thx">Floor ${this._thF(num(eF))}${un(eF) || "°"}</span>` : "", eR ? `<span class="thx">${H[eR].state === "on" ? "Occupied" : "Empty"}</span>` : "", eE && num(eE) != null ? `<span class="thx">${E(this._fmt(num(eE)))} ${un(eE)}</span>` : "", tg1("lock", "Child lock"), tg1("ecosw", "Eco"), tg1("boost", "Boost")].filter(Boolean).join(""), thf = xs ? `<div class="thf">${xs}</div>` : "";
    /* preset temperatures and the wanted humidity: one small stepper each, only for the entities chosen in Settings */
    const spn = [["comfort", "Comfort", "comfort"], ["standby", "Standby", "away"], ["eco", "Economy", "eco"], ["frost", "Frost protection", ""], ["hum_target", "Humidity", ""]].map(([fn, lb, nk]) => { const e = M(fn), v = num(e); if (!e || v == null) return ""; const at = H[e].attributes, ss = +at.step || (fn === "hum_target" ? 5 : 0.5), lo2 = at.min != null ? +at.min : fn === "hum_target" ? 0 : 5, hi2 = at.max != null ? +at.max : fn === "hum_target" ? 100 : 35, cl = (x) => Math.round(Math.max(lo2, Math.min(hi2, x)) * 100) / 100, sd = (x) => sn2(e, cl(x)), u = fn === "hum_target" ? "%" : "°", nm2 = (nk && o.names[nk]) || lb;
      return `<div class="ths"><small>${E(nm2)}</small><div><button ${sd(v - ss)}>−</button><b>${fn === "hum_target" ? Math.round(v) : this._thF(v)}${u}</b><button ${sd(v + ss)}>+</button></div></div>`; }).join(""), thsp = spn ? `<div class="thsp">${spn}</div>` : "";
    return `<div class="card thm ${off || gone ? "" : "on"}" data-id="th:${E(id)}" style="--dc:${col}"><div class="thh"><div class="thn"><b>${E(this._nm(id))}</b><small>${E(lab)}${a.preset_mode && a.preset_mode !== "none" ? " · " + E(this._thName(a.preset_mode)) : ""}</small></div>${this._admin() ? `<button class="thp the2" data-go='${JSON.stringify({ p: "settings", tab: "thermo", th: id }).replace(/'/g, "&#39;")}' title="Edit entities and conditions">${GEAR_I}</button>` : ""}${pw}</div><div class="thb">${dial}<div class="thy">${ctl}</div></div>${thf}${thsp}${modes}${pre}${fan}${swg}</div>`;
  }
  _devCard(id) {
    if (this._svcOf(id)) return this._card(id);
    const E = (t) => this._esc(t), s = this._h.states[id], d = id.split(".")[0], un = s.attributes.unit_of_measurement, S = DEVS;
    const hd = (st) => `<div class="row"><div class="bdg" style="--c:${S.c}">${S.i}</div><div class="grow"><div class="nm">${E(this._nm(id))}</div><div class="st">${E(st)}</div></div>`;
    const bt = (act, label) => `<button data-act="${act}" data-e="${E(id)}">${label}</button>`;
    if (["unavailable", "unknown"].includes(s.state)) return `<div class="card">${hd("Offline")}</div></div>`;
    if (["switch", "fan", "input_boolean", "humidifier", "siren"].includes(d)) { const o = s.state === "on"; return `<div class="card ${o ? "on" : ""}">${hd(o ? "On" : "Off")}<button class="sw ${o ? "on" : ""}" data-act="${d}.toggle" data-e="${E(id)}"></button></div></div>`; }
    if (d === "vacuum") return `<div class="card ${s.state === "cleaning" ? "on" : ""}">${hd(s.state)}</div><div class="btns">${bt("vacuum.start", "Start")}${bt("vacuum.pause", "Pause")}${bt("vacuum.return_to_base", "Dock")}</div></div>`;
    if (d === "sensor") return `<div class="card">${hd((this._fmt(s.state) || s.state) + (un ? " " + un : ""))}</div></div>`;
    if (d === "binary_sensor") { const o = s.state === "on"; return `<div class="card ${o ? "on" : ""}">${hd(o ? "On / Active" : "Off / Clear")}</div></div>`; }
    return `<div class="card">${hd(s.state + (un ? " " + un : ""))}</div></div>`;
  }
  _devSheet() {
    if (!this._dsh) return "";
    const d = this._devList().find((x) => x.key === this._dsh); if (!d) return "";
    const E = (t) => this._esc(t), dv = d.did ? (this._h.devices || {})[d.did] : null, dash = true;
    let ids = d.ids.filter((id) => this._h.states[id]);
    if (dash) { const CT = ["light", "switch", "fan", "cover", "climate", "media_player", "lock", "alarm_control_panel", "vacuum", "humidifier", "input_boolean", "siren", "camera"], w = ids.filter((id) => CT.includes(id.split(".")[0])); ids = w.length ? w : ids.slice(0, 1); }
    const cards = ids.map((id) => `<div class="dsc">${id.startsWith("climate.") && this._thOn() ? this._thermo(id) : dash ? this._dbTile(id, true) : this._devCard(id)}</div>`).join("");
    return `<div class="ov" data-dsh="bg"><div class="dlg"><div class="shd"><span>${E(this._devName(d))}</span><small>${E([dv && dv.manufacturer, dv && dv.model].filter(Boolean).join(" ") || d.ids.length + " entit" + (d.ids.length === 1 ? "y" : "ies"))}</small></div><div class="dsl ${dash ? "dbsh" : ""}">${cards}</div><div class="btns" style="margin-top:16px"><button class="pri" data-dsh="close">Done</button></div></div></div>`;
  }
  _svcsAll() {
    const o = this._svcOrder(), keys = Object.keys(SV).filter((x) => (x === "intercom" ? this._icOn() : x === "clock" ? this._clockTile() : x === "camwall" ? this._wallCams().length > 0 : x === "house" ? this._h3dPage() : x === "automations" ? this._autoIds().length > 0 : isCs(x) ? this._csHas(x) || (x === "more" && this._admin()) : this._ents(x).length || (x === "climate" && this._ktList().length > 0)));
    const r = (k) => { const i = o.indexOf(k); return i < 0 ? (k === "house" ? -1 : 1000 + keys.indexOf(k)) : i; };
    return keys.filter((k) => this._svOk(k)).sort((p, q) => r(p) - r(q));
  }
  _svcsList() { return this._svcsAll().filter((x) => x !== "clock"); }
  _svcs() { const h = this._c.svcHide || []; return this._svcsAll().filter((x) => x !== "clock" && !h.includes(x)); }
  _svcsHome() { const h = this._c.svcHide || []; return this._svcsAll().filter((x) => !h.includes(x)); }
  _clockTile() { return false; }   // the clock is a home block (drag it anywhere); there is no separate clock tile
  _clockStyle() { let v = ""; try { v = localStorage.getItem("quint_ck") || ""; } catch (e) {} return v === "analog" || v === "digital" ? v : this._c.cks === "analog" ? "analog" : "digital"; }
  _titles() { const T = this._c.svcTitle || {}; Object.keys(SV).forEach((k) => { SV[k].n = T[k] || (k.startsWith("cs:") ? k.slice(3) : SV_DEF[k]); }); }
  _svcRooms(s) { const h = (this._c.roomHide || {})[s] || []; return this._rooms().filter((r) => !h.includes(r.id)); }
  _rooms() { const l = this._svOk("rooms") ? this._c.rooms.filter((r) => r.on !== false && this._rmOk(r.id)) : []; return this._srt() ? l.sort((a, b) => this._cmp(a.name, b.name)) : l; }
  /* something else than a light is running in the room: media playing, heating or cooling, a switch or fan on */
  _roomBusy(rid) {
    const H = this._h.states;
    return ["media", "switches", "fans", "climate"].some((sv) => this._svOk(sv) && this._ents(sv, rid).some((i) => { const s = H[i]; if (!s) return false; if (sv === "climate") return ["heating", "cooling"].includes(s.attributes.hvac_action); if (sv === "media") return s.state === "playing"; return s.state === "on"; }));
  }
  _isOn(id) { return !OFF.includes(this._h.states[id].state); }
  _stats(svc) {
    const e = this._ents(svc), st = (i) => this._h.states[i].state;
    if (isCs(svc)) { const all = Object.entries(this._c.custom).filter(([k]) => this._csRoom(k)).flatMap(([, v]) => v.filter((x) => this._csKey(x) === svc)); const n = all.filter((x) => x.entity && this._h.states[x.entity] && this._isOn(x.entity)).length; return { big: all.length, lbl: `cards · ${n} on`, on: n > 0 }; }
    if (svc === "lights") { const n = e.filter((i) => st(i) === "on").length; return { big: n, lbl: `of ${e.length} on`, on: n > 0 }; }
    if (svc === "cameras") { const n = e.filter((i) => !["unavailable", "unknown"].includes(st(i))).length; return { big: n, lbl: `of ${e.length} online`, on: n > 0 }; }
    if (svc === "shades") { const o = e.filter((i) => ["open", "opening"].includes(st(i))).length; return { big: `${o} / ${e.length - o}`, lbl: "open / closed", on: o > 0 }; }
    if (svc === "climate") { const n = e.filter((i) => !["off", "unavailable"].includes(st(i))).length; return { big: n, lbl: `of ${e.length} on`, on: n > 0 }; }
    if (svc === "media") { const n = e.filter((i) => ["on", "playing", "paused", "idle"].includes(st(i))).length; return { big: n, lbl: `of ${e.length} on`, on: n > 0 }; }
    const o = e.filter((i) => ["on", "open", "unlocked"].includes(st(i))).length;
    return { big: o ? `${o} open` : "Secure", lbl: o ? "doors & locks" : "all closed & locked", on: o > 0 };
  }
  _roomCount(svc, r) {
    if (isCs(svc)) { const it = this._csItems(r, svc).map((x) => x.it); return { n: it.filter((x) => x.entity && this._h.states[x.entity] && this._isOn(x.entity)).length, t: it.length }; }
    const e = this._ents(svc, r); if (!e.length) return null;
    const n = e.filter((i) => { const s = this._h.states[i].state; return svc === "shades" ? ["open", "opening"].includes(s) : svc === "lights" ? s === "on" : this._isOn(i); }).length;
    return { n, t: e.length };
  }
  _admin() { return !!(this._h && this._h.user && this._h.user.is_admin); }
  _mgr() { const u = this._h && this._h.user; return !!(u && !u.is_admin && this._c && this._c.manager && this._c.manager === u.id); }
  _perm() { const u = this._h && this._h.user; if (!u || u.is_admin || !this._c) return null; return (this._c.perms || {})[u.id] || null; }
  _svOk(s) { const p = this._perm(); return !p || !s || !(p.svcOff || []).includes(s); }
  _rmOk(r) { const p = this._perm(); return !p || !r || !(p.roomOff || []).includes(r); }
  /* a single device a person may not use (the limits of a user can switch devices off one by one) */
  _devOk(id) { const p = this._perm(); return !p || !id || !(p.devOff || []).includes(id); }
  _entOk(id) { return this._svOk(this._svcOf(id)) && this._rmOk(this._roomOf(id)) && this._devOk(id); }
  _sceneOk(x) { return !this._perm() || (this._rmOk(x.room) && (x.items || []).every((i) => this._entOk(i.e))); }
  _nav(p, x = {}, pop) {
    if (x && x.kt) { const { kt, ...rest } = x; this._pick = { ...(this._pick || {}), ktsel: kt }; this._dsh = null; x = rest; }
    if (x && x.th) { const { th, ...rest } = x; this._pick = { ...(this._pick || {}), thsel: th }; this._dsh = null; x = rest; }
    if (this._v.p === "settings" && p !== "settings" && this._dirty) { if (!confirm("Discard unsaved settings changes?")) return false; this._revert(); }
    if (p === "settings" && this._v.p !== "settings") { this._snap = JSON.stringify(this._c); this._dirty = false; }
    const nv = { p, ...x };
    this._more = false; this._v = nv; this._draw(true);
    return true;
  }
  /* the level above a page: a room's service page goes to the room, a room goes to the room list, everything else goes Home; Home has none */
  _parentOf(V) {
    if (!V || !V.p || V.p === "home") return null;
    if (V.p === "room" && V.room && V.svc) return { p: "room", room: V.room };
    if (V.p === "room" && V.room) return { p: "room" };
    return { p: "home" };
  }
  /* the phone's back button always goes up one level (never sideways into pages seen before); press twice on Home to leave */
  _hInit() {
    if (this._hOn) return;
    this._hOn = true; this._hd = 0; this._hArm = false;
    /* Chrome and the WebView of the Home Assistant app skip a history step that a page made before the person touched it: the back key would then leave
       the app at once. So the base step is made at the first touch, key press or click. */
    this._hGest = () => this._hPush();
    for (const t of ["pointerup", "touchend", "mouseup", "click", "keydown"]) window.addEventListener(t, this._hGest, true);
    this._pop = (e) => this._onPop(e);
    window.addEventListener("popstate", this._pop);
    this._kbNote(); this._kbR = () => { if (this._kbFocus()) this._kbSaw = true; this._kbNote(); }; window.addEventListener("resize", this._kbR);
    if (this.shadowRoot && !this._kbFi) { this._kbFi = () => { this._kbSaw = false; this._kbNote(); }; this.shadowRoot.addEventListener("focusin", this._kbFi); }
  }
  _hPush() {
    if (this._hArm || !this._hOn) return;
    this._hArm = true; this._hGestOff();
    try { history.pushState({ qn: 0 }, ""); } catch (e) {}
  }
  _hGestOff() { if (this._hGest) for (const t of ["pointerup", "touchend", "mouseup", "click", "keydown"]) window.removeEventListener(t, this._hGest, true); }
  _hOff() { this._hGestOff(); this._hOn = false; clearTimeout(this._exT); if (this._pop) window.removeEventListener("popstate", this._pop); this._pop = null; if (this._kbR) window.removeEventListener("resize", this._kbR); this._kbR = null; }
  _ov() { return !!(this._cam || this._more || this._pers || this._nc || this._dlg || this._sd || this._dsh || this._kdOpen || this._kdImp || this._ktOpen || this._ad || this._voOpen || this._gpOpen || this._icOpen || this._spOpen || this._g2Open || this._icMsg || this._icSayOv); }
  /* every open popup or window owns one history step, made while the person taps: the phone's back key then closes one window at a time and never leaves the app */
  _bkSync() {
    if (!this._hOn) return;
    try {
      const ov = this._ov();
      if (ov && !this._ovPushed) { history.pushState({ qn: this._hd || 0, ov: 1 }, ""); this._ovPushed = true; }
      else if (!ov && this._ovPushed) { this._ovPushed = false; this._ovSkip = true; clearTimeout(this._ovT); this._ovT = setTimeout(() => { this._ovSkip = false; }, 1500); history.back(); }
    } catch (e) {}
  }
  _ovClose() {
    if (this._cam) { this._cam = null; this._camFb = false; } else if (this._more) this._more = false; else if (this._pers) this._pers = false; else if (this._nc) this._nc = false; else if (this._sd) this._sd = null; else if (this._ad) this._ad = null; else if (this._dlg) this._dlg = null; else if (this._dsh) this._dsh = null; else if (this._kdOpen) this._kdOpen = false; else if (this._ktOpen) { this._ktOpen = false; this._ktD = null; } else if (this._voOpen) { this._voClose(); } else if (this._kdImp) this._kdImp = null; else if (this._gpOpen) this._gpOpen = false; else if (this._icOpen) { this._icOpen = false; this._icDraft = null; } else if (this._spOpen) { this._spOpen = false; this._spD = null; } else if (this._g2Open) { this._g2Stop(); this._g2Open = null; } else if (this._icMsg) this._icMsg = null; else if (this._icSayOv) this._icSayOv = null;
    this._draw(true);
  }
  /* for an app of your own: window.quintBack() takes one step back inside Intellect and answers true; false means Intellect is at its start, so the app may close */
  _backJs() {
    if (this._kbOpen()) { try { this.shadowRoot.activeElement.blur(); } catch (e) {} return true; }   /* the keypad first */
    if (this._ov()) { this._ovClose(); return true; }
    const par = this._parentOf(this._v);
    if (par) { const { p, ...x } = par; this._nav(p, x, true); return true; }
    return false;
  }
  _leave() { this._hOff(); try { history.back(); } catch (e) {} }
  /* the keypad: a text field is being edited and the on-screen keyboard is up (the window got shorter than it was) */
  _kbFocus() { const a = this.shadowRoot && this.shadowRoot.activeElement; return !!a && (a.tagName === "TEXTAREA" || (a.tagName === "INPUT" && !["checkbox", "radio", "range", "button", "submit", "file", "color", "time", "date", "datetime-local", "month", "week"].includes(a.type))); }
  _kbNote() { const v = window.visualViewport, h = Math.max(window.innerHeight || 0, v ? v.height : 0); if (!this._kbBase || !this._kbFocus() || h > this._kbBase) this._kbBase = h; }
  /* open when the window is shorter than it was; when the window never changes size (some apps let the keypad cover the page) a text field that has the focus counts as keypad up */
  _kbOpen() { if (!this._kbFocus()) return false; const v = window.visualViewport, h = Math.min(window.innerHeight || 1e9, v ? v.height : 1e9); if (this._kbBase && h < this._kbBase - 100) return true; return !this._kbSaw; }
  _onPop(e) {
    if (this._kbOpen()) {   /* back with the keypad up closes the keypad only, the window stays */
      const a = this.shadowRoot.activeElement; try { a.blur(); } catch (er) {}
      try { if (this._ov()) { history.pushState({ qn: this._hd || 0, ov: 1 }, ""); this._ovPushed = true; } else history.pushState({ qn: this._hd || 0 }, ""); } catch (er) {}
      return;
    }
    const st = e.state, n = st && typeof st.qn === "number" ? st.qn : null, keep = () => { try { history.pushState({ qn: this._hd }, ""); } catch (er) {} };
    if (this._ovSkip) { this._ovSkip = false; return; }
    if (this._ov()) { this._ovPushed = false; this._ovClose(); if (n === null) { this._hd = 0; keep(); } return; }
    if (n === null) {
      const par = this._parentOf(this._v);
      if (par) { const { p, ...x } = par; this._nav(p, x, true); keep(); return; }
      if (this.getAttribute("data-dev") === "desktop" || this._exitArm) { this._exitArm = false; return this._leave(); }
      this._exitArm = true; this._toast("Press back again to exit");
      clearTimeout(this._exT); this._exT = setTimeout(() => { this._exitArm = false; }, 2000);
      this._hd = 0; keep(); return;
    }
    /* a step we made ourselves (the window step, or a forward press): nothing to show */
  }
  _tileGo(s) { return s === "house" ? `data-go='{"p":"house"}'` : s === "cameras" || s === "security" || s === "intercom" || s === "automations" || s === "camwall" ? `data-go='${JSON.stringify({ p: s })}'` : `data-go='${JSON.stringify({ p: "rooms", svc: s })}'`; }

  /* ---------- events ---------- */
  _click(e) {
    if (this._mv && this._mv.carry) return this._carryClick(e);
    if (this._sup && Date.now() < this._sup) return;
    const t = e.composedPath().find((n) => n.dataset && (n.dataset.go || n.dataset.kx || n.dataset.kd || n.dataset.kdov || n.dataset.ktov || n.dataset.vo || n.dataset.voov || n.dataset.gpov || n.dataset.icsov || n.dataset.icmov || n.dataset.g2ov || n.dataset.spov || n.dataset.icov || n.dataset.grp || n.dataset.sa || n.dataset.sp || n.dataset.sx || n.dataset.ab || n.dataset.more || n.dataset.md || n.dataset.dsh || n.dataset.act || n.dataset.tog || n.dataset.cc || n.dataset.tpl || n.dataset.s || n.dataset.cam || n.dataset.sc !== undefined || n.dataset.au !== undefined || n.dataset.ic || n.dataset.pers || n.dataset.h3d || n.dataset.pic || n.dataset.pin || n.dataset.more || n.dataset.ntf || n.dataset.pb || n.dataset.pick || n.dataset.rimgb || n.dataset.um || n.dataset.out));
    if (!t) return;
    const d = t.dataset;
    if (d.grp) { const i = d.grp.indexOf("|"); return this._grpDo(d.grp.slice(0, i), d.grp.slice(i + 1)); }
    /* settings buttons are for the admin; the camera sound and Live window buttons are for every user */
    if ((d.cc || (d.s && !/^(camsnd|tilesnd|g2snd|g2mic|g2close|g2tab)\|/.test(d.s)) || (d.tog && !d.tog.startsWith("menu"))) && !this._admin()) return;
    if (d.sa) return this._secAct(d.sa);
    if (d.sp) return this._spKey(d.sp);
    if (d.sx) return this._sxKey(d.sx);
    if (d.ab) return this._abKey(d.ab);
    if (d.more && d.more.includes(".")) return this._moreInfo(d.more);   // an entity id has a dot; "open", "close" and "bg" belong to the menu
    if (d.kx) { const [id, fn, ...v] = d.kx.split("|"); return this._kxSet(id, fn, v.join("|")); }
    if (d.icsov) { if (d.icsov === "bg" && e.composedPath()[0] !== t) return; this._icSayOv = null; return this._draw(true); }
    if (d.icmov) { if (d.icmov === "bg" && e.composedPath()[0] !== t) return; this._icMsg = null; return this._draw(true); }
    if (d.g2ov) { if (d.g2ov === "bg" && e.composedPath()[0] !== t) return; this._g2Stop(); this._g2Open = null; return this._draw(true); }
    if (d.spov) { if (d.spov === "bg" && e.composedPath()[0] !== t) return; this._spOpen = false; this._spD = null; return this._draw(true); }
    if (d.icov) { if (d.icov === "bg" && e.composedPath()[0] !== t) return; this._icOpen = false; this._icDraft = null; return this._draw(true); }
    if (d.gpov) { if (d.gpov === "bg" && e.composedPath()[0] !== t) return; this._gpOpen = false; return this._draw(true); }
    if (d.voov) { if (d.voov === "bg" && e.composedPath()[0] !== t) return; this._voClose(); return this._draw(true); }
    if (d.vo) { this._voAct(d.vo, d); return; }
    if (d.ktov) { if (d.ktov === "bg" && e.composedPath()[0] !== t) return; this._ktOpen = false; this._ktD = null; return this._draw(true); }
    if (d.kdov) { if (d.kdov === "bg" && e.composedPath()[0] !== t) return; this._kdOpen = false; this._kdImp = null; return this._draw(true); }
    if (d.kd) { const [id, fn, ...v] = d.kd.split("|"); return this._kdSet(id, fn, v.join("|")); }
    if (d.out) return this._signOut();
    if (d.md) return this._moreInfo(d.md);
    if (d.dsh) { if (d.dsh === "bg" && e.composedPath()[0] !== t) return; this._dsh = d.dsh === "bg" || d.dsh === "close" ? null : d.dsh; return this._draw(true); }
    if (d.um) { const i = d.um.indexOf("|"); if (!this._admin() && !this._mgr()) return; return this._uact(d.um.slice(0, i), d.um.slice(i + 1)); }
    if (d.sc !== undefined) { const i = d.sc.indexOf("|"); return this._scAct(d.sc.slice(0, i), d.sc.slice(i + 1)); }
    if (d.au !== undefined) { const i = d.au.indexOf("|"); return this._auAct(d.au.slice(0, i), d.au.slice(i + 1)); }
    if (d.ic) return this._icAct(d.ic);
    if (d.rimgb) return this._rimgDel(d.rimgb);
    if (d.pick) { const i = d.pick.indexOf("|"); (this._pick = this._pick || {})[d.pick.slice(0, i)] = d.pick.slice(i + 1); return this._draw(true); }
    if (d.ntf) { if (d.ntf === "bg" && e.composedPath()[0] !== t) return; if (d.ntf === "bg") { this._nc = false; return this._draw(true); } return this._ntfAct(d.ntf); }
    if (d.h3d) {
      if (d.h3d === "editor") { if (this._admin()) this._h3dOpenEditor(); }
      else if (d.h3d === "bar") { this._h3dBarSet(!this._h3dBarOpen()); }
      else if (d.h3d === "retry") { this._neonP = null; this._neonErr = ""; this._last = null; this._draw(true); }
      else if (d.h3d === "open") { const r = t.dataset.room, el = Object.values(this._h3el || {}).find((x) => x._chip === t); if (el) { el._roomId = null; try { el.requestUpdate(); } catch (er) {} } t.hidden = true; if (r) this._nav("room", { room: r }); }
      return;
    }
    if (d.more) { if (d.more === "bg" && e.composedPath()[0] !== t) return; this._more = d.more === "open"; return this._draw(true); }
    if (d.pers) { if (d.pers === "bg" && e.composedPath()[0] !== t) return; this._pers = d.pers === "open"; if (this._pers) this._more = false; return this._draw(true); }
    if (d.pb) {
      const i = d.pb.indexOf("|"), a = d.pb.slice(0, i), v = d.pb.slice(i + 1);
      if (a === "preset") this._bgLocal({ preset: v, mode: "preset" });
      else if (a === "shared") { try { localStorage.removeItem("quint_bgu"); } catch (er) {} this._applyBg(); }
      return this._draw(true);
    }
    if (d.cam) {
      const v = d.cam, cams = this._camList();
      if (v === "keep") return;
      if (v === "prev" || v === "next") { const n = cams.length, i = cams.indexOf(this._cam); if (n) this._cam = cams[(i + (v === "next" ? 1 : -1) + n) % n]; }
      else this._cam = v === "close" || v === "bg" ? null : v;
      this._camFb = false; return this._draw(true);
    }
    if (d.tpl) return this._tap(d.tpl);
    if (d.s) { const i = d.s.indexOf("|"); return this._sact(d.s.slice(0, i), d.s.slice(i + 1)); }
    if (d.go) { const { p, ...x } = JSON.parse(d.go); return this._nav(p, x); }
    if (d.cc) {
      const [k, r, i] = d.cc.split(":");
      if (k === "open") { const cv = this._v.svc || ""; this._dlg = { back: this._v.p === "settings" ? { ...this._v } : null, room: r, place: r, mode: r === "security" ? "security" : "entity", tap: "details", sn: cv.startsWith("cs:") ? cv.slice(3) : cv === "more" ? "More" : "" }; return this._draw(true); }
      if (k === "cancel") { this._dlg = null; return this._draw(true); }
      if (k === "pin") { const it = (this._c.custom[r] || [])[+i]; if (it) { if (it.tile) delete it.tile; else it.tile = true; this._save(this._v.p !== "settings"); this._syncTpl(); } return this._draw(true); }
      if (k === "vis") { const it = (this._c.custom[r] || [])[+i]; if (it) { if (it.off) delete it.off; else it.off = true; this._save(this._v.p !== "settings"); this._syncTpl(); } return this._draw(true); }
      if (k === "del") { this._c.custom[r].splice(+i, 1); this._save(this._v.p !== "settings"); this._syncTpl(); return this._draw(true); }
      if (k === "save") return this._saveCC();
    }
    if (d.act) { const [dom, srv] = d.act.split("."); const data = d.x ? JSON.parse(d.x) : {}; this._cs(dom, srv, { entity_id: d.e, ...data }); return; }
    if (d.tog) {
      const [k, v] = d.tog.split(":");
      if (k === "menu") return this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }));
      if (k === "full") { localStorage.setItem("quint_full", localStorage.getItem("quint_full") === "1" ? "0" : "1"); this._applyFull(); return this._draw(true); }
      if (k === "room") this._c.rooms[+v].on = this._c.rooms[+v].on === false;
      if (k === "hide") this._c.hide = this._c.hide.includes(v) ? this._c.hide.filter((x) => x !== v) : [...this._c.hide, v];
      if (k === "del") this._c.rooms.splice(+v, 1);
      if (k === "rpic") this._c.rooms[+v].pic = !this._c.rooms[+v].pic;
      if (k === "fadd") { const n = prompt("Floor name"); if (n) (this._c.floors = this._c.floors || []).push({ id: "f" + Date.now(), name: n.slice(0, 24) }); }
      if (k === "fdel") { const f = (this._c.floors || [])[+v]; if (f) { this._c.rooms.forEach((r) => { if (r.floor === f.id) delete r.floor; }); this._c.floors.splice(+v, 1); } }
      if (k === "add") { const n = prompt("Room name"); if (n) this._c.rooms.push({ id: "r" + Date.now(), name: n }); }
      if (k === "import") return this._importRooms();
      this._save(); this._draw(true);
    }
  }
  _change(e) {
    const t = e.target, d = t.dataset, adm = this._admin();
    if (d.rimg !== undefined) { const fl = t.files && t.files[0]; if (fl) this._pickRoomImg(fl, d.rimg); t.value = ""; return; }
    if (d.pbfile !== undefined) { const fl = t.files && t.files[0]; if (fl) this._pickBgLocal(fl); t.value = ""; return; }
    if (d.dty !== undefined && this._admin()) { const c = this._c, o = this._tyOpts(d.dty); if (o && o.some((x) => x[0] === t.value)) { c.types = { ...(c.types || {}) }; c.kinds = { ...(c.kinds || {}) }; if (t.value) { c.kinds[d.dty] = t.value; c.types[d.dty] = KINDS[t.value][1]; } else { delete c.kinds[d.dty]; delete c.types[d.dty]; } if (!Object.keys(c.types).length) delete c.types; if (!Object.keys(c.kinds).length) delete c.kinds; if (t.value && this._manual() && !(c.added || []).includes(d.dty)) c.added = [...(c.added || []), d.dty]; this._kindSync(); this._dvk = null; this._save(); this._last = null; this._draw(true); } return; }
    if (d.sdf !== undefined && this._sd) { this._sd[d.sdf] = t.value; this._draw(true); return; }
    if (d.adf !== undefined && this._ad) {
      const i = d.adf.indexOf("|"), k = i < 0 ? d.adf : d.adf.slice(0, i), key = i < 0 ? "" : d.adf.slice(i + 1), B = this._auB(), x = B.sel[key];
      if (k === "name") B.name = t.value; else if (k === "time") B.time = t.value;
      else if (k === "a" && x) { x.a = t.value; if (!AU_V[x.a]) delete x.v; else if (x.v == null) x.v = AU_V[x.a][3]; this._draw(true); }
      else if (k === "v" && x) { const n = parseFloat(t.value); if (isFinite(n)) x.v = n; }
      return;
    }
    if (adm && d.icf) { const ic = this._icCur(), [a, b] = d.icf.split("."); if (!ic) return; if (b) { ic[a] = ic[a] || {}; ic[a][b] = t.value.trim(); } else ic[a] = t.value.trim(); this._save(); this._draw(true); return; }
    if (d.devsel !== undefined) { localStorage.setItem("quint_dev", t.value); this._layout(); this._draw(true); return; }
    if (d.svfile !== undefined) { const fl = t.files && t.files[0]; if (fl) this._pickRoomImg(fl, "__saver"); t.value = ""; return; }
    if (adm && d.bgfile !== undefined) { const fl = t.files && t.files[0]; if (fl) this._pickBg(fl); t.value = ""; return; }
    if (adm && d.import !== undefined) {
      const fl = t.files && t.files[0];
      if (fl) fl.text().then((tx) => { try { this._importCfg(JSON.parse(tx)); this._toast("Imported — press Save"); } catch (er) { this._toast("Not a valid settings file"); } });
      t.value = ""; return;
    }
    if (adm && d.ta !== undefined) { this._c.tileAlpha = +t.value; this._applyTa(); this._save(); this._draw(true); return; }
    if (adm && d.tzd) { this._c.tszd = { ...(this._c.tszd || {}), [d.tzd]: Math.max(50, Math.min(150, Math.round(+t.value))) }; this._applyTs(); this._save(); this._draw(true); return; }
    if (adm && d.h3txt) { this._sact("h3d", d.h3txt + "|" + t.value); return; }
    if (adm && d.h3sel) { this._sact("h3d", d.h3sel + "|" + t.value); return; }
    if (adm && d.bg) { this._save(); return; }
    if (adm && d.wn !== undefined) { const w = (this._c.wall = this._c.wall || {}); w.n = Math.max(1, Math.min(32, +t.value || 4)); this._save(); this._draw(true); return; }
    if (adm && d.cred !== undefined) { this._c.credit = t.value.trim().slice(0, 30); this._save(); this._draw(true); return; }
    if (adm && d.ttl !== undefined) { this._c.title = t.value.trim().slice(0, 30); this._save(); this._draw(true); return; }
    if (adm && d.dcn !== undefined) { this._devCfgSet(d.dcn, { name: t.value.trim().replace(/[<>&"']/g, "").slice(0, 40) }); this._last = null; this._draw(true); return; }
    if (adm && d.dcl !== undefined) { this._devCfgSet(d.dcl, { look: t.value }); this._last = null; this._draw(true); return; }
    if (adm && d.dcr !== undefined) { const dv = this._devList().find((x) => x.key === d.dcr); if (dv && dv.kd) { dv.kd.room = t.value; this._c.kd = this._kdList(); this._save(); this._dvk = null; this._last = null; this._draw(true); } else if (dv) { dv.ids.forEach((i) => { if (t.value) this._c.map[i] = t.value; else delete this._c.map[i]; }); this._save(); this._dvk = null; this._last = null; this._draw(true); } return; }
    if (adm && d.the !== undefined) {
      const v = t.value.trim().toLowerCase(), id = d.tid;
      if (v && !this._h.states[v]) { this._toast("No entity " + v + " in Home Assistant"); this._last = null; this._draw(true); return; }
      const m = { ...(this._thOpts().map || {}) }, cur = { ...(m[id] || {}) };
      if (v) cur[d.the] = v; else { delete cur[d.the]; const cm = { ...(this._thOpts().cond || {}) }; if (cm[id]) { cm[id] = { ...cm[id] }; delete cm[id][d.the]; if (!Object.keys(cm[id]).length) delete cm[id]; this._c.thermo = { ...(this._c.thermo || {}), cond: cm }; } }
      if (Object.keys(cur).length) m[id] = cur; else delete m[id];
      this._c.thermo = { ...(this._c.thermo || {}), map: m }; this._save(); this._last = null; this._draw(true); return;
    }
    if (adm && d.abf !== undefined && this._ab) { this._abSync(); const m = /^(trig|cond|act)\.(\d+)\.(t|cmd)$/.exec(d.abf); if (m) { const b = this._ab[m[1]][+m[2]]; if (m[3] === "t") { const keep = { entity: b.entity }; this._ab[m[1]][+m[2]] = { ...this._abDef(m[1], b.t), ...(["state", "num"].includes(b.t) || m[1] === "act" ? keep : {}) }; } this._last = null; this._draw(true); } return; }
    if (adm && d.sxd !== undefined && this._sx) { this._sx.dom = t.value; const l = this.shadowRoot.getElementById("sx-l"); if (l) l.innerHTML = this._opts(t.value); return; }
    if (d.sas !== undefined) { this._sasq = t.value; this._last = null; return this._draw(true); }
    if (adm && d.spn === "panel") { if (this._spD) this._spD.panel = t.value; return; }
    if (adm && d.spn !== undefined) { if (this._spD) this._spD.name = t.value.replace(/[<>&"'\\]/g, "").slice(0, 30); return; }
    if (adm && d.spd !== undefined) { this._spDom = t.value; const l = this.shadowRoot.getElementById("spx-l"); if (l) l.innerHTML = this._opts(t.value); return; }
    if (adm && d.spx !== undefined) { const v2 = t.value.trim().toLowerCase(); if (!this._spD) return; if (v2 && !this._h.states[v2]) this._toast("No entity " + v2 + " in Home Assistant"); else if (v2 && !this._spD.extra.includes(v2)) { this._spD.extra = [...this._spD.extra, v2].slice(0, 60); const g = this._secGroup(v2); if (g in this._spD.parts) this._spD.parts[g] = true; } this._last = null; return this._draw(true); }
    if (adm && d.secd !== undefined) { this._secDom = t.value; const l = this.shadowRoot.getElementById("secx-l"); if (l) l.innerHTML = this._opts(t.value); return; }
    if (adm && (d.sect !== undefined || d.secn !== undefined || d.secx !== undefined)) {
      const val = e.target.value.trim(), sc = { ...(this._c.sec || {}) };
      if (d.sect !== undefined) sc.title = val.replace(/[<>&"'\\]/g, "").slice(0, 30) || "Security";
      else if (d.secn !== undefined) { const nmz = { ...(this._secOpts().names) }, nv = val.replace(/[<>&"'\\]/g, "").slice(0, 30); if (nv) nmz[d.secn] = nv; else delete nmz[d.secn]; sc.names = nmz; }
      else { const v2 = val.toLowerCase(); if (v2 && !this._h.states[v2]) { this._toast("No entity " + v2 + " in Home Assistant"); } else if (v2 && !this._secOpts().extra.includes(v2) && !this._ents("security").includes(v2)) sc.extra = [...this._secOpts().extra, v2].slice(0, 60); }
      this._c.sec = sc; this._save(); this._last = null; this._draw(true); return;
    }
    if (adm && d.ktal !== undefined) {
      const A = { ...(this._c.ktAll || {}) }, v = parseFloat(String(e.target.value).replace(",", ".")); if (Number.isFinite(v)) A[d.ktal] = Math.max(-40, Math.min(100, Math.round(v * 100) / 100));
      const R = this._ktAll(); if (A.min != null && A.max != null && !(+A.max > +A.min)) { this._toast("The highest must be above the lowest"); A.min = R.mn; A.max = R.mx; } this._c.ktAll = A; this._ktApplyAll(); this._save(); this._last = null; this._draw(true); return;
    }
    if (adm && d.ktn !== undefined) {
      const L = this._ktList(), dr = !!(this._ktD && this._ktD.id === d.ktid), t = dr ? this._ktD : L.find((x) => x.id === d.ktid); if (!t) return;
      const k = d.ktn;
      const val = e.target.value.trim();
      if (k === "name") t.name = val.replace(/[<>&"'\\]/g, "").slice(0, 40); else if (k === "room") t.room = val;
      else if (["min", "max", "step"].includes(k)) { if (val === "" || !Number.isFinite(+val)) delete t[k]; else t[k] = +val; }
      else if (k === "fanOn") { if (["fan_auto", "fan_2", "fan_3", "last"].includes(val)) t.fanOn = val; else delete t.fanOn; }
      else if (k === "vband") { if (val === "" || !Number.isFinite(+val.replace(",", "."))) delete t.vband; else t.vband = Math.max(0.1, Math.min(10, +val.replace(",", "."))); }
      if (dr) { this._last = null; this._draw(true); return; }
      this._c.kt = L; this._save(); this._last = null; this._draw(true); return;
    }
    if (adm && d.kdfile !== undefined) { const fl = t.files && t.files[0]; if (fl) fl.text().then((tx) => { try { const r = this._kdDetect(tx); this._kdImp = { step: "review", file: fl.name, room: "", ...r }; } catch (er) { this._kdImp = { step: "pick", err: "Could not read that file: " + (er && er.message ? er.message : er) }; } this._last = null; this._draw(true); }); t.value = ""; return; }
    if (adm && d.kdimproom !== undefined) { if (this._kdImp) this._kdImp.room = t.value; return; }
    if (adm && d.kdimpn !== undefined) { const it = ((this._kdImp || {}).items || [])[+d.kdimpn]; if (it) it.name = t.value.replace(/[<>&"'\\]/g, "").slice(0, 40); return; }
    if (adm && d.gpn !== undefined) { const w = this._gpNew = this._gpNew || {}; if (d.gpn === "name") w.name = t.value.replace(/[<>&"'\\]/g, "").slice(0, 40); else if (this._grpTypes().some((x) => x[0] === t.value)) { w.type = t.value; w.ids = []; w.kd = []; this._gpq = ""; this._last = null; this._draw(true); } return; }
    if (adm && d.gpq !== undefined) { this._gpq = t.value; this._last = null; return this._draw(true); }
    if (adm && d.kdnew !== undefined) { const w = this._kdNew || {}, v = e.target.value; this._kdNew = d.kdnew === "kind" ? { kind: v, name: w.name || "", room: w.room || "", s: {} } : { ...w, [d.kdnew]: d.kdnew === "name" || d.kdnew === "unit" ? v.replace(/[<>&"'\\]/g, "").slice(0, 40) : v }; if (!["name", "unit", "sn"].includes(d.kdnew)) { this._last = null; this._draw(true); } return; }
    if (adm && d.kdng !== undefined) {
      const [fn, k] = d.kdng.split("|"), v = e.target.value.trim().toLowerCase(), w = this._kdNew = this._kdNew || {}; w.s = { ...(w.s || {}) }; const sl = { ...(w.s[fn] || {}) };
      if (k === "t") { if (this._kdSTypes().some((y) => y[0] === v)) sl.t = v; }
      else if (!v) delete sl[k];
      else if (this._ktGA(v)) sl[k] = v;
      else { this._toast("Use a group address like 1/1/5"); this._last = null; this._draw(true); return; }
      if (!sl.w && !sl.r && !sl.t) delete w.s[fn]; else w.s[fn] = sl; return;
    }
    if (adm && d.kdn !== undefined) {
      const L = this._kdList(), x = L.find((y) => y.id === d.kdid); if (!x) return;
      const k = d.kdn, val = e.target.value.trim();
      if (k === "name") x.name = val.replace(/[<>&"'\\]/g, "").slice(0, 40); else if (k === "room") x.room = val;
      else if (k === "unit") x.unit = val.replace(/[<>&"'\\]/g, "").slice(0, 8); else if (k === "cls") x.cls = val;
      else if (k === "sn") x.sn = Math.max(1, Math.min(64, parseInt(val, 10) || 1));
      this._c.kd = L; this._save(); this._last = null; this._draw(true); return;
    }
    if (adm && d.kdg !== undefined) {
      const L = this._kdList(), x = L.find((y) => y.id === d.kdid); if (!x) return;
      const [fn, k] = d.kdg.split("|"), v = e.target.value.trim().toLowerCase(), F = this._kdFns(x.kind).find((f) => f[0] === fn); if (!F) return;
      x.s = { ...(x.s || {}) }; const sl = { ...(x.s[fn] || {}) };
      if (k === "t") { if (this._kdSTypes().some((y) => y[0] === v)) sl.t = v; }
      else if (!v) delete sl[k];
      else if (this._ktGA(v)) sl[k] = v;
      else { this._toast("Use a group address like 1/1/5"); this._last = null; this._draw(true); return; }
      if (!sl.w && !sl.r) delete x.s[fn]; else { sl.t = sl.t || F[4]; x.s[fn] = sl; }
      this._c.kd = L; this._save(); this._kxt = 0; this._last = null; this._draw(true); return;
    }
    if (adm && d.kdmap !== undefined) { if (e.target.value) this._c.map[d.kdmap] = e.target.value; else delete this._c.map[d.kdmap]; this._save(); this._last = null; this._draw(true); return; }
    if (adm && d.kts !== undefined) {
      const L = this._ktList(), dr = !!(this._ktD && this._ktD.id === d.ktid), t = dr ? this._ktD : L.find((x) => x.id === d.ktid); if (!t) return;
      const [fn, k] = d.kts.split("|"), v = e.target.value.trim().toLowerCase(), F = this._KF().find((f) => f[0] === fn); if (!F) return;
      t.s = { ...(t.s || {}) }; const sl = { ...(t.s[fn] || {}) };
      if (k === "t") { if (this._ktTypes().some((x) => x[0] === v)) sl.t = v; }
      else if (!v) delete sl[k];
      else if (this._ktGA(v) || (/^[a-z0-9_]+\.[a-z0-9_]+$/.test(v) && this._h.states[v])) sl[k] = v;
      else { this._toast("Use a group address like 1/1/5, or an entity of Home Assistant"); this._last = null; this._draw(true); return; }
      if (!sl.w && !sl.r) delete t.s[fn]; else { sl.t = sl.t || F[5]; t.s[fn] = sl; }
      if (dr) { this._last = null; this._draw(true); return; }
      this._c.kt = L; this._save(); this._kxt = 0; this._last = null; this._draw(true); return;
    }
    if (adm && d.thc !== undefined) {
      const id = d.tid, fn = d.thc, k = d.thk, m = { ...(this._thOpts().cond || {}) }, cur = { ...(m[id] || {}) }, c0 = { ...(cur[fn] || {}) };
      let v = t.value.trim();
      if (k === "e") { v = v.toLowerCase(); if (v && !this._h.states[v]) { this._toast("No entity " + v + " in Home Assistant"); this._last = null; this._draw(true); return; } c0.e = v; if (!v) { delete cur[fn]; } }
      else if (k === "o") c0.o = ["is", "not", "gt", "lt"].includes(v) ? v : "is";
      else c0.v = v.replace(/[<>&"'\\]/g, "").slice(0, 40);
      if (c0.e) { c0.o = c0.o || "is"; cur[fn] = c0; }
      if (Object.keys(cur).length) m[id] = cur; else delete m[id];
      this._c.thermo = { ...(this._c.thermo || {}), cond: m }; this._save(); this._last = null; this._draw(true); return;
    }
    if (adm && d.thl) { const th = (this._c.thermo = { ...(this._c.thermo || {}) }); th.names = { ...(th.names || {}), [d.thl]: t.value.trim().replace(/['"<>\\&]/g, "").slice(0, 20) }; this._save(); this._draw(true); return; }
    if (d.vovoice !== undefined) { try { if (t.value) localStorage.setItem("quint_vovoice", t.value); else localStorage.removeItem("quint_vovoice"); } catch (e) {} this._voAct("tspk", {}); return; }
    if (d.voword !== undefined) { const v = t.value.replace(/[^\p{L}\p{N} ,]+/gu, "").trim().slice(0, 60); try { if (v) localStorage.setItem("quint_voword", v); else localStorage.removeItem("quint_voword"); } catch (e) {} this._last = null; this._draw(true); this._toast(v ? "Wake word: " + v : "Wake word: back to the default"); return; }
    if (adm && d.vocfg) { const o = (this._c.voice = this._c.voice && typeof this._c.voice === "object" ? this._c.voice : {}); o[d.vocfg === "agent" ? "agent" : d.vocfg === "word" ? "word" : "lang"] = d.vocfg === "word" ? t.value.replace(/[^\p{L}\p{N} ,]+/gu, "").trim().slice(0, 60) : t.value.trim().replace(/[^A-Za-z0-9_.\-]/g, "").slice(0, 60); this._save(); return; }
    if (adm && d.svct) { this._c.svcTitle = this._c.svcTitle || {}; this._c.svcTitle[d.svct] = t.value.trim().replace(/['"<>\\&]/g, "").slice(0, 24); this._save(); this._draw(true); return; }
    if (d.kds) { const [id, fn] = d.kds.split("|"); this._kdSet(id, fn, fn === "pos" ? 100 - +t.value : +t.value); return; }
    if (d.slider) { const [dom, srv, key, div] = d.slider.split("|"); this._cs(dom, srv, { entity_id: d.e, [key]: +t.value / +div }); }
    if (adm && d.rname !== undefined) { this._c.rooms[+d.rname].name = t.value; this._save(); }
    if (adm && d.fname !== undefined) { this._c.floors[+d.fname].name = t.value.slice(0, 24); this._save(); }
    if (adm && d.rfl !== undefined) { const r = this._c.rooms[+d.rfl]; if (t.value) r.floor = t.value; else delete r.floor; this._save(); this._draw(true); return; }
    if (adm && d.map) { this._c.map[d.map] = t.value; this._save(); }
    if (d.sel) { const [dom, srv, key] = d.sel.split("|"); this._cs(dom, srv, { entity_id: d.e, [key]: t.value }); }
    if (adm && d.dd && this._dlg) { this._dlg[d.dd] = t.value; if (d.dd === "dom") this.shadowRoot.getElementById("cc-list").innerHTML = this._opts(t.value); if (d.dd === "secpre") { const nm = this.shadowRoot.getElementById("cc-name"), pr = this._secPresets().find((x) => x[0] === t.value); this._dlg.nm = nm ? nm.value : ""; this._dlg.secp = pr ? { ...pr[2] } : null; this._draw(true); } else if (d.dd === "mode" || d.dd === "tap" || d.dd === "place") this._draw(true); }
    if (adm && d.uname !== undefined) { this._c.name = t.value; this._save(); this._draw(true); }
    if (d.pname !== undefined) { const n = t.value.replace(/[\u0000-\u001f<>"']/g, "").trim().slice(0, 40); try { if (n) localStorage.setItem("quint_pname", n); else localStorage.removeItem("quint_pname"); } catch (e) {} this._hbT0 = 0; this._hbRes = null; if (n) this._hb(); this._draw(true); return; }
    if (adm && d.pll !== undefined) { this._plLoad({ action: "link", id: d.pll, notify: t.value }); return; }
    if (adm && d.plr !== undefined) { this._plLoad({ action: "rename", id: d.plr, name: t.value }); return; }
  }

  /* ---------- cards ---------- */
  _card(id) {
    const s = this._h.states[id], d = id.split(".")[0], a = s.attributes, n = this._nm(id), on = this._isOn(id);
    const sv = SV[this._svcOf(id)];
    const hd = (st) => `<div class="row"><div class="bdg" style="--c:${sv.c}">${sv.i}</div><div class="grow"><div class="nm">${n}</div><div class="st">${st}</div></div>`;
    const tg = (o) => `<button class="sw ${o ? "on" : ""}" data-act="${d === "media_player" ? "media_player.toggle" : d + ".toggle"}" data-e="${id}"></button>`;
    const bt = (act, label, x) => `<button data-act="${act}" data-e="${id}" ${x ? `data-x='${x}'` : ""}>${label}</button>`;
    if (d === "light") {
      const b = a.brightness || 0, dim = !(a.supported_color_modes || []).every((m) => m === "onoff");
      return `<div class="card ${s.state === "on" ? "on" : ""}">${hd(s.state === "on" ? Math.round(b / 2.55) + "%" : "Off")}${tg(s.state === "on")}</div>${dim && s.state !== "unavailable" ? `<input type=range min=1 max=255 value=${b} data-slider="light|turn_on|brightness_pct|2.55" data-e="${id}">` : ""}</div>`.replace("brightness_pct|2.55", "brightness|1");
    }
    if (d === "cover" && this._svcOf(id) === "shades") return this._shadeCard(id);
    if (d === "cover") return `<div class="card ${on && s.state !== "closed" ? "on" : ""}">${hd(s.state + (a.current_position != null ? " · " + a.current_position + "%" : ""))}</div><div class="btns">${bt("cover.open_cover", "▲ Open")}${bt("cover.stop_cover", "■")}${bt("cover.close_cover", "▼ Close")}</div></div>`;
    if (d === "climate" && this._thOn()) return this._thermo(id);
    if (d === "climate") {
      const t = a.temperature || 22;
      return `<div class="card ${on ? "on" : ""}">${hd(`${s.state} · now ${a.current_temperature ?? "–"}°`)}<div class="big">${t}°</div></div><div class="btns">${bt("climate.set_temperature", "−", `{"temperature":${t - 0.5}}`)}${bt("climate.set_temperature", "+", `{"temperature":${t + 0.5}}`)}${bt(on ? "climate.turn_off" : "climate.turn_on", on ? "Off" : "On")}</div></div>`;
    }
    if (d === "media_player") {
      const v = Math.round((a.volume_level || 0) * 100);
      return `<div class="card ${on ? "on" : ""}">${hd(s.state + (a.media_title ? " · " + a.media_title : ""))}${tg(on)}</div><div class="btns">${bt("media_player.media_previous_track", "⏮")}${bt("media_player.media_play_pause", "⏯")}${bt("media_player.media_next_track", "⏭")}</div><input type=range min=0 max=100 value=${v} data-slider="media_player|volume_set|volume_level|100" data-e="${id}"></div>`;
    }
    if (d === "camera") {
      const off = ["unavailable", "unknown"].includes(s.state);
      const src = a.entity_picture ? this._h.hassUrl(a.entity_picture) : "";
      return `<div class="card" ${off || !src ? "" : `data-cam="${id}"`}>${hd(`<span class="dot ${off ? "" : "ok"}"></span>${off ? "Offline" : "Online"}`)}</div>${off || !src ? "" : `<img class="cam" data-src="${src}" src="${src}">`}</div>`;
    }
    if (d === "lock") { const l = s.state === "locked"; return `<div class="card ${l ? "" : "on"}">${hd(l ? "🔒 Locked" : "🔓 " + s.state)}</div><div class="btns">${bt("lock.lock", "Lock")}${bt("lock.unlock", "Unlock")}</div></div>`; }
    if (d === "binary_sensor") { const o = s.state === "on"; return `<div class="card ${o ? "on" : ""}">${hd(o ? "Open / Active" : "Closed / Clear")}</div></div>`; }
    if (d === "alarm_control_panel") return this._gen({ entity: id, style: "x" });
    return `<div class="card">${hd(s.state)}</div></div>`;
  }

  /* ---------- custom cards ---------- */
  _uid() { return Math.random().toString(36).slice(2, 9); }
  _lo() { try { return JSON.parse(localStorage.getItem("quint_ord") || "{}") || {}; } catch (e) { return {}; } }
  _ordOf(ctx) { return (!this._admin() && this._lo()[ctx]) || (this._c.order && this._c.order[ctx]); }
  _ordSet(ctx, list) {
    if (this._admin()) { this._c.order[ctx] = list; this._save(); return; }
    try { const o = this._lo(); o[ctx] = list; localStorage.setItem("quint_ord", JSON.stringify(o)); } catch (e) { this._toast("Not enough space to save the arrangement"); }
  }
  _hbKeys() { return [...(this._h3dHome() ? ["house"] : []), "clock", ...(this._c.noScenes ? [] : ["scenes"])]; }   // the greeting is plain text at the top; the weather lives inside the clock tile
  _hbOrder() {
    let o = null;
    if (!this._admin()) { try { const l = JSON.parse(localStorage.getItem("quint_hbo") || "null"); if (Array.isArray(l)) o = l; } catch (e) {} }
    if (!o) o = Array.isArray(this._c.hbOrder) ? this._c.hbOrder : [];
    const keys = this._hbKeys(), r = (k) => { const i = o.indexOf(k); return i < 0 ? (k === "house" ? -1 : 1000 + keys.indexOf(k)) : i; };
    return keys.slice().sort((a, b) => r(a) - r(b));
  }
  /* ---------- home layout: every item sits in the left or the right area and can be dragged anywhere ---------- */
  _hItems() {
    const adm = this._admin(), c = this._c;
    const cards = this._sort("home:cards", (c.custom.home || []).map((it, i) => ({ it, i })).filter((x) => (adm || !x.it.off) && !this._spDead(x.it)), (x) => "c:" + (x.it.uid || "i" + x.i));
    return { b: this._hbOrder().map((k) => "b:" + k), s: this._svcsHome().filter((k) => k !== "house").map((k) => "s:" + k), c: cards.map((x) => "c:" + (x.it.uid || "i" + x.i)) };
  }
  _hlayStored() {
    const ok = (o) => (Array.isArray(o) ? o : o && Array.isArray(o.l) && Array.isArray(o.r) ? [...o.l, ...o.r] : null);   // older two-area layouts are joined into one list
    if (!this._admin()) { for (const k of ["quint_hlist", "quint_hlay"]) { try { const o = ok(JSON.parse(localStorage.getItem(k) || "null")); if (o) return o; } catch (e) {} } }
    return ok(this._c.hlist) || ok(this._c.hlay);
  }
  _hlist() {
    const it = this._hItems(), all = new Set([...it.b, ...it.s, ...it.c]), st = this._hlayStored(), out = [], seen = new Set();
    if (st) st.forEach((k) => { if (all.has(k) && !seen.has(k)) { seen.add(k); out.push(k); } });
    [...it.b, ...it.s, ...it.c].forEach((k) => { if (seen.has(k)) return; const si = k[0] === "c" ? out.indexOf("b:scenes") : -1, la = out.reduce((m, x, n) => (x[0] === "s" || x[0] === "c" ? n : m), -1); if (si > la && la >= 0) out.splice(si, 0, k); else out.push(k); });   // a new card goes after the tiles, above the scenes
    return out;
  }
  _hMove(from, to) {
    const l = this._hlist(), fi = l.indexOf(from); if (fi < 0 || from === to) return;
    l.splice(fi, 1);
    if (to.startsWith("zone:")) l.push(from);
    else { const orig = this._hlist(), ti = orig.indexOf(to); if (ti < 0) return; l.splice(ti, 0, from); }   // the item takes the place of the one it was dropped on
    if (this._admin()) { this._c.hlist = l; delete this._c.hlay; this._save(); return; }
    try { localStorage.setItem("quint_hlist", JSON.stringify(l)); localStorage.removeItem("quint_hlay"); } catch (e) { this._toast("Not enough space to save the arrangement"); }
  }
  _svcOrder() { if (!this._admin()) { try { const l = JSON.parse(localStorage.getItem("quint_svo") || "null"); if (Array.isArray(l)) return l; } catch (e) {} } return this._c.svcOrder || []; }
  _sort(ctx, arr, key) {
    const o = this._ordOf(ctx); if (!o) return arr;
    const r = (x) => { const i = o.indexOf(key(x)); return i < 0 ? 1e6 : i; };
    return arr.map((x, i) => [x, i]).sort((p, q) => r(p[0]) - r(q[0]) || p[1] - q[1]).map((x) => x[0]);
  }
  _kw(k, html) { return `<div class="kw" data-k="${k}">${html}</div>`; }
  /* ---------- window / shutter / curtain visuals ---------- */
  _cvKind(id) {
    const a = this._h.states[id].attributes, dc = a.device_class, n = (this._nm(id) + " " + id).toLowerCase();
    if (dc === "curtain" || /curtain|drape|ستار/.test(n)) return "curtain";
    if (dc === "awning" || /awning|pergola|canopy/.test(n)) return "awning";
    return "slats";
  }
  _cvCan(id) { const a = this._h.states[id].attributes; return a.current_position != null || ((a.supported_features || 0) & 4) > 0; }
  _cvPos(id) {
    const o = this._wopt && this._wopt[id]; if (o && Date.now() - o.t < 4500) return o.p;
    const s = this._h.states[id], a = s.attributes;
    if (a.current_position != null) return Math.round(a.current_position);
    return s.state === "closed" || s.state === "unavailable" ? 0 : 100;
  }
  _cvSt(id) {
    const s = this._h.states[id], p = this._cvPos(id);
    if (s.state === "opening") return "Opening…"; if (s.state === "closing") return "Closing…"; if (s.state === "unavailable") return "Unavailable";
    return p >= 99 ? "Fully open" : p <= 1 ? "Closed" : p >= 45 && p <= 55 ? "Half open" : "Partly open";
  }
  _win(id, cls) {
    const s = this._h.states[id], k = this._cvKind(id), sun = this._h.states["sun.sun"], night = sun && sun.state === "below_horizon", mv = ["opening", "closing"].includes(s.state);
    return `<div class="win k-${k} ${night ? "night" : ""} ${mv ? "mvg" : ""} ${this._cvCan(id) ? "cd" : ""} ${cls || ""}" data-win="${id}" data-kind="${k}" style="--p:${this._cvPos(id)}"><i class="wg"></i><i class="wc"></i><i class="wl"></i><i class="wr"></i><i class="wf"></i></div>`;
  }
  _winMini(id) {
    const E = (t) => this._esc(t);
    return `<div class="wm" data-id="wm:${E(id)}">${this._win(id, "mini")}<div class="wn">${E(this._nm(id))}</div><div class="wp"><span data-wv>${this._cvPos(id)}%</span></div></div>`;
  }
  _shadeCard(id) {
    const s = this._h.states[id], a = s.attributes, E = (t) => this._esc(t), p = this._cvPos(id), can = this._cvCan(id), tilt = ((a.supported_features || 0) & 128) > 0 || a.current_tilt_position != null;
    const act = (svc, x) => `data-act="cover.${svc}" data-e="${E(id)}" ${x ? `data-x='${x}'` : ""}`;
    const pre = can ? [[100, "Open"], [75, "75"], [50, "50"], [25, "25"], [0, "Closed"]].map(([v, t]) => `<button class="${Math.abs(p - v) <= 2 ? "on" : ""}" ${act("set_cover_position", `{"position":${v}}`)}>${t}</button>`).join("") : "";
    const closed = s.state === "closed" || p <= 1;
    return `<div class="card shc ${closed ? "" : "on"}">${this._win(id)}<div class="shr"><div class="nm">${E(this._nm(id))}</div><div class="st">${E(this._cvSt(id))}</div>${can ? `<div class="bigs"><span data-wv>${p}%</span><small>open</small></div>` : ""}${pre ? `<div class="pre">${pre}</div>` : ""}<div class="shb"><button ${act("open_cover")} title="Open">▲</button><button ${act("stop_cover")} title="Stop">■</button><button ${act("close_cover")} title="Close">▼</button></div>${tilt ? `<div class="tlt"><div class="lbl">Tilt</div><input type=range min=0 max=100 value=${a.current_tilt_position ?? 50} data-slider="cover|set_cover_tilt_position|tilt_position|1" data-e="${E(id)}"></div>` : ""}</div></div>`;
  }
  _wdown(e) {
    if (e.button > 0) return false;
    const w = e.composedPath().find((n) => n.dataset && n.dataset.win !== undefined && n.classList.contains("cd")); if (!w) return false;
    try { w.setPointerCapture(e.pointerId); } catch (er) {}
    this._wd = { w, id: w.dataset.win, kind: w.dataset.kind, x: e.clientX, y: e.clientY, moved: false, p: null };
    this._drag = true; return true;
  }
  _wmove(e) {
    const D = this._wd; if (!D) return false;
    if (!D.moved && Math.hypot(e.clientX - D.x, e.clientY - D.y) < 5) return true;
    D.moved = true; const r = D.w.getBoundingClientRect(), cl = (v) => Math.max(0, Math.min(1, v));
    const c = D.kind === "curtain" ? cl(Math.min(e.clientX - r.left, r.right - e.clientX) / (r.width / 2)) : cl((e.clientY - r.top) / r.height);
    const open = Math.round((1 - c) * 100); D.p = open;
    D.w.classList.remove("mvg"); D.w.style.setProperty("--p", open);
    const box = D.w.closest(".shc,.wm"); if (box) box.querySelectorAll("[data-wv]").forEach((x) => (x.textContent = open + "%"));
    return true;
  }
  _wup() {
    const D = this._wd; if (!D) return false;
    this._wd = null; this._drag = false;
    if (D.moved && D.p != null) {
      (this._wopt = this._wopt || {})[D.id] = { p: D.p, t: Date.now() };
      this._cs("cover", "set_cover_position", { entity_id: D.id, position: D.p });
    }
    return true;
  }
  _cardsOf(ids, ctx) { return this._sort(ctx, ids, (i) => "e:" + i).map((i) => this._kw("e:" + i, this._card(i))).join(""); }
  _csKey(it) { const n = (it.svc || "").trim(); return !n || n.toLowerCase() === "more" ? "more" : "cs:" + n; }
  _csRoom(k) { return k !== "home" && k !== "security"; }   // "home" and "security" are pages, every other key is a room
  _csItems(rid, key) { return (this._c.custom[rid] || []).map((it, i) => ({ it, i })).filter((x) => this._csKey(x.it) === key && !x.it.off); }
  _csHas(key) { return Object.entries(this._c.custom).some(([r, a]) => this._csRoom(r) && a.some((x) => this._csKey(x) === key && (!x.off || this._admin()))); }
  _syncSv() {
    const PAL = ["#4aa3ff", "#2dd4bf", "#f5a623", "#b388ff", "#34c98b", "#ff7a59", "#7dd3fc", "#f472b6"], found = {};
    Object.entries(this._c.custom).forEach(([r, a]) => { if (!this._csRoom(r)) return; a.forEach((x) => { const k = this._csKey(x); if (k === "more") return; const f = (found[k] = found[k] || { ic: "" }); if (!f.ic && x.svcIcon) f.ic = x.svcIcon; }); });
    Object.keys(SV).forEach((k) => { if (k.startsWith("cs:") && !found[k]) delete SV[k]; });
    Object.entries(found).forEach(([k, f]) => {
      let h = 0; for (const ch of k) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
      SV[k] = { n: k.slice(3), c: PAL[h % PAL.length], i: f.ic && f.ic.startsWith("svg:") && ICONS[f.ic.slice(4)] ? ICONS[f.ic.slice(4)] : f.ic ? `<ha-icon icon="${this._esc(f.ic)}"></ha-icon>` : SV.more.i };
    });
  }
  _sched() { if (this._pending) return; this._pending = setTimeout(() => { this._pending = null; this._draw(); }, 150); }
  _csPage(s) {
    const adm = this._admin();
    const parts = this._svcRooms(s).map((r) => [r, this._csItems(r.id, s)]).filter(([, e]) => adm || e.length).map(([r, e]) => {
      const n = e.filter((x) => x.it.entity && this._h.states[x.it.entity] && this._isOn(x.it.entity)).length;
      const add = adm ? `<div class="tile add" data-cc="open:${r.id}"><div class="bdg" style="--c:#8d9ab8">＋</div><div class="nm">Add card</div></div>` : "";
      return `<section><div class="rh"><div class="grow" data-go='${JSON.stringify({ p: "room", room: r.id, svc: s })}'><div class="rn">${r.name}</div><div class="lbl">${n} active of ${e.length}</div></div></div><div class="grid" data-grid="room:${r.id}:${s}">${this._customCards(r.id, "room:" + r.id + ":" + s, s, true)}${add}</div></section>`;
    });
    return `${this._top()}<h1>${SV[s].i} ${SV[s].n}</h1><div class="sub">${adm ? "Admin · add cards to any room with ＋" : "Grouped by room"}</div>${parts.join("") || '<div class="card">No cards yet.</div>'}`;
  }
  _esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  _findTpl(uid) { return Object.values(this._c.custom).flat().find((x) => x.uid === uid); }
  _syncTpl() {
    if (!this._h || !this._h.connection) return;
    const want = new Set();
    Object.values(this._c.custom).flat().forEach((x) => { if (x.type === "template") [x.text, x.label].forEach((t) => t && want.add(t)); });
    Object.keys(this._tsub).forEach((t) => { if (!want.has(t)) { this._tsub[t].then((u) => u()).catch(() => {}); delete this._tsub[t]; } });
    want.forEach((t) => {
      if (this._tsub[t]) return;
      this._tsub[t] = this._h.connection.subscribeMessage((m) => {
        this._tres[t] = m.result !== undefined ? m.result : m.error ? "⚠ " + m.error : "";
        this._sched();
      }, { type: "render_template", template: t, strict: false, report_errors: true }).catch(() => () => {});
    });
  }
  _tplCard(it) {
    const s = it.entity && this._h.states[it.entity], on = s && !OFF.includes(s.state);
    const r = (t) => (t ? (this._tres[t] !== undefined ? this._esc(this._tres[t]) : "…") : "");
    const label = it.label ? r(it.label) : "";
    return `<div class="card tpl ${on ? "on" : ""}" data-tpl="${it.uid}"><div class="row"><div class="bdg" style="--c:${SV.more.c}"><ha-icon icon="${this._esc(it.icon || "mdi:code-braces")}"></ha-icon></div><div class="grow"><div class="st" style="margin:0">${this._esc(it.name || "")}</div><div class="tv">${r(it.text)}</div>${label ? `<div class="lbl">${label}</div>` : ""}</div></div></div>`;
  }
  _details(it) { if (it && it.entity) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: it.entity } })); }
  _tap(uid) {
    const it = this._findTpl(uid); if (!it) return;
    const t = it.tap || "details";
    if (t === "details") return this._details(it);
    if (t === "toggle") { if (it.entity) this._cs("homeassistant", "toggle", { entity_id: it.entity }); return; }
    if (t === "action") { const [d, sv] = (it.service || "").split("."); if (d && sv) this._cs(d, sv, { ...(it.entity ? { entity_id: it.entity } : {}), ...(it.data || {}) }); return; }
    if (t === "path" && it.path) {
      if (/^https?:/.test(it.path)) window.open(it.path, "_blank");
      else if (it.path.startsWith("/")) { history.pushState(null, "", it.path); window.dispatchEvent(new CustomEvent("location-changed")); }
    }
  }
  _customCards(rid, ctx, key, showOff, noTile) {
    const items = (this._c.custom[rid] || []).map((it, i) => ({ it, i })).filter((x) => (!key || this._csKey(x.it) === key) && (!x.it.off || (showOff && this._admin())) && !(noTile && x.it.tile));
    return this._sort(ctx, items, (x) => "c:" + x.it.uid).map(({ it, i }) => this._ccHtml(rid, it, i, false)).join("");
  }
  _ccHtml(rid, it, i, home) {
    const rm = this._admin() ? `${!this._csRoom(rid) ? "" : `<button class="rm pin ${it.tile ? "on" : ""}" data-cc="pin:${rid}:${i}" title="${it.tile ? "Shown in the room as a tile: tap to stop" : "Show in the room as a tile"}">⌂</button>`}<button class="rm eye" data-cc="vis:${rid}:${i}" title="${it.off ? "Hidden: tap to show" : "Shown: tap to hide"}">${it.off ? "⊘" : "◉"}</button><button class="rm" data-cc="del:${rid}:${i}">✕</button>` : "", k = "c:" + (it.uid || "i" + i);
    const at = home ? `data-hi="${k}" data-id="${k}"` : `data-k="${k}"`;
    if (it.off) return `<div class="cw cwoff" ${at}>${it.type === "template" ? this._tplCard(it) : it.type === "security" ? this._secCard(it) : it.type === "lovelace" ? `<div class="card"><div class="nm">${this._esc(it.name || "Lovelace card")}</div></div>` : this._gen(it)}${rm}<span class="hdn">Hidden</span></div>`;
    return it.type === "template" ? `<div class="cw" ${at}>${this._tplCard(it)}${rm}</div>` : it.type === "security" ? `<div class="cw" ${at}>${this._secCard(it)}${rm}</div>` : it.type === "lovelace" ? `<div class="cw lvw" ${at}><div data-lv="${rid}:${i}"></div>${rm}</div>` : `<div class="cw" ${at}>${this._gen(it)}${rm}</div>`;
  }
  _roomTiles(rid) {
    return (this._c.custom[rid] || []).map((it, i) => ({ it, i })).filter((x) => x.it.tile && !x.it.off && this._svOk(this._csKey(x.it))).map(({ it, i }) => {
      const body = it.type === "template" ? this._tplCard(it) : it.type === "security" ? this._secCard(it) : it.type === "lovelace" ? `<div data-lv="${rid}:${i}"></div>` : this._gen(it);
      return `<div class="bc ctile" data-id="a:t:${this._esc(it.uid || i)}">${body}</div>`;
    });
  }
  _gen(it) {
    const id = it.entity, s = this._h.states[id], st = it.style || "auto";
    if (!s) return `<div class="card"><div class="nm">${it.name || id}</div><div class="st">Entity not found</div></div>`;
    if (st === "auto" && this._svcOf(id)) return this._card(id);
    const d = id.split(".")[0], a = s.attributes, n = it.name || a.friendly_name || id, on = !OFF.includes(s.state);
    const kl = this._c.kinds && KINDS[this._c.kinds[id]], hd = (t) => `<div class="row"><div class="bdg" style="--c:${SV.more.c}">${ICONS[it.icon] || SV.more.i}</div><div class="grow"><div class="nm">${n}</div><div class="st">${kl ? this._esc(kl[0]) + " · " : ""}${t}</div></div>`;
    const b = (act, l) => `<button data-act="${act}" data-e="${id}">${l}</button>`;
    const tog = `<button class="sw ${on ? "on" : ""}" data-act="homeassistant.toggle" data-e="${id}"></button>`;
    const val = `${s.state} ${a.unit_of_measurement || ""}`;
    const sl = (dom, srv, key, min, max, step, v) => `<input type=range min=${min} max=${max} step=${step} value=${v} data-slider="${dom}|${srv}|${key}|1" data-e="${id}">`;
    const C = (o) => `<div class="card ${o ? "on" : ""}">`;
    if (st === "value") return `${C(on)}${hd(d.replace("_", " "))}<div class="nm">${val}</div></div></div>`;
    if (st === "toggle") return `${C(on)}${hd(s.state)}${tog}</div></div>`;
    if (st === "button") return `${C(0)}${hd("Tap to run")}</div><div class="btns">${b("homeassistant.turn_on", "▶ Run")}</div></div>`;
    if (["scene", "script", "button", "input_button"].includes(d)) return `${C(0)}${hd("Tap to run")}</div><div class="btns">${b(d === "button" || d === "input_button" ? d + ".press" : d + ".turn_on", "▶ Run")}</div></div>`;
    if (d === "vacuum") return `${C(on)}${hd(s.state + (a.battery_level != null ? " · " + a.battery_level + "%" : ""))}</div><div class="btns">${b("vacuum.start", "▶")}${b("vacuum.pause", "❚❚")}${b("vacuum.return_to_base", "⌂")}</div></div>`;
    if (d === "lawn_mower") return `${C(on)}${hd(s.state)}</div><div class="btns">${b("lawn_mower.start_mowing", "▶")}${b("lawn_mower.pause", "❚❚")}${b("lawn_mower.dock", "⌂")}</div></div>`;
    if (d === "fan") { const p = a.percentage; return `${C(on)}${hd(on ? (p != null ? p + "%" : "On") : "Off")}${tog}</div>${p != null ? sl("fan", "set_percentage", "percentage", 0, 100, a.percentage_step || 1, p) : ""}</div>`; }
    if (d === "humidifier") return `${C(on)}${hd((on ? "On" : "Off") + " · now " + (a.current_humidity ?? "–") + "%")}${tog}</div>${sl("humidifier", "set_humidity", "humidity", a.min_humidity || 0, a.max_humidity || 100, 1, a.humidity || 0)}</div>`;
    if (d === "number" || d === "input_number") return `${C(0)}${hd(val)}</div>${sl(d, "set_value", "value", a.min ?? 0, a.max ?? 100, a.step ?? 1, +s.state || 0)}</div>`;
    if (d === "select" || d === "input_select") return `${C(0)}${hd(d.replace("_", " "))}</div><select data-sel="${d}|select_option|option" data-e="${id}" style="margin-top:12px">${(a.options || []).map((o) => `<option ${o === s.state ? "selected" : ""}>${o}</option>`).join("")}</select></div>`;
    if (d === "water_heater") { const t = a.temperature || 50; return `${C(on)}${hd(s.state + " · now " + (a.current_temperature ?? "–") + "°")}<div class="nm">${t}°</div></div><div class="btns">${b2("water_heater.set_temperature", "−", t - 1)}${b2("water_heater.set_temperature", "+", t + 1)}</div></div>`; }
    if (d === "alarm_control_panel") return `${C(s.state !== "disarmed")}${hd(s.state.replace(/_/g, " "))}</div><div class="btns">${b("alarm_control_panel.alarm_disarm", "Disarm")}${b("alarm_control_panel.alarm_arm_home", "Home")}${b("alarm_control_panel.alarm_arm_away", "Away")}</div></div>`;
    if (d === "weather") return `${C(1)}${hd(s.state)}<div class="nm">${a.temperature ?? "–"}${a.temperature_unit || "°"}</div></div></div>`;
    if (["switch", "input_boolean", "automation", "valve", "siren", "remote", "group"].includes(d) || (d === "light" && kl)) return `${C(on)}${hd(s.state)}${tog}</div></div>`;
    return `${C(s.state === "on")}${hd(d.replace(/_/g, " "))}<div class="nm">${val}</div></div></div>`;
    function b2(act, l, v) { return `<button data-act="${act}" data-e="${id}" data-x='{"temperature":${v}}'>${l}</button>`; }
  }
  _opts(dom) {
    return Object.keys(this._h.states).filter((i) => !dom || i.startsWith(dom + ".")).sort().map((i) => `<option value="${i}">${this._h.states[i].attributes.friendly_name || ""}</option>`).join("");
  }
  _dialog() {
    if (!this._dlg || !this._admin()) return "";
    const D = this._dlg, mode = D.mode || "entity", doms = {};
    Object.keys(this._h.states).forEach((i) => { const k = i.split(".")[0]; doms[k] = (doms[k] || 0) + 1; });
    const sel = (key, list) => `<select data-dd="${key}">${list.map(([v, l]) => `<option value="${v}" ${(D[key] || "") === v ? "selected" : ""}>${l}</option>`).join("")}</select>`;
    const L = (t, sub) => `<div class="lbl" style="margin:12px 0 4px">${t}${sub ? ` · ${sub}` : ""}</div>`;
    const inp = (id, ph, val) => `<input type="text" id="${id}" placeholder="${this._esc(ph)}" ${val ? `value="${val}"` : ""}>`;
    let body = "";
    if (mode === "template") {
      const tap = D.tap || "details";
      body = `${L("Name")}${inp("cc-name", "e.g. Outside")}
      ${L("Icon", "mdi name")}${inp("cc-icon", "mdi:code-braces", "mdi:code-braces")}
      ${L("Text", "Jinja template for the state")}${inp("cc-tt", "{{ states('sensor.outside_temperature') }} °C")}
      ${L("Label", "optional, small line below")}${inp("cc-tl", "{{ relative_time(states.sensor.x.last_changed) }} ago")}
      ${L("Entity", "for details (hold) and toggling")}<input type="text" id="cc-ent" list="cc-list" placeholder="sensor.x"><datalist id="cc-list">${this._opts("")}</datalist>
      ${L("Tap")}${sel("tap", [["details", "entity details"], ["toggle", "toggle entity"], ["action", "run action"], ["path", "go to path"]])}
      ${tap === "action" ? `${L("Action", "domain.service")}${inp("cc-svc", "light.turn_on")}${L("Action data", "optional JSON")}${inp("cc-data", '{"brightness": 200}')}` : ""}
      ${tap === "path" ? `${L("Path", "e.g. /lovelace/0 or https://…")}${inp("cc-path", "/lovelace/0")}` : ""}
      <div class="lbl" style="margin-top:10px">Hold a card for about 1 second to open entity details. Hold 2 seconds, then drag, to move it.</div>`;
    } else if (mode === "security") {
      const pre = this._secPresets(), sp = D.secp || pre[0][2];
      body = `${L("Start from")}${sel("secpre", pre.map(([k, n]) => [k, n]))}${L("Name", "optional")}${inp("cc-name", (pre.find((x) => x[0] === (D.secpre || "all")) || pre[0])[1], D.nm ? this._esc(D.nm) : "")}${L("Show in this card")}<div class="secparts">${this._secParts().map(([k, n]) => `<label class="secpt"><input type="checkbox" id="cc-p-${k}" ${sp[k] ? "checked" : ""}> ${n}</label>`).join("")}</div><div class="lbl" style="margin-top:10px">Arm modes and options are set in Settings, Security. After adding the card, use its "Add entity" button to give it its own devices.</div>`;
    } else if (mode === "lovelace") {
      body = `${L("Lovelace card as JSON", "custom cards supported")}<textarea id="cc-json" placeholder='{"type":"custom:mushroom-light-card","entity":"light.x"}'></textarea>`;
    } else {
      body = `${L("Device type")}${sel("dom", [["", "All device types (" + Object.keys(this._h.states).length + ")"], ...Object.keys(doms).sort().map((k) => [k, k.replace(/_/g, " ") + " (" + doms[k] + ")"])])}
      ${L("Entity")}<input type="text" id="cc-ent" list="cc-list" placeholder="Start typing a name or entity id"><datalist id="cc-list">${this._opts(D.dom || "")}</datalist>
      ${L("Display name (optional)")}<input type="text" id="cc-name">
      ${L("Card style")}${sel("style", [["auto", "Auto – best control for this device"], ["toggle", "On / Off switch"], ["button", "Run button"], ["value", "Value / status only"]])}
      ${L("Icon")}${sel("icon", [["", "Default"], ...Object.keys(ICONS).filter((k) => !k.startsWith("k_")).map((k) => [k, k])])}`;
    }
    const names = [...new Set(Object.entries(this._c.custom).filter(([k]) => this._csRoom(k)).flatMap(([, a]) => a.map((x) => { const k = this._csKey(x); return k === "more" ? "More" : k.slice(3); })))];
    const svcFields = !this._csRoom(D.place || D.room) ? "" : `${L("Service", "tile name on the home screen")}<input type="text" id="cc-sn" list="cc-sl" placeholder="More" value="${this._esc(D.sn || "")}"><datalist id="cc-sl">${names.map((n) => `<option value="${this._esc(n)}">`).join("")}</datalist>${L("Service icon", "optional, mdi name")}${inp("cc-sico", "mdi:gate")}`;
    return `<div class="ov"><div class="dlg"><h1 style="font-size:26px">New card</h1>
      ${L("Card type")}${sel("mode", [["entity", "Device card (any entity)"], ["security", "Security card (alarm, locks, sensors)"], ["template", "Template card (Jinja)"], ["lovelace", "Lovelace card (JSON)"]])}
      ${L("Place", "home page or a room")}${sel("place", [["home", "Home"], ["security", "Security page"], ...this._c.rooms.map((r) => [r.id, r.name])])}
      ${svcFields}
      ${!this._csRoom(D.place || D.room) ? "" : `${L("Show in the room", "as part of the service page, or as its own tile")}${sel("tile", [["", "Grouped under its service (e.g. More)"], ["1", "Its own tile in the room page"]])}`}
      ${body}
      <div class="err" id="cc-err"></div><div class="btns"><button data-cc="cancel">Cancel</button><button class="pri" data-cc="save">Add card</button></div></div></div>`;
  }
  _saveCC() {
    const q = (i) => this.shadowRoot.getElementById(i), err = (t) => { q("cc-err").textContent = t; };
    const v = (i) => (q(i) ? q(i).value.trim() : ""), D = this._dlg, mode = D.mode || "entity", place = D.place || D.room;
    let item;
    if (mode === "lovelace") {
      try { const c = JSON.parse(v("cc-json")); if (!c.type) throw new Error('"type" is missing'); item = { type: "lovelace", config: c }; } catch (e) { return err("Invalid JSON: " + e.message); }
    } else if (mode === "security") {
      const parts = {}; this._secParts().forEach(([k]) => { const c = q("cc-p-" + k); parts[k] = c ? c.checked : true; });
      if (!Object.values(parts).some(Boolean)) return err("Choose at least one part");
      const pr = this._secPresets().find((x) => x[0] === (D.secpre || "all")), nmv = v("cc-name") || (pr && pr[0] !== "all" ? pr[1] : "");
      item = { type: "security", name: nmv.replace(/[<>&"'\\]/g, "").slice(0, 30), parts };
    } else if (mode === "template") {
      const tap = D.tap || "details", ent = v("cc-ent");
      if (!v("cc-tt") && !v("cc-tl")) return err("Enter a text template");
      if (ent && !this._h.states[ent]) return err("Entity not found: " + ent);
      let data = {};
      if (tap === "action") {
        if (!/^[a-z_]+\.[a-z0-9_]+$/i.test(v("cc-svc"))) return err("Action must look like light.turn_on");
        if (v("cc-data")) { try { data = JSON.parse(v("cc-data")); } catch (e) { return err("Action data is not valid JSON"); } }
      }
      if (tap === "path" && !/^(\/|https?:)/.test(v("cc-path"))) return err("Path must start with / or http");
      item = { type: "template", name: v("cc-name"), icon: v("cc-icon") || "mdi:code-braces", text: v("cc-tt"), label: v("cc-tl"), entity: ent, tap, service: v("cc-svc"), data, path: v("cc-path") };
    } else {
      const ent = v("cc-ent");
      if (!ent || !this._h.states[ent]) return err("Pick a valid entity");
      item = { type: "entity", entity: ent, name: v("cc-name"), style: D.style || "auto", icon: D.icon || "" };
    }
    if (this._csRoom(place)) { item.svc = v("cc-sn").replace(/['"<>\\&]/g, "").slice(0, 24); const ic = v("cc-sico"); if (/^mdi:[a-z0-9-]+$/i.test(ic)) item.svcIcon = ic; }
    item.uid = this._uid();
    if (this._csRoom(place) && D.tile === "1") item.tile = true;
    (this._c.custom[place] = this._c.custom[place] || []).push(item);
    this._save(true); this._dlg = null; this._syncTpl();
    this._v = D.back ? D.back : place === "home" ? { p: "home" } : place === "security" ? { p: "security" } : item.tile ? { p: "room", room: place } : { p: "rooms", svc: this._csKey(item) };
    this._last = null; this._draw(true);
  }
  async _mountLv() {
    const ph = this.shadowRoot.querySelectorAll("[data-lv]"); if (!ph.length) return;
    this._lvc = this._lvc || {};
    for (const p of ph) {
      const [r, i] = p.dataset.lv.split(":");
      if (r === "house") { if (i === "edit") await this._mountH3Edit(p); else await this._mountH3(p, i); continue; }
      const it = (this._c.custom[r] || [])[+i]; if (!it) continue;
      const k = JSON.stringify(it.config); let el = this._lvc[k];
      if (!el) { try { const hp = await window.loadCardHelpers(); el = await hp.createCardElement(it.config); } catch (e) { el = document.createElement("div"); el.textContent = "Card error: " + e.message; } this._lvc[k] = el; }
      el.hass = this._h; if (el.parentNode !== p) { while (p.firstChild) p.removeChild(p.firstChild); p.appendChild(el); }
    }
    this._fxSync();
  }

  /* ---------- pages ---------- */
  _brand() {
    const menu = !this._locked() && (this._narrow || localStorage.getItem("quint_full") === "1") ? `<button class="ib" data-tog="menu:0">☰</button>` : "";
    return `<div class="brand">${menu}<span>${this._esc(this._c.title || this._title || "Intellect")}</span></div>`;
  }
  _top(back = true) { return `<div class="top">${this._brand()}${back ? `<button class="back" data-go='{"p":"home"}'>‹ Home</button>` : ""}</div>`; }
  _credit() { const t = this._c.credit; return this._esc(t === undefined ? "Intellect by Quinteca" : t); }
  _clock(d) {
    const L = this._h && this._h.locale, f = L && L.time_format, o = { hour: "2-digit", minute: "2-digit" }, dt = d || new Date();
    if (f === "24") o.hourCycle = "h23"; else if (f === "12") o.hour12 = true;
    try { return dt.toLocaleTimeString((L && L.language) || [], o); } catch (e) { return dt.toLocaleTimeString([], o); }
  }
  _ntf() {
    const t = {}; Object.keys(NT).forEach((k) => (t[k] = NT[k].on));
    let p = {}; try { p = JSON.parse(localStorage.getItem("quint_ntf") || "{}") || {}; } catch (e) {}
    const sh = this._c.ntf || {}, o = { on: true, mins: 5, ...sh, ...p, types: { ...t, ...(sh.types || {}), ...(p.types || {}) } };
    if (!["phone", "beep", "off"].includes(o.sound)) o.sound = o.snd ? "beep" : "phone";   // older choice: a beep, otherwise follow the phone
    o.on = o.on !== false; o.mins = [3, 5, 10, 30].includes(+o.mins) ? +o.mins : 5;
    return o;
  }
  _ntf0() { const sh = this._c.ntf || {}, t = {}; Object.keys(NT).forEach((k) => (t[k] = NT[k].on)); const o = { on: true, mins: 5, ...sh, types: { ...t, ...(sh.types || {}) } }; o.on = o.on !== false; o.mins = [3, 5, 10, 30].includes(+o.mins) ? +o.mins : 5; return o; }
  _ntfPers() { try { const p = JSON.parse(localStorage.getItem("quint_ntf") || "null"); return p && Object.keys(p).length ? p : null; } catch (e) { return null; } }
  _nList() { if (!this._nl) { try { const l = JSON.parse(localStorage.getItem("quint_nl") || "[]"); this._nl = Array.isArray(l) ? l : []; } catch (e) { this._nl = []; } } return this._nl; }
  _nSave() { try { localStorage.setItem("quint_nl", JSON.stringify(this._nList().slice(0, 50))); } catch (e) {} }
  _nVis(id) { const sv = this._svcOf(id); return !sv || (this._svOk(sv) && !(this._c.hide || []).includes(id) && this._rmOk(this._roomOf(id))); }
  _nOpenEnt(id, n) {
    const d = id.split(".")[0], dc = n.attributes.device_class, sec = this._svcOf(id) === "security";
    if (d === "cover") return (sec || ["door", "garage", "gate", "window"].includes(dc)) && ["open", "opening"].includes(n.state);
    if (d === "binary_sensor") return (["door", "garage_door", "window", "opening"].includes(dc) || (sec && !["motion", "occupancy", "presence", "tamper", "smoke", "gas", "moisture", "carbon_monoxide"].includes(dc))) && n.state === "on";
    return false;
  }
  /* phone notifications: the server sends the alerts to the Home Assistant mobile app, so they arrive with no Intellect page open */
  _pushInfo() {
    if (!this._pi && !this._piBusy && this._h && this._h.callApi) {
      this._piBusy = true;
      this._h.callApi("GET", "quint/push").then((d) => { this._pi = { phones: (d && d.phones) || [], log: (d && d.log) || [] }; this._pushMerge(this._pi.log); }).catch(() => { this._pi = { phones: [], log: [], err: true }; })
        .finally(() => { this._piBusy = false; if (this._v.p === "settings") { this._last = null; this._draw(true); } });
    }
    return this._pi || { phones: [], log: [], loading: true };
  }
  /* what this screen can do: tells which setting of an app built around a WebView is missing */
  _devSec(sec, row) {
    const ok = (t) => `<span style="color:var(--ok);font-weight:600">${t}</span>`, no = (t) => `<span style="color:var(--bad);font-weight:600">${t}</span>`, mid = (t) => `<span style="color:var(--warn);font-weight:600">${t}</span>`;
    const app = this._isApp(), sw = (window.screen && window.screen.width) || 0, iw = window.innerWidth || 0;
    let st = false; try { localStorage.setItem("quint_t", "1"); st = localStorage.getItem("quint_t") === "1"; localStorage.removeItem("quint_t"); } catch (e) {}
    const ac = this._ac && this._ac.state, A = !!(window.AudioContext || window.webkitAudioContext);
    return sec("This device", "what this screen can do (useful for an app of your own)",
      row("Where it runs", app ? "inside an app (WebView)" : "in a normal browser", app ? mid("App") : ok("Browser")) +
      row("Page size", `page ${iw} px, screen ${sw} px` + (this._zoomed ? ". The app shows the page zoomed out: Intellect corrects it, and in your app turn off useWideViewPort and loadWithOverviewMode" : ""), this._zoomed ? mid("Zoomed out") : ok("OK")) +
      row("Storage", st ? "settings of this device are kept" : "turn on settings.domStorageEnabled in the app", st ? ok("OK") : no("Off")) +
      row("Sound", !A ? "this app has no audio engine" : ac === "running" ? "camera sound and the chime can play" : "starts after your first tap. If it stays off in an app of your own: settings.mediaPlaybackRequiresUserGesture = false", !A ? no("None") : ac === "running" ? ok("Ready") : mid("Waits for a tap")) +
      row("Test the sound", "plays the chime now", '<button class="sbtn" data-s="devsnd|1">Play</button>') +
      row("Camera sound method", "if the camera has no sound in this browser, try the other one. Automatic uses the page audio engine inside an app", ["auto", "std", "route"].map((m) => `<button class="sbtn${this._sndM() === m ? " pri2" : ""}" data-s="sndm|${m}">${m === "auto" ? "Automatic" : m === "std" ? "Video" : "Page audio"}</button>`).join(" ")) +
      row("Camera sound now", this._vInfo(), "") +
      row("Live video (WebRTC)", window.RTCPeerConnection ? "needed for the live camera and Talk" : "this app cannot play live video", window.RTCPeerConnection ? ok("OK") : no("Missing")) +
      row("Microphone", window.isSecureContext && navigator.mediaDevices && navigator.mediaDevices.getUserMedia ? "Talk can ask for the microphone. In your own app the WebChromeClient must grant it (onPermissionRequest)" : "needs https and a modern WebView", window.isSecureContext && navigator.mediaDevices && navigator.mediaDevices.getUserMedia ? ok("Possible") : no("Not possible")));
  }
  _pushSec(sec, row, tg) {
    const p = { on: false, targets: [], ...(this._c.push || {}) }, pi = this._pushInfo(); p.all = p.all === undefined ? !(p.targets || []).length : p.all === true;
    const names = pi.phones.map((n) => `<button class="sbtn ${p.targets.includes(n) ? "pri2" : ""}" data-s="push|t|${n}">${p.targets.includes(n) ? "✓ " : ""}${this._esc(n.replace(/^mobile_app_/, "").replace(/_/g, " "))}</button>`).join("");
    return sec("Phone notifications", "the same alerts on the Home Assistant mobile app, even when Intellect is closed",
      row("Send alerts to phones", "alarm, smoke, leaks, doorbell, doors left open, low batteries and Home Assistant messages, as chosen above (quiet hours apply; alarm and smoke alerts still ring)", tg(p.on, `data-s="push|on|${p.on ? 0 : 1}"`)) +
      (p.on ? row("Every phone", "every user's phone with the Home Assistant app gets the alerts, also phones added later. Turn off to choose phones", tg(p.all, `data-s="push|all|${p.all ? 0 : 1}"`)) +
        (p.all ? row("Phones found", pi.loading ? "looking for phones…" : pi.phones.length ? pi.phones.length + " phone" + (pi.phones.length > 1 ? "s" : "") + ": " + pi.phones.map((n) => n.replace(/^mobile_app_/, "").replace(/_/g, " ")).join(", ") : "No phone with the Home Assistant app was found. Install the app, sign in and allow notifications, then reload this page", "")
          : row("Which phones", pi.loading ? "looking for phones…" : pi.phones.length ? "every phone with the Home Assistant app that is signed in to this Home Assistant" : "No phone with the Home Assistant app was found. Install the app, sign in and allow notifications, then reload this page", `<div class="chks" style="display:flex;flex-wrap:wrap;gap:10px">${names}</div>`)) +
        row("Try it", "sends a test alert to " + (p.all ? "every phone" : "the phones you ticked") + ". It saves your settings first", `<button class="sbtn" data-s="pushtest|" ${p.all ? (pi.phones.length || pi.loading ? "" : "disabled") : p.targets.length ? "" : "disabled"}>Send to phones</button>`) : ""));
  }
  /* alerts the server sent while this screen was closed show up in the bell as well */
  _pushMerge(log) {
    if (!Array.isArray(log) || !log.length) return;
    let last = 0; try { last = +localStorage.getItem("quint_pushts") || 0; } catch (e) {}
    const l = this._nList(), have = new Set(l.map((x) => x.id)); let add = 0, newest = last;
    log.slice().reverse().forEach((x) => { if (x && x.t > last && !have.has(x.id)) { l.unshift({ id: x.id, type: x.type, title: x.title, msg: x.msg || "", t: x.t, crit: !!x.crit, read: false }); add++; } if (x && x.t > newest) newest = x.t; });
    l.sort((a, b) => b.t - a.t); this._nl = l.slice(0, 50);
    try { localStorage.setItem("quint_pushts", String(newest)); } catch (e) {}
    if (add) { this._nSave(); this._nBadge(); }
  }
  _ntfScan(h) {
    const S = h.states, prev = this._nS || (this._nS = {}), o2 = this._nOpen || (this._nOpen = {}), of = this._nOff || (this._nOff = {}), now = Date.now();
    if (!this._nInit) { this._nInit = true; this._nQuiet = now + 20000; }
    for (const id in S) {
      const n = S[id], o = prev[id]; if (n === o) continue; prev[id] = n;
      if (this._nOpenEnt(id, n)) { if (!o2[id]) o2[id] = { t: now, done: false }; } else delete o2[id];
      if (n.state === "unavailable") { if (!of[id]) of[id] = { t: now, done: false }; } else delete of[id];
      if (o && o.state !== n.state && now >= this._nQuiet) this._ntfChange(id, o, n);
    }
  }
  _ntfChange(id, o, n) {
    if (!this._nVis(id)) return;
    const d = id.split(".")[0], dc = n.attributes.device_class, nm = n.attributes.friendly_name || id, ns = n.state, os = o.state;
    if (d === "alarm_control_panel" && ns === "triggered") return this._notify({ type: "alarm", ent: id, title: "Alarm triggered", msg: nm, crit: true });
    if (d === "binary_sensor" && ns === "on" && os !== "on") {
      if (NT_SAFE[dc]) return this._notify({ type: "safety", ent: id, title: NT_SAFE[dc], msg: nm, crit: true });
      if (dc === "battery") return this._notify({ type: "battery", ent: id, title: "Low battery", msg: nm, day: true });
      if (["motion", "occupancy"].includes(dc)) return this._notify({ type: "motion", ent: id, title: "Motion detected", msg: nm });
    }
    if (d === "lock" && ns === "unlocked" && os === "locked") return this._notify({ type: "unlock", ent: id, title: "Door unlocked", msg: nm });
    if (d === "sensor" && dc === "battery") { const v = parseFloat(ns), ov = parseFloat(os); if (isFinite(v) && v < 15 && v >= 0 && !(isFinite(ov) && ov < 15)) this._notify({ type: "battery", ent: id, title: "Low battery", msg: nm + " · " + Math.round(v) + "%", day: true }); }
  }
  _ntfTick() {
    if (this._h && this._h.callApi && this._loaded && Date.now() - (this._pgt || 0) > 90000) { this._pgt = Date.now(); Promise.resolve(this._h.callApi("GET", "quint/push")).then((d) => this._pushMerge(d && d.log)).catch(() => {}); }
    if (!this._nInit && this._h && this._loaded) this._ntfScan(this._h);
    if (!this._nInit) return;
    const now = Date.now(), nt = this._ntf(), S = this._h.states;
    Object.entries(this._nOpen || {}).forEach(([id, x]) => { if (!x.done && now - x.t >= nt.mins * 60000 && S[id]) { x.done = true; if (this._nVis(id)) this._notify({ type: "open", ent: id, title: "Left open", msg: `${S[id].attributes.friendly_name || id} has been open for ${nt.mins} minutes` }); } });
    Object.entries(this._nOff || {}).forEach(([id, x]) => { if (!x.done && now - x.t >= 120000 && S[id] && S[id].state === "unavailable") { x.done = true; if (this._svcOf(id) && this._nVis(id) && now >= (this._nQuiet || 0)) this._notify({ type: "offline", ent: id, title: "Device offline", msg: `${S[id].attributes.friendly_name || id} is not answering` }); } });
  }
  _ntfSub() {
    const c = this._h && this._h.connection; if (!c || !c.subscribeMessage) return;
    if (this._nUnsub) this._nUnsub.then((u) => u()).catch(() => {});
    const seen = (this._nPn = new Set());
    this._nUnsub = Promise.resolve(c.subscribeMessage((m) => {
      const l = (m && m.notifications) || {};
      if (m && m.type === "current") { Object.keys(l).forEach((i) => seen.add(i)); return; }
      if (m && m.type === "added") Object.entries(l).forEach(([i, x]) => { if (seen.has(i)) return; seen.add(i); this._notify({ type: "ha", ent: "pn:" + i, title: (x && x.title) || "Home Assistant", msg: String((x && x.message) || "").replace(/[*_`#>]/g, "").slice(0, 200) }); });
    }, { type: "persistent_notification/subscribe" })).catch(() => () => {});
  }
  _inQuiet() { const q = this._c && this._c.quiet; if (!q || !q.on) return false; const h = new Date().getHours(), a = q.from == null ? 22 : +q.from, b = q.to == null ? 7 : +q.to; return a > b ? h >= a || h < b : h >= a && h < b; }
  _notify(n) {
    const nt = this._ntf(), now = Date.now();
    if (!n.force && (!nt.on || !nt.types[n.type])) return;
    const key = n.type + ":" + (n.ent || n.title);
    this._nK = this._nK || {};
    if (!n.force && this._nK[key] && now - this._nK[key] < (n.day ? 86400000 : 60000)) return;
    this._nK[key] = now;
    const it = { id: now.toString(36) + Math.random().toString(36).slice(2, 6), type: n.type, title: n.title, msg: n.msg || "", t: now, crit: !!n.crit, read: false };
    this._nList().unshift(it); this._nl = this._nList().slice(0, 50); this._nSave();
    if (this._inQuiet() && !(it.crit && (this._c.quiet || {}).crit !== false)) { this._nBadge(); return; }
    this._ntfBanner(it);
    if (it.crit && this._amb) this._ambHide();
    if (nt.sound === "beep") this._beep(it.crit);
    else if (nt.sound === "phone") this._sysNotify(it, key).then((ok) => { if (!ok && ["none", "insecure"].includes(this._sysState())) this._beep(it.crit); });   // this browser or app cannot show phone alerts: play the sound in the app
    this._nBadge();
  }
  // The phone itself decides how a system notification sounds: a silent phone, Do Not Disturb or a low volume are all respected.
  _sysState() { return !window.Notification ? "none" : window.isSecureContext === false ? "insecure" : Notification.permission; }
  async _sysNotify(it, key) {
    if (this._sysState() !== "granted") return false;
    const opt = { body: it.msg || "", tag: key || it.id, silent: false, requireInteraction: !!it.crit, vibrate: it.crit ? [200, 100, 200, 100, 200] : [150] };
    try { const reg = navigator.serviceWorker && navigator.serviceWorker.getRegistration ? await navigator.serviceWorker.getRegistration() : null; if (reg && reg.showNotification) { await reg.showNotification(it.title, opt); return true; } } catch (e) {}
    try { new Notification(it.title, opt); return true; } catch (e) {}
    return false;
  }
  _audioUnlock() {
    try {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      const ac = this._ac || (this._ac = new A());
      if (ac.state === "suspended") { const pr = ac.resume(); if (pr && pr.catch) pr.catch(() => {}); }
      if (!this._acOk) { const b = ac.createBuffer(1, 1, 22050), src = ac.createBufferSource(); src.buffer = b; src.connect(ac.destination); src.start(0); this._acOk = true; }
    } catch (e) {}
  }
  _beep(crit) {
    try {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      const ac = this._ac || (this._ac = new A());
      const play = () => {
        const notes = crit ? [[988, 0], [740, 0.3], [988, 0.6], [740, 0.9]] : [[880, 0], [1175, 0.2]];
        notes.forEach(([f, d]) => { const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + 0.02 + d; o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + (crit ? 0.26 : 0.4)); o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + (crit ? 0.28 : 0.42)); });
        try { if (navigator.vibrate) navigator.vibrate(crit ? [200, 100, 200, 100, 200] : [120]); } catch (e) {}
      };
      if (ac.state === "suspended") { const pr = ac.resume(); if (pr && pr.then) pr.then(play, () => {}); else play(); } else play();
    } catch (e) {}
  }
  _ntfBanner(it) {
    const R = this.shadowRoot; let box = R.getElementById("nbn");
    if (!box) { box = document.createElement("div"); box.id = "nbn"; box.className = "nbn"; R.appendChild(box); }
    const b = document.createElement("div"); b.className = "nb" + (it.crit ? " crit" : ""); b.dataset.ntf = "dismiss|" + it.id;
    b.innerHTML = `<b>${this._esc(it.title)}</b>${it.msg ? `<span>${this._esc(it.msg)}</span>` : ""}<small>${it.crit ? "Tap to dismiss" : "now"}</small>`;
    box.prepend(b); while (box.children.length > 4) box.lastChild.remove();
    if (!it.crit) setTimeout(() => b.remove(), 9000);
  }
  _nBadge() {
    const n = this._nList().filter((x) => !x.read).length, b = this.shadowRoot.querySelector(".nbell");
    if (!b) return;
    let d = b.querySelector(".nbd");
    if (!n) { if (d) d.remove(); return; }
    if (!d) { d = document.createElement("span"); d.className = "nbd"; b.appendChild(d); }
    d.textContent = n > 9 ? "9+" : String(n);
  }
  _ago(t) { const m = Math.floor((Date.now() - t) / 60000); return m < 1 ? "just now" : m < 60 ? m + " min ago" : m < 1440 ? Math.floor(m / 60) + " h ago" : new Date(t).toLocaleDateString(); }
  _ntfAct(v) {
    const i = v.indexOf("|"), a = i < 0 ? v : v.slice(0, i), id = i < 0 ? "" : v.slice(i + 1);
    if (a === "open") { this._nc = true; this.shadowRoot.querySelectorAll(".nb").forEach((x) => x.remove()); this._nList().forEach((x) => (x.read = true)); this._nSave(); return this._draw(true); }
    if (a === "close") { this._nc = false; return this._draw(true); }
    if (a === "bg") return;
    if (a === "dismiss") { const R = this.shadowRoot, b = Array.from(R.querySelectorAll(".nb")).find((x) => x.dataset.ntf === "dismiss|" + id); if (b) b.remove(); const x = this._nList().find((y) => y.id === id); if (x) { x.read = true; this._nSave(); } return this._nBadge(); }
    if (a === "del") { this._nl = this._nList().filter((x) => x.id !== id); this._nSave(); return this._draw(true); }
    if (a === "clear") { this._nl = []; this._nSave(); this.shadowRoot.querySelectorAll(".nb").forEach((x) => x.remove()); return this._draw(true); }
    if (a === "test") { this._notify({ type: "test", force: true, title: "Test notification", msg: "This is how notifications look on this device" }); return; }
    if (a === "settings") { this._nc = false; return this._nav("settings", { tab: "ntf" }); }
  }
  _ntfPanel() {
    if (!this._nc) return "";
    const E = (t) => this._esc(t), l = this._nList();
    const rows = l.length ? l.map((x) => `<div class="nli ${x.crit ? "crit" : ""}" data-id="n:${E(x.id)}"><i></i><div class="nlt"><b>${E(x.title)}</b>${x.msg ? `<span>${E(x.msg)}</span>` : ""}<small>${E(this._ago(x.t))}</small></div><button class="ib2" data-ntf="del|${E(x.id)}" title="Remove">✕</button></div>`).join("") : '<div class="hintx" style="padding:18px 4px">No notifications yet.</div>';
    return `<div class="ov" data-ntf="bg"><div class="dlg"><div class="shd"><span>Notifications</span><small>${l.length} recent</small></div><div class="nlist">${rows}</div><div class="btns" style="margin-top:16px"><button data-ntf="settings">Settings</button>${l.length ? '<button data-ntf="clear">Clear all</button>' : ""}<button class="pri" data-ntf="close">Done</button></div></div></div>`;
  }
  _scr() {
    const d = { awake: true, idle: "off", mins: 5, night: true, n1: 22, n2: 6 };
    let p = {}; try { p = JSON.parse(localStorage.getItem("quint_scr") || "{}") || {}; } catch (e) {}
    const o = { ...d, ...(this._c.scr || {}), ...p };
    o.awake = o.awake !== false; o.night = o.night !== false;
    o.idle = { a: "analog", b: "aurora", c: "night" }[o.idle] || o.idle; if (!["off", "aurora", "night", "analog", "frame", "home"].includes(o.idle)) o.idle = "off";
    o.mins = [1, 2, 5, 10, 30].includes(+o.mins) ? +o.mins : 5;
    o.n1 = Math.max(0, Math.min(23, Math.round(+o.n1))); if (isNaN(o.n1)) o.n1 = 22;
    o.n2 = Math.max(0, Math.min(23, Math.round(+o.n2))); if (isNaN(o.n2)) o.n2 = 6;
    return o;
  }
  _scr0() { const o = { awake: true, idle: "off", mins: 5, night: true, n1: 22, n2: 6, ...(this._c.scr || {}) }; o.awake = o.awake !== false; o.night = o.night !== false; return o; }
  _scrPers() { try { const p = JSON.parse(localStorage.getItem("quint_scr") || "null"); return p && Object.keys(p).length ? p : null; } catch (e) { return null; } }
  async _wake() {
    if (!this._scr().awake || document.hidden) return this._wakeOff();
    if (navigator.wakeLock && navigator.wakeLock.request) {
      if (this._wl) return;
      try { const wl = await navigator.wakeLock.request("screen"); this._wl = wl; if (wl.addEventListener) wl.addEventListener("release", () => { if (this._wl === wl) this._wl = null; }); return; } catch (e) {}
    }
    this._nsOn();
  }
  _keepAwake() {
    const sc = this._scr(), on = !!this._wl || (this._nsv && !this._nsv.paused);
    if (sc.awake && !on && Date.now() - (this._wkT || 0) > 20000) { this._wkT = Date.now(); this._wake(); }
    else if (!sc.awake && on) this._wakeOff();
  }
  _wakeOff() { if (this._wl) { try { this._wl.release(); } catch (e) {} this._wl = null; } if (this._nsv) { try { this._nsv.pause(); } catch (e) {} } }
  _nsOn() {
    if (!this._nsv) {
      const cv = document.createElement("canvas"); cv.width = 16; cv.height = 16;
      const x = cv.getContext && cv.getContext("2d"); if (!x || !cv.captureStream) return;
      let t = 0; this._nsi = setInterval(() => { x.fillStyle = ++t % 2 ? "#010101" : "#000"; x.fillRect(0, 0, 16, 16); }, 400);
      const v = document.createElement("video"); v.muted = true; v.loop = true; v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
      v.style.cssText = "position:fixed;left:0;top:0;width:2px;height:2px;opacity:.02;pointer-events:none";
      try { v.srcObject = cv.captureStream(2); } catch (e) { return; }
      this.shadowRoot.appendChild(v); this._nsv = v;
    }
    const pr = this._nsv.play(); if (pr && pr.catch) pr.catch(() => { this._nsNeed = true; });
  }
  _act() { this._lastAct = Date.now(); if (this._nsNeed) { this._nsNeed = false; this._nsOn(); } }
  _inNight(sc) { const h = new Date().getHours(); return sc.n1 > sc.n2 ? h >= sc.n1 || h < sc.n2 : h >= sc.n1 && h < sc.n2; }
  _ambStyle(sc) { if (sc.idle === "off") return ""; if (sc.idle === "night") return "night"; return sc.night && this._inNight(sc) ? "night" : sc.idle; }
  _ambTick() {
    if (!this._h || !this._loaded) return;
    if (this._amb && this._amb.pv) {   // a preview from Settings: closes on touch, or after half a minute
      if ((this._lastAct || 0) > this._amb.t || document.hidden || Date.now() - this._amb.t > 30000) return this._ambHide();
      return this._ambDraw(this._amb.st0, true);
    }
    const ha = +(this._c.homeAfter || 0);
    if (ha > 0 && this._v.p !== "home" && this._v.p !== "settings" && !this._amb && !this._cam && !this._dlg && !this._nc && !this._more && !this._pers && !this._sd && !this._mv && !this._hold && Date.now() - (this._lastAct || 0) >= ha * 60000) { this._lastAct = Date.now(); this._nav("home"); }
    const sc = this._scr(), st = this._ambStyle(sc);
    const busy = this._cam || this._dlg || this._nc || this._mv || this._hold || (this._v && this._v.p === "settings") || document.hidden || this._icList().some((x) => this._ringing(x));
    if (this._amb) {
      if (!st || busy || (this._lastAct || 0) > this._amb.t) return this._ambHide();
      return this._ambDraw(st);
    }
    if (!st || busy) return;
    if (Date.now() - (this._lastAct || 0) >= sc.mins * 60000) this._ambShow(st);
  }
  _ambShow(st, pv) {
    const d = document.createElement("div"); d.id = "amo"; d.className = "amo " + st;
    d.addEventListener("pointerdown", (e) => { e.stopPropagation(); this._lastAct = Date.now(); }, true);
    d.addEventListener("click", (e) => { e.stopPropagation(); e.preventDefault(); this._ambHide(); });
    this.shadowRoot.appendChild(d); this._amb = { el: d, t: Date.now(), st: "", fg: "", pv: !!pv, st0: st };
    this._ambDraw(st, pv);
  }
  _ambHide() { const a = this._amb; this._amb = null; this._lastAct = Date.now(); if (a && a.el) a.el.remove(); }
  _ambDraw(st, pv) {
    const a = this._amb, [bg, fg] = this._ambParts(st, pv);
    if (a.st !== st) { a.st = st; a.fg = ""; a.el.className = "amo " + st; a.el.innerHTML = bg + '<div class="amfg"></div>'; }
    if (a.fg !== fg) { a.fg = fg; a.el.querySelector(".amfg").innerHTML = fg.replaceAll("@@C@@", this._clockHtml()); }
    this._tickClock();
  }
  _ambPrev(st) { const [bg, fg] = this._ambParts(st, true); return `<div class="amo pv ${st}" data-ks="1">${bg}<div class="amfg">${fg}</div></div>`; }
  _fitPrev() {
    const R = this.shadowRoot; if (!R) return;
    R.querySelectorAll(".svp .amo.pv").forEach((e) => { const w = e.parentNode.clientWidth; if (w > 0) { const v = `scale(${(w / 1280).toFixed(4)})`; if (e.style.transform !== v) e.style.transform = v; } });
  }
  _ambNtf(pv) {
    const E = (t) => this._esc(t), phone = this.getAttribute("data-dev") === "phone", l = this._nList().filter((x) => !x.read);
    let it = l.slice(0, phone ? 2 : 3), n = l.length;
    if (!it.length && pv) { it = [{ title: "Front gate left open", msg: "Open for 5 minutes" }, { title: "Motion detected", msg: "Garden camera" }]; n = 2; }
    if (!it.length) return "";
    return `<div class="anf"><div class="anh">${n} new notification${n === 1 ? "" : "s"}</div>${it.map((x) => `<div class="anc ${x.crit ? "crit" : ""}"><i></i><div><b>${E(x.title)}</b>${x.msg ? `<span>${E(x.msg)}</span>` : ""}</div></div>`).join("")}${n > it.length ? `<div class="anh">+ ${n - it.length} more</div>` : ""}</div>`;
  }
  _ambFacts() {
    const H = this._h.states, E = (t) => this._esc(t), out = [];
    const card = (ic, lab, val, sub, tone) => out.push(`<div class="afc ${tone || ""}"><div class="afi">${ic}</div><div class="aft"><small>${E(lab)}</small><b>${E(val)}</b>${sub ? `<span>${E(sub)}</span>` : ""}</div></div>`);
    const sids = this._tileIds("security");
    if (sids.length) {
      const trig = sids.some((i) => this._sec(i)[1] === "b"), open = sids.filter((i) => !i.startsWith("alarm_control_panel.") && this._sec(i)[1] === "w"), al = sids.find((i) => i.startsWith("alarm_control_panel."));
      const alt = al ? this._sec(al)[0] : "";
      if (trig) card(SHIELD_I, "Security", "Alarm triggered", alt, "bad");
      else if (open.length) card(SHIELD_I, "Security", open.length === 1 ? this._nm(open[0]) + " " + this._sec(open[0])[0].toLowerCase() : open.length + " open", alt, "warn");
      else card(SHIELD_I, "Security", "All secure", alt || "Doors and gates closed", "ok");
    }
    const lt = this._ents("lights");
    if (lt.length) { const n = lt.filter((i) => H[i].state === "on").length; card(SV.lights.i, "Lighting", n ? n + " on" : "All off", `of ${lt.length} lights`, n ? "on" : ""); }
    const cl = this._ents("climate").find((i) => H[i].attributes.current_temperature != null);
    if (cl) { const a = H[cl].attributes; card(SV.climate.i, this._nm(cl), this._fmt(a.current_temperature) + "°", [a.temperature != null && !["off", "unavailable"].includes(H[cl].state) ? "set to " + this._fmt(a.temperature) + "°" : "", a.current_humidity != null ? a.current_humidity + "% humidity" : ""].filter(Boolean).join(" · ")); }
    const md = this._ents("media").find((i) => H[i].state === "playing");
    if (md) { const a = H[md].attributes; card(SV.media.i, "Now playing", a.media_title || this._nm(md), [a.media_artist, this._nm(md)].filter(Boolean).join(" · "), "on"); }
    const cams = this._ents("cameras");
    if (cams.length) { const mo = Object.keys(H).some((i) => i.startsWith("binary_sensor.") && H[i].state === "on" && ["motion", "occupancy"].includes(H[i].attributes.device_class)); card(VIDEO_I, "Cameras", mo ? "Motion seen" : "No motion", `${cams.length} camera${cams.length > 1 ? "s" : ""}`, mo ? "warn" : ""); }
    return out.slice(0, 5).join("");
  }
  _ambStatus() {
    const H = this._h.states, E = (t) => this._esc(t), out = [], ids = this._tileIds("security");
    if (ids.length) {
      const trig = ids.some((i) => this._sec(i)[1] === "b"), open = ids.filter((i) => !i.startsWith("alarm_control_panel.") && this._sec(i)[1] === "w");
      if (trig) out.push(`<span class="amc bad"><i></i>Alarm triggered</span>`);
      else if (open.length) out.push(`<span class="amc warn"><i></i>${open.length === 1 ? E(this._nm(open[0]) + " " + this._sec(open[0])[0].toLowerCase()) : open.length + " open"}</span>`);
      else out.push(`<span class="amc"><i></i>All gates and doors closed</span>`);
    }
    const n = this._ents("cameras").length;
    if (n) { const mo = Object.keys(H).some((i) => i.startsWith("binary_sensor.") && H[i].state === "on" && ["motion", "occupancy"].includes(H[i].attributes.device_class)); out.push(`<span class="amc ${mo ? "warn" : ""}"><i></i>${n} camera${n > 1 ? "s" : ""} · ${mo ? "motion" : "no motion"}</span>`); }
    return out.join("");
  }
  _stars() {
    if (this._starH) return this._starH;
    let r = 7, h = ""; const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 52; i++) h += `<i class="${i % 5 === 0 ? "s2" : ""}" style="left:${(rnd() * 100).toFixed(1)}%;top:${(rnd() * 78).toFixed(1)}%;animation-delay:-${(rnd() * 6).toFixed(1)}s"></i>`;
    return (this._starH = `<div class="sk">${h}</div>`);
  }
  _ambParts(st, pv) {
    const E = (t) => this._esc(t), c = this._c, wx = c.noWeather ? null : this._wx(), L = this._h.locale, lang = (L && L.language) || undefined, now = new Date();
    const brand = E(c.title || this._title || "Intellect"), cr = this._credit(), hr = now.getHours();
    const dl = now.toLocaleDateString(lang, { weekday: "long", day: "numeric", month: "long" }), ds = now.toLocaleDateString(lang, { weekday: "short", day: "numeric", month: "short" }).toUpperCase().replace(/,/g, "");
    const g = hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";
    const wshort = wx ? wx.t.split(" · ").slice(0, 2).join(" · ") : "";
    const top = `<div class="ab tl">${brand}</div>${wx ? `<div class="awt">${wx.ic}<span>${wshort}</span></div>` : ""}`;
    const foot = `${this._ambNtf(pv)}${pv ? "" : `<span class="atw">Tap to wake${cr ? " · " + cr : ""}</span>`}`;
    const chips = `<div class="ach">${this._ambStatus()}</div>`;
    if (st === "aurora") return ['<i class="bl b1"></i><i class="bl b2"></i><i class="bl b3"></i>', `${top}<div class="acn"><div class="clk2 big" data-clk="d">@@C@@</div><div class="ad">${E(dl)}</div><div class="ag">${g}</div>${chips}</div>${foot}`];
    if (st === "night") return [`${this._stars()}<i class="moon"></i>`, `<div class="nmid"><div class="clk2 big" data-clk="d">@@C@@</div><div class="ad3">${E(ds)}</div></div>${foot}`];
    if (st === "analog") return ["", `${top}<div class="acn">${this._clockBlock("am", "analog")}<div class="ad">${E(dl)}</div>${chips}</div>${foot}`];
    if (st === "home") {
      const f = this._ambFacts();
      return ['<div class="fb"></div><div class="fs"></div>', `${top}<div class="hmid"><div class="clk2 big" data-clk="d">@@C@@</div><div class="ag">${g}</div><div class="ad">${E(dl)}</div></div><div class="afg">${f}</div>${foot}`];
    }
    return ['<div class="fb"></div><div class="fs"></div>', `${top}<div class="fmid"><div class="clk2 big" data-clk="d">@@C@@</div><div class="ag">${g}</div><div class="ad">${E(dl)}</div>${chips}</div>${foot}`];
  }
  _clockBlock(where, force) {
    if ((force || this._clockStyle()) === "analog") {
      let t = "";
      for (let i = 0; i < 60; i++) { const a = (i * 6 * Math.PI) / 180, mj = i % 5 === 0, r1 = mj ? 82 : 88, r2 = 94; t += `<line x1="${(100 + r1 * Math.sin(a)).toFixed(1)}" y1="${(100 - r1 * Math.cos(a)).toFixed(1)}" x2="${(100 + r2 * Math.sin(a)).toFixed(1)}" y2="${(100 - r2 * Math.cos(a)).toFixed(1)}" class="${mj ? "tm5" : "tm1"}"/>`; }
      let n = ""; for (let i = 1; i <= 12; i++) { const a = (i * 30 * Math.PI) / 180; n += `<text x="${(100 + 68 * Math.sin(a)).toFixed(1)}" y="${(100 - 68 * Math.cos(a) + 6).toFixed(1)}" text-anchor="middle">${i}</text>`; }
      const hand = (c, y1, y2) => `<g class="${c}" data-ks="1" style="transform:rotate(0deg)"><line x1="100" y1="${y1}" x2="100" y2="${y2}"/></g>`;
      return `<div class="aclk ${where}" data-clk="a"><svg viewBox="0 0 200 200" role="img" aria-label="Clock"><circle cx="100" cy="100" r="97" class="fc"/>${t}${n}${hand("ahh", 112, 54)}${hand("amh", 116, 30)}${hand("ash", 122, 20)}<circle cx="100" cy="100" r="5" class="cd"/></svg></div>`;
    }
    return `<div class="${where === "left" ? "clk" : "clk2"}" data-clk="d">@@C@@</div>`;
  }
  _tickClock() {
    const R = this.shadowRoot; if (!R) return;
    const d = new Date(), sec = d.getSeconds(), mi = d.getMinutes() + sec / 60, hr = (d.getHours() % 12) + mi / 60;
    R.querySelectorAll('[data-clk="a"]').forEach((el) => {
      const set = (c, deg) => { const g = el.querySelector("." + c); if (g) { const v = `rotate(${deg.toFixed(2)}deg)`; if (g.style.transform !== v) g.style.transform = v; } };
      set("ahh", hr * 30); set("amh", mi * 6); set("ash", sec * 6);
    });
    this._fitPrev();
    const h = this._clockHtml(); R.querySelectorAll('[data-clk="d"]').forEach((el) => { if (el.innerHTML !== h) el.innerHTML = h; });
  }
  _clockHtml() {
    const L = this._h && this._h.locale, f = L && L.time_format, o = { hour: "2-digit", minute: "2-digit" };
    if (f === "24") o.hourCycle = "h23"; else if (f === "12") o.hour12 = true;
    let p; try { p = new Intl.DateTimeFormat((L && L.language) || undefined, o).formatToParts(new Date()); } catch (e) { p = new Intl.DateTimeFormat(undefined, o).formatToParts(new Date()); }
    const main = p.filter((x) => x.type !== "dayPeriod").map((x) => x.value).join("").trim(), dp = p.find((x) => x.type === "dayPeriod");
    return this._esc(main) + (dp ? `<small>${this._esc(dp.value)}</small>` : "");
  }
  _fmt(n) { const v = Math.round(+n * 10) / 10; return Number.isInteger(v) ? String(v) : v.toFixed(1); }
  _sw(on, act, ids) { return `<button class="sw ${on ? "on" : ""}" data-act="${act}" data-e="${ids.join(",")}"></button>`; }
  _wx() {
    const S = this._h.states, id = Object.keys(S).find((i) => i.startsWith("weather."));
    if (!id) return null;
    const s = S[id], a = s.attributes;
    if (a.temperature == null) return null;
    const cond = WX[s.state] || String(s.state).replace(/[-_]/g, " "), ic = s.state === "sunny" ? SUN_I : s.state === "clear-night" ? MOON_I : CLOUD_I;
    let t = `${this._fmt(a.temperature)}° · ${cond}`;
    const sun = S["sun.sun"];
    if (sun) { const below = sun.state === "below_horizon", iso = below ? sun.attributes.next_rising : sun.attributes.next_setting; if (iso && !isNaN(Date.parse(iso))) t += ` · ${below ? "Sunrise" : "Sunset"} ${this._clock(new Date(iso))}`; }
    return { ic, t: this._esc(t), s: this._esc(`${Math.round(a.temperature)}° ${cond.toLowerCase()}`) };
  }
  _sec(i) {
    const s = this._h.states[i], d = i.split(".")[0], dc = s.attributes.device_class, v = s.state, cap = (x) => x.charAt(0).toUpperCase() + x.slice(1).replace(/_/g, " ");
    if (v === "unavailable" || v === "unknown") return ["Unavailable", ""];
    if (d === "alarm_control_panel") { const M = { disarmed: "Disarmed", armed_home: "Armed, home", armed_away: "Armed, away", armed_night: "Armed, night", armed_vacation: "Armed, vacation", armed_custom_bypass: "Armed, custom", arming: "Arming…", pending: "Pending", disarming: "Disarming…", triggered: "Triggered" }; return [M[v] || cap(v), v === "triggered" ? "b" : ""]; }
    if (d === "lock") return v === "locked" ? ["Locked", ""] : [cap(v), "w"];
    if (d === "cover") return v === "closed" ? ["Closed", ""] : [cap(v), "w"];
    if (["motion", "occupancy", "presence"].includes(dc)) return [v === "on" ? "Detected" : "Clear", ""];
    if (dc === "tamper") return v === "on" ? ["Tampered", "w"] : ["OK", ""];
    if (["smoke", "gas", "carbon_monoxide", "safety", "heat", "moisture"].includes(dc)) return v === "on" ? ["Detected", "b"] : ["Clear", ""];
    return v === "on" ? ["Open", "w"] : ["Closed", ""];
  }
  /* ---------- tiles, intercom, scenes ---------- */
  _groups(svc, ids) {
    const list = ids || this._ents(svc), set = new Set(list), out = [], seen = new Set();
    this._rooms().forEach((r) => { const g = list.filter((i) => this._roomOf(i) === r.id); if (g.length) out.push({ id: r.id, name: r.name, ids: g }); g.forEach((i) => seen.add(i)); });
    const rest = list.filter((i) => !seen.has(i) && set.has(i));
    if (rest.length) { if (!out.length) rest.forEach((i) => out.push({ id: i, name: this._nm(i), ids: [i] })); else out.push({ id: "other", name: "Other lights", ids: rest }); }
    return out;
  }
  _tileIds(svc) {
    const sel = (this._c.tiles || {})[svc], all = this._ents(svc), icc = this._ics().map((x) => x.camera);
    if (Array.isArray(sel)) return all.filter((i) => sel.includes(i));
    return svc === "cameras" ? all.filter((i) => !icc.includes(i)).slice(0, 2) : all;
  }
  _autoIds() { const H = this._h.states; return (this._c.autos || []).filter((i) => H[i]); }
  _autoRow(id, edit) {
    const s = this._h.states[id], E = (t) => this._esc(t), d = id.split(".")[0], on = s.state === "on", mg = edit && d === "automation" && s.attributes.id ? `<button class="rb2 runb" data-ab="edit:${E(id)}" title="Edit">✎</button><button class="rb2 runb" data-ab="del:${E(id)}" title="Delete">🗑</button>` : "";
    const run = `<button class="rb2 runb" data-act="${d === "script" ? "script.turn_on" : "automation.trigger"}" data-e="${E(id)}" title="Run now">▶</button>`;
    const last = d === "automation" && s.attributes.last_triggered ? new Date(s.attributes.last_triggered).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "";
    return `<div class="aur" data-id="au:${E(id)}"><div class="grow"><div class="nm2">${E(this._nm(id))}</div><div class="lbl">${d === "script" ? (on ? "Running" : "Script") : last ? "Last run " + E(last) : "Never run"}</div></div>${mg}${run}${d === "automation" ? this._sw(on, "automation.toggle", [id]) : ""}</div>`;
  }
  _autoCard(big) {
    const ids = this._autoIds(), E = (t) => this._esc(t), shown = big ? ids : ids.slice(0, 6), onN = ids.filter((i) => this._h.states[i].state === "on" && i.startsWith("automation.")).length, nA = ids.filter((i) => i.startsWith("automation.")).length;
    return `<div class="bc" data-id="b:automations"><div class="bh" ${this._tileGo("automations")}><span>${E(SV.automations.n)}</span><span class="bs">${nA ? onN + " of " + nA + " on" : ids.length + " scripts"}</span></div><div class="aul">${shown.map((i) => this._autoRow(i, big && this._admin())).join("")}${big && !shown.length ? '<div class="lbl" style="padding:10px 0">No automations chosen yet. Create one with the button above, or choose existing ones in Settings, Automations.</div>' : ""}</div>${!big && ids.length > 6 ? `<div class="lbl" ${this._tileGo("automations")} style="cursor:pointer;margin-top:10px">+ ${ids.length - 6} more ›</div>` : ""}</div>`;
  }
  _autoPage() { return `${this._top()}<h1>${SV.automations.i} ${this._esc(SV.automations.n)}</h1>${this._admin() ? `<div class="btns" style="justify-content:flex-start;margin:4px 0 0"><button class="pri" data-ab="open" style="flex:none;padding:11px 22px">＋ New automation</button></div>` : ""}<div style="max-width:780px;margin-top:10px">${this._autoCard(true)}</div>`; }

  /* ---- Automation builder: creates a real Home Assistant automation with the same call the HA editor uses (admin only) ---- */
  _abKinds() {
    return {
      trig: [["state", "State change"], ["time", "At a time"], ["sun", "Sunrise or sunset"], ["num", "Number goes above or below"], ["start", "Home Assistant starts"]],
      cond: [["state", "Entity is in a state"], ["time", "Time of day or weekday"], ["num", "Number is above or below"], ["sun", "Sun is up or down"]],
      act: [["on", "Turn on"], ["off", "Turn off"], ["toggle", "Toggle"], ["light", "Light with brightness"], ["cover", "Shade or cover"], ["climate", "Set temperature"], ["lock", "Lock or unlock"], ["scene", "Run a scene or script"], ["notify", "Send a notification"], ["delay", "Wait"], ["service", "Any Home Assistant service"]],
    };
  }
  _abDef(kind, t) {
    const D = { trig: { time: { at: "07:00" }, sun: { ev: "sunset", off: 0 } }, cond: { time: { wd: [] }, sun: { sun: "above_horizon" } }, act: { cover: { cmd: "open" }, lock: { cmd: "lock" }, delay: { sec: 5 }, light: { pct: 100 }, climate: { temp: 21 } } };
    return { t, ...((D[kind] || {})[t] || {}) };
  }
  _abNew() { this._ab = { id: "", name: "", mode: "single", trig: [{ t: "state" }], cond: [], act: [{ t: "on" }], err: "" }; this._last = null; this._draw(true); }
  _abSync() {
    const X = this._ab; if (!X) return;
    this.shadowRoot.querySelectorAll("[data-abf]").forEach((el) => {
      const p = el.dataset.abf.split("."), v = el.tagName === "TEXTAREA" ? el.value : String(el.value).replace(/[<>{}]/g, "");
      if (p.length === 1) X[p[0]] = v; else if (X[p[0]] && X[p[0]][+p[1]]) X[p[0]][+p[1]][p[2]] = v;
    });
  }
  _abBuild() {
    const X = this._ab, S = this._h.states, pad = (n) => String(n).padStart(2, "0");
    const ent = (v) => { v = String(v || "").trim().toLowerCase(); return S[v] ? v : null; }, num = (v) => (v === "" || v == null || isNaN(+v) ? null : +v), hms = (v) => (/^\d{1,2}:\d{2}(:\d{2})?$/.test(String(v || "")) ? (String(v).length <= 5 ? v + ":00" : v) : null);
    const name = String(X.name || "").trim(); if (!name) return { err: "Give the automation a name" };
    if (!X.trig.length) return { err: "Add at least one trigger under When" };
    if (!X.act.length) return { err: "Add at least one action under Do" };
    const tr = [], co = [], ac = [], NEED = "pick an entity from the list";
    for (const [i, b] of X.trig.entries()) {
      const n = "When " + (i + 1) + ": ";
      if (b.t === "state") { const e = ent(b.entity); if (!e) return { err: n + NEED }; const o = { platform: "state", entity_id: e }; if (b.from) o.from = String(b.from).trim(); if (b.to) o.to = String(b.to).trim(); const f = num(b.for); if (f > 0) o.for = { seconds: Math.round(f) }; tr.push(o); }
      else if (b.t === "time") { const a = hms(b.at); if (!a) return { err: n + "set the time" }; tr.push({ platform: "time", at: a }); }
      else if (b.t === "sun") { const m = Math.round(num(b.off) || 0), o = { platform: "sun", event: b.ev === "sunrise" ? "sunrise" : "sunset" }; if (m) o.offset = (m < 0 ? "-" : "") + pad(Math.floor(Math.abs(m) / 60)) + ":" + pad(Math.abs(m) % 60) + ":00"; tr.push(o); }
      else if (b.t === "num") { const e = ent(b.entity), a = num(b.above), c = num(b.below); if (!e) return { err: n + NEED }; if (a == null && c == null) return { err: n + "set above, below or both" }; const o = { platform: "numeric_state", entity_id: e }; if (a != null) o.above = a; if (c != null) o.below = c; tr.push(o); }
      else if (b.t === "start") tr.push({ platform: "homeassistant", event: "start" });
    }
    for (const [i, b] of X.cond.entries()) {
      const n = "Only if " + (i + 1) + ": ";
      if (b.t === "state") { const e = ent(b.entity); if (!e) return { err: n + NEED }; if (!String(b.state || "").trim()) return { err: n + "type the state, for example on or home" }; co.push({ condition: "state", entity_id: e, state: String(b.state).trim() }); }
      else if (b.t === "time") { const a = b.after ? hms(b.after) : null, c = b.before ? hms(b.before) : null, w = Array.isArray(b.wd) ? b.wd : []; if (!a && !c && !w.length) return { err: n + "set a time or pick weekdays" }; const o = { condition: "time" }; if (a) o.after = a; if (c) o.before = c; if (w.length) o.weekday = w; co.push(o); }
      else if (b.t === "num") { const e = ent(b.entity), a = num(b.above), c = num(b.below); if (!e) return { err: n + NEED }; if (a == null && c == null) return { err: n + "set above, below or both" }; const o = { condition: "numeric_state", entity_id: e }; if (a != null) o.above = a; if (c != null) o.below = c; co.push(o); }
      else if (b.t === "sun") co.push({ condition: "state", entity_id: "sun.sun", state: b.sun === "below_horizon" ? "below_horizon" : "above_horizon" });
    }
    for (const [i, b] of X.act.entries()) {
      const n = "Do " + (i + 1) + ": ", e = ent(b.entity);
      if (["on", "off", "toggle"].includes(b.t)) { if (!e) return { err: n + NEED }; ac.push({ service: b.t === "toggle" ? "homeassistant.toggle" : "homeassistant.turn_" + b.t, target: { entity_id: e } }); }
      else if (b.t === "light") { if (!e) return { err: n + NEED }; const q = num(b.pct), o = { service: "light.turn_on", target: { entity_id: e } }; if (q != null) o.data = { brightness_pct: Math.max(1, Math.min(100, Math.round(q))) }; ac.push(o); }
      else if (b.t === "cover") { if (!e) return { err: n + NEED }; if (b.cmd === "pos") { const q = num(b.pos); if (q == null) return { err: n + "set the position in %" }; ac.push({ service: "cover.set_cover_position", target: { entity_id: e }, data: { position: Math.max(0, Math.min(100, Math.round(q))) } }); } else ac.push({ service: "cover." + (b.cmd === "close" ? "close_cover" : b.cmd === "stop" ? "stop_cover" : "open_cover"), target: { entity_id: e } }); }
      else if (b.t === "climate") { if (!e) return { err: n + NEED }; const q = num(b.temp); if (q == null) return { err: n + "set the temperature" }; ac.push({ service: "climate.set_temperature", target: { entity_id: e }, data: { temperature: q } }); }
      else if (b.t === "lock") { if (!e) return { err: n + NEED }; ac.push({ service: b.cmd === "unlock" ? "lock.unlock" : "lock.lock", target: { entity_id: e } }); }
      else if (b.t === "scene") { if (!e) return { err: n + NEED }; ac.push({ service: e.startsWith("script.") ? "script.turn_on" : "scene.turn_on", target: { entity_id: e } }); }
      else if (b.t === "notify") { const sv = String(b.svc || "").trim().toLowerCase(); if (!/^notify\.[a-z0-9_]+$/.test(sv)) return { err: n + "pick the notify service, for example notify.mobile_app_phone" }; if (!String(b.msg || "").trim()) return { err: n + "type the message" }; const o = { service: sv, data: { message: String(b.msg).trim() } }; if (String(b.title || "").trim()) o.data.title = String(b.title).trim(); ac.push(o); }
      else if (b.t === "delay") { const q = num(b.sec); if (!(q > 0)) return { err: n + "set the seconds to wait" }; ac.push({ delay: { hours: Math.floor(q / 3600), minutes: Math.floor((q % 3600) / 60), seconds: Math.round(q % 60) } }); }
      else if (b.t === "service") {
        const sv = String(b.svc || "").trim().toLowerCase(); if (!/^[a-z_]+\.[a-z0-9_]+$/.test(sv)) return { err: n + "write the service as domain.service, for example light.turn_on" };
        const o = { service: sv }; if (String(b.entity || "").trim()) { if (!e) return { err: n + NEED }; o.target = { entity_id: e }; }
        if (String(b.data || "").trim()) { try { const j = JSON.parse(b.data); if (!j || typeof j !== "object" || Array.isArray(j)) throw 0; o.data = j; } catch (_) { return { err: n + "the data must be JSON, for example {\"brightness\": 120}" }; } }
        ac.push(o);
      }
    }
    const mode = ["single", "restart", "queued", "parallel"].includes(X.mode) ? X.mode : "single";
    return { cfg: { alias: name, description: "Created in Intellect", mode, trigger: tr, condition: co, action: ac, variables: { quint: { v: 1, name, mode, trig: X.trig, cond: X.cond, act: X.act } } } };
  }
  async _abKey(k) {
    if (!this._admin()) return;
    const [a, x, y] = k.split(":");
    if (a === "open") return this._abNew();
    if (a === "edit") return this._abEdit(x);
    if (a === "del") return this._abDel(x);
    const X = this._ab; if (!X) return;
    this._abSync();
    if (a === "x") { this._ab = null; this._last = null; return this._draw(true); }
    if (a === "at" || a === "ac" || a === "aa") { const L = a === "at" ? "trig" : a === "ac" ? "cond" : "act"; X[L].push(this._abDef(L, x)); }
    else if (a === "rt" || a === "rc" || a === "ra") { const L = a === "rt" ? "trig" : a === "rc" ? "cond" : "act"; X[L].splice(+x, 1); }
    else if (a === "wd") { const b = X.cond[+x]; if (b) { const w = new Set(b.wd || []); w.has(y) ? w.delete(y) : w.add(y); b.wd = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"].filter((d) => w.has(d)); } }
    else if (a === "ok") return this._abSave();
    X.err = ""; this._last = null; this._draw(true);
  }
  async _abSave() {
    const X = this._ab, r = this._abBuild(), er = (m) => { X.err = m; X.busy = false; this._last = null; this._draw(true); };
    if (r.err) return er(r.err);
    if (X.busy) return; X.busy = true;
    const id = X.id || String(Date.now());
    try { await this._h.callApi("POST", "config/automation/config/" + id, r.cfg); await this._cs("automation", "reload"); }
    catch (e) { return er("Home Assistant did not accept it: " + this._err(e, "the automation editor is not available (the config integration)")); }
    let eid = null; for (let n = 0; n < 24 && !eid; n++) { eid = Object.keys(this._h.states).find((i) => i.startsWith("automation.") && this._h.states[i].attributes.id === id); if (!eid) await new Promise((f) => setTimeout(f, 250)); }
    if (eid && !(this._c.autos || []).includes(eid)) { this._c.autos = [...(this._c.autos || []), eid]; this._save(); }
    this._ab = null; this._toast(X.id ? "Automation saved" : "Automation created" + (eid ? "" : ", it appears once Home Assistant has loaded it")); this._last = null; this._draw(true);
  }
  async _abEdit(eid) {
    const st = this._h.states[eid], id = st && st.attributes.id; if (!id) return this._toast("This automation has no id, edit it in Home Assistant");
    let cfg; try { cfg = await this._h.callApi("GET", "config/automation/config/" + id); } catch (e) { return this._toast("Could not read it: " + this._err(e, "not available")); }
    const m = cfg && cfg.variables && cfg.variables.quint;
    if (!m || !Array.isArray(m.act)) return this._toast("This automation was not made in Intellect. Edit it in Home Assistant");
    this._ab = { id, name: m.name || cfg.alias || "", mode: m.mode || "single", trig: structuredClone(m.trig || []), cond: structuredClone(m.cond || []), act: structuredClone(m.act || []), err: "" }; this._last = null; this._draw(true);
  }
  async _abDel(eid) {
    const st = this._h.states[eid], id = st && st.attributes.id; if (!id) return;
    if (!confirm('Delete the automation "' + this._nm(eid) + '"? This removes it from Home Assistant.')) return;
    try { await this._h.callApi("DELETE", "config/automation/config/" + id); await this._cs("automation", "reload"); }
    catch (e) { return this._toast("Could not delete it: " + this._err(e, "not available")); }
    this._c.autos = (this._c.autos || []).filter((i) => i !== eid); this._save(); this._toast("Automation deleted"); this._last = null; this._draw(true);
  }
  _abDlg() {
    const X = this._ab; if (!X || !this._admin()) return "";
    const E = (t) => this._esc(t), S = this._h.states, K = this._abKinds();
    const doms = { all: null, light: ["light"], cover: ["cover"], climate: ["climate"], lock: ["lock"], sr: ["scene", "script"], num: ["sensor", "number", "input_number", "counter", "climate", "weather"] };
    const dl = Object.entries(doms).map(([k, d]) => `<datalist id="ab-l-${k}">${Object.keys(S).filter((i) => !d || d.includes(i.split(".")[0])).sort().slice(0, 1500).map((i) => `<option value="${E(i)}">${E(S[i].attributes.friendly_name || "")}</option>`).join("")}</datalist>`).join("") + `<datalist id="ab-ns">${Object.keys((this._h.services && this._h.services.notify) || {}).sort().map((v) => `<option value="notify.${E(v)}"></option>`).join("")}</datalist>`;
    const I = (path, v, ph, ty) => `<input type="${ty || "text"}" data-abf="${path}" value="${E(v == null ? "" : v)}" ${ph ? `placeholder="${E(ph)}"` : ""} ${ty === "number" ? 'step="any"' : 'autocomplete="off"'}>`;
    const EI = (path, v, dom) => `<input type="text" data-abf="${path}" list="ab-l-${dom || "all"}" value="${E(v || "")}" placeholder="Name or entity id" autocomplete="off">`;
    const L = (t) => `<div class="lbl" style="margin:6px 0 0">${t}</div>`;
    const SEL = (path, v, opts) => `<select data-abf="${path}">${opts.map(([o, n]) => `<option value="${o}" ${v === o ? "selected" : ""}>${E(n)}</option>`).join("")}</select>`;
    const TS = (kind, i, t) => `<select data-abf="${kind}.${i}.t">${K[kind].map(([o, n]) => `<option value="${o}" ${t === o ? "selected" : ""}>${E(n)}</option>`).join("")}</select>`;
    const blk = (kind, i, b, inner) => `<div class="abk"><div class="abh"><span style="flex:1">${TS(kind, i, b.t)}</span><button class="rb2" data-ab="r${kind[0]}:${i}" title="Remove" style="width:30px;height:30px;padding:0;margin-left:8px">✕</button></div>${inner}</div>`;
    const trig = X.trig.map((b, i) => { const p = "trig." + i + "."; return blk("trig", i, b,
      b.t === "state" ? L("Entity") + EI(p + "entity", b.entity) + L("From (optional)") + I(p + "from", b.from, "any, or for example off") + L("To (optional)") + I(p + "to", b.to, "for example on, open, home") + L("For at least (seconds, optional)") + I(p + "for", b.for, "", "number")
      : b.t === "time" ? L("At") + I(p + "at", b.at, "", "time")
      : b.t === "sun" ? L("Event") + SEL(p + "ev", b.ev, [["sunset", "Sunset"], ["sunrise", "Sunrise"]]) + L("Offset in minutes (negative = before)") + I(p + "off", b.off, "", "number")
      : b.t === "num" ? L("Entity") + EI(p + "entity", b.entity, "num") + L("Above") + I(p + "above", b.above, "", "number") + L("Below") + I(p + "below", b.below, "", "number")
      : `<div class="lbl">Runs when Home Assistant has started</div>`); }).join("");
    const cond = X.cond.map((b, i) => { const p = "cond." + i + "."; return blk("cond", i, b,
      b.t === "state" ? L("Entity") + EI(p + "entity", b.entity) + L("State") + I(p + "state", b.state, "for example on, off, home, open")
      : b.t === "time" ? L("After (optional)") + I(p + "after", b.after, "", "time") + L("Before (optional)") + I(p + "before", b.before, "", "time") + L("Weekdays (none = every day)") + `<div class="abc">${[["mon", "Mon"], ["tue", "Tue"], ["wed", "Wed"], ["thu", "Thu"], ["fri", "Fri"], ["sat", "Sat"], ["sun", "Sun"]].map(([d, n]) => `<button class="${(b.wd || []).includes(d) ? "pri" : ""}" data-ab="wd:${i}:${d}">${n}</button>`).join("")}</div>`
      : b.t === "num" ? L("Entity") + EI(p + "entity", b.entity, "num") + L("Above") + I(p + "above", b.above, "", "number") + L("Below") + I(p + "below", b.below, "", "number")
      : SEL(p + "sun", b.sun, [["above_horizon", "Sun is up (daytime)"], ["below_horizon", "Sun is down (night)"]])); }).join("");
    const act = X.act.map((b, i) => { const p = "act." + i + "."; return blk("act", i, b,
      ["on", "off", "toggle"].includes(b.t) ? L("Entity") + EI(p + "entity", b.entity)
      : b.t === "light" ? L("Light") + EI(p + "entity", b.entity, "light") + L("Brightness %") + I(p + "pct", b.pct, "", "number")
      : b.t === "cover" ? L("Shade or cover") + EI(p + "entity", b.entity, "cover") + SEL(p + "cmd", b.cmd, [["open", "Open"], ["close", "Close"], ["stop", "Stop"], ["pos", "Set position"]]) + (b.cmd === "pos" ? L("Position %") + I(p + "pos", b.pos, "", "number") : "")
      : b.t === "climate" ? L("Thermostat") + EI(p + "entity", b.entity, "climate") + L("Temperature") + I(p + "temp", b.temp, "", "number")
      : b.t === "lock" ? L("Lock") + EI(p + "entity", b.entity, "lock") + SEL(p + "cmd", b.cmd, [["lock", "Lock"], ["unlock", "Unlock"]])
      : b.t === "scene" ? L("Scene or script") + EI(p + "entity", b.entity, "sr")
      : b.t === "notify" ? L("Notify service") + `<input type="text" data-abf="${p}svc" list="ab-ns" value="${E(b.svc || "")}" placeholder="notify.mobile_app_your_phone" autocomplete="off">` + L("Title (optional)") + I(p + "title", b.title) + L("Message") + I(p + "msg", b.msg)
      : b.t === "delay" ? L("Wait (seconds)") + I(p + "sec", b.sec, "", "number")
      : L("Service") + I(p + "svc", b.svc, "for example light.turn_on") + L("Entity (optional)") + EI(p + "entity", b.entity) + L("Data (optional, JSON)") + `<textarea data-abf="${p}data" rows="2" placeholder='{"brightness": 120}' style="width:100%">${E(b.data || "")}</textarea>`); }).join("");
    const adds = (a, kind) => `<div class="abc">${K[kind].map(([o, n]) => `<button data-ab="${a}:${o}">＋ ${E(n)}</button>`).join("")}</div>`;
    return `<div class="ov"><div class="dlg" style="max-width:600px;max-height:90vh;overflow:auto"><h1 style="font-size:22px">${X.id ? "Edit automation" : "New automation"}</h1><div class="lbl" style="margin:2px 0 6px">Creates a real Home Assistant automation. It runs on its own, also when this page is closed</div>
      ${L("Name")}${I("name", X.name, "for example Lights off at night")}
      <h2 class="abt">When</h2><div class="lbl">Any of these starts it</div>${trig}${adds("at", "trig")}
      <h2 class="abt">Only if <span class="lbl">optional</span></h2><div class="lbl">All of these must be true</div>${cond}${adds("ac", "cond")}
      <h2 class="abt">Do</h2><div class="lbl">Runs in this order</div>${act}${adds("aa", "act")}
      ${L("If it starts again while running")}${SEL("mode", X.mode, [["single", "Ignore the new start"], ["restart", "Restart"], ["queued", "Wait in line"], ["parallel", "Run both"]])}
      ${dl}<div class="err">${E(X.err || "")}</div><div class="btns"><button data-ab="x">Cancel</button><button class="pri" data-ab="ok" ${X.busy ? "disabled" : ""}>${X.id ? "Save" : "Create automation"}</button></div></div></div>`;
  }
  _icCur() { if (this._icOpen && this._icDraft) return this._icDraft; const l = this._ics(); return l[Math.min(this._icSel || 0, l.length - 1)]; }
  _ics() { const c = this._c; if (!c.intercoms) { c.intercoms = c.intercom ? [{ id: "ic1", ...c.intercom }] : []; delete c.intercom; } return c.intercoms; }
  _icOk(ic) { return !!(ic && (ic.camera || ic.image || this._icG2Ok(ic) || (ic.door && ic.door.a) || (ic.audio && ic.audio.a))); }
  _icOn() { return this._ics().some((x) => this._icOk(x)); }
  _icList() { return this._ics().filter((x) => this._icOk(x)); }
  _icName(ic) { const l = this._ics(); return ic.name || (l.length > 1 ? SV.intercom.n + " " + (l.indexOf(ic) + 1) : SV.intercom.n); }
  _ringing(ic) {
    if (!ic) return this._icList().some((x) => this._ringing(x));
    const s = ic.bell && this._h.states[ic.bell]; if (!s) return false;
    if (ic.bell.startsWith("event.")) { const t = Date.parse(s.state); return !isNaN(t) && Date.now() - t < 30000; }
    return ["on", "ringing", "pressed", "true"].includes(s.state);
  }
  /* is the door open or closed? from the door status entity, or from the open-door action when that is a lock, a cover or a contact sensor */
  _icDoor(ic) {
    if (!ic) return null;
    const S = this._h.states; let id = (ic.state || "").trim() || (ic.door && S[ic.door.a] && ["lock", "cover", "binary_sensor"].includes(String(ic.door.a).split(".")[0]) ? ic.door.a : "") || (ic.lock && S[ic.lock.a] && ["lock", "cover"].includes(String(ic.lock.a).split(".")[0]) ? ic.lock.a : "");
    if (!id) { const L = Object.keys(S).filter((i) => i.startsWith("lock.")), nmx = (i) => ((S[i].attributes && S[i].attributes.friendly_name) || "") + " " + i; id = L.find((i) => /intercom|ua-g3/i.test(nmx(i))) || (L.length === 1 ? L[0] : ""); }   /* nothing chosen: an intercom lock, or the only lock there is */
    const s = id && S[id]; if (!s || ["unavailable", "unknown", ""].includes(s.state)) return null;
    const d = id.split(".")[0], st = s.state, dc = (s.attributes && s.attributes.device_class) || "";
    let open, word;
    if (d === "lock") { open = !["locked", "locking"].includes(st); word = st === "jammed" ? "Jammed" : open ? (st === "open" || st === "opening" ? "Open" : "Unlocked") : "Locked"; }
    else if (d === "cover" || d === "valve") { open = ["open", "opening"].includes(st); word = open ? "Open" : "Closed"; }
    else { open = ["on", "open", "opened", "true", "unlocked", "home"].includes(st); word = dc === "lock" ? (open ? "Unlocked" : "Locked") : open ? "Open" : "Closed"; }
    if (ic.inv) { open = !open; word = d === "lock" || dc === "lock" ? (open ? "Unlocked" : "Locked") : open ? "Open" : "Closed"; }
    return { open, word, lockish: d === "lock" || dc === "lock", id };
  }
  _run(o) {
    o = o || {}; const a = (o.a || "").trim(), tgt = (o.e || "").trim(), S = this._h.states; let data = {};
    if (!a) return false;
    if (o.d) { try { data = JSON.parse(o.d); } catch (e) { this._toast("Action data is not valid JSON"); return false; } }
    if (/^(https?:|tel:|sip:|sips:|facetime:|mailto:|intent:)/i.test(a)) { if (/^https?:/i.test(a)) window.open(a, "_blank"); else window.location.href = a; return true; }
    if (a.startsWith("/")) { history.pushState(null, "", a); window.dispatchEvent(new CustomEvent("location-changed")); return true; }
    if (S[a]) {
      const d = a.split(".")[0], M = { lock: (S[a].attributes.supported_features || 0) & 1 ? "open" : "unlock", button: "press", input_button: "press", script: "turn_on", scene: "turn_on", automation: "trigger", cover: "open_cover", valve: "open_valve" };
      this._cs(d, M[d] || "turn_on", { entity_id: a, ...data }); return true;
    }
    const m = /^([a-z_]+)\.([a-z0-9_]+)$/i.exec(a);
    if (m) { this._cs(m[1], m[2], { ...(tgt ? { entity_id: tgt } : {}), ...data }); return true; }
    this._toast("Action not recognised: " + a); return false;
  }
  /* the quick set-up for a UniFi Access intercom (Ubiquiti UA-G3 Intercom): finds its camera, door lock, bell, speaker and a voice by name */
  _icFind() {
    const S = this._h.states, ids = Object.keys(S), nm = (i) => ((S[i].attributes && S[i].attributes.friendly_name) || "") + " " + i;
    const all = (dom) => ids.filter((i) => i.startsWith(dom + "."));
    const pick = (dom, re, alt, bad) => { const l = all(dom).filter((i) => !(bad && bad.test(nm(i)))); return l.find((i) => re.test(nm(i))) || (alt ? l.find((i) => alt.test(nm(i))) : "") || ""; };
    const camI = all("camera").filter((i) => /intercom|ua-g3/i.test(nm(i)) && !/package/i.test(nm(i))).sort((a, b) => (/high/i.test(nm(b)) ? 1 : 0) - (/high/i.test(nm(a)) ? 1 : 0))[0] || "";
    const lockI = pick("lock", /intercom|ua-g3/i);
    const cam = camI || pick("camera", /door|entry|front/i, null, /package/i);
    const lock = lockI || pick("lock", /door|entry|front|gate/i) || all("lock")[0] || "";
    const bell = pick("event", /doorbell|ring|bell/i) || pick("binary_sensor", /doorbell|ring|bell/i);
    const spk = pick("media_player", /intercom|ua-g3/i);
    const img = pick("image", /thumbnail|snapshot/i, /door|intercom|ua-g3|entry|front/i), btn = pick("button", /unlock|open.?door/i, null, /restart|reboot|identify|reset/i);
    const tts = all("tts").find((i) => /piper|cloud|google|microsoft|openai|elevenlabs/i.test(i)) || all("tts")[0] || "";
    return { cam, lock, bell, spk, tts, img, btn, sure: !!(camI || lockI) };
  }
  /* fills what is still empty in one intercom from the entities of Home Assistant; true when something changed */
  _icFill(ic, f) {
    f = f || this._icFind(); let ch = false;
    const set = (o, k, v) => { if (v && !o[k]) { o[k] = v; ch = true; } };
    if (!ic.name) { ic.name = "Intercom"; ch = true; }
    set(ic, "camera", f.cam); set(ic, "image", f.img); set(ic, "bell", f.bell); set(ic, "speaker", f.spk); set(ic, "tts", f.tts); set(ic, "state", f.lock);
    if (!f.lock && f.btn && !(ic.door && ic.door.a)) { ic.door = { ...(ic.door || {}), a: f.btn }; ch = true; }
    if (f.lock) { if (!(ic.door && ic.door.a)) { ic.door = { ...(ic.door || {}), a: f.lock }; ch = true; } if (!(ic.lock && ic.lock.a)) { ic.lock = { ...(ic.lock || {}), a: f.lock }; ch = true; } }
    return ch;
  }
  /* the quick set-up for a UniFi Access intercom (Ubiquiti UA-G3 Intercom); it also runs by itself, see _icAutoTick */
  _icUnifi() {
    let ic = this._icCur(); if (!ic) { ic = { id: "ic" + Date.now().toString(36) }; this._ics().push(ic); this._icSel = this._ics().length - 1; }
    delete this._c.icNoAuto;
    const f = this._icFind(), got = [], miss = [], put = (ok, what) => (ok ? got : miss).push(what);
    const fresh = ic.auto === undefined; this._icFill(ic, f); if (fresh) ic.auto = true;
    put(!!ic.camera, "camera"); put(!!ic.image, "door snapshot"); put(!!(ic.door && ic.door.a), "unlock"); put(!!ic.bell, "doorbell"); put(!!ic.speaker, "speaker"); put(!!ic.tts, "voice (text to speech)");
    this._toast((got.length ? "Found: " + got.join(", ") : "Nothing found") + (miss.length ? ". Still to choose: " + miss.join(", ") : "."));
  }
  /* every few seconds, as the administrator: an intercom of UniFi is found and set up by itself, and entities that come later are added */
  _icAutoTick() {
    const t = Date.now(); if (t - (this._icAt || 0) < 20000) return; this._icAt = t;
    if (!this._admin() || !this._h || !this._h.states || !this._loaded) return;
    const l = this._ics(); let ch = false; const f = this._icFind();
    if (!l.length && !this._c.icNoAuto && f.sure) { l.push({ id: "ic" + Date.now().toString(36), auto: true }); ch = true; }
    for (const ic of l) if (this._icFill(ic, f)) ch = true;
    if (ch) { this._save(); this._last = null; this._draw(true); }
  }
  _icPhrases(ic) { const p = String(ic.phr || "").split(/[;\n]/).map((x) => x.trim()).filter(Boolean); return p.length ? p : ["Please wait, I am coming.", "Please leave the parcel at the door.", "Who is it?", "Please come back later."]; }
  _icLock(ic) {
    let a = ic.lock && (ic.lock.a || "").trim(); const dr0 = this._icDoor(ic); if (!a && ic.door && /^lock\./.test(ic.door.a || "")) a = ic.door.a; if (!a && dr0 && /^lock\./.test(dr0.id || "")) a = dr0.id; if (!a) return this._toast("Set the lock-door action in Settings → Intercom");
    const d = a.split(".")[0];
    if (this._h.states[a] && d === "lock") { this._cs("lock", "lock", { entity_id: a }); this._toast("Locking…"); return; }
    if (this._h.states[a] && d === "cover") { this._cs("cover", "close_cover", { entity_id: a }); this._toast("Closing…"); return; }
    if (this._run({ ...(ic.lock || {}), a })) this._toast("Locking…");
  }
  _icSayNow(ic, i) { const t = this._icPhrases(ic)[i]; if (t) this._icSpeak(ic, t); }
  /* send a spoken message to the speaker of the door station: a Home Assistant voice (tts) says it on the speaker (media_player) */
  _icSpeak(ic, text) {
    const t = String(text || "").trim(); if (!t) return;
    if (!ic.speaker || !ic.tts) return this._icNeed(ic, this._icLbl(ic, "speak", "Speak"), "To say this, choose the door station speaker and a voice in Settings → Intercom → Speak to the visitor.");
    const d = { entity_id: ic.tts, media_player_entity_id: ic.speaker, message: t, cache: true }; const l = String(ic.lang || "").trim(); if (l) d.language = l;
    this._cs("tts", "speak", d); this._toast("Said: " + t);
  }
  _icSayBox(ic) {
    const E = (t) => this._esc(t);
    return `<div class="icsb" data-cam="keep"><input type="text" data-icsayin="${E(ic.id)}" maxlength="200" placeholder="Type a message for the door station speaker"><button class="pri" data-ic="saytxt|${E(ic.id)}">Send</button></div>`;
  }
  _icAct(v) {
    const [kind, id, x] = v.split("|"), ic = this._ics().find((x) => x.id === id) || this._icList()[0] || {};
    if (kind === "answer") { if (ic.video && ic.video.a) this._run(ic.video); if (ic.camera) { this._cam = ic.camera; this._camFb = false; return this._draw(true); } return this._icNeed(ic, this._icLbl(ic, "answer", "Answer"), "Choose the intercom camera in Settings → Intercom → Camera."); }
    if (kind === "lock") return this._icLock(ic);
    if (kind === "g2") { if (!this._icG2Ok(ic)) return this._icNeed(ic, this._icLbl(ic, "talk", "Talk"), "Choose the intercom camera (Talk then uses the WebRTC of Home Assistant), or fill in the go2rtc address and the stream name, in Settings → Intercom."); return this._g2Go(ic); }
    if (kind === "talk") { if (!this._icG2Ok(ic)) return this._icNeed(ic, this._icLbl(ic, "talk", "Talk"), "Talk lets you speak to the visitor with your own voice. Choose the intercom camera (Talk then uses the WebRTC of Home Assistant), or fill in the go2rtc address and the stream name, in Settings → Intercom."); return this._g2Go(ic); }
    if (kind === "speak") {
      if (!ic.camera) { this._icSayOv = ic.id; return this._draw(true); }   /* no camera: the quick replies open in a window of their own */
      if (!this._cam) { this._cam = ic.camera; this._camFb = false; } this._icSay = this._icSay === ic.id ? null : ic.id; return this._draw(true);
    }
    if (kind === "say") { this._icSayNow(ic, +x); return; }
    if (kind === "saytxt") { const inp = [...this.shadowRoot.querySelectorAll("[data-icsayin]")].find((n) => n.dataset.icsayin === String(id)); if (!inp || !inp.value.trim()) return; const t = inp.value; this._icSpeak(ic, t); inp.value = ""; return; }
    if (kind === "video") {
      if (ic.video && ic.video.a) this._run(ic.video);
      if (ic.camera) { this._cam = ic.camera; this._camFb = false; return this._draw(true); }
      return this._icNeed(ic, this._icLbl(ic, "video", "Video call"), "Choose the intercom camera in Settings → Intercom → Camera. Without a live camera only the snapshot can be shown.");
    }
    if (kind === "audio") { if (!(ic.audio && ic.audio.a)) return this._icNeed(ic, this._icLbl(ic, "audio", "Audio call"), "Set the action or link that starts the call in Settings → Intercom → Audio call, for example sip:101@pbx or tel:+974…"); if (this._run(ic.audio)) this._toast("Calling…"); return; }
    if (kind === "door") {
      if (!(ic.door && ic.door.a)) return this._icNeed(ic, this._icLbl(ic, "unlock", "Unlock"), "Choose the unlock action (a lock, a button or a script) in Settings → Intercom → Unlock door.");
      const key = "door:" + ic.id;
      if (this._arm !== key) { this._arm = key; clearTimeout(this._armT); this._armT = setTimeout(() => { this._arm = null; this._draw(true); }, 3500); return this._draw(true); }
      clearTimeout(this._armT); this._arm = null; if (this._run(ic.door)) this._toast("Door opened"); this._draw(true);
    }
  }
  /* the door control: one switch with both halves, Lock and Unlock, the one that is true now is lit */
  _icDoorCtl(ic, dr, armed) {
    const E = (t) => this._esc(t), id = E(ic.id || ""), canLock = !ic.noLock && ((ic.lock && ic.lock.a) || (dr && dr.lockish) || (ic.door && /^lock\./.test(ic.door.a || "")));
    const isLocked = dr && dr.lockish && !dr.open, isUnl = dr && dr.lockish && dr.open;
    const un = `<button class="icb ul ${armed ? "armed" : ""} ${isUnl ? "amb" : ""}" data-ic="door|${id}">${KEY_I}<span>${armed ? "Tap again to unlock" : isUnl ? "Unlocked" : dr && dr.open && !dr.lockish ? "Door is open" : this._icLbl(ic, "unlock", "Unlock")}</span></button>`;
    if (!canLock) return `<div class="icseg one">${un}</div>`;
    return `<div class="icseg"><button class="icb lk ${isLocked ? "cur" : ""}" data-ic="lock|${id}">${LOCK_I}<span>${isLocked ? "Locked" : this._icLbl(ic, "lock", "Lock")}</span></button>${un}</div>`;
  }
  /* the image of the door when the reader has no live video (UniFi Access): the thumbnail image entity */
  _icSnap(ic) {
    const s = ic.image && this._h.states[ic.image]; if (!s || ["unavailable", "unknown"].includes(s.state) && !s.attributes.entity_picture) return "";
    return s.attributes.entity_picture ? this._h.hassUrl(s.attributes.entity_picture) : "";
  }
  _icCard(ic, big, full) {
    const H = this._h.states, E = (t) => this._esc(t), cam = ic.camera && H[ic.camera], ring = this._ringing(ic), door = this._arm === "door:" + ic.id, dr = this._icDoor(ic);
    const pic = cam && cam.attributes.entity_picture && !["unavailable", "unknown"].includes(cam.state) ? this._h.hassUrl(cam.attributes.entity_picture) : "", snap = pic ? "" : this._icSnap(ic);
    const tLive = !!pic && this._tileSndPref() && this._haOn() && !this._camFb && !(this._haBad || new Set()).has(ic.camera), tOn = tLive && !this._tileBlk;
    const tBtn = "";
    const view = pic ? `<div class="cvw" data-cam="${ic.camera}">${tLive ? this._haHost(ic.camera, false, pic) : `<img class="cam" data-src="${pic}" src="${pic}">`}<span class="cn">${E(this._nm(ic.camera))}</span><span class="live">${ring ? "Ringing" : "Live"}</span><span class="xp">⤢</span>${tBtn}</div>`
      : snap ? `<div class="cvw" style="cursor:default"><img class="cam" src="${snap}"><span class="cn">${E(this._nm(ic.image))}</span><span class="live">${ring ? "Ringing" : "Snapshot"}</span></div>` : `<div class="cvw" style="cursor:default;font-size:44px">${PHONE_I}</div>`;
    const b = (kind, ico, t, cls) => `<button class="icb ${cls || ""}" data-ic="${kind}|${E(ic.id)}">${ico}<span>${t}</span></button>`;
    const btns = [ring && ic.camera && b("answer", VIDEO_I, this._icLbl(ic, "answer", "Answer"), "ans"), !ic.noVideo && b("video", VIDEO_I, this._icLbl(ic, "video", "Video call")), !ic.noAudio && b("audio", PHONE_I, this._icLbl(ic, "audio", "Audio call")), !ic.noTalk && b("talk", MIC_I, this._icLbl(ic, "talk", "Talk")), !ic.noSpeak && b("speak", MIC_I, this._icLbl(ic, "speak", "Speak")), !ic.noDoor && this._icDoorCtl(ic, dr, door)].filter(Boolean);
        const fl = full ? ` icg" data-icfull="1" data-icb="${btns.length}" data-fw="2" style="§IC§` : "";
    return `<div class="bc icm ${ring ? "ringing" : ""} ${big ? "bigic" : ""}${fl}" data-id="b:ic:${E(ic.id)}"><div class="bh" ${this._tileGo("intercom")}><span>${E(this._icName(ic))}</span><span class="bs">${ring ? '<b class="rg">Ringing</b>' : dr ? `<b class="dst ${dr.open ? "open" : "closed"}">Door ${dr.word.toLowerCase()}</b>` : "Ready"}</span></div>${view}${btns.length ? `<div class="icr" style="grid-template-columns:repeat(auto-fit,minmax(${btns.length > 4 ? 76 : 96}px,1fr))">${btns.join("")}</div>` : ""}</div>`;
  }
  /* two-way talk with go2rtc: its own web page (video, sound and the microphone of this device) is opened in a popup */
  _icG2Base(ic) {
    const m = /^(?:(https?):\/\/)?(\[[0-9a-f:]+\]|[A-Za-z0-9._-]+)(:\d{1,5})?(?:[/?#].*)?$/i.exec(String((ic && ic.g2url) || "").trim());
    return m ? (m[1] || "http").toLowerCase() + "://" + m[2] + (m[3] || "") : "";
  }
  _icG2Go(ic) { return !!(ic && this._icG2Base(ic) && String(ic.g2src || "").trim()); }
  /* how Talk reaches the door station: "ha" = the WebRTC of Home Assistant itself with the intercom camera (no go2rtc address needed), "go2rtc" = a go2rtc address and stream name, "" = neither is set */
  _icG2Mode(ic) { if (!ic) return ""; const go = this._icG2Go(ic); if (ic.g2m === "go2rtc" && go) return "go2rtc"; if (ic.camera) return "ha"; return go ? "go2rtc" : ""; }
  _icG2Ok(ic) { return !!this._icG2Mode(ic); }
  _g2Url(ic) { return this._icG2Base(ic) + "/webrtc.html?src=" + encodeURIComponent(String(ic.g2src).trim()) + "&media=video+audio+microphone"; }
  /* Live: the page connects to go2rtc itself with WebRTC (no iframe, because many servers and proxies refuse to be shown inside another page) */
  _g2Go(ic) {
    this._g2Stop(); this._g2Open = ic.id; this._cam = null; this._icSayOv = null;
    this._g2S = { st: "", mic: false, muted: false };
    this._draw(true);
    if (this._icG2Mode(ic) === "ha" || !(location.protocol === "https:" && /^http:/i.test(this._icG2Base(ic)))) this._g2Start(ic);
  }
  _g2Set(o) { this._g2S = { ...(this._g2S || {}), ...o }; this._last = null; this._draw(true); }
  _g2Stop() {
    this._g2tok = (this._g2tok || 0) + 1;
    try { if (this._g2pc) { this._g2pc.ontrack = null; this._g2pc.onconnectionstatechange = null; this._g2pc.close(); } } catch (e) {}
    try { if (this._g2ms) this._g2ms.getTracks().forEach((t) => t.stop()); } catch (e) {}
    try { if (this._g2un) this._g2un(); } catch (e) {}
    this._g2pc = null; this._g2ms = null; this._g2stream = null; this._g2un = null;
    try { const v = this.shadowRoot && this.shadowRoot.querySelector("[data-g2v]"); if (v) v.srcObject = null; } catch (e) {}
  }
  _g2Snd() {
    const v = this.shadowRoot && this.shadowRoot.querySelector("[data-g2v]"); if (!v) return;
    v.muted = false; v.volume = 1;
    try { const pr = v.play(); if (pr && pr.then) pr.then(() => this._g2Set({ snd: true }), () => this._g2Set({ snd: false })); else this._g2Set({ snd: true }); } catch (e) {}
  }
  _g2Mute() {
    const on = !(this._g2S && this._g2S.muted);
    try { if (this._g2ms) this._g2ms.getAudioTracks().forEach((t) => { t.enabled = !on; }); } catch (e) {}
    this._g2Set({ muted: on });
  }
  _g2Bind() {
    const v = this.shadowRoot && this.shadowRoot.querySelector("[data-g2v]");
    if (v && this._g2stream && v.srcObject !== this._g2stream) {
      v.srcObject = this._g2stream; v.muted = false; v.volume = 1;
      /* phones and tablets only play sound after a tap: when the sound is refused, play the picture without sound and offer a Turn sound on button */
      const tok = this._g2tok, muted = () => { if (tok !== this._g2tok) return; try { v.muted = true; const p2 = v.play(); if (p2 && p2.catch) p2.catch(() => {}); } catch (e) {} this._g2Set({ snd: false }); };
      try { const pr = v.play(); if (pr && pr.then) pr.then(() => { if (tok === this._g2tok && v.muted === false) { if (this._g2S && this._g2S.snd === false) this._g2Set({ snd: true }); } }, muted); } catch (e) { muted(); }
    }
  }
  async _g2Start(ic) {
    const tok = this._g2tok, live = () => tok === this._g2tok && this._g2Open;
    const mode = this._icG2Mode(ic), src = String(ic.g2src || "").trim(), base = this._icG2Base(ic);
    this._g2Set({ st: "Connecting…" });
    let pc;
    try {
      let cfg = {};
      if (mode === "ha") { try { const r0 = await this._h.callWS({ type: "camera/webrtc/get_client_config", entity_id: ic.camera }); if (r0 && r0.configuration) cfg = r0.configuration; } catch (e) {} if (!live()) return; }
      pc = new RTCPeerConnection(cfg); this._g2pc = pc;
      let mic = false, micWhy = "No microphone: you can only watch and listen.";
      try {
        if (!window.isSecureContext) { micWhy = "No microphone: this page needs https."; throw new Error("no https"); }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("no mic");
        const ms = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!live()) { ms.getTracks().forEach((t) => t.stop()); return; }
        this._g2ms = ms; ms.getTracks().forEach((t) => pc.addTrack(t, ms)); mic = true; this._g2S = { ...this._g2S, mic: true };
      } catch (e) {
        if (!live()) return; const n = (e && e.name) || "";
        if (/NotAllowed|Security|Permission/i.test(n)) micWhy = this._isApp() ? "No microphone: the app has not allowed it. Allow the microphone for the app in the phone settings. In an app of your own it must be granted in onPermissionRequest (see ANDROID_APP.md)." : "No microphone: allow the microphone for this site in the browser, then try again.";
        else if (/NotFound|Overconstrained/i.test(n)) micWhy = "No microphone was found on this device.";
        pc.addTransceiver("audio", { direction: "recvonly" });
      }
      pc.addTransceiver("video", { direction: "recvonly" });
      pc.ontrack = (ev) => { if (!live()) return; this._g2stream = ev.streams && ev.streams[0] ? ev.streams[0] : new MediaStream([ev.track]); this._g2Bind(); };
      pc.onconnectionstatechange = () => { if (!live()) return; const st = pc.connectionState; if (st === "connected") this._g2Set({ st: mic ? "" : micWhy }); else if (st === "failed") this._g2Set({ st: mode === "ha" ? "Connected to Home Assistant but no picture or sound could be exchanged. Away from home WebRTC can need extra network setup (for example Home Assistant Cloud)." : "Connected to go2rtc but no picture or sound could be exchanged. go2rtc's WebRTC port (8555) must be reachable from here." }); };
      await pc.setLocalDescription(await pc.createOffer());
      await new Promise((ok) => { if (pc.iceGatheringState === "complete") return ok(); const t = setTimeout(ok, 1500); pc.addEventListener("icegatheringstatechange", () => { if (pc.iceGatheringState === "complete") { clearTimeout(t); ok(); } }); });
      if (!live()) return;
      if (mode === "ha") {
        const c = this._h && this._h.connection;
        if (!c || !c.subscribeMessage) return this._g2Set({ st: "No connection to Home Assistant." });
        const fail = (m) => { if (live()) this._g2Set({ st: "Home Assistant could not start WebRTC for this camera" + (m ? ": " + m : ".") }); };
        try {
          const un = await c.subscribeMessage((m) => {
            if (!live() || !m) return;
            if (m.type === "answer" && m.answer) pc.setRemoteDescription({ type: "answer", sdp: m.answer }).catch((e) => fail(e && e.message));
            else if (m.type === "candidate" && m.candidate) { try { Promise.resolve(pc.addIceCandidate(m.candidate)).catch(() => {}); } catch (e) {} }
            else if (m.type === "error") fail(m.message || m.code);
          }, { type: "camera/webrtc/offer", entity_id: ic.camera, offer: pc.localDescription.sdp });
          if (live()) this._g2un = un; else { try { un(); } catch (e) {} return; }
        } catch (e) { return fail(e && e.message); }
        setTimeout(() => { if (live() && this._g2S && this._g2S.st === "Connecting…" && pc.connectionState !== "connected") this._g2Set({ st: "Still connecting… if nothing appears, WebRTC may not be possible for this camera or from here." }); }, 8000);
        return;
      }
      let r;
      try { r = await fetch(base + "/api/webrtc?src=" + encodeURIComponent(src), { method: "POST", headers: { "Content-Type": "application/sdp" }, body: pc.localDescription.sdp }); }
      catch (e) { if (live()) this._g2Set({ st: "Cannot reach go2rtc at " + base + ". Check the address (it is go2rtc's own address, port 1984), that it can be reached from here, that it uses https when this page does, and that go2rtc.yaml has api: origin: "*" so it accepts this page." }); return; }
      if (!live()) return;
      if (!r.ok) return this._g2Set({ st: "go2rtc answered " + r.status + ". Check the stream name and the address." });
      const txt = await r.text(); if (!live()) return;
      if (!/^v=0/.test(txt.trim())) return this._g2Set({ st: "This address did not answer like go2rtc. Use go2rtc's own address (port 1984), not Home Assistant's." });
      await pc.setRemoteDescription({ type: "answer", sdp: txt });
      setTimeout(() => { if (live() && this._g2S && this._g2S.st === "Connecting…" && pc.connectionState !== "connected") this._g2Set({ st: "Still connecting… if nothing appears, go2rtc's WebRTC port (8555) may not be reachable from here." }); }, 8000);
    } catch (e) { if (live()) this._g2Set({ st: "Could not start: " + ((e && e.message) || e) }); }
  }
  _g2Sheet() {
    if (!this._g2Open) return "";
    const ic = this._ics().find((x) => x.id === this._g2Open); if (!ic || !this._icG2Ok(ic)) return "";
    const E = (t) => this._esc(t), S = this._g2S || {}, mode = this._icG2Mode(ic), mixed = mode === "go2rtc" && location.protocol === "https:" && /^http:/i.test(this._icG2Base(ic));
    const st = mixed ? "This page is opened with https, so the browser blocks go2rtc (it is http). Open go2rtc with https and put that address in Settings → Intercom, or open it in a new tab. The microphone only works on https." : S.st || "";
    const vid = mixed ? "" : `<video class="g2f" data-g2v="1" data-hl="1" autoplay playsinline title="${E(this._icName(ic))}"></video>`;
    const snd = S.snd === false ? `<button class="pri" data-s="g2snd|1">Turn sound on</button>` : "";
    const mic = S.mic ? `<button data-s="g2mic|1">${S.muted ? "Unmute microphone" : "Mute microphone"}</button>` : "";
    return `<div class="ov" data-g2ov="bg"><div class="dlg kdlg icdlg"><div class="shd"><span>Live</span></div>${vid}${st ? `<div class="lbl g2st" style="padding:10px 4px 0">${E(st)}</div>` : ""}<div class="btns" style="justify-content:flex-end;margin-top:12px">${snd}${mic}${mode === "go2rtc" ? `<button data-s="g2tab|${E(ic.id)}">Open in a new tab</button>` : ""}<button class="pri" data-s="g2close|1">Close</button></div></div></div>`;
  }
  /* the settings of one intercom, shown in the popup */
  _icForm(ic) {
    const E = (t) => this._esc(t), cams = Object.keys(this._h.states).filter((i) => i.startsWith("camera."));
    const keep = (l, cur) => (cur && !l.includes(cur) ? [cur, ...l] : l), spks = keep(Object.keys(this._h.states).filter((i) => i.startsWith("media_player.")).sort(), ic.speaker), ttss = keep(Object.keys(this._h.states).filter((i) => i.startsWith("tts.")).sort(), ic.tts);
    const st2 = ic.speaker && ic.tts ? "Ready: the Speak button and the quick replies play on this speaker." : "Needs: choose the speaker and the voice. Press Save, then use Speak on the intercom.";
    const row = (l, sub, ctl) => `<div class="srow"><div class="sl"><div class="sn">${l}</div>${sub ? `<div class="ss">${sub}</div>` : ""}</div><div class="sc">${ctl}</div></div>`;
    const sec = (t, note, rows) => `<div class="ssec"><div class="shd"><span>${t}</span>${note ? `<small>${note}</small>` : ""}</div>${rows}</div>`;
    const tg = (on, a) => `<button class="sw ${on ? "on" : ""}" ${a}></button>`;
        const txt = (p, ph) => { const [a, b] = p.split("."), v = b ? (ic[a] || {})[b] : ic[a]; return `<input type="text" data-icf="${p}" value="${E(v || "")}" placeholder="${E(ph)}" list="ic-ents">`; };
        const act = (k, t) => row("Action", t, txt(k + ".a", "button.open_door  /  lock.front_door  /  script.call_me")) + row("Target entity", "only if the action above is a service such as light.turn_on", txt(k + ".e", "optional")) + row("Data", "optional JSON for a service", txt(k + ".d", '{"brightness": 200}'));
        return sec("Settings of " + E(this._icName(ic)), "",
          row("Name", "", txt("name", "Intercom")) +
          row("Camera", "the video of your door station", `<select data-icf="camera"><option value="">(none)</option>${cams.map((i) => `<option value="${E(i)}" ${ic.camera === i ? "selected" : ""}>${E(this._nm(i))}</option>`).join("")}</select>`) +
          row("Camera picture", "how the big camera is shown. Home Assistant WebRTC has the lowest delay and plays the sound of the camera. Automatic uses it inside an app. If it does not work for this camera, the normal camera stream is shown instead", `<select data-icf="view"><option value="" ${!ic.view ? "selected" : ""}>Automatic (WebRTC in an app)</option><option value="webrtc" ${ic.view === "webrtc" ? "selected" : ""}>Home Assistant WebRTC</option><option value="std" ${ic.view === "std" ? "selected" : ""}>Camera stream (standard)</option></select>`) +
          row("Door snapshot", "UniFi Access readers have no live video: choose the image entity of the door, for example image.front_door_thumbnail. It is shown when no camera is chosen", txt("image", "image.front_door_thumbnail")) +
          row("Doorbell sensor", "optional: a binary_sensor or event that rings", txt("bell", "binary_sensor.doorbell")) +
          row("Door status", "optional: the door contact, lock or cover, so the tile shows Door open or Door closed. Left empty, a lock, cover or contact sensor chosen as the open-door action is used", txt("state", "binary_sensor.front_door")) +
          row("Flip the door status", "turn this on when the tile says open while the door is closed (some contact sensors work the other way round)", tg(!!ic.inv, 'data-s="icflag|inv"')) +
          row("Open video on ring", "show the big camera by itself when the bell rings", tg(!!ic.auto, 'data-s="icflag|auto"')) +
          row("Show on the Home page", "off: it only appears on the Intercom page", tg(!ic.noHome, 'data-s="icflag|noHome"')) +
          row("Full intercom on the Home page", "on: this intercom is its own big tile on Home with the picture and all buttons. Off: a small tile that only opens the Intercom page", tg(this._icFull(ic), 'data-s="icfull|1"'))) +
        sec("Buttons", "for each button: switch it on or off, and type your own name for it. Empty keeps the standard name. The line under a button says what it needs",
          (() => {
            const st = (ok, no) => (ok ? "ready" : "needs: " + no), nm = (k, d, flag, sub) => row(E(d), sub, `<div class="the" style="gap:10px"><input type="text" data-icf="lbl.${k}" value="${E((ic.lbl && ic.lbl[k]) || "")}" placeholder="${E(d)}" style="width:150px" maxlength="22">${flag ? tg(!ic[flag], `data-s="icflag|${flag}"`) : ""}</div>`);
            return nm("video", "Video call", "noVideo", "opens the big camera · " + st(ic.camera, "a camera above")) +
              nm("audio", "Audio call", "noAudio", "starts a call · " + st(ic.audio && ic.audio.a, "the Audio call action below")) +
              nm("talk", "Talk", "noTalk", "your own voice with live video through WebRTC · " + st(this._icG2Ok(ic), "a camera above, or the go2rtc address and stream name below")) +
              nm("speak", "Speak", "noSpeak", "quick spoken replies through the speaker · " + st(ic.speaker && ic.tts, "speaker and voice below, or go2rtc")) +
              nm("unlock", "Unlock", "", "opens the door, after a second tap · " + st(ic.door && ic.door.a, "the Unlock door action below")) +
              nm("lock", "Lock", "", "locks the door again, shown when the door can be locked") +
              nm("answer", "Answer", "", "appears by itself while the bell rings") +
              row("Lock and unlock", "show the Lock and Unlock buttons", tg(!ic.noDoor, 'data-s="icflag|noDoor"'));
          })()) +
        sec("Speak to the visitor", "type or tap a message: a Home Assistant voice turns it into speech and plays it on the speaker of the door station",
          row("Door station speaker", "the speaker of the door station in Home Assistant (a media_player). For UniFi it is usually named like the intercom", `<select data-icf="speaker"><option value="">(none)</option>${spks.map((i) => `<option value="${E(i)}" ${ic.speaker === i ? "selected" : ""}>${E(this._nm(i))} (${E(i)})</option>`).join("")}</select>`) +
          row("Voice", "the text to speech entity that speaks (for example Home Assistant Cloud, Piper or Google Translate)", `<select data-icf="tts"><option value="">(none)</option>${ttss.map((i) => `<option value="${E(i)}" ${ic.tts === i ? "selected" : ""}>${E(this._nm(i))} (${E(i)})</option>`).join("")}</select>`) +
          row("Language", "optional, for example en, ar or pt. Empty uses the language of the voice", txt("lang", "en")) +
          row("Quick replies", "one reply per line. Empty uses four standard replies", `<textarea data-icf="phr" rows="4" placeholder="Please wait, I am coming.&#10;Please leave the parcel at the door." style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid var(--bd);color:#eef2fa;font:inherit;font-size:14px">${E(String(ic.phr || "").split(";").join("\n"))}</textarea>`) +
          `<div class="btns" style="justify-content:flex-start;margin:6px 0 4px"><button data-s="ictest|1">Say a test message</button></div><div class="lbl" style="padding:2px 4px 8px">${st2}</div>`) +
        sec("UniFi Access intercom (Ubiquiti UA-G3)", "one tap fills the camera, snapshot, door lock or unlock button, doorbell, speaker and voice from your Home Assistant entities (UniFi Protect and UniFi Access). Then check each field below", `<div class="btns"><button class="pri" data-s="icunifi|">Set up for a UniFi intercom</button></div><div class="lbl" style="padding:8px 4px 0">When the bell rings the tile shows a green Answer button that opens the picture. There you can Unlock and Lock the door and say a quick reply through the intercom speaker. Talking live with your own voice needs the Two-way talk with go2rtc section below.</div>`) +
        sec("UniFi Access: what you get in Home Assistant", "which camera option fits your door station",
          `<div class="lbl" style="padding:6px 4px 10px"><b>Option 1: UniFi Access integration</b> (built into Home Assistant 2026.4). A reader (G2 or G3 Reader Pro, Intercom, G3 Intercom) gives <b>no live video</b> to Home Assistant, only a snapshot. Create the API token in the <b>UniFi Access app</b> under Settings → General → API Token (not the console Integrations page). Per door you get an Unlock button, the doorbell event (<code>event.…_doorbell</code>, event type <code>ring</code>), a door open/closed sensor and the snapshot <code>image.…_thumbnail</code>.<br>In the fields above: <b>Door snapshot</b> = the image entity, <b>Doorbell sensor</b> = the event entity, <b>Unlock door</b> = the button, <b>Door status</b> = the door sensor.</div><div class="lbl" style="padding:0 4px 10px"><b>Option 2: G6 Entry or G6 Pro Entry</b> added through the <b>UniFi Protect</b> integration is a normal live camera (needs Protect 7.2.105 or newer, an API key and a local user; the stream is RTSPS). Choose it as <b>Camera</b> above and also add UniFi Access for the unlock and doorbell events.</div><div class="lbl" style="padding:0 4px 4px"><b>Option 3: keep your reader</b> and add a UniFi Protect camera next to the door. Choose that camera as <b>Camera</b>; the reader still provides unlock, doorbell and the snapshot.</div>`) +
        sec("Talk (WebRTC)", "see and hear the visitor and speak to them with your own voice from this device. By default Intellect uses the WebRTC of Home Assistant itself with the camera chosen above, so no go2rtc address is needed. Home Assistant uses its built-in go2rtc for this. The microphone only works on https, and the camera must accept voice (two-way audio)",
          row("Talk through", "Home Assistant: uses the camera above. go2rtc: your own go2rtc server, filled in below", `<select data-icf="g2m"><option value="" ${ic.g2m !== "go2rtc" ? "selected" : ""}>Home Assistant WebRTC (camera above)</option><option value="go2rtc" ${ic.g2m === "go2rtc" ? "selected" : ""}>go2rtc address (below)</option></select>`) +
          row("go2rtc address", "the address of go2rtc itself, with its port (1984 by default), for example 192.168.1.10:1984. Not the address of Home Assistant. Without http:// or https:// it uses http://", txt("g2url", "https://192.168.1.10:1984")) +
          row("Stream name", "the name under streams: in the go2rtc.yaml file", txt("g2src", "front_door")) +
          `<div class="lbl" style="padding:2px 4px 8px">Only needed when Talk goes through your own go2rtc:<br><b>1.</b> Install go2rtc (the add-on from <code>github.com/AlexxIT/hassio-addons</code>, or Docker image <code>alexxit/go2rtc</code>). It listens on port 1984.<br><b>2.</b> In its <code>go2rtc.yaml</code> add the stream of your door station. For UniFi use <code>rtspx://</code> and leave out <code>?enableSrtp</code>:<br><code>streams:</code><br><code>&nbsp;&nbsp;front_door: rtspx://CONSOLE-IP:7441/STREAM-KEY</code><br><b>3.</b> Open <code>http://GO2RTC-IP:1984</code>, press Links next to the stream and open the WebRTC page with <code>video+audio+microphone</code>. Check that you hear the door and that the door hears you.<br><b>4.</b> The browser only allows the microphone on an https page, so go2rtc needs an https address (a reverse proxy, or the TLS setting of go2rtc). Put that address above.<br><b>5.</b> Intellect connects to go2rtc itself (no embedded page), so go2rtc must allow it. In <code>go2rtc.yaml</code> add:<br><code>api:</code><br><code>&nbsp;&nbsp;origin: "*"</code><br>If go2rtc is behind a reverse proxy, the proxy must not block it either.<br><b>6.</b> A Talk button now shows the live picture in a popup with your microphone. Whether the door station accepts voice over the stream depends on the device: if step 3 does not work, it will not work here either.</div>`) +
        sec("Audio call", "an entity or service that starts the call, or a link like sip:101@pbx or tel:+974…", act("audio", "")) +
        sec("Video call (optional)", "extra action when Video call is tapped; the big camera always opens", act("video", "")) +
        `<datalist id="ic-ents">${Object.keys(this._h.states).sort().map((i) => `<option value="${E(i)}">`).join("")}</datalist>`;

  }
  _icSheet() {
    if (!this._icOpen || !this._icDraft) return "";
    return `<div class="ov" data-icov="bg"><div class="dlg kdlg icdlg"><div class="shd"><span>${this._icIdx >= 0 ? "Edit intercom" : "Add an intercom"}</span><small>press Save when you are done</small></div>${this._icForm(this._icDraft)}<div class="btns" style="justify-content:flex-end;margin-top:12px">${this._icIdx >= 0 ? `<button data-s="icdel|${this._icIdx}">Delete</button>` : ""}<button data-s="icclose|1">Cancel</button><button class="pri" data-s="icsave|1">Save</button></div></div></div>`;
  }
  /* on the Home page an intercom is a full tile (picture and buttons) unless it is set to the small tile that only opens the Intercom page */
  _icFull(ic) { return !!ic && !ic.small && ic.full !== false; }
  /* the name of a button: the one typed in Settings → Intercom → Buttons, or the standard one */
  _icLbl(ic, k, d) { const v = ic && ic.lbl && typeof ic.lbl[k] === "string" ? ic.lbl[k].trim().slice(0, 22) : ""; return this._esc(v || d); }
  /* a button that is not set up yet shows a message window (not a short note) and, for the admin, a way to the settings */
  _icNeed(ic, name, msg) { this._icMsg = { id: ic && ic.id, name: name || "", msg: msg || "" }; this._last = null; this._draw(true); }
  _icSaySheet() {
    const ic = this._icSayOv && this._ics().find((x) => x.id === this._icSayOv); if (!ic) return "";
    const E = (t) => this._esc(t);
    return `<div class="ov" data-icsov="bg"><div class="dlg"><div class="shd"><span>${this._icLbl(ic, "speak", "Speak")}</span></div><div class="vsay" style="flex-wrap:wrap;justify-content:stretch">${this._icPhrases(ic).map((t, i) => `<button class="icb" data-ic="say|${E(ic.id)}|${i}">${E(t)}</button>`).join("")}</div>${this._icSayBox(ic)}<div class="btns" style="justify-content:flex-end;margin-top:12px"><button class="pri" data-s="icsclose|1">Close</button></div></div></div>`;
  }
  _icMsgSheet() {
    const m = this._icMsg; if (!m) return "";
    const E = (t) => this._esc(t);
    return `<div class="ov" data-icmov="bg"><div class="dlg"><div class="shd"><span>${E(m.name)}</span><small>not set up yet</small></div><div class="lbl" style="padding:6px 4px 14px">${E(m.msg)}</div><div class="btns" style="justify-content:flex-end">${this._admin() ? '<button class="pri" data-s="icmgo|1">Open the intercom settings</button>' : ""}<button data-s="icmclose|1">Close</button></div></div></div>`;
  }
  _icHome() { return this._icList().filter((x) => !x.noHome); }
  _icPage() {
    const l = this._icList(), hint = this._admin() && l.some((ic) => !(ic.door && ic.door.a && ic.audio && ic.audio.a && ic.camera)) ? `<div class="lbl" style="margin-top:14px">Finish the set-up in Settings → Intercom (camera, door-open action, audio call).</div>` : "";
    return `${this._top()}<h1>${SV.intercom.i} ${l.length > 1 ? SV.intercom.n + "s" : this._esc(this._icName(l[0] || {}))}</h1><div class="icgrid" style="margin-top:10px">${l.map((ic) => this._icCard(ic, true)).join("")}</div>${hint}`;
  }
  /* --- scenes: your own scenes are saved as a snapshot of device states --- */
  _lsc() { try { return JSON.parse(localStorage.getItem("quint_scenes") || "[]"); } catch (e) { return []; } }
  _lscSave(l) { try { localStorage.setItem("quint_scenes", JSON.stringify(l)); localStorage.setItem("quint_scenes_ts", String(Date.now())); } catch (e) {} this._prefsPush(); }
  /* own scenes follow the login: they are kept on the server for this user, so every phone, tablet and PC of the same user shows them */
  _prefsPush() {
    clearTimeout(this._pfT); if (!this._h || !this._h.callApi) return;
    this._pfT = setTimeout(() => { let ts = 0; try { ts = +localStorage.getItem("quint_scenes_ts") || Date.now(); } catch (e) {} this._h.callApi("POST", "quint/prefs", { scenes: this._lsc(), ts }).catch(() => {}); }, 400);
  }
  async _prefsPull() {
    if (!this._h || !this._h.callApi || this._pfBusy) return; this._pfBusy = true;
    try {
      const d = await this._h.callApi("GET", "quint/prefs"); let lt = 0; try { lt = +localStorage.getItem("quint_scenes_ts") || 0; } catch (e) {}
      if (d && Array.isArray(d.scenes) && (+d.ts || 0) > lt) { try { localStorage.setItem("quint_scenes", JSON.stringify(d.scenes)); localStorage.setItem("quint_scenes_ts", String(+d.ts || 1)); } catch (e) {} if (!this._ov() && !this._scEd) { this._last = null; this._draw(true); } }
      else if ((!d || !Array.isArray(d.scenes) || (+d.ts || 0) < lt || (!d.ts && this._lsc().length)) && (this._lsc().length || lt)) { if (!lt) { try { localStorage.setItem("quint_scenes_ts", String(Date.now())); } catch (e) {} } this._prefsPush(); }
    } catch (e) {}
    this._pfBusy = false;
  }
  _myScenes() { return [...(this._c.scenes || []).map((s) => ({ ...s, sc: "s" })), ...this._lsc().map((s) => ({ ...s, sc: "l" }))]; }
  _snapOf(id) {
    const s = this._h.states[id]; if (!s) return null;
    const a = s.attributes, d = id.split(".")[0], it = { e: id, st: s.state };
    if (d === "light" && s.state === "on") { if (a.brightness != null) it.b = a.brightness; if (a.color_mode === "color_temp" && a.color_temp_kelvin) it.k = a.color_temp_kelvin; else if (["hs", "rgb", "rgbw", "rgbww", "xy"].includes(a.color_mode) && a.rgb_color) it.rgb = a.rgb_color; }
    else if (d === "cover" && a.current_position != null) it.p = a.current_position;
    else if (d === "climate" && a.temperature != null) it.t = a.temperature;
    else if (d === "media_player" && a.volume_level != null) it.v = a.volume_level;
    else if (d === "fan" && a.percentage != null) it.p = a.percentage;
    return it;
  }
  /* ---------- voice assistant: say or type a command, Intellect does it ---------- */
  _voCfg() { const v = this._c && this._c.voice; return v && typeof v === "object" ? v : {}; }
  _voOn() { return !!this._h && this._voCfg().on !== false; }
  _voHa() { return this._voCfg().ha !== false && !this._perm() && !!(this._h && this._h.callWS); }   /* a person with limits never reaches Home Assistant's own assistant, which would ignore those limits */
  async _aiLoad() {
    try { const r = await this._h.callWS({ type: "conversation/agent/list" }); this._aiAgents = ((r && r.agents) || []).map((x) => ({ id: x.id, name: x.name })); } catch (e) { this._aiAgents = []; this._toast("Could not load the assistants: " + this._err(e, "error")); }
    this._last = null; this._draw(true);
  }
  async _aiTry() {
    const i = this.shadowRoot.querySelector("[data-aitest]"), q = (i && i.value.trim()) || "What can you do?"; this._aiTestQ = q; this._aiTestA = "Asking…"; this._last = null; this._draw(true);
    const r = await this._voAsk(q); this._aiTestA = r.say; this._last = null; this._draw(true);
  }
  _voSR() { return window.SpeechRecognition || window.webkitSpeechRecognition || null; }
  _voLang() { return this._voCfg().lang || "en-US"; }   /* the built-in commands are English: the browser's own language (Arabic, German...) would not understand "Intellect" or "lights" */
  _voClose() { this._voOpen = false; this._voStop(); try { speechSynthesis.cancel(); } catch (e) {} }
  /* ---------- wake word: say "Intellect, turn off the lights" without touching the screen (this device, while the panel is open) ---------- */
  _voWakeOn() { try { return localStorage.getItem("quint_vowake") === "1"; } catch (e) { return false; } }
  _voMyWord() { try { return localStorage.getItem("quint_voword") || ""; } catch (e) { return ""; } }
  _voWords() { const w = String(this._voMyWord() || this._voCfg().word || "quint, kwint, quinn, intellect").toLowerCase().split(",").map((x) => x.trim().replace(/[^\p{L}\p{N} ]+/gu, "").trim()).filter(Boolean); return w.length ? w : ["quint"]; }
  _voWakeSet(on) {
    try { if (on) localStorage.setItem("quint_vowake", "1"); else localStorage.removeItem("quint_vowake"); } catch (e) {}
    this._voWakeErr = ""; this._voWkLast = ""; if (!on) this._voWakeStop(); else { this._voWkNext = 0; this._voWakeTick(true); }   /* started right inside the tap: some browsers allow the microphone only then */
    this._last = null; this._draw(true);
  }
  _voWakeStop() { try { if (this._voWk) { this._voWk.onend = null; this._voWk.onerror = null; this._voWk.abort(); } } catch (e) {} this._voWk = null; }
  _voWakeRun() { return !!this._voWk || Date.now() - (this._voWkEnd || 0) < 3000; }
  _voWakeTick(force) {
    const run = this._voWakeOn() && this._voOn() && !!this._voSR() && !!this._h && !document.hidden && !this._voLis;
    /* it never gives up: whatever ends or fails, it is started again (a slow retry when something is really wrong) */
    if (!run) { if (this._voWk) this._voWakeStop(); }
    else if (this._voWk && this._voWkS) {
      /* health: a session that never really started, or one that sat idle for long, is replaced by a fresh one (some browsers leave a dead one behind, mostly after speaking) */
      const S = this._voWkS, now = Date.now(), age = now - S.t0;
      const dead = (!S.started && !S.audio && age > 4000) || (S.started && !S.audio && this._voAudioSeen && age > 6000);
      if (dead) { this._voWkZ = (this._voWkZ || 0) + 1; this._voWkZc = (this._voWkZc || 0) + 1; this._voWkLast = "the listener was stuck and was restarted"; this._voWakeStop(); this._voWkEnd = now; this._voWkNext = now + (this._voWkZc % 3 === 0 ? 1500 : 200); if (this._voWkZc % 3 === 0) { try { speechSynthesis.cancel(); } catch (e) {} } }
      else if (age > 30000 && now - S.act > 4000 && !(this._voAwait > now) && !(this._voMute > now)) { this._voWkRec = (this._voWkRec || 0) + 1; this._voWakeStop(); this._voWkEnd = now; this._voWkNext = now + 150; }
    }
    else if (!this._voWk && (force || Date.now() >= (this._voWkNext || 0) || Date.now() - (this._voWkAt || 0) > 8000)) {
      const SR = this._voSR(); let r; this._voWkAt = Date.now();
      try { r = new SR(); r.lang = this._voLang(); r.continuous = true; r.interimResults = true; r.maxAlternatives = 1; } catch (e) { this._voWkLast = "could not create the listener: " + ((e && e.message) || e); this._voWkNext = Date.now() + 4000; r = null; }
      if (r) {
        const S = { t0: Date.now(), started: false, audio: false, act: Date.now() }; this._voWkS = S; this._voWkN = (this._voWkN || 0) + 1;
        r.onstart = () => { S.started = true; this._voWakeErr = ""; this._voWkFail = 0; };
        r.onaudiostart = () => { S.audio = true; this._voAudioSeen = true; this._voWkZc = 0; };
        r.onspeechstart = r.onsoundstart = () => { S.act = Date.now(); };
        r.onresult = (e) => {
          S.act = Date.now(); this._voWkEnd = Date.now(); this._voWkLast = ""; this._voWakeErr = ""; this._voWkFail = 0;
          for (let i = e.resultIndex; i < e.results.length; i++) {
            const tx = e.results[i][0].transcript; this._voHeard = tx; const el = this.shadowRoot.querySelector(".voheard"); if (el) el.textContent = '"' + tx + '"';
            if (this._voOrbOn && this._voOrbSt === "listening" && Date.now() >= (this._voMute || 0)) { const ob = this.shadowRoot.querySelector(".voorbt"); if (ob) ob.textContent = tx; }
            if (e.results[i].isFinal) this._voHear(tx);
          }
        };
        r.onerror = (e) => {
          if (e.error === "not-allowed" || e.error === "service-not-allowed") { this._voWakeErr = "The microphone is blocked. Allow it for this site (it needs https), or tap the page once. Intellect keeps trying."; this._voWkFail = (this._voWkFail || 0) + 1; this._voWkNext = Date.now() + Math.min(15000, 2000 * this._voWkFail); this._voErr = this._voWakeErr; this._last = null; this._draw(true); }
          else if (e.error !== "no-speech" && e.error !== "aborted") this._voWkLast = e.error === "network" ? "network: the browser could not reach its speech service" : e.error === "audio-capture" ? "audio-capture: no microphone found" : e.error === "language-not-supported" ? "language-not-supported: change the language in Settings" : e.error;
        };
        r.onend = () => { if (this._voWk === r) this._voWk = null; this._voWkEnd = Date.now(); if (!(this._voWkNext > Date.now())) this._voWkNext = Date.now() + 250; };   /* the browser ends a session now and then: the next one starts a moment later */
        this._voWk = r; this._voWkNext = Date.now() + 250; this._voWkEnd = Date.now();
        try { r.start(); } catch (e) { this._voWk = null; this._voWkNext = Date.now() + 3000; this._voWkLast = "could not start: " + ((e && e.message) || e); }
      }
    }
    const st = this._voWakeOn() && this._voWakeRun() ? 1 : 0; if (st !== this._voWkSt) { this._voWkSt = st; this._last = null; this._draw(true); }
  }
  /* the wake word in a sentence: at its start (after "hey", "ok"), also when the recognizer writes it a little differently */
  _voWakeMatch(tx) {
    const re = /[\p{L}\p{N}]+/gu, tk = []; let m; while ((m = re.exec(tx))) tk.push({ w: m[0].toLowerCase(), e: m.index + m[0].length });
    const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
    for (const word of this._voWords()) {
      const ps = word.split(/\s+/);
      for (let i = 0; i < Math.min(tk.length, 3); i++) {
        let ok = true; for (let j = 0; j < ps.length; j++) { const t = tk[i + j]; if (!t || !(t.w === ps[j] || (ps[j].length >= 7 && lev(t.w, ps[j]) <= 1))) { ok = false; break; } }
        if (ok) return tk[i + ps.length - 1].e;
      }
    }
    return -1;
  }
  /* a finished sentence from the always-on listener: act only after the wake word (or in the few seconds after the word alone) */
  _voHear(tx) {
    tx = String(tx || "").trim(); if (!tx || Date.now() < (this._voMute || 0)) return;
    if (this._voAwait && Date.now() < this._voAwait) { this._voAwait = 0; return this._voSend(tx, "wake"); }
    const end = this._voWakeMatch(tx); if (end < 0) return;
    const cmd = tx.slice(end).replace(/^[\s,.:;!?-]+/, "");
    this._voChime("up");
    if (cmd) return this._voSend(cmd, "wake");
    this._voAwait = Date.now() + 8000; if (this._voCfg().orb !== false) this._voOrbShow("listening", "", 8000);
    if (this._voCfg().chime === false && this._voCfg().speak !== false) this._voSpeak("Yes?");
  }
  _voToast(t) { if (!this._voOpen) this._toast(t); }
  _voStop() { try { if (this._voRec) { this._voRec.onend = null; this._voRec.abort(); } } catch (e) {} this._voRec = null; this._voLis = false; }
  /* everything a command may act on, already limited to what this person may see */
  _voCtx() {
    const S = this._h.states, rooms = this._rooms().map((r) => ({ id: r.id, name: r.name })), targets = [];
    const TY = { lights: "lights", shades: "shades", climate: "climate", media: "media", switches: "switches", fans: "fans" };
    Object.keys(TY).forEach((type) => {
      let ids = []; try { ids = this._grpIds(type) || []; } catch (e) {}
      ids.forEach((id) => { if (S[id] && S[id].state !== "unavailable") targets.push({ id, name: this._nm(id), room: this._roomOf(id) || "", type, src: "ha" }); });
    });
    ["lights", "shades", "switches"].forEach((type) => {
      if ((type === "lights" || type === "shades") && !this._svOk(type)) return;
      this._grpKd(type).forEach((d) => targets.push({ id: d.id, name: d.name || "KNX device", room: d.room || "", type, src: "kd" }));
    });
    if (this._svOk("climate")) this._ktList().filter((t) => this._rmOk(t.room || "")).forEach((t) => targets.push({ id: t.id, name: t.name || "Thermostat", room: t.room || "", type: "climate", src: "kt" }));
    const scenes = this._scenes().map((s) => ({ key: s.key, name: s.nm }));
    /* things Intellect may only be asked about, never operate by voice: locks, doors and windows, temperature sensors */
    const watch = [], SEC = ["door", "garage", "gate", "window", "damper", "shutter"];
    Object.keys(S).forEach((id) => {
      const d = id.split(".")[0], a = S[id].attributes || {}, dc = a.device_class; if (this._hid(id) || !this._rmOk(this._roomOf(id)) || S[id].state === "unavailable") return;
      if (d === "lock" && this._svOk("security")) watch.push({ id, name: this._nm(id), room: this._roomOf(id) || "", type: "locks", src: "ha" });
      else if (this._svOk("security") && ((d === "cover" && dc && !SHADE_DC.includes(dc)) || (d === "binary_sensor" && ["door", "garage_door", "window", "opening"].includes(dc)))) watch.push({ id, name: this._nm(id), room: this._roomOf(id) || "", type: "doors", src: "ha" });
      else if (d === "sensor" && dc === "temperature") watch.push({ id, name: this._nm(id), room: this._roomOf(id) || "", type: "temp", src: "ha" });
    });
    const v = this._v || {};
    return { rooms, targets, watch, scenes, room: v.p === "room" && v.room ? v.room : "", pending: this._voPend || null, last: this._voLast || null };
  }
  async _voSend(text, src) {
    text = String(text || "").trim(); if (!text || !this._h) return;
    const wake = src === "wake", item = { q: text, a: "", ok: true, busy: true }; this._voHist = [...(this._voHist || []), item].slice(-6);
    this._voText = ""; this._voLive = ""; if (wake && this._voCfg().orb !== false) this._voOrbShow("thinking", text); else { this._last = null; this._draw(true); }
    let r;
    try { r = await this._voRun(text); } catch (e) { r = { say: "That did not work: " + this._err(e, "error"), ok: false }; }
    item.busy = false; item.a = r.say || (r.stop ? "OK" : "Done"); item.ok = r.ok !== false;
    if (!wake) this._voToast(item.a);
    this._last = null; this._draw(true);
    if (wake) this._voReply(r, true); else if (this._voCfg().speak !== false && r.say) this._voSpeak(r.say, r.lang);
    setTimeout(() => { try { const b = this.shadowRoot.querySelector(".vohist"); if (b) b.scrollTop = b.scrollHeight; } catch (e) {} }, 30);
  }
  /* ---------- questions about the home, time, weather and timers ---------- */
  _voState(t) {
    const S = this._h.states;
    if (t.src === "kd") {
      const d = this._kdList().find((x) => x.id === t.id); if (!d) return null;
      if (t.type === "shades") { const p = this._kdVal(d, "pos"); if (p == null) return null; const o = Math.max(0, Math.min(100, 100 - p)); return { on: o > 5, a: o >= 95 ? "open" : o <= 5 ? "closed" : "open " + Math.round(o) + " percent" }; }
      let v = this._kdVal(d, "sw"); if (v == null) v = this._kdVal(d, "dim"); if (v == null) return null; return { on: !!+v, a: +v ? "on" : "off" };
    }
    if (t.src === "kt") {
      const k = this._ktList().find((x) => x.id === t.id); if (!k) return null; const on = this._ktVal(k, "onoff");
      return { on: on == null ? true : !!+on, a: on != null && !+on ? "off" : "on", cur: this._ktVal(k, "temp"), tg: this._ktVal(k, "target") };
    }
    const e = S[t.id]; if (!e) return null; const st = e.state, a = e.attributes || {};
    if (st === "unavailable") return { on: null, a: "not responding" };
    if (t.type === "shades") { const p = a.current_position, o = st === "open" || st === "opening" || (p != null && p > 0); return { on: o, a: p != null && p > 0 && p < 100 ? "open " + Math.round(p) + " percent" : o ? "open" : "closed" }; }
    if (t.type === "climate") return { on: st !== "off", a: st === "off" ? "off" : st, cur: a.current_temperature, tg: a.temperature };
    if (t.type === "media") return { on: ["playing", "paused", "on", "buffering", "idle"].includes(st) && st !== "idle", a: ["off", "standby", "idle"].includes(st) ? "off" : st };
    if (t.type === "locks") return { on: st === "locked", a: st };
    if (t.type === "doors") { const o = ["open", "on", "opening"].includes(st); return { on: o, a: o ? "open" : "closed" }; }
    if (t.type === "temp") return { cur: parseFloat(st) };
    return { on: st === "on", a: st === "on" ? "on" : "off" };
  }
  _voQuery(p) {
    const NM = { lights: ["light", "lights"], shades: ["shade", "shades"], climate: ["thermostat", "thermostats"], media: ["media player", "media players"], switches: ["switch", "switches"], fans: ["fan", "fans"], locks: ["lock", "locks"], doors: ["door or window", "doors and windows"], temp: ["sensor", "sensors"] };
    const WANT = { on: [true, "on"], off: [false, "off"], open: [true, "open"], closed: [false, "closed"], locked: [true, "locked"], unlocked: [false, "unlocked"] };
    const rn = (id) => (this._rooms().find((r) => r.id === id) || {}).name || "", T = p.targets || [], num = (x) => (Math.round(+x * 10) / 10).toString(), the = (n) => "the " + String(n).replace(/^the\s+/i, "");
    const rows = T.map((t) => ({ t, st: this._voState(t) })).filter((o) => o.st);
    if (!rows.length) return { say: "I could not read that right now.", ok: false };
    if (p.qk === "temp") {
      const by = {}; rows.forEach((o) => { const k = o.t.room || o.t.id; (by[k] = by[k] || []).push(o); });
      const out = Object.keys(by).map((k) => {
        const L = by[k], cur = L.map((o) => o.st.cur).find((v) => v != null && Number.isFinite(+v)), tg = L.map((o) => o.st.tg).find((v) => v != null && Number.isFinite(+v)), place = L[0].t.room ? "in " + the(rn(L[0].t.room)) : "at " + the(L[0].t.name);
        if (cur == null) return tg != null ? "The thermostat " + place + " is set to " + num(tg) + " degrees" : "";
        return "It is " + num(cur) + " degrees " + place + (tg != null ? " and the thermostat is set to " + num(tg) : "");
      }).filter(Boolean);
      return out.length ? { say: out.slice(0, 4).join(". ") + "." } : { say: "I could not read the temperature.", ok: false };
    }
    const want = p.want ? WANT[p.want] : null, isOn = (o) => (want ? o.st.on === want[0] : o.st.on === true), wword = want ? want[1] : null;
    if (p.qk === "state" && rows.length === 1) {
      const o = rows[0], nm = the(o.t.name), a = o.st.a;
      if (want) { const yes = o.st.on === want[0]; return { say: (yes ? "Yes, " : "No, ") + nm + " is " + (yes ? want[1] : a) + "." }; }
      return { say: nm.charAt(0).toUpperCase() + nm.slice(1) + " is " + a + "." };
    }
    const types = [...new Set(rows.map((o) => o.t.type))], where = p.room ? " in " + the(rn(p.room)) : "", dw = { shades: "open", doors: "open", locks: "locked" };
    const out = types.map((ty) => {
      const L = rows.filter((o) => o.t.type === ty), n = L.filter(isOn).length, c = L.length, word = wword || dw[ty] || "on", nm = NM[ty][c === 1 ? 0 : 1];
      const names = (A) => { const x = A.map((o) => o.t.name); return x.length > 1 ? x.slice(0, -1).join(", ") + " and " + x[x.length - 1] : x[0] || ""; };
      if (p.qk === "count") return (n ? n : "No") + " " + NM[ty][n === 1 ? 0 : 1] + (n === 1 ? " is " : " are ") + word + where;
      if (p.qk === "list") return n ? "The " + NM[ty][1] + " that are " + word + where + (n > 6 ? ": " + n + " of " + c : ": " + names(L.filter(isOn))) : "No " + NM[ty][1] + " are " + word + where;
      if (p.qk === "any") return n ? "Yes, " + n + " of " + c + " " + NM[ty][1] + (n === 1 ? " is " : " are ") + word + where : "No, no " + NM[ty][1] + " are " + word + where;
      if (p.qk === "all") return n === c ? "Yes, all " + c + " " + NM[ty][1] + (c === 1 ? " is " : " are ") + word + where : "No, " + n + " of " + c + " " + NM[ty][1] + (n === 1 ? " is " : " are ") + word + where;
      return n + " of " + c + " " + nm + (n === 1 ? " is " : " are ") + word + where;
    });
    if (p.qk === "list" && out.every((x) => /^No /.test(x))) return { say: types.length > 1 ? "Nothing is " + (wword || "on") + where + "." : out[0] + "." };
    return { say: out.map((x) => x.replace(/\.$/, "")).join(". ") + "." };
  }
  _voTmLoad() { if (!this._voTm) { try { this._voTm = JSON.parse(localStorage.getItem("quint_votimers") || "[]").filter((x) => x && x.end > Date.now() - 600000); } catch (e) { this._voTm = []; } } return this._voTm; }
  _voTmSave() { try { localStorage.setItem("quint_votimers", JSON.stringify(this._voTm || [])); } catch (e) {} }
  _voDur(sec) { sec = Math.max(0, Math.round(sec)); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), x = sec % 60, p = []; if (h) p.push(h + (h === 1 ? " hour" : " hours")); if (m) p.push(m + (m === 1 ? " minute" : " minutes")); if (x && !h) p.push(x + (x === 1 ? " second" : " seconds")); return p.join(" and ") || "0 seconds"; }
  _voTimerTick() {
    const L = this._voTmLoad(); if (!L.length) return;
    const now = Date.now(), due = L.filter((x) => x.end <= now); if (!due.length) return;
    this._voTm = L.filter((x) => x.end > now); this._voTmSave();
    due.forEach((x) => { const say = "Your " + this._voDur(x.secs) + " timer is done."; this._voChime("down"); this._voToast(say); this._voOrbShow("speaking", say); this._voReply({ say }, true, true); setTimeout(() => this._voChime("down"), 900); });
  }
  _voMisc(p) {
    const o = this._voCfg();
    if (p.mk === "stop") { try { speechSynthesis.cancel(); } catch (e) {} this._voAwait = 0; return { say: "", stop: true }; }
    if (p.mk === "hello") return { say: "Hello! How can I help?" };
    if (p.mk === "thanks") return { say: "You're welcome." };
    if (p.mk === "help") return { say: "I can turn lights, shades, thermostats and scenes on and off, set the temperature and brightness, tell you what is on, whether a door is locked, the temperature, the time and the weather, and set timers. Start with the wake word." };
    if (p.mk === "time") return { say: "It is " + new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) + "." };
    if (p.mk === "date") return { say: "Today is " + new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) + "." };
    if (p.mk === "timer") { const L = this._voTmLoad(); L.push({ id: Date.now(), end: Date.now() + p.secs * 1000, secs: p.secs }); this._voTmSave(); return { say: "OK, a " + this._voDur(p.secs) + " timer, starting now." }; }
    if (p.mk === "timercancel") { const n = this._voTmLoad().length; this._voTm = []; this._voTmSave(); return { say: n ? "OK, " + (n > 1 ? "all timers are" : "the timer is") + " cancelled." : "There is no timer running." }; }
    if (p.mk === "timerleft") { const L = this._voTmLoad(); if (!L.length) return { say: "There is no timer running." }; return { say: L.map((x) => this._voDur((x.end - Date.now()) / 1000) + " left on the " + this._voDur(x.secs) + " timer").join(". ").replace(/^./, (c) => c.toUpperCase()) + "." }; }
    if (p.mk === "weather") {
      const S = this._h.states, id = Object.keys(S).find((i) => i.startsWith("weather.") && !(this._c.hide || []).includes(i)); if (!id) return { fallback: true };
      const e = S[id], a = e.attributes || {}, MAP = { "clear-night": "clear", partlycloudy: "partly cloudy", sunny: "sunny", cloudy: "cloudy", rainy: "rainy", pouring: "pouring rain", snowy: "snowy", "snowy-rainy": "snowy and rainy", fog: "foggy", windy: "windy", "windy-variant": "windy", lightning: "stormy", "lightning-rainy": "stormy with rain", hail: "hailing", exceptional: "unusual" };
      const cond = MAP[e.state] || String(e.state).replace(/[-_]/g, " "), t = a.temperature;
      return { say: "It is " + cond + (t != null && Number.isFinite(+t) ? " and " + Math.round(+t) + " degrees" : "") + " outside." };
    }
    return { say: "", ok: false };
  }
  /* ---------- the bubble at the bottom (Listening, Thinking, Speaking) and the sounds ---------- */
  _voOrbShow(st, tx, ms) {
    this._voOrbOn = true; this._voOrbSt = st; if (tx !== undefined) this._voOrbTx = tx; this._voOrbEnd = ms ? Date.now() + ms : 0; clearTimeout(this._voOrbH);
    this._last = null; this._draw(true);
  }
  _voOrbHide(delay) {
    clearTimeout(this._voOrbH);
    const go = () => { this._voOrbOn = false; this._voOrbEnd = 0; this._last = null; this._draw(true); };
    if (delay) this._voOrbH = setTimeout(go, delay); else go();
  }
  _voOrbTick() { if (this._voOrbOn && this._voOrbEnd && Date.now() > this._voOrbEnd && this._voOrbSt === "listening") this._voOrbHide(0); }
  _voOrb() {
    if (!this._voOrbOn || this._voOpen) return "";
    const st = this._voOrbSt || "listening", lab = { listening: "Listening…", thinking: "Thinking…", speaking: "" }[st] || "";
    return `<div class="voorb ${st}" data-vo="orbx" title="Tap to close"><i class="voorbo"></i><div class="voorbt">${this._esc(this._voOrbTx || lab)}</div></div>`;
  }
  _voChime(k) {
    if (this._voCfg().chime === false) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const c = (this._voAc = this._voAc || new AC()); if (c.state === "suspended") c.resume();
      const t0 = c.currentTime, f = k === "up" ? [660, 990] : [990, 520];
      f.forEach((hz, i) => { const o = c.createOscillator(), g = c.createGain(), t = t0 + i * 0.11; o.type = "sine"; o.frequency.value = hz; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.17); });
      this._voMute = Math.max(this._voMute || 0, Date.now() + 500);
    } catch (e) {}
  }
  /* what happens with an answer: shown, spoken, and (after the wake word) Intellect keeps listening for a follow-up for a few seconds, like Alexa */
  _voReply(r, wake, timer) {
    const o = this._voCfg(), say = r.say || "";
    if (r.stop) { this._voOrbHide(0); return; }
    const orb = (wake || timer) && o.orb !== false, follow = wake && !timer && this._voWakeOn() && (o.follow !== false || !!this._voPend) && !r.noFollow;
    if (orb && say) this._voOrbShow("speaking", say);
    let fin = false;
    const done = () => { if (fin) return; fin = true; if (wake && this._voWakeOn()) { this._voWakeStop(); this._voWkEnd = Date.now(); this._voWkNext = Date.now() + 300; } if (follow) { this._voAwait = Date.now() + 7000; if (orb) this._voOrbShow("listening", "", 7000); } else if (orb) this._voOrbHide(timer ? 5000 : 1200); };
    if (o.speak !== false && say) { this._voSpeak(say, r.lang, done); setTimeout(done, 3000 + 90 * say.length); } else setTimeout(done, orb && say ? 2500 : 0);
  }
  _voPrime() {   /* browsers only allow speech after a tap on the page: one silent word at the first tap unlocks it for the answers that come later */
    if (this._voPrimed || !window.speechSynthesis) return; this._voPrimed = true;
    try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); } catch (e) {}
  }
  _voBeep() { try { this._audioUnlock(); this._beep(false); } catch (e) {} }   /* the browser refused to speak: at least a sound tells that the command was done */
  _voSpeak(t, lang, cb) {
    try {
      const ss = window.speechSynthesis; if (!ss) { this._voSpkErr = "this browser cannot speak"; if (cb) setTimeout(cb, 600); return; }
      const txt = String(t), L = lang || "en-US";
      this._voMute = Date.now() + 1200 + 70 * txt.length;   /* the listener ignores what it hears while Intellect talks */
      this._voWakeStop(); this._voWkNext = Date.now() + 900 + 55 * txt.length;   /* and an open microphone silences the speaker on some phones: it is closed while Intellect talks and opens again afterwards */
      ss.cancel();
      setTimeout(() => {   /* speak right after cancel is dropped by some browsers: wait a moment */
        try {
          const u = new SpeechSynthesisUtterance(txt), V = ss.getVoices ? ss.getVoices() : [], lo = L.toLowerCase().replace("_", "-"), nz = (x) => String(x.lang || "").toLowerCase().replace("_", "-");
          let pref = "", rate = 1; try { pref = localStorage.getItem("quint_vovoice") || ""; rate = +localStorage.getItem("quint_vorate") || 1; } catch (e) {}
          const v = (pref && V.find((x) => x.name === pref)) || V.find((x) => nz(x) === lo) || V.find((x) => nz(x).split("-")[0] === lo.split("-")[0]);
          u.rate = Math.max(0.6, Math.min(1.6, rate));
          u.lang = v ? v.lang : L; if (v) u.voice = v;
          this._voSpkVoice = v ? v.name + " (" + v.lang + ")" : V.length ? "no voice for " + L + ", the default one" : "no voices installed";
          u.onstart = () => { this._voSpkOk = Date.now(); this._voSpkErr = ""; };
          u.onend = () => { this._voMute = Date.now() + 900; this._voWkNext = Date.now() + 500; if (cb) cb(); };
          u.onerror = (e) => { this._voSpkErr = (e && e.error) || "error"; this._voMute = Date.now() + 900; this._voWkNext = Date.now() + 500; if (this._voSpkErr === "not-allowed") this._voBeep(); if (cb) cb(); };
          if (ss.resume) ss.resume(); ss.speak(u);
        } catch (e) { this._voSpkErr = String((e && e.message) || e); }
      }, 80);
    } catch (e) {}
  }
  async _voRun(text) {
    const ctx = this._voCtx(), p = voiceParse(text, ctx);
    if (p.kind !== "ask") this._voPend = null;
    if (p.kind === "blocked") return { say: p.say, ok: false };
    if (p.kind === "ask") { this._voPend = p.pending; return { say: p.question }; }
    if (p.kind === "none") {
      if (p.say) return { say: p.say, ok: false };
      if (this._voHa()) return this._voAsk(text);
      return { say: "I did not understand that. Try for example: turn off the kitchen lights.", ok: false };
    }
    if (p.kind === "misc") { const r = this._voMisc(p); if (r.fallback) return this._voHa() ? this._voAsk(text) : { say: "I have no weather information here.", ok: false }; return r; }
    if (p.kind === "query") return this._voQuery(p);
    if (p.kind === "scene") {
      const sc = this._scenes().find((s) => s.key === p.scene.key); if (!sc) return { say: "I did not find that scene.", ok: false };
      if (sc.mine) this._applyScene(sc.mine); else await this._cs("scene", "turn_on", { entity_id: sc.ha });
      return { say: "Scene " + sc.nm + " is on." };
    }
    const r = await this._voExec(p);
    if (this._voCfg().short && r.ok !== false) r.say = "OK.";   /* like Alexa: just "OK" */
    return r;
  }
  /* what Home Assistant's own assistant (or an AI agent set up there) answers when Intellect does not know the command */
  async _voAsk(text) {
    const o = this._voCfg(), msg = { type: "conversation/process", text };
    if (o.lang) msg.language = String(o.lang).split("-")[0];   /* otherwise the assistant answers in the language of Home Assistant */
    if (o.agent) msg.agent_id = o.agent; if (this._voConv) msg.conversation_id = this._voConv;
    try {
      const r = await this._h.callWS(msg); if (r && r.conversation_id) this._voConv = r.conversation_id;
      const sp = r && r.response && r.response.speech && r.response.speech.plain && r.response.speech.plain.speech;
      return { say: sp || "Home Assistant had no answer.", ok: !(r && r.response && r.response.response_type === "error"), lang: o.lang || (this._h.language || (this._h.locale && this._h.locale.language)) || "en" };
    } catch (e) { return { say: "Home Assistant's assistant did not answer: " + this._err(e, "error"), ok: false }; }
  }
  async _voExec(p) {
    const H = this._h, cs = (d, s, x) => this._cs(d, s, x), S = H.states;
    const T = (p.targets || []).filter((t, i, a) => a.findIndex((u) => u.src === t.src && u.id === t.id) === i);
    if (!T.length) return { say: "I did not find anything to do that with.", ok: false };
    const rn = p.room ? (this._rooms().find((r) => r.id === p.room) || {}).name : "";
    const fix = (t) => { let a = t._act || p.act; if (t.type === "shades" && (a === "on" || a === "off")) a = a === "on" ? "open" : "close"; return a; };
    const by = {}, kx = [], kt = [], res = {}; let n = 0;
    const note = (type, a, nm) => { const k = type + "|" + a; (res[k] = res[k] || []).push(nm || ""); n++; }, nameOf = (src, id) => (T.find((x) => x.src === src && x.id === id) || {}).name || "";
    if (p.kind === "act") {
      T.forEach((t) => {
        const a = fix(t);
        if (t.src === "ha") {
          const dom = { lights: "light", switches: "switch", fans: "fan", shades: "cover", media: "media_player", climate: "climate" }[t.type];
          const sv = { on: "turn_on", off: "turn_off", toggle: "toggle", open: "open_cover", close: "close_cover", stop: "stop_cover", pause: "media_pause", play: "media_play" }[a]; if (!dom || !sv) return;
          if (t.type === "shades" && !["open_cover", "close_cover", "stop_cover"].includes(sv)) return;
          if (t.type !== "shades" && ["open_cover", "close_cover", "stop_cover"].includes(sv)) return;
          if (["pause", "play"].includes(a) && t.type !== "media") return;
          if (t.type === "climate" && !["turn_on", "turn_off"].includes(sv)) return;
          const k = dom + "|" + sv; (by[k] = by[k] || []).push(t.id); note(t.type, a, t.name);
        } else if (t.src === "kd") {
          const d = this._kdList().find((x) => x.id === t.id); if (!d) return; const w = (fn) => !!((d.s || {})[fn] || {}).w;
          if (t.type === "shades") { if (a === "stop" && w("stop")) kx.push([t.id, "stop", 1, t.type, a]); else if (a === "open" && w("move")) kx.push([t.id, "move", 0, t.type, a]); else if (a === "close" && w("move")) kx.push([t.id, "move", 1, t.type, a]); }
          else if (a === "on" || a === "off") { if (w("sw")) kx.push([t.id, "sw", a === "on" ? 1 : 0, t.type, a]); else if (w("dim")) kx.push([t.id, "dim", a === "on" ? 100 : 0, t.type, a]); }
          else if (a === "toggle") { const cur = this._kdVal(d, "sw"); if (w("sw")) kx.push([t.id, "sw", cur ? 0 : 1, t.type, a]); }
        } else if (t.src === "kt") {
          if (a === "on" || a === "off") kt.push([t.id, "onoff", a === "on" ? 1 : 0, t.type, a]);
        }
      });
    } else if (p.kind === "level") {
      T.forEach((t) => {
        const L = p.level;
        if (t.src === "ha") {
          if (t.type === "lights") { if (L <= 0) (by["light|turn_off"] = by["light|turn_off"] || []).push(t.id); else (by["light|turn_on|" + L] = by["light|turn_on|" + L] || []).push(t.id); note("lights", "level", t.name); }
          else if (t.type === "shades") { (by["cover|set_cover_position|" + L] = by["cover|set_cover_position|" + L] || []).push(t.id); note("shades", "level", t.name); }
        } else if (t.src === "kd") {
          const d = this._kdList().find((x) => x.id === t.id); if (!d) return; const w = (fn) => !!((d.s || {})[fn] || {}).w;
          if (t.type === "lights" && w("dim")) { kx.push([t.id, "dim", L, "lights", "level"]); }
          else if (t.type === "lights" && w("sw")) { kx.push([t.id, "sw", L > 0 ? 1 : 0, "lights", "level"]); }
          else if (t.type === "shades" && w("pos")) { kx.push([t.id, "pos", 100 - L, "shades", "level"]); }
          else if (t.type === "shades" && w("move")) { kx.push([t.id, "move", L >= 50 ? 0 : 1, "shades", "level"]); }
        }
      });
    } else if (p.kind === "temp") {
      T.forEach((t) => {
        if (t.src === "ha") {
          const s = S[t.id]; if (!s) return; const a = s.attributes || {}, mn = a.min_temp != null ? +a.min_temp : 5, mx = a.max_temp != null ? +a.max_temp : 35;
          const cur = a.temperature != null ? +a.temperature : a.current_temperature != null ? +a.current_temperature : 21;
          let v = p.value != null ? p.value : cur + p.delta; v = Math.round(Math.max(mn, Math.min(mx, v)) * 10) / 10;
          (by["climate|set_temperature|" + v] = by["climate|set_temperature|" + v] || []).push(t.id); note("climate", "temp", t.name);
        } else if (t.src === "kt") {
          const k = this._ktList().find((x) => x.id === t.id); if (!k) return; const lim = this._ktLim(k), cur = this._ktVal(k, "target");
          let v = p.value != null ? p.value : (cur == null ? 21 : cur) + p.delta; v = Math.round(Math.max(lim.mn, Math.min(lim.mx, v)) * 100) / 100;
          kt.push([t.id, "target", v, "climate", "temp"]);
        }
      });
    }
    let bad = "";
    for (const k of Object.keys(by)) {
      const [dom, sv, x] = k.split("|"), ids = by[k], d = x != null ? (dom === "light" ? { brightness_pct: +x } : dom === "cover" ? { position: +x } : { temperature: +x }) : {};
      try { for (let i = 0; i < ids.length; i += 100) await cs(dom, sv, { entity_id: ids.slice(i, i + 100), ...d }); } catch (e) { bad = this._err(e, "some devices did not answer"); }
    }
    for (const [id, fn, v, ty, a] of kx) { await this._kdSet(id, fn, fn === "pos" ? v : v); note(ty, a, nameOf("kd", id)); }
    for (const [id, fn, v, ty, a] of kt) { await this._kxSet(id, fn, v); note(ty, a, nameOf("kt", id)); }
    this._voLast = T.slice(0, 40);
    if (!n) return { say: "I could not do that with " + (p.kind === "act" ? "these devices." : "that."), ok: false };
    if (bad) return { say: "Some devices did not answer: " + bad, ok: false };
    /* the answer is a sentence that sounds right when it is spoken: "The kitchen light is turned on." */
    const NM = { lights: ["light", "lights"], shades: ["shade", "shades"], climate: ["thermostat", "thermostats"], media: ["media player", "media players"], switches: ["switch", "switches"], fans: ["fan", "fans"] };
    const VB = { on: "turned on", off: "turned off", open: "opened", close: "closed", stop: "stopped", toggle: "switched", pause: "paused", play: "playing" };
    const part = Object.keys(res).map((k) => {
      const [ty, a] = k.split("|"), L = res[k], c = L.length, one = c === 1 && L[0], subj = one ? "The " + L[0].replace(/^the\s+/i, "") : (c === 1 ? "The " + NM[ty][0] : "The " + c + " " + NM[ty][1] + (rn ? " in " + rn : "")), be = c === 1 ? "is" : "are";
      if (a === "level") return subj + " " + be + " set to " + p.level + " percent";
      if (a === "temp") return subj + " " + be + (p.value != null ? " set to " + p.value + " degrees" : p.delta > 0 ? " set warmer" : " set cooler");
      return subj + " " + be + " " + VB[a];
    });
    return { say: part.join(". ") + "." };
  }
  _voAct(a, d) {
    if (a === "open") {
      this._more = false; this._voOpen = true; this._voText = ""; this._voLive = ""; this._voPend = null; this._last = null; this._draw(true);
      return;
    }
    if (a === "close") { this._voClose(); return this._draw(true); }
    if (a === "send") { const i = this.shadowRoot.querySelector("[data-voin]"), t = (i && i.value) || this._voText || ""; if (i) i.value = ""; return this._voSend(t); }
    if (a === "chip") return this._voSend(d.vt || "");
    if (a === "orbx") { try { speechSynthesis.cancel(); } catch (e) {} this._voAwait = 0; this._voOrbHide(0); return; }
    if (a.startsWith("rate|")) { try { localStorage.setItem("quint_vorate", a.slice(5)); } catch (e) {} this._voAct("tspk", {}); this._last = null; this._draw(true); return; }
    if (a === "wakere") { this._voWakeErr = ""; this._voWakeStop(); this._voWkNext = 0; this._voWakeTick(true); this._last = null; this._draw(true); return; }
    if (a === "tspk") { this._voSpkErr = ""; this._voSpeak("Hello, this is Intellect. If you can hear me, the speaker works.", this._voCfg().lang); this._toast("Speaking…"); setTimeout(() => { this._last = null; this._draw(true); }, 2500); return; }
    if (a === "tmic") { this._voTestRes = "Listening… say something"; this._voTestOnly = true; this._voAct("mic", {}); return; }
    if (a === "tperm") { this._voPermQ(true); return; }
    if (a === "wake") { if (!this._voWakeOn() && !this._voSR()) { this._voErr = "This browser or app cannot listen, so the wake word is not available here."; this._last = null; return this._draw(true); } this._voErr = ""; return this._voWakeSet(!this._voWakeOn()); }
    if (a === "clear") { this._voHist = []; this._voPend = null; this._voLast = null; this._voConv = null; this._last = null; return this._draw(true); }
    if (a === "mic") {
      if (this._voLis) { this._voStop(); this._last = null; return this._draw(true); }
      const SR = this._voSR(); if (!SR) { this._voErr = "This browser or app cannot listen. Type the command, or use the microphone key of your keyboard."; this._last = null; return this._draw(true); }
      try { speechSynthesis.cancel(); } catch (e) {}
      this._voWakeStop(); this._voWkNext = Date.now() + 1500;
      const r = new SR(); this._voRec = r; r.lang = this._voLang(); r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
      let fin = "";
      r.onresult = (e) => { let tx = ""; for (let i = 0; i < e.results.length; i++) { tx += e.results[i][0].transcript; if (e.results[i].isFinal) fin = tx; } this._voLive = tx; this._voUpd(); };
      r.onerror = (e) => { this._voErr = e.error === "not-allowed" || e.error === "service-not-allowed" ? "The microphone is not allowed. Allow it for this site in the browser or app settings, or type the command." : e.error === "no-speech" ? "I heard nothing. Tap the microphone and try again." : e.error === "network" ? "Speech recognition needs the internet in this browser. Type the command instead." : e.error === "aborted" ? "" : "Could not listen (" + e.error + "). Type the command instead."; this._voLis = false; this._voRec = null; this._last = null; this._draw(true); };
      r.onend = () => { const tx = fin || this._voLive || ""; this._voLis = false; this._voRec = null; this._voLive = ""; const test = this._voTestOnly; this._voTestOnly = false; if (test) { this._voHeard = tx.trim(); this._voTestRes = tx.trim() ? "Heard: \"" + tx.trim() + "\"" : "Heard nothing: check the microphone permission and volume"; }
        this._last = null; this._draw(true); if (tx.trim() && !test) this._voSend(tx); };
      this._voErr = ""; this._voLive = ""; this._voLis = true; clearTimeout(this._voLisT); this._voLisT = setTimeout(() => { if (this._voLis) { this._voStop(); this._last = null; this._draw(true); } }, 20000);
      try { r.start(); } catch (e) { this._voLis = false; this._voRec = null; this._voErr = "Could not start the microphone. Type the command instead."; }
      this._last = null; this._draw(true); return;
    }
  }
  _voVoiceRows(row, E) {
    const ss = window.speechSynthesis, V = ss && ss.getVoices ? ss.getVoices() : []; let pref = "", rate = 1; try { pref = localStorage.getItem("quint_vovoice") || ""; rate = +localStorage.getItem("quint_vorate") || 1; } catch (e) {}
    if (ss && !this._voVc && ss.addEventListener) { this._voVc = 1; ss.addEventListener("voiceschanged", () => { if ((this._v || {}).tab === "ai") { this._last = null; this._draw(true); } }); }
    const sel = V.length ? `<select data-vovoice="1" style="width:220px"><option value="">Automatic</option>${V.map((v) => `<option value="${E(v.name)}" ${pref === v.name ? "selected" : ""}>${E(v.name + " (" + v.lang + ")")}</option>`).join("")}</select>` : "no voices found on this device";
    return row("Voice on this device", "the voice that speaks the answers. Every device has its own list. Pick the most natural one", sel) +
      row("Speaking speed", "on this device", `<div class="seg sm">${[[0.85, "Slow"], [1, "Normal"], [1.15, "Fast"]].map(([v, n]) => `<button class="${Math.abs(rate - v) < 0.05 ? "on" : ""}" data-vo="rate|${v}">${n}</button>`).join("")}</div>`);
  }
  _voPermQ(force) {
    if (!force && this._voPerm) return; this._voPerm = "checking";
    try { navigator.permissions.query({ name: "microphone" }).then((p) => { this._voPerm = p.state; p.onchange = () => { this._voPerm = p.state; }; this._last = null; this._draw(true); }, () => { this._voPerm = "unknown"; this._last = null; this._draw(true); }); } catch (e) { this._voPerm = "unknown"; }
  }
  /* what works on this device: shown in Settings, AI assistant, Voice check */
  _voDiag() {
    this._voPermQ(false);
    const SR = !!this._voSR(), ss = !!window.speechSynthesis, V = ss && speechSynthesis.getVoices ? speechSynthesis.getVoices() : [], sec = window.isSecureContext !== false, on = this._voWakeOn(), run = this._voWakeRun();
    return [
      ["Secure page (https)", sec ? "yes" : "no: the microphone and speech recognition need an https address", sec],
      ["Speech recognition", SR ? "available" : "not available in this browser or app: use Chrome or Edge", SR],
      ["Microphone permission", this._voPerm || "unknown", this._voPerm === "granted" ? true : this._voPerm === "denied" ? false : null],
      ["Speech output", ss ? (V.length ? V.length + " voices found" : "no voices found: install a text-to-speech engine on the device") : "not available in this browser or app", ss && V.length > 0],
      ["Voice used last", this._voSpkVoice || "not used yet", null],
      ["Spoken last", this._voSpkErr ? "error: " + this._voSpkErr : this._voSpkOk ? "ok" : "not yet", this._voSpkErr ? false : this._voSpkOk ? true : null],
      ["Listening language", this._voLang(), null],
      ["Wake word listener", !on ? "off on this device" : !SR ? "not possible here" : this._voWakeErr ? this._voWakeErr : run ? "listening" : "waiting to start (tap the page once)", !on ? null : run && !this._voWakeErr],
      ["Listener sessions", on ? (this._voWkN || 0) + " started, " + (this._voWkZ || 0) + " restarted because stuck, " + (this._voWkRec || 0) + " refreshed" : "off", null],
      ["Wake words", this._voWords().map((w) => '"' + w + '"').join(", "), null],
      ["Last heard", this._voHeard ? '"' + this._voHeard + '"' : "nothing yet", null],
      ["Last listener error", this._voWkLast || "none", this._voWkLast ? false : null],
    ];
  }
  _voUpd() { const e = this.shadowRoot.querySelector(".volive"); if (e) e.textContent = this._voLive || "Listening…"; }
  _voSheet() {
    if (!this._voOpen) return "";
    const E = (x) => this._esc(x), SR = !!this._voSR(), H = this._voHist || [], lis = !!this._voLis, o = this._voCfg();
    const ex = ["Turn off the kitchen lights", "Which lights are on?", "What time is it?", "Set a timer for 5 minutes", "Close all shades", "Make the bedroom warmer"];
    const sc = this._scenes().slice(0, 2).map((s) => "Activate " + s.nm);
    const chips = [...ex.slice(0, 4), ...sc].map((t) => `<button class="vochip" data-vo="chip" data-vt="${E(t)}">${E(t)}</button>`).join("");
    return `<div class="ov" data-voov="bg"><div class="dlg vodlg"><div class="shd"><span>Voice assistant</span><button class="ib2" data-vo="close" title="Close">✕</button></div>
      <div class="vohist">${H.length ? H.map((h) => `<div class="voq">${E(h.q)}</div><div class="voa ${h.ok ? "" : "bad"}">${h.busy ? "…" : E(h.a)}</div>`).join("") : `<div class="vohelp">Say or type what you want, for example:</div><div class="vochips">${chips}</div>`}</div>
      ${this._voErr ? `<div class="voerr">${E(this._voErr)}</div>` : ""}
      <div class="vomic"><button class="vobtn ${lis ? "on" : ""}" data-vo="mic" title="${SR ? (lis ? "Stop" : "Speak") : "Speech recognition is not available here"}" ${SR ? "" : "disabled"}>${MIC_I}</button><div class="volive">${lis ? E(this._voLive || "Listening…") : SR ? "Tap the microphone and speak" : "Speech input is not available here: type below"}</div></div>
      ${SR ? `<div class="vowk"><div><b>Wake word</b><small>${this._voWakeOn() ? "listening: say " + E(this._voWords().map((w) => '"' + w + '"').join(" or ")) + " and then the command" : "listen all the time on this device and act after " + E(this._voWords().map((w) => '"' + w + '"').join(" or "))}</small></div><button class="sw ${this._voWakeOn() ? "on" : ""}" data-vo="wake" title="Wake word"></button></div>
      ${SR && this._voWakeOn() ? `<div class="vost">${this._voWakeErr ? E(this._voWakeErr) : this._voWakeRun() ? "Listening for the wake word. Heard: " : "Starting the wake word listener… tap the page once if it does not start. Heard: "}<span class="voheard">${this._voHeard ? E('"' + this._voHeard + '"') : "nothing yet"}</span>${this._voWkLast ? " · " + E(this._voWkLast) : ""} <button class="vochip" data-vo="wakere">Restart</button></div>` : ""}
      ${!window.isSecureContext && window.isSecureContext !== undefined ? '<div class="voerr">This page is not https, so the browser blocks the microphone.</div>' : ""}
      <div class="vowk vowe"><div><b>Your wake word</b><small>one or more words, separated by commas. Empty uses ${E(String(this._voCfg().word || "quint, intellect"))}</small></div><input type="text" data-voword="1" value="${E(this._voMyWord())}" placeholder="${E(String(this._voCfg().word || "quint, intellect"))}" autocomplete="off" autocapitalize="off" style="width:150px"></div>` : ""}
      <div class="voin"><input type="text" data-voin="1" placeholder="Type a command" autocomplete="off" enterkeyhint="send" value="${E(this._voText || "")}"><button class="sbtn" data-vo="send">Send</button></div>
      <div class="vofoot">${H.length ? '<button class="vochip" data-vo="clear">Clear</button>' : ""}<span>${this._voHa() ? "Not understood commands go to Home Assistant's assistant." : "Locks, doors, garage and alarm are never operated by voice."}</span></div>
    </div></div>`;
  }
  _applyScene(sc) {
    const cs = (d, sv, x) => this._cs(d, sv, x);
    (sc.items || []).forEach((it) => {
      if (!this._h.states[it.e]) return;
      const d = it.e.split(".")[0], on = !["off", "closed", "standby", "unavailable", "unknown"].includes(it.st);
      if (d === "light") return it.st === "off" ? cs("light", "turn_off", { entity_id: it.e }) : cs("light", "turn_on", { entity_id: it.e, ...(it.b != null ? { brightness: it.b } : {}), ...(it.k ? { color_temp_kelvin: it.k } : it.rgb ? { rgb_color: it.rgb } : {}) });
      if (d === "cover") return it.p != null ? cs("cover", "set_cover_position", { entity_id: it.e, position: it.p }) : cs("cover", it.st === "closed" ? "close_cover" : "open_cover", { entity_id: it.e });
      if (d === "climate") { if (it.st === "off") return cs("climate", "turn_off", { entity_id: it.e }); cs("climate", "set_hvac_mode", { entity_id: it.e, hvac_mode: it.st }); if (it.t != null) cs("climate", "set_temperature", { entity_id: it.e, temperature: it.t }); return; }
      if (d === "media_player") { if (!on) return cs("media_player", "turn_off", { entity_id: it.e }); if (it.v != null) cs("media_player", "volume_set", { entity_id: it.e, volume_level: it.v }); return; }
      if (d === "fan") return on ? cs("fan", "turn_on", { entity_id: it.e, ...(it.p != null ? { percentage: it.p } : {}) }) : cs("fan", "turn_off", { entity_id: it.e });
      cs("homeassistant", on ? "turn_on" : "turn_off", { entity_id: it.e });
    });
    this._toast(sc.name + " ✓");
  }
  _sceneOn(sc) {
    const H = this._h.states, items = sc.items || [];
    if (!items.length) return false;
    return items.every((it) => {
      const s = H[it.e]; if (!s) return false;
      const a = s.attributes, d = it.e.split(".")[0], offIt = ["off", "closed", "standby"].includes(it.st);
      if (d === "light") return it.st === "off" ? s.state === "off" : s.state === "on" && (it.b == null || Math.abs((a.brightness || 0) - it.b) <= 13);
      if (d === "cover") return it.p != null ? Math.abs((a.current_position == null ? -99 : a.current_position) - it.p) <= 5 : s.state === it.st;
      if (d === "climate") return s.state === it.st && (it.t == null || a.temperature === it.t);
      if (d === "media_player") return (["off", "standby"].includes(s.state) === offIt) && (it.v == null || Math.abs((a.volume_level || 0) - it.v) < 0.06);
      return (["off", "closed", "standby"].includes(s.state)) === offIt;
    });
  }
  _scenes() {
    const H = this._h.states, out = this._myScenes().filter((s) => this._sceneOk(s)).map((s) => ({ key: s.sc + ":" + s.id, nm: s.name, on: this._sceneOn(s), mine: s, ha: "" }));
    const ids = Object.keys(H).filter((i) => i.startsWith("scene.") && !this._c.hide.includes(i));
    let best = "", bt = 0;
    ids.forEach((i) => { const t = Date.parse(H[i].state); if (t > bt) { bt = t; best = i; } });
    ids.forEach((i) => out.push({ key: i, nm: this._nm(i), on: i === best && Date.now() - bt < 6 * 3600e3, ha: i }));
    return out.slice(0, 12);
  }
  _scAct(a, v) {
    const find = (key) => { const [k, id] = [key.slice(0, key.indexOf(":")), key.slice(key.indexOf(":") + 1)]; return this._myScenes().find((s) => s.sc === k && s.id === id); };
    if (a === "run") { const s = find(v); if (s) this._applyScene(s); return; }
    if (a === "h3hr") { this._hr = v; try { localStorage.setItem("quint_h3hr", v); } catch (e) {}
      this.shadowRoot.querySelectorAll(".h3hr button").forEach((x) => x.classList.toggle("on", x.dataset.sc === "h3hr|" + v));
      this._last = null; this._draw(true); setTimeout(() => this._h3dBackAll(true), 150); setTimeout(() => this._h3dBackAll(true), 1200); return; }
    if (a === "h3v") { try { localStorage.setItem("quint_h3dv", v === "3d" ? "3d" : "tiles"); } catch (e) {} this._last = null; return this._draw(true); }
    if (a === "h3") { try { if (v === "1") localStorage.removeItem("quint_h3d"); else localStorage.setItem("quint_h3d", "0"); } catch (e) {} this._last = null; return this._draw(true); }
    if (a === "ntfd") {
      try {
        if (!v) localStorage.removeItem("quint_ntf");
        else {
          const i = v.indexOf("|"), k = v.slice(0, i), x = v.slice(i + 1), o = this._ntfPers() || {};
          if (k === "on") o.on = x === "1"; else if (k === "sound") { if (["phone", "beep", "off"].includes(x)) o.sound = x; delete o.snd; delete o.bro; if (x === "phone" && window.Notification && Notification.permission === "default") Notification.requestPermission().then(() => { this._last = null; this._draw(true); }); } else if (k === "mins") o.mins = +x; else if (k.startsWith("t:") && NT[k.slice(2)]) (o.types = o.types || {})[k.slice(2)] = x === "1";
          localStorage.setItem("quint_ntf", JSON.stringify(o));
        }
      } catch (e) {}
      this._last = null; return this._draw(true);
    }
    if (a === "scrd") {
      try { if (!v) localStorage.removeItem("quint_scr"); else { const i = v.indexOf("|"), k = v.slice(0, i), x = v.slice(i + 1), o = this._scrPers() || {}; if (["awake", "night"].includes(k)) o[k] = x === "1"; else if (k === "idle") o.idle = x; else o[k] = +x; localStorage.setItem("quint_scr", JSON.stringify(o)); } } catch (e) {}
      this._wkT = 0; this._ambHide(); this._last = null; return this._draw(true);
    }
    if (a === "ntfperm") { if (window.Notification && Notification.permission === "default") Notification.requestPermission().then(() => { this._last = null; this._draw(true); }); return; }
    if (a === "ntftest") { this._notify({ type: "test", title: "Test alert", msg: "This is how alerts sound on this device", force: true }); return; }
    if (a === "ambprev") { if (["aurora", "night", "analog", "frame", "home"].includes(v)) { this._ambHide(); this._ambShow(v, true); } return; }
    if (a === "ckd") { try { if (v === "analog" || v === "digital") localStorage.setItem("quint_ck", v); else localStorage.removeItem("quint_ck"); } catch (e) {} this._last = null; return this._draw(true); }
    if (a === "ctd") { try { if (v === "1" || v === "0") localStorage.setItem("quint_ct", v); else localStorage.removeItem("quint_ct"); } catch (e) {} this._last = null; return this._draw(true); }
    if (a === "tsd") { try { if (TSIZES[v]) localStorage.setItem("quint_ts", v); else localStorage.removeItem("quint_ts"); } catch (e) {} this._applyTs(); return this._draw(true); }
    if (a === "ordreset") { try { localStorage.removeItem("quint_ord"); localStorage.removeItem("quint_svo"); localStorage.removeItem("quint_hbo"); localStorage.removeItem("quint_hlay"); localStorage.removeItem("quint_hlist"); localStorage.removeItem("quint_hfree"); } catch (e) {} this._toast("Back to the shared order"); return this._draw(true); }
    if (a === "new") { this._sd = { name: "", scope: this._admin() ? "s" : "l", room: "", q: "", sel: new Set(Object.keys(this._h.states).filter((i) => ["lights", "shades", "climate"].includes(this._svcOf(i)) && !this._c.hide.includes(i))) }; return this._draw(true); }
    if (a === "re") { const s = find(v); if (!s) return; this._sd = { name: s.name, scope: s.sc, room: s.room || "", q: "", edit: v, sel: new Set((s.items || []).map((x) => x.e)) }; return this._draw(true); }
    if (a === "del") {
      const s = find(v); if (!s) return;
      if (s.sc === "s" && !this._admin()) return this._toast("Only an admin can remove shared scenes");
      if (!confirm(`Delete scene "${s.name}"?`)) return;
      if (s.sc === "s") { this._c.scenes = (this._c.scenes || []).filter((x) => x.id !== s.id); this._save(); } else this._lscSave(this._lsc().filter((x) => x.id !== s.id));
      return this._draw(true);
    }
    const D = this._sd; if (!D) return;
    if (a === "cancel") { this._sd = null; return this._draw(true); }
    if (a === "tog") { D.sel.has(v) ? D.sel.delete(v) : D.sel.add(v); return this._draw(true); }
    if (a === "none") { D.sel.clear(); return this._draw(true); }
    if (a === "shown") { this._scList().forEach((i) => D.sel.add(i)); return this._draw(true); }
    if (a === "save") {
      const q = this.shadowRoot.getElementById("sc-name"), name = ((q && q.value) || D.name || "").trim().replace(/[<>"']/g, "").slice(0, 24), err = (t) => { const e = this.shadowRoot.getElementById("sc-err"); if (e) e.textContent = t; };
      if (!name) return err("Give the scene a name");
      const items = [...D.sel].map((i) => this._snapOf(i)).filter(Boolean);
      if (!items.length) return err("Pick at least one device");
      if (D.edit) {
        const [k, id] = [D.edit.slice(0, D.edit.indexOf(":")), D.edit.slice(D.edit.indexOf(":") + 1)];
        if (k === "s") { const x = (this._c.scenes || []).find((s) => s.id === id); if (x) { x.name = name; x.items = items; x.room = D.room || ""; this._save(); } }
        else { const l = this._lsc(), x = l.find((s) => s.id === id); if (x) { x.name = name; x.items = items; x.room = D.room || ""; this._lscSave(l); } }
      } else if (D.scope === "s" && this._admin()) { (this._c.scenes = this._c.scenes || []).push({ id: this._uid(), name, room: D.room || "", items }); this._save(); }
      else { const l = this._lsc(); l.push({ id: this._uid(), name, room: D.room || "", items }); this._lscSave(l); }
      this._sd = null; this._toast("Scene saved"); return this._draw(true);
    }
  }
  /* ---------- schedules (timed automations, run by the Home Assistant server) ---------- */
  _schedOk() { return this._admin() || this._mgr() || !!(this._c && this._c.schedAll); }
  async _auLoad() {
    if (this._auBusy || !this._h || !this._h.callApi) return; this._auBusy = true;
    const keep = this._schl; this._schl = keep || null;
    try { const d = await this._h.callApi("GET", "quint/auto"); this._schl = { items: (d && d.items) || [], can: !!(d && d.can), at: Date.now(), err: d && d.can === false ? "You are not allowed to use schedules" : "" }; }
    catch (e) { this._schl = { items: (keep && keep.items) || [], at: Date.now(), err: "Schedules could not be loaded" }; }
    this._auBusy = false; if (this._v && this._v.p === "settings" && this._v.tab === "sched") { this._last = null; this._draw(true); }
  }
  async _auPost(b) {
    try { const d = await this._h.callApi("POST", "quint/auto", b); if (d && d.items) this._schl = { items: d.items, can: true, at: Date.now(), err: "" }; return d || {}; }
    catch (e) { return { err: (e && (e.body && e.body.message || e.message)) || "Not saved" }; }
  }
  _auActs(t, id, kind) {
    if (t === "kt") return ["on", "off", "sp"];
    if (t === "kd") return { light: ["on", "off", "dim"], switch: ["on", "off"], shutter: ["open", "close"] }[kind] || [];
    const d = id.split(".")[0];
    return { light: ["on", "off", "bright"], cover: ["open", "close", "pos"], climate: ["off", "heat", "cool", "auto", "temp"], scene: ["run"], script: ["run"] }[d] || ["on", "off"];
  }
  _auCands() {
    const H = this._h.states, D = this._ad, out = [], ok = ["lights", "shades", "climate", "media"];
    Object.keys(H).forEach((i) => {
      const d = i.split(".")[0];
      const kd = this._c.kinds && KINDS[this._c.kinds[i]];
      if (!(ok.includes(this._svcOf(i)) || ["switch", "fan", "input_boolean", "scene", "script", "humidifier", "siren"].includes(d) || (kd && ["light", "cover", "climate", "media_player"].includes(d))) || (this._c.hide || []).includes(i) || !this._entOk(i)) return;
      out.push({ key: "e:" + i, t: "e", id: i, name: this._nm(i), sub: (kd ? kd[0] + " · " : "") + H[i].state, grp: kd ? kd[0] : this._svcOf(i) || d, acts: this._auActs("e", i) });
    });
    this._kdList().forEach((x) => { if (["light", "switch", "shutter"].includes(x.kind) && this._rmOk(x.room)) out.push({ key: "kd:" + x.id, t: "kd", id: x.id, name: x.name || "KNX device", sub: "KNX " + x.kind, grp: "knx", acts: this._auActs("kd", x.id, x.kind) }); });
    this._ktList().forEach((x) => { if (this._rmOk(x.room) && this._svOk("climate")) out.push({ key: "kt:" + x.id, t: "kt", id: x.id, name: x.name || "KNX thermostat", sub: "KNX thermostat", grp: "knx", acts: this._auActs("kt", x.id) }); });
    return out.filter((c) => !D.q || (c.id + " " + c.name).toLowerCase().includes(D.q)).sort((a, b) => this._cmp(a.name, b.name));
  }
  _auB() { return this._ad.blocks[this._ad.cur] || this._ad.blocks[0]; }
  _auNew() { return { id: "", name: "", time: "07:00", days: [], once: false, on: true, sel: {} }; }
  /* what is typed in the open form goes into its schedule before the form changes */
  _auKeep() { if (!this._ad) return; const R = this.shadowRoot, B = this._auB(), n = R.getElementById("au-name"), tm = R.getElementById("au-time"); if (n) B.name = n.value; if (tm && tm.value) B.time = tm.value; }
  /* the name and time fields keep their old text when the form changes to another schedule: put the right text in */
  _auSync() { if (!this._ad) return; const R = this.shadowRoot, B = this._auB(), n = R.getElementById("au-name"), tm = R.getElementById("au-time"); if (n && n.value !== (B.name || "")) n.value = B.name || ""; if (tm && tm.value !== B.time) tm.value = B.time || ""; }
  _auAct(a, v) {
    const L = (this._schl && this._schl.items) || [];
    if (this._ad && a !== "new" && a !== "edit") this._auKeep();
    if (a === "new") { this._ad = { cur: 0, q: "", blocks: [this._auNew()] }; return this._draw(true); }
    if (a === "edit") {
      const x = L.find((y) => y.id === v); if (!x) return;
      const sel = {}; x.items.forEach((it) => { sel[it.t + ":" + it.id] = { ...it }; });
      this._ad = { cur: 0, q: "", blocks: [{ id: x.id, name: x.name, time: x.time, days: [...(x.days || [])], once: !!x.once, on: x.on !== false, sel }] }; return this._draw(true);
    }
    if (a === "cancel") { this._ad = null; return this._draw(true); }
    const D = this._ad, B = D && this._auB();
    if (a === "day" && D) { const n = +v, s = new Set(B.days); s.has(n) ? s.delete(n) : s.add(n); B.days = [...s].sort(); return this._draw(true); }
    if (a === "once" && D) { B.once = v === "1"; return this._draw(true); }
    if (a === "add" && D) { D.blocks.push(this._auNew()); D.cur = D.blocks.length - 1; D.q = ""; this._draw(true); return this._auSync(); }
    if (a === "copy" && D) { const c = JSON.parse(JSON.stringify(B)); c.id = ""; c.name = ""; D.blocks.push(c); D.cur = D.blocks.length - 1; this._draw(true); return this._auSync(); }
    if (a === "pick" && D) { D.cur = Math.max(0, Math.min(D.blocks.length - 1, +v)); D.q = ""; this._draw(true); return this._auSync(); }
    if (a === "rm" && D) { if (D.blocks.length > 1) { D.blocks.splice(+v, 1); D.cur = Math.max(0, Math.min(D.cur, D.blocks.length - 1)); } this._draw(true); return this._auSync(); }
    if (a === "tog" && D) {
      const c = this._auCands().find((y) => y.key === v); if (!c) return;
      if (B.sel[v]) delete B.sel[v]; else { const act = c.acts[0], it = { t: c.t, id: c.id, a: act }; if (AU_V[act]) it.v = AU_V[act][3]; B.sel[v] = it; }
      return this._draw(true);
    }
    if (a === "none" && D) { B.sel = {}; return this._draw(true); }
    if (a === "save" && D) {
      const R = this.shadowRoot, err = (t) => { const e = R.getElementById("au-err"); if (e) e.textContent = t; };
      for (let i = 0; i < D.blocks.length; i++) {
        const b = D.blocks[i], at = D.blocks.length > 1 ? "Schedule " + (i + 1) + ": " : "", bad = (m) => { D.cur = i; this._draw(true); setTimeout(() => err(at + m), 30); };
        if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(b.time || "")) return bad("choose the time of day");
        if (!Object.keys(b.sel).length) return bad("choose at least one device");
        if (Object.values(b.sel).some((x) => AU_V[x.a] && !isFinite(x.v))) return bad("a value is missing");
      }
      const run = async () => {
        for (const b of D.blocks) {
          const name = (b.name || "").trim().replace(/[<>"']/g, "").slice(0, 40) || "Schedule " + b.time;
          const r = await this._auPost({ op: "save", auto: { id: b.id || this._uid(), name, time: b.time, days: b.days, once: b.once, on: b.on, items: Object.values(b.sel) } });
          if (r.err || !r.ok) { err(r.err || "Not saved"); return; }
        }
        const n = D.blocks.length; this._ad = null; this._toast(n > 1 ? n + " schedules saved" : "Schedule saved"); this._last = null; this._draw(true);
      };
      run(); return;
    }
    if (a === "del") { if (this._auDel !== v) { this._auDel = v; this._last = null; this._draw(true); return; } this._auDel = null; this._auPost({ op: "del", id: v }).then(() => { this._last = null; this._draw(true); }); return; }
    if (a === "on") { const x = L.find((y) => y.id === v); if (!x) return; x.on = !x.on; this._last = null; this._draw(true); this._auPost({ op: "on", id: v, on: x.on }).then(() => { this._last = null; this._draw(true); }); return; }
    if (a === "run") { this._toast("Running…"); this._auPost({ op: "run", id: v }).then((r) => { const x = ((this._schl && this._schl.items) || []).find((y) => y.id === v), l = x && x.last; this._toast(r.err ? r.err : l ? (l.fail ? l.ok + " done, " + l.fail + " failed" : "Done: " + l.ok + " device" + (l.ok === 1 ? "" : "s")) : "Done"); this._last = null; this._draw(true); }); }
  }
  _auDialog() {
    const D = this._ad; if (!D) return "";
    const E = (t) => this._esc(t), B = this._auB(), C = this._auCands(), DN = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], n = Object.keys(B.sel).length, many = D.blocks.length > 1;
    const GN = { lights: "Lights", shades: "Shades", climate: "Climate", media: "Media", knx: "KNX", switch: "Switches", fan: "Fans", input_boolean: "Switches", scene: "Scenes", script: "Scripts" };
    const shown = new Set(C.map((c) => c.key));
    const picked = Object.keys(B.sel).filter((k) => !shown.has(k)).map((k) => ({ key: k, t: B.sel[k].t, id: B.sel[k].id, name: B.sel[k].id, sub: "not in the list", grp: "x", acts: this._auActs(B.sel[k].t, B.sel[k].id, ((this._kdList().find((y) => y.id === B.sel[k].id) || {}).kind)) }));
    const grp = {}; C.concat(picked).slice(0, 220).forEach((c) => { (grp[c.grp] = grp[c.grp] || []).push(c); });
    const rows = Object.keys(grp).map((g) => `<div class="gtl">${E(GN[g] || g)}</div>` + grp[g].map((c) => {
      const x = B.sel[c.key], v = x && AU_V[x.a];
      return `<div class="srow2" style="flex-wrap:wrap"><div class="grow"><div class="nm2">${E(c.name)}</div><div class="lbl">${E(c.sub)}</div></div><button class="sw ${x ? "on" : ""}" data-au="tog|${E(c.key)}"></button>` +
        (x ? `<div style="flex-basis:100%;display:flex;gap:8px;align-items:center;margin-top:4px"><select data-adf="a|${E(c.key)}" style="flex:1">${c.acts.map((a) => `<option value="${a}" ${x.a === a ? "selected" : ""}>${AU_N[a]}</option>`).join("")}</select>${v ? `<input type="number" data-adf="v|${E(c.key)}" min="${v[1]}" max="${v[2]}" step="${v[0] === "°" ? 0.5 : 1}" value="${x.v == null ? v[3] : x.v}" style="width:84px"><span class="lbl">${v[0]}</span>` : ""}</div>` : "") + `</div>`;
    }).join("")).join("");
    const chips = `<div class="auch">${D.blocks.map((b, i) => `<button class="${i === D.cur ? "on" : ""}" data-au="pick|${i}"><b>${E(b.time || "--:--")}</b><small>${E(b.name || (Object.keys(b.sel).length + " device" + (Object.keys(b.sel).length === 1 ? "" : "s")))}</small></button>`).join("")}<button class="auadd" data-au="add|" title="Add another schedule">＋</button></div>`;
    return `<div class="ov"><div class="dlg"><h1 style="font-size:28px">${B.id ? "Edit schedule" : many ? "New schedules" : "New schedule"}</h1>
      ${chips}
      <div class="lbl" style="margin:4px 0 0">${many ? "Schedule " + (D.cur + 1) + " of " + D.blocks.length + " · " : ""}tap ＋ to add another one, they are all saved together</div>
      <input type="text" id="au-name" data-adf="name" placeholder="Name, e.g. Lights on at sunset" value="${E(B.name)}" maxlength="40" style="margin-top:10px">
      <div class="lbl" style="margin:12px 0 4px">Time of day</div><input type="time" id="au-time" data-adf="time" value="${E(B.time)}">
      <div class="lbl" style="margin:12px 0 4px">Days · none chosen means every day</div><div class="seg sm" style="flex-wrap:wrap">${DN.map((d, i) => `<button class="${B.days.includes(i) ? "on" : ""}" data-au="day|${i}">${d}</button>`).join("")}</div>
      <div class="srow2" style="margin-top:10px"><div class="grow"><div class="nm2">Only once</div><div class="lbl">runs the next time it is due, then switches itself off</div></div><button class="sw ${B.once ? "on" : ""}" data-au="once|${B.once ? 0 : 1}"></button></div>
      <div class="lbl" style="margin:12px 0 4px">Devices · ${n} selected</div><input type="text" data-adq placeholder="Search" value="${E(D.q)}">
      <div class="btns" style="margin:8px 0"><button data-au="none|">Clear</button>${B.id ? "" : `<button data-au="copy|">Copy to a new schedule</button>`}${many ? `<button data-au="rm|${D.cur}">Remove this schedule</button>` : ""}</div>
      <div style="max-height:30vh;overflow:auto">${rows || '<div class="lbl">No devices found.</div>'}</div>
      <div class="lbl" style="margin-top:8px">Locks, alarms, garage doors, door and window covers are never operated by a schedule.</div>
      <div class="err" id="au-err"></div><div class="btns"><button data-au="cancel|">Cancel</button><button class="pri" data-au="save|">${many ? "Save " + D.blocks.length + " schedules" : "Save schedule"}</button></div></div></div>`;
  }
  _scList() {
    const D = this._sd, ok = ["lights", "shades", "climate", "media"];
    return Object.keys(this._h.states).filter((i) => (ok.includes(this._svcOf(i)) || ["light", "cover", "climate", "media_player", "switch", "fan", "input_boolean"].includes(i.split(".")[0])) && !this._c.hide.includes(i) && this._entOk(i) && (!D.room || this._roomOf(i) === D.room) && (!D.q || (i + " " + this._nm(i)).toLowerCase().includes(D.q)));
  }
  _scDialog() {
    const D = this._sd; if (!D) return "";
    const E = (t) => this._esc(t), H = this._h.states, ids = this._scList().slice(0, 150), adm = this._admin();
    const grp = {};
    ids.forEach((i) => { const k = this._svcOf(i) || "other"; (grp[k] = grp[k] || []).push(i); });
    const rows = Object.keys(grp).map((k) => `<div class="gtl">${E(k === "other" ? "Switches" : SV[k].n)}</div>` + grp[k].map((i) => {
      const s = H[i], a = s.attributes, extra = a.brightness != null && s.state === "on" ? " · " + Math.round(a.brightness / 2.55) + "%" : a.current_position != null ? " · " + a.current_position + "%" : a.temperature != null ? " · " + a.temperature + "°" : "";
      return `<div class="srow2" data-id="sd:${i}"><div class="grow"><div class="nm2">${E(this._nm(i))}</div><div class="lbl">${E(s.state + extra)}</div></div><button class="sw ${D.sel.has(i) ? "on" : ""}" data-sc="tog|${i}"></button></div>`;
    }).join("")).join("");
    return `<div class="ov"><div class="dlg"><h1 style="font-size:28px">${D.edit ? "Update scene" : "New scene"}</h1>
      <div class="lbl" style="margin:6px 0 10px">Set your devices the way you want first, then save: the scene remembers their current state.</div>
      <input type="text" id="sc-name" placeholder="Scene name, e.g. Movie night" value="${E(D.name)}" maxlength="24">
      ${adm && !D.edit ? `<div class="lbl" style="margin:12px 0 4px">Who can use it</div><select data-sdf="scope"><option value="s" ${D.scope === "s" ? "selected" : ""}>Everyone</option><option value="l" ${D.scope === "l" ? "selected" : ""}>Only this device</option></select>` : ""}
      <div class="lbl" style="margin:12px 0 4px">Room · the scene is shown on this room's page and the list below is filtered to it</div><select data-sdf="room"><option value="">No room (home page only)</option>${this._rooms().map((r) => `<option value="${E(r.id)}" ${D.room === r.id ? "selected" : ""}>${E(r.name)}</option>`).join("")}</select>
      <div class="lbl" style="margin:12px 0 4px">Devices · ${D.sel.size} selected</div><input type="text" data-sdq placeholder="Search" value="${E(D.q)}">
      <div class="btns" style="margin:8px 0"><button data-sc="shown|">Select shown</button><button data-sc="none|">Clear</button></div>
      <div style="max-height:34vh;overflow:auto">${rows || '<div class="lbl">No devices found.</div>'}</div>
      <div class="err" id="sc-err"></div><div class="btns"><button data-sc="cancel|">Cancel</button><button class="pri" data-sc="save|">Save scene</button></div></div></div>`;
  }
  /* --- background for this device only (any user) --- */
  async _pickBgLocal(file) {
    try {
      const url = URL.createObjectURL(file), img = new Image();
      await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = url; });
      const sc = Math.min(1, 1280 / Math.max(img.width, img.height)), cv = document.createElement("canvas");
      cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
      this._bgLocal({ mode: "image", data: cv.toDataURL("image/jpeg", 0.75), ...(this._bgu() ? {} : { dim: 30 }) });
      this._draw(true);
    } catch (e) { this._toast("Could not use that photo"); }
  }
  _rimgs() { try { return JSON.parse(localStorage.getItem("quint_rimg") || "{}") || {}; } catch (e) { return {}; } }
  _rimgSave(m) { try { localStorage.setItem("quint_rimg", JSON.stringify(m)); return true; } catch (e) { this._toast("Not enough space for this photo"); return false; } }
  /* the person's own photo; with art=true a drawn picture chosen from the room name fills in when there is none */
  _rimgOf(r, art) { const l = this._rimgs()[r.id]; if (l) return l; const sv = r.pic && this._rsrv && this._rsrv[r.id] ? this._rsrv[r.id] : ""; return sv || (art ? this._rpic(artKind(r.name)) : ""); }
  /* the picture of a room without a photo: a Pexels photo once it has loaded, else the drawn picture ("Pictures until you add a photo" in Settings) */
  _rpic(k) {
    const m = (this._c || {}).rpic;
    if (m === "none") return "";
    const u = m === "art" ? "" : artPhoto(k);
    if (u) {
      const P = (this._ph = this._ph || {});
      if (P[k] === "ok") return u;
      if (!P[k]) { P[k] = "load"; const im = new Image(); im.onload = () => { P[k] = "ok"; this._last = null; this._draw(true); }; im.onerror = () => { P[k] = "bad"; }; im.src = u; }
    }
    return roomArt("", k);
  }
  _rimgDel(rid) {
    if (this._admin()) {
      this._h.callApi("DELETE", "quint/roomimg?id=" + encodeURIComponent(rid)).catch(() => {});
      if (this._rsrv) delete this._rsrv[rid];
      const r = this._c.rooms.find((x) => x.id === rid); if (r) delete r.pic; this._save();
    }
    const m = this._rimgs(); delete m[rid]; this._rimgSave(m); this._applySv(); this._draw(true);
  }
  _svImg() { return this._rimgs().__saver || (this._rsrv && this._rsrv.__saver) || this._rpic("home") || roomArt("", "home"); }
  _svOwn() { return this._rimgs().__saver || (this._rsrv && this._rsrv.__saver) || ""; }
  _applySv() { const v = this._svImg(), st = this.style; if (v) { const u = `url("${v}")`; if (st.getPropertyValue("--sv-img") !== u) st.setProperty("--sv-img", u); st.setProperty("--sv-flt", this._svOwn() ? "none" : "brightness(.5) saturate(.85) blur(1.5px)"); } else if (st.getPropertyValue("--sv-img")) st.removeProperty("--sv-img"); }
  async _pickRoomImg(file, rid) {
    try {
      const url = URL.createObjectURL(file), img = new Image();
      await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = url; });
      const sc = Math.min(1, 1000 / Math.max(img.width, img.height)), cv = document.createElement("canvas");
      cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
      const data = cv.toDataURL("image/jpeg", 0.72);
      if (this._admin()) {
        await this._h.callApi("POST", "quint/roomimg", { id: rid, data });
        (this._rsrv = this._rsrv || {})[rid] = data; const r = this._c.rooms.find((x) => x.id === rid); if (r) r.pic = true; this._save();
        this._toast(rid === "__saver" ? "Screen saver photo saved for everyone" : "Room photo saved for everyone"); this._applySv(); this._draw(true);
      } else { const m = this._rimgs(); m[rid] = data; if (this._rimgSave(m)) { this._toast(rid === "__saver" ? "Screen saver photo saved on this device" : "Room photo saved on this device"); this._applySv(); this._draw(true); } }
    } catch (e) { this._toast("Could not use that photo"); }
  }
  _pbControls(u, b) {
    return `<div class="swrow">${Object.keys(BG).map((k) => `<button class="swt ${b.mode !== "image" && b.preset === k ? "sel" : ""}" style="background:${SWATCH[k]}" title="${k}" data-pb="preset|${k}"></button>`).join("")}</div>
      <div class="lbl" style="margin-bottom:4px">Your own photo</div><input type="file" accept="image/*" data-pbfile="1" style="color:var(--mu);font-size:13px;max-width:100%">
      <div class="lbl" style="margin:14px 0 4px">Darken</div><input type="range" min="0" max="80" value="${+b.dim || 0}" data-pbr="dim">
      <div class="lbl" style="margin:10px 0 4px">Blur</div><input type="range" min="0" max="20" value="${+b.blur || 0}" data-pbr="blur">
      ${u ? `<div class="btns" style="margin-top:14px"><button data-pb="shared|">Use shared look</button></div>` : ""}`;
  }
  _persDialog() {
    if (!this._pers) return "";
    const u = this._bgu(), b = { preset: "midnight", mode: "preset", dim: 0, blur: 0, ...(u || this._c.bg || {}) };
    return `<div class="ov" data-pers="bg"><div class="dlg"><div class="shd"><span>Background</span><small>${u ? "this device only" : "shared by everyone"}</small></div>
      ${this._pbControls(u, b)}
      <div class="btns" style="margin-top:16px"><button class="pri" data-pers="close">Done</button></div></div></div>`;
  }
  /* ---------- matrix home: all tiles the same size on a grid ---------- */
  _hmx() { const o = this._c.hmx || {}; return { on: true, style: o.style === "tiles" ? "tiles" : "dash", cols: [2, 3, 4, 5, 6].includes(+o.cols) ? +o.cols : 0, size: ["s", "m", "l"].includes(o.size) ? o.size : "m" }; }
  /* what a service shows on its cell: a big value, a caption and whether it is active */
  _mxInfo(k) {
    const H = this._h.states, st = (i) => H[i].state, E = (t) => this._esc(t), S = SV[k] || { n: k, c: "#8d9ab8", i: "" };
    const ids = isCs(k) ? [] : this._tileIds(k), off = (i) => ["off", "unavailable", "unknown"].includes(st(i));
    const o = { v: "", n: S.n, l: "", on: false, cls: "", x: "" };
    if (k === "lights") { const on = ids.filter((i) => st(i) === "on"); o.v = !ids.length ? "–" : on.length ? on.length + " on" : "All off"; o.l = ids.length ? "of " + ids.length + " light" + (ids.length === 1 ? "" : "s") : "no lights chosen"; o.on = on.length > 0; if (ids.length) o.x = this._sw(on.length > 0, on.length ? "light.turn_off" : "light.turn_on", ids); }
    else if (k === "security") {
      const lv = ids.map((i) => this._sec(i)[1]), nb = lv.filter((x) => x === "b").length, nw = lv.filter((x) => x === "w").length, al = ids.find((i) => i.startsWith("alarm_control_panel."));
      o.v = !ids.length ? "–" : nb ? "Alarm" : nw ? nw + " open" : "Secure"; o.l = al ? this._sec(al)[0] : nw || nb ? "check the doors" : "all closed & locked"; o.on = !!ids.length && !nb && !nw; o.cls = nb ? "bad" : nw ? "warn" : "";
    }
    else if (k === "cameras") { const n = ids.filter((i) => !["unavailable", "unknown"].includes(st(i))).length; o.v = ids.length ? n + " online" : "–"; o.l = ids.length ? "of " + ids.length + " camera" + (ids.length === 1 ? "" : "s") : "none chosen"; o.on = n > 0;
      const pv = ids.find((i) => !["unavailable", "unknown"].includes(st(i)) && H[i].attributes.entity_picture);
      if (pv) { const src = this._h.hassUrl(H[pv].attributes.entity_picture); o.bgh = `<img class="cam mxbg" data-src="${E(src)}" src="${E(src)}" alt="">`; o.cls = "hasbg"; } }
    else if (k === "climate") {
      if (!ids.length) { o.v = "–"; o.l = "none chosen"; }
      else { const id = ids.find((i) => !off(i)) || ids[0], a = H[id].attributes, cur = a.current_temperature != null ? a.current_temperature : a.temperature; o.v = cur != null ? this._fmt(cur) + "°" : st(id); o.l = off(id) ? "Off" : (a.hvac_action === "heating" ? "Heating to " : a.hvac_action === "cooling" ? "Cooling to " : "Set to ") + (a.temperature != null ? this._fmt(a.temperature) + "°" : st(id)); o.on = !off(id);
        if (a.temperature != null && !off(id)) { const step = a.target_temp_step || 0.5, x = (v) => `{"temperature":${Math.round(v * 10) / 10}}`; o.x = `<span class="mxq2"><button class="mxq" data-act="climate.set_temperature" data-e="${id}" data-x='${x(+a.temperature - step)}' title="Cooler">−</button><button class="mxq" data-act="climate.set_temperature" data-e="${id}" data-x='${x(+a.temperature + step)}' title="Warmer">+</button></span>`; } }
    }
    else if (k === "media") {
      const pl = ids.filter((i) => st(i) === "playing"), pk = pl[0] || ids.find((i) => st(i) === "paused") || ids.find((i) => !off(i)); o.v = !ids.length ? "–" : pl.length ? "Playing" : pk && st(pk) === "paused" ? "Paused" : "Idle"; o.l = pk ? (H[pk].attributes.media_title || this._nm(pk)) : ids.length ? "nothing playing" : "none chosen"; o.on = pl.length > 0;
      if (pk) o.x = `<button class="mxq" data-act="media_player.media_play_pause" data-e="${pk}" title="${pl.length ? "Pause" : "Play"}">${pl.length ? PAUSE_I : PLAY_I}</button>`;
    }
    else if (k === "shades") { const pos = ids.map((i) => H[i].attributes.current_position).filter((p) => p != null), avg = pos.length ? Math.round(pos.reduce((a, b) => a + b, 0) / pos.length) : null; o.v = !ids.length ? "–" : avg != null ? avg + "% open" : ids.filter((i) => ["open", "opening"].includes(st(i))).length + " open"; o.l = ids.length ? ids.length + " window" + (ids.length === 1 ? "" : "s") : "none chosen"; o.on = ids.some((i) => ["open", "opening"].includes(st(i))); if (ids.length) { const all = ids.join(","); o.x = `<span class="mxq2"><button class="mxq" data-act="cover.open_cover" data-e="${all}" title="Open all">▲</button><button class="mxq" data-act="cover.close_cover" data-e="${all}" title="Close all">▼</button></span>`; } }
    else if (k === "automations") { const a = this._autoIds(), nA = a.filter((i) => i.startsWith("automation.")).length, onN = a.filter((i) => i.startsWith("automation.") && st(i) === "on").length; o.v = nA ? onN + " of " + nA : a.length + ""; o.l = nA ? "automations on" : "scripts"; o.on = onN > 0; }
    else { const t = this._stats(k); o.v = t.big === 0 || t.big ? t.big + "" : "–"; o.l = t.lbl; o.on = !!t.on; }
    return o;
  }
  _mxCell(key, extra) {
    const E = (t) => this._esc(t), k = key.slice(2), S = SV[k] || { n: k, c: "#8d9ab8", i: "" }, o = extra || this._mxInfo(k);
    const at = `data-sk="${E(k)}" ${o.nohi ? "" : `data-hi="${E(key)}"`} data-id="mx:${E(extra && extra.id ? extra.id : k)}"`;
    return `<div class="bc mxc ${o.on ? "on" : ""} ${o.cls || ""}" ${at} ${o.go || this._tileGo(k)} style="--c:${o.c || S.c}">${o.bgh || ""}<div class="mxt"><i class="mxi">${o.i || S.i}</i>${o.x || '<span class="mxdot"></span>'}</div><div class="mxb"><b class="mxv">${o.vh || E(o.v)}</b><span class="mxn">${E(o.n)}</span>${o.l ? `<small class="mxl">${E(o.l)}</small>` : ""}${o.foot || ""}</div></div>`;
  }
  /* the cells of one home item (a service can be several: one per intercom) */
  _mxCells(key) {
    const k = key.slice(2), E = (t) => this._esc(t);
    if (k === "camwall" || k === "house") return [];
    if (k === "intercom") return this._icHome().map((ic) => {
      if (this._icFull(ic)) return this._icCard(ic, false, true);
      const ring = this._ringing(ic), dr = this._icDoor(ic);
      return this._mxCell(key, { id: "ic:" + ic.id, n: this._icName(ic), v: ring ? "Ringing" : dr ? dr.word : "Ready", l: ring ? "someone is at the door" : "door station", on: ring || !!(dr && !dr.open && dr.lockish), cls: ring ? "ringing" : dr && dr.open ? "warn" : "" });
    });
    if (k === "clock") {
      const c = this._c, wx = c.noWeather ? null : this._wx(), date = new Date().toLocaleDateString((this._h.locale && this._h.locale.language) || undefined, { weekday: "short", day: "numeric", month: "short" });
      return [this._mxCell(key, { id: "clock", n: date, v: "", vh: c.noClock ? (wx ? E(wx.t) : E(date)) : this._clockBlock("tl", "digital"), l: "", x: wx ? `<span class="mxwx">${wx.ic}<span>${wx.t}</span></span>` : "", go: 'data-nogo="1"', i: SV.clock.i, c: SV.clock.c })];
    }
    if (k === "groups") return this._grpTiles(true);
    if (k === "devices") return this._devTiles(false);
    return [this._mxCell(key)];
  }
  /* the whole matrix: runs of cells become grids, scenes, the 3D house and your own cards sit full width in between */
  /* how many tiles sit side by side: as many as fit, but never a last row that is nearly empty (8 tiles on a wide screen: 4 and 4, not 6 and 2) */
  _mxCols(n, cards, side) {
    const mo = this._hmx(); if (mo.cols) return mo.cols;
    const w = this._w || 1024, dev = this.getAttribute("data-dev") || "desktop";
    if (dev === "phone") return w >= 560 ? 3 : 2;
    const wide = this.getAttribute("data-wide") === "1", area = (wide ? w - 88 : w - 56) - (side || 0), k = { s: 0.86, m: 1, l: 1.2 }[mo.size] || 1, z = this._z || 1;
    const max = Math.max(2, Math.min(8, Math.floor((area + 16) / ((cards ? 300 : 176) * z * k + 16)))), lo = Math.max(2, Math.ceil(max * 0.6));
    let best = max, be = 1e9;
    for (let c = max; c >= lo; c--) { const e = (c - (n % c)) % c; if (e <= 1 || c <= 3) return c; if (e < be) { be = e; best = c; } }
    return best;
  }
  /* a card in a cell grows with the cell, so a big cell is never a small card in a big box */
  _mxZ(cols, side) {
    const w = this._w || 1024, wide = this.getAttribute("data-wide") === "1", area = (wide ? w - 88 : w - 56) - (side || 0), z = this._z || 1;
    return +Math.max(1, Math.min(1.6, ((area - 16 * (cols - 1)) / cols) / (340 * z))).toFixed(2);
  }
  _mxStyle(cols, cards, side) { const mo = this._hmx(), n = cols || this._mxCols(0) || 3; return `--mxk:${{ s: 0.86, m: 1, l: 1.2 }[mo.size]};--mxt:repeat(${n},minmax(0,1fr));${cards ? `--mxz:${this._mxZ(n, side)};` : ""}`; }
  /* ---------- the Dashboard tile layout: one small tile for each device ---------- */
  _dbCols(side) {
    const mo = this._hmx(); if (mo.cols) return mo.cols;
    const w = this._w || 1024, wide = this.getAttribute("data-wide") === "1", area = (wide ? w - 88 : w - 56) - (side || 0), z = this._z || 1, k = { s: 0.86, m: 1, l: 1.2 }[mo.size] || 1;
    return Math.max(2, Math.min(10, Math.floor((area / z + 12) / (190 * k + 12))));
  }
  _dbKey(id) { const d = this._devList().find((x) => x.ids.includes(id)); return d ? d.key : ""; }
  _dbSl(v, spec, id, min, max, cls) { return `<div class="dbs ${cls || ""}" style="--v:${Math.max(0, Math.min(100, max > min ? ((v - min) / (max - min)) * 100 : 0))}%"><input type=range min=${min} max=${max} value=${v} data-slider="${spec}" data-e="${this._esc(id)}"></div>`; }
  _dbWeather() {
    const c = this._c, H = this._h.states, E = (t) => this._esc(t), wid = c.noWeather ? "" : Object.keys(H).find((i) => i.startsWith("weather.")), w = wid && H[wid].attributes.temperature != null ? H[wid] : null;
    if (!w && c.noClock) return "";
    const lang = (this._h.locale && this._h.locale.language) || undefined, now = new Date(), date = now.toLocaleDateString(lang, { weekday: "long", day: "numeric", month: "long" });
    let top = "", fcH = "";
    if (w) {
      const a = w.attributes, cond = WX[w.state] || String(w.state).replace(/[-_]/g, " "), fc = a.forecast && a.forecast.length ? a.forecast.slice(0, 5) : this._fcast(wid);
      top = `<i class="dwi">${this._wxIcon(w.state)}</i><div class="dwc"><b>${E(cond)}</b><small>${a.humidity != null ? E(DROP_I + " " + Math.round(a.humidity) + "%") : E(date)}</small></div><div class="dwt">${this._fmt(a.temperature)}<sup>°</sup></div>`.replace(E(DROP_I), DROP_I);
      fcH = fc.length ? `<div class="dwf">${fc.slice(0, 5).map((d) => { const dt = new Date(d.datetime); return `<div><span>${E(dt.toLocaleDateString(lang, { weekday: "short" }))}</span><i>${this._wxIcon(d.condition)}</i><b>${d.temperature != null ? Math.round(d.temperature) + "°" : ""}</b></div>`; }).join("")}</div>` : "";
    }
    const clk = c.noClock ? "" : `<div class="dwk">${this._clockBlock("tl", "digital")}<small>${E(date)}</small></div>`;
    return `<div class="bc dbt dbw ${w ? "" : "nw"}" data-id="b:clock" style="--c:#e8c98f"><div class="dw1">${top}</div>${clk}${fcH}</div>`;
  }
  _dbTile(id, sheet, o) {
    const H = this._h.states, s = H[id]; if (!s) return "";
    const E = (t) => this._esc(t), d = id.split(".")[0], a = s.attributes, st = s.state, svc = this._svcOf(id), S = svc ? SV[svc] : DEVS, off = ["unavailable", "unknown"].includes(st), nm = E((o && o.name) || this._nm(id));
    const key = sheet ? "" : this._dbKey(id), open = key ? `data-dsh="${E(key)}"` : "", cap = (x) => String(x).charAt(0).toUpperCase() + String(x).slice(1).replace(/_/g, " ");
    const hdr = (state, act, x) => `<div class="dbh" ${act || open}><i class="dbi">${S.i}</i><span class="dbn"><b>${nm}</b><small>${E(o && o.note ? state + " · " + o.note : state)}</small></span>${x || ""}</div>`;
    const tile = (cls, inner, on, col) => `<div class="bc dbt ${cls} ${on ? "on" : ""} ${off ? "off" : ""}" data-id="db:${E(id)}" style="--c:${col || S.c}">${inner}</div>`;
    const tog = (dm) => `data-act="${dm}.toggle" data-e="${E(id)}"`, on = st === "on";
    if (off) return tile("d1", hdr("Offline"), false);
    if (o && o.flat) { const r = this._devState({ main: id }); return tile("d1", hdr(r.v, ["light", "switch", "fan", "input_boolean", "humidifier", "siren"].includes(d) ? tog(d) : ""), r.on); }
    if (d === "light") {
      const br = a.brightness, pct = br != null ? Math.round(br / 2.55) : 0, dim = !(a.supported_color_modes || []).every((m) => m === "onoff"), col = on && Array.isArray(a.rgb_color) ? `rgb(${a.rgb_color.slice(0, 3).join(",")})` : "";
      const state = on ? (br != null ? pct + "%" : "On") : "Off";
      return dim ? tile("dl", hdr(state, tog("light")) + this._dbSl(on ? pct : 0, "light|turn_on|brightness_pct|1", id, 1, 100), on, col) : tile("d1", hdr(state, tog("light")), on, col);
    }
    if (["switch", "fan", "input_boolean", "humidifier", "siren"].includes(d)) return tile("d1", hdr(on ? "On" : "Off", tog(d)), on);
    if (d === "cover") {
      const p = a.current_position, closed = st === "closed", state = (cap(st)) + (p != null && !["closed"].includes(st) ? " · " + Math.round(p) + "%" : ""), act = (x, y) => `<button data-act="cover.${x}" data-e="${E(id)}">${y}</button>`;
      const btns = `<div class="dbb">${act("open_cover", "▲")}${act("stop_cover", "■")}${act("close_cover", "▼")}</div>`;
      return tile("dc", hdr(state) + (p != null ? this._dbSl(Math.round(p), "cover|set_cover_position|position|1", id, 0, 100, "str") + (sheet ? btns : "") : btns), !closed);
    }
    if (d === "climate") {
      const tg = a.temperature, cur = a.current_temperature != null ? a.current_temperature : tg, step = this._thStep(a), mn = a.min_temp != null ? +a.min_temp : 7, mx = a.max_temp != null ? +a.max_temp : 35, o = st === "off";
      const col = o ? "#8d9ab8" : a.hvac_action === "heating" ? "#ff8a3d" : a.hvac_action === "cooling" ? "#4da3ff" : S.c, R = 46, C = 2 * Math.PI * R, arc = C * 0.75, f = cur != null && mx > mn ? Math.max(0, Math.min(1, (cur - mn) / (mx - mn))) : 0;
      const lab = o ? "Off" : a.hvac_action === "heating" ? "Heating" : a.hvac_action === "cooling" ? "Cooling" : cap(st), x = (v) => `{"temperature":${Math.round(v * 10) / 10}}`;
      const bt = (act, extra, label, cls) => `<button class="${cls || ""}" data-act="${act}" data-e="${E(id)}" ${extra || ""}>${label}</button>`;
      const ctl = tg != null && !o ? bt("climate.set_temperature", `data-x='${x(tg - step)}'`, "−") + bt("climate.set_temperature", `data-x='${x(+tg + step)}'`, "+") : "";
      return tile("dk", `<div class="dbh dkh" ${open}><b>${nm}</b></div><div class="dkg" style="--dc:${col}"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="${R}" class="dtr" stroke-dasharray="${arc} ${C}" transform="rotate(135 60 60)"/><circle cx="60" cy="60" r="${R}" class="dvl" stroke-dasharray="${arc * f} ${C}" transform="rotate(135 60 60)"/></svg><div class="dkc"><small>${E(lab)}</small><b>${cur != null ? this._fmt(cur) : "–"}<sup>°</sup></b>${tg != null && !o ? `<span>◎ ${this._fmt(tg)}°</span>` : ""}</div></div><div class="dbb">${ctl}${bt(o ? "climate.turn_on" : "climate.turn_off", "", PWR_I, o ? "" : "pw")}</div>`, !o, col);
    }
    if (d === "media_player") {
      const pl = st === "playing", act = (x, y, c) => `<button ${c ? `class="${c}"` : ""} data-act="media_player.${x}" data-e="${E(id)}">${y}</button>`;
      const state = pl ? (a.media_title || "Playing") : st === "paused" ? "Paused" : st === "off" ? "Off" : st === "idle" ? "Idle" : cap(st);
      return tile("dm", hdr(state) + `<div class="dbb">${act("media_previous_track", PREV_I)}${act("media_play_pause", pl ? PAUSE_I : PLAY_I, "pp")}${act("media_next_track", NEXT_I)}</div>` + (sheet && a.volume_level != null ? this._dbSl(Math.round(a.volume_level * 100), "media_player|volume_set|volume_level|100", id, 0, 100) : ""), pl);
    }
    if (d === "vacuum") { const bt = (x, y) => `<button data-act="vacuum.${x}" data-e="${E(id)}">${y}</button>`; return tile("dm", hdr(cap(st)) + `<div class="dbb">${bt("start", PLAY_I)}${bt("pause", PAUSE_I)}${bt("return_to_base", "⌂")}</div>`, st === "cleaning"); }
    if (d === "camera") {
      const src = a.entity_picture ? this._h.hassUrl(a.entity_picture) : "";
      return src ? tile("dv", `<img class="cam" data-src="${E(src)}" src="${E(src)}" alt=""><div class="dvn" data-cam="${E(id)}"><b>${nm}</b><span class="live">Live</span></div>`, true) : tile("d1", hdr("Camera"), true);
    }
    if (["lock", "alarm_control_panel", "binary_sensor"].includes(d) && (d !== "binary_sensor" || svc === "security")) {
      const [t, cl] = this._sec(id), dc = a.device_class, I = d === "lock" ? S.i : d === "alarm_control_panel" ? SHIELD_I : ["motion", "occupancy", "presence"].includes(dc) ? DB_PERSON : ["smoke", "gas", "carbon_monoxide", "moisture", "safety", "problem", "tamper"].includes(dc) ? DB_WARN : ICONS.door;
      return tile("d1 " + (cl === "b" ? "bad" : cl === "w" ? "warn" : ""), hdr(t, "", "").replace(S.i, I), !cl);
    }
    const r = this._devState({ main: id });
    return tile("d1", hdr(r.v), r.on);
  }
  _dbCells(key) {
    const k = key.slice(2), H = this._h.states, E = (t) => this._esc(t);
    if (k === "camwall" || k === "house") return [];
    if (k === "intercom") return this._icHome().map((ic) => { if (this._icFull(ic)) return this._icCard(ic, false, true); const ring = this._ringing(ic), dr = this._icDoor(ic); return `<div class="bc dbt d1 ${ring ? "on ringing" : ""}" data-id="db:ic:${E(ic.id)}" ${this._tileGo(k)} style="--c:${SV.intercom.c}"><div class="dbh"><i class="dbi">${SV.intercom.i}</i><span class="dbn"><b>${E(this._icName(ic))}</b><small>${ring ? "Ringing" : dr ? E(dr.word) : "Ready"}</small></span></div></div>`; });
    if (k === "kdev") return this._kdHomeTiles("kdev");
    if (k === "groups") return this._grpTiles(false);
    if (k === "devices") return this._devTiles(true);
    if (["lights", "climate", "media", "shades", "security", "cameras"].includes(k)) {
      const ids = this._tileIds(k), explicit = Array.isArray((this._c.tiles || {})[k]), lim = explicit ? 40 : k === "lights" ? 8 : 12;
      const out = ids.slice(0, lim).map((i) => this._dbTile(i)).filter(Boolean).concat(k === "lights" || k === "shades" ? this._kdHomeTiles(k) : []);
      if (ids.length > lim) out.push(`<div class="bc dbt d1" data-id="db:more:${E(k)}" ${this._tileGo(k)} style="--c:${SV[k].c}"><div class="dbh"><i class="dbi">${SV[k].i}</i><span class="dbn"><b>${ids.length - lim} more</b><small>${E(SV[k].n)}</small></span></div></div>`);
      return out;
    }
    const o = this._mxInfo(k), S = SV[k] || { c: "#8d9ab8", i: "" };
    return [`<div class="bc dbt d1 ${o.on ? "on" : ""} ${o.cls || ""}" data-id="db:s:${E(k)}" ${this._tileGo(k)} style="--c:${S.c}"><div class="dbh"><i class="dbi">${S.i}</i><span class="dbn"><b>${E(o.n)}</b><small>${E([o.v, o.l].filter(Boolean).join(" · "))}</small></span></div></div>`];
  }
  _mxBuild(keys0, partsOf, addH) {
    let keys = keys0.slice();
    const mo = this._hmx(), segs = [];
    if (!this._hlayStored() && !this._frPhone() && keys.includes("b:scenes")) { keys = keys.filter((k) => k !== "b:scenes"); let j = -1; keys.forEach((k, i) => { if (k[0] === "s" || k[0] === "c") j = i; }); keys.splice(j + 1, 0, "b:scenes"); }   // not arranged yet: the scenes sit under the tiles and cards
    const seen = new Set(), add = (t, h) => {
      if (t === "g" && h.includes('data-icfull="1"') && this._frHome()) { t = "f"; h = h.replace(' style="§IC§"', ""); }
      if (t === "g") { const m = /data-id="([^"]+)"/.exec(h); if (m) { if (seen.has(m[1])) return; seen.add(m[1]); } }
      const l = segs[segs.length - 1]; if (l && l.t === t && t !== "b" && t !== "f") l.h.push(h); else segs.push({ t, h: [h] }); };
    const cards = mo.style === "cards", dash = mo.style === "dash"; this._mcd = cards;
    if (this._grpOn() && !keys.includes("s:groups") && this._grpTiles(false).length) { let j = keys.findIndex((k) => k[0] === "s"); if (j < 0) j = keys.length; keys.splice(j, 0, "s:groups"); }   // the group tiles come first among the tiles
    if (dash) ["lights", "shades", "kdev"].forEach((v) => { if (!keys.includes("s:" + v) && this._kdHomeTiles(v).length) { let j = -1; keys.forEach((k, i) => { if (k[0] === "s" || k[0] === "c") j = i; }); keys.splice(j + 1, 0, "s:" + v); } });
    if (this._devTiles(dash).length && !keys.includes("s:devices")) { let j = -1; keys.forEach((k, i) => { if (k[0] === "s" || k[0] === "c") j = i; }); keys.splice(j + 1, 0, "s:devices"); }   // every device of the home page is a tile of the grid, no heading
    keys.forEach((key) => {
      if (dash && key[0] === "s") { if (key === "s:more" && !this._csHas("more")) return; this._dbCells(key).forEach((h) => add("g", h)); return; }
      if (dash && key === "b:clock") { const w = this._dbWeather(); if (w) add("g", w); return; }
      if (cards && key === "s:more" && !this._csHas("more")) return;
      if (cards && (key[0] === "s" || (key[0] === "b" && key !== "b:house"))) partsOf(key).forEach((p) => add("g", p.h));
      else if (key === "b:clock") this._mxCells("s:clock").forEach((h) => add("g", h.replace(/data-hi="s:clock"/, 'data-hi="b:clock"')));
      else if (key[0] === "b") partsOf(key).forEach((p) => add(p.g ? "g" : p.f ? "f" : "b", p.h));
      else if (key[0] === "s") this._mxCells(key).forEach((h) => add("g", h));
      else partsOf(key).forEach((p) => add("k", p.h));
    });
    this._mcd = false;
    const gs = segs.filter((g) => g.t === "g"), big = gs.reduce((a, g) => (!a || g.h.length > a.h.length ? g : a), null);
    if (addH) { if (big) big.h.push(addH); else segs.push({ t: "g", h: [addH] }); }
    if (this._frHome()) return this._mxFree(segs, dash);
    this._frN = 0;
    const nc = dash ? this._dbCols() : this._mxCols(Math.max(0, ...segs.filter((g) => g.t === "g").map((g) => g.h.length)), cards), st = this._mxStyle(nc, dash ? undefined : cards);
    segs.forEach((g) => { g.h = g.h.map((h) => (h.includes("§SC§") ? this._scnFit(h, nc, dash) : h.includes("§IC§") ? this._icFit(h, nc, dash) : h)); });
    return segs.map((g) => `<div class="mxs ${g.t}${cards && g.t === "g" ? " mcd" : ""}${dash && g.t === "g" ? " dbd" : ""}" style="${st}">${g.h.join("")}</div>`).join("");
  }
  /* how wide the Scenes tile is (columns of the grid; 0 = automatic: 2, or 3 with more than 6 scenes; 9 = the whole row) and how many rows it needs for its buttons */
  _scnFit(h, n, dash) {
    const cnt = +((/data-n="(\d+)"/.exec(h) || [])[1]) || 1, w = +this._c.scnCols, want = [1, 2, 3, 4, 9].includes(w) ? w : cnt > 6 ? 3 : 2, span = Math.max(1, Math.min(n, want === 9 ? n : want));
    const per = Math.max(1, span), rows = Math.ceil(cnt / per), need = 56 + rows * 44 + (rows - 1) * 8, k = { s: 0.86, m: 1, l: 1.2 }[this._hmx().size] || 1;
    const R = Math.max(2, dash ? Math.ceil((need + 12) / (62 * k + 12)) : Math.ceil((need + 9) / (142 * (this._z || 1) * k + 9)));
    return h.replace("§SC§", `grid-column:span ${span};grid-row:span ${R}`).replace("§SP§", `grid-template-columns:repeat(${per},minmax(0,1fr))`);
  }
  /* the full intercom on the Home grid: 2 tiles wide, tall enough for the picture, the buttons and the talk card */
  _icFit(h, n, dash) {
    const nb = +((/data-icb="(\d+)"/.exec(h) || [])[1]) || 3, span = Math.max(1, Math.min(n, 2)), per = Math.max(2, span * 2), rows = Math.ceil(nb / per);
    const need = 36 + 190 + 12 + rows * 58 + 28, k = { s: 0.86, m: 1, l: 1.2 }[this._hmx().size] || 1;
    const R = Math.max(3, dash ? Math.ceil((need + 12) / (62 * k + 12)) : Math.ceil((need + 9) / (142 * (this._z || 1) * k + 9)));
    return h.replace("§IC§", `grid-column:span ${span};grid-row:span ${R}`);
  }
  _bento(k) { const r = this._bentoOne(k); return (Array.isArray(r) ? r : [r]).map((p) => ({ ...p, h: p.h.replace(/^<div /, `<div data-sk="${this._esc(k)}" data-hi="s:${this._esc(k)}" style="--sc:${(SV[k] || {}).c || "#8d9ab8"}" `) })); }
  _bentoOne(k) {
    const c = this._c, H = this._h.states, st = (i) => H[i].state, S = SV[k], go = this._tileGo(k), E = (t) => this._esc(t), tiles = c.tiles || {};
    if (k === "camwall" || k === "house") return [];
    if (k === "clock") return { h: `<div class="bc ctk" data-id="b:clock"><div class="bh" style="cursor:default"><span>${S.n}</span></div>${this._clockBlock("tl")}<div class="dt">${E(new Date().toLocaleDateString((this._h.locale && this._h.locale.language) || undefined, { weekday: "long", day: "numeric", month: "long" }))}</div></div>`, w: 3 };
    if (k === "automations") return { h: this._autoCard(false), w: 3.2 };
    if (k === "intercom") return this._icHome().map((ic) => ({ h: this._icCard(ic, false), w: 4.4 }));
    const hd = (r, ic) => `<div class="bh" ${go}><span>${S.n}</span><span class="bs">${r || ""}${ic || ""}</span></div>`;
    const WT = { security: 5, cameras: 2.5, climate: 3, media: 3, shades: 4.2 }, wrap = (cls, inner, id, w) => ({ h: `<div class="bc ${cls}" data-id="${E(id || "b:" + k)}">${inner}</div>`, w: w || WT[k] || 2.4, wide: /(^| )wide( |$)/.test(cls) });
    const none = `<div class="lbl" style="padding:6px 0">No devices selected. Choose them in Settings → Tiles.</div>`;
    const ids = isCs(k) ? [] : this._tileIds(k), isOff = (i) => ["off", "unavailable", "unknown"].includes(st(i));
    this._pick = this._pick || {};
    const pickSeg = (svc, list, pk) => list.length > 1 ? `<div class="seg sm">${list.slice(0, 4).map((i) => `<button class="${i === pk ? "on" : ""}" data-pick="${svc}|${i}">${E(this._nm(i))}</button>`).join("")}</div>` : "";
    if (k === "lights") {
      const explicit = Array.isArray(tiles.lights), gr = explicit && ids.length <= 5 ? ids.map((i) => ({ id: i, name: this._nm(i), ids: [i] })) : this._groups("lights", ids);
      const onN = ids.filter((i) => st(i) === "on").length, dimOf = (g) => g.ids.some((i) => !(H[i].attributes.supported_color_modes || []).every((m) => m === "onoff"));
      const lim = this._mcd ? 2 : 5, rows = gr.slice(0, lim).map((g) => {
        const on = g.ids.filter((i) => st(i) === "on"), br = on.map((i) => H[i].attributes.brightness).filter((b) => b != null), pct = br.length ? Math.round(br.reduce((a, b) => a + b, 0) / br.length / 2.55) : 0;
        const sub = !on.length ? "Off" : g.ids.length > 1 ? `${on.length} of ${g.ids.length} on${br.length ? " · " + pct + "%" : ""}` : br.length ? pct + "%" : "On";
        return `<div class="lt" data-id="lr:${E(g.id)}"><div class="lt1"><div class="ltn"><b>${E(g.name)}</b><small>${sub}</small></div>${this._sw(on.length > 0, on.length ? "light.turn_off" : "light.turn_on", g.ids)}</div>${dimOf(g) ? `<input type=range min=1 max=100 value=${Math.max(1, pct)} data-slider="light|turn_on|brightness_pct|1" data-e="${g.ids.join(",")}">` : ""}</div>`;
      }).join("");
      const ent = ids.join(",");
      return wrap("", `${hd(ids.length ? `${onN} of ${ids.length} on` : "")}${ids.length ? `<div class="lts">${rows}</div>${gr.length > lim ? `<div class="lbl" ${go} style="cursor:pointer;margin-top:10px">+ ${gr.length - lim} more ›</div>` : ""}<div class="btn2"><button data-act="light.turn_on" data-e="${ent}">All on</button><button data-act="light.turn_off" data-e="${ent}">All off</button></div>` : none}`, "", 1.6 + Math.min(5, gr.length) * 1.5);
    }
    if (k === "cameras") {
      const out = ids.map((id) => {
        const a = H[id].attributes, off = ["unavailable", "unknown"].includes(st(id)) || !a.entity_picture, src = off ? "" : this._h.hassUrl(a.entity_picture);
        return wrap("cam1", off ? `<div class="cvw" style="cursor:default"><span class="cn">${E(this._nm(id))}</span><span>Offline</span></div>` : `<div class="cvw" data-cam="${id}"><img class="cam" data-src="${src}" src="${src}"><span class="cn">${E(this._nm(id))}</span><span class="live">Live</span><span class="xp">⤢</span></div>`, "b:cam:" + id);
      });
      return out.length ? out : wrap("", `${hd("")}${none}`);
    }
    if (k === "security") {
      if (!ids.length) return wrap("", `${hd("", SHIELD_I)}${none}`);
      const dom = (i) => i.split(".")[0], isM = (i) => ["motion", "occupancy", "presence"].includes(H[i].attributes.device_class), lim = this._mcd ? 3 : Array.isArray(tiles.security) ? 6 : 4;
      const al = ids.filter((i) => dom(i) === "alarm_control_panel"), lk = ids.filter((i) => dom(i) === "lock"), oth = ids.filter((i) => !al.includes(i) && !lk.includes(i));
      const rows = [...al, ...lk, ...oth.filter((i) => !isM(i)), ...oth.filter(isM)].slice(0, lim).map((i) => { const [t, cl] = this._sec(i); return `<div class="rw" data-id="sr:${i}"><span class="nmx">${E(this._nm(i))}</span><span class="v ${cl}">${E(t)}</span></div>`; }).join("");
      const lv = ids.map((i) => this._sec(i)[1]), nb = lv.filter((x) => x === "b").length, nw = lv.filter((x) => x === "w").length, cls = nb ? "b" : nw ? "w" : "";
      const ap = al[0], seg = ap ? `<div class="seg">${[["Off", "alarm_disarm", "disarmed"], ["Home", "alarm_arm_home", "armed_home"], ["Night", "alarm_arm_night", "armed_night"], ["Away", "alarm_arm_away", "armed_away"]].map(([l, s, x]) => `<button class="${st(ap) === x ? "on" : ""}" data-act="alarm_control_panel.${s}" data-e="${ap}">${l}</button>`).join("")}</div>` : "";
      return wrap("", `${hd("", SHIELD_I)}<div class="st2"><span class="sd ${cls}"></span>${nb ? "Alarm triggered" : nw ? `${nw} open` : "All secure"}</div><div class="rows">${rows}</div>${seg}`);
    }
    if (k === "climate") {
      if (!ids.length) return wrap("", `${hd("")}${none}`);
      const id = ids.includes(this._pick.climate) ? this._pick.climate : ids.find((i) => !isOff(i)) || ids[0], a = H[id].attributes, off = isOff(id);
      const cur = a.current_temperature != null ? a.current_temperature : a.temperature, tg = a.temperature, step = a.target_temp_step || 0.5, rm = this._rooms().find((r) => r.id === this._roomOf(id));
      const verb = a.hvac_action === "heating" ? "Heating to " : a.hvac_action === "cooling" ? "Cooling to " : "Set to ";
      const cap = (off ? "Off" : tg != null ? verb + this._fmt(tg) + "°" : st(id)) + (a.current_humidity != null ? ` · humidity ${a.current_humidity}%` : "");
      const x = (v) => `{"temperature":${Math.round(v * 10) / 10}}`;
      const bt = tg != null && !off ? `<div class="rbs"><button class="rb2" data-act="climate.set_temperature" data-e="${id}" data-x='${x(tg - step)}'>−</button><button class="rb2" data-act="climate.set_temperature" data-e="${id}" data-x='${x(+tg + step)}'>+</button></div>` : "";
      return wrap("", `${hd(E(rm ? rm.name : this._nm(id)))}<div class="cl"><div><div class="sbig">${cur != null ? this._fmt(cur) : "–"}<sup>°</sup></div><div class="cap2">${E(cap)}</div></div>${bt}</div>${pickSeg("climate", ids, id)}`);
    }
    if (k === "media") {
      if (!ids.length) return wrap("wide", `${hd("")}${none}`);
      const pick = ids.includes(this._pick.media) ? this._pick.media : ["playing", "paused", "on", "idle"].map((s) => ids.find((i) => st(i) === s)).find(Boolean) || ids[0], a = H[pick].attributes, playing = ids.filter((i) => st(i) === "playing");
      const art = a.entity_picture ? this._h.hassUrl(a.entity_picture) : "", names = (playing.length ? playing : [pick]).map((i) => this._nm(i));
      const joined = names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names[names.length - 1] : names[0], isP = st(pick) === "playing";
      const cap = (playing.length ? "Playing on " : st(pick) === "paused" ? "Paused on " : "") + joined;
      const ctl = (act, ic, cls) => `<button ${cls ? `class="${cls}"` : ""} data-act="media_player.${act}" data-e="${pick}">${ic}</button>`;
      return wrap("wide", `<div class="md"><div class="art">${art ? `<img src="${art}">` : MUSIC_I}</div><div class="mt"><div class="pc" ${go} style="cursor:pointer">${E(cap)}</div><div class="tt">${E(a.media_title || (isP ? "Playing" : "Nothing playing"))}</div>${a.media_artist ? `<div class="ar">${E(a.media_artist)}</div>` : ""}</div><div class="mc">${ctl("media_previous_track", PREV_I)}${ctl("media_play_pause", isP ? PAUSE_I : PLAY_I, "pp")}${ctl("media_next_track", NEXT_I)}</div><div class="vol">${VOL_I}<input type=range min=0 max=100 value=${Math.round((a.volume_level || 0) * 100)} data-slider="media_player|volume_set|volume_level|100" data-e="${pick}"></div></div>${pickSeg("media", ids, pick)}`);
    }
    if (k === "shades") {
      if (!ids.length) return wrap("", `${hd("")}${none}`);
      const pos = ids.map((i) => H[i].attributes.current_position).filter((p) => p != null), avg = pos.length ? Math.round(pos.reduce((a, b) => a + b, 0) / pos.length) : null;
      const all = ids.join(","), nsh = this._mcd ? 1 : 4, shown = ids.slice(0, nsh);
      return wrap("", `${hd(avg != null ? `${ids.length} window${ids.length === 1 ? "" : "s"} · ${avg}% open` : `${ids.length} window${ids.length === 1 ? "" : "s"}`)}<div class="wrow">${shown.map((i) => this._winMini(i)).join("")}</div>${ids.length > nsh ? `<div class="lbl" ${go} style="cursor:pointer;text-align:center;margin-top:2px">+ ${ids.length - nsh} more ›</div>` : ""}<div class="btn3"><button data-act="cover.open_cover" data-e="${all}">Open</button><button data-act="cover.set_cover_position" data-e="${all}" data-x='{"position":50}'>Half</button><button data-act="cover.close_cover" data-e="${all}">Close</button></div>`);
    }
    const t = this._stats(k);
    return wrap("", `${hd("", S.i)}<div class="cnt">${t.big}</div><div class="cap2">${t.big ? t.lbl : "No cards yet · tap to open"}</div>`);
  }
  _ts() { let u = ""; if (this._look()) try { u = localStorage.getItem("quint_ts") || ""; } catch (e) {} return TSIZES[u] ? u : TSIZES[this._c && this._c.tsz] ? this._c.tsz : "l"; }
  /* the tile scale: this device's own pick, else the admin's size for this kind of screen (phone / tablet / desktop), else the admin's preset, else a size that suits the screen */
  _tz() {
    const dev = this.getAttribute("data-dev") || "desktop", c = this._c || {}, k = this._ts(), mine = this._look() && (() => { try { return localStorage.getItem("quint_ts") || ""; } catch (e) { return ""; } })();
    let z = null;
    if (TSIZES[mine]) z = TSIZES[mine].z;
    else if (c.tszd && Number.isFinite(+c.tszd[dev]) && +c.tszd[dev] >= 50 && +c.tszd[dev] <= 150) z = +c.tszd[dev] / 100;
    else if (TSIZES[c.tsz]) z = TSIZES[c.tsz].z;
    else z = TZ_AUTO[dev] || 1;
    z = Math.max(0.5, Math.min(1.5, z));
    const m = z < 1 ? 1 - (1 - z) * 0.55 : z, i = z >= 1.15 ? 0 : z >= 0.95 ? 1 : z >= 0.85 ? 2 : z >= 0.7 ? 3 : 4;
    return { z: +z.toFixed(3), m: +m.toFixed(3), i, k: ["xl", "l", "m", "s", "xs"][i], pct: Math.round(z * 100) };
  }
  _applyTs() {
    const t = this._tz(), z = t.z, i = t.i, k = t.k, phone = this.getAttribute("data-dev") === "phone", st = this.style;
    this._z = z; this._m = t.m;
    const set = (n, v) => { if (st.getPropertyValue(n) !== String(v)) st.setProperty(n, String(v)); };
    set("--z", z); set("--tm", t.m); set("--pc", [1, 2, 2, 3, 4][i]); set("--pc2", [1, 1, 2, 2, 2][i]); set("--abn", phone ? [1, 1, 2, 2, 2][i] : [1, 2, 2, 3, 4][i]);
    if (this.getAttribute("data-ts") !== k) this.setAttribute("data-ts", k);
    this._applyTa();
  }
  _ta() { const v = this._c && this._c.tileAlpha; return Number.isFinite(+v) && v !== null && v !== "" ? Math.max(0, Math.min(100, Math.round(+v))) : 60; }
  _applyTa() {
    const v = this._ta(), a = ((v / 100) * 0.92).toFixed(3), st = this.style;
    if (st.getPropertyValue("--ta") !== a) st.setProperty("--ta", a);
    const low = v < 35 ? "1" : "0"; if (this.getAttribute("data-tl") !== low) this.setAttribute("data-tl", low);
  }
  _cols() {
    const w = this._w || 1024, wide = this.getAttribute("data-wide") === "1", area = wide ? w - 88 : w - 56;
    const m = this._m || 1;
    return Math.max(1, Math.min(m < 1 ? 4 : 3, Math.floor((area + 16) / (316 * m))));
  }
  _home() {
    const c = this._c, hr = new Date().getHours(), g = hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";
    const who = c.name || (this._h.user && this._h.user.name) || "", L = this._svcsHome(), wx = c.noWeather ? null : this._wx(), sc = c.noScenes ? [] : this._scenes(), E = (t) => this._esc(t);
    const date = new Date().toLocaleDateString((this._h.locale && this._h.locale.language) || undefined, { weekday: "long", day: "numeric", month: "long" });
    if (this._h3dFull()) return this._homeFull(g, who, date);
    const scBtn = (s) => {
      if (s.ha) return `<div class="scw" data-id="sc:${E(s.key)}"><button class="scb ${s.on ? "on" : ""}" data-act="scene.turn_on" data-e="${s.ha}"><i></i><span>${E(s.nm)}</span></button></div>`;
      return `<div class="scw" data-id="sc:${E(s.key)}"><button class="scb ${s.on ? "on" : ""}" data-sc="run|${E(s.key)}"><i></i><span>${E(s.nm)}</span></button></div>`;
    };
    const scn = c.noScenes ? "" : `<div class="scn"><div class="cap"><span>Scenes</span></div>${sc.length ? `<div class="scg">${sc.map(scBtn).join("")}</div>` : `<div class="hintx">${this._admin() ? "Add scenes in Settings → Scenes." : "No scenes yet."}</div>`}</div>`;
    const tileB = {
      clock: { h: `<div class="ckr">${c.noClock ? "" : this._clockBlock("tl")}<div class="ckd"><div class="dt">${E(date)}</div>${wx ? `<div class="wx">${wx.ic}<span>${wx.t}</span></div>` : ""}</div></div>`, w: 1.9 },
      scenes: { h: scn, w: 1.6 + Math.ceil(sc.length / 2) * 0.9 },
      house: { h: `<div class="bh h3h"><span>3D house</span><button class="bs" data-go='{"p":"house"}' title="Open full page">⤢</button></div>${this._h3dBox("home")}`, w: 1.2 + (+this._h3d().height || 360) / 150 },
    };
    const mxo0 = this._hmx(), phone0 = this.getAttribute("data-dev") === "phone";
    const homeIdx = {}; (c.custom.home || []).forEach((it, i) => { homeIdx["c:" + (it.uid || "i" + i)] = { it, i }; });
    const partsOf = (key) => {
      const t = key.slice(2);
      if (key === "b:scenes" && mxo0.on && !this._frHome() && !phone0) {
        if (!sc.length) return this._admin() ? [{ g: true, h: mxo0.style === "dash" ? `<div class="bc dbt d1 dba" data-hi="b:scenes" data-id="bt:scenes" data-go='{"p":"settings","tab":"scenes"}' style="--c:#8d9ab8"><div class="dbh"><i class="dbi">＋</i><span class="dbn"><b>Add scenes</b><small>Settings → Scenes</small></span></div></div>` : `<div class="bc mxc mxadd" data-hi="b:scenes" data-id="bt:scenes" data-go='{"p":"settings","tab":"scenes"}'><div class="mxt"><i class="mxi">＋</i></div><div class="mxb"><span class="mxn">Add scenes</span><small class="mxl">Settings → Scenes</small></div></div>` }] : [];
        return [{ g: true, h: `<div class="bc scs scg2" data-hi="b:scenes" data-id="bt:scenes" data-n="${sc.length}" style="§SC§"><div class="scsh"><i>${GRID_I}</i><span>Scenes</span><small>${sc.length}</small></div><div class="scs2" style="§SP§">${sc.map(scBtn).join("")}</div></div>` }];
      }
      if (key === "b:scenes" && sc.length && mxo0.on && this._frHome()) return [{ h: `<div class="bc scs" data-hi="b:scenes" data-id="bt:scenes" data-fw="${sc.length > 6 ? 3 : 2}"><div class="scsh"><i>${GRID_I}</i><span>Scenes</span><small>${sc.length}</small></div><div class="scs2">${sc.map(scBtn).join("")}</div></div>`, f: true, w: 2, wide: false }];
      if (key[0] === "b") return [{ h: `<div class="bc hbt ${t === "house" ? "h3b" : ""}" data-hi="${key}" data-id="bt:${t}">${tileB[t].h}</div>`, w: tileB[t].w, wide: false }];
      if (key[0] === "s") return this._bento(t);
      const x = homeIdx[key]; return x ? [{ h: this._ccHtml("home", x.it, x.i, true), w: 2.6, wide: false }] : [];
    };
    const phone = this.getAttribute("data-dev") === "phone";
    const frp = phone && this._frHome() && this._hmx().on, keys = frp ? ["b:scenes", ...this._hlist().filter((k) => k[0] !== "b")] : this._hlist().filter((k) => !phone || k[0] !== "b"), mxo = this._hmx(), parts = mxo.on && (!phone || frp) ? [] : keys.flatMap(partsOf), n = this._cols(), cr = this._credit(), adm = this._admin();
    this._colsN = n;
    let bento = "", grp = [], seg = 0;
    const flush = () => {
      if (!grp.length) return;
      const cols = Array.from({ length: n }, () => ({ h: "", w: 0 }));
      grp.forEach((p) => { const m = cols.reduce((a, b) => (b.w < a.w ? b : a)); m.h += p.h; m.w += p.w; });
      bento += `<div class="bento" style="--cols:${n}">${cols.map((x, i) => `<div class="bcol" data-id="col:${seg}:${i}">${x.h}</div>`).join("")}</div>`; seg++; grp = [];
    };
    parts.forEach((p) => { if (p.wide) { flush(); bento += `<div class="bwide">${p.h}</div>`; } else grp.push(p); });
    flush();
    const addMx = adm && mxo.on && (!phone || frp) && mxo.style === "dash" ? `<div class="bc dbt d1 dba" data-cc="open:home" style="--c:#8d9ab8"><div class="dbh"><i class="dbi">＋</i><span class="dbn"><b>Add card</b><small>your own card on the home page</small></span></div></div>` : adm && mxo.on && !phone ? `<div class="bc mxc mxadd" data-cc="open:home"><div class="mxt"><i class="mxi">＋</i></div><div class="mxb"><span class="mxn">Add card</span><small class="mxl">your own card on the home page</small></div></div>` : "";
    let any = parts.length > 0; if (mxo.on && (!phone || frp)) { bento = this._mxBuild(keys, partsOf, addMx); any = !!bento; }
    if (!any) bento = phone ? "" : '<div class="bc">Nothing to show yet.</div>';
    const add = mxo.on && !phone ? "" : adm ? `<div class="grid addg"><div class="tile add" data-cc="open:home"><div class="bdg" style="--c:#8d9ab8">＋</div><div class="nm">Add card</div></div></div>` : "";
    if (!phone && this._hmx().style !== "dash") { const K = this._devHomeList(false).filter((d) => d.kd); if (K.length) bento += this._devGrid(K, false); }
    if (phone) return this._homePhone({ house: this._h3dHome() ? this._h3dBox("phone") : "", g: g + (who ? ", " + E(who) : ""), date, sc: frp ? [] : sc, fr: frp, grp: frp ? "" : this._grpPhone(), bento: bento + add, hasFav: any || adm, cr });
    return `<div class="home"><div class="hh">${this._brand()}</div><div class="hgr gr">${g}${who ? ", " + E(who) : ""}</div>${this._h3dSwitch() ? `<div class="h3swr">${this._h3dSwitch()}</div>` : ""}<div class="hall" data-hz="a">${bento}${add}</div>${cr ? `<div class="crm">${cr}</div>` : ""}</div>`;
  }
  /* the Home page as the 3D house: a slim line (greeting, time, weather, switch) above the house, which fills the rest */
  _homeFull(g, who, date) {
    const c = this._c, E = (t) => this._esc(t), phone = this.getAttribute("data-dev") === "phone", greet = g + (who ? ", " + E(who) : "");
    if (phone && this._h3dPImm()) return this._homePhoneImm(date);
    if (phone) return this._homePhone({ houseFull: this._h3dBox("pfull"), sw: this._h3dSwitch(), g: greet, date, sc: c.noScenes ? [] : this._scenes(), bento: "", hasFav: false, cr: this._credit() });
    if (this._h3dImm()) return this._homeImm(date);
    const wx = c.noWeather ? null : this._wx();
    return `<div class="home h3full"><div class="hh">${this._brand()}</div><div class="h3top"><div class="hgr gr">${greet}</div><div class="h3meta">${c.noClock ? "" : '<span class="tm">@@T@@</span>'}<span>${E(date)}</span>${wx ? `<span class="wx">${wx.ic}<span>${wx.t}</span></span>` : ""}</div>${this._h3dSwitch()}</div>${this._h3dBox("full")}</div>`;
  }
  /* ---------- the full-screen 3D Home: the house fills the screen, a glass bar (clock, pages, people, weather) hides and shows with one icon, round buttons on the right ---------- */
  _h3dPImm() { return this._h3dFull() && this.getAttribute("data-dev") === "phone" && this._h3d().layout !== "classic"; }
  _h3dImm() { return this._h3dFull() && this.getAttribute("data-dev") !== "phone" && this._h3d().layout !== "classic"; }
  _h3dBarOpen() {
    let u = ""; try { u = localStorage.getItem("quint_h3bar") || ""; } catch (e) {}
    return u === "1" ? true : u === "0" ? false : (this.clientWidth || window.innerWidth || 1024) < 900 ? false : this._h3d().bar !== "closed";
  }
  _h3dBarSet(open) { try { localStorage.setItem("quint_h3bar", open ? "1" : "0"); } catch (e) {} this._h3lt = Date.now(); this._last = null; this._draw(true); }
  _h3dBarTick() {
    const s = +this._h3d().bar_hide || 0;
    if (!s || !this._h3dImm() || this._v.p !== "home" || !this._h3dBarOpen()) return;
    if (Date.now() - (this._h3lt || (this._h3lt = Date.now())) > s * 1000) this._h3dBarSet(false);
  }
  _people(max) {
    const H = this._h.states, E = (t) => this._esc(t);
    return Object.keys(H).filter((i) => i.startsWith("person.")).slice(0, max || 8).map((id) => {
      const s = H[id], a = s.attributes || {}, nm = a.friendly_name || id, home = s.state === "home", pic = a.entity_picture;
      const ini = String(nm).trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
      return `<span class="h3av ${home ? "at" : ""}" title="${E(nm)} · ${E(s.state)}">${pic ? `<img src="${E(pic)}" alt="">` : E(ini)}</span>`;
    }).join("");
  }
  _homeImm(date) {
    const c = this._c, E = (t) => this._esc(t), open = this._h3dBarOpen(), pages = this._pgs || [], adm = this._admin(), wx = c.noWeather ? null : this._wx();
    const nU = this._nList().filter((x) => !x.read).length;
    const pg = pages.map((x) => `<button class="h3pg ${x[1] ? "act" : ""}" style="--c:${x[5]}" ${x[2]}><span>${E(x[4])}</span><i>${x[3]}</i></button>`).join("");
    const ppl = this._people();
    const rb = (inner, attrs, extra = "") => `<button class="h3rb ${extra}" ${attrs}>${inner}</button>`;
    const rail = rb(BELL_I + (nU ? `<span class="nbd">${nU > 9 ? "9+" : nU}</span>` : ""), 'data-ntf="open" title="Notifications"', "nbell h3bell");
    const acts = `<div class="h3acts">${this._svcs().includes("cameras") ? rb(SV.cameras.i, `data-go='{"p":"cameras"}' title="Cameras"`) : ""}${adm ? rb('<svg class="si" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 12l9-5M12 12v10M12 12L3 7"/></svg>', 'data-h3d="editor" title="3D editor"') : ""}${rb(PALETTE_I, 'data-pers="open" title="Background"')}${rb(GEAR_I, `data-go='{"p":"settings"}' title="Settings"`)}</div>`;
    const bar = `<aside class="h3bar" aria-hidden="${open ? "false" : "true"}">${c.noClock ? "" : `<div class="h3clk"><b>@@T@@</b><span>${E(date)}</span></div>`}<div class="h3pages">${pg}</div>${ppl ? `<div class="h3ppl">${ppl}</div>` : ""}<div class="h3sp"></div>${acts}${wx ? `<div class="h3wx"><i>${wx.ic}</i><span>${wx.t}</span></div>` : ""}${this._credit() ? `<div class="h3cr">${this._credit()}</div>` : ""}</aside>`;
    const tog = `<button class="h3tog" data-h3d="bar" title="${open ? "Hide the menu" : "Show the menu"}">${open ? CHEV_I : '<svg class="si" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'}</button>`;
    const sw = this._h3dSwitch();
    return `<div class="home h3imm" data-bar="${open ? 1 : 0}">${this._h3dBox("imm")}${bar}${tog}${rail}${sw ? `<div class="h3swi">${sw}</div>` : ""}</div>`;
  }
  /* the phone Home as the 3D house: the house fills the screen, a round menu button and a status pill float at the top, a bar of round buttons floats at the bottom */
  _homePhoneImm(date) {
    const c = this._c, E = (t) => this._esc(t), H = this._h.states, sv = this._svcs(), wx = c.noWeather ? null : this._wx();
    const nl = this._nList(), nU = nl.filter((x) => !x.read), last = nU[0] || null;
    const nOn = sv.includes("lights") ? this._ents("lights").filter((i) => H[i].state === "on").length : 0;
    const l1 = last ? E(last.title || "") : wx ? E(wx.t) : E(c.title || this._title || "Home"), l2 = last ? E(last.msg || "") : nOn ? nOn + " light" + (nOn > 1 ? "s" : "") + " on" : E(date);
    const ppl = this._people(3);
    const top = `<div class="pmtop"><button class="pmb" data-more="open" title="Menu"><svg class="si" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><button class="pmpill" data-ntf="open"><i>${last ? BELL_I : wx ? wx.ic : BELL_I}</i><span><b>${l1}</b><small>${l2}</small></span>${ppl ? `<em class="pmppl">${ppl}</em>` : ""}</button>${nU.length ? `<button class="pmb" data-ntf="open" title="Notifications">${BELL_I}<span class="nbd">${nU.length > 9 ? "9+" : nU.length}</span></button>` : ""}</div>`;
    const cl = this._ents("climate").find((i) => H[i] && H[i].attributes.current_temperature != null);
    let ct = "", cs = "";
    if (cl) { const a = H[cl].attributes; ct = this._fmt(a.current_temperature) + "°"; cs = a.temperature != null && !["off", "unavailable"].includes(H[cl].state) ? (H[cl].state === "heat" ? "heating to " : "set to ") + this._fmt(a.temperature) + "°" : this._esc(this._nm(cl)); }
    else if (wx) { const w = Object.keys(H).find((i) => i.startsWith("weather.")); ct = this._fmt(H[w].attributes.temperature) + "°"; cs = "outside"; }
    const cap = ct ? `<button class="pmcap" ${sv.includes("climate") ? this._tileGo("climate") : ""}><i>${SV.climate ? SV.climate.i : ""}</i><span><b>${ct}</b><small>${cs}</small></span></button>` : `<span class="pmcap" style="visibility:hidden"></span>`;
    const playing = Object.keys(H).some((i) => i.startsWith("media_player.") && H[i].state === "playing");
    const btn = (k) => {
      if (!sv.includes(k) || !SV[k]) return "";
      const bd = k === "lights" && nOn ? `<span class="pmn">${nOn}</span>` : "";
      return `<button class="pmr ${k === "media" && playing ? "act" : ""}" ${this._tileGo(k)} title="${E(SV[k].n)}">${SV[k].i}${bd}</button>`;
    };
    const bar = `<div class="pmbar">${cap}${["lights", "media", "cameras", "security"].map(btn).join("")}</div>`;
    return `<div class="home h3pim">${this._h3dBox("pimm")}${top}${bar}</div>`;
  }
  _wxIcon(st) { return st === "sunny" ? SUN_I : st === "clear-night" ? MOON_I : st === "partlycloudy" ? PART_I : ["rainy", "pouring", "lightning-rainy", "snowy-rainy", "lightning", "hail"].includes(st) ? RAIN_I : CLOUD_I; }
  _fcast(id) {
    const f = this._fcx;
    if (f && f.id === id && Date.now() - f.t < 1800e3) return f.list;
    if (!f || f.id !== id || (!f.busy && Date.now() - f.t >= 1800e3)) {
      this._fcx = { id, t: f ? f.t : 0, list: f && f.id === id ? f.list : [], busy: true };
      try {
        Promise.resolve(this._h.callWS({ type: "call_service", domain: "weather", service: "get_forecasts", service_data: { type: "daily" }, target: { entity_id: id }, return_response: true }))
          .then((r) => { const l = r && r.response && r.response[id] && r.response[id].forecast; this._fcx = { id, t: Date.now(), list: Array.isArray(l) ? l.slice(0, 4) : [], busy: false }; if (this._fcx.list.length) { this._last = null; this._draw(true); } })
          .catch(() => { this._fcx = { id, t: Date.now(), list: [], busy: false }; });
      } catch (e) { this._fcx = { id, t: Date.now(), list: [], busy: false }; }
    }
    return this._fcx.list || [];
  }
  _homePhone(o) {
    const c = this._c, E = (t) => this._esc(t), H = this._h.states, adm = this._admin();
    const wid = c.noWeather ? "" : Object.keys(H).find((i) => i.startsWith("weather.")), w = wid && H[wid].attributes.temperature != null ? H[wid] : null;
    let hero = "";
    if (w) {
      const a = w.attributes, cond = WX[w.state] || String(w.state).replace(/[-_]/g, " "), fc = a.forecast && a.forecast.length ? a.forecast.slice(0, 4) : this._fcast(wid);
      const lang = (this._h.locale && this._h.locale.language) || undefined, now = new Date();
      const fcH = fc.length ? `<div class="hfc">${fc.map((d, i) => { const dt = new Date(d.datetime), dd = Math.round((new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5), nm = dd <= 0 ? "Today" : dd === 1 ? "Tomorrow" : dt.toLocaleDateString(lang, { weekday: "long" }); return `<div><i>${this._wxIcon(d.condition)}</i><span>${E(nm)}</span><b>${d.temperature != null ? Math.round(d.temperature) + "°" : ""}</b></div>`; }).join("")}</div>` : "";
      hero += `<div class="hwx"><div class="hwi">${this._wxIcon(w.state)}</div><div class="hwt">${Math.round(a.temperature)}°</div><div class="hwc"><div>${E(cond)}</div></div><div class="hwh">${a.humidity != null ? DROP_I + " " + Math.round(a.humidity) + "%" : ""}</div></div>${fcH}`;
    }
    const clk = c.noClock ? "" : `<div class="hck">${this._clockBlock("tl")}<div class="dt">${E(o.date)}</div></div>`;
    const stl = (s) => { const at = s.ha ? `data-act="scene.turn_on" data-e="${s.ha}"` : `data-sc="run|${E(s.key)}"`; return `<button class="ptl sct ${s.on ? "on" : ""}" data-id="sc:${E(s.key)}" ${at}><i>${GRID_I}</i><span>${E(s.nm)}</span></button>`; };
    const mxOn = this._hmx().on, scx = mxOn ? ` scq" style="--mxn:${this._mxCols(0)}` : "";
    const scn = c.noScenes || o.fr ? "" : `<div class="psec"><span>Scenes</span></div>${o.sc.length ? `<div class="ptg${scx}">${o.sc.map(stl).join("")}</div>` : `<div class="hintx">${adm ? "Add scenes in Settings → Scenes." : "No scenes yet."}</div>`}`;
    const tl = (k, go, ico, nm, sub) => `<button class="ptl" data-id="pm:${E(k)}" ${go}><i>${ico}</i><span>${E(nm)}</span>${sub ? `<small>${E(sub)}</small>` : ""}</button>`;
    const mt = [];
    if (!(c.noRooms || !this._rooms().length)) mt.push(tl("room", `data-go='{"p":"room"}'`, ICONS.door, "Rooms", `${this._rooms().length} rooms`));
    this._svcs().forEach((k) => { const n = k === "lights" ? this._ents("lights").filter((i) => H[i].state === "on").length : 0; mt.push(tl(k, this._tileGo(k), SV[k].i, SV[k].n, k === "lights" && n ? n + " on" : "")); });
    const sys = [tl("settings", `data-go='{"p":"settings"}'`, GEAR_I, "Settings", ""), tl("bg", `data-pers="open"`, PALETTE_I, "Background", "")];
    let menu = `<div class="ptg">${mt.join("")}</div>`;
    if (this._hmx().on) {
      const cells = [], nR = this._rooms().length;
      if (!(c.noRooms || !nR)) cells.push(this._mxCell("s:rooms", { id: "rooms", n: "Rooms", v: String(nR), l: "choose a room", go: `data-go='{"p":"room"}'`, i: ICONS.door, c: "#8d9ab8", nohi: true }));
      this._svcs().forEach((k) => {
        if (k === "camwall") cells.push(this._mxCell("s:" + k, { id: k, n: SV[k].n, v: String(this._wallCams().length), l: "cameras on one screen", nohi: true }));
        else if (k === "house") cells.push(this._mxCell("s:" + k, { id: k, n: SV[k].n, v: "3D", l: "open the house", nohi: true }));
        else this._mxCells("s:" + k).forEach((h) => { if (!h.includes('data-icfull="1"')) cells.push(h.replace(/ data-hi="[^"]*"/, "")); });   /* a full intercom is shown by the cards below */
      });
      if (cells.length) menu = `<div class="mxs g mxp" style="${this._mxStyle(this._mxCols(cells.length))}">${cells.join("")}</div>`;
    }
    if (o.fr) {   // Dashboard style on a phone: the menu is a row of small tiles like the device tiles below
      const sm = (id, go, ico, nm, sub, col, on) => `<div class="bc dbt d1 ${on ? "on" : ""}" data-id="pm:${E(id)}" ${go} style="--c:${col}"><div class="dbh"><i class="dbi">${ico}</i><span class="dbn"><b>${E(nm)}</b><small>${E(sub)}</small></span></div></div>`, cl = [];
      if (!(c.noRooms || !this._rooms().length)) cl.push(sm("room", `data-go='{"p":"room"}'`, ICONS.door, "Rooms", `${this._rooms().length} rooms`, "#8d9ab8", false));
      this._svcs().forEach((k) => { let i = {}; try { i = k === "camwall" || k === "house" ? {} : this._mxInfo(k) || {}; } catch (e) {} cl.push(sm(k, this._tileGo(k), SV[k].i, SV[k].n, [i.v, i.l].filter(Boolean).join(" · "), SV[k].c, !!i.on)); });
      menu = `<div class="mxs g dbd" style="${this._mxStyle(2)}">${cl.join("")}</div>`;
    }
    if (o.houseFull) hero = "";
    return `<div class="home phh"><div class="phero ${o.houseFull ? "ph3" : ""}" data-id="ph:hero"><div class="hgr2">${o.g}</div>${hero}${clk}</div>${o.houseFull ? `${o.sw ? `<div class="h3swr">${o.sw}</div>` : ""}<div class="phouse full">${o.houseFull}</div>` : ""}${o.house ? `<div class="psec"><span>3D house</span></div><div class="phouse">${o.house}</div>` : ""}${o.grp || ""}${scn}<div class="psec"><span>Menu</span></div>${menu}${this._devSection(true)}<div class="psep"></div><div class="ptg sys">${sys.join("")}</div>${o.hasFav ? `<div class="psec"><span>${o.fr ? "Devices" : "Favourites"}</span></div><div class="hall" data-hz="a">${o.bento}</div>` : ""}${o.cr ? `<div class="crm">${o.cr}</div>` : ""}</div>`;
  }
  _roomsGrid() {
    const rs = this._rooms(), H = this._h.states, E = (t) => this._esc(t), L = this._svcs(), fl = this._c.floors || [];
    this._roomBg = "";
    if (!rs.length) return `<div class="area"><div class="bc">No rooms yet. Add rooms in Settings.</div></div>`;
    const lt = (r) => (L.includes("lights") ? this._ents("lights", r.id) : []), on = (r) => lt(r).filter((i) => H[i].state === "on");
    const fls = fl.filter((f) => rs.some((r) => r.floor === f.id)), loose = rs.filter((r) => !fls.some((f) => f.id === r.floor));
    const hasAct = L.includes("lights") && rs.some((r) => on(r).length);
    const f = (this._pick || {}).rf || "all", cur = f === "act" && !hasAct ? "all" : f;
    const chips = [["all", "All"], ...(L.includes("lights") ? [["act", "Active"]] : []), ...(fls.length ? [...fls.map((x) => [x.id, x.name]), ...(loose.length ? [["_", "Other"]] : [])] : [])];
    const card = (r) => {
      const img = this._rimgOf(r, true), ls = lt(r), n = on(r).length, all = ls.join(",");
      return `<div class="rcard ${img ? "" : "noimg"}" data-id="rc:${E(r.id)}" data-go='${JSON.stringify({ p: "room", room: r.id })}' ${img ? `style="background-image:url('${E(img)}')"` : ""}>${img ? "" : `<i class="rci">${ICONS.door}</i>`}${ls.length ? `<button class="rbd ${n ? "on" : ""}" data-act="${n ? "light.turn_off" : "light.turn_on"}" data-e="${all}" title="${n ? "Turn lights off" : "Turn lights on"}">${ICONS.bulb}</button>` : ""}<span>${E(r.name)}</span></div>`;
    };
    const sec = (t, list) => (list.length ? `<div class="psec" data-id="rs:${E(t)}"><span>${E(t)}</span></div><div class="rgrid">${list.map(card).join("")}</div>` : "");
    let body = "";
    if (cur === "act") body = sec("Active", rs.filter((r) => on(r).length));
    else if (cur === "all" || !chips.some((c) => c[0] === cur)) body = fls.length ? fls.map((x) => sec(x.name, rs.filter((r) => r.floor === x.id))).join("") + sec("Other", loose) : sec("Rooms", rs);
    else if (cur === "_") body = sec("Other", loose);
    else body = sec((fls.find((x) => x.id === cur) || {}).name || "Rooms", rs.filter((r) => r.floor === cur));
    return `<div class="area rooms"><div class="rchips">${chips.map(([k, n]) => `<button class="${k === cur ? "on" : ""}" data-pick="rf|${E(k)}">${E(n)}</button>`).join("")}</div>${body}</div>`;
  }
  _roomPhone(x) {
    const { room, rid, sec, lights, cl, sh, avg, chips, adm, E, L, H, has, dev } = x, svc = this._v.svc, st = (i) => H[i].state;
    if (svc) {
      const part = sec.filter((h) => h.includes(`data-sk="${E(svc)}"`));
      return `<div class="area proom"><div class="rm2"><div class="abody">${part.join("") || `<div class="bc">Nothing here.</div>`}</div></div></div>`;
    }
    const tl = (k, go, ico, nm, sub, cls, col) => `<button class="ptl ${cls || ""}" data-id="rt:${E(k)}" ${col ? `style="--c:${col}"` : ""} ${go}><i>${ico}</i><span>${E(nm)}</span>${sub ? `<small>${E(sub)}</small>` : ""}</button>`;
    const all = lights.join(","), n = lights.filter((i) => st(i) === "on").length;
    const scs = [...(this._c.noScenes ? [] : this._myScenes().filter((y) => y.room === rid && this._sceneOk(y))).map((y) => `<button class="ptl sct ${this._sceneOn(y) ? "on" : ""}" data-id="sc:${y.sc}:${y.id}" data-sc="run|${y.sc}:${y.id}"><i>${GRID_I}</i><span>${E(y.name)}</span></button>`),
      ...Object.keys(H).filter((i) => i.startsWith("scene.") && !this._c.hide.includes(i) && this._roomOf(i) === rid).map((i) => `<button class="ptl sct" data-id="sc:${i}" data-act="scene.turn_on" data-e="${i}"><i>${GRID_I}</i><span>${E(this._nm(i))}</span></button>`)];
    const pw = lights.length ? [tl("allon", `data-act="light.turn_on" data-e="${all}"`, ICONS.power, "All on", n ? n + " on" : "", "pwr" + (n === lights.length ? " on" : "")), tl("alloff", `data-act="light.turn_off" data-e="${all}"`, ICONS.power, "All off", "", "pwr" + (n === 0 ? " on" : ""))] : [];
    const scn = pw.length || scs.length ? `<div class="psec"><span>Scenes</span></div><div class="ptg">${pw.join("")}${scs.join("")}</div>` : "";
    const dial = (id) => {
      const a = H[id].attributes, off = ["off", "unavailable", "unknown"].includes(st(id)), tg = a.temperature, cu = a.current_temperature, step = a.target_temp_step || 0.5, act = a.hvac_action;
      const mn = a.min_temp != null ? +a.min_temp : 16, mx = a.max_temp != null ? +a.max_temp : 30, v = tg != null ? tg : cu, pr = v == null ? 0 : Math.max(0, Math.min(1, (v - mn) / (mx - mn)));
      const C = 2 * Math.PI * 52, arc = C * 0.75, tint = off ? "off" : act === "heating" ? "hot" : act === "cooling" ? "cool" : "";
      const t = (d) => `{"temperature":${Math.round((+tg + d) * 10) / 10}}`;
      const info = [act && act !== "idle" ? act : off ? "off" : st(id), a.fan_mode ? "fan " + a.fan_mode : "", a.current_humidity != null ? a.current_humidity + "% humidity" : ""].filter(Boolean);
      return `<div class="dial ${tint}" data-id="cl:${E(id)}" ${this._tileGo("climate")}><svg class="dr" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="d0" stroke-dasharray="${arc} ${C}" transform="rotate(135 60 60)"/><circle cx="60" cy="60" r="52" class="d1" stroke-dasharray="${(arc * pr).toFixed(1)} ${C}" transform="rotate(135 60 60)"/></svg><div class="dv"><b>${v != null ? this._fmt(v) + "°" : "–"}</b>${cu != null ? `<small>${this._fmt(cu)}°</small>` : ""}</div><div class="di">${info.map((y) => `<div>${E(y)}</div>`).join("")}${cl.length > 1 ? `<div class="dn">${E(this._nm(id))}</div>` : ""}</div>${tg != null && !off ? `<div class="dpm"><button data-act="climate.set_temperature" data-e="${id}" data-x='${t(-step)}'>−</button><button data-act="climate.set_temperature" data-e="${id}" data-x='${t(step)}'>+</button></div>` : ""}</div>`;
    };
    const comfort = cl.length || this._ktN(rid) ? `<div class="psec"><span>Comfort</span></div>${cl.map((id) => (this._thOn() ? `<div class="grid">${this._kw("e:" + id, this._card(id))}</div>` : dial(id))).join("")}${this._ktCards(rid)}` : "";
    const go = (s) => `data-go='${JSON.stringify({ p: "room", room: rid, svc: s })}'`;
    const sub = { lights: lights.length ? `${n} of ${lights.length} on` : "", shades: avg != null ? avg + "% open" : "", media: (() => { const m = this._ents("media", rid).filter((i) => ["playing", "paused", "on"].includes(st(i))); return m.length ? "playing" : ""; })() };
    const actv = { lights: n > 0, shades: avg != null && avg > 0, media: !!sub.media };
    const tiles = L.filter((s) => s !== "climate" && has(room, s) && !(isCs(s) && !this._csItems(rid, s).some((y) => !y.it.tile))).map((s) => tl(s, go(s), SV[s].i, SV[s].n, sub[s] || "", actv[s] ? "on" : "", SV[s].c));
    const pins = this._roomTiles(rid);
    return `<div class="area proom"><div class="rm2">${scn}${comfort}${tiles.length ? `<div class="psec"><span>Control</span></div><div class="ptg">${tiles.join("")}</div>` : ""}${pins.length ? `<div class="psec"><span>Pinned</span></div><div class="abody">${pins.join("")}</div>` : ""}${dev || ""}${!scn && !comfort && !tiles.length && !pins.length && !dev ? `<div class="bc">Nothing in this room yet.</div>` : ""}${adm ? `<div class="tile add" data-id="a:add" data-cc="open:${rid}"><div class="bdg" style="--c:#8d9ab8">＋</div><div class="nm">Add card</div></div>` : ""}</div></div>`;
  }
  _areaPage() {
    const phone = this.getAttribute("data-dev") === "phone";
    if (phone && !this._v.room) return this._roomsGrid();
    const rs = this._rooms(), L = this._svcs(), adm = this._admin(), H = this._h.states, st = (i) => H[i].state, E = (t) => this._esc(t);
    const has = (r, s) => (isCs(s) ? this._csItems(r.id, s).length : this._ents(s, r.id).length + (s === "climate" ? this._ktN(r.id) : 0));
    const room = rs.find((r) => r.id === this._v.room) || rs.find((r) => L.some((s) => has(r, s))) || rs[0];
    if (!room) return `<div class="area"><div class="rl">${this._brand()}</div><div class="bc">No rooms yet. Add rooms in Settings.</div></div>`;
    const rid = room.id, wx = this._c.noWeather ? null : this._wx();
    const fls = (this._c.floors || []).filter((f) => rs.some((r) => r.floor === f.id)), loose = rs.filter((r) => !r.floor || !(this._c.floors || []).some((f) => f.id === r.floor));
    const tabsF = fls.length ? [...fls.map((f) => ({ id: f.id, name: f.name })), ...(loose.length ? [{ id: "", name: "Other" }] : [])] : [];
    const curF = tabsF.length ? (tabsF.find((f) => f.id === (room.floor && (this._c.floors || []).some((x) => x.id === room.floor) ? room.floor : "")) || tabsF[0]).id : null;
    const inF = (r) => curF === null || (curF === "" ? loose.includes(r) : r.floor === curF);
    const floorBar = tabsF.length > 1 ? `<div class="seg fl">${tabsF.map((f) => { const first = rs.find((r) => (f.id === "" ? loose.includes(r) : r.floor === f.id)); return `<button class="${f.id === curF ? "on" : ""}" data-id="fl:${E(f.id || "_")}" data-go='${JSON.stringify({ p: "room", room: first.id })}'>${E(f.name)}</button>`; }).join("")}</div>` : "";
    const list = rs.filter(inF).map((r) => { const l = L.includes("lights") ? this._ents("lights", r.id) : [], on = l.filter((i) => st(i) === "on").length, oth = !on && this._roomBusy(r.id); return `<button class="rli ${r.id === rid ? "act" : ""}" data-id="rl:${E(r.id)}" data-go='${JSON.stringify({ p: "room", room: r.id })}'><span>${E(r.name)}</span><small class="${on || oth ? "" : "off"}">${on ? on + " on" : oth ? "Active" : l.length ? "Off" : ""}</small></button>`; }).join("");
    const lights = L.includes("lights") ? this._ents("lights", rid) : [], onL = lights.filter((i) => st(i) === "on");
    const cl = L.includes("climate") ? this._ents("climate", rid) : [], sh = L.includes("shades") ? this._ents("shades", rid) : [];
    const pos = sh.map((i) => H[i].attributes.current_position).filter((p) => p != null), avg = pos.length ? Math.round(pos.reduce((a, b) => a + b, 0) / pos.length) : null;
    const sub = [lights.length ? `${onL.length} of ${lights.length} lights on` : "", cl.length && H[cl[0]].attributes.current_temperature != null ? this._fmt(H[cl[0]].attributes.current_temperature) + "°" : "", avg != null ? `${SV.shades.n.toLowerCase()} ${avg}% open` : ""].filter(Boolean).join(" · ");
    const scenes = Object.keys(H).filter((i) => i.startsWith("scene.") && !this._c.hide.includes(i) && this._roomOf(i) === rid);
    this._roomBg = this._rimgOf(room, true);
    const mySc = this._c.noScenes ? [] : this._myScenes().filter((x) => x.room === rid && this._sceneOk(x));
    const chips = scenes.length || mySc.length ? `<div class="chips">${mySc.map((x) => `<button class="scb ${this._sceneOn(x) ? "on" : ""}" data-id="sc:${x.sc}:${x.id}" data-sc="run|${x.sc}:${x.id}"><i></i><span>${E(x.name)}</span></button>`).join("")}${scenes.map((i) => `<button class="scb" data-id="sc:${i}" data-act="scene.turn_on" data-e="${i}"><i></i><span>${E(this._nm(i))}</span></button>`).join("")}</div>` : "";
    const sec = [];
    const order = [...L.filter((x) => ["lights", "shades", "climate"].includes(x)).sort((p, q) => ["lights", "shades", "climate"].indexOf(p) - ["lights", "shades", "climate"].indexOf(q)), ...L.filter((x) => !["lights", "shades", "climate"].includes(x))], by = {}, push = (s, h) => { sec.push(h); by[s] = h; };
    order.forEach((s) => {
      if (!has(room, s)) return;
      if (isCs(s) && !this._csItems(rid, s).some((x) => !x.it.tile)) return;
      if (s === "lights") {
        const rows = lights.map((i) => {
          const a = H[i].attributes, isOn = st(i) === "on", b = a.brightness || 0, dim = !(a.supported_color_modes || []).every((m) => m === "onoff") && st(i) !== "unavailable";
          return `<div class="lr" data-id="l:${i}"><button class="ln" data-act="light.toggle" data-e="${i}">${E(this._nm(i))}</button>${dim ? `<input type=range min=1 max=255 value=${b} data-slider="light|turn_on|brightness|1" data-e="${i}"><span class="lp">${isOn ? Math.round(b / 2.55) + "%" : "Off"}</span>` : `<span></span>${this._sw(isOn, "light.toggle", [i])}`}</div>`;
        }).join("");
        push(s, `<div class="bc tall" data-sk="lights" data-id="a:lights"><div class="bh" ${this._tileGo(s)}><span>${SV.lights.n}</span><span class="bs">${onL.length} on</span></div>${rows}</div>`);
      } else if (s === "shades") {
        const all = sh.join(",");
        push(s, `<div class="bc span2" data-sk="shades" data-id="a:shades"><div class="bh" ${this._tileGo(s)}><span>${SV.shades.n}</span><span class="bs">${sh.length} window${sh.length === 1 ? "" : "s"}${avg != null ? " · " + avg + "% open" : ""}</span></div><div class="shg">${sh.map((i) => this._kw("e:" + i, this._shadeCard(i))).join("")}</div>${sh.length > 1 ? `<div class="btn3"><button data-act="cover.open_cover" data-e="${all}">Open all</button><button data-act="cover.set_cover_position" data-e="${all}" data-x='{"position":50}'>Half</button><button data-act="cover.close_cover" data-e="${all}">Close all</button></div>` : ""}</div>`);
      } else if (s === "climate" && this._thOn()) {
        push(s, `<div class="bc" data-sk="climate" data-id="a:climate"><div class="bh" ${this._tileGo(s)}><span>${SV.climate.n}</span>${cl.length + this._ktN(rid) > 1 ? `<span class="bs">${cl.length + this._ktN(rid)} thermostats</span>` : ""}</div><div class="grid">${cl.map((id) => this._kw("e:" + id, this._card(id))).join("")}</div>${this._ktCards(rid)}</div>`);
      } else if (s === "climate") {
        const x = (v) => `{"temperature":${Math.round(v * 10) / 10}}`;
        const rows = cl.map((id) => {
          const a = H[id].attributes, off = ["off", "unavailable", "unknown"].includes(st(id)), tg = a.temperature, step = a.target_temp_step || 0.5;
          const verb = a.hvac_action === "heating" ? "heating to " : a.hvac_action === "cooling" ? "cooling to " : "set to ";
          const txt = `${a.current_temperature != null ? this._fmt(a.current_temperature) + "° now" : st(id)}${off ? " · off" : tg != null ? " · " + verb + this._fmt(tg) + "°" : ""}`;
          return `<div class="cl" data-id="cl:${E(id)}"><div>${cl.length > 1 ? `<div class="lbl" style="margin:0 0 2px">${E(this._nm(id))}</div>` : ""}<div class="cap2" style="margin:0;font-size:15px">${E(txt)}</div></div>${tg != null && !off ? `<div class="rbs"><button class="rb2" data-act="climate.set_temperature" data-e="${id}" data-x='${x(tg - step)}'>−</button><button class="rb2" data-act="climate.set_temperature" data-e="${id}" data-x='${x(+tg + step)}'>+</button></div>` : ""}</div>`;
        }).join("");
        push(s, `<div class="bc" data-sk="climate" data-id="a:climate"><div class="bh" ${this._tileGo(s)}><span>${SV.climate.n}</span>${cl.length + this._ktN(rid) > 1 ? `<span class="bs">${cl.length + this._ktN(rid)} thermostats</span>` : ""}</div>${rows}${this._ktCards(rid)}</div>`);
      } else {
        const inner = isCs(s) ? this._customCards(rid, "room:" + rid + ":" + s, s, false, true) : this._cardsOf(this._ents(s, rid), "room:" + rid + ":" + s);
        push(s, `<div class="bc ${s === "media" || s === "cameras" ? "span2" : ""}" data-sk="${E(s)}" data-id="a:${E(s)}"><div class="bh" ${this._tileGo(s)}><span>${SV[s].n}</span></div><div class="grid" data-grid="room:${rid}:${s}">${inner}</div></div>`);
      }
    });
    { const tl = this._roomTiles(rid), ci = sec.findIndex((h) => !/data-sk="(lights|shades|climate)"/.test(h)); sec.splice(ci < 0 ? sec.length : ci, 0, ...tl); }
    if (!sec.length) sec.push(`<div class="bc span2" data-id="a:none"><div class="lbl">Nothing in this room yet.</div></div>`);
    if (adm) sec.push(`<div class="tile add span2" data-id="a:add" data-cc="open:${rid}"><div class="bdg" style="--c:#8d9ab8">＋</div><div class="nm">Add card</div></div>`);
    if (phone) return this._roomPhone({ room, rid, sec, lights, cl, sh, avg, chips, adm, E, L, H, has, dev: (() => { const A = this._devRoomCards(rid), L = A.filter((d) => !d.kd); return (L.length ? `<div class="psec"><span>Devices</span></div>${this._devGrid(L, true)}` : "") + this._kdGroups(A.filter((d) => d.kd), true); })() });
    let body = `<div class="abody">${sec.join("")}</div>`;
    if (this._hmx().on && this._hmx().style === "dash") {
      /* dashboard: one small tile for every device of the room */
      const tl = [], sd = this.getAttribute("data-wide") === "1" ? 310 : 0, groups = [];
      order.forEach((s) => { const kx = isCs(s) ? [] : this._kdSvcTiles(rid, s); if (isCs(s) || (!has(room, s) && !kx.length)) return; const hs = this._sort("room:" + rid + ":" + s, this._ents(s, rid), (i) => "e:" + i).map((id) => this._dbTile(id)).filter(Boolean).concat(kx); if (hs.length) groups.push(this._dbGroup(SV[s].n, "room:" + rid + ":" + s, hs, sd)); });
      const cc = [...order.filter((s) => isCs(s) && by[s]).map((s) => by[s]), ...this._roomTiles(rid)];
      if (adm) tl.push(`<div class="bc dbt d1 dba" data-id="a:add" data-cc="open:${rid}" style="--c:#8d9ab8"><div class="dbh"><i class="dbi">＋</i><span class="dbn"><b>Add card</b><small>your own card in this room</small></span></div></div>`);
      if (!groups.length && !tl.length && !cc.length) tl.push(`<div class="bc dbt d1" data-id="a:none"><div class="dbh"><span class="dbn"><b>Nothing in this room yet</b></span></div></div>`);
      const kr = this._kdGroups(this._devRoomCards(rid).filter((d) => d.kd), false, 0, (d) => order.includes(this._kdSvc(d.kd.kind))); body = `<div class="dbr">${groups.join("")}${kr}${tl.length ? `<div class="mxs g dbd dvg" style="${this._mxStyle(this._dbCols(sd))}">${tl.join("")}</div>` : ""}${cc.length ? `<div class="mxs k">${cc.join("")}</div>` : ""}</div>`;
    } else if (this._hmx().on) {
      /* matrix: every card of the room is a cell of the same size */
      const cells = [], cell = (s, id, head, sub, inner) => `<div class="bc" data-sk="${E(s)}" data-id="a:${E(id)}"><div class="bh" ${this._tileGo(s)}><span>${E(head)}</span>${sub ? `<span class="bs">${E(sub)}</span>` : ""}</div>${inner}</div>`;
      order.forEach((s) => {
        if (!has(room, s)) return;
        if (isCs(s)) { if (this._csItems(rid, s).some((x) => !x.it.tile) && by[s]) cells.push(by[s]); return; }
        if (s === "lights") { if (by[s]) cells.push(by[s]); return; }
        if (s === "climate" && this._thOn()) { cl.forEach((id) => cells.push(cell(s, "climate:" + id, SV.climate.n, cl.length > 1 ? this._nm(id) : "", `<div class="grid">${this._kw("e:" + id, this._card(id))}</div>`))); return; }
        if (s === "climate") {
          const x = (v) => `{"temperature":${Math.round(v * 10) / 10}}`;
          cl.forEach((id) => {
            const a = H[id].attributes, off = ["off", "unavailable", "unknown"].includes(st(id)), tg = a.temperature, step = a.target_temp_step || 0.5, cur = a.current_temperature != null ? a.current_temperature : tg;
            const verb = a.hvac_action === "heating" ? "Heating to " : a.hvac_action === "cooling" ? "Cooling to " : "Set to ";
            const btn = tg != null && !off ? `<div class="rbs"><button class="rb2" data-act="climate.set_temperature" data-e="${id}" data-x='${x(tg - step)}'>−</button><button class="rb2" data-act="climate.set_temperature" data-e="${id}" data-x='${x(+tg + step)}'>+</button></div>` : "";
            cells.push(cell(s, "climate:" + id, SV.climate.n, cl.length > 1 ? this._nm(id) : "", `<div class="cl" data-id="cl:${E(id)}"><div><div class="sbig">${cur != null ? this._fmt(cur) : "–"}<sup>°</sup></div><div class="cap2">${E(off ? "Off" : tg != null ? verb + this._fmt(tg) + "°" : st(id))}${a.current_humidity != null ? E(" · humidity " + a.current_humidity + "%") : ""}</div></div>${btn}</div>`));
          });
          return;
        }
        if (s !== "shades" && s !== "media" && s !== "cameras") { if (by[s]) cells.push(by[s]); return; }
        const ids = this._sort("room:" + rid + ":" + s, this._ents(s, rid), (i) => "e:" + i);
        ids.forEach((id) => cells.push(cell(s, s + ":" + id, SV[s].n, "", s === "shades" ? `<div class="shg">${this._kw("e:" + id, this._shadeCard(id))}</div>` : `<div class="grid">${this._kw("e:" + id, this._card(id))}</div>`)));
      });
      if (this._ktN(rid) && L.includes("climate")) cells.push(cell("climate", "kt:" + rid, SV.climate.n, this._ktN(rid) > 1 ? this._ktN(rid) + " thermostats" : "", this._ktCards(rid)));
      cells.push(...this._roomTiles(rid));
      if (!cells.length) cells.push(`<div class="bc" data-id="a:none"><div class="lbl">Nothing in this room yet.</div></div>`);
      if (adm) cells.push(`<div class="tile add" data-id="a:add" data-cc="open:${rid}"><div class="bdg" style="--c:#8d9ab8">＋</div><div class="nm">Add card</div></div>`);
      const sd = this.getAttribute("data-wide") === "1" ? 310 : 0; body = `<div class="abody mxr" style="${this._mxStyle(this._mxCols(cells.length, true, sd), true, sd)}">${cells.join("")}</div>`;
    }
    if (this._ktN(rid) && L.includes("climate") && this._hmx().on && this._hmx().style === "dash") body += `<div class="dvh"><span>${E(SV.climate.n)}</span></div>${this._ktCards(rid)}`;
    { const A = this._devRoomCards(rid), L = A.filter((d) => !d.kd), dashM = this._hmx().on && this._hmx().style === "dash"; if (L.length) body += `<div class="dvh"><span>Devices</span></div>${this._devGrid(L, false)}`; body += this._kdGroups(A.filter((d) => d.kd), false, 0, () => dashM); }
    return `<div class="area"><div class="rl">${this._brand()}<div class="cap rcap">Rooms</div>${floorBar}<div class="rlist">${list}</div><div class="ft"><span class="tm">@@T@@</span>${wx ? " · " + wx.s : ""}</div></div><div class="rm2"><div class="ah"><div><h1>${E(room.name)}</h1>${sub ? `<div class="sub">${E(sub)}</div>` : ""}</div>${lights.length ? `<div class="ahb"><button class="ob2" data-act="light.turn_on" data-e="${lights.join(",")}">All on</button><button class="ob2" data-act="light.turn_off" data-e="${lights.join(",")}">All off</button></div>` : ""}</div>${chips}${body}</div></div>`;
  }
  /* ---------- camera wall: one screen with 1 to 32 cameras ---------- */
  _wallCfg() { const w = this._c.wall || {}; return { n: Math.max(1, Math.min(32, Math.round(+w.n) || 4)), ids: Array.isArray(w.ids) ? w.ids : [], live: w.live !== false, max: [4, 8, 12, 16].includes(+w.max) ? +w.max : 0, names: w.names !== false }; }
  _wallAll() { return Object.keys(this._h.states).filter((id) => this._svcOf(id) === "cameras" && !this._hid(id) && this._rmOk(this._roomOf(id))).sort((a, b) => this._nm(a).localeCompare(this._nm(b))); }
  _wallCams() {
    const w = this._wallCfg(), all = this._wallAll(), ch = w.ids.filter((i) => all.includes(i));
    return (ch.length ? ch : all).slice(0, w.n);
  }
  _camList() { return (this._v.p === "camwall" ? this._wallCams() : this._ents("cameras")).filter((i) => this._h.states[i] && this._h.states[i].attributes.entity_picture); }
  _wallGrid(n) {
    const dev = this.getAttribute("data-dev") || "desktop", padX = dev === "phone" ? 28 : dev === "tablet" ? 56 : 88;
    const W = Math.max(240, (this._w || 1024) - padX), H = Math.max(200, (this.clientHeight || 700) - (dev === "phone" ? 150 : 190)), gap = n > 16 ? 6 : 10;
    let best = null;
    for (let c = 1; c <= n; c++) {
      const r = Math.ceil(n / c), cw = (W - gap * (c - 1)) / c, ch = (H - gap * (r - 1)) / r;
      if (cw <= 20 || ch <= 20) continue;
      const score = Math.abs(Math.log(cw / ch / (16 / 9))) + (r * c - n) * 0.12;
      if (!best || score < best.score) best = { c, r, score };
    }
    if (!best) best = { c: Math.ceil(Math.sqrt(n)), r: Math.ceil(n / Math.ceil(Math.sqrt(n))), score: 0 };
    const minH = 96, height = Math.max(H, best.r * minH + gap * (best.r - 1));
    return { ...best, gap, height };
  }
  _wallPage() {
    const E = (t) => this._esc(t), H = this._h.states, w = this._wallCfg(), ids = this._wallCams();
    if (!ids.length) return `${this._top()}<h1>${SV.camwall.i} ${E(SV.camwall.n)}</h1><div class="bc" style="max-width:640px;margin-top:10px"><div class="lbl">No cameras to show yet.${this._admin() ? " Choose them in Settings → Camera wall." : ""}</div></div>`;
    const g = this._wallGrid(ids.length), small = g.c >= 5 || ids.length > 12;
    this._wallKey = `${ids.length}:${g.c}:${g.r}`;
    const ha = this._haOn(), room = ha || this._h2() ? ids.length : ids.length <= 4 ? 4 : ids.length <= 8 ? 3 : 2, liveMax = Math.min(room, w.max || 99), dpr = Math.min(2, window.devicePixelRatio || 1), tw = ((this._w || 1024) / g.c) * dpr, px = Math.max(320, Math.min(1280, Math.ceil(tw / 160) * 160));
    let nl = 0;
    const tiles = ids.map((id) => {
      const a = H[id].attributes, off = ["unavailable", "unknown"].includes(H[id].state) || !a.entity_picture, nm = w.names ? `<span class="cn">${E(this._nm(id))}</span>` : "";
      if (off) return `<div class="cvw wt" data-id="w:cam:${E(id)}" style="cursor:default">${nm}<span class="wo">Offline</span></div>`;
      const snap = this._h.hassUrl(a.entity_picture), live = w.live && nl < liveMax && !(this._wallFb || new Set()).has(id);
      if (live) nl++;
      const sized = snap + (snap.includes("?") ? "&" : "?") + "width=" + px;
      const img = live && ha && !(this._haBad || new Set()).has(id) ? this._haHost(id, true, snap) : live ? `<img class="wallx" data-wid="${E(id)}" data-src="${E(snap.replace("/camera_proxy/", "/camera_proxy_stream/"))}" src="${E(snap.replace("/camera_proxy/", "/camera_proxy_stream/"))}">` : `<img class="cam" decoding="async" data-src="${E(sized)}" src="${E(sized)}">`;
      return `<div class="cvw wt" data-cam="${E(id)}" data-id="w:cam:${E(id)}">${img}${nm}<span class="live">Live</span></div>`;
    }).join("");
    return `${this._top()}<div class="wallg ${small ? "sm" : ""}" style="grid-template-columns:repeat(${g.c},minmax(0,1fr));grid-template-rows:repeat(${g.r},minmax(0,1fr));gap:${g.gap}px;height:${g.height}px">${tiles}</div>`;
  }
  _camView() {
    const id = this._cam, s = id && this._h.states[id];
    if (!s || !s.attributes.entity_picture) { if (this._cvKey) this._cvStop(); this._cvBad = null; if (!id) { this._camMuted = undefined; this._camOpenId = false; } return ""; }
    if (this._camOpenId !== true) { this._camOpenId = true; this._camFast = Date.now() + 12000; }
    const E = (t) => this._esc(t), cams = this._camList();
    const snap = this._h.hassUrl(s.attributes.entity_picture), stream = snap.replace("/camera_proxy/", "/camera_proxy_stream/");
    if (this._camId !== id) { this._camId = id; this._camSince = Date.now(); }
    const ic = this._icList().find((x) => x.camera === id) || {}, armed = this._arm === "door:" + ic.id;
    const rtc = this._cvOn(ic, id);
    if (rtc && this._cvKey !== id) { if (this._cvKey) this._cvStop(); this._cvKey = id; setTimeout(() => { if (this._cvKey === id) this._cvStart(id); }, 0); } else if (!rtc && this._cvKey) this._cvStop();
    const spk = !ic.noSpeak, dr = this._icDoor(ic);
    const vb = [!ic.noAudio && ic.audio && ic.audio.a && `<button class="icb" data-ic="audio|${E(ic.id || "")}">${PHONE_I}<span>${this._icLbl(ic, "audio", "Audio call")}</span></button>`, !ic.noTalk && `<button class="icb" data-ic="talk|${E(ic.id || "")}">${MIC_I}<span>${this._icLbl(ic, "talk", "Talk")}</span></button>`, spk && `<button class="icb ${this._icSay === ic.id ? "armed" : ""}" data-ic="speak|${E(ic.id || "")}">${MIC_I}<span>${this._icLbl(ic, "speak", "Speak")}</span></button>`, !ic.noDoor && this._icDoorCtl(ic, dr, armed)].filter(Boolean);
    const say = ic.id && spk && this._icSay === ic.id ? `<div class="vsay" data-cam="keep">${this._icPhrases(ic).map((t, i) => `<button class="icb" data-ic="say|${E(ic.id)}|${i}">${E(t)}</button>`).join("")}${this._icSayBox(ic)}</div>` : "";
    const ictl = ic.id && vb.length ? `${say}<div class="vic">${vb.join("")}${dr ? `<span class="dst ${dr.open ? "open" : "closed"}" style="align-self:center">Door ${dr.word.toLowerCase()}</span>` : ""}</div>` : "";
    const haLive = this._haOn() && !this._camFb && !(this._haBad || new Set()).has(id), sOn = this._camSndPref() && !this._camBlk;
    const snd = haLive || rtc ? `<button class="ib" data-s="camsnd|1" title="${sOn ? "Sound on" : "Turn sound on"}" aria-label="${sOn ? "Sound on" : "Turn sound on"}">${sOn ? VOL_I : VMUTE_I}</button>` : "";
    const arrows = cams.length > 1 ? `<button class="ib" data-cam="prev">‹</button><button class="ib" data-cam="next">›</button>` : "";
    return `<div class="camv" data-cam="bg"><div class="vh"><span class="live">Live</span><span class="vt">${E(this._nm(id))}</span><span class="grow"></span>${snd}${arrows}<button class="ib" data-cam="close">✕</button></div><div class="vb">${rtc ? `<video class="cvv" data-cvv="1" data-id="cvv:${E(id)}" data-hl="1" data-cam="keep" autoplay playsinline style="background:#000 url('${E(snap)}') center/contain no-repeat"></video>` : ""}${!rtc && this._haOn() && !this._camFb && !(this._haBad || new Set()).has(id) ? this._haHost(id, false, snap) : ""}${rtc || (this._haOn() && !this._camFb && !(this._haBad || new Set()).has(id)) ? "" : `<img class="camx" data-cam="keep" data-src="${stream}" data-snap="${snap}" style="background:#000 url('${E(snap)}') center/contain no-repeat" src="${this._camFb ? snap : stream}">`}<div class="cvst">${E(this._cvMsg || this._camAud || "")}</div></div>${ictl}<div class="vf">${cams.map((i) => `<button class="cc2 ${i === id ? "on" : ""}" data-id="cc:${i}" data-cam="${i}">${E(this._nm(i))}</button>`).join("")}</div></div>`;
  }
  _roomsPage() {
    const s = this._v.svc;
    if (isCs(s)) return this._csPage(s);
    const act = (i) => { const st = this._h.states[i].state; return s === "lights" ? st === "on" : s === "shades" ? ["open", "opening"].includes(st) : this._isOn(i); };
    /* the KNX thermostats are ordinary thermostats: they sit in the room's section of the Climate page */
    const ktOf = (rid) => { if (s !== "climate" || !this._svOk("climate")) return []; const kn = new Set(this._rooms().map((r) => r.id)); return this._ktList().filter((t) => (rid ? t.room === rid : !t.room || !kn.has(t.room))); };
    const sec = (title, ids, rid) => {
      const kts = ktOf(rid), on = ids.filter(act).length + kts.filter((t) => this._ktVal(t, "onoff") === 1).length, all = ids.join(",");
      const btn = s === "lights" ? `<button data-act="light.turn_on" data-e="${all}">All on</button><button data-act="light.turn_off" data-e="${all}">All off</button>`
        : s === "shades" ? `<button data-act="cover.open_cover" data-e="${all}">Open all</button><button data-act="cover.close_cover" data-e="${all}">Close all</button>` : "";
      const go = rid ? `data-go='${JSON.stringify({ p: "room", room: rid, svc: s })}'` : "";
      return `<section><div class="rh"><div class="grow" ${go}><div class="rn">${title}</div><div class="lbl">${on} active of ${ids.length + kts.length}</div></div><div class="btns rb">${btn}</div></div>${this._frList("svc:" + s + ":" + (rid || "other"), ids, s === "shades" ? 310 : 250, s !== "shades", s === "shades" ? "grid-template-columns:repeat(auto-fill,minmax(310px,1fr))" : "")}${kts.length ? this._ktCards(rid, false, kts) : ""}</section>`;
    };
    const rs = this._svcRooms(s), known = new Set(this._rooms().map((r) => r.id));
    const parts = rs.map((r) => [r, this._ents(s, r.id)]).filter(([r, e]) => e.length || ktOf(r.id).length).map(([r, e]) => sec(r.name, e, r.id));
    const other = this._ents(s).filter((i) => !known.has(this._roomOf(i)));
    const ktOther = ktOf("");
    if (other.length || ktOther.length) parts.push(sec("Other", other, ""));
    const total = this._ents(s).filter(act).length + (s === "climate" ? this._ktList().filter((t) => this._ktVal(t, "onoff") === 1).length : 0);
    return `${this._top()}<h1>${SV[s].i} ${SV[s].n}</h1><div class="sub">${total} active · grouped by room</div>${parts.join("")}`;
  }
  _list(s) {
    return `${this._top()}<h1>${SV[s].i} ${SV[s].n}</h1>${this._frList("list:" + s, this._ents(s), s === "cameras" ? 320 : 200, true, `grid-template-columns:repeat(auto-fill,minmax(calc(${s === "cameras" ? 320 : 200}px * var(--tm,1)),1fr))`)}`;
  }
  /* ---------- 3D house: Quinteca 3D (carried inside Intellect) as the Home page, a page of its own and the plan editor ---------- */
  /* the time of day shown on the 3D house, chosen on the house itself and kept on this device: live (the real sun), day, evening, night */
  _hour() {
    /* the Day/Night buttons are gone: the house follows the real sun (a test can still set _hr) */
    return ["day", "dusk", "night"].includes(this._hr) ? this._hr : "live";
  }
  /* the hour of the day as a number (the real clock; a test can set _hh or _hr) */
  _hourF() {
    if (typeof this._hh === "number") return this._hh;
    if (this._hr === "day") return 12; if (this._hr === "dusk") return 18.7; if (this._hr === "night") return 23.5;
    const d = new Date(); return d.getHours() + d.getMinutes() / 60;
  }
  /* the height of the sun in degrees: the real sun of Home Assistant, else the clock (a test can set _ee or _hr) */
  _sunEl() {
    if (typeof this._ee === "number") return this._ee;
    if (this._hr === "night") return -30; if (this._hr === "dusk") return 2; if (this._hr === "day") return 40;
    const S = (this._h && this._h.states) || {}, sun = S["sun.sun"];
    if (sun && sun.attributes && Number.isFinite(+sun.attributes.elevation)) return +sun.attributes.elevation;
    if (sun) return sun.state === "below_horizon" ? -20 : 35;
    return Math.sin(((this._hourF() - 6) / 12) * Math.PI) * 55;
  }
  /* what the live sky and the 3D garden need to know about the moment: sun height, hour, clouds, rain, snow, fog */
  _h3dSky() {
    const o = this._h3d(); let P = { rain: 0, snow: 0, fog: 0, cloud: 0, wind: 0 };
    try { P = this._fxParams(this._fxCond()); } catch (e) {}
    const stu = o.bg === "studio";
    return { e: stu ? 35 : this._sunEl(), h: stu ? 13 : this._hourF(), cover: Math.max(0.2, Math.min(1, P.cloud)), rain: P.rain, snow: P.snow, fog: P.fog, wind: P.wind, anim: false, test: !!this._tst };
  }
  /* the engine reads the moment from here (its world changes colour with the sun); rev changes when it should look again */
  _h3dSkyPush() {
    const q = globalThis.__qcol; if (!q) return;
    const k = this._h3dSky(), key = Math.round(k.e * 2) + "|" + k.cover.toFixed(1) + "|" + Math.round(k.h * 4);
    if (key !== this._skyKey) { this._skyKey = key; this._skyRev = (this._skyRev || 0) + 1; }
    q.sky = { e: k.e, h: k.h, cover: k.cover, rev: this._skyRev || 0 };
  }
  _skyLoad() {
    if (this._skyP) return this._skyP;
    let u = "./quint-sky.js";
    try { const b = new URL(import.meta.url), n = new URL("quint-sky.js", b); n.search = b.search; u = n.href; } catch (e) {}
    this._skyP = import(/* @vite-ignore */ u).catch((e) => { this._skyP = null; throw e; });
    return this._skyP;
  }
  _h3d() {
    const o = { ...H3D_DEF, ...((this._c && this._c.h3d) || {}) };
    if (o.bg === "paper" || o.bg === "live") o.bg = "auto";   // the old paper and live backdrops became the natural view
    if (!H3D_OPT.bg.includes(o.bg)) o.bg = "auto";
    if (!H3D_OPT.bright.includes(o.bright)) o.bright = "soft";
    if (!H3D_OPT.theme.includes(o.theme)) o.theme = "auto";   // the old Neon and Blueprint themes are gone
    if (o.bg === "native") { if (this._sunEl() > 1.5) o.theme = "day"; else o.theme = "neon"; }   // Quinteca's own starry view keeps its night look
    else o.theme = "day";   // the house is always drawn as the bright "Nice" house; evening only dims it
    if (!H3D_OPT.look.includes(o.look)) o.look = "auto";
    o.home = o.home === true ? "block" : o.home === false ? "off" : ["off", "block", "full"].includes(o.home) ? o.home : "full";
    return o;
  }
  _h3dInst() {
    const n = this._neon || {}, h = this._h;
    if (n.mode === "embedded") return !!n.url;
    if (n.mode === "external") return true;
    if (n.mode === "error") return false;
    return !!((h && h.config && (h.config.components || []).includes("neonplan3d")) || (typeof customElements !== "undefined" && customElements.get("neonplan3d-card")));
  }
  _neonHave() { return typeof customElements !== "undefined" && !!customElements.get("neonplan3d-card"); }
  /* loads the 3D bundle once (it brings the 3D card, the plan editor and the panel); resolves true when the card exists */
  _neonLoad() {
    if (this._neonP) return this._neonP;
    const n = this._neon || {};
    if (this._neonHave()) return (this._neonP = Promise.resolve(true));
    if (n.mode === "embedded" && n.url) {
      this._neonP = import(/* @vite-ignore */ n.url).then(() => this._neonHave()).catch((e) => { this._neonErr = (e && e.message) || String(e); return false; });
    } else if (n.mode === "error") {
      this._neonErr = n.error || "";
      this._neonP = Promise.resolve(false);
    } else {
      this._neonP = Promise.race([customElements.whenDefined("neonplan3d-card").then(() => true), new Promise((r) => setTimeout(() => r(this._neonHave()), 15000))]);
    }
    return this._neonP;
  }
  _h3dDev() { try { return localStorage.getItem("quint_h3d") !== "0"; } catch (e) { return true; } }
  _h3dShow() { const o = this._h3d(); return !!o.show && this._h3dDev() && (this._h3dInst() || this._admin()); }
  /* what the Home page shows: "off" (tiles), "block" (the house above the tiles) or "full" (the house is the Home page) */
  _h3dMode() {
    if (!this._h3dShow()) return "off";
    const o = this._h3d();
    if (o.switch) { try { const v = localStorage.getItem("quint_h3dv"); if (v === "3d") return "full"; if (v === "tiles") return "off"; } catch (e) {} }
    return o.home;
  }
  _h3dHome() { return this._h3dMode() === "block"; }
  _h3dFull() { return this._h3dMode() === "full"; }
  _h3dPage() { return this._h3dShow() && !!this._h3d().page && !this._h3dFull(); }
  /* the Pro add-ons the Quinteca 3D installation has unlocked (anyone may ask; it decides the "auto" switches) */
  _h3dPro() {
    if (this._h3pro) return this._h3pro;
    if (!this._h3proBusy && this._h && this._h.callWS && this._h3dInst()) {
      this._h3proBusy = true;
      Promise.resolve(this._h.callWS({ type: "neonplan3d/packs/list" })).then((r) => {
        const s = new Set(); ((r && r.packs) || []).forEach((p) => (p.features || []).forEach((f) => s.add(f)));
        this._h3pro = s; this._last = null; this._draw(true);
      }).catch(() => { this._h3pro = new Set(); });
    }
    return new Set();
  }
  /* the plan (floors and rooms) as the 3D editor saved it: used to open the Intellect room of a tapped 3D room */
  _h3dPlan(force) {
    const t = Date.now();
    if (this._h3pl && !force && t - this._h3pl.t < 120000) return this._h3pl.b;
    if (!this._h3plBusy && this._h && this._h.callWS && this._h3dInst()) {
      this._h3plBusy = true;
      Promise.resolve(this._h.callWS({ type: "neonplan3d/building/get" })).then((r) => { this._h3pl = { t: Date.now(), b: (r && r.building) || null }; })
        .catch(() => { this._h3pl = { t: Date.now(), b: null }; }).finally(() => { this._h3plBusy = false; if (this._v.p === "settings") { this._last = null; this._draw(true); } });
    }
    return this._h3pl ? this._h3pl.b : null;
  }
  _h3dZones() {
    const b = this._h3dPlan(), out = [];
    ((b && b.floors) || []).forEach((f) => { (f.rooms || []).forEach((r) => out.push({ id: r.id, name: r.name || "", area: r.area_id || "", floor: f.id, fname: f.name || "" })); (f.outdoor || f.areas || []).forEach((a) => { if (a && a.area_id) out.push({ id: a.id, name: a.name || "", area: a.area_id, floor: f.id, fname: f.name || "" }); }); });
    return out;
  }
  /* the Intellect room that belongs to a room of the 3D plan (same Home Assistant area, else the same name) */
  _h3dQRoom(zid) {
    const z = this._h3dZones().find((x) => x.id === zid), rs = this._rooms();
    if (!z) return null;
    const a = z.area && rs.find((r) => r.id === z.area), nm = (z.name || ((this._h.areas || {})[z.area] || {}).name || "").trim().toLowerCase();
    return a || (nm && rs.find((r) => String(r.name || "").trim().toLowerCase() === nm)) || null;
  }
  _h3dCfg(ctx, p) {
    const o = this._h3d(), pro = this._h3dPro(), PR = { time_travel: "time_travel", camera_wall: "camera_cockpit", director: "camera_cockpit" };
    const b = (k) => (PR[k] && (o[k] === null || o[k] === undefined) ? pro.has(PR[k]) : !!o[k]);
    const cfg = {
      type: "custom:neonplan3d-card", theme: o.theme, quality: o.quality, walls: o.walls, roof: b("roof"), roof_fade: b("roof_fade"), room_names: b("room_names"), markers: o.markers, marker_size: o.marker_size,
      marker_names: b("marker_names"), heatmap: o.heatmap, floor_stack: o.floor_stack, explode: b("explode"), floor_thumbs: b("floor_thumbs"), controls_side: o.controls_side, controls: b("controls"),
      controls_hidden: b("controls_hidden"), central: b("central"), walk: b("walk"), camera_wall: b("camera_wall"), fullscreen_button: b("fullscreen_button"), scenes: b("scenes"), keep_view: b("keep_view"),
      angle_lock: b("angle_lock"), stats: b("stats"), alerts: b("alerts"), alert_jump: b("alert_jump"), energy: b("energy"), household_card: b("household_card"), motion_trail: b("motion_trail"),
      pets: b("pets"), ghost: b("ghost"), weather: b("weather"), time_travel: b("time_travel"), voice: b("voice"), director: b("director"), room_panel: true,
    };
    if (o.clock && o.clock !== "off") cfg.clock = o.clock;
    { const sv = this._h3Cam(); if (sv) cfg.start_view = sv; }
    if (o.flows === "on" || o.flows === "off") cfg.flows = o.flows === "on";
    if (o.holograms === "on" || o.holograms === "off") cfg.holograms = o.holograms === "on";
    if (cfg.time_travel && o.time_travel_range === "7d") cfg.time_travel_range = "7d";
    if (+o.idle_return > 0) { cfg.idle_return = +o.idle_return; if (o.idle_orbit) cfg.idle_orbit = true; }
    if (o.night && o.night !== "off" && (o.night === "sun" || /^\d{2}:\d{2}-\d{2}:\d{2}$/.test(o.night))) cfg.night = o.night;
    if (+o.controls_hide_after > 0) cfg.controls_hide_after = +o.controls_hide_after;
    if (o.screen && String(o.screen).trim()) cfg.screen = String(o.screen).trim().slice(0, 60);
    if (o.floor) cfg.floor = o.floor;
    if (o.room) cfg.room = o.room;
    if (ctx === "imm") { cfg.controls_side = "right"; cfg.fullscreen_button = false; }
    if (ctx === "pimm") { cfg.fullscreen_button = false; cfg.controls_hidden = true; }
    if (ctx === "pfull" || ctx === "phone") cfg.controls_hidden = true;   // a phone is small: the house first, the buttons come back with the eye
    cfg.height = this._h3dH(p, ctx);
    return cfg;
  }
  /* the height of the 3D card in pixels: a fixed size in a block, the free screen below the top and above the menu bar otherwise */
  _h3dH(p, ctx) {
    const o = this._h3d(), hh = +o.height || 360, vh = this.clientHeight || (typeof innerHeight === "number" && innerHeight) || 800;
    if (ctx === "imm" || ctx === "pimm") return Math.max(360, vh);
    if (ctx === "home") return hh;
    if (ctx === "phone") return Math.min(hh, 380);
    if (ctx === "pfull") return Math.max(340, Math.min(Math.round(vh * 0.62), 640));
    let top = 0; try { top = p.getBoundingClientRect().top - this.getBoundingClientRect().top + this.scrollTop; } catch (e) {}
    const nav = this.shadowRoot && this.shadowRoot.querySelector("nav"), nh = nav ? nav.offsetHeight : 0;
    let pb = 0; try { pb = parseFloat(getComputedStyle(p.parentElement).paddingBottom) || 0; } catch (e) {}
    return Math.max(360, Math.round(vh - top - nh - pb - 4));
  }
  _h3dNeedsFit() {
    const r = this.shadowRoot; if (!r || !this._h3el) return false;
    for (const p of r.querySelectorAll('[data-lv^="house:"]')) {
      const ctx = p.dataset.lv.split(":")[1], el = this._h3el[ctx]; if (!el || !el._qk || ctx === "edit" || ctx === "home" || ctx === "phone") continue;
      try { if (Math.abs(this._h3dH(p, ctx) - JSON.parse(el._qk).height) > 24) return true; } catch (e) {}
    }
    return false;
  }
  _h3dBox(ctx) {
    if (!this._h3dInst()) return `<div class="h3n"><b>The 3D house is not available</b><span>${this._esc((this._neon && this._neon.error) || "Restart Home Assistant after installing or updating Intellect, then reload this page.")}</span></div>`;
    return `<div class="h3d ${ctx}" data-lv="house:${ctx}"><div class="h3ld">Loading the 3D house…</div></div>`;
  }
  _housePage() { return `<div class="page housepg">${this._h3dBox("page")}</div>`; }
  /* a switch between the 3D house and the tiles on Home (an admin choice: "Let people switch") */
  _h3dSwitch() {
    if (!this._h3d().switch || !this._h3dShow()) return "";
    const full = this._h3dFull();
    return `<div class="seg sm h3sw"><button class="${full ? "on" : ""}" data-sc="h3v|3d">3D house</button><button class="${full ? "" : "on"}" data-sc="h3v|tiles">Tiles</button></div>`;
  }
  /* colours for the Quinteca 3D house (read by the colour hooks in the 3D file): oak floors, light walls, grey and yellow furniture, by kind of room; the house stays see-through */
  _qcolSet() {
    const o = this._h3d(), m = this._am;
    const rl = o.real !== false;
    const wl = o.land !== false && o.bg !== "native", wg = wl && o.garden !== false, wk = (wl ? "L" : "") + (wg ? "G" : "") + (wl && o.bg === "studio" ? "S" : "");   /* the land and garden of the engine */
    if (!o.color) { globalThis.__qcol = { on: false, real: rl, gain: 1, pool: o.pool !== false ? 0.5 : 0, cut: o.solid !== false, world: { land: wl, garden: wg, ...(o.bg === "studio" && wl ? { studio: true } : {}) }, fx: "off" }; this._h3dSkyPush(); return (rl ? "0r" : "0") + (o.pool !== false ? "p" : "") + (o.solid !== false ? "s" : "") + wk; }
    const bk = this._h3dBack(o), look = o.look === "auto" ? (bk.live ? "cozy" : "soft") : o.look, cin = look === "cinema", soft = look === "soft", coz = look === "cozy";
    const pool = o.pool !== false ? 0.5 : 0, cut = o.solid !== false;
    const TC = {   /* the cinema look: dark walnut and slate-blue tile floors, deep slate walls with lighter tops */
      living: [0x5c3b25, 0x3a4662, 0x5f7094], dining: [0x6b4630, 0x3a4662, 0x5f7094], kitchen: [0x3f5d7c, 0x384a66, 0x5d7597], hall: [0x4e3424, 0x3a4462, 0x58698e],
      bed: [0x5c3b25, 0x2f5068, 0x568aa8], kids: [0x6a4a30, 0x3a5a7c, 0x6a92bc], guest: [0x5c3b25, 0x2e5a60, 0x4f9096], bath: [0x3a6e90, 0x2f4a68, 0x5a82a8],
      wc: [0x3a6e90, 0x2f4a68, 0x5a82a8], office: [0x40291c, 0x303c5a, 0x516390], garage: [0x3a3f4a, 0x39414f, 0x5a6578], laundry: [0x3f5d7c, 0x34506e, 0x5a84ac],
      storage: [0x3a3228, 0x3a3f58, 0x5a6488], tech: [0x2a3040, 0x2e3850, 0x4a5a80], hobby: [0x4a2f3a, 0x40385e, 0x6a5e98], other: [0x5c3b25, 0x3a4662, 0x5f7094],
      outdoor: [0x4a4e58, 0x3a4048, 0x5a626e], garden: [0x1f4a2c, 0x2a5a38, 0x45805a],
    };
    TC.office[2] = 0x516390;
    const TS = {   /* the soft look: light oak and pale tile, cream walls, like a scale model */
      living: [0xa87a4c, 0xd9cbb4, 0xeadfcc], dining: [0xb4865a, 0xddd0ba, 0xede3d0], kitchen: [0xb9bdc0, 0xd6c9b4, 0xe8dfcc], hall: [0xa07048, 0xd9cbb4, 0xeadfcc],
      bed: [0xa87a4c, 0xd6bfb2, 0xe9d8cc], kids: [0xb88f5c, 0xd9c698, 0xeadfb8], guest: [0xa87a4c, 0xc3cbb2, 0xdde3cc], bath: [0xa4b6be, 0xc2d0d6, 0xdbe6ea],
      wc: [0xa4b6be, 0xc2d0d6, 0xdbe6ea], office: [0x8c6640, 0xc9c3b6, 0xdcd6ca], garage: [0x9c9b97, 0xbfbcb4, 0xd6d3cb], laundry: [0xa9b8be, 0xc6cfd0, 0xdce3e3],
      storage: [0x9a8668, 0xc9bca6, 0xddd2bf], tech: [0x93918c, 0xc2beb4, 0xd8d4ca], hobby: [0xa4805a, 0xd0bfb8, 0xe6d8d2], other: [0xa87a4c, 0xd9cbb4, 0xeadfcc],
      outdoor: [0xb09a74, 0xd2c6b0, 0xe6dcc8], garden: [0x4f7e3c, 0x6f9356, 0x98b878],
    };
    const TZ = {   /* the cozy look: dark warm parquet, cream, rose and sage walls with dusty mauve wall tops, light tile in kitchen and bath, like a lit dollhouse */
      living: [0x8a5a38, 0xf0e1c8, 0xb5908a], dining: [0x96653f, 0xefdcbf, 0xb5908a], kitchen: [0xcdc5b6, 0xf5eee2, 0xbda39a], hall: [0x7d5032, 0xe9d3c3, 0xb08882],
      bed: [0x946440, 0xe3b9ab, 0xb08882], kids: [0xa87a4c, 0xf1dfbf, 0xbfa07e], guest: [0x946440, 0xe2cdbb, 0xb08882], bath: [0xbfc9cc, 0xd8cdd0, 0xa9949a],
      wc: [0xbfc9cc, 0xd8cdd0, 0xa9949a], office: [0x7b5436, 0xd6d9c6, 0x9d9a8c], garage: [0x8d8a85, 0xc9c0b2, 0xa89c92], laundry: [0xbac5c8, 0xdcd9d2, 0xa9a29a],
      storage: [0x8a6a48, 0xd9c8b0, 0xaa9684], tech: [0x7d7770, 0xcfc6b8, 0xa89c92], hobby: [0x8f6244, 0xe6cfc4, 0xb08882], other: [0x8a5a38, 0xf0e1c8, 0xb5908a],
      outdoor: [0xb59f78, 0xd8c8a8, 0xb5a088], garden: [0x5e8a44, 0x7da25e, 0xa0bd80],
    };
    const T = coz ? TZ : soft ? TS : cin ? TC : {   /* floor, wall, wall top */
      living: [0xc2702e, 0xe8d8b8, 0xfff4dc], dining: [0xe2b878, 0xf2ead8, 0xffffff], kitchen: [0xe2b878, 0x9a5a34, 0xd08a58], hall: [0xb8662c, 0xf0e4cc, 0xffffff],
      bed: [0xc2702e, 0xe5846a, 0xffb09a], kids: [0xd89a50, 0xe0b040, 0xffe08a], guest: [0xb88050, 0x8fb583, 0xc4e3b8], bath: [0x46505e, 0x4fa8a8, 0x9adada],
      wc: [0x46505e, 0x4fa8a8, 0x9adada], office: [0x8a4a2a, 0x6a7aa8, 0xa8b8e8], garage: [0x5a5e66, 0x8a92a0, 0xc0c8d4], laundry: [0x56707a, 0x6a9ae0, 0xa8c8ff],
      storage: [0x70604e, 0xa88ad8, 0xd8c4ff], tech: [0x4a5260, 0x6a7aa8, 0xa8b8e8], hobby: [0x8a4a5a, 0xa88ad8, 0xd8c4ff], other: [0xb8662c, 0xe8d8b8, 0xfff4dc],
      outdoor: [0xc09060, 0xd8b890, 0xf0dcb8], garden: [0x3f8a3a, 0x6aaa58, 0x9ada80],
    };
    const ACC = coz ? [[0xe3b9ab, 0xf4d4c8], [0xd0d8bb, 0xe6ecd3], [0xd2dde0, 0xe8f0f2], [0xf0d7a6, 0xf8e8c4], [0xe6cfc4, 0xf3e3da], [0xd9c2d0, 0xece0e8]] : soft ? [[0xe8d6cc, 0xf7ebe4], [0xdfe3d2, 0xf2f5e8], [0xdde6ea, 0xf0f6f8], [0xeadcb8, 0xf8f0d2], [0xe0dcd2, 0xf4f0e8], [0xe6d9d4, 0xf6eeea]] : cin ? [[0x2f5068, 0x568aa8], [0x2e5a60, 0x4f9096], [0x40385e, 0x6a5e98], [0x34506e, 0x5a84ac], [0x3a5a7c, 0x6a92bc], [0x4a3a58, 0x7a68a0]] : [[0xe5846a, 0xffb09a], [0x8fb583, 0xc4e3b8], [0x4fa8a8, 0x9adada], [0xe0b040, 0xffe08a], [0x6a9ae0, 0xa8c8ff], [0xa88ad8, 0xd8c4ff]];
    const hs = (t) => { let h = 7; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return h; };
    const pick = (r) => {
      const n = String((r && r.name) || ""), id = String((r && r.id) || "");
      if (/garden|lawn|yard|grass/i.test(n + " " + id)) return T.garden;
      let k = "other"; try { if (m) k = m.kindOf(n, id); } catch (e) {}
      const t = T[k] || T.other;
      return k === "other" ? [t[0], ...ACC[hs(id || n) % ACC.length]] : t;   /* rooms we cannot name get a colour of their own */
    };
    globalThis.__qcol = {
      on: true, real: rl, gain: 1, pool, cut, world: { land: wl, garden: wg, ...(o.bg === "studio" && wl ? { studio: true } : {}) }, fx: "off",
      furn: coz ? { body: 0xd8cdbf, bodyTop: 0xefe6da, fabric: 0xcdbba4, fabricTop: 0xe6d8c5, cushion: 0xe07f3c, wood: 0x91582f, woodTop: 0xb27744, white: 0xf7f1e7, whiteTop: 0xffffff, metal: 0xb4b2ac, glass: 0xaccdd6, plant: 0x4e8944, plantTop: 0x76b062, pot: 0xc9805a, accent: 0xe9a54a } : soft ? { body: 0xb4a898, bodyTop: 0xd2c8ba, fabric: 0x9fb8c8, fabricTop: 0xc2d6e2, cushion: 0xe0a050, wood: 0xc08a52, woodTop: 0xdcaa72, white: 0xf4efe6, whiteTop: 0xffffff, metal: 0xb4bcc4, glass: 0x9cc8dc, plant: 0x4f9a50, plantTop: 0x74bf70, pot: 0xc9815a, accent: 0xe3a03c } : cin ? { body: 0x5a6e8a, bodyTop: 0x7c92b2, fabric: 0x24407c, fabricTop: 0x3a66aa, cushion: 0x2fb0a8, wood: 0x6a4126, woodTop: 0x8c5c3a, white: 0xd6dce6, whiteTop: 0xf2f5fa, metal: 0x8a96a8, glass: 0x4a92ba, plant: 0x1f6a34, plantTop: 0x36a04e, pot: 0x2a2e3c, accent: 0x20c8e0 } : { body: 0x2f5fb0, bodyTop: 0x4f82d8, fabric: 0xe0705a, fabricTop: 0xff9a80, cushion: 0xf2b830, wood: 0xb8672a, woodTop: 0xdc8a44, white: 0xf6f0e6, whiteTop: 0xffffff, metal: 0x9aa6b4, glass: 0x58b0d8, plant: 0x2faa4a, plantTop: 0x58d870, pot: 0xc86a34, accent: 0xffc020 },
      floor: (r) => pick(r)[0],
      wall: (r, top) => pick(r)[top ? 2 : 1],
    };
    this._h3dSkyPush();
    return (coz ? "1z" : soft ? "1s" : cin ? "1c" : "1b") + (rl ? "r" : "") + (pool ? "p" : "") + (cut ? "s" : "") + wk;
  }
  /* one 3D card per place (Home, page, phone); it stays alive while its page is away, so coming back is instant */
  async _mountH3(p, ctx) {
    await this._neonLoad();
    if (!p.isConnected) return;
    if (!this._am) { try { await this._autoLoad(); } catch (e) {} if (!p.isConnected) return; }
    if (!this._neonHave()) {
      if (!p.querySelector(".h3n")) p.innerHTML = `<div class="h3n"><b>The 3D house could not be loaded</b><span>${this._esc(this._neonErr || "Restart Home Assistant after installing or updating Intellect, then reload this page.")}</span><button class="sbtn" data-h3d="retry">Try again</button></div>`;
      return;
    }
    this._h3el = this._h3el || {};
    this._h3dPlan();   // the rooms of the plan, so a tapped 3D room finds its Intellect room
    const cfg = this._h3dCfg(ctx, p), key = JSON.stringify(cfg);
    const qc = this._qcolSet();
    let el = this._h3el[ctx];
    if (el && el._qc !== qc) { try { el.remove(); } catch (e) {} delete this._h3el[ctx]; el = null; }   /* the colours are chosen when the house is built, so a change builds it again */
    if (!el) { el = document.createElement("neonplan3d-card"); el._qk = ""; el._qc = qc; this._h3el[ctx] = el; this._h3Wire(el); }
    if (el._qk !== key) { try { el.setConfig(cfg); el._qk = key; } catch (e) { p.innerHTML = `<div class="h3n"><b>3D house</b><span>${this._esc(e.message)}</span></div>`; return; } }
    el.hass = this._h;
    if (el.parentNode !== p) {
      while (p.firstChild) p.removeChild(p.firstChild);
      p.appendChild(el); p._pk = "";
      const chip = document.createElement("button"); chip.className = "h3chip"; chip.hidden = true; chip.setAttribute("data-h3d", "open"); p.appendChild(chip); el._chip = chip;
      el._qreal = ""; setTimeout(() => this._h3dBackAll(true), 400); setTimeout(() => this._h3dBackAll(true), 1800);
    }
    this._h3dBackAll(false);
  }
  _h3Wire(el) {
    el.addEventListener("room-tap", (e) => {
      const id = e.detail && e.detail.roomId;
      Promise.resolve(el.updateComplete).then(() => this._h3Room(el, id));
    });
    ["back", "floor-tap", "close"].forEach((ev) => el.addEventListener(ev, () => Promise.resolve(el.updateComplete).then(() => this._h3Room(el, el._roomId || null))));
  }
  /* a room of the 3D house was opened (or closed): open its Intellect room page, or offer a button for it */
  _h3Room(el, id) {
    const chip = el._chip, open = !!id && el._roomId === id, q = open ? this._h3dQRoom(id) : null, tap = this._h3d().tap;
    if (open && q && tap === "quint") { el._roomId = null; try { el.requestUpdate(); } catch (e) {} if (chip) chip.hidden = true; this._nav("room", { room: q.id }); return; }
    if (!chip) return;
    if (open && q && tap === "both") { chip.hidden = false; chip.dataset.room = q.id; chip.textContent = "Open " + q.name + " ›"; }
    else { chip.hidden = true; delete chip.dataset.room; }
  }
  /* the backdrop behind the house. Auto and Live: a living sky (see quint-sky.js) that follows the real sun; Light, Slate and Dark: a plain soft studio colour */
  _h3dBack(o) {
    if (o.bg === "studio") return { e: 35, c: [66, 96, 114], d: [13, 25, 37], light: false, live: false, dusk: 0 };
    const live = o.bg === "auto";
    let e = this._sunEl();
    if (o.bg === "light") e = 40; else if (o.bg === "slate") e = -30; else if (o.bg === "dark") e = -60;
    const K = [[-60, [38, 34, 33], [18, 16, 16]], [-14, [66, 73, 104], [32, 36, 58]], [-3, [112, 98, 128], [58, 52, 84]], [5, [226, 200, 172], [170, 142, 116]], [18, [219, 211, 198], [168, 158, 142]]];
    let i = 0; while (i < K.length - 2 && e > K[i + 1][0]) i++;
    const a = K[i], b = K[i + 1], t = Math.max(0, Math.min(1, (e - a[0]) / (b[0] - a[0])));
    const mx = (p, q) => p.map((v, j) => Math.round(v + (q[j] - v) * t));
    return { e, c: mx(a[1], b[1]), d: mx(a[2], b[2]), light: live ? e > -4 : o.bg === "dark" ? false : e > 1.5, live, dusk: live ? Math.max(0, Math.min(1, (6 - e) / 26)) : 0 };
  }
  /* put the backdrop (and the soft shadow under the house) around one 3D card; true once the card has built its view */
  _h3dBackFor(el, force) {
    if (!el || !el.shadowRoot) return false;
    const stage = this._h3dDq(el.shadowRoot, ".fp3d-stage");
    if (!stage) return false;
    const root = stage.getRootNode(), o = this._h3d();
    let css = "", key = "";
    const eng = stage.querySelector("canvas.fp3d-canvas");
    let cv = stage.querySelector("canvas[data-quint-sky]");
    if (o.bg !== "native") {
      const k = this._h3dBack(o), q = (c) => `rgb(${c[0]},${c[1]},${c[2]})`;
      if (k.live) {
        if (!eng) return false;   /* the house is not built yet: try again */
        if (!cv) {
          cv = document.createElement("canvas"); cv.setAttribute("data-quint-sky", "1");
          cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none";
          stage.insertBefore(cv, eng);
        } else if (cv.nextElementSibling !== eng && (eng.compareDocumentPosition(cv) & 4)) stage.insertBefore(cv, eng);   /* the engine made a new canvas: the sky goes behind it again */
        if (!cv._qs && !cv._qsLoad) { cv._qsLoad = true; this._skyLoad().then((m) => { if (cv.isConnected) cv._qs = m.mount(cv, () => this._h3dSky()); }).catch(() => { cv._qsLoad = false; }); }
      } else if (cv) { if (cv._qs) cv._qs.stop(); cv.remove(); cv = null; }
      /* a little less light than the engine's own: deeper colours and more contrast, so the house stops looking washed out. At night the glow is kept */
      const X = { dim: [0.74, 1.14, 1.06], soft: [0.87, 1.1, 1.04], normal: [1, 1, 1] }[o.bright] || [0.87, 1.1, 1.04], w = k.light ? 1 : 0.35;
      const dm = k.live ? 1 - 0.34 * k.dusk : 1;   /* evening: the house is dimmed so its lamps stand out */
      const ex = o.bright === "normal" && !k.live ? "" : `brightness(${((1 - (1 - X[0]) * w) * dm).toFixed(3)}) contrast(${(1 + (X[1] - 1) * w).toFixed(3)}) saturate(${(X[2] * (k.live ? 1.08 : 1)).toFixed(2)}) `;
      key = `${k.c}|${k.d}|${k.light}|${o.bright}|${k.live ? "L" + k.dusk.toFixed(2) : ""}`;
      css = `.fp3d-stage{background:radial-gradient(ellipse 80% 72% at 50% 46%,${q(k.c)} 0%,${q(k.c.map((v, j) => Math.round((v + k.d[j]) / 2)))} 58%,${q(k.d)} 100%)!important;transition:background 2.5s}`
        + `.fp3d-stage::before,.fp3d-stage::after{background:none!important;background-image:none!important;box-shadow:none!important}`
        + `.fp3d-stage:not(.fp3d-low) canvas.fp3d-canvas{filter:${ex}drop-shadow(0 4px 5px rgba(${k.light ? "50,34,20,.30" : "0,0,0,.40"})) drop-shadow(0 22px 26px rgba(${k.light ? "50,34,20,.38" : "0,0,0,.45"}))}`
        + (k.live ? "" : `.fp3d-stage::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:1;background:radial-gradient(ellipse at 50% 48%,transparent 55%,rgba(${k.light ? "40,28,18,.30" : "0,0,0,.38"}) 100%)}`);
    } else if (cv) { if (cv._qs) cv._qs.stop(); cv.remove(); }
    let pm = false; for (let n = el; n && !pm; n = n.parentNode) if (n.classList && n.classList.contains("pimm")) pm = true;
    if (pm) {   /* the phone: the card's own buttons stand in a clean column on the right and its view bars sit above the bottom bar, nothing under it */
      const sb = "env(safe-area-inset-bottom)", col = (cls, n) => `.${cls}{top:auto!important;left:auto!important;right:12px!important;bottom:calc(${n}px + ${sb})!important}`;
      css += col("fp3d-find-btn", 196) + col("fp3d-central-btn", 244) + col("fp3d-eye", 292) + col("fp3d-mic", 336);
      key += "|pm2";
    }
    try {   /* the view bars live in the card's own root, one level above the stage */
      const sr = el.shadowRoot; let s2 = sr.querySelector("style[data-quint-ctl]");
      if (pm) {
        if (!s2) { s2 = document.createElement("style"); s2.setAttribute("data-quint-ctl", "1"); sr.appendChild(s2); }
        s2.textContent = `.fp3d-card-controls{top:auto!important;left:12px!important;right:12px!important;width:auto!important;bottom:calc(86px + env(safe-area-inset-bottom))!important;display:flex!important;flex-wrap:wrap;justify-content:center;gap:8px}`;
      } else if (s2) s2.remove();
    } catch (e) {}
    if (!force && el._qreal === key && el._qrealRoot === root) return true;
    let st = root.querySelector("style[data-quint-back]");
    if (!st) { st = document.createElement("style"); st.setAttribute("data-quint-back", "1"); root.appendChild(st); }
    st.textContent = css; el._qreal = key; el._qrealRoot = root;
    return true;
  }
  _h3dBackAll(force) {
    Object.values(this._h3el || {}).forEach((el) => { if (el && el.isConnected && !this._h3dBackFor(el, force)) { clearTimeout(el._qrt); el._qrt = setTimeout(() => this._h3dBackFor(el, force), 700); } });
  }
  _h3dBackTick() { const t = Date.now(); if (t - (this._h3bt || 0) > 30000) { this._h3bt = t; this._h3dSkyPush(); this._h3dBackAll(false); } }
  _h3dDq(root, sel) { const f = root.querySelector(sel); if (f) return f; for (const e of root.querySelectorAll("*")) { if (e.shadowRoot) { const r = this._h3dDq(e.shadowRoot, sel); if (r) return r; } } return null; }
  /* ---------- auto house: the floors and rooms of the dashboard become a plan with walls, doors, windows and furniture ---------- */
  _autoLoad() {
    if (this._amP) return this._amP;
    let u = "./quint-auto.js";
    try { const b = new URL(import.meta.url), n = new URL("quint-auto.js", b); n.search = b.search; u = n.href; } catch (e) {}
    this._amP = import(/* @vite-ignore */ u).then((m) => { this._am = m; this._apk = ""; this._last = null; this._draw(true); return m; }).catch((e) => { this._amErr = (e && e.message) || String(e); this._am = null; return null; });
    return this._amP;
  }
  _au() { const a = (this._c && this._c.auto3d) || {}; return { marks: a.marks || {}, fmarks: a.fmarks || {}, size: a.size || {}, furn: a.furn !== false, win: a.win !== false }; }
  _autoFloors() {
    const hf = this._h.floors || {}, fl = (this._c.floors || []).map((f) => ({ id: f.id, name: f.name, level: hf[f.id] && hf[f.id].level != null ? hf[f.id].level : null }));
    return fl;
  }
  _autoRoomList() { return (this._c.rooms || []).filter((r) => r.on !== false); }
  _autoMark(r) {
    const a = this._au(), kind = this._am ? this._am.kindOf(r.name, r.id) : "other";
    if (r.floor && a.fmarks[r.floor] === 0) return false;
    const m = a.marks[r.id];
    return m === undefined ? kind !== "outdoor" : m === 1;
  }
  _autoInput() {
    const a = this._au();
    return {
      floors: this._autoFloors(),
      rooms: this._autoRoomList().map((r) => ({ id: r.id, name: r.name, floor: r.floor, size: a.size[r.id] || "m", mark: r.floor && a.fmarks[r.floor] === 0 ? false : a.marks[r.id] === 1 ? true : a.marks[r.id] === 0 ? false : undefined })),
      opts: { windows: a.win, furniture: a.furn },
    };
  }
  _autoEnts() {
    const out = {};
    this._autoRoomList().forEach((r) => {
      const tv = this._ents("media", r.id).filter((i) => i.startsWith("media_player.") && /tv|fernseh|television|bravia|roku|shield|cast|vizio|samsung|lg\b/i.test(i + " " + this._nm(i)));
      out[r.id] = { lights: this._ents("lights", r.id).map((i) => ({ id: i, name: this._nm(i) })), cams: this._ents("cameras", r.id), covers: this._ents("shades", r.id), tv, clim: this._ents("climate", r.id) };
    });
    return out;
  }
  /* the generated plan, kept for 3 s unless the settings changed */
  _autoPlan() {
    const m = this._am; if (!m) { this._autoLoad(); return null; }
    const sig = JSON.stringify([this._c.auto3d, this._c.floors, (this._c.rooms || []).map((r) => [r.id, r.name, r.floor, r.on])]), now = Date.now();
    if (this._aps === sig && now - (this._apt || 0) < 3000) return this._ap;
    const inp = this._autoInput(), ents = this._autoEnts(), key = JSON.stringify([inp, ents]);
    this._aps = sig; this._apt = now;
    if (key !== this._apk) {
      this._apk = key; this._asv = {};
      try { this._ap = m.addDevices(m.planHouse(inp), ents); this._ape = ""; } catch (e) { this._ap = null; this._ape = (e && e.message) || String(e); }
    }
    return this._ap;
  }
  /* the house is drawn once in Quinteca 3D: rooms, walls, doors, windows, furniture and lamps; a restore point is kept first */
  async _autoBuild() {
    if (!this._admin() || this._autoBusy) return;
    const m = this._am || (await this._autoLoad()); if (!m) return this._toast("The auto house could not be loaded");
    const plan = this._autoPlan();
    if (!plan || !plan.floors.length) return this._toast("Nothing is ticked: tick at least one floor and one room");
    if (!this._h.callWS || !this._h3dInst()) return this._toast("Quinteca 3D is not available");
    this._autoBusy = true; this._toast("Building the house…");
    try {
      const cur = await this._h.callWS({ type: "neonplan3d/building/get" }), old = (cur && cur.building) || {};
      if ((old.floors || []).some((f) => (f.rooms || []).length) && !confirm("This replaces the plan of the 3D house: floors, rooms, doors, windows and furniture. A restore point is kept, so you can go back in the 3D editor under History. Continue?")) { this._autoBusy = false; return; }
      try { await this._h.callWS({ type: "neonplan3d/history/snapshot" }); } catch (e) {}
      const o = this._h3d(), b = { version: 1, floors: m.toBuilding(plan, { furniture: this._au().furn }), settings: { wall_exterior: 0.24, wall_interior: 0.12, grid: 0.05, ...(old.settings || {}) }, presence: old.presence || [] };
      if (old.energy) b.energy = old.energy;
      const sv = m.cameraView(plan, o.cam); if (sv) b.settings.start_view = sv;
      await this._h.callWS({ type: "neonplan3d/building/save", building: b });
      this._bdim = null; this._bdimP = null; this._h3pl = 0; this._h3dPlan(true);
      (this._c.h3d = this._c.h3d || {}).show = true; this._save(true);
      this._toast("3D house built: " + plan.floors.length + (plan.floors.length > 1 ? " floors, " : " floor, ") + plan.floors.reduce((s, f) => s + f.rooms.length, 0) + " rooms");
    } catch (e) { this._toast("Could not build the house: " + this._err(e, "error")); }
    this._autoBusy = false; this._last = null; this._draw(true);
  }
  /* the camera of the 3D house for the chosen angle (from the size of the drawn house) */
  _h3Cam() {
    const o = this._h3d(); if (!o.cam || o.cam === "default") return null;
    if (!this._am) { this._autoLoad(); return null; }
    if (!this._bdim) { this._bdimLoad(); return null; }
    return this._am.cameraView({ dims: this._bdim }, o.cam);
  }
  _bdimLoad() {
    if (this._bdimP || !this._h || !this._h.callWS || !this._h3dInst()) return;
    this._bdimP = Promise.resolve(this._h.callWS({ type: "neonplan3d/building/get" })).then((r) => {
      let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
      ((r && r.building && r.building.floors) || []).forEach((f) => (f.rooms || []).forEach((q) => (q.points || []).forEach((p) => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); })));
      if (x1 > x0 && z1 > z0) this._bdim = { cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, w: x1 - x0, d: z1 - z0 };
    }).catch(() => {}).finally(() => { if (this._bdim) { this._last = null; this._draw(true); } });
  }
  /* settings: what to use, the angle of the camera, the weather */
  _autoSec(o, sec, row, sg) {
    const E = (t) => this._esc(t), a = this._au(), m = this._am, plan = this._autoPlan(), fl = this._autoFloors(), rooms = this._autoRoomList();
    if (!m) this._autoLoad();
    const tg = (on, a) => `<button class="sw ${on ? "on" : ""}" ${a}></button>`;
    const tgl = (on, act) => `<button class="hab ${on ? "on" : ""}" data-s="${act}">${on ? "✓" : ""}</button>`;
    const groups = (fl.length ? fl : [{ id: "", name: "House" }]).map((f) => ({ f, rs: rooms.filter((r) => (r.floor || (fl[0] ? fl[0].id : "")) === f.id || (!f.id && !r.floor)) })).filter((g) => g.rs.length);
    const list = groups.map((g) => {
      const fon = !g.f.id || a.fmarks[g.f.id] !== 0;
      return `<div class="haf">${g.f.id ? `<div class="har hah">${tgl(fon, "ah|f|" + E(g.f.id))}<b>${E(g.f.name)}</b><small>${g.rs.length} room${g.rs.length > 1 ? "s" : ""}</small></div>` : ""}${g.rs.map((r) => {
        const kind = m ? m.kindOf(r.name, r.id) : "other", on = fon && this._autoMark(r), z = a.size[r.id] || "m";
        return `<div class="har ${on ? "" : "off"}">${tgl(on, "ah|r|" + E(r.id))}<span class="han">${E(r.name)}</span><small>${E(m ? m.KIND_LABEL[kind] || "" : "")}</small><div class="seg sm has">${["s", "m", "l"].map((k) => `<button class="${z === k ? "on" : ""}" data-s="ah|z|${E(r.id)}|${k}">${k.toUpperCase()}</button>`).join("")}</div></div>`;
      }).join("")}</div>`;
    }).join("");
    const st = this._autoSt || "";
    const cams = ["default", "top", "corner", "dollhouse", "front", "side"], cl = ["Standard", "From above", "Corner", "Dollhouse", "Front", "Side"];
    const fxs = [["live", "Follow the weather"], ["off", "Off"]];
    const prev = [["", "Live"], ["rainy", "Rain"], ["lightning-rainy", "Storm"], ["snowy", "Snow"], ["fog", "Fog"], ["clear", "Clear"]];
    return sec("Auto house", "Intellect draws the house in Quinteca 3D for you from your floors and rooms: walls, doors, windows, furniture and your lamps",
      row("Floors and rooms to use", "tick what belongs to the house. S, M and L change how big a room is drawn. Garden, terrace and balcony stay out unless you tick them", `<span></span>`) + `<div class="hal">${list || '<div class="lbl">No rooms yet. Add floors and rooms in Intellect first.</div>'}</div>` +
      row("Furniture", "beds, sofas, kitchens, bathrooms and more, chosen by the kind of room", tg(a.furn, 'data-s="ah|o|furn"')) +
      row("Windows", "in the outer walls, sized by the room", tg(a.win, 'data-s="ah|o|win"')) +
      row("Build the 3D house", "writes this plan into Quinteca 3D so you can turn, zoom and edit it. A restore point of your old plan is kept", `<button class="sbtn pri2" data-s="ah|build" ${this._h3dInst() ? "" : "disabled"}>${this._autoBusy ? "Building…" : "Build the 3D house"}</button>`) + (st ? `<div class="lbl" style="padding:6px 4px">${E(st)}</div>` : "") +
      row("Camera of the 3D house", "the angle the 3D house opens with. “Standard” keeps Quinteca's own view", `<div class="seg sm" style="flex-wrap:wrap">${cams.map((k, i) => `<button class="${o.cam === k ? "on" : ""}" data-s="h3d|cam|${k}">${cl[i]}</button>`).join("")}</div>`)) +
      sec("Weather effects", "rain, snow, storms, fog and drifting clouds over the house, from your weather entity",
        row("Weather over the house", "shown on the 3D house", `<div class="seg sm">${fxs.map(([k, n]) => `<button class="${o.fx === k ? "on" : ""}" data-s="h3d|fx|${k}">${n}</button>`).join("")}</div>`) +
        row("Try it", "looks only on this screen, until you leave", `<div class="seg sm" style="flex-wrap:wrap">${prev.map(([k, n]) => `<button class="${(this._fxForce || "") === k ? "on" : ""}" data-s="ah|fx|${k}">${n}</button>`).join("")}</div>`));
  }
  _autoAct(v) {
    const c = this._c, A = (c.auto3d = c.auto3d || {}), i = v.indexOf("|"), k = i < 0 ? v : v.slice(0, i), rest = i < 0 ? "" : v.slice(i + 1);
    A.marks = A.marks || {}; A.fmarks = A.fmarks || {}; A.size = A.size || {};
    if (k === "build") { this._autoBuild(); return false; }
    if (k === "fx") { this._fxForce = rest || ""; this._fxSync(); this._last = null; this._draw(true); return false; }
    else if (k === "f") A.fmarks[rest] = A.fmarks[rest] === 0 ? 1 : 0;
    else if (k === "r") { const r = this._autoRoomList().find((x) => x.id === rest); if (r) { const cur = this._autoMark(r); if (r.floor && A.fmarks[r.floor] === 0) { A.fmarks[r.floor] = 1; A.marks[rest] = 1; } else A.marks[rest] = cur ? 0 : 1; } }
    else if (k === "z") { const j = rest.lastIndexOf("|"), id = rest.slice(0, j), z = rest.slice(j + 1); if (["s", "m", "l"].includes(z)) { if (z === "m") delete A.size[id]; else A.size[id] = z; } }
    else if (k === "o") { if (rest === "furn" || rest === "win") A[rest] = A[rest] === false; }
    this._aps = ""; this._last = null;
  }
  /* ---------- weather over the house: rain, snow, storm, fog and drifting clouds on a canvas above the 3D house or the picture ---------- */
  _fxCond() {
    if (this._fxForce) return this._fxForce;
    if (this._h3d().fx === "off") return "";
    const S = this._h.states, id = Object.keys(S).find((i) => i.startsWith("weather."));
    return id ? S[id].state : "";
  }
  _fxParams(c) {
    const P = { rain: 0, snow: 0, storm: 0, fog: 0, cloud: 0, wind: 0 };
    ({ rainy: () => { P.rain = 0.6; P.cloud = 0.7; }, pouring: () => { P.rain = 1; P.cloud = 0.9; }, "lightning-rainy": () => { P.rain = 0.9; P.storm = 1; P.cloud = 1; }, lightning: () => { P.storm = 1; P.rain = 0.25; P.cloud = 1; },
      snowy: () => { P.snow = 0.7; P.cloud = 0.6; }, "snowy-rainy": () => { P.snow = 0.5; P.rain = 0.3; P.cloud = 0.7; }, hail: () => { P.rain = 0.8; P.cloud = 0.9; }, fog: () => { P.fog = 1; },
      cloudy: () => { P.cloud = 0.6; }, partlycloudy: () => { P.cloud = 0.3; }, windy: () => { P.wind = 1; P.cloud = 0.3; }, "windy-variant": () => { P.wind = 1; P.cloud = 0.4; } }[c] || (() => {}))();
    return P;
  }
  _fxSync() {
    const R = this.shadowRoot; if (!R || !this._h) return;
    const P = this._fxParams(this._fxCond()), on = P.rain + P.snow + P.storm + P.fog + P.cloud > 0;
    R.querySelectorAll('[data-lv^="house:"]').forEach((h) => {
      if (h.dataset.lv === "house:edit") return;
      const cv = h.querySelector("canvas.fx");
      if (on && !cv) { const n = document.createElement("canvas"); n.className = "fx"; h.appendChild(n); }
      else if (!on && cv) cv.remove();
    });
    this._fxP = P; this._fxOn = on && !!R.querySelector("canvas.fx");
    if (this._fxOn && !this._fxRaf) this._fxRaf = requestAnimationFrame((t) => this._fxFrame(t));
  }
  _fxFrame(t) {
    this._fxRaf = 0;
    if (!this._fxOn || !this.isConnected) return;
    const cvs = [...this.shadowRoot.querySelectorAll("canvas.fx")]; if (!cvs.length) { this._fxOn = false; return; }
    if (!document.hidden && t - (this._fxL || 0) > 30) { const dt = Math.min(0.05, (t - (this._fxL || t)) / 1000); this._fxL = t; cvs.forEach((cv) => { try { this._fxDraw(cv, this._fxP, dt, t); } catch (e) {} }); }
    let still = false; try { still = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) {}
    if (!still) this._fxRaf = requestAnimationFrame((n) => this._fxFrame(n));
  }
  _fxDraw(cv, P, dt, t) {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1), W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const g = cv.getContext("2d"), F = (cv._fx = cv._fx || { d: [], s: [], r: [], flash: 0, next: 2.5, bolt: null }), area = Math.min(3, (w * h) / 1e5), sec = t / 1000;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    const dark = Math.max(P.rain * 0.16, P.storm * 0.1, P.snow * 0.06, P.cloud * 0.05);
    if (dark) { g.fillStyle = `rgba(12,20,38,${dark.toFixed(3)})`; g.fillRect(0, 0, w, h); }
    if (P.cloud) for (let i = 0; i < 4; i++) {
      const x = (((sec * (6 + i * 3) + i * w * 0.37) % (w * 1.6)) + w * 1.6) % (w * 1.6) - w * 0.3, y = h * (0.18 + i * 0.22), r = Math.max(w, h) * (0.3 + 0.05 * i), gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(8,14,28,${(0.16 * P.cloud).toFixed(3)})`); gr.addColorStop(1, "rgba(8,14,28,0)"); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    if (P.fog) {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(220,228,238,.30)"); gr.addColorStop(0.5, "rgba(220,228,238,.12)"); gr.addColorStop(1, "rgba(220,228,238,.28)"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 3; i++) { const x = (((sec * (8 + i * 5)) % (w * 1.4)) - w * 0.2) * (i % 2 ? -1 : 1) + (i % 2 ? w : 0), y = h * (0.25 + i * 0.25), r = w * 0.45, gr2 = g.createRadialGradient(x, y, 0, x, y, r); gr2.addColorStop(0, "rgba(235,240,248,.16)"); gr2.addColorStop(1, "rgba(235,240,248,0)"); g.fillStyle = gr2; g.fillRect(x - r, y - r, r * 2, r * 2); }
    }
    if (P.rain) {
      const n = Math.round((30 + P.rain * 170) * area), len = 14 + P.rain * 14;
      while (F.d.length < n) F.d.push({ x: Math.random() * (w + 80), y: -Math.random() * h, v: 700 + Math.random() * 500, l: len * (0.6 + Math.random() * 0.8) });
      if (F.d.length > n) F.d.length = n;
      g.strokeStyle = `rgba(205,220,240,${(0.28 + P.rain * 0.22).toFixed(2)})`; g.lineWidth = 1.1; g.beginPath();
      F.d.forEach((q) => {
        q.y += q.v * dt; q.x -= q.v * dt * 0.18;
        if (q.y > h) { if (Math.random() < 0.3 && F.r.length < 60) F.r.push({ x: q.x, y: Math.random() * h, a: 1, s: 1 }); q.y = -q.l; q.x = Math.random() * (w + 80); }
        g.moveTo(q.x, q.y); g.lineTo(q.x + q.l * 0.18, q.y - q.l);
      });
      g.stroke();
      F.r = F.r.filter((p) => { p.a -= dt * 1.4; p.s += dt * 26; if (p.a <= 0) return false; g.strokeStyle = `rgba(220,232,250,${(p.a * 0.45).toFixed(2)})`; g.lineWidth = 1; g.beginPath(); g.ellipse(p.x, p.y, p.s, p.s * 0.45, 0, 0, 6.283); g.stroke(); return true; });
    } else F.d.length = 0;
    if (P.snow) {
      const n = Math.round((30 + P.snow * 120) * area);
      while (F.s.length < n) F.s.push({ x: Math.random() * w, y: -Math.random() * h, r: 1 + Math.random() * 1.8, v: 40 + Math.random() * 50, ph: Math.random() * 6 });
      if (F.s.length > n) F.s.length = n;
      g.fillStyle = "rgba(255,255,255,.85)";
      F.s.forEach((q) => { q.y += q.v * dt; q.x += Math.sin(sec * 1.2 + q.ph) * 14 * dt; if (q.y > h) { q.y = -4; q.x = Math.random() * w; } g.beginPath(); g.arc(q.x, q.y, q.r, 0, 6.283); g.fill(); });
    } else F.s.length = 0;
    if (P.storm) {
      F.next -= dt;
      if (F.next <= 0) { F.flash = 1; F.next = 4 + Math.random() * 9; if (Math.random() < 0.6) { let x = w * (0.15 + Math.random() * 0.7), y = 0; F.bolt = [[x, y]]; while (y < h * 0.55) { y += 18 + Math.random() * 22; x += (Math.random() - 0.5) * 36; F.bolt.push([x, y]); } } else F.bolt = null; }
      if (F.flash > 0) {
        g.fillStyle = `rgba(215,228,255,${(F.flash * 0.5).toFixed(2)})`; g.fillRect(0, 0, w, h);
        if (F.bolt && F.flash > 0.35) { g.strokeStyle = `rgba(240,245,255,${F.flash.toFixed(2)})`; g.lineWidth = 2.2; g.shadowColor = "#bcd2ff"; g.shadowBlur = 14; g.beginPath(); F.bolt.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); g.shadowBlur = 0; }
        F.flash = Math.max(0, F.flash - dt * 2.8);
      }
    }
  }
  _h3dOpenEditor() { this._nav("h3edit"); }
  /* the plan editor and all Quinteca settings: the Quinteca 3D panel inside Intellect (admins) */
  _h3editPage() {
    return `<div class="h3e"><div class="h3eb"><button class="back" data-go='{"p":"settings","tab":"h3d"}'>‹ 3D house settings</button><span>Draw the house, place devices, packs, voice and everything else of Quinteca 3D</span></div><div class="h3ep" data-lv="house:edit"><div class="h3ld">Loading the 3D editor…</div></div></div>`;
  }
  async _mountH3Edit(p) {
    await this._neonLoad();
    if (!p.isConnected) return;
    if (!this._neonHave() || !customElements.get("neonplan3d-panel")) { p.innerHTML = `<div class="h3n"><b>The 3D editor could not be loaded</b><span>${this._esc(this._neonErr || "Restart Home Assistant after installing or updating Intellect, then reload this page.")}</span><button class="sbtn" data-h3d="retry">Try again</button></div>`; return; }
    try { localStorage.setItem("neonplan3d.diagInvite", "0"); localStorage.setItem("neonplan3d.ext.newsletter", "hidden"); } catch (e) {}   // no invitations to usage reports or a newsletter inside Intellect
    let el = this._h3panel;
    if (!el) { el = document.createElement("neonplan3d-panel"); this._h3panel = el; el.style.height = "100%"; el.narrow = this._narrow || false; el.panel = { config: {} }; }
    el.hass = this._h;
    if (el.parentNode !== p) { while (p.firstChild) p.removeChild(p.firstChild); p.appendChild(el); }
  }
  _healthSub() { const h = this._health(); return h.off.length || h.bat.length ? [h.off.length ? h.off.length + " offline" : "", h.bat.length ? h.bat.length + " low battery" : ""].filter(Boolean).join(" · ") : "everything is fine"; }
  _health() {
    const S = this._h.states, c = this._c, off = [], bat = [], now = Date.now();
    const ago = (iso) => { const t = Date.parse(iso); if (!isFinite(t)) return ""; const m = Math.max(0, Math.round((now - t) / 60000)); return m < 60 ? m + " min" : m < 2880 ? Math.round(m / 60) + " h" : Math.round(m / 1440) + " days"; };
    const rm = (id) => { const r = this._rooms().find((x) => x.id === this._roomOf(id)); return r ? r.name : ""; };
    Object.keys(S).forEach((id) => {
      if (c.hide.includes(id)) return;
      const st = S[id], a = st.attributes, dc = a.device_class, d = id.split(".")[0];
      if (st.state === "unavailable" && this._svcOf(id)) off.push({ id, name: this._nm(id), room: rm(id), since: ago(st.last_changed) });
      if (d === "sensor" && dc === "battery") { const v = parseFloat(st.state); if (isFinite(v) && v >= 0 && v < 20) bat.push({ id, name: this._nm(id), room: rm(id), v: Math.round(v) + "%" }); }
      else if (d === "binary_sensor" && dc === "battery" && st.state === "on") bat.push({ id, name: this._nm(id), room: rm(id), v: "low" });
    });
    bat.sort((p, q) => parseFloat(p.v) - parseFloat(q.v));
    return { off, bat };
  }
  _settings() {
    const E = (t) => this._esc(t), c = this._c; let tab = this._v.tab || "general";
    const row = (l, sub, ctl) => `<div class="srow"><div class="sl"><div class="sn">${l}</div>${sub ? `<div class="ss">${sub}</div>` : ""}</div><div class="sc">${ctl}</div></div>`;
    const sec = (t, note, rows) => `<div class="ssec"><div class="shd"><span>${t}</span>${note ? `<small>${note}</small>` : ""}</div>${rows}</div>`;
    const tg = (on, a) => `<button class="sw ${on ? "on" : ""}" ${a}></button>`;
    const up = (a, v, off) => `<button class="ib2" data-s="${a}|${v}" ${off ? "disabled" : ""}>${a.endsWith("up") ? "▲" : "▼"}</button>`;
    const tabs = !this._admin() ? [...(this._mgr() ? [["users", "Users", "add users, limit services and rooms"], ["updates", "Updates", "automatic updates and restart"]] : []), ["scenes", "Scenes", "add your own scenes"], ...(this._schedOk() ? [["sched", "Schedules", "run devices at set times"]] : []), ["ntf", "Notifications", "choose which alerts you see"], ...(this._look() ? [["rphoto", "Room photos", "pick a photo per room"], ["bg", "Background", "change it on this device"]] : [])] : [["general", "General", "title, background, layout"], ["ntf", "Notifications", "alerts for everyone"], ["pages", "Pages", "services, order, titles"], ["rooms", "Rooms", "floors, order and names"], ["rphoto", "Room photos", "background of each room"], ["devices", "Devices", "a card for every device, where it shows"], ["thermo", "Thermostat", "modes, presets, fan, KNX"], ["knxt", "KNX thermostat", "own thermostat from group addresses"], ["knxd", "KNX devices", "lights, shutters, sensors and more"], ["security", "Security", "alarm, locks, sensors, the security card"], ["rdev", "Room devices", "hide or show devices room by room"], ["srooms", "Service rooms", "hide unused rooms in each service"], ["home", "Home page", "clock, weather, services"], ["tiles", "Home tiles", "choose devices per tile"], ["grp", "Group control", "all lights, shades and more at once"], ["wall", "Camera wall", "many cameras on one screen"], ["intercom", "Intercoms", "cameras, door, calls"], ["autos", "Automations", "choose what users can run"], ["sched", "Schedules", "run devices at set times"], ["panels", "Wall panels", "wall screens: status, wake, alerts"], ["users", "Users", "add users, limit services and rooms"], ["access", "Access", "default page and lock users"], ["h3d", "3D house", this._h3d().show ? "shown on Home" : "hidden"], ["ai", "AI assistant", "voice commands, wake word, AI agent"], ["adv", "Advanced", "auto-return, quiet hours, user limits"], ["health", "Health", this._healthSub()], ["updates", "Updates", "automatic updates and restart"], ["scenes", "Scenes", "add and edit scenes"], ["bg", "Background", "your own on this device"], ["cards", "Cards", "custom cards you added"]];
    const adm = this._admin();
    const tsSeg = (cur, attr, none) => `<div class="seg sm tsz">${Object.entries(TSIZES).map(([k, t]) => `<button class="${cur === k ? "on" : ""}" ${attr}="${attr === "data-s" ? "tsz|" : "tsd|"}${k}">${t.n}</button>`).join("")}${none ? `<button ${attr}="tsd|">Same as shared</button>` : ""}</div>`;
    const SCI = [["aurora", "Aurora", "Soft moving colours with a big clock. Shows home status and notifications"], ["night", "Starry night", "Dark sky with a moon and a dim clock. Easy on the eyes at night"], ["analog", "Classic analog", "A large analog clock with the date, home status and notifications"], ["frame", "Photo frame", "Your own saver photo slowly moving, with the time on top"], ["home", "Home overview", "The essentials at a glance: time, security, lights, temperature, music and notifications"]];
    const scrRows = (cur, att) => {
      const A = (k, v) => `${att}="${att === "data-s" ? "scr|" : "scrd|"}${k}|${v}"`, seg = (k, list, on) => `<div class="seg sm" style="flex-wrap:wrap">${list.map(([v, n]) => `<button class="${String(on) === String(v) ? "on" : ""}" ${A(k, v)}>${n}</button>`).join("")}</div>`;
      return row("Keep the screen on", "the screen never goes off while this page is open", tg(cur.awake, A("awake", cur.awake ? "0" : "1"))) +
        `<div class="ssub"><div class="sn">Screen saver</div><div class="ss">after a while with no touch, show one of these. Tap one to choose it, or see it full screen first. Tap anywhere to wake the screen</div></div><div class="svgrid"><div class="svc ${cur.idle === "off" ? "on" : ""}"><div class="svp off" ${A("idle", "off")}>Off</div><div class="svf"><b>Off</b><small>No screen saver</small></div></div>${SCI.map(([k, n, d]) => `<div class="svc ${cur.idle === k ? "on" : ""}"><div class="svp" ${A("idle", k)}>${this._ambPrev(k)}</div><div class="svf"><b>${n}${cur.idle === k ? " ✓" : ""}</b><small>${d}</small><button class="sbtn" data-sc="ambprev|${k}">See full screen</button></div></div>`).join("")}</div>` +
        row("Saver photo", this._svOwn() ? (this._rimgs().__saver ? "your own photo on this device" : "the shared photo") + ", used by Photo frame and Home overview" : "a picture behind Photo frame and Home overview. Without one they show the drawn picture of a house", `<input type="file" accept="image/*" data-svfile="1" style="max-width:200px;color:var(--mu);font-size:12px">${this._svOwn() ? '<img class="rpv" src="' + this._svOwn() + '"><button class="sbtn" data-rimgb="__saver">Remove</button>' : '<img class="rpv" src="' + this._svImg() + '">'}`) +
        (cur.idle === "off" ? "" : row("Start after", "minutes without a touch", seg("mins", [1, 2, 5, 10, 30].map((m) => [m, m + " min"]), cur.mins)) +
          (cur.idle === "night" ? "" : row("Starry night at night", "switch to the dark Starry night screen between these hours", tg(cur.night, A("night", cur.night ? "0" : "1")))) +
          (cur.idle === "night" || !cur.night ? "" : row("Night starts", "", seg("n1", [20, 21, 22, 23].map((h) => [h, h + ":00"]), cur.n1)) + row("Night ends", "", seg("n2", [5, 6, 7, 8].map((h) => [h, "0" + h + ":00"]), cur.n2))));
    };
    const ntfRows = (cur, att, pers) => {
      const A = (k, v) => `${att}="${att === "data-s" ? "ntf|" : "ntfd|"}${k}|${v}"`;
      return row("Notifications", "switch all alerts on or off", tg(cur.on, A("on", cur.on ? "0" : "1"))) +
        Object.keys(NT).map((k) => row(NT[k].n, NT[k].d, tg(cur.types[k], A("t:" + k, cur.types[k] ? "0" : "1")))).join("") +
        row("Left open after", "how long before an open door or gate sends an alert", `<div class="seg sm">${[3, 5, 10, 30].map((m) => `<button class="${cur.mins === m ? "on" : ""}" ${A("mins", m)}>${m} min</button>`).join("")}</div>`) +
        (!pers ? row("Alert sound for everyone", "how alerts sound on every screen and phone, unless a person chooses their own. In the Home Assistant app Intellect plays its own chime while the dashboard is open", `<div class="seg sm">${[["phone", "Follow the phone"], ["beep", "Chime in the app"], ["off", "Silent"]].map(([v, n]) => `<button class="${cur.sound === v ? "on" : ""}" ${A("sound", v)}>${n}</button>`).join("")}</div>`) : "") +
        (pers ? row("Sound", "how alerts sound on this device", `<div class="seg sm">${[["phone", "Follow my phone"], ["beep", "Beep in the app"], ["off", "Silent"]].map(([v, n]) => `<button class="${cur.sound === v ? "on" : ""}" ${A("sound", v)}>${n}</button>`).join("")}</div>`) +
          (cur.sound === "phone" ? row("Phone sound", (() => { const st = this._sysState(); return st === "granted" ? "On. A silent phone, Do Not Disturb or low volume makes the alert silent too" : st === "default" ? "Allow system notifications so your phone can play the alert sound" : st === "denied" ? "Blocked. Allow notifications for this site in the browser settings, then come back" : st === "insecure" ? "System notifications need a secure (https) address for Home Assistant, so Intellect plays its own alert sound while the dashboard is open" : "This browser or app cannot show system notifications, so Intellect plays its own alert sound while the dashboard is open. Tap the screen once after opening the app so the phone allows sound"; })(), (["none", "insecure"].includes(this._sysState()) ? '<button class="sbtn" data-sc="ntftest|">Send a test alert</button>' : "") + (this._sysState() === "default" ? '<button class="sbtn pri2" data-sc="ntfperm|">Allow</button>' : "") + (this._sysState() === "granted" ? '<button class="sbtn" data-sc="ntftest|">Send a test alert</button>' : "")) : cur.sound === "beep" ? row("Test", "the beep plays even when the phone is on silent", '<button class="sbtn" data-sc="ntftest|">Send a test alert</button>') : "") : "");
    };
    let tab2 = tab;
    if (!adm) tab2 = ((tab === "bg" || tab === "rphoto") && this._look()) || tab === "ntf" || (tab === "sched" && this._schedOk()) || ((tab === "users" || tab === "updates") && this._mgr()) ? tab : "scenes";
    tab = tab2;
    let body = "";
    if (tab === "bg") {
      const u = this._bgu(), b = { preset: "midnight", mode: "preset", dim: 0, blur: 0, ...(u || c.bg || {}) };
      let mine = ""; try { mine = localStorage.getItem("quint_ts") || ""; } catch (e) {}
      let mk = ""; try { mk = localStorage.getItem("quint_ck") || ""; localStorage.removeItem("quint_ct"); } catch (e) {}
      const ckSeg = `<div class="seg sm" style="flex-wrap:wrap">${[["digital", "Digital"], ["analog", "Analog"]].map(([k, n]) => `<button class="${this._clockStyle() === k ? "on" : ""}" data-sc="ckd|${k}">${n}</button>`).join("")}${mk ? '<button data-sc="ckd|">Same as shared</button>' : ""}</div>`;
      const pers = this._scrPers();
      body = sec("Screen", pers ? "this device only" : "using the shared setting", scrRows(this._scr(), "data-sc") + (pers ? row("Shared setting", "forget the choices on this device", '<button class="sbtn" data-sc="scrd|">Same as shared</button>') : "")) +
        (this._h3d().show ? sec("3D house", "this device only", row("Show the 3D house", "hide it on this phone or panel if you do not want it here", tg(this._h3dDev(), `data-sc="h3|${this._h3dDev() ? 0 : 1}"`))) : "") +
        sec("Clock", mk ? "this device only" : "using the shared clock", row("Clock style", "digital numbers or an analog face", ckSeg)) + sec("Tile size", mine && TSIZES[mine] ? "this device only" : "using the shared size", row("Size on this device", "extra large, large, medium, small or extra small tiles and cards", tsSeg(this._ts(), "data-sc", !!(mine && TSIZES[mine])))) +
        (adm ? "" : sec("Arrangement", "hold any item on the home page for 2 seconds, then drag it anywhere. On a phone: hold, then tap where it should go",
        row("Your own layout", "the home page is arranged on this device only", '<button class="sbtn" data-sc="ordreset|">Back to the shared order</button>'))) +
        sec("Background", u ? "this device only" : "using the shared look", `<div style="padding:4px 4px 12px">${this._pbControls(u, b)}</div>`);
    } else if (tab === "ntf") {
      const pers = this._ntfPers();
      body = sec("Your notifications", pers ? "this device only" : "using the shared setting", ntfRows(this._ntf(), "data-sc", true) + (pers ? row("Shared setting", "forget the choices on this device", '<button class="sbtn" data-sc="ntfd|">Same as shared</button>') : "")) +
        sec("Try it", "see how an alert looks on this screen", row("Send a test notification", "", '<button class="sbtn" data-ntf="test">Send test</button>')) +
        (adm ? this._devSec(sec, row) : "") +
        (adm ? this._pushSec(sec, row, tg) : "") +
        (adm ? sec("Camera sound for everyone", "whether the big camera starts with sound. A person can mute it with the speaker button until the camera is closed",
          row("Big camera", "play the sound of the camera when the big camera opens", tg(!(c.snd && c.snd.cam === false), `data-s="snd|cam|${c.snd && c.snd.cam === false ? 1 : 0}"`))) : "") +
        (adm ? sec("Shared setting for everyone", "what everybody gets unless they choose their own", ntfRows(this._ntf0(), "data-s", false)) : "");
    } else if (tab === "general") {
      const bg = { preset: "midnight", mode: "preset", dim: 0, blur: 0, ...(c.bg || {}) }, dv = localStorage.getItem("quint_dev") || "auto";
      body = sec("Settings file", "settings are stored on the server and shared by every user; a file makes them portable",
        row("Export", "download all settings as JSON", `<button class="sbtn" data-s="export|">Download</button>`) +
        row("Import", "an export; merged with what is already there", `<input type="file" accept=".json,application/json" data-import="1">`)) +
      sec("Tile size", "the size of every tile and card for all users; a person can pick another size on their own device",
        row("Quick size", "one size for every screen: extra large, large, medium, small or extra small. Or leave it on automatic and tune each screen below", tsSeg(TSIZES[c.tsz] ? c.tsz : "", "data-s")) + [["phone", "Phone"], ["tablet", "Tablet"], ["desktop", "Computer and wall screen"]].map(([k, n]) => { const v = c.tszd && Number.isFinite(+c.tszd[k]) ? +c.tszd[k] : Math.round((TSIZES[c.tsz] ? TSIZES[c.tsz].z : TZ_AUTO[k]) * 100); return row("Tile size · " + n, `smaller shows more tiles, larger is easier to touch. Now <b class="tzv">${v}%</b>`, `<input type="range" min="60" max="130" step="5" value="${v}" data-tzd="${k}"><span class="lbl" style="min-width:70px">Small → Big</span>`); }).join("") + row("Automatic size", "forget the sizes above: the tiles fit the screen on their own", `<button class="sbtn" data-s="tszd0|">Automatic</button>`) + row("Tile background", `how much you see of the tile behind its text: from invisible to solid. Now <b>${this._ta()}%</b>`, `<input type="range" min="0" max="100" step="5" value="${this._ta()}" data-ta="1"><span class="lbl" style="min-width:70px">Invisible → Solid</span>`)) +
      sec("Appearance", "",
        row("Client name", "written top left on every page", `<input type="text" data-ttl value="${E(c.title || "")}" placeholder="${E(this._title || "Intellect")}">`) +
        row("Bottom text", "written next to the settings button, bottom right (empty = hide)", `<input type="text" data-cred value="${E(c.credit === undefined ? "Intellect by Quinteca" : c.credit)}" placeholder="Intellect by Quinteca">`) +
        row("Greeting name", "shown on the home page", `<input type="text" data-uname value="${E(c.name || "")}" placeholder="${E((this._h.user && this._h.user.name) || "")}">`)) +
      sec("Background", "everything sits on top of this",
        row("Theme", "colour themes", Object.keys(BG).map((k) => `<button class="swt ${bg.mode !== "image" && bg.preset === k ? "sel" : ""}" style="background:${SWATCH[k]}" title="${k}" data-s="bgp|${k}"></button>`).join("")) +
        row("Photo", "your own picture; jpg or png, shrunk to fit automatically", `<input type="file" accept="image/*" data-bgfile="1">${this._bgData ? `<button class="sbtn" data-s="bgm|">${bg.mode === "image" ? "In use" : "Use photo"}</button><button class="sbtn" data-s="bgx|">Remove</button>` : ""}`) +
        row("Darken", "easier to read text on a bright photo", `<input type="range" min="0" max="80" value="${+bg.dim || 0}" data-bg="dim">`) +
        row("Blur", "soften the background", `<input type="range" min="0" max="20" value="${+bg.blur || 0}" data-bg="blur">`)) +
      sec("This device", "saved on this device only",
        row("Screen layout", `Detected: ${this._auto || "–"} · ${this._w || 0}px wide`, `<select data-devsel="1">${[["auto", "Auto"], ["phone", "Phone"], ["tablet", "Tablet"], ["desktop", "Desktop / wall panel"]].map(([v, l]) => `<option value="${v}" ${dv === v ? "selected" : ""}>${l}</option>`).join("")}</select>`) +
        row("Fullscreen", "hide the Home Assistant sidebar", tg(localStorage.getItem("quint_full") === "1", 'data-tog="full:0"')) +
        row("Wall panel name", !this._pname() ? "not a wall panel: give a wall screen a name (e.g. Kitchen) so it reports to Home Assistant. Leave empty on phones" : !this._hbRes ? "reporting…" : this._hbRes.ok ? `reported to Home Assistant at ${new Date(this._hbRes.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} · ${({ quinteca: "Quinteca app", companion: "Companion app" })[this._papp()] || "web browser"}` : `report failed: ${E(String(this._hbRes.msg))}`, `<input type="text" data-pname value="${E(this._pname())}" placeholder="Kitchen" maxlength="40">`));
    } else if (tab === "h3d") {
      const o = this._h3d(), n = this._neon || {}, inst = this._h3dInst(), pro = this._h3dPro(), zones = this._h3dZones(), PR = { time_travel: "time_travel", camera_wall: "camera_cockpit", director: "camera_cockpit" };
      const on = (k) => (PR[k] && (o[k] === null || o[k] === undefined) ? pro.has(PR[k]) : !!o[k]);
      const B = (k) => tg(on(k), `data-s="h3d|${k}|${on(k) ? 0 : 1}"`);
      const sg = (k, labels) => `<div class="seg sm" style="flex-wrap:wrap">${H3D_OPT[k].map((v, i) => `<button class="${String(o[k]) === String(v) ? "on" : ""}" data-s="h3d|${k}|${v}">${labels[i]}</button>`).join("")}</div>`;
      const status = n.mode === "embedded" ? "Quinteca 3D " + E(n.version || "") + " is built in" : n.mode === "external" ? "using the separately installed Quinteca 3D" : n.mode === "error" ? "could not start" : "not detected";
      const rooms = this._rooms(), lost = zones.filter((z) => !this._h3dQRoom(z.id)), floors = (this._h3dPlan() || {}).floors || [];
      const sel = (k, list, cur) => `<select data-h3sel="${k}"><option value="">${k === "floor" ? "All floors" : "Start with the whole house"}</option>${list.map((x) => `<option value="${E(x.id)}" ${x.id === cur ? "selected" : ""}>${E(x.name || x.id)}</option>`).join("")}</select>`;
      const pc = (k, label) => (PR[k] && !pro.has(PR[k]) ? `${label} <small style="color:var(--warn)">Pro add-on</small>` : label);
      body = sec("3D house", status,
          (n.mode === "error" ? `<div class="lbl" style="padding:8px 4px;color:var(--bad)">${E(n.error || "The 3D part could not start. Check the Home Assistant log, then restart.")}</div>` : "") +
          row("Show the 3D house", "switch it off to hide the 3D house for everyone; every 3D setting below stays as it is", B("show")) +
          row("The Home page shows", "swap between the classic tiles and the 3D house at any time", sg("home", ["Tiles", "3D house", "3D house + tiles"])) +
          row("Let people switch", "adds a “3D house / Tiles” switch on Home; each person's choice is kept on their own device", B("switch")) +
          row("When a room is tapped", "Intellect room page: its devices as usual. 3D room panel: Quinteca's own list of lights, blinds and cameras. Panel + button: the panel, with a button to the Intellect room", sg("tap", ["Intellect room page", "3D room panel", "Panel + button"])) +
          row("Own page in the menu", "a full-screen 3D house page with its own menu tile (when Home is not already the 3D house)", B("page")) +
          (o.home === "block" ? row("Height on Home", "how tall the 3D house is above the tiles", sg("height", ["Small", "Medium", "Large", "Extra large", "Huge"])) : "") +
          (o.home === "full" ? row("Full-screen layout", "Full screen: the house fills the screen, the menu is a bar you can hide, buttons sit on the right. Classic: the house under the greeting, with the menu bar at the bottom (a phone always uses its own layout)", sg("layout", ["Full screen", "Classic"])) +
            (o.layout !== "classic" ? row("Menu bar", "whether the bar with the clock and pages is open when Home appears. A person can hide or show it with the round icon at the top left", sg("bar", ["Open", "Hidden"])) +
              row("Hide the bar by itself", "after this long without a touch", sg("bar_hide", ["Never", "10 s", "30 s", "1 min"])) : "") : "")) +
        this._autoSec(o, sec, row, sg) +
        sec("Plan and devices", "draw the house once; its rooms and devices are the same Home Assistant ones Intellect already uses",
          row("3D editor and Quinteca settings", "draw floors, rooms, walls, doors, windows, furniture and roof, place and link lamps, blinds, cameras and every other device, packs, voice, locating, backup and the rest of Quinteca 3D", `<button class="sbtn pri2" data-h3d="editor" ${inst ? "" : "disabled"}>Open the 3D editor</button>`) +
          row("Rooms linked to Intellect", zones.length ? (lost.length ? "Not linked yet: " + E(lost.map((z) => z.name || z.id).join(", ")) + ". Give these rooms a Home Assistant area (or the same name as an Intellect room) in the 3D editor." : "every room of the 3D plan opens its Intellect room") : "draw your rooms in the 3D editor first", `<b>${zones.length - lost.length} of ${zones.length}</b>`) +
          row("Intellect rooms", "the rooms Intellect shows on the Rooms page", `<b>${rooms.length}</b>`)) +
        sec("Look", "how the house is drawn",
          row("Theme", "Nice is the bright, cosy house. Auto gives the same", sg("theme", ["Auto", "Nice"])) +
          row("Background", "Auto: a calm natural view behind the house, a soft sky that follows the real time of day (morning, day, evening, night) over a green lawn. Studio: a dark blue-grey studio, the house on a dark plot with a deep green lawn and a dense hedge, the same at any hour. Light, Slate and Dark are plain colours; Native is Quinteca's own starry view", sg("bg", ["Auto", "Studio", "Light", "Slate", "Dark", "Native"])) +
          row("Lawn and house plot", "the green lawn, stone terrace and path the house stands on. Off shows the house alone on the background you chose", B("land")) +
          row("Garden", "real trees, clipped hedges, potted shrubs, flower beds, lamps and a bench. Hide it for a bare lawn", B("garden")) +
          row("Solid walls", "the walls on your side are cut low, so you look into the rooms over solid walls, like a dollhouse. Off makes them see-through glass", B("solid")) +
          row("Light only where it reaches", "a lamp lights the floor and walls around it like a pool of light, not the whole room. Off gives the engine's wide glow", B("pool")) +
          row("Realistic materials", "wood-plank and tile floors, soft wall shading and fine outlines in the light look. Off gives the plain flat colours", B("real")) +
          row("Brightness", "how bright the house is drawn. Soft is deeper and richer than the engine's own light, Dim is darker still, Normal leaves it as it is", sg("bright", ["Dim", "Soft", "Normal"])) +
          row("Picture quality", "Auto picks a light level on weak tablets. High is sharp. Ultra HD draws the house at up to three times the screen resolution and shrinks it, so edges, lawn and trees are very crisp (needs a good graphics chip)", sg("quality", ["Auto", "Low", "High", "Ultra HD"])) +
          row("Colourful house", "wood and tile floors, coloured walls and furniture, still see-through. Off gives Quinteca's own colours", B("color")) +
          (o.color ? row("Colours", "Auto: Cozy with the natural view (warm parquet, cream and rose walls, solid furniture colours), Soft cream on a plain studio colour. Cozy and Soft fix one", sg("look", ["Auto", "Cozy", "Soft"])) : "") +
          row("Roof", "show the roof on the house", B("roof")) +
          row("Roof fades when you zoom in", "off keeps the roof on the house", B("roof_fade")) +
          row("Walls", "tall walls, or cut low so you can look into the rooms", sg("walls", ["Tall", "Cut"])) +
          row("Floors", "apart (exploded) or stacked in the house view", B("explode")) +
          row("Floor below an open floor", "dimmed, fully shown, or hidden", sg("floor_stack", ["Dimmed", "Stacked", "Hidden"])) +
          row("Floor pictures", "small pictures to switch between floors", B("floor_thumbs")) +
          row("Room names", "write the room names in 3D", B("room_names")) +
          row("Device symbols", "which devices get a symbol in the house", sg("markers", ["None", "Important", "All", "Open room"])) +
          row("Symbol size", "", sg("marker_size", ["Small", "Normal", "Large"])) +
          row("Device names", "write the name under each symbol", B("marker_names")) +
          row("Heatmap", "colour the rooms by a value", sg("heatmap", ["None", "Temperature", "Humidity", "CO₂"])) +
          row("Clock in the view", "date and time in a corner", sg("clock", ["Off", "↖", "↗", "↙", "↘"])) +
          row("Buttons side", "floor pictures, star, search and eye", sg("controls_side", ["Left", "Right"]))) +
        sec("Buttons and tools", "what people can use on the 3D house",
          row("Switches", "walls, floors and heatmap switches at the bottom", B("controls")) +
          row("Star menu", "all lights and blinds, favourites and scenes", B("central")) +
          row("Walk through the house", "a walk button, at eye level", B("walk")) +
          row("Scene chips", "scene and script buttons of the selected room", B("scenes")) +
          row(pc("camera_wall", "Camera wall button"), "every camera's live picture", B("camera_wall")) +
          row("Full screen button", "", B("fullscreen_button")) +
          row("Keep the view when changing floors", "", B("keep_view")) +
          row("3D lock", "the angle stays fixed, a drag moves the view (a wall tablet with children around)", B("angle_lock")) +
          row("Start clean", "hide the buttons until the eye button is tapped", B("controls_hidden")) +
          row("Hide buttons after", "buttons fade away after this long without a touch", sg("controls_hide_after", ["Never", "5 s", "15 s", "30 s"])) +
          row("Frame rate display", "for testing on weak tablets", B("stats"))) +
        sec("Live information", "what the house shows by itself",
          row("Warnings", "smoke, gas, water, alarm and open windows in the rain pulse in their room", B("alerts")) +
          row("Jump to a warning", "open the room of a new warning", B("alert_jump")) +
          row("Energy values", "solar, battery and grid at the top", B("energy")) +
          row("Power flow lines", "Auto lets the card keep its own switch", sg("flows", ["Auto", "On", "Off"])) +
          row("Device holograms", "day curves and values above devices (Energy add-on)", sg("holograms", ["Auto", "On", "Off"])) +
          row("Weather outside", "rain, snow, clouds, sun and moon around the house (Weather add-on)", B("weather")) +
          row("Household card", "bins, post and appliances (Household add-on)", B("household_card")) +
          row("Motion trail", "where motion was reported in the last half hour", B("motion_trail")) +
          row("Pets", "the animals you set up in the 3D editor", B("pets")) +
          row("Halloween ghost", "only with that fun pack", B("ghost"))) +
        sec("Time travel, voice and director", "Quinteca extras",
          row(pc("time_travel", "Time travel"), "replay the last day or week in the house", B("time_travel")) +
          (on("time_travel") ? row("Time travel range", "", sg("time_travel_range", ["24 hours", "7 days"])) : "") +
          row("Voice control", "a microphone button: “Show the living room”", B("voice")) +
          row(pc("director", "Live director"), "shows by itself what happens, such as the doorbell", B("director")) +
          row("Screen name", "for Assist and the neonplan3d.ask service: a sentence that names this screen is only for it", `<input type="text" data-h3txt="screen" value="${E(o.screen || "")}" placeholder="e.g. hall" style="width:150px">`)) +
        sec("Wall tablet", "kiosk behaviour",
          row("Back to the start view", "after this long without a touch", sg("idle_return", ["Never", "30 s", "1 min", "2 min", "5 min"])) +
          (+o.idle_return > 0 ? row("Slow turn", "after returning, turn the house slowly until the next touch", B("idle_orbit")) : "") +
          row("Dim at night", "Off, when the sun is down, or between two times", sg("night", ["Off", "Sun down"]) + `<input type="text" data-h3txt="night" value="${/^\d/.test(o.night) ? E(o.night) : ""}" placeholder="22:00-06:00" style="width:120px">`) +
          row("Show only this floor", "a display for one floor", sel("floor", floors, o.floor)) +
          row("Start in this room", "a display for one room (the room's own 3D view)", sel("room", zones, o.room))) +
        sec("Reset", "", row("Standard 3D settings", "puts every look and tool setting back to the standard (the Home choice stays)", `<button class="sbtn" data-s="h3d|reset|1">Restore</button>`));
    } else if (tab === "adv") {
      const q = c.quiet || {}, ha = +(c.homeAfter || 0), seg = (list, on, att) => `<div class="seg sm" style="flex-wrap:wrap">${list.map(([v, n]) => `<button class="${String(on) === String(v) ? "on" : ""}" data-s="adv|${att}|${v}">${n}</button>`).join("")}</div>`;
      body = sec("Screen behaviour", "for every user and device", row("Go back to Home", "when nobody touches the screen for a while, return to the Home page. Handy for wall panels and shared phones", seg([[0, "Never"], [1, "1 min"], [2, "2 min"], [5, "5 min"], [10, "10 min"], [30, "30 min"]], ha, "home"))) +
        sec("Quiet hours", "alerts still appear in the bell, but make no sound and show no pop-up",
          row("Quiet hours", "switch on to silence alerts at night", tg(!!q.on, `data-s="adv|qon|${q.on ? 0 : 1}"`)) +
          (q.on ? row("Starts at", "", seg([20, 21, 22, 23, 0].map((h) => [h, h + ":00"]), q.from == null ? 22 : q.from, "qfrom")) + row("Ends at", "", seg([5, 6, 7, 8, 9].map((h) => [h, "0" + h + ":00"]), q.to == null ? 7 : q.to, "qto")) +
            row("Critical alerts", "alarm, smoke, gas and leak alerts still sound during quiet hours", tg(q.crit !== false, `data-s="adv|qcrit|${q.crit !== false ? 0 : 1}"`)) : "")) +
        sec("Names", "how rooms and devices are written and ordered",
          row("Tidy device names", "shows \"Roller 3 (148)\" as \"Roller 3\" and drops the room name in front of a device name. Two devices that would look the same keep their numbers", tg(c.tidyNames !== false, `data-s="adv|tidy|${c.tidyNames !== false ? 0 : 1}"`)) +
          row("Sort by name", "rooms and devices are listed A to Z with numbers in order (Bedroom 2 before Bedroom 10). Switch off to keep the order of the Home Assistant list", tg(c.sortNames !== false, `data-s="adv|sortn|${c.sortNames !== false ? 0 : 1}"`))) +
        sec("What normal users can do", "admins are never limited",
          row("Rearrange the home page", "hold a tile for 1 second and drag it", tg(!c.noArrange, 'data-s="flag|noArrange"')) +
          row("Change their own look", "background, room photos and tile size on their own device", tg(!c.noLook, 'data-s="flag|noLook"')) +
          row("Hide offline devices", "a device that stops answering disappears from their pages instead of showing as unavailable", tg(!!c.hideUnavail, 'data-s="flag|hideUnavail"')));
    } else if (tab === "ai") {
      const vo = c.voice && typeof c.voice === "object" ? c.voice : {}, on = vo.on !== false, wk = this._voWords(), AG = this._aiAgents || null, SR = !!this._voSR();
      body = sec("Voice assistant", "the microphone button at the top: say or type a command",
          row("Voice assistant", "show the microphone button for everyone", tg(on, `data-s="adv|von|${on ? 0 : 1}"`)) +
          (on ? row("Speak the answers", "read the answer aloud", tg(vo.speak !== false, `data-s="adv|vspeak|${vo.speak !== false ? 0 : 1}"`)) +
            row("Language", "what you speak, for example en-US. Empty uses English. The built-in commands are English; another language only works for the assistant of Home Assistant", `<input type="text" data-vocfg="lang" value="${E(vo.lang || "")}" placeholder="en-US" style="width:110px">`) : "")) +
        (on ? sec("Like Alexa", "what happens around a command",
          row("Show the bubble", "a bubble at the bottom shows Listening, Thinking and the answer after the wake word", tg(vo.orb !== false, `data-s="adv|vorb|${vo.orb !== false ? 0 : 1}"`)) +
          row("Wake sound", "a short chime when it hears the wake word", tg(vo.chime !== false, `data-s="adv|vchime|${vo.chime !== false ? 0 : 1}"`)) +
          row("Keep listening after an answer", "for 7 seconds you can say the next command without the wake word", tg(vo.follow !== false, `data-s="adv|vfollow|${vo.follow !== false ? 0 : 1}"`)) +
          row("Short confirmations", "after an action only say OK instead of a whole sentence", tg(!!vo.short, `data-s="adv|vshort|${vo.short ? 0 : 1}"`)) +
          this._voVoiceRows(row, E)) +
        sec("What you can say", "after the wake word, for example: " + wk[0],
          ["Turn off the kitchen lights · Close all the shades · Dim the bedroom lights to 30 percent", "Set the living room to 22 degrees · Make the bedroom warmer", "Activate Movie Night (any scene by its name)", "Is the kitchen light on? · Which lights are on? · How many lights are on?", "What is the temperature in the bedroom? · Is the front door locked?", "What time is it? · What is the weather? · Set a timer for 10 minutes", "Anything else goes to the assistant of Home Assistant (admins), for example questions an AI agent can answer"].map((x) => `<div class="lbl" style="padding:3px 4px 5px">${E(x)}</div>`).join("")) +
        sec("Wake word", "say it before a command, for example: " + wk[0] + ", turn off the lights",
          row("Wake words for everyone", "the default. One or more words, separated by commas, for example: quint, intellect, jarvis. A distinctive word works best, speech recognition may mishear short ones", `<input type="text" data-vocfg="word" value="${E(vo.word || "")}" placeholder="quint, intellect" style="width:200px">`) +
          row("Wake word on this device", "only for this device; empty uses the words above. Everybody can set it in the voice window too", `<input type="text" data-voword="1" value="${E(this._voMyWord())}" placeholder="same as above" style="width:200px" autocomplete="off" autocapitalize="off">`) +
          row("Listen on this device", SR ? "always listening while this panel is open and in front (Chrome and Edge)" : "this browser or app has no speech recognition, so the wake word is not available here", SR ? tg(this._voWakeOn(), 'data-vo="wake"') : "") +
          row("Now listening for", "", "<b>" + E(wk.map((w) => '"' + w + '"').join(", ")) + "</b>")) +
        sec("Voice check", "what works on this device. Open this page on the device that has the problem",
          this._voDiag().map(([l, v, ok]) => row(l, "", `<span style="color:${ok === true ? "#7dffb0" : ok === false ? "#ff8a8a" : "inherit"}">${ok === true ? "✓ " : ok === false ? "✗ " : ""}${E(v)}</span>`)).join("") +
          `<div class="btns"><button data-vo="tspk">Test speaker</button><button data-vo="tmic">Test microphone</button><button data-vo="tperm">Check permission</button><button data-vo="wakere">Restart listener</button></div>` + (this._voTestRes ? `<div class="lbl" style="padding:6px 4px 10px">${E(this._voTestRes)}</div>` : "")) +
        sec("AI assistant", "commands Intellect does not understand go to the assistant of Home Assistant. Set up an AI agent there (OpenAI, Google Gemini, Anthropic and others) and choose it here. No keys are stored in Intellect",
          row("Ask the assistant", "when Intellect does not know a command, ask the assistant. Works for admins only, because the assistant ignores the limits of normal users", tg(vo.ha !== false, `data-s="adv|vha|${vo.ha !== false ? 0 : 1}"`)) +
          (vo.ha !== false ? row("Assistant", AG ? (AG.length ? AG.length + " found in Home Assistant" : "none found: add a conversation integration in Home Assistant") : "press Load to see the assistants of Home Assistant; empty uses the default one",
              (AG && AG.length ? `<select data-vocfg="agent" style="width:220px"><option value="">Default assistant</option>${AG.map((a) => `<option value="${E(a.id)}" ${vo.agent === a.id ? "selected" : ""}>${E(a.name || a.id)}</option>`).join("")}</select>` : `<input type="text" data-vocfg="agent" value="${E(vo.agent || "")}" placeholder="conversation.home_assistant" style="width:220px">`) + `<button class="sbtn" data-s="aiagents|1">Load</button>`) +
            row("Try it", "sends this sentence to the assistant and shows its answer", `<input type="text" data-aitest="1" value="${E(this._aiTestQ || "What can you do?")}" style="width:200px"><button class="sbtn" data-s="aitest|1">Ask</button>`) + (this._aiTestA ? `<div class="lbl" style="padding:2px 4px 10px">${E(this._aiTestA)}</div>` : "") : "")) : "");
      const mcpUrl = (this._h && this._h.hassUrl ? this._h.hassUrl("/api/mcp/intellect") : location.origin + "/api/mcp/intellect");
      body += sec("AI apps (Muse, Claude, ChatGPT)", "an AI app can control the devices of this panel, and nothing else",
        row("Address for the AI app", "add the Model Context Protocol Server integration in Home Assistant once (Settings, Devices and services). Then paste this address as a custom connector in the AI app and sign in with a Home Assistant user", `<input type="text" readonly value="${E(mcpUrl)}" style="width:320px" onclick="this.select()">`)) +
        `<div class="lbl" style="padding:2px 4px 10px">The AI app sees the devices you added to the panel, the KNX thermostats and KNX devices of Intellect and the scenes. A user with limits in Settings, Users keeps the same limits in the AI app. Locks, alarms, doors, gates, garages and windows are only read, never changed. The address of Home Assistant's own Assist (/api/mcp/assist) still reaches every device exposed to Assist.</div>`;
    } else if (tab === "health") {
      const h = this._health();
      body = sec("Offline devices", h.off.length ? h.off.length + " not answering" : "all answering", (h.off.map((x) => row(E(x.name), `${x.room ? E(x.room) + " · " : ""}${x.since ? "offline for " + x.since + " · " : ""}${E(x.id)}`, `<button class="sbtn" data-s="hhide|${E(x.id)}">Hide</button>`)).join("") || '<div class="lbl" style="padding:6px 4px 12px">Everything is answering.</div>') + '<div class="lbl" style="padding:8px 4px 4px">Hide removes a device from every page. Save to keep it.</div>') +
        sec("Low batteries", h.bat.length ? h.bat.length + " below 20%" : "all fine", h.bat.map((x) => row(E(x.name), `${x.room ? E(x.room) + " · " : ""}${E(x.id)}`, `<b>${E(x.v)}</b>`)).join("") || '<div class="lbl" style="padding:6px 4px 12px">No battery is low.</div>');
    } else if (tab === "pages") {
      const all = this._svcsList(), H = c.svcHide || [], T = c.svcTitle || {};
      body = sec("Pages", "name, show and order the services on the home screen and bottom bar", all.map((k, i) => {
        const def = SV_DEF[k] || k.slice(3);
        return row(`${SV[k].i} ${E(def)}`, H.includes(k) ? "hidden" : "shown", `<input type="text" data-svct="${E(k)}" value="${E(T[k] || "")}" placeholder="${E(def)}">${tg(!H.includes(k), `data-s="svcvis|${E(k)}"`)}${up("svcup", E(k), i === 0)}${up("svcdn", E(k), i === all.length - 1)}`);
      }).join(""));
    } else if (tab === "rooms") {
      const FL = c.floors || [];
      body = sec("Floors", "group rooms by floor; the Rooms page shows one tab per floor",
        (FL.map((f, i) => row("Floor", "", `<input type="text" data-fname="${i}" value="${E(f.name)}">${up("fup", i, i === 0)}${up("fdn", i, i === FL.length - 1)}<button class="ib2" data-tog="fdel:${i}">✕</button>`)).join("") || '<div class="lbl" style="padding:6px 4px 12px">No floors yet: all rooms are in one list.</div>') +
        `<div class="btns"><button data-tog="fadd:0">＋ Add floor</button></div>`) +
        sec("Rooms", "which ones, their floor and in which order", c.rooms.map((r, i) => row(E(r.id), "", `<input type="text" data-rname="${i}" value="${E(r.name)}">${FL.length ? `<select data-rfl="${i}"><option value="">(no floor)</option>${FL.map((f) => `<option value="${E(f.id)}" ${r.floor === f.id ? "selected" : ""}>${E(f.name)}</option>`).join("")}</select>` : ""}${tg(r.on !== false, `data-tog="room:${i}"`)}${up("rup", i, i === 0)}${up("rdn", i, i === c.rooms.length - 1)}<button class="ib2" data-tog="del:${i}">✕</button>`)).join("") +
        `<div class="btns"><button data-tog="add:0">＋ Add room</button><button data-tog="import:0">Re-import from HA areas</button></div>`);
    } else if (tab === "rphoto") {
      const loc = this._rimgs(), seg = (list, cur, a) => `<div class="seg sm" style="flex-wrap:wrap">${list.map(([k, n]) => `<button class="${cur === k ? "on" : ""}" data-s="${a}|${k}">${n}</button>`).join("")}</div>`;
      body = sec("Room photos", adm ? "shared by every user; the switch turns the photo on in that room's page" : "shown at the top of the room's page, saved on this device only",
        (adm ? row("Pictures until you add a photo", "Photos are free Pexels pictures that are loaded online (a drawn picture shows while they load or when there is no connection)", seg([["photo", "Photos"], ["art", "Drawn"], ["none", "None"]], ["photo", "art", "none"].includes(c.rpic) ? c.rpic : "photo", "rpic")) : "") +
        c.rooms.map((r, i) => { const im = loc[r.id] || (this._rsrv || {})[r.id] || ""; return row(E(r.name), "", `<img class="rpv" src="${im || this._rpic(artKind(r.name)) || roomArt(r.name)}"><input type="file" accept="image/*" data-rimg="${E(r.id)}" style="max-width:190px;color:var(--mu);font-size:12px">${im ? `<button class="ib2" data-rimgb="${E(r.id)}" title="Remove photo">✕</button>` : ""}${adm ? tg(!!r.pic, `data-tog="rpic:${i}"`) : ""}`); }).join("") || '<div class="lbl" style="padding:6px 4px 12px">No rooms yet.</div>');
    } else if (tab === "devices") {
      const o = this._devOpts(), seg = (list, cur, a) => `<div class="seg sm" style="flex-wrap:wrap">${list.map(([k, n]) => `<button class="${cur === k ? "on" : ""}" data-s="${a}|${k}">${n}</button>`).join("")}</div>`;
      const all = this._devOrder(this._devList()), q = (this._dflt || "").toLowerCase(), rooms = (c.rooms || []).filter((r) => r.on !== false), nw = ["room", "home", "both", "none"].includes(c.devNew) ? c.devNew : "none";
      const nH = all.filter((d) => this._devCfg(d).home).length, nR = all.filter((d) => this._devCfg(d).room).length;
      const shown = all.filter((d) => !q || this._devName(d).toLowerCase().includes(q) || d.name.toLowerCase().includes(q) || d.ids.some((i) => i.includes(q))).slice(0, 500);
      const pv = (nH ? this._devHome() : all).slice(0, 4);
      const man = this._manual(), AD = this._addable(), got = new Set(c.added || []), GA = {};
      AD.filter((x) => !q || x.id.toLowerCase().includes(q) || (x.name || this._nm(x.id)).toLowerCase().includes(q)).forEach((x) => { (GA[x.k] = GA[x.k] || { n: x.n, l: [] }).l.push(x); });
      const rn = (id) => { const r = rooms.find((y) => y.id === this._roomOf(id)); return r ? " · " + r.name : ""; };
      const addSec = sec("Your devices", man ? `${AD.filter((x) => got.has(x.id)).length} added · the categories (Lighting, Shades, Climate...) appear by themselves when they hold a device` : "every device of Home Assistant shows by itself",
        row("Add devices myself", "On: nothing shows in Intellect until you add it here. Off: every device of Home Assistant shows by itself", tg(man, 'data-s="manual|1"')) +
        (man ? row("Search", "filter by name or entity id", `<input type="text" data-dfilter value="${E(this._dflt || "")}" placeholder="light.kitchen">`) +
          (Object.keys(GA).length ? `<div class="btns" style="margin:2px 0 4px"><button data-s="addnone|1">Remove all</button></div>` : '<div class="lbl" style="padding:6px 4px 12px">Home Assistant has no light, shade, thermostat, camera, lock, switch or fan to add.</div>') +
          Object.keys(GA).sort((a, b) => GA[a].n.localeCompare(GA[b].n)).map((k) => { const g = GA[k], all = g.l.every((x) => got.has(x.id)); return `<div class="lbl" style="padding:12px 4px 4px;display:flex;align-items:center;gap:10px"><b style="flex:1">${E(g.n)} (${g.l.length})</b><button class="ib2" data-s="addcat|${E(k)}" style="width:auto;padding:0 12px">${all ? "Remove all" : "Add all"}</button></div>` + g.l.slice(0, 150).map((x) => row(E(x.name || this._nm(x.id)), E(x.id + rn(x.id)), (this._tyOpts(x.id) ? (() => { const O = this._tyOpts(x.id), cur = this._kindOf(x.id), gs = [...new Set(O.filter((y) => y[0]).map((y) => y[2]))]; return `<select data-dty="${E(x.id)}" title="Device type" style="max-width:190px"><option value="">Type: automatic</option>${gs.map((gp) => `<optgroup label="${E(gp)}">${O.filter((y) => y[0] && y[2] === gp).map(([k, n]) => `<option value="${k}" ${cur === k ? "selected" : ""}>${E(n)}</option>`).join("")}</optgroup>`).join("")}</select>`; })() : "") + tg(got.has(x.id), `data-s="addev|${E(x.id)}"`))).join("") + (g.l.length > 150 ? `<div class="lbl" style="padding:4px 4px 8px">The first 150 are shown. Search to find the others.</div>` : ""); }).join("") : ""));
      body = addSec + sec("How the cards look", "one look for every card; a single card can have its own look below",
          row("Card look", "Tile: a small tile with its own controls (a bar for lights, buttons for shades, a gauge for climate). Big card: a large card with the state in big letters. Mini: a one-line tile that shows only the state", seg([["tile", "Tile"], ["card", "Big card"], ["mini", "Mini"]], o.look, "devlook")) +
          row("Order", "how the cards are sorted", seg([["name", "Name"], ["room", "Room"], ["type", "Type"]], o.sort, "devsort"))) +
        sec("What the card shows", "switch off what you do not want to see",
          row("Room name", "the room the device is in", tg(o.room, 'data-s="devshow|room"')) +
          row("Maker and model", "for example Shelly 2PM Gen4", tg(o.sub, 'data-s="devshow|sub"')) +
          row("Controls", "the switch, the bar, the buttons or the gauge on the card. Off shows only the state", tg(o.ctl, 'data-s="devshow|ctl"'))) +
        sec("Device cards", "a device card shows only where you put it (below). Lights, shades, climate and the like have their own tiles in the room, so only the other devices get a card there",
          row("Where a card shows until you set it", "Nowhere keeps every card hidden until you choose its place", seg([["room", "In its room"], ["home", "Home page"], ["both", "Both"], ["none", "Nowhere"]], nw, "devnew"))) +
        sec("Preview", nH ? "the first cards of the home page" : "the first devices",
          pv.length ? `<div style="padding:4px 2px 8px">${this._devGrid(pv, false, 2)}</div>` : '<div class="lbl" style="padding:6px 4px 12px">Home Assistant has not told Intellect about any devices yet.</div>') +
        sec("Cards", `${all.length} device${all.length === 1 ? "" : "s"} · ${nH} on the home page · ${nR} in rooms`,
          row("Search", "filter by name or entity id", `<input type="text" data-dfilter value="${E(this._dflt || "")}" placeholder="light.kitchen">`) +
          `<div class="btns" style="margin:2px 0 8px"><button data-s="devbulk|home|1">All on the home page</button><button data-s="devbulk|home|0">None on the home page</button><button data-s="devbulk|room|1">All in their rooms</button><button data-s="devbulk|room|0">None in rooms</button></div>` +
          (shown.map((d) => {
            const cf = this._devCfg(d), sv = this._svcOf(d.main), S = d.kd ? this._kdIcon(d.kd.kind) : sv ? SV[sv] : DEVS;
            return row(`${S.i} ${E(this._devName(d))}`, E(d.kd ? this._kdGroup(d.kd.kind)[0] : [d.sub, d.ids.length + " entit" + (d.ids.length === 1 ? "y" : "ies")].filter(Boolean).join(" · ")),
              `<div class="dcr"><div class="dcs"><input type="text" data-dcn="${E(d.key)}" value="${E(cf.name)}" placeholder="${E(d.name)}" title="Name on the card"><select data-dcr="${E(d.key)}" title="Room"><option value="">Room: as in HA</option>${rooms.map((r) => `<option value="${E(r.id)}" ${d.room === r.id ? "selected" : ""}>${E(r.name)}</option>`).join("")}</select><select data-dcl="${E(d.key)}" title="Look of this card"><option value="">Look: default</option>${[["tile", "Tile"], ["card", "Big card"], ["mini", "Mini"]].map(([k, n]) => `<option value="${k}" ${cf.look === k ? "selected" : ""}>${n}</option>`).join("")}</select></div><div class="dct"><span class="lbl">Home page</span>${tg(cf.home, `data-s="devcard|${E(d.key)}|home"`)}<span class="lbl" style="margin-left:10px">In its room</span>${tg(cf.room, `data-s="devcard|${E(d.key)}|room"`)}</div></div>`);
          }).join("") || '<div class="lbl" style="padding:6px 4px 12px">No device found.</div>') + (all.length > shown.length && !q ? `<div class="lbl" style="padding:8px 4px 0">The first ${shown.length} are shown. Search to find the others.</div>` : ""));
    } else if (tab === "thermo") {
      const o = this._thOpts(), seg = (list, cur, a) => `<div class="seg sm" style="flex-wrap:wrap">${list.map(([k, n]) => `<button class="${String(cur) === String(k) ? "on" : ""}" data-s="${a}|${k}">${n}</button>`).join("")}</div>`, T = Object.keys(this._h.states).filter((i) => i.startsWith("climate.")), first = T.includes((this._pick || {}).thsel) ? this._pick.thsel : T[0];
      const nm = (k, ph) => row(ph, "the name on the button", `<input type="text" data-thl="${k}" value="${E(o.names[k] || "")}" placeholder="${E(ph)}" style="width:160px">`);
      body = sec("Thermostat card", T.length ? T.length + " thermostat" + (T.length === 1 ? "" : "s") + " found in Home Assistant" : "no thermostat found yet",
          row("Full thermostat card", "every thermostat (climate device) gets one card with all its functions, on the Climate page, in the rooms and when you tap it on the home page. Works with KNX, Zigbee, Tado, Nest and any other Home Assistant thermostat. Off keeps the small card", tg(o.on, 'data-s="thermo|on"'))) +
        sec("What the card shows", "only what the thermostat can do is shown; switch off what you do not want to see",
          row("Mode buttons", "Heat, Cool, Auto, Heat / Cool, Dry, Fan and Off", tg(o.modes, 'data-s="thermo|modes"')) +
          row("Presets", "KNX operation modes: Comfort, Economy, Standby and Night, or any other preset", tg(o.presets, 'data-s="thermo|presets"')) +
          row("Fan speed", "the fan modes of the thermostat", tg(o.fan, 'data-s="thermo|fan"')) +
          row("Swing", "the swing / louver modes", tg(o.swing, 'data-s="thermo|swing"')) +
          row("Humidity", "the room humidity under the temperature", tg(o.hum, 'data-s="thermo|hum"')) +
          row("On / off button", "a power button in the corner of the card", tg(o.power, 'data-s="thermo|power"')) +
          row("Heat and cool range", "two targets (heat to, cool to) for thermostats in Heat / Cool mode", tg(o.range, 'data-s="thermo|range"'))) +
        sec("Temperature", "how the numbers behave",
          row("Step", "how much one tap on − or + changes the target. Thermostat: its own step", seg([[0, "Thermostat"], [0.1, "0.1°"], [0.5, "0.5°"], [1, "1°"]], o.step, "thstep")) +
          row("Show", "temperatures with a decimal or in whole degrees", seg([[1, "21.5°"], [0, "22°"]], o.dec, "thdec"))) +
        (first ? (T.length > 1 ? sec("Thermostat", T.length + " thermostats", `<div class="seg sm" style="flex-wrap:wrap;margin:0 0 10px">${T.slice(0, 12).map((i) => `<button class="${i === first ? "on" : ""}" data-pick="thsel|${E(i)}">${E(this._nm(i))}</button>`).join("")}</div>`) : "") +
          (() => { const KD = { sensor: "sensor", binary: "binary_sensor", number: "num", select: "sel", switch: "swi", act: "act" }, PH = { sensor: "sensor.", binary: "binary_sensor.", number: "number.", select: "select.", switch: "switch.", act: "switch. / lock. / button." };
            const cond = (fn) => { const c = ((o.cond || {})[first] || {})[fn] || {}, bad = c.e && !this._h.states[c.e], at = (k) => `data-thc="${fn}" data-tid="${E(first)}" data-thk="${k}"`;
              return `<div class="cdl"><small>Only when</small><input class="cde" type="text" ${at("e")} list="thd-all" value="${E(c.e || "")}" placeholder="entity (optional)" autocomplete="off"><select ${at("o")}>${[["is", "is"], ["not", "is not"], ["gt", "above"], ["lt", "below"]].map(([k, n]) => `<option value="${k}" ${(c.o || "is") === k ? "selected" : ""}>${n}</option>`).join("")}</select><input class="cdv" type="text" ${at("v")} value="${E(c.v || "")}" placeholder="value">${c.e ? `<em class="${bad ? "the-bad" : ""}" style="font-style:normal;font-size:11px;color:${bad ? "#ff8a8a" : "var(--mu)"}">${bad ? "not found" : this._thCondOk(c) ? "met now" : "not met now"}</em>` : ""}</div>`; };
            const one = ([fn, nme, kind, hint]) => { const cur = ((o.map || {})[first] || {})[fn] || "", ok = !cur || this._h.states[cur];
              return row(nme, hint, `<div class="the"><input type="text" data-the="${fn}" data-tid="${E(first)}" list="thd-${KD[kind]}" value="${E(cur)}" placeholder="${E(PH[kind])}" autocomplete="off">${cur ? `<em class="${ok ? "" : "bad"}">${ok ? E(String(this._h.states[cur].state).slice(0, 18)) : "not found"}</em>` : ""}</div>${cur ? cond(fn) : ""}`); };
            const doms = { sensor: ["sensor"], binary_sensor: ["binary_sensor"], num: ["number", "input_number"], sel: ["select", "input_select"], swi: ["switch", "input_boolean"], act: ["switch", "input_boolean", "lock", "button", "input_button"], all: ["sensor", "binary_sensor", "switch", "input_boolean", "input_select", "select", "climate", "lock", "number", "input_number", "weather", "person", "sun"] }, base = first.split(".")[1] || "";
            const dls = Object.keys(doms).map((k) => `<datalist id="thd-${k}">${Object.keys(this._h.states).filter((i) => doms[k].includes(i.split(".")[0])).sort((x, y) => (y.includes(base) ? 1 : 0) - (x.includes(base) ? 1 : 0) || (x < y ? -1 : 1)).slice(0, 400).map((i) => `<option value="${E(i)}">`).join("")}</datalist>`).join("");
            const done = Object.keys((o.map || {})[first] || {}).length;
            return this._thGroups().map(([tt, sub], gi) => sec(tt, gi ? sub : done + " chosen · " + sub, (gi ? "" : `<div class="btns" style="margin:2px 0 8px"><button data-s="thscan|${E(first)}">Find automatically</button>${T.length > 1 ? '<button data-s="thscanall|">Find for all thermostats</button>' : ""}<button data-s="thclr|${E(first)}">Clear all</button></div>`) + this._thFns().filter((f) => f[4] === gi).map(one).join(""))).join("") + dls; })() : "") +
        sec("Preset names", "rename the modes, for example for your KNX system. Empty keeps the standard name",
          nm("comfort", "Comfort") + nm("eco", "Economy") + nm("away", "Standby") + nm("sleep", "Night") + nm("home", "Home") + nm("boost", "Boost")) +
        sec("Preview", first ? E(this._nm(first)) : "", first ? `<div style="padding:4px 2px 8px;max-width:520px">${this._thermo(first)}</div>` : '<div class="lbl" style="padding:6px 4px 12px">No thermostat found in Home Assistant yet.</div>');
    } else if (tab === "knxt") {
      const L = this._ktList(), rooms = this._rooms(), rn = Object.fromEntries(rooms.map((r) => [r.id, r.name]));
      body = sec("KNX thermostats and fan coils", L.length + " own thermostat" + (L.length === 1 ? "" : "s"),
        `<div class="lbl" style="padding:2px 4px 10px">Build a thermostat or a fan coil (FCU) control like an ABB room temperature controller: setpoint, fan speeds, one or two valves. Type the group addresses of your KNX project (for example 1/1/5) or choose Home Assistant entities. Press Add or Edit, fill in the window and press Save. Writing and reading go through the KNX integration of Home Assistant.${this._kxOk === false ? ' <b style="color:#ff8a8a">The KNX integration is not running right now.</b>' : ""}</div>` +
        `<div class="btns" style="margin:2px 0 12px"><button data-s="ktadd|1">＋ Add thermostat / FCU</button></div>` +
        (() => { const A = this._ktAll(), tgl = (on, a) => `<button class="sw ${on ? "on" : ""}" ${a}></button>`; return sec("All thermostats together", "one setpoint range, and one setpoint for all",
          row("Same limits for all", "one lowest and highest setpoint for every KNX thermostat. It replaces the range of each thermostat", tgl(A.lim, 'data-s="ktall|lim"')) +
          (A.lim ? row("Lowest and highest", "in degrees. The + and − buttons, voice commands and schedules stay inside it", `<div class="kte"><input class="kn" type="text" inputmode="decimal" data-ktal="min" value="${A.mn}"><input class="kn" type="text" inputmode="decimal" data-ktal="max" value="${A.mx}"></div>`) : "") +
          row("One setpoint for all", "when you change the setpoint of one thermostat, all the others follow", tgl(A.link, 'data-s="ktall|link"'))); })() +
        (L.length ? L.map((x) => { const n = Object.values(x.s || {}).reduce((m, f) => m + (f.w ? 1 : 0) + (f.r ? 1 : 0), 0), vv = ["vcmd", "vcmd2"].filter((f) => ((x.s || {})[f] || {}).w).length, fb = ["fan", "fan_on", "fan_auto", "fan_1", "fan_2", "fan_3"].some((f) => (x.s || {})[f]);
          return row("🌡 " + E(x.name || "Thermostat"), E([rn[x.room] || "no room", n + " address" + (n === 1 ? "" : "es"), vv ? vv + " valve" + (vv === 1 ? "" : "s") + (x.vctl ? " controlled" : "") : "", fb ? "fan" : ""].filter(Boolean).join(" · ")), `<div class="btns" style="margin:0;justify-content:flex-end"><button data-s="ktedit|${E(x.id)}">Edit</button><button data-s="ktdel|${E(x.id)}">Delete</button></div>`); }).join("")
          : '<div class="lbl" style="padding:6px 4px 12px">No thermostat yet. Press Add to make the first one.</div>'));
    } else if (tab === "knxd") {
      const L = this._kdList(), rooms = this._rooms(), H = this._h, rn = Object.fromEntries(rooms.map((r) => [r.id, r.name])), kK = Object.fromEntries(this._kdKinds());
      body = sec("KNX devices", L.length + " device" + (L.length === 1 ? "" : "s"),
        `<div class="lbl" style="padding:2px 4px 10px">Add the devices of your KNX project by their group addresses, one by one or all at once from the group address file of ETS (CSV). Intellect sends and reads through the KNX integration of Home Assistant, so no entity is needed. Choose in Home tiles which devices show on the home page.${this._kxOk === false ? ' <b style="color:#ff8a8a">The KNX integration is not running right now.</b>' : ""}</div>` +
        `<div class="btns" style="margin:2px 0 12px"><button data-s="kdadd|1">＋ Add device</button><button data-s="kdimp|1">Import ETS file (CSV)</button></div>` +
        (L.length ? L.map((x) => { const n = Object.values(x.s || {}).reduce((m, f) => m + (f.w ? 1 : 0) + (f.r ? 1 : 0), 0), ic = this._kdIcon(x.kind);
          return row(`${ic.i} ${E(x.name || kK[x.kind])}`, E([this._kdGroup(x.kind)[0], rn[x.room] || "no room", n + " address" + (n === 1 ? "" : "es")].join(" · ")), `<div class="btns" style="margin:0;justify-content:flex-end"><button data-s="kdedit|${E(x.id)}">Edit</button><button data-s="kddel|${E(x.id)}">Delete</button></div>`); }).join("")
          : '<div class="lbl" style="padding:6px 4px 12px">No KNX device yet. Press Add device, or import the group address file of your ETS project.</div>'));
      const ents = H.entities || {}, q = (this._dflt || "").toLowerCase();
      const kx = Object.keys(ents).filter((i) => ents[i] && ents[i].platform === "knx" && H.states[i]).sort((a, b) => this._nm(a).localeCompare(this._nm(b)));
      const shownK = kx.filter((i) => !q || this._nm(i).toLowerCase().includes(q) || i.includes(q)).slice(0, 80);
      body += sec("KNX devices in Home Assistant", kx.length ? kx.length + " found · they show up in Intellect by themselves" : "none found",
        `<div class="lbl" style="padding:2px 4px 10px">Devices that you made in the KNX integration of Home Assistant (Settings, Devices and services, KNX) get a tile by themselves. Here you choose the room and whether a device shows.</div>` +
        (kx.length ? row("Search", "filter by name or entity id", `<input type="text" data-dfilter value="${E(this._dflt || "")}" placeholder="light.kitchen">`) : "") +
        shownK.map((i) => row(E(this._nm(i)), E(i), `<div class="dcr"><div class="dcs"><select data-kdmap="${E(i)}" title="Room"><option value="">Room: as in HA</option>${rooms.map((r) => `<option value="${E(r.id)}" ${(this._c.map || {})[i] === r.id ? "selected" : ""}>${E(r.name)}</option>`).join("")}</select>${tg(!(this._c.hide || []).includes(i), `data-s="kdhide|${E(i)}"`)}</div></div>`)).join("") +
        (kx.length > shownK.length && !q ? `<div class="lbl" style="padding:8px 4px 0">The first ${shownK.length} are shown. Search to find the others.</div>` : ""));
    } else if (tab === "security") {
      const o = this._secOpts(), S = this._h.states, all = this._secAll(), GL = Object.fromEntries(this._secParts());
      const sw = (on, a) => tg(on, `data-s="${a}"`);
      const xc = (c.custom.security || []).map((it, i) => ({ it, i })), pn = (it) => { const on = this._secParts().filter(([k]) => it.parts && it.parts[k]).map(([, n]) => n); return on.length === this._secParts().length ? "everything" : on.join(", ") || "nothing chosen"; };
      const hm = (k) => this._spHome(k) >= 0, sumP = (pp) => { const n = this._secParts().filter(([k]) => pp[k]).length; return n === this._secParts().length ? "everything" : n ? this._secParts().filter(([k]) => pp[k]).map(([, nm]) => nm).join(", ") : "nothing chosen"; };
      body = sec("Security cards", "every card is a block on the Security page and can also be a tile on the Home page. Press Add, set it up in the popup, then Save. Press Edit to change a card",
          `<div class="btns" style="margin:2px 0 12px"><button data-s="spadd|1">＋ Add security card</button><button data-s="spaddal|1">＋ Add alarm manager</button></div>` +
          row(E(o.title) + " · main card", E(sumP(o.show)), `<div class="btns" style="margin:0;justify-content:flex-end;align-items:center"><span class="ss">Page</span>${sw(o.page, "secb|page")}<span class="ss">Home</span>${sw(hm("main"), "sphome|main")}<button data-s="spedit|main">Edit</button></div>`) +
          (xc.map(({ it, i }, n) => row(E(it.name || (it.kind === "alarm" ? "Alarm manager" : "Security card")), E(it.kind === "alarm" ? "alarm manager · " + ((this._h.states[it.panel] && this._h.states[it.panel].attributes.friendly_name) || it.panel || "no panel chosen") : sumP({ ...o.show, ...(it.parts || {}) }) + (it.extra && it.extra.length ? " · " + it.extra.length + " own devices" : "")), `<div class="btns" style="margin:0;justify-content:flex-end;align-items:center"><span class="ss">Page</span>${tg(!it.off, `data-cc="vis:security:${i}"`)}<span class="ss">Home</span>${sw(hm(it.uid), "sphome|" + E(it.uid))}<button data-s="spmv|${i}|-1" ${n ? "" : "disabled"} title="Move up">▲</button><button data-s="spmv|${i}|1" ${n < xc.length - 1 ? "" : "disabled"} title="Move down">▼</button><button data-s="spedit|${i}">Edit</button><button data-s="spdel|${i}">Delete</button></div>`)).join(""))) +
        sec("On the Security page", "what is shown besides the cards", row("List of all security devices", "the grid of every alarm panel, lock, door, window and sensor under the cards. Off by default: add cards above to show only what you choose", sw(o.list, "secb|list"))) +
        sec("Main card", "the first card on the Security page", row("Title", "the name on the card", `<input type="text" data-sect="1" value="${E(o.title)}" style="width:200px" maxlength="30">`) +
          row("Recent activity", "the latest changes at the bottom of the card", `<div class="seg sm">${[[0, "Off"], [3, "3"], [5, "5"], [10, "10"]].map(([v, n]) => `<button class="${o.recent === v ? "on" : ""}" data-s="secr|${v}">${n}</button>`).join("")}</div>`)) +
        sec("Control all devices", "show every device on the Security page, with filters, a search and buttons for all lights, shades and more", row("All devices on the Security page", "a section under the security devices: every device of the chosen types, with its own controls", sw(o.all, "secb|all")) +
          (o.all ? row("Device types", "which types are listed", `<div class="seg sm" style="flex-wrap:wrap">${this._secAllTypes().map(([k, n]) => `<button class="${o.atypes.includes(k) ? "on" : ""}" data-s="seca|${k}">${E(n)}</button>`).join("")}</div>`) : "")) +
        sec("What the card shows", "", this._secParts().map(([k, n]) => row(n, "", sw(o.show[k], "secp|" + k))).join("")) +
        sec("Alarm and locks", "", row("Arm buttons", "which modes the alarm panel card offers (only the ones the panel supports)", `<div class="seg sm" style="flex-wrap:wrap">${this._secModes().map(([k, n]) => `<button class="${o.modes.includes(k) ? "on" : ""}" data-s="secm|${k}">${n}</button>`).join("")}</div>`) +
          row("Ask before disarm or unlock", "a confirmation (and the code, when the panel or lock needs one). The code is typed each time and is never saved", sw(o.confirm, "secb|confirm")) +
          row("Only admins can disarm and unlock", "other users see the buttons switched off. This hides buttons in Intellect; the real protection is the rights of the user in Home Assistant", sw(o.adminOnly, "secb|adminOnly"))) +
        sec("Entities", all.length + " in the card list", (all.length ? all.slice(0, 120).map((i) => row(E(S[i].attributes.friendly_name || i), E(GL[this._secGroup(i)] + " · " + i), `<div class="the" style="gap:10px"><input type="text" data-secn="${E(i)}" value="${E(o.names[i] || "")}" placeholder="Name on the card" style="width:170px" maxlength="30">${o.extra.includes(i) ? `<button data-s="secxd|${E(i)}" title="Remove">✕</button>` : ""}${sw(!o.hide.includes(i), "sech|" + i)}</div>`)).join("") : '<div class="lbl" style="padding:8px 4px">No alarm panel, lock, door, window or motion sensor found in Home Assistant yet.</div>') +
          row("Add any entity", "lights, switches, shades, cameras, sensors, scenes, a smoke or water sensor: anything. It gets the buttons that fit its type. You can also add entities with ＋ on the card", `<div class="the" style="flex-wrap:wrap"><select data-secd="1" style="width:auto;max-width:170px">${(() => { const dm = {}; Object.keys(S).forEach((i) => { const k = i.split(".")[0]; dm[k] = (dm[k] || 0) + 1; }); return [["", "All types"], ...Object.keys(dm).sort().map((k) => [k, k.replace(/_/g, " ") + " (" + dm[k] + ")"])].map(([v, l]) => `<option value="${v}" ${(this._secDom || "") === v ? "selected" : ""}>${E(l)}</option>`).join(""); })()}</select><input type="text" data-secx="1" list="secx-l" placeholder="Type a name or entity id" autocomplete="off" style="width:230px"><datalist id="secx-l">${this._opts(this._secDom || "")}</datalist></div>`)) +
        sec("Preview", "", `<div style="max-width:560px;padding:4px 2px 8px">${this._secCard()}</div>`);
    } else if (tab === "srooms") {
      const sv = this._svcsAll().filter((k) => k !== "intercom" && k !== "automations" && k !== "camwall" && k !== "clock"), cur = sv.includes(this._sr) ? this._sr : sv[0], rs = (c.rooms || []).filter((r) => r.on !== false), HH = (c.roomHide || {})[cur] || [];
      const cnt = (r) => (isCs(cur) ? this._csItems(r.id, cur).length : this._ents(cur, r.id).length);
      body = !cur ? sec("Service rooms", "", '<div class="lbl" style="padding:6px 4px 12px">No services yet.</div>') :
        sec("Service", "choose a service, then switch off the rooms that do not use it. They disappear from that service's page",
          `<div class="seg" style="flex-wrap:wrap;margin:4px 4px 10px">${sv.map((k) => `<button class="${k === cur ? "on" : ""}" data-s="srsel|${E(k)}">${E(SV[k] ? SV[k].n : k)}</button>`).join("")}</div>`) +
        sec(E(SV[cur] ? SV[cur].n : cur), `${rs.length - rs.filter((r) => HH.includes(r.id)).length} of ${rs.length} rooms shown`,
          rs.map((r) => row(E(r.name), `${cnt(r)} ${cnt(r) === 1 ? "item" : "items"}`, tg(!HH.includes(r.id), `data-s="srt|${E(r.id)}"`))).join("") +
          `<div class="btns"><button data-s="srempty|">Hide rooms with nothing</button><button data-s="srall|">Show all rooms</button></div>`);
    } else if (tab === "rdev") {
      const rs = (c.rooms || []).filter((r) => r.on !== false), H = c.hide || [], cur = rs.find((r) => r.id === this._rd) || rs[0];
      if (!cur) body = sec("Room devices", "", '<div class="lbl" style="padding:6px 4px 12px">No rooms yet. Add rooms in Settings → Rooms.</div>');
      else {
        const all = Object.keys(this._h.states).filter((i) => this._svcOf(i)), inR = all.filter((i) => this._roomOf(i) === cur.id).sort((a, b) => this._nm(a).localeCompare(this._nm(b)));
        const free = all.filter((i) => !this._roomOf(i) || !rs.some((r) => r.id === this._roomOf(i))).sort((a, b) => this._nm(a).localeCompare(this._nm(b))).slice(0, 80);
        const shown = inR.filter((i) => !H.includes(i)).length;
        body = sec("Room", "choose a room, then switch its devices on (shown) or off (hidden for every user)",
          `<div class="seg" style="flex-wrap:wrap;margin:4px 4px 10px">${rs.map((r) => `<button class="${r.id === cur.id ? "on" : ""}" data-s="rdsel|${E(r.id)}">${E(r.name)}</button>`).join("")}</div>`) +
        sec(E(cur.name), `${shown} of ${inR.length} devices shown`,
          (inR.map((id) => row(`${SV[this._svcOf(id)].i} ${E(this._nm(id))}`, `${E(SV[this._svcOf(id)].n)} · ${E(id)}`, tg(!H.includes(id), `data-tog="hide:${E(id)}"`))).join("") || '<div class="lbl" style="padding:6px 4px 12px">No devices in this room yet.</div>') +
          (inR.length ? `<div class="btns"><button data-s="rdall|show">Show all</button><button data-s="rdall|hide">Hide all</button></div>` : "")) +
        (() => {
          const cc = (c.custom[cur.id] || []).map((it, i) => ({ it, i }));
          return cc.length ? sec("Cards in " + E(cur.name), "the cards you added. Show = visible to users. Room tile = also shown in the room page as its own tile",
            cc.map(({ it, i }) => { const st = it.entity && this._h.states[it.entity], nm = it.name || (st && st.attributes.friendly_name) || it.text || it.entity || "Card"; return row(E(nm), `${E(this._csKey(it) === "more" ? "More" : this._csKey(it).slice(3))} · ${E(it.type === "entity" ? it.entity : it.type)}`, `<span class="lbl" style="margin-right:6px">Show</span>${tg(!it.off, `data-cc="vis:${E(cur.id)}:${i}"`)}<span class="lbl" style="margin:0 6px 0 14px">Room tile</span>${tg(!!it.tile, `data-cc="pin:${E(cur.id)}:${i}"`)}`); }).join("")) : "";
        })() +
        (free.length ? sec("Not in any room", "add a device to " + E(cur.name),
          free.map((id) => row(`${SV[this._svcOf(id)].i} ${E(this._nm(id))}`, E(id), `<button class="sbtn" data-s="rdadd|${E(id)}">Add here</button>`)).join("")) : "");
      }
    } else if (tab === "home") {
      const all = this._svcsList(), H = c.svcHide || [];
      body = sec("Home screen", "what the home page shows",
        row("Clock", "the clock tile on the home page", tg(!c.noClock, 'data-s="flag|noClock"')) +
        row("Clock style", "digital numbers or an analog face, for the home clock and the clock saver", `<div class="seg sm">${[["digital", "Digital"], ["analog", "Analog"]].map(([k, n]) => `<button class="${(c.cks === "analog" ? "analog" : "digital") === k ? "on" : ""}" data-s="cks|${k}">${n}</button>`).join("")}</div>`) +
        row("Tile layout", "Dashboard: one tile for each device, small tiles with a switch, a brightness bar for lights, a position bar for shades and a round gauge for climate. Compact tiles: one small tile for each service with its state and one quick button", `<div class="seg sm">${[["dash", "Dashboard"], ["tiles", "Compact tiles"]].map(([k, n]) => `<button class="${this._hmx().style === k ? "on" : ""}" data-s="hmx|mode|${k}">${n}</button>`).join("")}</div>`) +
        (this._hmx().on ? row("Tile columns", "how many tiles sit side by side. Auto fits the screen", `<div class="seg sm">${[[0, "Auto"], [2, "2"], [3, "3"], [4, "4"], [5, "5"], [6, "6"]].map(([k, n]) => `<button class="${this._hmx().cols === k ? "on" : ""}" data-s="hmx|cols|${k}">${n}</button>`).join("")}</div>`) +
        row("Scenes width", "how wide the Scenes tile is, in tiles. Automatic is 2, or 3 with many scenes", `<div class="seg sm">${[[0, "Auto"], [1, "1"], [2, "2"], [3, "3"], [4, "4"], [9, "Full"]].map(([k, n]) => `<button class="${(this._c.scnCols || 0) === k ? "on" : ""}" data-s="scnw|${k}">${n}</button>`).join("")}</div>`) +
        row("Tile size", "the size of every tile", `<div class="seg sm">${[["s", "Small"], ["m", "Medium"], ["l", "Large"]].map(([k, n]) => `<button class="${this._hmx().size === k ? "on" : ""}" data-s="hmx|size|${k}">${n}</button>`).join("")}</div>`) : "") +
        row("Place tiles anywhere", "hold any tile, card or block for 1 second and drop it in any free spot or corner of the home page. Nothing is swapped or pushed. Off: dropping puts it in the place of another item", tg(!(c.hfree && c.hfree.off), 'data-s="hfree|off"')) +
        (!(c.hfree && c.hfree.off) ? row("Tile positions", "put every tile back in its first place", '<button class="sbtn" data-s="hfree|reset">Reset tile positions</button>') : "") +
        row("Home page layout", "everyone can drag every item (clock, weather, greeting, scenes, tiles, cards): hold for 1 second. What you arrange here is the layout everyone starts with", '<button class="sbtn" data-s="hbreset|">Reset the shared layout</button>') +
        row("Weather line", "temperature, condition and sunset", tg(!c.noWeather, 'data-s="flag|noWeather"')) +
        row("Scenes", "the scene buttons", tg(!c.noScenes, 'data-s="flag|noScenes"')) +
        row("Rooms tab", "the page with the list of rooms", tg(!c.noRooms, 'data-s="flag|noRooms"'))) +
      sec("Screen for everyone", "the shared setting. Each person can still choose their own in Background", scrRows({ ...this._scr0() }, "data-s")) +
      sec("Services", "show or hide a tile on the home page and its tab in the bottom bar",
        all.map((k) => row(`${SV[k].i} ${E(SV[k].n)}`, H.includes(k) ? "hidden" : "shown", tg(!H.includes(k), `data-s="svcvis|${E(k)}"`))).join(""));
    } else if (tab === "tiles") {
      const keys = ["security", "cameras", "lights", "climate", "media", "shades"].filter((k) => this._ents(k).length);
      body = `<div class="lbl" style="margin:0 4px 14px">Choose which devices appear on each home tile, and below which devices show on the home page. Every chosen camera becomes its own tile. Until you change a tile it stays automatic.</div>` +
        (keys.map((k) => {
          const all = this._ents(k).slice(0, 150), sel = new Set(this._tileIds(k)), explicit = Array.isArray((c.tiles || {})[k]);
          return sec(`${E(SV[k].n)} tile`, explicit ? `${sel.size} chosen` : "automatic",
            all.map((id) => { const r = this._rooms().find((x) => x.id === this._roomOf(id)); return row(E(this._nm(id)), `${E(r ? r.name + " · " : "")}${E(id)}`, tg(sel.has(id), `data-s="tile|${k}|${E(id)}"`)); }).join("") +
            (explicit ? `<div class="btns"><button data-s="tileauto|${k}">Back to automatic</button></div>` : ""));
        }).join("") || sec("Tiles", "", '<div class="lbl">No devices found yet.</div>')) + (() => {
          const all = this._devOrder(this._devList()), q = (this._dflt || "").toLowerCase(), nH = all.filter((d) => this._devCfg(d).home).length;
          const shown = all.filter((d) => !q || this._devName(d).toLowerCase().includes(q) || d.name.toLowerCase().includes(q) || d.ids.some((i) => i.includes(q))).slice(0, 500), rooms = this._rooms();
          return sec("Show or hide devices", `${nH} of ${all.length} shown on the home page`,
            `<div class="lbl" style="padding:2px 4px 10px">Every device of Home Assistant and every KNX device of the KNX devices tab is listed here. Switch a device on to show it on the home page, under Devices. Off keeps it away from the home page. It still shows in its room.</div>` +
            row("Search", "filter by name or entity id", `<input type="text" data-dfilter value="${E(this._dflt || "")}" placeholder="light.kitchen">`) +
            `<div class="btns" style="margin:2px 0 8px"><button data-s="devbulk|home|1">Show all</button><button data-s="devbulk|home|0">Hide all</button></div>` +
            (shown.map((d) => { const r = rooms.find((x) => x.id === d.room), sv = this._svcOf(d.main), S = d.kd ? this._kdIcon(d.kd.kind) : sv ? SV[sv] : DEVS;
              return row(`${S.i} ${E(this._devName(d))}`, E([r ? r.name : "", d.kd ? this._kdGroup(d.kd.kind)[0] : this._devType(d)[1]].filter(Boolean).join(" · ")), tg(this._devCfg(d).home, `data-s="devcard|${E(d.key)}|home"`)); }).join("") || '<div class="lbl" style="padding:6px 4px 12px">No device found.</div>') +
            (all.length > shown.length && !q ? `<div class="lbl" style="padding:8px 4px 0">The first ${shown.length} are shown. Search to find the others.</div>` : ""));
        })();
    } else if (tab === "grp") {
      const o = this._grpOpts(), G = this._grpGroups();
      body = sec("Group control", "a tile on the Home page for each group, with buttons to switch on, switch off, open or close everything in it at once, and what is on or open right now",
        row("Show on the Home page", "the group tiles, on the computer and on the phone", tg(o.on, 'data-s="grp|on"'))) +
      sec("Groups", "each group is one kind of load with the devices you choose. Make as many as you need, for example Garden lights, Upstairs lights, Living room shades",
        `<div class="btns" style="margin:2px 0 12px"><button data-s="gpadd|1">＋ Add group</button></div>` +
        (G.length ? G.map((g, i) => { const T0 = this._grpTypes().find((t) => t[0] === g.type), r = this._grpInfo(g), all = this._grpInfo({ type: g.type, all: true });
          return row(`${T0[2]} ${E(g.name)}`, E(T0[1] + " · " + (g.all ? "all devices (" + r.n + " now)" : r.n + " of " + all.n + " devices") + (r.kd.length ? ", " + r.kd.length + " from KNX" : "")), `<div class="btns" style="margin:0;justify-content:flex-end"><button data-s="gpmv|${E(g.id)}|-1" ${i ? "" : "disabled"} title="Move up">▲</button><button data-s="gpmv|${E(g.id)}|1" ${i < G.length - 1 ? "" : "disabled"} title="Move down">▼</button><button data-s="gpedit|${E(g.id)}">Edit</button><button data-s="gpdel|${E(g.id)}">Delete</button></div>`); }).join("")
          : '<div class="lbl" style="padding:6px 4px 12px">No group yet. Press Add group.</div>')) +
      `<div class="lbl" style="margin:0 4px 14px">Each group is one tile on the Home page, next to the other tiles, with its own buttons and what is on or open now. Tap the name of a lighting, switch, fan or climate tile to switch the whole group. Lighting, switches, fans and climate have All on and All off. Shades have Open all, Stop and Close all. Locks only have Lock all, so nothing is ever unlocked from here. Media has Pause all and Turn all off. Devices that are unavailable are skipped. KNX devices you added are included. A group with no devices left is hidden.</div>`;
    } else if (tab === "wall") {
      const w = this._wallCfg(), all = this._wallAll(), chosen = w.ids.filter((i) => all.includes(i)), H = c.svcHide || [], shown = this._wallCams().length;
      const camRow = (id, on, pos) => row(E(this._nm(id)), E(id), `${on ? `<button class="ib2" data-s="wall|up|${E(id)}" ${pos === 0 ? "disabled" : ""}>▲</button><button class="ib2" data-s="wall|dn|${E(id)}" ${pos === chosen.length - 1 ? "disabled" : ""}>▼</button>` : ""}${tg(on, `data-s="wall|cam|${E(id)}"`)}`);
      body = sec("Camera wall", "one dedicated screen that shows many cameras at once",
        row("Cameras on the screen", "1 to 32. The tiles are laid out to fill the screen for this number", `<select data-wn="1">${Array.from({ length: 32 }, (_, i) => i + 1).map((n) => `<option value="${n}" ${n === w.n ? "selected" : ""}>${n}</option>`).join("")}</select>`) +
        row("Show in the bottom bar", "switch off to hide the page for everyone", tg(!H.includes("camwall"), 'data-s="svcvis|camwall"')) +
        row("Live video", "every camera plays live. Off = pictures that refresh as fast as the camera answers", tg(w.live, 'data-s="wall|live"')) +
        row("Most cameras live at once", "All is best. Choose a number if the screen or Home Assistant is too slow. The other cameras then show fast pictures", `<div class="seg sm" style="flex-wrap:wrap">${[[0, "All"], [4, "4"], [8, "8"], [12, "12"], [16, "16"]].map(([k, n]) => `<button class="${w.max === k ? "on" : ""}" data-s="wall|max|${k}">${n}</button>`).join("")}</div>`) +
        row("Camera names", "write the name on each tile", tg(w.names, 'data-s="wall|names"')) +
        row("Video player", "Smooth uses the Home Assistant player (WebRTC or HLS) for live video, and falls back by itself if a camera cannot do it. Applies to every camera", `<div class="seg">${[["auto", "Smooth"], ["std", "Standard"]].map(([k, n]) => `<button class="${(c.eng || "auto") === k ? "on" : ""}" data-s="eng|${k}">${n}</button>`).join("")}</div>`)) +
      sec("Cameras", `${chosen.length ? chosen.length + " chosen" : "automatic: the first " + w.n} · ${shown} on the screen`,
        (all.length ? chosen.map((id, i) => camRow(id, true, i)).join("") + all.filter((i) => !chosen.includes(i)).map((id) => camRow(id, false, -1)).join("") : '<div class="lbl" style="padding:6px 4px 12px">No cameras found in Home Assistant.</div>') +
        `<div class="lbl" style="padding:8px 4px 4px">Switch on the cameras you want, in the order you want. If none are chosen, the first cameras are shown automatically. Only as many as the number above are shown.</div>` +
        (chosen.length ? '<div class="btns"><button data-s="wall|auto">Back to automatic</button></div>' : ""));
    } else if (tab === "intercom") {
      const L = this._ics(), yes = (x, t) => (x ? t : "");
      body = sec("Intercoms", "every intercom has its own page (Intercom in the menu) and can also be a tile on the Home page. Press Add, set it up in the popup, then Save. Press an intercom to change it",
        `<div class="btns" style="margin:2px 0 12px"><button data-s="icadd|1">＋ Add intercom</button></div>` +
        (L.length ? L.map((x, i) => row(E(this._icName(x)), E([x.camera ? "live camera" : x.image ? "door snapshot" : "", yes(x.door && x.door.a, "unlock"), yes(x.audio && x.audio.a, "audio call"), yes(this._icG2Ok(x), "two-way talk"), yes(this._icFull(x) && !x.noHome, "full tile on Home")].filter(Boolean).join(" · ") || "not set up yet"),
          `<div class="btns" style="margin:0;justify-content:flex-end;align-items:center"><span class="ss" style="margin-right:2px">Home</span>${tg(!x.noHome, `data-s="ichome|${i}"`)}<button data-s="icmv|${i}|-1" ${i ? "" : "disabled"} title="Move up">▲</button><button data-s="icmv|${i}|1" ${i < L.length - 1 ? "" : "disabled"} title="Move down">▼</button><button data-s="icedit|${i}">Edit</button><button data-s="icdel|${i}">Delete</button></div>`)).join("") : '<div class="lbl" style="padding:6px 4px 12px">No intercom yet. Press Add intercom.</div>')) +
        `<div class="lbl" style="margin:0 4px 14px">The switch “Home” shows or hides the intercom on the Home page. It always stays on the Intercom page. In the popup you can also make it a big tile on the Home page with the picture and all buttons.</div>`;
    } else if (tab === "updates") {
      this._upLoad();
      const U = this._up, H = U && U.hacs, cfgOn = (k) => c[k] !== false, btn = (a, t, off, pri) => `<button class="${pri ? "pri" : ""}" data-um="upd|${a}" ${off || this._upBusy ? "disabled" : ""}>${t}</button>`;
      const avail = !!(H && H.state === "on"), pend = !!(U && U.pending);
      const line = !U ? "Loading…" : U.error ? "Could not read the update status." : pend ? `Version ${E(U.disk)} is installed. Home Assistant must restart to run it.` : avail ? `A new version ${E(H.latest || "")} is available.` : H ? "Intellect is up to date." : "HACS was not found, so new versions cannot be installed automatically.";
      body = sec("Intellect version", "", row("Running now", "", `<b>v${E(VER)}</b>`) +
        (U && U.disk && U.disk !== VER ? row("Installed on disk", "waiting for a restart", `<b>v${E(U.disk)}</b>`) : "") +
        (H && H.latest ? row("Latest in HACS", H.release_url ? `<a href="${E(H.release_url)}" target="_blank" rel="noopener" style="color:var(--ac)">release notes</a>` : "", `<b>v${E(String(H.latest).replace(/^v/, ""))}</b>`) : "") +
        `<div class="lbl" style="padding:8px 4px 4px">${line}</div>${this._upMsg ? `<div class="lbl" style="padding:2px 4px 8px;color:var(--ac)">${E(this._upMsg)}</div>` : ""}${U && U.last_error ? `<div class="lbl" style="padding:2px 4px 8px;color:var(--bad)">${E(U.last_error)}</div>` : ""}` +
        `<div class="btns">${btn("check", "Check now")}${btn("install", "Update now", !avail, avail)}${btn("restart", "Restart Home Assistant", false, pend)}</div>`) +
      sec("Automatic", "everything below happens by itself; switch a step off to keep control",
        row("Install new versions", "when HACS finds a new Intellect release, install it without asking", tg(cfgOn("upInstall"), 'data-um="upflag|install"')) +
        row("Restart Home Assistant", "restart automatically after an update has been installed (about a minute later)", tg(cfgOn("upRestart"), 'data-um="upflag|restart"')) +
        row("Reload open screens", "always on: every open Intellect screen reloads itself after the restart", '<b>On</b>')) +
      sec("How it works", "", '<div class="lbl" style="padding:6px 4px 12px">You publish the new version on GitHub (a release is created automatically when the version number changes). HACS notices it within about two hours; <b>Check now</b> asks HACS right away. Intellect then installs it, restarts Home Assistant and every open screen reloads itself. The two switches are saved right away.</div>');
    } else if (tab === "panels") {
      if ((!this._pl || Date.now() - (this._plAt || 0) > 30e3) && !this._plBusy) { this._plBusy = true; this._plAt = Date.now(); this._plLoad().then(() => { this._plBusy = false; }); }
      clearTimeout(this._plT); this._plT = setTimeout(() => { if (this._v.p === "settings" && this._v.tab === "panels") this._plLoad(); }, 31e3);
      const P = this._pl || {}, L = P.panels || [], T = P.tablets || [], po = P.portal || {};
      const ago = (s) => s >= 999999 ? "never" : s < 90 ? "just now" : s < 3600 ? `${Math.round(s / 60)} min ago` : s < 172800 ? `${Math.round(s / 3600)} h ago` : `${Math.round(s / 86400)} days ago`;
      const ST = { online: ["Online", "ok"], error: ["Problem on the screen", "w"], background: ["Intellect is behind another app", "w"], offline: ["Offline", "b"] };
      const APP = { quinteca: "Quinteca app", companion: "Home Assistant Companion app", "": "Web browser" };
      const B = (p, cmd, label) => (p.caps || []).includes(cmd) ? `<button class="sbtn" data-s="pl|cmd:${E(p.id)}:${cmd}">${label}</button>` : "";
      const card = (p) => {
        const [st, cl] = ST[p.status] || [p.status, ""];
        const info = [`last seen ${ago(p.ago)}`, p.ver && "Intellect " + p.ver, p.battery != null && `battery ${p.battery}%${p.charging === true ? " (charging)" : p.charging === false ? " (not charging)" : ""}`, p.heals && `${p.heals} self-heal${p.heals === 1 ? "" : "s"} this outage`, p.frozen && "the page is frozen", p.ss && "screensaver on"].filter(Boolean).join(" · ");
        const sel = p.app === "companion" ? row("Companion app", "the tablet's Home Assistant app on this panel; Home Assistant sends it the commands", `<select data-pll="${E(p.id)}"><option value="">Not linked</option>${T.map((t) => `<option value="${E(t)}" ${t === p.notify ? "selected" : ""}>${E(t.replace(/^mobile_app_/, "").replace(/_/g, " "))}</option>`).join("")}</select>`) : "";
        const btns = [B(p, "wake", "Wake"), B(p, "show", "Show Intellect"), B(p, "reload", "Reload"), B(p, "restart", "Restart app"), B(p, "apply", "Apply wall settings")].join("");
        const br = (p.caps || []).includes("brightness") ? row("Brightness", "screen brightness of the panel", `<div style="display:flex;gap:8px;align-items:center"><input type="range" min="0" max="100" value="100" data-plb="${E(p.id)}"><button class="sbtn" data-s="pl|cmd:${E(p.id)}:brightness">Set</button></div>`) : "";
        const msg = this._plStatus(p);
        return sec(`<span class="pldot ${cl}"></span>${E(p.name)}`, `${st} · ${E(APP[p.app] || APP[""])}`,
          `<div class="lbl" style="padding:2px 4px 8px">${E(info)}</div>` + (p.why && p.status !== "online" ? `<div class="lbl" style="padding:0 4px 8px;color:#f2b856">Cannot be woken: ${E(p.why)}</div>` : "") +
          sel + (btns ? row("Control", "wake the screen and bring Intellect to the front, or reload the page", `<div style="display:flex;gap:8px;flex-wrap:wrap">${btns}</div>`) : "") + br +
          (msg ? `<div class="lbl" style="padding:4px 4px 8px">${E(msg)}</div>` : "") +
          row("Name", "also the name of the Home Assistant device", `<input type="text" data-plr="${E(p.id)}" value="${E(p.name)}" maxlength="40">`) +
          row("Forget", "remove this panel and its Home Assistant device", `<button class="sbtn" data-s="pl|forget:${E(p.id)}">${this._plSure === p.id ? "Press again to remove" : "Forget"}</button>`));
      };
      const guide = (h, l) => `<div class="lbl" style="padding:6px 4px 4px"><b>${h}</b></div><div class="lbl" style="padding:0 4px 12px;line-height:1.6">${l.map((x, i) => `${i + 1}. ${x}`).join("<br>")}</div>`;
      body = (P.error ? sec("Wall panels", "", `<div class="lbl" style="padding:6px 4px 12px">${E(P.error)}</div>`) : "") +
        (!this._pl ? sec("Wall panels", "loading…", "") : !L.length ? sec("Wall panels", "none yet", '<div class="lbl" style="padding:6px 4px 12px">A wall screen shows up here once it has a <b>panel name</b>. Give it one in Settings, General, This device, or open Intellect on it with <b>/intellect?panel=Kitchen</b>. Phones should have no panel name. It appears here within a minute. Every panel also becomes a Home Assistant device with a connectivity sensor, battery and last seen.</div>') : L.map(card).join("")) +
        sec("Quinteca alerts", po.status ? `portal: ${E(po.status)}${po.last != null ? " · sent " + ago(po.last) : ""}` : "send panel health to the Quinteca portal",
          row("Site code", "the client code, e.g. 222DAVI", `<input type="text" data-pls value="${E(po.site || "")}" placeholder="222DAVI" autocomplete="off">`) +
          row("Portal key", po.key ? "a key is saved; paste a new one to replace it" : "from the portal: Infrastructure, client, Wall panels, Create key", `<input type="password" data-plk value="" placeholder="${po.key ? "•••••• (saved)" : "paste the key"}" autocomplete="new-password">`) +
          `<div class="btns"><button class="pri" data-s="pl|save:">Save</button><button data-s="pl|report:">Send now</button><button data-s="pl|refresh:">Refresh</button>${po.key ? '<button data-s="pl|clear:">Remove key</button>' : ""}</div>`) +
        sec("Set up a panel", "once per wall screen",
          guide("Quinteca app", ["Install the Quinteca app and sign in with a normal (non-admin) Home Assistant user.", "Open Intellect in it. The app opens <b>/intellect?panel=Kitchen&amp;app=quinteca</b> so the screen gets its name.", "Allow the app to run in the background and to show over other apps; the app asks for it."]) +
          guide("Home Assistant Companion app", ["Sign in with a normal (non-admin) user. Settings, Companion app, Servers: <b>Persistent connection: Always</b> (the Minimal version has only this way, and it is always on).", "Android Settings, Apps, Home Assistant: battery <b>Unrestricted</b>, and allow <b>Display over other apps</b>.", "Make the screen stay on: Android Settings, Display, and press <b>Apply wall settings</b> here once the tablet is linked.", "Open <b>/intellect?panel=Kitchen</b> in the app (or set the panel name in Settings, General, This device), then choose the tablet under <b>Companion app</b> above.", "Samsung tablets: Settings, Lock screen, Screen lock type, None; Battery, Background usage limits, Never sleeping apps, add Home Assistant. In the app, Manage sensors: turn on Battery level and Battery state."]) +
          '<div class="lbl" style="padding:0 4px 12px">The Companion app has no command to restart itself; that button only exists for the Quinteca app. An iPad cannot be woken remotely: set Auto-Lock to Never and keep it on power.</div>');
    } else if (tab === "access") {
      this._loadUsers();
      const U = this._normUsers(), sel = new Set(c.lockUsers || []);
      body = sec("Intellect as the home of your users", "applies to normal (non-admin) users; admins are never affected",
        row("Open Intellect first", "after signing in, normal users land on Intellect instead of the default Home Assistant page", tg(!!c.dflt || !!c.lock, 'data-s="flag|dflt"')) +
        row("Lock to Intellect", "hide the Home Assistant sidebar and send users back to Intellect when they try to open any other page", tg(!!c.lock, 'data-s="flag|lock"'))) +
      sec("Who is locked", sel.size ? `${sel.size} chosen user${sel.size === 1 ? "" : "s"}` : "all normal users",
        (U.length ? U.map((x) => row(E(x.name), sel.size ? "" : "locked, because no one is chosen", tg(sel.has(x.id), `data-s="lockuser|${E(x.id)}"`))).join("") : `<div class="lbl" style="padding:6px 4px 12px">${this._usersBusy ? "Loading users…" : "No normal users found."}</div>`) +
        '<div class="lbl" style="padding:8px 4px 4px">Switch on specific users to lock only them. With none switched on, every normal user is locked.</div>') +
      (this._admin() ? sec("Good to know", "", '<div class="lbl" style="padding:6px 4px 12px">This hides and redirects the screens of Home Assistant for these users. It is not a security wall: for real limits keep their accounts non-admin. Pressing Close or Save here does not change what you (an admin) see.</div>') : "");
    } else if (tab === "users") {
      this._loadUsers();
      const isA = this._admin(), U = (this._ua || []).filter((x) => isA || !x.is_admin), P = c.perms || {}, me = this._h.user && this._h.user.id, busy = !!this._ubusy, mg = c.manager || "";
      const um = (a, v) => `data-um="${a}|${v}"`;
      const sum = (id) => { const p = P[id]; if (!p) return "everything"; const a = (p.svcOff || []).length, b = (p.roomOff || []).length, d = (p.devOff || []).length; return [a ? `${a} service${a === 1 ? "" : "s"} off` : "", b ? `${b} room${b === 1 ? "" : "s"} off` : "", d ? `${d} device${d === 1 ? "" : "s"} off` : ""].filter(Boolean).join(" · ") || "everything"; };
      const one = (x) => {
        const adm2 = !!x.is_admin, self = x.id === me, open = this._pu === x.id && !adm2 && !self;
        let h = row(E(x.name) + (adm2 ? " · Admin" : x.id === mg ? " · Intellect admin" : ""), adm2 ? "full access" : self ? "you · you add users and set their limits" : `can use: ${sum(x.id)}`,
          adm2 || self ? "" : `<button class="sbtn" ${um("usel", E(x.id))}>${open ? "Close" : "Limits"}</button>${x.id === mg ? "" : `<button class="ib2" ${um("udel", E(x.id))} title="Remove user">✕</button>`}`);
        if (open) {
          const p = P[x.id] || {}, so = p.svcOff || [], ro = p.roomOff || [], dof = new Set(p.devOff || []), rs = (c.rooms || []).filter((r) => r.on !== false && this._rmOk(r.id)), ks = [...this._svcsList(), "rooms"].filter((k, i, a) => a.indexOf(k) === i && (k === "rooms" || this._svOk(k))), dq = (this._dflt || "").toLowerCase(), GD = {};
          this._limDevs().filter((d) => !dq || d.id.toLowerCase().includes(dq) || (d.name || this._nm(d.id)).toLowerCase().includes(dq)).forEach((d) => { (GD[d.k] = GD[d.k] || { n: d.n, l: [] }).l.push(d); });
          h += `<div class="ulim">` +
            `<div class="lbl" style="padding:8px 4px 2px">Services ${E(x.name)} can use · switched off = hidden</div>` +
            ks.map((k) => row(E(k === "rooms" ? "Rooms page" : SV[k] ? SV[k].n : k), "", tg(!so.includes(k), um("usvc", E(x.id) + "|" + E(k))))).join("") +
            `<div class="lbl" style="padding:10px 4px 2px">Rooms ${E(x.name)} can see · switched off = hidden, with their devices</div>` +
            (rs.map((r) => row(E(r.name), "", tg(!ro.includes(r.id), um("urm", E(x.id) + "|" + E(r.id))))).join("") || '<div class="lbl" style="padding:6px 4px">No rooms yet.</div>') +
            `<div class="lbl" style="padding:12px 4px 2px">Devices ${E(x.name)} can use · switched off = hidden</div>` +
            row("Search", "filter by name", `<input type="text" data-dfilter value="${E(this._dflt || "")}" placeholder="light.kitchen">`) +
            (Object.keys(GD).sort((a, b) => GD[a].n.localeCompare(GD[b].n)).map((k) => { const g = GD[k], all = g.l.every((d) => !dof.has(d.id)); return `<div class="lbl" style="padding:10px 4px 4px;display:flex;align-items:center;gap:10px"><b style="flex:1">${E(g.n)} (${g.l.length})</b><button class="ib2" ${um("udevcat", E(x.id) + "|" + E(k))} style="width:auto;padding:0 12px">${all ? "All off" : "All on"}</button></div>` + g.l.slice(0, 120).map((d) => row(E(d.name || this._nm(d.id)), E(d.id), tg(!dof.has(d.id), um("udev", E(x.id) + "|" + E(d.id))))).join("") + (g.l.length > 120 ? '<div class="lbl" style="padding:4px 4px 8px">The first 120 are shown. Search to find the others.</div>' : ""); }).join("") || '<div class="lbl" style="padding:6px 4px">No devices to choose from yet.</div>') +
            (P[x.id] ? `<div class="btns"><button ${um("ureset", E(x.id))}>Give full access again</button></div>` : "") + `</div>`;
        }
        return h;
      };
      body = (isA ? sec("Intellect admin", "one person you trust: a normal user who can also add users and choose their services, rooms and devices",
        (this._normUsers().map((x) => row(E(x.name), x.id === mg ? "Intellect admin" : "", tg(x.id === mg, um("mgr", E(x.id))))).join("") || `<div class="lbl" style="padding:6px 4px 12px">${this._usersBusy ? "Loading users…" : "Add a user below first."}</div>`) +
        '<div class="lbl" style="padding:8px 4px 4px">Only one person can be the Intellect admin. Switch the person off again to have none. They can use everything you allow them, plus this Users tab. Users they add start with the same access they have, and they can never give a user more than they have themselves. They cannot become a Home Assistant admin.</div>') : "") +
      sec("People", isA ? "admins can use everything; for the others choose what they may use" : "choose what each person may use. Changes are saved right away",
        (U.length ? U.map(one).join("") : `<div class="lbl" style="padding:6px 4px 12px">${this._usersBusy ? "Loading users…" : "No users found."}</div>`)) +
      sec("Add a user", "creates a normal Home Assistant account (not an admin)",
        row("Name", "shown on the home page", '<input type="text" data-nu="name" placeholder="Anna" autocomplete="off">') +
        row("Login name", "letters and numbers", '<input type="text" data-nu="user" placeholder="anna" autocomplete="off" autocapitalize="none">') +
        row("Password", "at least 8 characters", '<input type="password" data-nu="pass" autocomplete="new-password">') +
        `<div class="btns"><button class="pri" ${um("unew", "")} ${busy ? "disabled" : ""}>${busy ? "Adding…" : "＋ Add user"}</button></div>`) +
      (this._admin() ? sec("Good to know", "", '<div class="lbl" style="padding:6px 4px 12px">New users start with the same access as the person who adds them. Limits hide services, rooms and single devices inside Intellect. It is not a security wall: a user could still open Home Assistant itself, so also switch on <b>Lock to Intellect</b> in the Access tab (admin). Limits apply to normal users only.</div>') : "");
    } else if (tab === "autos") {
      const all = Object.keys(this._h.states).filter((i) => /^(automation|script)\./.test(i)).sort((a, b) => this._nm(a).localeCompare(this._nm(b))).slice(0, 300), sel = new Set(c.autos || []);
      body = sec("Automations", `choose the automations and scripts that appear on the home page and in the Automations tab (${sel.size} chosen). Users can switch an automation on or off and run it with ▶`,
        row("Create an automation", "build a new Home Assistant automation here: when, only if, do", `<button class="pri" data-ab="open" style="flex:none;padding:9px 16px">＋ New automation</button>`) + (all.map((id) => row(E(this._nm(id)), E(id), tg(sel.has(id), `data-s="auto|${E(id)}"`))).join("") || '<div class="lbl" style="padding:6px 4px 12px">No automations or scripts found in Home Assistant.</div>') +
        (sel.size ? '<div class="btns"><button data-s="autoclear|">Clear all</button></div>' : ""));
    } else if (tab === "sched") {
      if (!this._schl || (!this._auBusy && Date.now() - this._schl.at > 30000)) this._auLoad();
      const L = (this._schl && this._schl.items) || [], DN = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      body = (adm ? sec("Who can make schedules", "admins and the Intellect manager always can", row("Allow all users", "every user can add, change and run schedules. A user can only pick devices that user is allowed to use", tg(!!c.schedAll, `data-s="adv|sched|${c.schedAll ? 0 : 1}"`))) : "") +
        sec("Schedules", "devices are switched at a set time of day by Home Assistant itself, so it works with no panel open. The time is the clock of your home" + ((this._h.config && this._h.config.time_zone) ? " (" + E(this._h.config.time_zone) + ")" : "") + ". If Home Assistant is off at that minute, that run is skipped",
          (!this._schl ? '<div class="lbl" style="padding:6px 4px 12px">Loading…</div>' : this._schl.err ? `<div class="lbl" style="padding:6px 4px 12px">${E(this._schl.err)}</div>` : L.map((a) => {
            const dd = !a.days || !a.days.length ? "every day" : a.days.map((n) => DN[n]).join(" "), lr = a.last ? ` · last run ${E(a.last.at)}${a.last.fail ? ` · ${a.last.fail} of ${a.last.ok + a.last.fail} failed${a.last.why ? " (" + E(a.last.why) + ")" : ""}` : " · done"}` : "";
            return row(E(a.name), `${E(a.time)} · ${dd}${a.once ? " · once" : ""} · ${a.items.length} device${a.items.length === 1 ? "" : "s"}${a.by ? " · by " + E(a.by) : ""}${lr}`, `<button class="sbtn" data-au="run|${E(a.id)}">Run now</button><button class="sbtn" data-au="edit|${E(a.id)}">Edit</button>${tg(a.on, `data-au="on|${E(a.id)}"`)}<button class="${this._auDel === a.id ? "sbtn" : "ib2"}" data-au="del|${E(a.id)}">${this._auDel === a.id ? "Delete?" : "✕"}</button>`);
          }).join("") || '<div class="lbl" style="padding:6px 4px 12px">No schedules yet.</div>') +
          '<div class="btns"><button class="pri" data-au="new|">＋ New schedule</button></div>');
    } else if (tab === "scenes") {
      const mine = this._myScenes().filter((x) => (adm || x.sc === "l") && this._sceneOk(x)), has = Object.keys(this._h.states).filter((i) => i.startsWith("scene.")).slice(0, 60), hid = c.hide || [];
      body = sec("Scenes", "set your devices the way you want, then add the scene here. It shows on the home page, and on the room's page if you choose a room. Update re-saves the current state",
        (mine.map((x) => row(E(x.name), `${(x.items || []).length} devices${x.room && this._rooms().find((r) => r.id === x.room) ? " · " + this._rooms().find((r) => r.id === x.room).name : ""} · ${x.sc === "s" ? "everyone" : "your login, on all your devices"}`, `<button class="sbtn" data-sc="re|${E(x.sc + ":" + x.id)}">Update</button><button class="ib2" data-sc="del|${E(x.sc + ":" + x.id)}">✕</button>`)).join("") || '<div class="lbl" style="padding:6px 4px 12px">No scenes yet.</div>') +
        '<div class="btns"><button class="pri" data-sc="new|">＋ New scene</button></div>') +
        (has.length && adm ? sec("Home Assistant scenes", "choose which are shown on the home page", has.map((id) => row(E(this._nm(id)), E(id), tg(!hid.includes(id), `data-tog="hide:${E(id)}"`))).join("")) : "");
    } else {
      const items = Object.entries(c.custom).flatMap(([pl, arr]) => arr.map((it, i) => ({ pl, it, i })));
      body = sec("Cards", "custom cards you added", (items.map(({ pl, it, i }) => {
        const room = pl === "home" ? "Home page" : pl === "security" ? "Security page" : (c.rooms.find((r) => r.id === pl) || { name: pl }).name, k = this._csKey(it);
        const st = this._h.states[it.entity], nm = it.name || (it.type === "lovelace" ? (it.config && it.config.type) || "Lovelace card" : it.text) || (st && st.attributes.friendly_name) || it.entity;
        return row(E(nm), `${E(room)} · ${pl === "home" || pl === "security" ? "My cards" : k === "more" ? "More" : E(k.slice(3))} · ${it.type}`, (!this._csRoom(pl) ? "" : `<span class="lbl" style="margin-right:6px">Room tile</span>${tg(!!it.tile, `data-cc="pin:${pl}:${i}"`)}`) + `<button class="ib2" data-cc="del:${pl}:${i}">✕</button>`);
      }).join("") || '<div class="lbl" style="padding:6px 4px 12px">No custom cards yet.</div>') + `<div class="btns"><button class="pri" data-cc="open:home">＋ Add card (home page or a room)</button></div>`);
    }
    const tabsHtml = tabs.map(([id, t, sub]) => `<button class="sti ${tab === id ? "act" : ""}" data-go='${JSON.stringify({ p: "settings", tab: id })}'>${SET_I[id]}<span><b>${t}</b><small>${sub}</small></span></button>`).join("");
    return `${this._top(false)}<div class="sbar"><div><h1>Settings</h1><div class="sub">${adm ? `Stored on the server for every user · Intellect v${VER} · ${this._rn || 0} screen updates` : "Saved on this device only"}</div></div><div class="sbtns">${adm ? `<button class="sbtn ${this._dirty ? "pri2" : ""}" data-s="save|">Save</button><button class="sbtn" data-s="reset|">Reset everything</button><button class="sbtn" data-out="1">Sign out</button><button class="sbtn" data-s="close|">Close</button>` : `<button class="sbtn" data-out="1">Sign out</button><button class="sbtn" data-go='{"p":"home"}'>Close</button>`}</div></div><div class="sg"><div class="snav">${tabsHtml}</div><div>${body}</div></div>`;
  }

  /* ---------- render ---------- */
  _draw(force) {
    this._bkSync();
    if (!this._h || !this._loaded || this._mv || this._hold) return;
    this._applyTs(); this._syncSv(); this._titles();
    const ae = this.shadowRoot.activeElement;
    if (!force && (this._drag || (ae && ["INPUT", "SELECT"].includes(ae.tagName)))) return;
    if (this._v.p === "intercom" && !this._icOn()) this._v = { p: "home" };
    if (this._v.p === "h3edit" && !this._admin()) this._v = { p: "home" };
    if (this._perm()) { const v = this._v; if ((["cameras", "security", "intercom", "automations", "camwall", "house"].includes(v.p) && !this._svOk(v.p)) || (v.p === "rooms" && v.svc && !this._svOk(v.svc)) || (v.p === "room" && !this._svOk("rooms"))) this._v = { p: "home" }; }
    const c = this._c;
    this._track = new Set(Object.keys(this._h.states).filter((i) => this._svcOf(i) || i.startsWith("scene.") || i.startsWith("weather.") || i === "sun.sun"));
    Object.values(c.custom).flat().forEach((x) => x.entity && this._track.add(x.entity));
    this._ics().forEach((ic) => [ic.camera, ic.bell].forEach((i) => i && this._track.add(i)));
    (c.autos || []).forEach((i) => this._track.add(i));
    this._myScenes().forEach((x) => (x.items || []).forEach((y) => this._track.add(y.e)));
    this._seen = {}; this._track.forEach((i) => (this._seen[i] = this._h.states[i]));
    this._n = Object.keys(this._h.states).length;
    const ringer = this._icList().find((x) => this._ringing(x)), ring = !!ringer;
    if (ringer && (!this._ringPrev || this._ringPrev !== ringer.id) && ringer.auto && ringer.camera && !this._cam && this._h.states[ringer.camera]) this._cam = ringer.camera;
    this._ringPrev = ringer ? ringer.id : null;
    const p = this._v.p, V = this._v;
    if (this._cam && !(this._h.states[this._cam] && this._h.states[this._cam].attributes.entity_picture)) this._cam = null;
    const pages = [["home", p === "home", `data-go='{"p":"home"}'`, HOME_I, "Home", "#e8c98f"]];
    if (!(c.noRooms || !this._rooms().length)) pages.push(["room", p === "room", `data-go='{"p":"room"}'`, ICONS.door, "Rooms", "#7dd3fc"]);
    this._svcs().forEach((s) => pages.push([s, (p === "rooms" && V.svc === s) || p === s, this._tileGo(s), SV[s].i, SV[s].n, SV[s].c]));
    this._pgs = pages;
    this._roomBg = "";
    let body = p === "home" ? this._addHint() + this._home() : p === "rooms" ? this._roomsPage() : p === "room" ? this._areaPage() : p === "cameras" ? this._list("cameras") : p === "security" ? this._secPage() : p === "intercom" ? this._icPage() : p === "automations" ? this._autoPage() : p === "camwall" ? this._wallPage() : p === "house" ? this._housePage() : p === "h3edit" ? this._h3editPage() : this._settings();
    if (p !== "home" && p !== "room" && p !== "house" && p !== "h3edit") body = `<div class="page${p === "camwall" ? " wallpage" : ""}">${body}</div>`;
    if ((this._roomBg || "") !== (this._rbgOn || "")) {
      this._rbgOn = this._roomBg || "";
      this._applyBg();
    }
    const tab = (cls, go, ico, t, col) => `<button class="t ${cls}" data-c="${col}" style="--c:${col}" ${go}>${ico}<span>${t}</span></button>`;
    const phone = this.getAttribute("data-dev") === "phone";
    let tabs = "", more = "", pbar = "";
    if (phone) {
      const it = (cls, go, ico, t, col) => `<button class="mi ${cls}" style="--c:${col}" ${go}><i>${ico}</i><span>${t}</span></button>`;
      if (this._more) more = `<div class="ov mo" data-more="bg"><div class="dlg"><div class="mgrab"></div><div class="mgr">${pages.map((x) => it(x[1] ? "act" : "", x[2], x[3], x[4], x[5])).join("")}${it(p === "settings" ? "act" : "", `data-go='{"p":"settings"}'`, GEAR_I, "Settings", "#cbd5e1")}${it("", `data-pers="open"`, PALETTE_I, "Background", "#f9a8d4")}</div><div class="btns" style="margin-top:14px"><button data-more="close">Close</button></div></div></div>`;
      const room = p === "room" && V.room ? this._rooms().find((r) => r.id === V.room) : null;
      const pt = p === "home" ? "" : p === "room" ? (room ? room.name : "Rooms") : p === "rooms" ? (isCs(V.svc) ? (V.svc === "more" ? "More" : V.svc.slice(3)) : (SV[V.svc] || {}).n || "") : p === "settings" ? "Settings" : (SV[p] || {}).n || "";
      const back = this._parentOf(V) || "";
      const hamb = !this._locked() && (this._narrow || localStorage.getItem("quint_full") === "1");
      const nU = this._nList().filter((x) => !x.read).length;
      pbar = `<header class="pbar">${back ? `<button class="pb" data-hb="1" data-go='${JSON.stringify(back)}' title="Back">${CHEV_I}</button>` : hamb ? `<button class="pb" data-tog="menu:0" title="Menu">☰</button>` : ""}<div class="pt">${p === "home" ? `<b>${this._esc(this._c.title || this._title || "Intellect")}</b><i></i><span>home</span>` : `<span class="pn">${this._esc(pt)}</span>`}</div><div class="pr">${p !== "home" ? `<button class="pb" data-go='{"p":"home"}' title="Home">${HOME_I}</button>` : ""}${this._voOn() ? `<button class="pb ${this._voWakeOn() && this._voSR() ? "vow" + (this._voWakeRun() ? "" : " wait") : ""}" data-vo="open" title="Voice assistant">${MIC_I}</button>` : ""}<button class="pb nbell" data-ntf="open" title="Notifications">${BELL_I}${nU ? `<span class="nbd">${nU > 9 ? "9+" : nU}</span>` : ""}</button><button class="pb" data-more="open" title="Menu">${MORE_I}</button></div></header>`;
    } else {
      tabs = `<span class="tind" data-id="tind" data-ks="1"></span>` + pages.map((x) => tab(x[1] ? "act" : "", x[2], x[3], x[4], x[5])).join("");
    }
    const cr = this._credit(), adm = this._admin();
    const sy = this.scrollTop;
    const vk = JSON.stringify(V), changed = this._vk !== vk;
    const html = `<div class="bgl"><i></i></div><div class="app${p === "h3edit" ? " ed" : ""}${p === "home" && this._h3dImm() ? " imm" : ""}${p === "home" && this._h3dPImm() ? " pim" : ""}">${phone ? pbar : `<button class="gb nbell tbell" data-ntf="open" title="Notifications">${BELL_I}${this._nList().some((x) => !x.read) ? `<span class="nbd">${this._nList().filter((x) => !x.read).length > 9 ? "9+" : this._nList().filter((x) => !x.read).length}</span>` : ""}</button>`}<main class="${changed ? "anim" : ""}">${body}</main>${phone ? "" : `<nav><div class="tabs2">${tabs}</div><div class="nr">${cr ? `<span class="cr">${cr}</span>` : ""}${this._voOn() ? `<button class="gb ${this._voWakeOn() && this._voSR() ? "vow" + (this._voWakeRun() ? "" : " wait") : ""}" data-vo="open" title="Voice assistant">${MIC_I}</button>` : ""}<button class="gb" data-pers="open" title="Background">${PALETTE_I}</button><button class="gb" data-go='{"p":"settings"}' title="Settings">${GEAR_I}</button></div></nav>`}</div>${more}${this._dialog()}${this._secPad()}${this._secAddDlg()}${this._abDlg()}${this._scDialog()}${this._auDialog()}${this._persDialog()}${this._devSheet()}${this._kdSheet()}${this._ktSheet()}${this._voSheet()}${this._voOrb()}${this._gpSheet()}${this._icSheet()}${this._spSheet()}${this._g2Sheet()}${this._icSaySheet()}${this._icMsgSheet()}${this._ntfPanel()}${this._camView()}`;
    if (html === this._last) { Object.values(this._lvc || {}).forEach((e) => (e.hass = this._h)); Object.values(this._h3el || {}).forEach((e) => (e.hass = this._h)); if (this._h3panel) this._h3panel.hass = this._h; if (this._h3dNeedsFit()) this._mountLv(); return; }
    this._last = html; this._vk = vk;
    const tpl = document.createElement("template");
    tpl.innerHTML = html.replaceAll("@@T@@", this._time()).replaceAll("@@C@@", this._clockHtml());
    this._morph(this._root, tpl.content);
    this._rn = (this._rn || 0) + 1;
    this.scrollTop = changed ? 0 : sy;
    this._slide(); this._fitPrev(); if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => { this._slide(); this._fitPrev(); });
    this._mountLv(); this._mountHa(); this._tickClock(); this._frAfter();
  }
}
customElements.define("quint-panel", QuintDashboard);
console.info("%c QUINT %c panel v" + VER + " loaded", "background:#f5a623;color:#000", "");
