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
  assert.equal(r.total, 'sensor.me220fw_smart_valve_lifetime_water');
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
  const h = { entities: { 'binary_sensor.a': { entity_id: 'binary_sensor.a', labels: ['water_leak'] }, 'binary_sensor.b': { entity_id: 'binary_sensor.b', labels: [], device_id: 'd2' }, 'binary_sensor.c': { entity_id: 'binary_sensor.c', labels: [] } },
    devices: { d2: { labels: ['water_leak'] } }, states: { 'binary_sensor.a': {}, 'binary_sensor.b': {}, 'binary_sensor.c': {}, 'binary_sensor.d': {} } };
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

test('safety automation: leak, burst pipe, long flow, daily cap and valve alarms', () => {
  const roles = { valve: 'valve.v', flow: 'sensor.v_flow_rate', daily: 'sensor.v_daily', daily_alarm: 'binary_sensor.v_daily_alarm', single_alarm: 'binary_sensor.v_single_alarm' };
  const a = get('buildSafetyAutomation')(roles, ['binary_sensor.kitchen_leak'], { notify: 'notify.mobile_app_phone', daily_cap: 0 }, 'Main valve');
  const ids = a.triggers.map((t) => t.id);
  assert.deepEqual(JSON.parse(JSON.stringify(ids)), ['leak', 'high_flow', 'flow_warn', 'flow_close', 'valve_alarm']);
  assert.equal(a.triggers[1].above, 22); assert.equal(a.triggers[3].for.minutes, 30);
  const close = a.actions[0].choose[0].sequence[0].else[0];
  assert.equal(close.action, 'valve.close_valve');
  assert.equal(a.actions[0].choose[1].sequence[0].action, 'notify.mobile_app_phone');
  const none = get('buildSafetyAutomation')({ valve: 'valve.v' }, [], {}, 'x');
  assert.equal(none.triggers.length, 0);
});

test('safety messages use the house title, a sentence and a details line', () => {
  const roles = { valve: 'valve.v', flow: 'sensor.flow', daily: 'sensor.daily', daily_alarm: 'binary_sensor.da' };
  const a = get('buildSafetyAutomation')(roles, ['binary_sensor.kitchen_leak'], { notify: 'notify.mobile_app_phone' }, 'Main valve');
  const json = JSON.stringify(a);
  const titles = new Set([...json.matchAll(/"title":"([^"]*)"/g)].map((m) => m[1]));
  assert.deepEqual([...titles], ['💧 Water Notification']);
  const msgs = [...json.matchAll(/"message":"((?:[^"\\]|\\.)*)"/g)].map((m) => JSON.parse(`"${m[1]}"`));
  assert.ok(msgs.length >= 5 && msgs.every((m) => m.split('\n').length === 2 && / · |: /.test(m.split('\n')[1])));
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
