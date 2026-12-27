const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'); const vm = require('node:vm'); const path = require('node:path');
const elements = new Map();
class FakeRoot { constructor() { this.innerHTML = ''; } addEventListener() {} querySelector() { return null; } get activeElement() { return null; } }
const ctx = vm.createContext({
  HTMLElement: class { attachShadow() { this.shadowRoot = new FakeRoot(); return this.shadowRoot; } dispatchEvent() {} appendChild() {} },
  customElements: { get: (n) => elements.get(n), define: (n, v) => elements.set(n, v) },
  window: {}, console: { info() {} }, setTimeout: () => 0, clearTimeout() {}, document: { createElement: () => ({ style: {} }) }, CustomEvent: class {},
});
vm.runInContext(fs.readFileSync(path.join(__dirname, '../dist/water-valve-card.js'), 'utf8'), ctx);
const get = (n) => vm.runInContext(n, ctx);

const D = 'dev1';
const ents = Object.fromEntries([
  'valve.me220fw_smart_valve', 'sensor.me220fw_smart_valve_actual_valve_position', 'sensor.me220fw_smart_valve_daily_water_usage', 'sensor.me220fw_smart_valve_per_use_water_consumption',
  'number.me220fw_smart_valve_daily_limit', 'binary_sensor.me220fw_smart_valve_daily_usage_alarm', 'switch.me220fw_smart_valve_anti_rust', 'button.me220fw_smart_valve_self_check',
].map((id) => [id, { entity_id: id, device_id: D }]).concat([['sensor.other_daily_water_usage', { entity_id: 'sensor.other_daily_water_usage', device_id: 'x' }]]));

test('roles come from the valve device and helpers by id', () => {
  const r = get('resolveRoles')('valve.me220fw_smart_valve', ents, { cost: 'sensor.my_cost' });
  assert.equal(r.daily, 'sensor.me220fw_smart_valve_daily_water_usage');
  assert.equal(r.position, 'sensor.me220fw_smart_valve_actual_valve_position');
  assert.equal(r.flow, 'sensor.me220fw_smart_valve_flow_rate');
  assert.equal(r.month, 'sensor.me220fw_smart_valve_total_water');
  assert.equal(r.total, undefined); // Lifetime water is intentionally not mapped by the card.
  assert.equal(r.price, 'input_number.me220fw_smart_valve_water_price');
  assert.equal(r.cost, 'sensor.my_cost');
  assert.equal(r.self_check, 'button.me220fw_smart_valve_self_check');
});

test('valve colour: closed at 0, in-between below 100, water only at 100', () => {
  const t = get('valveTone');
  assert.equal(t(0, 'closed'), 'closed'); assert.equal(t(40, 'open'), 'mid'); assert.equal(t(99, 'open'), 'mid'); assert.equal(t(100, 'open'), 'open');
  assert.equal(t(undefined, 'closed'), 'closed'); assert.equal(t(100, 'unavailable'), 'off');
});

const st = (state, attributes = {}) => ({ state, attributes });
function hass(extra = {}) {
  return { language: 'en', locale: { language: 'en' }, user: { is_admin: true }, entities: ents, areas: {}, devices: {},
    states: { 'valve.me220fw_smart_valve': st('open', { friendly_name: 'Main valve' }), 'sensor.me220fw_smart_valve_actual_valve_position': st('60'),
      'sensor.me220fw_smart_valve_daily_water_usage': st('520'), 'number.me220fw_smart_valve_daily_limit': st('600', { min: 0, max: 5000, step: 1 }),
      'sensor.me220fw_smart_valve_flow_rate': st('3.2'), 'sensor.me220fw_smart_valve_total_water': st('7300'), 'binary_sensor.kitchen_leak': st('off', { device_class: 'moisture' }), ...extra },
    callService: async () => {}, callApi: async () => ({}), callWS: async () => ({}) };
}
const withIds = (h) => { for (const [k, v] of Object.entries(h.states)) v.entity_id = k; return h; };

test('render: partly open valve, flowing water, daily warning tint, missing helpers note', () => {
  const card = new (elements.get('water-valve-card'))();
  card.setConfig({ entity: 'valve.me220fw_smart_valve' });
  card.hass = withIds(hass());
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /60% open/);
  assert.match(html, /class="flowing"/);
  assert.match(html, /class="stat warn"/);
  assert.match(html, /7\.3 m³/);
  assert.match(html, /Some water sensors are missing/);
});

test('leak sensors come only from the chosen label (entity or device) and the extra list', () => {
  const h = { entities: { 'binary_sensor.a': { entity_id: 'binary_sensor.a', labels: ['water_leak'] }, 'binary_sensor.b': { entity_id: 'binary_sensor.b', labels: [], device_id: 'd2' }, 'binary_sensor.c': { entity_id: 'binary_sensor.c', labels: [] },
      'binary_sensor.b_battery_low': { entity_id: 'binary_sensor.b_battery_low', labels: [], device_id: 'd2' }, 'sensor.b_battery': { entity_id: 'sensor.b_battery', labels: [], device_id: 'd2' } },
    devices: { d2: { labels: ['water_leak'] } }, states: { 'binary_sensor.a': {}, 'binary_sensor.b': { attributes: { device_class: 'moisture' } }, 'binary_sensor.c': {}, 'binary_sensor.d': {},
      'binary_sensor.b_battery_low': { attributes: { device_class: 'battery' } }, 'sensor.b_battery': { attributes: { device_class: 'battery' } } } };
  const f = get('leakSensorIds');
  assert.deepEqual(JSON.parse(JSON.stringify(f({}, h))), []);
  assert.deepEqual(JSON.parse(JSON.stringify(f({ leak_label: 'water_leak' }, h).sort())), ['binary_sensor.a', 'binary_sensor.b']);
  assert.deepEqual(JSON.parse(JSON.stringify(f({ leak_sensors: ['binary_sensor.d', 'binary_sensor.gone'] }, h))), ['binary_sensor.d']);
});

test('no leak sensors chosen: no leaks button', () => {
  const card = new (elements.get('water-valve-card'))();
  card.setConfig({ entity: 'valve.me220fw_smart_valve' });
  card.hass = withIds(hass());
  assert.doesNotMatch(card.shadowRoot.innerHTML, /data-v="leaks"/);
  assert.match(card.shadowRoot.innerHTML, /class="acts two"/);
});

test('render: leak shows the leak chip and tints the leaks button', () => {
  const card = new (elements.get('water-valve-card'))();
  card.setConfig({ entity: 'valve.me220fw_smart_valve', language: 'he', leak_sensors: ['binary_sensor.kitchen_leak'] });
  card.hass = withIds(hass({ 'binary_sensor.kitchen_leak': st('on', { device_class: 'moisture' }) }));
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /נזילה/);
  assert.match(html, /class="act warn"/);
  assert.match(html, /dir="rtl"/);
});

test('valve button asks for a second tap before closing', async () => {
  const calls = [];
  const card = new (elements.get('water-valve-card'))();
  card.setConfig({ entity: 'valve.me220fw_smart_valve' });
  const h = withIds(hass()); h.callService = async (...a) => { calls.push(a); }; card.hass = h;
  const ev = { composedPath: () => [{ dataset: { a: 'valve' }, disabled: false, __proto__: ctx.HTMLElement.prototype }] };
  card._click(ev); assert.equal(calls.length, 0);
  card._click(ev); assert.deepEqual(calls[0].slice(0, 2), ['valve', 'close_valve']);
});

test('alerts inside Settings tint the Settings button and the page that holds them', () => {
  const card = new (elements.get('water-valve-card'))();
  card.setConfig({ entity: 'valve.me220fw_smart_valve' });
  const h = hass({ 'sensor.me220fw_smart_valve_self_check_status': st('Error') });
  card._roles = undefined; card.hass = withIds(h);
  card._roles.self_check_status = 'sensor.me220fw_smart_valve_self_check_status';
  card._render();
  assert.match(card.shadowRoot.innerHTML, /class="act soon" data-a="sheet" data-v="settings"/);
  assert.equal(card._pageAlert('valve'), 'soon');
  assert.equal(card._pageAlert('limits'), '');
});

test('generic: any unit is shown in litres, any role can be set by hand, currency from HA', () => {
  assert.equal(get('toLitres')(1.5, 'm³'), 1500);
  assert.equal(Math.round(get('toLitres')(2, 'gal') * 100) / 100, 7.57);
  assert.equal(get('toLpm')(120, 'L/h'), 2);
  assert.equal(get('toLpm')(0.06, 'm³/h'), 1);
  const r = get('resolveRoles')('valve.me220fw_smart_valve', ents, { daily: 'sensor.my_daily', flow: 'sensor.my_flow' });
  assert.equal(r.daily, 'sensor.my_daily'); assert.equal(r.flow, 'sensor.my_flow');
  assert.equal(get('currencySymbol')({ config: { currency: 'USD' }, locale: { language: 'en' } }), '$');
});

test('safety automation: leak, burst pipe, long flow, daily cap, valve alarms, night check and backup valve', () => {
  const ids = { valve: 'valve.v', backup: 'valve.v_cloud', flow: 'sensor.v_flow_rate', daily: 'sensor.v_daily',
    alarms: { single: 'binary_sensor.v_single_alarm', daily: 'binary_sensor.v_daily_alarm' }, self_check: 'sensor.v_self_check_status',
    night_helper: 'input_number.water_night', leak: ['binary_sensor.kitchen_leak'], alert_only: ['binary_sensor.ac_drain'], alert_areas: { 'binary_sensor.ac_drain': ['climate.ac'] } };
  const a = get('buildSafetyAutomation')(ids, { notify: ['notify.p'] }, 'Water', (t) => t === 'notify.p');
  assert.equal(a.alias, 'Water - Notifications & Safety Shutoff');
  assert.deepEqual(JSON.parse(JSON.stringify(a.triggers.map((t) => t.id))), ['leak', 'leak_alert', 'high_flow', 'flow_warn', 'flow_close', 'daily_cap', 'alarm_single', 'alarm_daily', 'self_check', 'night_start', 'night_check']);
  assert.equal(a.triggers[2].above, 22); assert.equal(a.triggers[4].for.minutes, 30); assert.equal(a.triggers[5].above, 1000);
  const json = JSON.stringify(a);
  assert.ok(json.includes('"valve.close_valve"') && json.includes('valve.v_cloud') && json.includes('climate.turn_off') && json.includes('input_number.water_night'));
  // The alert-only sensor never closes the water.
  const shut = a.actions[0].choose.find((c) => JSON.stringify(c.conditions).includes('"leak","high_flow"'));
  assert.ok(!JSON.stringify(shut.conditions).includes('leak_alert'));
  assert.ok(json.includes('Made by the Water Valve card.'));
  const none = get('buildSafetyAutomation')({ valve: 'valve.v' }, {}, 'x');
  assert.equal(none.triggers.length, 0);
});

test('safety messages are titled with the name, then a sentence and a details line', () => {
  const ids = { valve: 'valve.v', flow: 'sensor.flow', daily: 'sensor.daily', alarms: { daily: 'binary_sensor.da' }, self_check: 'sensor.sc', leak: ['binary_sensor.kitchen_leak'] };
  const a = get('buildSafetyAutomation')(ids, { notify: ['notify.p', 'persistent_notification'], night_limit: 0 }, 'Water', () => true);
  const json = JSON.stringify(a);
  const titles = new Set([...json.matchAll(/"title":"([^"]*)"/g)].map((m) => m[1]));
  assert.deepEqual([...titles].sort(), ['💧 Water - Notification', '🔧 Water - Maintenance']);
  assert.ok(json.includes('"persistent_notification.create"'));
  const msgs = [...json.matchAll(/"message":"((?:[^"\\]|\\.)*)"/g)].map((m) => JSON.parse(`"${m[1]}"`));
  assert.ok(msgs.length >= 5 && msgs.filter((m) => !m.includes('self-check')).every((m) => m.split('\n').length === 2 && / · |: /.test(m.split('\n')[1])));
});

test('alerts go to your own phone when nothing is picked; all phones spelled out', () => {
  const hass = { user: { id: 'u1' }, states: { 'person.a': { state: 'home', attributes: { user_id: 'u1', device_trackers: ['device_tracker.a_phone'] } } },
    entities: { 'device_tracker.a_phone': { device_id: 'd1' }, 'notify.a_phone': { platform: 'mobile_app', device_id: 'd1' }, 'notify.b_phone': { platform: 'mobile_app', device_id: 'd2' } }, devices: {} };
  assert.deepEqual(JSON.parse(JSON.stringify(get('alertTargets')(hass, []))), ['notify.a_phone']);
  assert.deepEqual(JSON.parse(JSON.stringify(get('alertTargets')(hass, ['all_phones']))), ['notify.a_phone', 'notify.b_phone']);
  assert.deepEqual(JSON.parse(JSON.stringify(get('alertTargets')({ ...hass, user: { id: 'x' } }, []))), ['persistent_notification']);
  assert.equal(get('baseName')({ entities: { 'valve.me': { name: 'Water' } }, states: {} }, 'valve.me', {}), 'Water');
});

test('status line says open or closed, not water on / off', () => {
  const card = new (elements.get('water-valve-card'))();
  card.setConfig({ entity: 'valve.me220fw_smart_valve' });
  card.hass = withIds(hass({ 'sensor.me220fw_smart_valve_actual_valve_position': st('100'), 'sensor.me220fw_smart_valve_flow_rate': st('0') }));
  let html = card.shadowRoot.innerHTML;
  assert.doesNotMatch(html, /Water on|Water off/);
  assert.match(html, /Open · No flow|Open<\/span>/);
  card.hass = withIds(hass({ 'valve.me220fw_smart_valve': st('closed', { friendly_name: 'Main valve' }), 'sensor.me220fw_smart_valve_actual_valve_position': st('0'), 'sensor.me220fw_smart_valve_flow_rate': st('0') }));
  html = card.shadowRoot.innerHTML;
  assert.doesNotMatch(html, /Water on|Water off/);
  assert.match(html, /Closed/);
});

test('backup only when picked; the main valve decides; wet states trigger; limits follow the sensor units', () => {
  const base = { valve: 'valve.v', flow: 'sensor.flow', daily: 'sensor.daily', leak: ['sensor.wet_strip'], night_helper: 'input_number.n' };
  const f = get('buildSafetyAutomation');
  const a = f(base, {}, 'W');
  const json = JSON.stringify(a);
  assert.ok(!json.includes('backup_used'), 'no backup unless one is picked');
  assert.deepEqual(JSON.parse(JSON.stringify(a.triggers[0].to)).includes('wet'), true);
  const b = JSON.stringify(f({ ...base, backup: 'valve.b' }, {}, 'W'));
  assert.ok(b.includes("is_state('valve.v', 'closed') }}") && b.includes('backup_used'));
  assert.ok(!b.includes("or is_state('valve.b', 'closed'))") || b.includes("backup_used and is_state('valve.b', 'closed')"));
  const g = f({ ...base, units: { flow: 'gal/min', daily: 'gal' } }, {}, 'W');
  const hf = g.triggers.find((t) => t.id === 'high_flow'); const cap = g.triggers.find((t) => t.id === 'daily_cap');
  assert.ok(Math.abs(hf.above - 22 / 3.78541) < 0.01, 'L/min limit in gal/min');
  assert.ok(Math.abs(cap.above - 1000 / 3.78541) < 0.01, 'L limit in gal');
  const m = f({ ...base, units: { flow: 'm³/h', daily: 'm³' } }, {}, 'W');
  assert.ok(Math.abs(m.triggers.find((t) => t.id === 'daily_cap').above - 1) < 1e-9);
});

test('the card never guesses a backup valve', async () => {
  const src = fs.readFileSync(path.join(__dirname, '../dist/water-valve-card.js'), 'utf8');
  assert.ok(src.includes('const backup = config.automation?.backup_valve;'));
});

test('limit min, max and step are escaped', () => {
  const card = new (elements.get('water-valve-card'))();
  card._roles = { valve: 'valve.v', daily_limit: 'number.l' };
  card._hass = { states: { 'number.l': { state: '5', attributes: { min: '1" onmouseover="x', max: 10, step: 1 } } } };
  card._s = (r) => card._hass.states[card._roles[r]];
  const html = card._numRow('daily_limit', 'mdi:x', 'L', 'L');
  assert.ok(!html.includes('" onmouseover="'));
});

test('flow smoothing only for the card own derivative helper', () => {
  const card = new (elements.get('water-valve-card'))();
  card._roles = { valve: 'valve.me220fw', flow: 'sensor.me220fw_flow_rate' };
  assert.equal(card._ownFlow(), true);
  card._roles = { valve: 'valve.me220fw', flow: 'sensor.my_own_flow' };
  assert.equal(card._ownFlow(), false);
});
