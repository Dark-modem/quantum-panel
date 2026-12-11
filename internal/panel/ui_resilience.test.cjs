'use strict';
// Run the live login and dashboard handlers with controlled API responses.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
function section(start, end) {
  const a = source.indexOf(start), b = source.indexOf(end, a + start.length);
  assert.ok(a >= 0 && b > a, 'source anchors: ' + start);
  return source.slice(a, b);
}

function login(hash, response) {
  const fields = {u: {value: 'demo'}, p: {value: 'fixture'}, totpCode: {value: ''},
    loginErr: {textContent: ''}, codeField: {classList: {add() {}}}, 'tab-update': {}};
  let shown = false, selected = 'dashboard';
  const ctx = {$: id => fields[id], api: response, location: {hash},
    showApp() { shown = true; }, goTab(name) { selected = name; }};
  for (const hook of ['refresh', 'loadSetupDefaults', 'loadVersion', 'accessRefresh', 'termFlagRefresh',
    'tlsRefresh', 'twofaRefresh', 'idleRefresh', 'termAllowRefresh', 'alertsRefresh', 'metricsRefresh',
    'histRefresh', 'advisorRefresh']) ctx[hook] = () => {};
  vm.runInNewContext(section('function bootRestoreTab()', "document.querySelectorAll('[data-tab]')") +
    section('function doLogin()', "$('loginForm').addEventListener"), ctx);
  return {ctx, fields, shown: () => shown, selected: () => selected};
}

test('sign-in restores the requested tab once the app is visible', async () => {
  const w = login('#t=update', async () => ({}));
  await w.ctx.doLogin();
  assert.equal(w.shown(), true);
  assert.equal(w.selected(), 'update');
  assert.equal(w.fields.p.value, '');
});

test('the dashboard Agents link changes the visible tab, not just the heading', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const href = html.match(/class="ag-head" href="([^"]+)"/)?.[1];
  assert.equal(href, '#t=magt');
  const panel = {hidden: true};
  const activations = [];
  let onHashChange;
  const ctx = {window: {addEventListener: (_event, fn) => { onHashChange = fn; }}, location: {hash: href},
    document: {querySelector: sel => sel === '.sidebar-nav [data-tab="magt"]' ? {} : null},
    topTitleSync() {}, $: id => id === 'tab-magt' ? panel : null,
    goTab(name) { activations.push(name); panel.hidden = false; }};
  vm.runInNewContext(section("window.addEventListener('hashchange'", 'window.topTitleSync = topTitleSync;'), ctx);
  onHashChange();
  onHashChange();
  assert.deepEqual(activations, ['magt']);
  assert.equal(panel.hidden, false);
});

test('Topology stays visible when legacy host tools are disabled', () => {
  const changes = [], routes = [];
  const topology = {hidden: false, classList: {toggle: (cls, on) => changes.push([cls, on])}};
  const setup = {hidden: false};
  const current = {dataset: {tab: 'tunnel'}};
  const ctx = {
    document: {querySelector(sel) {
      if (sel.endsWith('.on')) return current;
      const tab = sel.match(/data-tab="([^"]+)"/)?.[1];
      return {classList: {toggle: (_cls, hidden) => changes.push([tab, hidden])}};
    }},
    $: id => ({'tab-tunnel': topology, 'tab-setup': setup})[id],
    goTab: name => routes.push(name),
  };
  vm.runInNewContext(section('let _legacyApplied = null;', 'async function refresh()'), ctx);
  ctx.applyLegacyVisibility(false);
  assert.equal(topology.hidden, false);
  assert.equal(setup.hidden, true);
  assert.ok(!changes.some(([tab]) => tab === 'tunnel'));
  assert.deepEqual(routes, []);
});

test('managed Topology cannot launch legacy setup or power actions', async () => {
  const topoSource = fs.readFileSync(path.join(__dirname, 'topology.js'), 'utf8');
  const calls = [];
  const topo = {id: 'pair', name: 'Demo pair', local_ip: '192.0.2.10', remote_ip: '198.51.100.10'};
  const ctx = {_legacyApplied: false, topologyData: {topologies: [topo]},
    topologyCurrent: () => topo, topoWizOpen: () => calls.push('setup'),
    entConfirm: async () => { calls.push('power'); return false; }, tr: (_key, fallback) => fallback};
  vm.runInNewContext(topoSource.slice(topoSource.indexOf('async function topologyPower('), topoSource.indexOf('// Foreign endpoint country')) +
    topoSource.slice(topoSource.indexOf('function topologyNewTunnel()'), topoSource.indexOf('function topologyResume()')), ctx);
  ctx.topologyNewTunnel();
  await ctx.topologyPower(topo.id, true);
  assert.deepEqual(calls, []);
  ctx._legacyApplied = true;
  ctx.topologyNewTunnel();
  await ctx.topologyPower(topo.id, true);
  assert.deepEqual(calls, ['setup', 'power']);
});

function dashboard(jget) {
  const labels = {}, fills = {}, health = {style: {setProperty: (key, value) => { fills[key] = value; }}};
  const chart = {innerHTML: ''};
  const bell = [];
  const ctx = {$: id => ({kpiHealth: health, mtrChart: chart})[id], jget,
    setTxt: (id, label) => { labels[id] = label; }, tr: (_key, fallback) => fallback, esc: String,
    CHECK_SVG: 'check', WARN_SVG: 'warn', NA: '—', fmtRate: String, fmtTot: String, fmtSecs: String,
    sysHist: {cpu: [], ram: [], disk: []}, pushH() {}, saveHist() {}, drawRing() {}, drawSpark() {},
    drawDonut() {}, drawDonutMulti() {}, renderBell: (open, history) => bell.push({open, history}),
    mtrRange: '24h', mtrPoints: [], renderMtr: (host, points) => { host.innerHTML = points[0].label; },
  };
  vm.runInNewContext(section('  var trfPrev = null;', '  // -- main traffic chart:') +
    'var mtrRange = globalThis.mtrRange;\n' +
    section('  function mtrSub()', '  function mtrRedraw()'), ctx);
  return {ctx, labels, fills, chart, bell};
}

test('a failed alerts request shows unknown health without blanking fleet data', async () => {
  const d = dashboard(async url => {
    if (url === 'api/mesh/alerts') throw new Error('HTTP 503');
    return {counts: {agents: {online: 2, offline: 1}}};
  });
  await d.ctx.refreshAll();
  assert.equal(d.labels.healthVal, 'Unknown');
  assert.equal(d.labels.healthSub, 'Could not load alerts');
  assert.notEqual(d.fills['--hcol'], 'var(--ok)');
  assert.equal(d.labels.agOnline, '2 / 3');
  assert.equal(d.bell[0]?.open, null, 'the bell must not turn unavailable data into an empty feed');
});

test('disabled monitoring is not a healthy verdict', async () => {
  const d = dashboard(async url => url === 'api/mesh/alerts' ? {enabled: false, open: [], history: []} : {});
  await d.ctx.refreshAll();
  assert.equal(d.labels.healthVal, 'Not monitored');
  assert.equal(d.labels.healthSub, 'Alert monitoring is off');
  assert.notEqual(d.fills['--hcol'], 'var(--ok)');
});

for (const open of [null, []]) {
  test('a successfully loaded empty alert feed reports healthy: ' + JSON.stringify(open), async () => {
    const d = dashboard(async url => url === 'api/mesh/alerts' ? {open, history: null} : {});
    await d.ctx.refreshAll();
    assert.equal(d.labels.healthVal, 'Healthy');
  });
}

test('the dashboard refresh reaches the bell with current alert history', async () => {
  const alert = {sev: 'crit'}, history = [{sev: 'warn'}];
  const d = dashboard(async url => url === 'api/mesh/alerts' ? {open: [alert], history} : {resources: {max_uptime_s: 90}});
  await d.ctx.refreshAll();
  assert.equal(d.labels.healthVal, 'Critical');
  assert.equal(d.labels.healthUp, '90');
  assert.deepEqual(d.bell, [{open: [alert], history}]);
});

test('login form has an accessible live target for errors', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const form = html.match(/<form[^>]*id="loginForm"[^>]*>/)?.[0] || '';
  const error = html.match(/<p[^>]*id="loginErr"[^>]*>/)?.[0] || '';
  assert.match(form, /aria-describedby="loginErr"/);
  assert.match(error, /role="alert"/);
});

for (const outcome of ['success', 'error']) {
  test('an older traffic request cannot overwrite the selected range on ' + outcome, async () => {
    const pending = {};
    const d = dashboard(url => new Promise((resolve, reject) => { pending[url.split('=').pop()] = {resolve, reject}; }));
    const earlier = d.ctx.loadMtr();
    d.ctx.mtrRange = '7d';
    const later = d.ctx.loadMtr();
    pending['7d'].resolve({points: [{label: 'seven days'}]});
    await later;
    if (outcome === 'success') pending['24h'].resolve({points: [{label: 'one day'}]});
    else pending['24h'].reject(new Error('HTTP 503'));
    await earlier;
    assert.equal(d.chart.innerHTML, 'seven days');
  });
}
