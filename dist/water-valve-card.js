/* Water Valve Card for Home Assistant: a smart main water valve (Tuya Local, e.g. ME220FW).
 * A pipe with the valve that shows the water flowing, today / this month / cost, the valve's
 * own settings, and editable helpers (flow, monthly meter, water price, monthly cost) that
 * the card can create when they are missing. English and Hebrew. */
const WVC_VERSION = "1.1.5";

const STR = {
  en: {
    opening: "Opening…", closing: "Closing…", unavailable: "Unavailable",
    open: "Open", closed: "Closed", partly_short: "Partly open", partly: "{p}% open", leak: "Leak", flowing: "Flowing", no_flow: "No flow",
    lmin: "L/min", this_use: "Since the valve last opened", this_use_hint: "The valve restarts this count each time it opens again (also after a self-check or an anti-rust turn). Today counts from midnight.", today: "Today", month: "This month", cost: "Cost", of: "of {v}",
    turn_on: "Open the valve", turn_off: "Close the valve", confirm: "Tap again to confirm",
    settings: "Settings", leaks: "Leak sensors", n_dry: "{n} dry", wet: "Wet", dry: "Dry", back: "Back",
    limits: "Limits", tab_limits: "Limits", tab_sensors: "Sensors", tab_temp: "Temp", tab_valve: "Valve", daily_limit: "Daily limit", single_limit: "Single-use limit", close_daily: "Close at the daily limit", close_single: "Close at the single-use limit",
    temp: "Temperature", water_temp: "Water", air_temp: "Air", alarm_low: "Alarm below", alarm_high: "Alarm above",
    valve: "Valve", anti_rust: "Anti-rust", power_fail: "After a power cut", weather: "Smart weather", memory: "As it was", self_check: "Self-check", run_check: "Run",
    sensors: "Water sensors", price: "Water price", flow_window: "Flow smoothing", flow_round: "Flow decimals", minutes: "min", per_m3: "/m³",
    month_resets: "Monthly meter resets on the 1st", save: "Save", saved: "Saved", admin_only: "Only an admin can change these.",
    missing: "Some water sensors are missing. Create them in the card editor.", error: "Something went wrong",
    ed_entity: "Water valve", ed_name: "Name (optional)", ed_language: "Language", ed_auto: "Automatic", ed_setup: "Create the missing water sensors",
    ed_pick: "Choose the valve first.", ed_admin: "Only an admin can create sensors.", ed_working: "Creating…", ed_done: "Done.", ed_failed: "Could not create:",
    ed_auto_title: "Safety automation (alerts and shut-off)", ed_notify: "Send alerts to (default: your phone)", ed_all_phones: "All phones (Home Assistant app)", ed_ha_notifications: "Home Assistant notifications", ed_alert_only: "Leak sensors that only alert (e.g. AC drain; turns off the AC in the same area)", ed_night_limit: "Silent leak: litres at night (0 = off)", ed_night_start: "Night from", ed_night_end: "Night until", ed_high_flow: "Burst pipe: flow above", ed_high_flow_minutes: "for", ed_flow_min: "Long flow: above", ed_warn_after: "Warn after", ed_close_after: "Close after", ed_daily_cap: "Close above this much a day (0 = off)", ed_make_auto: "Create or update the automation",
    ed_auto_exists: "You already have a safety automation linked ({a}). The card will not add a second one.", ed_auto_notify: "Choose where to send the alerts first.", ed_auto_done: "Automation saved:",
    ed_create: "Choose sensors to create or update", ed_setup: "Enable sensor setup", ed_setup_run: "Create or update the selected sensors", make_flow: "Flow rate (from the monthly meter)", make_month: "Water this month", make_people: "People in the home (for the tariff calculation)", make_price: "Water price", make_cost: "Water cost this month (uses the selected price)",
    ed_image: "Icon photo (optional, e.g. /local/valve.webp)", ed_leak_label: "Leak sensors: label", ed_leak_sensors: "Leak sensors: extra entities", ed_leak_found: "Leak sensors in the card: {n}",
    safety: "Water safety (alerts and shut-off)", ed_safety: "Water safety automation (optional)",
    ed_price: "Manual water price for new setups (₪/m³)", ed_price_source: "Water cost inputs", ed_price_manual: "Manual input", ed_price_sensor: "Sensors", ed_price_entity: "Water price sensor", ed_people_source: "People count source", ed_people_count: "People in the home", ed_mapping_mode: "Sensor mapping", ed_mapping_auto: "Automatic", ed_mapping_manual: "Manual", ed_flow_entity: "Flow rate sensor", ed_month_entity: "Water this month sensor", ed_cost_entity: "Monthly water cost sensor", ed_people_entity: "People count sensor", ed_month_unit: "Monthly usage display", ed_month_unit_auto: "Automatic (L or m³)", ed_month_unit_liters: "Litres (L)", ed_month_unit_m3: "Cubic metres (m³)",
  },
  he: {
    opening: "נפתח…", closing: "נסגר…", unavailable: "לא זמין",
    open: "פתוח", closed: "סגור", partly_short: "פתוח חלקית", partly: "פתוח {p}%", leak: "נזילה", flowing: "זורם", no_flow: "אין זרימה",
    lmin: "ל׳/דק׳", this_use: "מאז הפתיחה האחרונה של השיבר", this_use_hint: "השיבר מאפס את הספירה בכל פתיחה מחדש (גם אחרי בדיקה עצמית או סיבוב נגד חלודה). \"היום\" נספר מחצות.", today: "היום", month: "החודש", cost: "עלות", of: "מתוך {v}",
    turn_on: "פתיחת השיבר", turn_off: "סגירת השיבר", confirm: "הקש שוב לאישור",
    settings: "הגדרות", leaks: "חיישני נזילה", n_dry: "{n} יבשים", wet: "רטוב", dry: "יבש", back: "חזרה",
    limits: "מגבלות", tab_limits: "מגבלות", tab_sensors: "חיישנים", tab_temp: "טמפ׳", tab_valve: "שיבר", daily_limit: "מגבלה יומית", single_limit: "מגבלה לשימוש", close_daily: "סגירה במגבלה היומית", close_single: "סגירה במגבלה לשימוש",
    temp: "טמפרטורה", water_temp: "מים", air_temp: "אוויר", alarm_low: "התראה מתחת", alarm_high: "התראה מעל",
    valve: "שיבר", anti_rust: "מניעת חלודה", power_fail: "אחרי הפסקת חשמל", weather: "מזג אוויר חכם", memory: "כמו שהיה", self_check: "בדיקה עצמית", run_check: "הפעל",
    sensors: "חיישני מים", price: "מחיר מים", flow_window: "החלקת זרימה", flow_round: "ספרות אחרי הנקודה", minutes: "דק׳", per_m3: "/מ״ק",
    month_resets: "המונה החודשי מתאפס ב־1 לחודש", save: "שמירה", saved: "נשמר", admin_only: "רק מנהל יכול לשנות את אלה.",
    missing: "חסרים חיישני מים. אפשר ליצור אותם בעורך הכרטיס.", error: "משהו השתבש",
    ed_entity: "שיבר מים", ed_name: "שם (רשות)", ed_language: "שפה", ed_auto: "אוטומטי", ed_setup: "צור את חיישני המים החסרים",
    ed_pick: "בחר קודם שיבר.", ed_admin: "רק מנהל יכול ליצור חיישנים.", ed_working: "יוצר…", ed_done: "בוצע.", ed_failed: "היצירה נכשלה:",
    ed_auto_title: "אוטומציית הגנה (התראות וסגירה)", ed_notify: "לאן לשלוח התראות (ברירת מחדל: הטלפון שלך)", ed_all_phones: "כל הטלפונים (אפליקציית Home Assistant)", ed_ha_notifications: "התראות Home Assistant", ed_alert_only: "חיישני נזילה להתראה בלבד (למשל ניקוז מזגן; מכבה את המזגן באותו אזור)", ed_night_limit: "נזילה שקטה: ליטרים בלילה (0 = כבוי)", ed_night_start: "לילה מ־", ed_night_end: "לילה עד", ed_high_flow: "פיצוץ צנרת: זרימה מעל", ed_high_flow_minutes: "למשך", ed_flow_min: "זרימה ארוכה: מעל", ed_warn_after: "התראה אחרי", ed_close_after: "סגירה אחרי", ed_daily_cap: "סגירה מעל כמות יומית (0 = כבוי)", ed_make_auto: "צור או עדכן את האוטומציה",
    ed_auto_exists: "כבר מקושרת אוטומציית הגנה ({a}). הכרטיס לא יוסיף עוד אחת.", ed_auto_notify: "בחר קודם לאן לשלוח את ההתראות.", ed_auto_done: "האוטומציה נשמרה:",
    ed_create: "בחירת חיישנים ליצירה או לעדכון", ed_setup: "הפעלת הגדרת חיישנים", ed_setup_run: "צור או עדכן את החיישנים שנבחרו", make_flow: "קצב זרימה (מהמונה החודשי)", make_month: "מים החודש", make_people: "מספר הנפשות בבית (לחישוב התעריף)", make_price: "מחיר מים", make_cost: "עלות המים החודש (מחושבת לפי המחיר שנבחר)",
    ed_image: "תמונה לאייקון (רשות, למשל /local/valve.webp)", ed_leak_label: "חיישני נזילה: לייבל", ed_leak_sensors: "חיישני נזילה: ישויות נוספות", ed_leak_found: "חיישני נזילה בכרטיס: {n}",
    safety: "הגנת מים (התראות וסגירה)", ed_safety: "אוטומציית הגנת מים (רשות)",
    ed_price: "מחיר מים ידני להגדרות חדשות (₪/מ״ק)", ed_price_source: "נתוני חישוב העלות", ed_price_manual: "הזנה ידנית", ed_price_sensor: "חיישנים", ed_price_entity: "חיישן מחיר המים", ed_people_source: "מקור מספר הנפשות", ed_people_count: "מספר הנפשות בבית", ed_mapping_mode: "מיפוי חיישנים", ed_mapping_auto: "אוטומטי", ed_mapping_manual: "ידני", ed_flow_entity: "חיישן קצב זרימה", ed_month_entity: "חיישן מים החודש", ed_cost_entity: "חיישן עלות המים החודשית", ed_people_entity: "חיישן מספר הנפשות", ed_month_unit: "תצוגת צריכה חודשית", ed_month_unit_auto: "אוטומטי (ל׳ או מ״ק)", ed_month_unit_liters: "ליטרים (ל׳)", ed_month_unit_m3: "מטרים מעוקבים (מ״ק)",
  },
};
const tr = (lang, k, vars) => { let s = STR[lang]?.[k] ?? STR.en[k] ?? k; for (const [a, b] of Object.entries(vars || {})) s = s.replace(`{${a}}`, b); return s; };
const langOf = (config, hass) => {
  if (config?.language === "he" || config?.language === "en") return config.language;
  const l = String(hass?.locale?.language || hass?.language || "en").toLowerCase();
  return l.startsWith("he") || l.startsWith("iw") ? "he" : "en";
};
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Update content in place instead of replacing it: a node whose tag is unchanged is kept and only
// its changed attributes and text are written. Replacing a scrolled list (innerHTML) on every new
// value stopped a scroll in progress and could throw it back to the top.
function morphInto(el, html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  const ours = (parent) => [...parent.childNodes].filter((n) => n.localName !== 'card-mod');
  const isField = (n) => n.localName === 'input' || n.localName === 'select' || n.localName === 'textarea';
  const sync = (have, want) => {
    if (have.nodeType !== want.nodeType || have.localName !== want.localName) { have.replaceWith(want); return; }
    if (have.nodeType !== 1) { if (have.nodeValue !== want.nodeValue) have.nodeValue = want.nodeValue; return; }
    if (isField(have)) { if (have.outerHTML !== want.outerHTML) have.replaceWith(want); return; }
    for (const a of [...have.attributes]) if (!want.hasAttribute(a.name)) have.removeAttribute(a.name);
    for (const a of [...want.attributes]) if (have.getAttribute(a.name) !== a.value) have.setAttribute(a.name, a.value);
    children(have, want);
  };
  const children = (have, want) => {
    const next = ours(want);
    const current = ours(have);
    next.forEach((w, i) => { if (current[i]) sync(current[i], w); else have.append(w); });
    for (const extra of current.slice(next.length)) extra.remove();
  };
  children(el, tpl.content);
}
const num = (v) => { const n = Number.parseFloat(v); return Number.isFinite(n) ? n : undefined; };
const objectId = (id) => String(id || "").split(".")[1] || "";
// Water amounts are shown in litres whatever unit a sensor reports.
const TO_L = { l: 1, ml: 0.001, "m³": 1000, m3: 1000, gal: 3.78541, "ft³": 28.3168, ft3: 28.3168, ccf: 2831.68 };
function toLitres(v, unit) { const u = String(unit || "L").toLowerCase().replace(/\s/g, ""); return v === undefined ? undefined : v * (TO_L[u] ?? 1); }
function toLpm(v, unit) {
  if (v === undefined) return undefined;
  const [vol, per] = String(unit || "L/min").toLowerCase().replace(/\s/g, "").split("/");
  const perMin = per === "h" ? 1 / 60 : per === "s" ? 60 : per === "d" ? 1 / 1440 : 1;
  return v * (TO_L[vol] ?? 1) * perMin;
}
// The currency symbol of this Home Assistant (from its general settings).
function currencySymbol(hass) {
  const cur = hass?.config?.currency || "EUR";
  try { return new Intl.NumberFormat(hass?.locale?.language || "en", { style: "currency", currency: cur, currencyDisplay: "narrowSymbol" }).formatToParts(0).find((p) => p.type === "currency")?.value || cur; } catch (_e) { return cur; }
}
const litres = (n) => (n === undefined ? "—" : n >= 1000 ? `${(n / 1000).toFixed(n >= 100000 ? 0 : 1)} m³` : `${Math.round(n)} L`);

// The valve's own entities, found on its device by how their id ends (Tuya Local gives them no translation keys).
const DEVICE_ROLES = {
  position: ["sensor", /_actual_valve_position$/], daily: ["sensor", /_daily_water_usage$/], session: ["sensor", /_per_use_water_consumption$/],
  water_temp: ["sensor", /_water_temperature$/], air_temp: ["sensor", /_air_temperature$/], temp_alarm: ["sensor", /_water_temperature_alarm$/],
  temp_high: ["number", /_water_temperature_high_alarm$/], temp_low: ["number", /_water_temperature_low_alarm$/],
  daily_alarm: ["binary_sensor", /_daily_usage_alarm$/], single_alarm: ["binary_sensor", /_single_use_alarm$/],
  daily_limit: ["number", /_daily_limit$/], single_limit: ["number", /_single_use_limit$/],
  close_daily: ["switch", /_close_on_daily_limit$/], close_single: ["switch", /_close_on_single_use_limit$/], anti_rust: ["switch", /_anti_rust$/],
  self_check: ["button", /_self_check$/], self_check_status: ["sensor", /_self_check_status$/],
  weather: ["select", /_smart_weather$/], power_fail: ["select", /_power_failure_state$/],
};
// Helpers the card uses; they are not on the device, so they are found by id (or set in the config).
const HELPERS = { flow: "sensor.{o}_flow_rate", month: "sensor.{o}_total_water", price: "input_number.{o}_water_price", cost: "sensor.{o}_water_cost_month", people: "input_number.water_registered_persons" };
const helperId = (role, obj) => HELPERS[role].replace("{o}", obj);
const REQUIRED_ROLES = ["flow", "month", "price", "cost", "people"];

function resolveRoles(valve, entities, overrides = {}) {
  const roles = { valve };
  const deviceId = entities[valve]?.device_id;
  const own = deviceId ? Object.values(entities).filter((e) => e.device_id === deviceId && e.entity_id !== valve) : [];
  for (const [role, [domain, re]] of Object.entries(DEVICE_ROLES)) {
    const hit = own.find((e) => e.entity_id.startsWith(domain + ".") && re.test(objectId(e.entity_id)));
    if (hit) roles[role] = hit.entity_id;
  }
  const obj = objectId(valve);
  for (const role of Object.keys(HELPERS)) roles[role] = helperId(role, obj);
  for (const [role, id] of Object.entries(overrides || {})) if (role !== "total" && id) roles[role] = id;
  return roles;
}
// Valve opening 0 → closed colour, 1–99 → in-between, 100 → water.
function valveTone(pos, state) {
  if (state === "unavailable" || state === undefined) return "off";
  if (pos === undefined) return state === "open" ? "open" : state === "closed" ? "closed" : "mid";
  return pos <= 0 ? "closed" : pos >= 100 ? "open" : "mid";
}
// Leak sensors are not part of the valve: the user picks them, by a label (on the entity or its device) and/or by hand.
// Looking through every entity for the leak label takes time, so the answer is kept until the
// registry or the card's settings change (not worked out again on every state change in the house).
let leakCache;
function leakSensorIds(config, hass) {
  if (leakCache && leakCache.config === config && leakCache.entities === hass?.entities && leakCache.devices === hass?.devices) {
    return leakCache.ids.filter((id) => hass?.states?.[id]);
  }
  const ids = findLeakSensorIds(config, hass);
  leakCache = { config, entities: hass?.entities, devices: hass?.devices, ids };
  return ids.filter((id) => hass?.states?.[id]);
}
function findLeakSensorIds(config, hass) {
  const ids = new Set((config?.leak_sensors || []).filter(Boolean));
  const label = config?.leak_label;
  if (label) {
    for (const e of Object.values(hass?.entities || {})) {
      if (!/^(binary_sensor|sensor)\./.test(e.entity_id)) continue;
      if ((e.labels || []).includes(label)) { ids.add(e.entity_id); continue; }
      // A label on a device adds only its water (moisture) binary sensors, not its battery, problem or connection sensors.
      if ((hass.devices?.[e.device_id]?.labels || []).includes(label) && e.entity_id.startsWith("binary_sensor.")
        && hass.states?.[e.entity_id]?.attributes?.device_class === "moisture") ids.add(e.entity_id);
    }
  }
  return [...ids];
}
const isWet = (s) => s.state === "on" || /^(wet|leak|detected)$/i.test(s.state);
// The states the safety automation treats as wet: the same as isWet above.
const WET_STATES = ["on", "wet", "Wet", "WET", "leak", "Leak", "LEAK", "detected", "Detected", "DETECTED"];

// ---------- helper setup (editor) ----------
async function runFlow(hass, handler, steps) {
  let f = await hass.callApi("POST", "config/config_entries/flow", { handler, show_advanced_options: true });
  for (const data of steps) {
    f = await hass.callApi("POST", `config/config_entries/flow/${f.flow_id}`, data);
    if (f.type === "abort") throw new Error(`${handler}: ${f.reason}`);
    if (f.errors && Object.keys(f.errors).length) throw new Error(`${handler}: ${JSON.stringify(f.errors)}`);
  }
  if (f.type !== "create_entry") throw new Error(`${handler}: ${f.type}`);
  return f.result?.entry_id;
}
async function entityOfEntry(hass, entryId, domain) {
  const list = await hass.callWS({ type: "config/entity_registry/list" });
  return list.find((e) => e.config_entry_id === entryId && e.entity_id.startsWith(domain + "."))?.entity_id;
}
async function renameTo(hass, current, wanted, name, title) {
  let id = current;
  if (current !== wanted && !hass.states[wanted]) id = (await hass.callWS({ type: "config/entity_registry/update", entity_id: current, new_entity_id: wanted })).entity_entry.entity_id;
  // A helper linked to the valve's device already shows the device name first, so it only gets the short title.
  const entry = await hass.callWS({ type: "config/entity_registry/get", entity_id: id });
  await hass.callWS({ type: "config/entity_registry/update", entity_id: id, name: entry.device_id ? title : name });
  return id;
}
const HELPER_ROLES = ["flow", "month", "price", "cost"];
async function ensureWaterHelpers(hass, valve, label, price = 8.5, wanted = HELPER_ROLES, priceEntity, peopleEntity, manualPeopleCount) {
  const roles = resolveRoles(valve, hass.entities || {});
  const obj = objectId(valve);
  const name = label || hass.entities?.[valve]?.name || hass.states[valve]?.attributes?.friendly_name || obj;
  if (!roles.daily) throw new Error("the valve has no daily water usage sensor");
  const log = [];
  const have = (id) => !!hass.states[id];
  const want_ = new Set(Array.isArray(wanted) ? wanted : HELPER_ROLES);
  // The cost needs this month's water and the price; the flow is worked out from the monthly meter.
  if (want_.has("cost")) { want_.add("month"); want_.add("people"); want_.add("price"); }
  if (want_.has("flow")) want_.add("month");
  const step = async (role, title, make) => {
    const want = helperId(role, obj);
    if (have(want)) { log.push(`✓ ${title}: ${want}`); return want; }
    if (!want_.has(role)) { log.push(`– ${title}: not selected`); return undefined; }
    const made = await make();
    const id = await renameTo(hass, made, want, `${name} - ${title}`, title);
    log.push(`＋ ${title}: ${id}`);
    return id;
  };
  const meter = (title, cycle) => async () => {
    const entry = await runFlow(hass, "utility_meter", [{ name: `${name} - ${title}`, source: roles.daily, cycle, offset: 0, tariffs: [], net_consumption: false, delta_values: false, periodically_resetting: true, always_available: false }]);
    return entityOfEntry(hass, entry, "sensor");
  };
  const month = await step("month", "Water this month", meter("Water this month", "monthly"));
  await step("flow", "Flow rate", async () => {
    const entry = await runFlow(hass, "derivative", [{ name: `${name} - Flow rate`, source: month, round: 2, time_window: { hours: 0, minutes: 2, seconds: 0 }, unit_time: "min", max_sub_interval: { hours: 0, minutes: 2, seconds: 0 } }]);
    return entityOfEntry(hass, entry, "sensor");
  });
  const defaultPeopleId = helperId("people", obj);
  const peopleId = peopleEntity || defaultPeopleId;
  if (peopleId === defaultPeopleId) {
    await step("people", "Registered people", async () => {
      const made = await hass.callWS({ type: "input_number/create", name: "water_registered_persons", min: 1, max: 20, step: 1, initial: Number(manualPeopleCount) || 3, mode: "box", icon: "mdi:account-group" });
      return `input_number.${made.id}`;
    });
    if (want_.has("people") && have(peopleId) && Number.isFinite(Number(manualPeopleCount))) {
      await hass.callService("input_number", "set_value", { entity_id: peopleId, value: Math.max(1, Math.min(20, Math.round(Number(manualPeopleCount)))) });
    }
  } else if (!have(peopleId) && want_.has("cost")) throw new Error(`people count sensor is unavailable: ${peopleId}`);
  if (priceEntity && !have(priceEntity)) throw new Error(`water price sensor is unavailable: ${priceEntity}`);
  const priceId = priceEntity || await step("price", "Water price", async () => {
    const made = await hass.callWS({ type: "input_number/create", name: `${obj}_water_price`, min: 0, max: 100, step: 0.01, mode: "box", unit_of_measurement: `${currencySymbol(hass)}/m³`, icon: "mdi:cash" });
    const id = `input_number.${made.id}`;
    await new Promise((r) => setTimeout(r, 400));
    await hass.callService("input_number", "set_value", { entity_id: id, value: Number(price) || 0 });
    return id;
  });
  if (want_.has("cost") && !have(peopleId)) throw new Error(`people count sensor is unavailable: ${peopleId}`);
  await step("cost", "Water cost this month", async () => {
    // Match the household water bill: the discounted quota is 3.5 m³ per registered person,
    // and usage above that quota uses the full rate (base rate × the configured tariff multiplier).
    // The price is per m³; the month sensor counts in the unit of the daily sensor it follows (litres, gallons, m³ ...).
    const lit = toLitres(1, hass.states[month]?.attributes?.unit_of_measurement ?? hass.states[roles.daily]?.attributes?.unit_of_measurement) || 1;
    const state = `{% set usage_m3 = (states('${month}') | float(0) * ${lit} / 1000) %}\n{% set people = states('${peopleId}') | float(3) %}\n{% set quota_m3 = people * 3.5 %}\n{% set current_price_per_m3 = states('${priceId}') | float(0) %}\n{% set full_rate_per_m3 = current_price_per_m3 * 1.8376470588 %}\n{% set discounted_volume = [usage_m3, quota_m3] | min %}\n{% set full_price_volume = [usage_m3 - quota_m3, 0] | max %}\n{{ (discounted_volume * current_price_per_m3 + full_price_volume * full_rate_per_m3) | round(2) }}`;
    const entry = await runFlow(hass, "template", [{ next_step_id: "sensor" }, { name: `${name} - Water cost this month`, state, unit_of_measurement: currencySymbol(hass), device_class: "monetary", state_class: "total", device_id: hass.entities?.[valve]?.device_id }]);
    return entityOfEntry(hass, entry, "sensor");
  });
  return log;
}

// ---------- safety automation (editor) ----------
// Default thresholds; all can be changed in the card editor before the automation is created.
// night_limit: litres used between night_start and night_end that count as a silent leak (0 = off).
const SAFETY_DEFAULTS = { high_flow: 22, high_flow_minutes: 3, flow_min: 2, warn_after: 15, close_after: 30, daily_cap: 1000, night_limit: 30, night_start: "01:00:00", night_end: "05:00:00" };
const WV_MARK = "Made by the Water Valve card.";
/* Who gets the alerts: the targets picked in the card, "All phones" (every phone of the Home Assistant app) or
   "Home Assistant notifications". Nothing picked: the phone of whoever sets up the card, else Home Assistant
   notifications. */
const ALL_PHONES = "all_phones", HA_NOTIFICATIONS = "persistent_notification";
const wvObj = (id) => String(id ?? "").split(".")[1] ?? "";
const wvPhones = (hass) => {
  const ents = Object.entries(hass?.entities ?? {}).filter(([id, e]) => id.startsWith("notify.") && e?.platform === "mobile_app").map(([id]) => id);
  return ents.length ? ents : Object.keys(hass?.services?.notify ?? {}).filter((x) => x.startsWith("mobile_app_")).map((x) => `notify.${x}`);
};
/** The phone of whoever sets up the card, through their person: a tracker on the same device, a phone with the same
    name as a tracker, or the one phone named after them. */
function myPhone(hass) {
  const me = hass?.user?.id; if (!me) return undefined;
  const person = Object.entries(hass.states ?? {}).find(([id, st]) => id.startsWith("person.") && st?.attributes?.user_id === me)?.[1];
  const phones = Object.entries(hass.entities ?? {}).filter(([id, e]) => id.startsWith("notify.") && e?.platform === "mobile_app");
  const trackers = [].concat(person?.attributes?.device_trackers ?? []);
  for (const tr of trackers) { const dev = hass.entities?.[tr]?.device_id; const n = dev && phones.find(([, e]) => e?.device_id === dev); if (n) return n[0]; }
  for (const tr of trackers) { const n = phones.find(([id]) => wvObj(id) === wvObj(tr)); if (n) return n[0]; }
  const first = String(person?.attributes?.friendly_name ?? hass.user?.name ?? "").trim().split(/\s+/)[0]?.toLowerCase();
  const named = first ? phones.filter(([, e]) => String(hass.devices?.[e?.device_id]?.name_by_user || hass.devices?.[e?.device_id]?.name || "").toLowerCase().startsWith(first)) : [];
  return named.length === 1 ? named[0][0] : undefined;
}
/** The picked targets with "All phones" spelled out; nothing picked: your phone, else Home Assistant notifications. */
function alertTargets(hass, list) {
  const out = [];
  for (const t of [].concat(list ?? []).filter(Boolean)) (t === ALL_PHONES ? wvPhones(hass) : [t]).forEach((x) => { if (!out.includes(x)) out.push(x); });
  if (out.length) return out;
  const p = myPhone(hass); return p ? [p] : [HA_NOTIFICATIONS];
}
// The name the automation and helpers carry: the card's name, else the valve entity's own name ("Water").
const baseName = (hass, valve, config) => config?.name || hass?.entities?.[valve]?.name || hass?.states?.[valve]?.attributes?.friendly_name || objectId(valve);

/* Message format: the title is "<icon> <name> - Notification" (or "… - Maintenance"); the message keeps its labels. */
const noteTitle = (t) => (/Maintenance|Notification|תחזוקה|התראה/.test(String(t)) ? t : `${t} - Notification`);

/* Builds "<name> - Notifications & Safety Shutoff": closes the valve on a leak, a burst pipe, water running too long
   or too much in a day (through a backup valve entity of the same device when the main one fails), warns before that,
   passes on the valve's own alarms, checks for a silent leak at night, and for leak sensors that only alert (an AC
   drain, say) turns off the climate devices in the same area instead of closing the water. Pure.
   ids: valve, backup?, flow?, daily?, alarms {single, daily}, self_check?, night_helper?, leak [], alert_only [],
   alert_areas { sensor: [climate] }; opts: thresholds + notify [] (already worked out). */
/** A phone's notify entity → its mobile app service (notify.mobile_app_…), which also shows the extra options (tag, group, buttons, pictures). Other targets stay as they are. */
const toPhoneService = (hass, list) => list.map((t) => {
  if (typeof t !== 'string' || !t.startsWith('notify.') || t.startsWith('notify.mobile_app_')) return t;
  const obj = t.slice(7), ent = hass?.entities?.[t], dev = ent?.device_id && hass?.devices?.[ent.device_id];
  const slug = (x) => String(x ?? '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  const name = [`mobile_app_${obj}`, dev && `mobile_app_${slug(dev.name_by_user || dev.name)}`].filter(Boolean).find((n) => hass?.services?.notify?.[n]);
  return name ? `notify.${name}` : t;
});
function buildSafetyAutomation(ids, opts, name, isEntity = () => false) {
  const o = { ...SAFETY_DEFAULTS, ...(opts || {}) };
  const v = ids.valve, b = ids.backup, flow = ids.flow, daily = ids.daily;
  // The limits are in litres (L/min for flow); a sensor may report gallons, m³ and so on. The triggers compare with
  // the sensor's own unit, and the messages show litres.
  const lpm = toLpm(1, ids.units?.flow) || 1, lit = toLitres(1, ids.units?.daily) || 1;
  const inFlowUnit = (x) => Math.round((Number(x) / lpm) * 10000) / 10000;
  const inDailyUnit = (x) => Math.round((Number(x) / lit) * 10000) / 10000;
  const targets = [].concat(o.notify ?? []).filter(Boolean);
  const title = `💧 ${name}`, maintTitle = `🔧 ${name} - Maintenance`;
  const send = (sentence, details, heading = title) => targets.map((x) => {
    const t = noteTitle(heading), message = details ? `${sentence}\n${details}` : sentence;
    if (x === HA_NOTIFICATIONS) return { action: "persistent_notification.create", data: { title: t, message }, continue_on_error: true };
    return isEntity(x) ? { action: "notify.send_message", target: { entity_id: x }, data: { title: t, message }, continue_on_error: true }
      : { action: x, data: { title: t, message, ...(String(x).startsWith("notify.mobile_app_") ? { data: { group: String(name).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') } } : {}) }, continue_on_error: true };
  });
  const triggers = [];
  if (ids.leak?.length) triggers.push({ trigger: "state", entity_id: ids.leak, to: WET_STATES, id: "leak" });
  if (ids.alert_only?.length) triggers.push({ trigger: "state", entity_id: ids.alert_only, to: WET_STATES, id: "leak_alert" });
  if (flow) {
    triggers.push({ trigger: "numeric_state", entity_id: flow, above: inFlowUnit(o.high_flow), for: { minutes: Number(o.high_flow_minutes) }, id: "high_flow" });
    triggers.push({ trigger: "numeric_state", entity_id: flow, above: inFlowUnit(o.flow_min), for: { minutes: Number(o.warn_after) }, id: "flow_warn" });
    triggers.push({ trigger: "numeric_state", entity_id: flow, above: inFlowUnit(o.flow_min), for: { minutes: Number(o.close_after) }, id: "flow_close" });
  }
  if (daily && Number(o.daily_cap) > 0) triggers.push({ trigger: "numeric_state", entity_id: daily, above: inDailyUnit(o.daily_cap), id: "daily_cap" });
  if (ids.alarms?.single) triggers.push({ trigger: "state", entity_id: ids.alarms.single, from: "off", to: "on", id: "alarm_single" });
  if (ids.alarms?.daily) triggers.push({ trigger: "state", entity_id: ids.alarms.daily, from: "off", to: "on", id: "alarm_daily" });
  if (ids.self_check) triggers.push({ trigger: "template", value_template: `{{ states('${ids.self_check}') | lower in ['error', 'fail', 'failed', 'fault'] }}`, for: { minutes: 2 }, id: "self_check" });
  const night = daily && ids.night_helper && Number(o.night_limit) > 0;
  if (night) triggers.push({ trigger: "time", at: o.night_start, id: "night_start" }, { trigger: "time", at: o.night_end, id: "night_check" });
  const flowText = flow ? `{% if is_number(states('${flow}')) %}{{ (states('${flow}') | float * ${lpm}) | round(1) }} L/min{% else %}Unavailable{% endif %}` : "";
  const flowPart = flow ? ` · Flow: ${flowText}` : "";
  const where = "{{ area_name(trigger.entity_id) or trigger.to_state.name }}";
  const reason = `{% if trigger.id == 'leak' %}water at ${where}`
    + `{% elif trigger.id == 'high_flow' %}a flow above ${o.high_flow} L/min for ${o.high_flow_minutes} min (burst pipe?)`
    + `{% elif trigger.id == 'flow_close' %}water flowing for ${o.close_after} min`
    + `{% elif trigger.id == 'daily_cap' %}more than ${o.daily_cap} L today{% endif %}`;
  const usable = (e) => `states('${e}') not in ['unknown', 'unavailable']`;
  // The main valve's own state decides whether the water is off. The backup (only one picked in backup_valve) is
  // closed only when the main valve can not be reached or did not close.
  const mainClosed = `is_state('${v}', 'closed')`;
  const isClosed = b ? `(${mainClosed} or (backup_used and is_state('${b}', 'closed')))` : mainClosed;
  const valveText = b ? `Main {{ states('${v}') }} · Backup {{ states('${b}') }}` : `{{ states('${v}') }}`;
  const shutoff = [
    { if: [{ condition: "template", value_template: `{{ not (${usable(v)}${b ? ` or ${usable(b)}` : ""}) }}` }],
      then: [...send(`The water valve can not be reached. Close it by hand now.`, `Reason: ${reason}${flowPart} · Valve: ${valveText}`), { stop: "Valve unavailable" }] },
    { if: [{ condition: "template", value_template: `{{ ${mainClosed} }}` }],
      then: [...send(`The water valve was already closed.`, `Reason: ${reason}${flowPart}`), { stop: "Already closed" }] },
    { if: [{ condition: "template", value_template: `{{ ${usable(v)} }}` }],
      then: [{ action: "valve.close_valve", target: { entity_id: v }, continue_on_error: true }, { wait_template: `{{ ${mainClosed} }}`, timeout: "00:00:20", continue_on_timeout: true }] },
    ...(b ? [{ variables: { backup_used: `{{ not ${mainClosed} }}` } },
      { if: [{ condition: "template", value_template: `{{ backup_used and ${usable(b)} }}` }],
        then: [{ action: "valve.close_valve", target: { entity_id: b }, continue_on_error: true }, { wait_template: `{{ is_state('${b}', 'closed') }}`, timeout: "00:00:30", continue_on_timeout: true }] }] : []),
    { if: [{ condition: "template", value_template: `{{ ${isClosed} }}` }],
      then: send(`The water valve closed because of ${reason}${b ? "{% if backup_used %} (through the backup){% endif %}" : ""}. Check the cause before opening it.`, `Time: {{ now().strftime('%H:%M') }}${flowPart}`),
      else: send(`The water valve did not close. Close it by hand now.`, `Reason: ${reason} · Valve: ${valveText}`) },
  ];
  const areas = ids.alert_areas ?? {};
  const alertBranch = { conditions: [{ condition: "trigger", id: "leak_alert" }], sequence: [
    { variables: { devices: `{{ (${JSON.stringify(areas)}).get(trigger.entity_id, []) | select('is_state', ['heat', 'cool', 'heat_cool', 'auto', 'dry', 'fan_only']) | list }}` } },
    { if: [{ condition: "template", value_template: "{{ devices | count > 0 }}" }], then: [{ action: "climate.turn_off", target: { entity_id: "{{ devices }}" }, continue_on_error: true }] },
    ...send(`Water was detected at ${where}.{% if devices | count > 0 %} The air conditioner there was turned off; its drain is probably blocked.{% endif %}`, "Water valve: not closed"),
  ] };
  const limit = (e) => `{{ states('${e}') | int(0) }}`;
  const branches = [
    ...(night ? [
      { conditions: [{ condition: "trigger", id: "night_start" }], sequence: [{ action: "input_number.set_value", target: { entity_id: ids.night_helper }, data: { value: `{{ states('${daily}') | float(-1) }}` } }] },
      { conditions: [{ condition: "trigger", id: "night_check" }], sequence: [
        { variables: { start_l: `{{ states('${ids.night_helper}') | float(-1) }}`, end_l: `{{ states('${daily}') | float(-1) }}` } },
        { if: [{ condition: "template", value_template: `{{ start_l >= 0 and end_l >= start_l and (end_l - start_l) > ${inDailyUnit(o.night_limit)} }}` }],
          then: send("Water was used at night while the house was asleep, possibly a silent leak.", `Night use: {{ ((end_l - start_l) * ${lit}) | round(1) }} L · Limit: ${Number(o.night_limit)} L · Valve: {{ states('${v}') }}`) },
        { action: "input_number.set_value", target: { entity_id: ids.night_helper }, data: { value: -1 } },
      ] },
    ] : []),
    ...(ids.alert_only?.length ? [alertBranch] : []),
    ...(flow ? [{ conditions: [{ condition: "trigger", id: "flow_warn" }],
      sequence: send(`Water has been flowing for ${o.warn_after} min.`, `Closes by itself after: ${o.close_after} min${flowPart}`) }] : []),
    ...(ids.alarms?.single ? [{ conditions: [{ condition: "trigger", id: "alarm_single" }],
      sequence: send("The valve's own limit for one use was passed. Check for a leak.", ids.limits?.single ? `Limit: ${limit(ids.limits.single)} L · Valve: {{ states('${v}') }}` : `Valve: {{ states('${v}') }}`) }] : []),
    ...(ids.alarms?.daily ? [{ conditions: [{ condition: "trigger", id: "alarm_daily" }],
      sequence: send("Today's water use passed the valve's daily limit.", `${daily ? `Today: {{ (states('${daily}') | float(0) * ${lit}) | round(0) | int }} L` : ""}${ids.limits?.daily ? `${daily ? " · " : ""}Limit: ${limit(ids.limits.daily)} L` : ""}` || undefined) }] : []),
    ...(ids.self_check ? [{ conditions: [{ condition: "trigger", id: "self_check" }], sequence: send("The water valve's self-check failed. Check the valve.", "", maintTitle) }] : []),
    { conditions: [{ condition: "trigger", id: ["leak", "high_flow", "flow_close", "daily_cap"] }], sequence: shutoff },
  ];
  const parts = [`closes ${v}${b ? ` (or ${b})` : ""} on a leak${ids.leak?.length ? ` (${ids.leak.length} sensors)` : ""}`];
  if (flow) parts.push(`on a flow above ${o.high_flow} L/min for ${o.high_flow_minutes} min, after ${o.close_after} min of flow above ${o.flow_min}`);
  if (daily && Number(o.daily_cap) > 0) parts.push(`above ${o.daily_cap} L a day`);
  return {
    alias: `${name} - Notifications & Safety Shutoff`,
    description: `${parts.join(", ")}. Warns after ${o.warn_after} min of flow, passes on the valve's own alarms${night ? `, checks for a silent leak between ${o.night_start.slice(0, 5)} and ${o.night_end.slice(0, 5)} (above ${o.night_limit} L)` : ""}${ids.alert_only?.length ? `, and for ${ids.alert_only.length} alert-only leak sensors turns off the air conditioner in the same area instead of closing the water` : ""}. Sends to ${targets.join(", ") || "nobody"}. ${WV_MARK}`,
    mode: "queued", max: 10,
    triggers, conditions: [],
    actions: [{ choose: branches }],
  };
}
// Sensors set to "alert only" (an AC drain, say) never close the water.
const alertOnlyIds = (config, hass) => [].concat(config?.automation?.alert_only ?? []).filter((e) => hass?.states?.[e]);
// Climate devices in the same area as each alert-only sensor (the entity's area, else its device's).
function alertAreas(hass, sensors) {
  const areaOf = (id) => { const e = hass.entities?.[id]; return e?.area_id || hass.devices?.[e?.device_id]?.area_id; };
  const out = {};
  for (const s of sensors) { const a = areaOf(s); out[s] = a ? Object.keys(hass.states).filter((c) => c.startsWith("climate.") && areaOf(c) === a) : []; }
  return out;
}
async function ensureSafetyAutomation(hass, valve, config) {
  const roles = resolveRoles(valve, hass.entities || {}, { ...(config.helpers || {}), ...(config.entities || {}) });
  const obj = objectId(valve);
  const name = baseName(hass, valve, config);
  const opts = { ...SAFETY_DEFAULTS, ...(config.automation || {}) };
  const has = (e) => e && hass.states[e];
  // Only a backup valve picked in backup_valve is used; the card never guesses one.
  const backup = config.automation?.backup_valve;
  const alertOnly = alertOnlyIds(config, hass);
  const leak = leakSensorIds(config, hass).filter((e) => !alertOnly.includes(e));
  // The silent-leak check keeps the day's use at night start in a helper.
  let nightHelper;
  if (has(roles.daily) && Number(opts.night_limit) > 0) {
    const names = [`${name} - Night Start Usage`, `${name} night start usage`].map((x) => x.toLowerCase());
    nightHelper = Object.keys(hass.states).find((e) => e.startsWith("input_number.") && names.includes(String(hass.states[e].attributes.friendly_name).toLowerCase()));
    if (!nightHelper) {
      const made = await hass.callWS({ type: "input_number/create", name: `${name} - Night Start Usage`, min: -1, max: 100000, step: 0.01, mode: "box", unit_of_measurement: "L", icon: "mdi:weather-night" });
      nightHelper = `input_number.${made.id}`;
    }
  }
  const notify = [].concat(config.automation?.notify ?? []).filter(Boolean);
  const ids = {
    valve, backup: has(backup) ? backup : undefined, flow: has(roles.flow) ? roles.flow : undefined, daily: has(roles.daily) ? roles.daily : undefined,
    alarms: { single: has(roles.single_alarm) ? roles.single_alarm : undefined, daily: has(roles.daily_alarm) ? roles.daily_alarm : undefined },
    limits: { single: has(roles.single_limit) ? roles.single_limit : undefined, daily: has(roles.daily_limit) ? roles.daily_limit : undefined },
    self_check: has(roles.self_check_status) ? roles.self_check_status : undefined,
    night_helper: nightHelper, leak, alert_only: alertOnly, alert_areas: alertAreas(hass, alertOnly),
    units: { flow: hass.states[roles.flow]?.attributes?.unit_of_measurement, daily: hass.states[roles.daily]?.attributes?.unit_of_measurement },
  };
  const auto = buildSafetyAutomation(ids, { ...opts, notify: toPhoneService(hass, alertTargets(hass, notify)) }, name, (t) => !!hass.states[t]);
  const id = `water_valve_card_${obj}`;
  await hass.callApi("POST", `config/automation/config/${id}`, auto);
  for (let i = 0; i < 20; i++) {
    const hit = Object.values(hass.states).find((s) => s.entity_id.startsWith("automation.") && s.attributes.id === id);
    if (hit) return { entity: hit.entity_id, notify: notify.length ? notify : alertTargets(hass, []) };
    await new Promise((r) => setTimeout(r, 300));
  }
  return { entity: undefined, notify };
}

// ---------- the card ----------
const CSS = `
/* The same colours as the rest of the dashboard: water, warning (partly open) and error (closed) from the theme. */
:host{--wv-acc:var(--wv-accent,var(--smart-colors-water,#29b6f6));--wv-closed:var(--smart-colors-error,var(--error-color,#db4437));--wv-mid:var(--smart-colors-warning,var(--warning-color,#f0a020))}
*,*::before,*::after{box-sizing:border-box}
ha-card{position:relative;overflow:hidden;padding:14px 14px 12px;font-family:var(--ha-font-family-body,inherit)}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .15s,box-shadow .18s,transform .1s,color .15s}
button:disabled{opacity:.45;cursor:default}
.top{display:flex;align-items:center;gap:10px}
.badge{flex:none;width:40px;height:40px;border:0;padding:0;border-radius:var(--card-badge-radius, 10px);display:grid;place-items:center;color:var(--tone);background:color-mix(in srgb,var(--tone) 16%,transparent)}
.badge ha-icon{--mdc-icon-size:22px}
.badge.photo{padding:0;background:none}
.badge.photo img{width:40px;height:40px;border-radius:var(--card-badge-radius, 10px);object-fit:cover;background:#fff}
.ttl{flex:1;min-width:0}
.ttl b{display:block;font-size:var(--card-title-size, 1.1rem);font-weight:var(--card-title-weight, 500);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ttl small{display:block;font-size:var(--card-sub-size, .85rem);color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.chip{flex:none;display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;font-size:12px;font-weight:600;color:var(--tone);background:color-mix(in srgb,var(--tone) 14%,transparent)}
.chip ha-icon{--mdc-icon-size:15px}
/* The hero: the pipe and the valve, with the water flowing when it flows. */
.hero{position:relative;margin:12px -2px 0;padding:6px 0 4px}
.hit{fill:transparent;cursor:pointer}
.hero svg{display:block;width:100%;height:auto}
/* The light ring around the valve face: it fills with the opening, in the status colour. */
.ring{stroke:var(--tone);transition:stroke-dasharray .6s ease,stroke .4s;filter:drop-shadow(0 0 3px color-mix(in srgb,var(--tone) 70%,transparent))}
.ringtxt{fill:color-mix(in srgb,var(--tone) 55%,#fff)}
.read{width:100%;display:flex;align-items:baseline;justify-content:center;gap:6px;margin-top:-4px;direction:ltr}
.read b{font-size:34px;font-weight:300;font-variant-numeric:tabular-nums;color:var(--primary-text-color)}
.read span{font-size:13px;color:var(--secondary-text-color)}
.use{display:block;width:100%;text-align:center;font-size:12px;color:var(--secondary-text-color);margin-top:2px}
/* Three figures in one strip, separated by thin lines. */
.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:12px;border-radius:16px;background:var(--secondary-background-color,rgba(127,127,127,.08));overflow:hidden}
.stat{position:relative;display:grid;grid-template-rows:14px 20px 14px auto;align-items:center;justify-items:center;padding:9px 6px;text-align:center;min-width:0}
.stat+.stat{border-inline-start:1px solid var(--divider-color,rgba(127,127,127,.2))}
/* The three figures sit side by side in one strip, so they light up from inside instead of getting a ring. */
.stats .stat{box-shadow:none !important;transition:background-color .2s ease}
@media (hover:hover){.stats .stat[data-a]:hover{background-color:color-mix(in srgb,var(--wv-acc) 12%,transparent)}}
.stat small{grid-row:1;display:block;width:100%;line-height:14px;font-size:11px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.stat b{grid-row:2;display:block;width:100%;line-height:20px;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.stat i{grid-row:3;display:block;width:100%;min-height:14px;line-height:14px;font-style:normal;font-size:10.5px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.stat .bar{grid-row:4;height:3px;margin:5px 8px 0;border-radius:3px;background:color-mix(in srgb,var(--primary-text-color) 12%,transparent);overflow:hidden}
.stat .bar span{display:block;height:100%;border-radius:3px;background:var(--wv-acc)}
/* Alerts look the same in every card: a light tint of the alert colour over the whole tile, the value in that colour. */
.stat.warn{background-image:linear-gradient(color-mix(in srgb,var(--wv-mid) 16%,transparent),color-mix(in srgb,var(--wv-mid) 16%,transparent))}
.stat.danger{background-image:linear-gradient(color-mix(in srgb,var(--wv-closed) 16%,transparent),color-mix(in srgb,var(--wv-closed) 16%,transparent))}
.stat.warn b{color:var(--wv-mid)}.stat.danger b{color:var(--wv-closed)}
.stat.warn .bar span{background:var(--wv-mid)}.stat.danger .bar span{background:var(--wv-closed)}
.acts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}
.acts.two{grid-template-columns:repeat(2,minmax(0,1fr))}
.act{display:flex;align-items:center;justify-content:center;gap:6px;min-width:0;padding:9px 8px;border-radius:14px;font-size:13px;font-weight:600;background:var(--secondary-background-color,rgba(127,127,127,.1))}
.act ha-icon{--mdc-icon-size:19px;color:var(--wv-acc);flex:none}
.act span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* All buttons share one style: the main button only adds a light tint of what it does (open blue, close red, confirm orange). */
.act.main{--b:var(--wv-acc);color:var(--b);background-image:linear-gradient(color-mix(in srgb,var(--b) 18%,transparent),color-mix(in srgb,var(--b) 18%,transparent))}
.act.main.closing{--b:var(--wv-closed)}
.act.main.confirm{--b:var(--wv-mid)}
.act.main ha-icon{color:inherit}
/* Like the AC card's power button: a glow in its own colour on hover, and a small press. */
.act.main:not(:disabled):hover{box-shadow:0 4px 14px color-mix(in srgb,var(--b) 30%,transparent),0 0 0 1px color-mix(in srgb,var(--b) 45%,transparent),inset 0 0 0 999px color-mix(in srgb,var(--b) 8%,transparent)}
.act.main:not(:disabled):active{transform:scale(.96)}
.act.warn{background-image:linear-gradient(color-mix(in srgb,var(--wv-closed) 16%,transparent),color-mix(in srgb,var(--wv-closed) 16%,transparent))}
.act.warn span{color:var(--wv-closed)}
/* Something inside Settings needs attention (failed self-check, temperature alarm, a limit reached): the same tint. */
.act.soon{background-image:linear-gradient(color-mix(in srgb,var(--wv-mid) 16%,transparent),color-mix(in srgb,var(--wv-mid) 16%,transparent))}
.act.soon span{color:var(--wv-mid)}
.use.danger{color:var(--wv-closed);font-weight:600}
.note{margin-top:10px;padding:10px 12px;border-radius:12px;font-size:12.5px;background:color-mix(in srgb,var(--wv-mid) 12%,transparent);color:var(--primary-text-color)}
.msg{margin-top:10px;padding:10px 12px;border-radius:12px;font-size:13px;background:color-mix(in srgb,var(--wv-closed) 12%,transparent);color:var(--wv-closed)}
/* Pop-ups: inside the card, smaller than it, with Back. */
.layer{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:stretch;justify-content:center;padding:6px;border-radius:var(--ha-card-border-radius,24px);overflow:clip}
/* Every pop-up sits in the middle of the card, each at its own size. Settings keeps the height of its tallest page; the list of water sensors has one fixed size and scrolls
   inside only when it is longer. */
.layer>.sheet{flex:0 1 auto}
.layer>.sheet.list{height:min(100%,380px)}
.scrim{position:absolute;inset:0;border:0;border-radius:inherit;background:transparent;-webkit-backdrop-filter:none;backdrop-filter:none;cursor:default}
.sheet{position:relative;width:100%;max-height:100%;display:flex;flex-direction:column;overflow:hidden;color:var(--primary-text-color);border-radius:var(--ha-card-border-radius,24px);border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,rgba(127,127,127,.25));background:var(--card-popup-background,var(--ha-dialog-surface-background,color-mix(in srgb,var(--card-background-color,#fff) 60%,transparent)));-webkit-backdrop-filter:var(--card-popup-backdrop-filter,var(--ha-dialog-surface-backdrop-filter,blur(10px) saturate(1.2)));backdrop-filter:var(--card-popup-backdrop-filter,var(--ha-dialog-surface-backdrop-filter,blur(10px) saturate(1.2)));box-shadow:var(--dialog-box-shadow,0 12px 32px rgba(0,0,0,.3));}
/* Opens once with a short animation; Settings keeps one size for all its tabs: the height of its tallest page (set from the script),
   never taller than the card. A longer page scrolls inside. */
.sheet.enter{animation:wv-in .2s ease-out}
@keyframes wv-in{from{opacity:0}to{opacity:1}} /* a fade only: nothing grows or moves after it appears */
.sheet header{display:flex;align-items:center;gap:10px;padding:10px 14px 6px}
.sheet h2{margin:0;font-size:16px;font-weight:600}
.back{display:inline-flex;align-items:center;gap:2px;min-height:34px;margin-inline-start:-6px;padding:4px 12px 4px 4px;border:0;border-radius:999px;color:color-mix(in srgb,var(--wv-acc) 55%,var(--primary-text-color));background:color-mix(in srgb,var(--wv-acc) 13%,transparent);font:inherit;font-weight:600;cursor:pointer}
.back:hover{background:color-mix(in srgb,var(--wv-acc) 22%,transparent)}
.back ha-icon{--mdc-icon-size:22px}
[dir=rtl] .back ha-icon{transform:scaleX(-1)}
.sbody{flex:1 1 auto;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:auto;padding:2px 14px 14px;display:grid;gap:6px;align-content:start}
.sbody h3{margin:8px 2px 0;font-size:12.5px;font-weight:600;color:var(--secondary-text-color)}
.row{display:flex;align-items:center;gap:10px;min-height:36px;padding:4px 10px;width:100%;text-align:start;border-radius:12px;background:var(--secondary-background-color,rgba(127,127,127,.08))}
.row ha-icon{--mdc-icon-size:19px;color:var(--wv-acc);flex:none}
.row .k{flex:1;min-width:0;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lnk{cursor:pointer;border-radius:6px;padding:0 2px;transition:background .15s,box-shadow .15s}.lnk:hover{background:color-mix(in srgb,var(--wv-acc) 16%,transparent)}.row.tap{cursor:pointer;transition:box-shadow .18s,background .15s}.row.tap :is(input,select){cursor:auto}.swb{display:flex;padding:4px;margin:-4px;border:0;border-radius:999px;background:none;cursor:pointer;flex:none}
.row .k .sub{display:block;font-size:11px;color:var(--secondary-text-color)}
.row .v{font-size:13px;font-weight:600;font-variant-numeric:tabular-nums}
.row.danger{background-image:linear-gradient(color-mix(in srgb,var(--wv-closed) 16%,transparent),color-mix(in srgb,var(--wv-closed) 16%,transparent))}
.row.danger .v{color:var(--wv-closed)}
.row.warn{background-image:linear-gradient(color-mix(in srgb,var(--wv-mid) 16%,transparent),color-mix(in srgb,var(--wv-mid) 16%,transparent))}
.row.warn .v{color:var(--wv-mid)}
.row input{width:76px;font:inherit;font-size:13px;padding:5px 8px;border-radius:9px;border:1px solid var(--divider-color,#ccc);background:var(--card-background-color,#fff);color:var(--primary-text-color);text-align:center;color-scheme:light dark}
.row select{font:inherit;font-size:12.5px;padding:5px 6px;border-radius:9px;border:1px solid var(--divider-color,#ccc);background:var(--card-background-color,#fff);color:var(--primary-text-color)}
.row .u{font-size:11.5px;color:var(--secondary-text-color)}
.sw{width:38px;height:22px;border-radius:11px;background:var(--divider-color,#bbb);position:relative;flex:none;transition:background .2s}
.sw::after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:inset-inline-start .2s}
[aria-checked=true] .sw{background:var(--wv-acc)}
[aria-checked=true] .sw::after{inset-inline-start:19px}
.mini{padding:5px 12px;border-radius:999px;font-size:12px;font-weight:600;color:var(--wv-acc);background:color-mix(in srgb,var(--wv-acc) 14%,transparent)}
.mini.confirm{color:var(--text-primary-color,#fff);background:var(--wv-mid)}
.mini:not(:disabled):not(.confirm):hover{background:color-mix(in srgb,var(--wv-acc) 24%,transparent)}
.tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;padding:3px;border-radius:999px;border:1px solid var(--divider-color,rgba(127,127,127,.25));background:var(--secondary-background-color,rgba(127,127,127,.1));margin-bottom:4px}
.tabs button{display:flex;align-items:center;justify-content:center;gap:4px;min-width:0;padding:6px 4px;border-radius:999px;font-size:12px}
.tabs button ha-icon{--mdc-icon-size:16px;flex:none}
.tabs button span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tabs button.soon:not([aria-pressed=true]){background-image:linear-gradient(color-mix(in srgb,var(--wv-mid) 18%,transparent),color-mix(in srgb,var(--wv-mid) 18%,transparent));color:var(--wv-mid)}
.tabs button.warn:not([aria-pressed=true]){background-image:linear-gradient(color-mix(in srgb,var(--wv-closed) 18%,transparent),color-mix(in srgb,var(--wv-closed) 18%,transparent));color:var(--wv-closed)}
.tabs button[aria-pressed=true]{background:var(--pick-bg);color:var(--pick-fg);box-shadow:var(--pick-ring);font-weight:600}
.hint{font-size:11.5px;color:var(--secondary-text-color);padding:0 4px}
`;

class WaterValveCard extends HTMLElement {
  static getConfigElement() { return document.createElement("water-valve-card-editor"); }
  static getStubConfig(hass) {
    const v = Object.keys(hass?.states || {}).find((id) => id.startsWith("valve.") && hass.entities?.[id]?.device_id && Object.values(hass.entities).some((e) => e.device_id === hass.entities[id].device_id && /_daily_water_usage$/.test(e.entity_id)));
    return { entity: v || "" };
  }
  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error("Invalid configuration");
    if (config.entity && !/^valve\.[a-z0-9_]+$/.test(config.entity)) throw new Error("entity must be a valve entity");
    if (config.image !== undefined && !/^\/(?:local|api|hacsfiles)\/[^?#\s"'<>]+(?:\?[^#\s"'<>]*)?$/.test(config.image)) throw new Error("image must be a local /local/, /api/ or /hacsfiles/ path");
    this._config = config;
    this._roles = undefined;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.addEventListener("click", (e) => this._click(e));
      this.shadowRoot.addEventListener("change", (e) => this._change(e));
      // Enter or Space on a tappable label works like a tap.
      this.shadowRoot.addEventListener("keydown", (e) => { const el = e.target; if ((e.key === "Enter" || e.key === " ") && el?.getAttribute?.("role") === "button" && el.localName !== "button") { e.preventDefault(); el.click(); } });
    }
    this._render();
  }
  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (!this._roles && hass.entities && this._config) this._resolve();
    if (!first && !this._changed(hass)) return;
    // Do not redraw while a number or list in the settings is being edited.
    const ae = this.shadowRoot?.activeElement;
    if (ae && (ae.tagName === "INPUT" || ae.tagName === "SELECT")) return;
    this._render();
  }
  connectedCallback() { window.addEventListener("keydown", this._keys); }
  disconnectedCallback() { window.removeEventListener("keydown", this._keys); }
  _keys = (ev) => { if (ev.key === "Escape" && this._sheet) { this._sheet = undefined; this._render(); } };
  getCardSize() { return 5; }
  getGridOptions() { return { columns: 12, rows: "auto", min_columns: 6 }; }

  get _lang() { return langOf(this._config, this._hass); }
  _t(k, v) { return tr(this._lang, k, v); }
  get _entity() { return this._config?.entity || WaterValveCard.getStubConfig(this._hass).entity; }
  _resolve() {
    if (!this._entity) return;
    const overrides = this._config.mapping_mode === "manual" ? { ...(this._config.helpers || {}), ...(this._config.entities || {}) } : {};
    // Automatic mode resolves every card role from the conventional entity ids.
    // Manual mode uses only the entities selected in the editor (with legacy price_entity support).
    if (this._config.mapping_mode === "manual" && this._config.price_source === "sensor" && !overrides.price) overrides.price = this._config.price_entity || "";
    if (this._config.mapping_mode === "manual" && this._config.people_source === "manual") delete overrides.people;
    this._roles = resolveRoles(this._entity, this._hass.entities, overrides);
    // The safety automation (also read from the older "entities: safety" option).
    const safety = this._config.safety || this._config.entities?.safety;
    if (safety) this._roles.safety = safety;
  }
  _s(role) { const id = this._roles?.[role]; return id ? this._hass?.states[id] : undefined; }
  _n(role) { return num(this._s(role)?.state); }
  _l(role) { const s = this._s(role); return toLitres(num(s?.state), s?.attributes?.unit_of_measurement); }
  _on(role) { return this._s(role)?.state === "on"; }
  _leaks() { return leakSensorIds(this._config, this._hass).map((id) => this._hass.states[id]); }
  _changed(hass) {
    const ids = [...Object.values(this._roles || {}), ...this._leaks().map((s) => s.entity_id)];
    const next = { __l: hass.locale?.language };
    let changed = next.__l !== this._seen?.__l;
    for (const id of ids) { next[id] = hass.states[id]; if (next[id] !== this._seen?.[id]) changed = true; }
    this._seen = next;
    return changed;
  }
  _call(domain, service, data) {
    return this._hass.callService(domain, service, data).catch((err) => { this._message = err?.message || this._t("error"); this._render(); });
  }
  _arm(key) {
    if (this._confirm === key) { this._confirm = undefined; return true; }
    this._confirm = key; clearTimeout(this._confirmTimer);
    this._confirmTimer = setTimeout(() => { this._confirm = undefined; this._render(); }, 4000);
    this._render();
    return false;
  }

  _click(e) {
    const path = e.composedPath();
    const el = path.find((n) => n && n.dataset && n.dataset.a);
    // Typing a number or choosing from a list stays in the field; the rest of the row opens its sensor.
    const field = path.findIndex((n) => n && /^(INPUT|SELECT|TEXTAREA|OPTION)$/.test(n.tagName));
    if (field !== -1 && field < path.indexOf(el)) return;
    if (!el || el.disabled) return;
    const a = el.dataset.a, v = el.dataset.v;
    switch (a) {
      case "valve": {
        if (!this._arm("valve")) return;
        const open = this._s("valve")?.state === "closed";
        this._call("valve", open ? "open_valve" : "close_valve", { entity_id: this._roles.valve });
        break;
      }
      case "sheet": this._sheet = v; this._message = ""; break;
      case "close": this._sheet = undefined; this._flowMsg = ""; break;
      case "info": this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: v }, bubbles: true, composed: true })); return;
      case "toggle": this._call("homeassistant", this._on(v) ? "turn_off" : "turn_on", { entity_id: this._roles[v] }); return;
      case "check": if (!this._arm("check")) return; this._call("button", "press", { entity_id: this._roles.self_check }); break;
      case "flowsave": this._saveFlow(); return;
      case "page": this._page = v; break;
      default: return;
    }
    this._render();
  }
  async _change(e) {
    const t = e.composedPath()[0];
    const role = t?.dataset?.set;
    if (!role) return;
    const id = this._roles[role];
    if (!id) return;
    if (t.tagName === "SELECT") this._call("select", "select_option", { entity_id: id, option: t.value });
    else if (role === "flow_window" || role === "flow_round") return;
    else this._call(id.split(".")[0], "set_value", { entity_id: id, value: Number(t.value) });
  }
  // The options of the helper behind the flow sensor (its time window and rounding).
  // Only the flow helper the card made itself (its own derivative at the card's entity id); any other flow sensor is left alone.
  _ownFlow() { const v = this._roles.valve; return !!(v && this._roles.flow && this._roles.flow === helperId("flow", objectId(v))); }
  async _openFlowOptions() {
    if (!this._ownFlow()) throw new Error("not the card's own flow helper");
    const reg = await this._hass.callWS({ type: "config/entity_registry/get", entity_id: this._roles.flow });
    if (reg.platform !== "derivative") throw new Error("not the card's own flow helper");
    return this._hass.callApi("POST", "config/config_entries/options/flow", { handler: reg.config_entry_id, show_advanced_options: true });
  }
  async _saveFlow() {
    const win = Number(this.shadowRoot.querySelector("[data-set=flow_window]")?.value);
    const rnd = Number(this.shadowRoot.querySelector("[data-set=flow_round]")?.value);
    try {
      let f = await this._openFlowOptions();
      const data = {};
      for (const s of f.data_schema || []) { const d = s.description?.suggested_value ?? s.default; if (d !== undefined) data[s.name] = d; }
      if (win > 0) { const mins = Math.floor(win), secs = Math.round((win - mins) * 60); data.time_window = { hours: 0, minutes: mins, seconds: secs }; if ("max_sub_interval" in data) data.max_sub_interval = { hours: 0, minutes: mins, seconds: secs }; }
      if (rnd >= 0) data.round = rnd;
      f = await this._hass.callApi("POST", `config/config_entries/options/flow/${f.flow_id}`, data);
      if (f.type !== "create_entry") throw new Error(JSON.stringify(f.errors || f.type));
      this._message = ""; this._flowMsg = this._t("saved");
    } catch (err) { this._flowMsg = err?.message || this._t("error"); }
    this._render();
  }
  async _loadFlowOptions() {
    if (this._flowOpts !== undefined || !this._hass?.user?.is_admin || !this._s("flow") || !this._ownFlow()) return;
    this._flowOpts = null;
    try {
      const f = await this._openFlowOptions();
      const get = (n) => { const s = (f.data_schema || []).find((x) => x.name === n); return s?.description?.suggested_value ?? s?.default; };
      const w = get("time_window") || {};
      this._flowOpts = { window: (w.hours || 0) * 60 + (w.minutes || 0) + (w.seconds || 0) / 60, round: get("round") };
      await this._hass.callApi("DELETE", `config/config_entries/options/flow/${f.flow_id}`).catch(() => {});
    } catch (_e) { this._flowOpts = false; }
    this._render();
  }

  // ---------- render ----------
  // A round smart actuator over a stainless steel valve body, on a clear pipe. A light ring around the dark face
  // fills with the opening in the status colour (water blue open, warning partly open, error closed). The water itself shows the flow: while it flows, the
  // water inside the pipe streams and ripples (faster with more flow); when it stands still, so does the water.
  // After the valve the pipe fills with how far the valve is open, and is empty when it is closed.
  _heroSvg(tone, pos, flowing, speed) {
    const RC = 2 * Math.PI * 29;
    const word = tone === "closed" ? this._t("closed") : tone === "mid" ? this._t("partly_short") : tone === "off" ? this._t("unavailable") : this._t("open");
    const down = pos === undefined ? (tone === "open" ? 1 : tone === "closed" ? 0 : 0.5) : Math.max(0, Math.min(1, pos / 100));
    const dur = Math.max(0.35, speed * 0.7).toFixed(2);
    // Two layers move to the right at different speeds (slow waves underneath, faster streaks and bubbles on top),
    // so the water looks like it flows instead of repeating one pattern.
    const move = (w, k) => flowing ? `<animateTransform attributeName="patternTransform" type="translate" from="0 0" to="${w} 0" dur="${(dur * k).toFixed(2)}s" repeatCount="indefinite"/>` : "";
    const up = tone === "off" ? 0.35 : 1;
    const lvl = Math.max(0, Math.min(1, down)); // water height after the valve
    const dh = (18 * (0.25 + 0.75 * lvl)).toFixed(1);
    const nut = (x) => `<g><rect x="${x}" y="66" width="22" height="38" rx="2" fill="url(#wv-nut)" stroke="#6f7a82" stroke-width=".5"/><path d="M${x} 75h22M${x} 95h22" stroke="rgba(0,0,0,.2)"/><path d="M${x + 5} 66v38M${x + 17} 66v38" stroke="rgba(255,255,255,.35)"/></g>`;
    return `<svg viewBox="0 0 320 140" class="${flowing ? "flowing" : ""}" aria-hidden="true">
      <defs>
        <linearGradient id="wv-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,255,255,.55)"/><stop offset=".18" stop-color="rgba(255,255,255,.12)"/><stop offset=".8" stop-color="rgba(255,255,255,.05)"/><stop offset="1" stop-color="rgba(255,255,255,.3)"/></linearGradient>
        <linearGradient id="wv-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--wv-acc) 55%,#fff)"/><stop offset=".45" style="stop-color:var(--wv-acc)"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--wv-acc) 65%,#000)"/></linearGradient>
        <pattern id="wv-waves" width="120" height="22" patternUnits="userSpaceOnUse">
          <g fill="none" stroke-linecap="round">
            <path d="M0 6 C20 4.2 40 7.8 60 6 C80 4.2 100 7.8 120 6" stroke="rgba(255,255,255,.42)" stroke-width="2"/>
            <path d="M0 13 C20 14.6 40 11.4 60 13 C80 14.6 100 11.4 120 13" stroke="rgba(255,255,255,.16)" stroke-width="3"/>
            <path d="M0 18.5 C30 17.4 30 19.6 60 18.5 C90 17.4 90 19.6 120 18.5" stroke="rgba(0,30,60,.18)" stroke-width="2"/>
          </g>
          ${move(120, 2.4)}
        </pattern>
        <pattern id="wv-streaks" width="90" height="22" patternUnits="userSpaceOnUse">
          <g stroke-linecap="round" fill="none">
            <path d="M6 5h18" stroke="rgba(255,255,255,.55)" stroke-width="1.4"/>
            <path d="M48 8.5h9" stroke="rgba(255,255,255,.35)" stroke-width="1.1"/>
            <path d="M26 12h22" stroke="rgba(255,255,255,.22)" stroke-width="1.2"/>
            <path d="M66 15.5h14" stroke="rgba(255,255,255,.3)" stroke-width="1.1"/>
            <path d="M2 17h7" stroke="rgba(255,255,255,.2)" stroke-width="1"/>
          </g>
          <g fill="rgba(255,255,255,.55)"><circle cx="40" cy="6" r="1.1"/><circle cx="74" cy="10" r=".8"/><circle cx="15" cy="13.5" r=".9"/><circle cx="58" cy="17" r="1.2" fill-opacity=".6"/></g>
          ${move(90, 1)}
        </pattern>
        <filter id="wv-ripple" x="-5%" y="-30%" width="110%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.09" numOctaves="2" seed="4"></feTurbulence><feDisplacementMap in="SourceGraphic" scale="${flowing ? 2.5 : 1.5}" xChannelSelector="R" yChannelSelector="G"/></filter>
        <linearGradient id="wv-steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f7a82"/><stop offset=".3" stop-color="#f1f4f6"/><stop offset=".55" stop-color="#a3aeb5"/><stop offset="1" stop-color="#4f5a62"/></linearGradient>
        <linearGradient id="wv-nut" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7c878f"/><stop offset=".3" stop-color="#f2f5f7"/><stop offset=".6" stop-color="#b3bdc3"/><stop offset="1" stop-color="#6b767e"/></linearGradient>
        <linearGradient id="wv-ss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8c979e"/><stop offset=".2" stop-color="#f4f7f8"/><stop offset=".5" stop-color="#c3ccd1"/><stop offset=".8" stop-color="#9aa5ac"/><stop offset="1" stop-color="#626d75"/></linearGradient>
        <radialGradient id="wv-face" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#3a4350"/><stop offset="1" stop-color="#141920"/></radialGradient>
        <linearGradient id="wv-bezel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e3e9ec"/><stop offset="1" stop-color="#b9c3c9"/></linearGradient>
        <clipPath id="wv-in"><rect x="6" y="74" width="104" height="22" rx="4"/></clipPath>
        <clipPath id="wv-out"><rect x="210" y="74" width="104" height="22" rx="4"/></clipPath>
      </defs>
      <rect x="0" y="70" width="10" height="30" rx="2" fill="url(#wv-steel)"/><rect x="310" y="70" width="10" height="30" rx="2" fill="url(#wv-steel)"/>
      <rect x="6" y="72" width="104" height="26" rx="5" fill="rgba(10,25,40,.55)"/>
      <rect x="210" y="72" width="104" height="26" rx="5" fill="rgba(10,25,40,.55)"/>
      <g clip-path="url(#wv-in)" opacity="${up}"><rect x="-60" y="74" width="200" height="22" fill="url(#wv-water)" filter="url(#wv-ripple)"/>${flowing ? `<g filter="url(#wv-ripple)"><rect x="-60" y="74" width="200" height="22" fill="url(#wv-waves)"/><rect x="-60" y="74" width="200" height="22" fill="url(#wv-streaks)"/></g>` : ""}</g>
      <g clip-path="url(#wv-out)" opacity="${lvl > 0 ? 1 : 0}"><rect x="150" y="${(96 - +dh).toFixed(1)}" width="200" height="${dh}" fill="url(#wv-water)" filter="url(#wv-ripple)"/>${flowing ? `<g filter="url(#wv-ripple)"><rect x="150" y="${(96 - +dh).toFixed(1)}" width="200" height="${dh}" fill="url(#wv-waves)"/><rect x="150" y="${(96 - +dh).toFixed(1)}" width="200" height="${dh}" fill="url(#wv-streaks)"/></g>` : ""}</g>
      <rect x="6" y="72" width="104" height="26" rx="5" fill="url(#wv-glass)" stroke="rgba(255,255,255,.4)"/>
      <rect x="210" y="72" width="104" height="26" rx="5" fill="url(#wv-glass)" stroke="rgba(255,255,255,.4)"/>
      <rect x="14" y="75" width="88" height="2.5" rx="1.2" fill="rgba(255,255,255,.7)"/><rect x="218" y="75" width="88" height="2.5" rx="1.2" fill="rgba(255,255,255,.7)"/>
      ${nut(104)}${nut(194)}
      <rect x="124" y="64" width="72" height="42" rx="6" fill="url(#wv-ss)" stroke="#6f7a82" stroke-width=".6"/>
      <path d="M124 70 h72 M124 100 h72" stroke="rgba(255,255,255,.55)"/>
      <path d="M136 64 v42 M184 64 v42" stroke="rgba(0,0,0,.18)"/>
      <rect x="140" y="78" width="40" height="14" rx="2" fill="rgba(0,0,0,.08)"/>
      <rect x="150" y="58" width="20" height="8" fill="url(#wv-ss)"/>
      <rect x="146" y="54" width="28" height="6" rx="2" fill="#5d6870"/>
      <circle cx="160" cy="34" r="33" fill="url(#wv-bezel)" stroke="rgba(0,0,0,.25)" stroke-width=".6"/>
      <circle cx="160" cy="34" r="29" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="3.2"/>
      <circle class="ring" cx="160" cy="34" r="29" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="${(RC * Math.max(0.015, down)).toFixed(1)} ${RC.toFixed(1)}" transform="rotate(-90 160 34)"/>
      <circle cx="160" cy="34" r="25" fill="url(#wv-face)"/>
      <text x="160" y="37" text-anchor="middle" font-size="13" font-weight="600" fill="#fff">${pos === undefined ? "—" : Math.round(pos) + "%"}</text>
      <text class="ringtxt" x="160" y="48" text-anchor="middle" font-size="7">${esc(word)}</text>
      ${this._roles?.flow ? `<rect class="hit" data-a="info" data-v="${esc(this._roles.flow)}" x="0" y="66" width="104" height="38"/><rect class="hit" data-a="info" data-v="${esc(this._roles.flow)}" x="216" y="66" width="104" height="38"/>` : ""}
      <rect class="hit" data-a="info" data-v="${esc(this._roles?.valve || "")}" x="104" y="60" width="112" height="50"/>
      <circle class="hit" data-a="info" data-v="${esc(this._roles?.position || this._roles?.valve || "")}" cx="160" cy="34" r="34"/>
    </svg>`;
  }
  _stat(cls, label, value, sub, bar, role) {
    const id = this._roles?.[role];
    return `<button class="stat ${cls}" ${id ? `data-a="info" data-v="${esc(id)}"` : ""}><small>${esc(label)}</small><b>${esc(value)}</b>${sub ? `<i>${esc(sub)}</i>` : ""}${bar !== undefined ? `<div class="bar"><span style="width:${Math.max(0, Math.min(100, bar))}%"></span></div>` : ""}</button>`;
  }
  _render() {
    if (!this.shadowRoot || !this._config) return;
    const h = this._hass;
    if (!h) { this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card></ha-card>`; return; }
    if (!this._roles) this._resolve();
    const valve = this._s("valve");
    if (!valve) { this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card><div class="msg">No water valve found. Pick one in the card editor.</div></ha-card>`; return; }
    const state = valve.state, pos = this._n("position"), tone = valveTone(pos, state);
    const toneVar = { open: "var(--wv-acc)", closed: "var(--wv-closed)", mid: "var(--wv-mid)", off: "var(--disabled-text-color,#888)" }[tone];
    const flow = toLpm(this._n("flow"), this._s("flow")?.attributes?.unit_of_measurement), flowing = flow !== undefined && flow > 0.05 && tone !== "closed";
    const speed = flow ? Math.max(0.45, Math.min(2.4, 2.6 - flow / 8)).toFixed(2) : 2;
    const leaks = this._leaks(), wet = leaks.filter(isWet);
    const name = this._config.name || valve.attributes.friendly_name || "Water";
    const stateText = state === "unavailable" ? this._t("unavailable") : state === "opening" ? this._t("opening") : state === "closing" ? this._t("closing")
      : tone === "closed" ? this._t("closed") : tone === "mid" ? this._t("partly", { p: Math.round(pos) }) : this._t("open");
    const chip = wet.length ? { t: this._t("leak"), i: "mdi:water-alert", c: "var(--wv-closed)" }
      : { t: tone === "closed" ? this._t("closed") : tone === "mid" ? this._t("partly", { p: Math.round(pos) }) : tone === "off" ? this._t("unavailable") : this._t("open"), i: tone === "closed" ? "mdi:pipe-valve" : "mdi:water-check", c: toneVar };
    const d = this._l("daily"), dl = this._l("daily_limit"), s = this._l("session"), mo = this._l("month"), price = this._n("price");
    // Calculate the displayed bill from the currently mapped price and people
    // count. This keeps the card in sync when either source changes, even if an
    // older cost helper still contains a formula generated from previous setup.
    const measuredCost = this._n("cost");
    const usageM3 = mo === undefined ? undefined : mo / 1000;
    const people = this._config.mapping_mode === "manual" && this._config.people_source === "manual"
      ? (num(this._config.people_count) ?? 3) : (this._n("people") ?? 3);
    const householdQuotaM3 = people * 3.5;
    const discountedM3 = usageM3 === undefined ? undefined : Math.min(usageM3, householdQuotaM3);
    const fullPriceM3 = usageM3 === undefined ? undefined : Math.max(usageM3 - householdQuotaM3, 0);
    const manualPeopleEntry = this._config.mapping_mode === "manual" && this._config.people_source === "manual";
    const calculatedCost = price !== undefined && discountedM3 !== undefined
      ? discountedM3 * price + fullPriceM3 * price * 1.8376470588 : undefined;
    const cost = calculatedCost !== undefined ? calculatedCost : measuredCost;
    const dailyCls = this._on("daily_alarm") || (d !== undefined && dl && d >= dl) ? "danger" : d !== undefined && dl && d >= dl * 0.8 ? "warn" : "";
    const missing = REQUIRED_ROLES.filter((r) => (r !== "people" || this._config.mapping_mode !== "manual" || this._config.people_source !== "manual") && !this._s(r));
    const currency = this._s("cost")?.attributes?.unit_of_measurement || currencySymbol(h);
    const armed = this._confirm === "valve";
    const mainLabel = armed ? this._t("confirm") : state === "closed" ? this._t("turn_on") : this._t("turn_off");
    const dir = this._lang === "he" ? "rtl" : "ltr";
    const fl = flow === undefined ? "—" : flowing ? flow.toFixed(flow < 10 ? 1 : 0) : "0";
    // A redraw (a new value, another tab) keeps the pop-up where it is: no opening animation again, same scroll.
    const scroll = this.shadowRoot.querySelector(".sbody")?.scrollTop ?? 0;
    this._enter = this._sheet && this._sheet !== this._shown;
    this._shown = this._sheet;
    const html = `<style>${CSS}</style>
      <ha-card class="${wet.length ? "leak" : ""}" dir="${dir}" style="--tone:${toneVar}">
        <div class="top head">
          <button class="badge ${this._config.image ? "photo" : ""}" title="${esc(h.devices?.[h.entities?.[this._roles.valve]?.device_id]?.name_by_user || h.devices?.[h.entities?.[this._roles.valve]?.device_id]?.name || "")}">${this._config.image ? `<img src="${esc(this._config.image)}" alt="">` : `<ha-icon icon="${tone === "closed" ? "mdi:water-off" : "mdi:pipe-valve"}"></ha-icon>`}</button>
          <div class="ttl"><b>${esc(name)}</b><small><span class="lnk" role="button" tabindex="0" data-a="info" data-v="${esc(this._roles.position || this._roles.valve)}">${esc(stateText)}</span> · <span class="lnk" role="button" tabindex="0" data-a="info" data-v="${esc(this._roles.flow || this._roles.valve)}">${esc(flowing ? this._t("flowing") : this._t("no_flow"))}</span></small></div>
          <button class="chip" data-a="${wet.length ? "sheet" : "info"}" data-v="${wet.length ? "leaks" : esc(this._roles.valve)}" style="--tone:${chip.c}"><ha-icon icon="${chip.i}"></ha-icon>${esc(chip.t)}</button>
        </div>
        <div class="hero">${this._heroSvg(tone, pos, flowing, speed)}</div>
        <button class="read" data-a="info" data-v="${esc(this._roles.flow || "")}" ${this._s("flow") ? "" : "disabled"}><b>${esc(fl)}</b><span>${this._t("lmin")}</span></button>
        <button class="use ${this._on("single_alarm") ? "danger" : ""}" title="${esc(this._t("this_use_hint"))}" data-a="info" data-v="${esc(this._roles.session || "")}" ${this._s("session") ? "" : "disabled"}>${this._t("this_use")}: ${esc(litres(s))}</button>
        <div class="stats">
          ${this._stat(dailyCls, this._t("today"), litres(d), dl ? this._t("of", { v: litres(dl) }) : "", d !== undefined && dl ? (d / dl) * 100 : undefined, "daily")}
          ${this._stat("", this._t("month"), this._monthUsageText(mo), "", undefined, "month")}
          ${this._stat("", this._t("cost"), cost === undefined ? "—" : `${currency}${cost.toFixed(cost < 100 ? 2 : 0)}`, price !== undefined ? `${price} ${currency}${this._t("per_m3")}` : "", undefined, "cost")}
        </div>
        <div class="acts ${leaks.length ? "" : "two"}">
          <button class="act main ${state === "closed" ? "" : "closing"} ${armed ? "confirm" : ""}" data-a="valve" ${state === "unavailable" ? "disabled" : ""}><ha-icon icon="${state === "closed" ? "mdi:water" : "mdi:water-off"}"></ha-icon><span>${esc(mainLabel)}</span></button>
          ${leaks.length ? `<button class="act ${wet.length ? "warn" : ""}" data-a="sheet" data-v="leaks"><ha-icon icon="${wet.length ? "mdi:water-alert" : "mdi:water-check-outline"}"></ha-icon><span>${wet.length ? esc(this._t("leak")) : esc(this._t("n_dry", { n: leaks.length }))}</span></button>` : ""}
          <button class="act ${this._settingsAlert()}" data-a="sheet" data-v="settings"><ha-icon icon="mdi:cog-outline"></ha-icon><span>${this._t("settings")}</span></button>
        </div>
        ${missing.length && h.user?.is_admin ? `<div class="note">${this._t("missing")}</div>` : ""}
        ${this._message ? `<div class="msg">${esc(this._message)}</div>` : ""}
        ${this._sheetHtml(dir)}
      </ha-card>`;
    if (this.shadowRoot.children && [...this.shadowRoot.children].some((n) => n.localName === "ha-card")) morphInto(this.shadowRoot, html);
    else this.shadowRoot.innerHTML = html;
    this._fitSheet();
    if (!this._enter && scroll) { const b = this.shadowRoot.querySelector(".sbody"); if (b) b.scrollTop = scroll; }
    if (this._sheet === "settings") this._loadFlowOptions();
  }
  _monthUsageText(litresValue) {
    if (litresValue === undefined) return "—";
    const mode = this._config.month_display_unit || "auto";
    if (mode === "liters") return `${Math.round(litresValue)} L`;
    if (mode === "m3") return `${(litresValue / 1000).toFixed(litresValue >= 100000 ? 0 : 1)} m³`;
    return litres(litresValue);
  }
  // Settings: one fixed size for every tab, the height of its tallest page (hidden copies of all four pages, measured
  // once the pop-up is laid out). The last size is kept, so changing tabs never moves the window.
  _fitSheet() {
    if (!this.shadowRoot.querySelector(".sheet.full")) return;
    cancelAnimationFrame(this._fitRaf);
    this._fitRaf = requestAnimationFrame(() => {
      const sheet = this.shadowRoot.querySelector(".sheet.full");
      if (!sheet || !sheet.offsetWidth) return;
      const page = this._page;
      let height = 0;
      for (const p of ["limits", "sensors", "temp", "valve"]) {
        this._page = p;
        const probe = sheet.cloneNode(false);
        probe.classList.remove("full", "enter");
        probe.setAttribute("aria-hidden", "true");
        probe.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;width:${sheet.offsetWidth}px;height:auto;max-height:none`;
        probe.innerHTML = `${sheet.querySelector("header").outerHTML}<div class="sbody">${this._settingsBody()}</div>`;
        sheet.parentNode.appendChild(probe);
        height = Math.max(height, Math.ceil(probe.getBoundingClientRect().height));
        probe.remove();
      }
      this._page = page;
      if (height && height !== this._sheetH) { this._sheetH = height; sheet.style.height = `${height}px`; }
    });
  }
  _pageAlert(id) {
    if (id === "limits") return this._on("daily_alarm") || this._on("single_alarm") ? "warn" : "";
    if (id === "valve") return /error|fail/i.test(this._s("self_check_status")?.state ?? "") ? "soon" : "";
    if (id === "temp") { const ta = this._s("temp_alarm")?.state; return ta && !/normal|unknown|unavailable/i.test(ta) ? "soon" : ""; }
    return "";
  }
  _settingsAlert() {
    if (this._on("daily_alarm") || this._on("single_alarm")) return "warn";
    const st = this._s("self_check_status")?.state, ta = this._s("temp_alarm")?.state;
    return /error|fail/i.test(st ?? "") || (ta && !/normal/i.test(ta) && !/unknown|unavailable/.test(ta)) ? "soon" : "";
  }
  _sheetHtml(dir) {
    if (!this._sheet) return "";
    const title = this._sheet === "leaks" ? this._t("leaks") : this._t("settings");
    const body = this._sheet === "leaks" ? this._leaksBody() : this._settingsBody();
    return `<div class="layer" dir="${dir}"><button class="scrim" data-a="close" aria-label="${this._t("back")}"></button>
      <section class="sheet ${this._enter ? "enter" : ""} ${this._sheet === "settings" ? "full" : "list"}" ${this._sheet === "settings" && this._sheetH ? `style="height:${this._sheetH}px"` : ""} role="dialog" aria-label="${esc(title)}"><header><button class="back" data-a="close"><ha-icon icon="mdi:chevron-left"></ha-icon><span>${this._t("back")}</span></button><h2>${esc(title)}</h2></header>
      <div class="sbody">${body}</div></section></div>`;
  }
  _leaksBody() {
    const h = this._hass;
    const area = (s) => h.areas?.[h.entities?.[s.entity_id]?.area_id ?? h.devices?.[h.entities?.[s.entity_id]?.device_id]?.area_id]?.name;
    // The sensor's own name, without the generic ending ("Kitchen Water Sensor" → "Kitchen").
    const label = (s) => String(s.attributes.friendly_name || s.entity_id).replace(/\s+(water|leak|moisture)(\s+(leak|sensor|detector))*$/i, "").replace(/\s+sensor$/i, "") || s.entity_id;
    const rows = this._leaks().sort((a, b) => isWet(b) - isWet(a)).map((s) => `<button class="row ${isWet(s) ? "danger" : ""}" data-a="info" data-v="${esc(s.entity_id)}"><ha-icon icon="${isWet(s) ? "mdi:water-alert" : "mdi:water-check-outline"}"></ha-icon><span class="k">${esc(label(s))}${area(s) && !label(s).toLowerCase().startsWith(area(s).toLowerCase()) ? `<small class="sub">${esc(area(s))}</small>` : ""}</span><span class="v">${esc(isWet(s) ? this._t("wet") : s.state === "off" || /^dry$/i.test(s.state) ? this._t("dry") : s.state)}</span></button>`);
    return rows.join("") || `<div class="hint">—</div>`;
  }
  _numRow(role, icon, label, unit) {
    const s = this._s(role);
    if (!s) return "";
    const a = s.attributes;
    return `<div class="row tap" role="button" tabindex="0" data-a="info" data-v="${esc(this._roles[role])}"><ha-icon icon="${icon}"></ha-icon><span class="k">${esc(label)}</span><input type="number" data-set="${role}" value="${esc(s.state)}" min="${esc(a.min ?? "")}" max="${esc(a.max ?? "")}" step="${esc(a.step ?? "any")}"><span class="u">${esc(unit ?? a.unit_of_measurement ?? "")}</span></div>`;
  }
  _swRow(role, icon, label) {
    if (!this._s(role)) return "";
    return `<div class="row tap" role="button" tabindex="0" data-a="info" data-v="${esc(this._roles[role])}"><ha-icon icon="${icon}"></ha-icon><span class="k">${esc(label)}</span><button class="swb" data-a="toggle" data-v="${role}" role="switch" aria-checked="${this._on(role)}" aria-label="${esc(label)}"><span class="sw"></span></button></div>`;
  }
  _selRow(role, icon, label) {
    const s = this._s(role);
    if (!s) return "";
    const opts = (s.attributes.options || []).map((o) => `<option value="${esc(o)}" ${o === s.state ? "selected" : ""}>${esc(o === "memory" ? this._t("memory") : o.replace(/^\w/, (x) => x.toUpperCase()))}</option>`).join("");
    return `<div class="row tap" role="button" tabindex="0" data-a="info" data-v="${esc(this._roles[role])}"><ha-icon icon="${icon}"></ha-icon><span class="k">${esc(label)}</span><select data-set="${role}">${opts}</select></div>`;
  }
  // Settings come in four short pages, so none of them needs scrolling.
  _settingsBody() {
    const admin = this._hass.user?.is_admin;
    const pages = [["limits", "mdi:calendar-alert"], ["sensors", "mdi:water-pump"], ["temp", "mdi:thermometer-water"], ["valve", "mdi:pipe-valve"]];
    const page = this._page || "limits";
    const tabs = `<div class="tabs">${pages.map(([id, icon]) => `<button data-a="page" data-v="${id}" aria-pressed="${page === id}" class="${this._pageAlert(id)}"><ha-icon icon="${icon}"></ha-icon><span>${this._t("tab_" + id)}</span></button>`).join("")}</div>`;
    const out = [];
    if (page === "limits") {
      if (this._s("safety")) out.push(this._swRow("safety", "mdi:shield-check-outline", this._t("safety")));
      out.push(this._numRow("daily_limit", "mdi:calendar-alert", this._t("daily_limit"), "L"), this._numRow("single_limit", "mdi:water-alert-outline", this._t("single_limit"), "L"),
        this._swRow("close_daily", "mdi:pipe-valve", this._t("close_daily")), this._swRow("close_single", "mdi:pipe-valve", this._t("close_single")));
    } else if (page === "sensors") {
      if (this._config.price_source === "sensor") {
        if (this._s("price")) {
          const price = this._n("price");
          out.push(`<button class="row" data-a="info" data-v="${esc(this._roles.price)}"><ha-icon icon="mdi:cash"></ha-icon><span class="k">${this._t("price")}</span><span class="v">${price === undefined ? "—" : esc(price)} ${esc(currencySymbol(this._hass) + this._t("per_m3"))}</span></button>`);
        } else out.push(`<div class="hint">${this._t("ed_price_entity")}: —</div>`);
      } else out.push(this._numRow("price", "mdi:cash", this._t("price"), currencySymbol(this._hass) + this._t("per_m3")));
      const fo = this._flowOpts;
      if (this._s("flow") && admin && this._ownFlow() && this._flowOpts !== false) {
        out.push(fo ? `<div class="row tap" role="button" tabindex="0" data-a="info" data-v="${esc(this._roles.flow)}"><ha-icon icon="mdi:waves-arrow-right"></ha-icon><span class="k">${this._t("flow_window")}</span><input type="number" data-set="flow_window" min="0.5" max="60" step="0.5" value="${esc(+fo.window.toFixed(2))}"><span class="u">${this._t("minutes")}</span></div>
          <div class="row tap" role="button" tabindex="0" data-a="info" data-v="${esc(this._roles.flow)}"><ha-icon icon="mdi:decimal"></ha-icon><span class="k">${this._t("flow_round")}</span><input type="number" data-set="flow_round" min="0" max="4" step="1" value="${esc(fo.round ?? 2)}"><button class="mini" data-a="flowsave">${this._t("save")}</button></div>` : `<div class="hint">…</div>`);
        if (this._flowMsg) out.push(`<div class="hint">${esc(this._flowMsg)}</div>`);
      }
      const peopleCount = this._config.mapping_mode === "manual" && this._config.people_source === "manual" ? num(this._config.people_count) : this._n("people");
      if (peopleCount !== undefined) out.push(`<div class="row"><ha-icon icon="mdi:account-group"></ha-icon><span class="k">${this._t("ed_people_count")}</span><span class="v">${esc(peopleCount)}</span></div>`);
      if (this._s("month")) out.push(`<div class="hint">${this._t("month_resets")}</div>`);
      const missing = REQUIRED_ROLES.filter((r) => (r !== "people" || this._config.mapping_mode !== "manual" || this._config.people_source !== "manual") && !this._s(r));
      if (missing.length) out.push(`<div class="hint">${this._t("missing")}</div>`);
    } else if (page === "temp") {
      const wt = this._n("water_temp"), at = this._n("air_temp"), ta = this._s("temp_alarm")?.state;
      if (wt !== undefined) out.push(`<button class="row ${ta && !/normal/i.test(ta) ? "warn" : ""}" data-a="info" data-v="${esc(this._roles.water_temp)}"><ha-icon icon="mdi:thermometer-water"></ha-icon><span class="k">${this._t("water_temp")}</span><span class="v">${wt} °C</span></button>`);
      if (at !== undefined) out.push(`<button class="row" data-a="info" data-v="${esc(this._roles.air_temp)}"><ha-icon icon="mdi:thermometer"></ha-icon><span class="k">${this._t("air_temp")}</span><span class="v">${at} °C</span></button>`);
      out.push(this._numRow("temp_low", "mdi:thermometer-low", this._t("alarm_low"), "°C"), this._numRow("temp_high", "mdi:thermometer-high", this._t("alarm_high"), "°C"));
    } else {
      const st = this._s("self_check_status")?.state, bad = /error|fail/i.test(st ?? "");
      out.push(this._swRow("anti_rust", "mdi:autorenew", this._t("anti_rust")), this._selRow("power_fail", "mdi:power-plug-off-outline", this._t("power_fail")), this._selRow("weather", "mdi:weather-partly-rainy", this._t("weather")));
      if (this._s("self_check")) out.push(`<div class="row tap ${bad ? "warn" : ""}" role="button" tabindex="0" data-a="info" data-v="${esc(this._roles.self_check_status || this._roles.self_check)}"><ha-icon icon="${bad ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}"></ha-icon><span class="k">${this._t("self_check")} · ${esc(st ?? "—")}</span><button class="mini ${this._confirm === "check" ? "confirm" : ""}" data-a="check">${this._confirm === "check" ? this._t("confirm") : this._t("run_check")}</button></div>`);
    }
    if (!admin) out.push(`<div class="hint">${this._t("admin_only")}</div>`);
    return tabs + out.join("");
  }
}

// Where the alerts can go: the notify entities and the notify services of this Home Assistant.
function notifyTargets(hass, lang) {
  const ents = Object.keys(hass?.states || {}).filter((id) => id.startsWith("notify.")).map((id) => ({ value: id, label: hass.states[id].attributes.friendly_name || id }));
  const svcs = Object.keys(hass?.services?.notify || {}).filter((s) => !["send_message", "persistent_notification", "notify"].includes(s)).map((s) => ({ value: `notify.${s}`, label: `notify.${s}` }));
  return [{ value: ALL_PHONES, label: tr(lang, "ed_all_phones") }, { value: HA_NOTIFICATIONS, label: tr(lang, "ed_ha_notifications") }, ...ents, ...svcs];
}
class WaterValveCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    if (this._config.helpers?.total) { this._config.helpers = { ...this._config.helpers }; delete this._config.helpers.total; }
    if (this._config.entities?.total) { this._config.entities = { ...this._config.entities }; delete this._config.entities.total; if (!Object.keys(this._config.entities).length) delete this._config.entities; }
    this._render();
  }
  set hass(hass) {
    this._hass = hass;
    if (!this._labels && hass?.callWS) { this._labels = []; hass.callWS({ type: "config/label_registry/list" }).then((l) => { this._labels = l; this._render(); }).catch(() => {}); }
    if (this._form) this._form.hass = hass; else this._render();
  }
  get _lang() { return langOf(this._config, this._hass); }
  _render() {
    if (!this._config) return;
    const t = (k) => tr(this._lang, k);
    if (!this._form) {
      this._form = document.createElement("ha-form");
      const labels = { notify: "ed_notify", high_flow: "ed_high_flow", high_flow_minutes: "ed_high_flow_minutes", flow_min: "ed_flow_min", warn_after: "ed_warn_after", close_after: "ed_close_after", daily_cap: "ed_daily_cap", night_limit: "ed_night_limit", night_start: "ed_night_start", night_end: "ed_night_end", alert_only: "ed_alert_only", make: "ed_make_auto", create: "ed_create", image: "ed_image", leak_label: "ed_leak_label", leak_sensors: "ed_leak_sensors", safety: "ed_safety", entity: "ed_entity", name: "ed_name", language: "ed_language", setup: "ed_setup_run", setup_open: "ed_setup", price: "ed_price", price_source: "ed_price_source", price_entity: "ed_price_entity", people_entity: "ed_people_entity", people_source: "ed_people_source", people_count: "ed_people_count", flow_entity: "ed_flow_entity", month_entity: "ed_month_entity", cost_entity: "ed_cost_entity", month_display_unit: "ed_month_unit", mapping_mode: "ed_mapping_mode" };
      this._form.computeLabel = (s) => (labels[s.name] ? tr(this._lang, labels[s.name]) : s.name);
      this._form.addEventListener("value-changed", (ev) => {
        const v = { ...ev.detail.value };
        const run = v.setup && !this._config.setup;
        this._setupOpen = !!v.setup_open;
        const makeAuto = v.automation?.make && !this._config.automation?.make;
        if (v.automation) { v.automation = Object.fromEntries(Object.entries(v.automation).filter(([k, x]) => k !== "make" && x !== "" && x !== undefined && x !== null && !(Array.isArray(x) && !x.length))); if (!Object.keys(v.automation).length) delete v.automation; }
        delete v.setup; delete v.setup_open; if (!v.name) delete v.name; if (!v.safety) delete v.safety; else if (v.entities && Object.keys(v.entities).length === 1 && v.entities.safety) delete v.entities; if (!v.leak_label) delete v.leak_label; if (!v.image) delete v.image; if (!v.leak_sensors?.length) delete v.leak_sensors; if (v.language === "auto") delete v.language;
        const mappingMode = v.mapping_mode === "manual" ? "manual" : "auto";
        v.mapping_mode = mappingMode;
        if (!["liters", "m3"].includes(v.month_display_unit)) v.month_display_unit = "auto";
        v.price_source = v.price_source === "sensor" ? "sensor" : "manual";
        // One cost-source choice governs both household size and water price.
        // Keep the legacy key in sync for existing calculation/setup paths.
        v.people_source = v.price_source;
        const helpers = { ...(v.helpers || {}) };
        delete helpers.total;
        for (const [field, role] of [["flow_entity", "flow"], ["month_entity", "month"], ["cost_entity", "cost"], ["price_entity", "price"]]) {
          const id = mappingMode === "manual" ? (v[field] || this._config.helpers?.[role] || this._config.entities?.[role]) : helpers[role];
          delete v[field];
          if (id) helpers[role] = id; else delete helpers[role];
        }
        const peopleId = mappingMode === "manual" && v.people_source === "sensor" ? (v.people_entity || this._config.helpers?.people || this._config.entities?.people) : undefined;
        delete v.people_entity;
        if (peopleId) helpers.people = peopleId; else delete helpers.people;
        if (Object.keys(helpers).length) v.helpers = helpers; else delete v.helpers;
        if (v.entities) { const entities = { ...v.entities }; delete entities.total; if (Object.keys(entities).length) v.entities = entities; else delete v.entities; }
        const price = v.price; delete v.price;
        const peopleCount = v.people_count; if (v.people_source !== "manual") delete v.people_count;
        this._create = v.create; delete v.create;
        this._price = price;
        if (v.people_source === "manual" && Number.isFinite(Number(peopleCount))) v.people_count = Math.max(1, Math.min(20, Math.round(Number(peopleCount))));
        this._config = v;
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: v }, bubbles: true, composed: true }));
        if (run) this._setup();
        else if (makeAuto) this._makeAutomation();
        else if (v.leak_label || v.leak_sensors) this._status.textContent = tr(this._lang, "ed_leak_found", { n: leakSensorIds(v, this._hass).length });
      });
      this.appendChild(this._form);
      this._status = document.createElement("div");
      this._status.style.cssText = "white-space:pre-line;font-size:13px;opacity:.85;margin-top:8px";
      this.appendChild(this._status);
    }
    this._form.hass = this._hass;
    const valveObj = objectId(this._config.entity || WaterValveCard.getStubConfig(this._hass || {}).entity);
    const savedHelpers = { ...(this._config.entities || {}), ...(this._config.helpers || {}) };
    const costSource = this._config.price_source === "sensor" ? "sensor" : "manual";
    this._form.data = { language: "auto", price: this._price ?? 8.5, create: this._create ?? [...HELPER_ROLES], entity: WaterValveCard.getStubConfig(this._hass || {}).entity, ...this._config, month_display_unit: this._config.month_display_unit || "auto", mapping_mode: this._config.mapping_mode === "manual" ? "manual" : "auto", price_source: costSource, price_entity: savedHelpers.price || this._config.price_entity || helperId("price", valveObj), people_source: costSource, people_count: this._config.people_count ?? num(this._hass?.states?.["input_number.water_registered_persons"]?.state) ?? 3, people_entity: savedHelpers.people || this._config.people_entity || "input_number.water_registered_persons", flow_entity: savedHelpers.flow || helperId("flow", valveObj), month_entity: savedHelpers.month || helperId("month", valveObj), cost_entity: savedHelpers.cost || helperId("cost", valveObj), automation: { ...SAFETY_DEFAULTS, ...(this._config.automation || {}), make: false }, safety: this._config.safety || this._config.entities?.safety, setup: false, setup_open: !!this._setupOpen };
    this._form.schema = [
      { name: "entity", selector: { entity: { domain: "valve" } } },
      { name: "mapping_mode", selector: { select: { mode: "dropdown", options: [{ value: "auto", label: t("ed_mapping_auto") }, { value: "manual", label: t("ed_mapping_manual") }] } } },
      { type: "grid", name: "", visible: { field: "mapping_mode", value: "manual" }, schema: [
        { name: "name", selector: { text: {} } },
        { name: "language", selector: { select: { mode: "dropdown", options: [{ value: "auto", label: t("ed_auto") }, { value: "he", label: "עברית" }, { value: "en", label: "English" }] } } },
      ] },
      { name: "image", visible: { field: "mapping_mode", value: "manual" }, selector: { text: {} } },
      { name: "leak_label", visible: { field: "mapping_mode", value: "manual" }, selector: { select: { mode: "dropdown", options: [{ value: "", label: "—" }, ...(this._labels || []).map((l) => ({ value: l.label_id, label: l.name }))] } } },
      { name: "leak_sensors", visible: { field: "mapping_mode", value: "manual" }, selector: { entity: { multiple: true, domain: ["binary_sensor", "sensor"] } } },
      { name: "safety", visible: { field: "mapping_mode", value: "manual" }, selector: { entity: { domain: ["automation", "switch", "input_boolean"] } } },
      { name: "month_display_unit", visible: { field: "mapping_mode", value: "manual" }, selector: { select: { mode: "dropdown", options: [
        { value: "auto", label: t("ed_month_unit_auto") },
        { value: "liters", label: t("ed_month_unit_liters") },
        { value: "m3", label: t("ed_month_unit_m3") },
      ] } } },
      { type: "grid", name: "", visible: { field: "mapping_mode", value: "manual" }, schema: [
        { name: "flow_entity", selector: { entity: { domain: "sensor" } } },
        { name: "month_entity", selector: { entity: { domain: "sensor" } } },
      ] },
      { type: "grid", name: "", visible: { field: "mapping_mode", value: "manual" }, schema: [
        { name: "price_source", selector: { select: { mode: "dropdown", options: [{ value: "manual", label: t("ed_price_manual") }, { value: "sensor", label: t("ed_price_sensor") }] } } },
        { name: "people_count", visible: { field: "price_source", value: "manual" }, selector: { number: { min: 1, max: 20, step: 1, mode: "box" } } },
        { name: "price", visible: { field: "price_source", value: "manual" }, selector: { number: { min: 0, max: 100, step: 0.01, mode: "box", unit_of_measurement: `${currencySymbol(this._hass)}/m³` } } },
        { name: "people_entity", visible: { field: "price_source", value: "sensor" }, selector: { entity: { domain: ["sensor", "input_number"] } } },
        { name: "price_entity", visible: { field: "price_source", value: "sensor" }, selector: { entity: { domain: ["sensor", "input_number"] } } },
        { name: "cost_entity", visible: { field: "price_source", value: "sensor" }, selector: { entity: { domain: "sensor" } } },
      ] },
      { type: "expandable", name: "automation", visible: { field: "mapping_mode", value: "manual" }, title: t("ed_auto_title"), icon: "mdi:shield-check-outline", schema: [
        { name: "notify", selector: { select: { multiple: true, mode: "dropdown", custom_value: true, options: notifyTargets(this._hass, this._lang) } } },
        { name: "alert_only", selector: { entity: { multiple: true, domain: ["binary_sensor"] } } },
        { type: "grid", name: "", schema: [
          { name: "high_flow", selector: { number: { min: 1, max: 200, step: 0.5, mode: "box" } } },
          { name: "high_flow_minutes", selector: { number: { min: 1, max: 60, mode: "box", unit_of_measurement: "min" } } },
          { name: "flow_min", selector: { number: { min: 0.1, max: 50, step: 0.1, mode: "box" } } },
          { name: "warn_after", selector: { number: { min: 1, max: 600, mode: "box", unit_of_measurement: "min" } } },
          { name: "close_after", selector: { number: { min: 1, max: 600, mode: "box", unit_of_measurement: "min" } } },
          { name: "daily_cap", selector: { number: { min: 0, max: 100000, mode: "box" } } },
          { name: "night_limit", selector: { number: { min: 0, max: 10000, mode: "box", unit_of_measurement: "L" } } },
          { name: "night_start", selector: { time: {} } },
          { name: "night_end", selector: { time: {} } },
        ] },
        { name: "make", selector: { boolean: {} } },
      ] },
      { name: "setup_open", visible: { field: "mapping_mode", value: "manual" }, selector: { boolean: {} } },
      { name: "create", visible: { field: "setup_open", value: true }, selector: { select: { multiple: true, mode: "list", options: HELPER_ROLES.map((r) => ({ value: r, label: t("make_" + r) })) } } },
      { name: "setup", visible: { field: "setup_open", value: true }, selector: { boolean: {} } },
    ];
  }
  // The valve to work on, when the user may create things in Home Assistant; otherwise says why not.
  _valveForAdmin() {
    const t = (k) => tr(this._lang, k);
    const valve = this._config.entity || WaterValveCard.getStubConfig(this._hass).entity;
    if (!valve) { this._status.textContent = t("ed_pick"); return undefined; }
    if (!this._hass?.user?.is_admin) { this._status.textContent = t("ed_admin"); return undefined; }
    return valve;
  }
  async _makeAutomation() {
    const t = (k) => tr(this._lang, k);
    const valve = this._valveForAdmin();
    if (!valve) return;
    const linked = this._config.safety || this._config.entities?.safety;
    const mine = linked && this._hass.states[linked]?.attributes?.id === `water_valve_card_${objectId(valve)}`;
    // Never put a second safety automation next to one the user already has.
    if (linked && !mine) { this._status.textContent = t("ed_auto_exists").replace("{a}", this._hass.states[linked]?.attributes?.friendly_name || linked); this._resetMake(); return; }
    this._status.textContent = t("ed_working");
    try {
      const { entity: id, notify } = await ensureSafetyAutomation(this._hass, valve, this._config);
      if (id) { const v = { ...this._config, safety: id, automation: { ...(this._config.automation || {}), notify } }; delete v.entities?.safety; this._config = v; this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: v }, bubbles: true, composed: true })); }
      this._status.textContent = `${t("ed_auto_done")} ${id || ""}`;
    } catch (err) { this._status.textContent = `${t("ed_failed")} ${err?.message ?? err}`; }
    this._resetMake();
  }
  _resetMake() { this._form.data = { ...this._form.data, automation: { ...(this._form.data.automation || {}), make: false } }; }
  async _setup() {
    const t = (k) => tr(this._lang, k);
    const valve = this._valveForAdmin();
    if (!valve) return;
    if (this._busy) return;
    this._busy = true;
    this._status.textContent = t("ed_working");
    try {
      this._resolve();
      if (this._config.price_source === "sensor" && !this._roles?.price) throw new Error(`${t("ed_price_entity")} is required`);
      const wanted = this._config.price_source === "sensor" ? (this._create || []).filter((r) => r !== "price") : this._create;
      const log = await ensureWaterHelpers(this._hass, valve, this._config.name, this._price ?? 8.5, wanted, this._config.price_source === "sensor" ? this._roles.price : undefined, this._config.people_source === "sensor" ? this._roles.people : undefined, this._config.people_source === "manual" ? this._config.people_count : undefined);
      this._status.textContent = `${log.join("\n")}\n${t("ed_done")}`;
    } catch (err) { this._status.textContent = `${t("ed_failed")} ${err?.message ?? err}`; }
    this._busy = false;
    this._form.data = { ...this._form.data, setup: false };
  }
}

if (!customElements.get("water-valve-card")) customElements.define("water-valve-card", WaterValveCard);
if (!customElements.get("water-valve-card-editor")) customElements.define("water-valve-card-editor", WaterValveCardEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "water-valve-card")) window.customCards.push({ type: "water-valve-card", name: "Water Valve Card", description: "A smart main water valve: the water flowing through the pipe, usage and cost, and the valve's settings.", preview: true });
console.info(`%c WATER-VALVE-CARD %c ${WVC_VERSION} `, "background:#29b6f6;color:#fff;font-weight:700", "");
/* ---- Shared look (hover glow, labels that fit) ---- */
(() => {
  const TAG = 'water-valve-card';
  // Hover: anything you can tap gets a soft shadow and a ring in the card's own accent; tabs too.
  const CSS = `
    /* The shared design rules of these cards (one template for all of them):
       hover: --card-hover (a glow in the card's colour, a ring and a light fill); keyboard focus: the same ring;
       selected (a chosen tab, mode, option or day): --pick-bg / --pick-fg / --pick-ring, a light tint and ring in the card's colour;
       header: the logo 40px with --card-badge-radius corners, the title --card-title-size / --card-title-weight, the line under it --card-sub-size. */
    /* The logo in the header opens the device's page in Settings. */
    :is(.head, header) .badge { cursor: pointer; transition: box-shadow .2s ease; }
    /* The header logo and the device picture stay tappable but do not light up under the mouse. */
    /* An icon keeps its place while it loads, so the text beside it never gets narrower afterwards. */
    ha-icon:not([hidden]) { min-width: var(--mdc-icon-size, 24px); min-height: var(--mdc-icon-size, 24px); }
    :host { --card-glow: 0 4px 14px color-mix(in srgb, var(--wv-acc, var(--primary-color)) 30%, transparent), 0 0 0 1px color-mix(in srgb, var(--wv-acc, var(--primary-color)) 45%, transparent); --card-hover: var(--card-glow), inset 0 0 0 999px color-mix(in srgb, var(--primary-text-color) 6%, transparent); --pick-bg: color-mix(in srgb, var(--wv-acc, var(--primary-color)) 20%, transparent); --pick-fg: color-mix(in srgb, var(--wv-acc, var(--primary-color)) 65%, var(--primary-text-color)); --pick-ring: inset 0 0 0 1px color-mix(in srgb, var(--wv-acc, var(--primary-color)) 45%, transparent); --card-title-size: 1.1rem; --card-title-weight: 500; --card-sub-size: .85rem; --card-badge-radius: 10px; }
    :where(button, [role="button"], [role="tab"], select, a[href], .chip) { -webkit-tap-highlight-color: transparent; transition: box-shadow .2s ease, background-color .2s ease, border-color .2s ease; }
    :where(button, [role="button"], [role="tab"], select, a[href], .chip):not(:disabled):not([disabled]):not(:where(.badge, .pic)):hover { box-shadow: var(--card-hover); }
    /* Keyboard focus: the same ring on every card. */
    :where(button, [role="button"], [role="tab"], select, input, summary, a[href]):focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  `;
  let sheet;
  const style = () => {
    if (!sheet && typeof CSSStyleSheet === 'function' && 'replaceSync' in CSSStyleSheet.prototype) {
      sheet = new CSSStyleSheet();
      sheet.replaceSync(CSS);
    }
    return sheet;
  };
  // Labels that would be cut with "…" shrink instead (down to 75%). Labels of the same kind in the same place
  // (every title in a tile, every value in a wide row, every tab name) share one size, so they never differ,
  // and that size only goes down while the card keeps its width, so changing values don't make it jump.
  const STATE = /^(off|on|link|active|armed|running|ok|warn|danger|more|end|hidden)$/;
  const kind = (el) => {
    const own = [...el.classList].filter((c) => !STATE.test(c)).sort().join('.');
    const box = el.parentElement?.closest('[class]');
    const where = box ? [...box.classList].filter((c) => !STATE.test(c)).sort().join('.') : '';
    // Labels share a size within one section (tab) of a card, not across sections.
    return `${el.closest('[data-section]')?.dataset.section ?? ''}|${el.localName}.${own}<${box?.localName ?? ''}.${where}`;
  };
  // Whether an element is a label that can be cut with "…" is looked up once per element.
  const LABEL = new WeakMap();
  const isLabel = (el) => {
    let v = LABEL.get(el);
    if (v === undefined) { const t = getComputedStyle(el).textOverflow; v = t === 'ellipsis'; if (t) LABEL.set(el, v); } // not kept while the card is off the page (no style yet)
    return v;
  };
  // s: { sizes, bases, outliers } per card. Only groups that are new or have a label cut are measured again,
  // so a redraw that changes a few values costs one layout, not a few per group.
  const fit = (root, s) => {
    if (!root.host?.isConnected) return; // a late frame after the card left the page measures nothing
    const groups = new Map();
    for (const el of root.querySelectorAll('*')) {
      if (el.style.fontSize && el.dataset.fit === undefined) continue;
      if (!isLabel(el) || !el.clientWidth) continue; // the cached style check first: only labels are measured
      const key = kind(el);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(el);
    }
    // 1) Writes only: a new label in a group that already has its size takes it straight away.
    for (const [key, els] of groups) {
      const size = s.sizes.get(key), base = s.bases.get(key);
      if (size === undefined || base === undefined) continue;
      for (const el of els) if (el.dataset.fit === undefined) { el.style.fontSize = size < base ? `${size}px` : ''; el.dataset.fit = ''; }
    }
    // 2) Reads only: which groups are new, or have a label that is cut now (other than one too long at any size).
    const todo = [...groups].filter(([key, els]) => !s.sizes.has(key)
      || els.some((el) => el.scrollWidth > el.clientWidth && !s.outliers.get(key)?.has(el.textContent)));
    // 3) Only those are fitted again.
    for (const [key, els] of todo) {
      els.forEach((el) => { el.style.fontSize = ''; });
      const base = parseFloat(getComputedStyle(els[0]).fontSize);
      let size = Math.min(s.sizes.get(key) ?? base, base);
      const set = () => els.forEach((el) => { el.style.fontSize = size < base ? `${size}px` : ''; el.dataset.fit = ''; });
      // A label too long to fit even at the smallest size is cut with "…" instead, and doesn't make the others smaller.
      const keep = size;
      size = base * 0.75; set();
      const fitting = els.filter((el) => el.scrollWidth <= el.clientWidth);
      s.outliers.set(key, new Set(els.filter((el) => !fitting.includes(el)).map((el) => el.textContent)));
      size = keep; set();
      while (fitting.some((el) => el.scrollWidth > el.clientWidth) && size > base * 0.75) { size -= 0.5; set(); }
      s.sizes.set(key, size); s.bases.set(key, base);
    }
  };
  // A link to this card (…?card=<tag>, and &entity=<id> when the page has more than one) scrolls to it and
  // makes it glow once; the dashboard's pop-ups use it to jump to a device's own page.
  const focus = (card) => {
    const q = new URLSearchParams(location.search);
    if (q.get('card') !== TAG) return;
    const want = q.get('entity');
    if (want && card._config?.entity !== want) return;
    setTimeout(() => {
      if (!card.isConnected) return;
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Cards above it can still be loading and grow, which pushes this one away: keep it in the middle while the
      // page settles (about 3 seconds), and stop as soon as the user scrolls, taps or types.
      let held = true;
      const release = () => { held = false; };
      for (const ev of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(ev, release, { once: true, passive: true });
      for (const t of [700, 1300, 2000, 3000]) setTimeout(() => {
        if (!held || !card.isConnected) return;
        const r = card.getBoundingClientRect();
        if (Math.abs(r.top + r.height / 2 - innerHeight / 2) > 80) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, t);
      const ring = 'color-mix(in srgb, var(--primary-color) 70%, transparent)';
      card.animate([{ boxShadow: '0 0 0 0 transparent' }, { boxShadow: `0 0 0 3px ${ring}`, offset: 0.25 }, { boxShadow: `0 0 0 3px ${ring}`, offset: 0.7 }, { boxShadow: '0 0 0 0 transparent' }], { duration: 2200, easing: 'ease-out' });
      q.delete('card'); q.delete('entity');
      history.replaceState(history.state, '', `${location.pathname}${q.toString() ? `?${q}` : ''}${location.hash}`);
    }, 450);
  };
  // Tapping the logo in the header opens the device's page in Settings (its integration, entities and logs).
  const deviceOf = (card) => {
    const direct = card._dev?.id ?? card._device?.id;
    if (direct) return direct;
    const entities = (card._hass ?? card.hass)?.entities ?? {};
    const ids = [];
    const take = (v) => { if (typeof v === 'string' && /^[a-z_]+\.[a-z0-9_]+$/.test(v) && !ids.includes(v)) ids.push(v); };
    for (const src of [card._entity, card._config?.entity, card._config, card._c, card._roles, card._map, card._entities]) {
      if (src && typeof src === 'object') Object.values(src).forEach(take); else take(src);
    }
    return ids.map((id) => entities[id]?.device_id).find(Boolean);
  };
  const openDevice = (card, ev) => {
    const badge = ev.composedPath().find((el) => el instanceof Element && el.classList.contains('badge') && el.closest('.head, header'));
    // A card can name its own page (the Raspberry Pi card opens the hardware page); otherwise the device's page.
    const id = badge && !card._logoPath && deviceOf(card);
    const path = badge && (card._logoPath ?? (id ? `/config/devices/device/${id}` : undefined));
    if (!path) return;
    ev.stopPropagation();
    history.pushState(null, '', path);
    window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
  };
  const setup = (card) => {
    const root = card.shadowRoot;
    if (!root || card.__shared) return !!card.__shared;
    card.__shared = true;
    const s = style();
    if (s && !root.adoptedStyleSheets.includes(s)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, s];
    // New text is fitted before the browser draws it, so a label never shows big and then shrinks.
    // A new card width (the dashboard laying itself out while it loads, a turned phone) starts the sizes over
    // straight away, also before the browser draws, and so does the font finishing loading.
    const sizes = { sizes: new Map(), bases: new Map(), outliers: new Map() };
    const later = () => { sizes.sizes.clear(); sizes.bases.clear(); sizes.outliers.clear(); fit(root, sizes); };
    // The second look, a frame later, catches an icon or font that finished loading; it only measures what changed.
    let next = 0;
    card.__sharedObs = [new MutationObserver(() => { fit(root, sizes); cancelAnimationFrame(next); next = requestAnimationFrame(() => fit(root, sizes)); }), new ResizeObserver(later)];
    card.__sharedObs[0].observe(root, { childList: true, subtree: true, characterData: true });
    card.__sharedObs[1].observe(card);
    later();
    document.fonts?.ready?.then(() => { if (card.isConnected) later(); });
    card.__focus = () => focus(card);
    window.addEventListener('location-changed', card.__focus);
    focus(card);
    if (!root.__deviceLink) { root.__deviceLink = true; root.addEventListener('click', (ev) => openDevice(card, ev)); }
    return true;
  };
  // The browser reads a card's connectedCallback once, when the card is defined, so the wrap below does not reach
  // cards on the dashboard; the first hass does. Home Assistant hands it over before the card is on the page, so
  // the card is looked at again every frame until it is (at most ~2 s): the labels are fitted before the first draw.
  const whenOn = (card, n = 0) => {
    if (card.__shared || card.__sharedWait && n === 0) return;
    card.__sharedWait = true;
    if ((card.isConnected && setup(card)) || n > 120 || typeof requestAnimationFrame !== 'function') { card.__sharedWait = false; return; }
    requestAnimationFrame(() => { card.__sharedWait = false; whenOn(card, n + 1); });
  };
  const patch = (C) => {
    if (!C || C.prototype.__sharedLook) return;
    C.prototype.__sharedLook = true;
    const connected = C.prototype.connectedCallback;
    const disconnected = C.prototype.disconnectedCallback;
    C.prototype.connectedCallback = function (...args) {
      const result = connected?.apply(this, args);
      if (!setup(this)) requestAnimationFrame(() => setup(this));
      return result;
    };
    C.prototype.disconnectedCallback = function (...args) {
      this.__sharedObs?.forEach((o) => o.disconnect());
      if (this.__focus) window.removeEventListener('location-changed', this.__focus);
      this.__shared = false;
      return disconnected?.apply(this, args);
    };
    // A card whose shadow root is made after it's attached (on the first hass) is picked up here.
    const hassDesc = Object.getOwnPropertyDescriptor(C.prototype, 'hass');
    if (hassDesc?.set) {
      Object.defineProperty(C.prototype, 'hass', {
        ...hassDesc,
        set(value) { hassDesc.set.call(this, value); if (!this.__shared) whenOn(this); },
      });
    }
  };
  if (customElements.get(TAG)) patch(customElements.get(TAG));
  else customElements.whenDefined(TAG).then(() => patch(customElements.get(TAG)));
})();
/* ---- end shared look ---- */
