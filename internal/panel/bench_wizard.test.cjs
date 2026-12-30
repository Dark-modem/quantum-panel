'use strict';
// VM tests for the redesigned Pair Benchmark wizard (tab-benchmark): the
// four-step stepper, eligibility gating, the different-datacenter rule on
// real datacenter ids, the core cards with their method counts, and the
// dual-runner start/poll/stop flow. No server or browser required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const dir = __dirname;
const source = fs.readFileSync(path.join(dir, 'app.js'), 'utf8').replace(new RegExp('\\r\\n', 'g'), '\n');
const indexHtml = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
function section(start, end) {
  const a = source.indexOf(start), b = end ? source.indexOf(end, a + start.length) : source.length;
  assert.ok(a >= 0 && b > a, 'source anchors: ' + start);
  return source.slice(a, b);
}
const consts = section('let coresCache = null;', 'function coresPickerOpen');
const cmp = section('let artList = null;', 'function artSize');
const ctun = section('// ===== Core details drill-down page (\u00a72.22 additive fields)', '(function coresWire()');
const board = section('// ---------- C-Tunnel method board (tab-cboard, \u00a72.23)', '// ---------- Kernel Tuning (tab-netopt)');
const bench = section('// ---------- Pair Benchmark (tab-benchmark)', '// ---------- C-Tunnel method board (tab-cboard, §2.23)');
const elements = new Map();
function el(id) {
  if (!elements.has(id)) elements.set(id, { id, hidden: false, disabled: false, value: '', files: null,
    textContent: '', innerHTML: '', title: '',
    classList: { _on: new Set(), add(c) { this._on.add(c); }, remove(c) { this._on.delete(c); }, toggle(c, on) { if (on) this._on.add(c); else this._on.delete(c); }, contains(c) { return this._on.has(c); } },
    setAttribute() {}, getAttribute() { return null; }, addEventListener() {}, focus() {},
    querySelectorAll() { return []; }, querySelector() { return null; }, appendChild() {} });
  return elements.get(id);
}
let toasts = [], apiCalls = [], apiHandler = null;
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
const sandbox = {
  assert, console, JSON, Math, Date, String, Number, isNaN, encodeURIComponent, Promise, setTimeout, clearTimeout,
  document: {
    activeElement: null, body: { appendChild() {} },
    getElementById: id => el(id),
    querySelector() { return null; },
    querySelectorAll() { return []; },
    createElement() { return el('created'); },
    addEventListener() {},
  },
  location: { hash: '' },
  window: { __coresAgents: [], __engKeyCfg: true, matchMedia: () => ({ matches: false }) },
  $: id => el(id), el,
  esc,
  tr: (_k, fb) => fb,
  sc9: k => ({'state.benchmark.disabled.title':'Benchmark unavailable','state.benchmark.disabled.description':'A benchmark needs at least one connected agent.','state.benchmark.empty.title':'No benchmark results yet','state.benchmark.empty.description':'Run a benchmark to compare protocols.','state.benchmark.empty.action':'Run benchmark','state.benchmark.pending.title':'Benchmark running…','state.benchmark.pending.description':'Measurement is in progress; results will appear when it finishes.','state.benchmark.loading.title':'Loading results…','state.benchmark.loading.description':'Fetching the latest benchmark results.','state.cores.disabled.title':'Install unavailable','state.cores.disabled.description':'No installable release was found for this platform.','state.cores.empty.action':'Install core','state.shared.clear_filters':'Clear filters'}[k] || k),
  sc9State: (sec, st, act, lbl) => '<div class="ent-empty" role="status"><b>' + sec + '.' + st + '</b></div>',
  currentLang: 'en',
  BASE: '', at: p => p,
  api: async (p, b, m) => { apiCalls.push({ path: p, body: b, method: m || (b ? 'POST' : 'GET') }); if (!apiHandler) throw new Error('no api handler'); return apiHandler(p, b, m); },
  skel: n => '<div class="skel"></div>'.repeat(n || 1),
  stateError: (msg, actionKey) => '<div class="ent-empty ent-error" data-state-action="' + (actionKey || '') + '">' + esc(msg) + '</div>',
  modalShow() {}, modalHide() {},
  entConfirm: async () => true,
  toastOk: (t, s) => toasts.push(['ok', t, s]),
  toastErr: (t, s) => toasts.push(['err', t, s]),
  toastWarn: (t, s) => toasts.push(['warn', t, s]),
  topologyFlagSvg: () => '<svg class="flag"></svg>',
  fmtSpeedRate: v => Math.round(v / 1024) + ' KB/s',
  getCSRFToken: () => 'tok', setCSRFToken() {}, showLogin() {},
  userActiveAt: Date.now() - 1000,
  loadCores() {}, renderCores() {}, loadArtStore() {}, loadCoresAvailable() {},
  topTitleSync() {}, tabHashWrite() {},
};
vm.createContext(sandbox);
vm.runInContext(consts + '\n' + cmp + '\n' + ctun + '\n' + board + '\n' + bench, sandbox);
const sleep = ms => new Promise(r => setTimeout(r, ms));

// the static hero carries the three dispatched copy blocks
assert.ok(indexHtml.includes('data-i18n="bench_wiz_note"') && indexHtml.includes('data-i18n="bench_wiz_badge"'), 'the hero carries the note and the badge');
assert.ok(indexHtml.includes('bw-hero-badge'), 'the badge renders as its own element');

const TOPOS = { topologies: [{ id: 1, name: 'main-mesh' }, { id: 2, name: 'backup-link' }] };
const MEMBERS = {
  1: { iran: [
        { id: 11, name: 'tehran-1', agent: { id: 'ag1', status: 'online' }, datacenter: '\u062a\u0647\u0631\u0627\u0646', datacenter_en: 'Tehran-Azadi' },
        { id: 12, name: 'tehran-2', agent: { id: 'ag2', status: 'offline' }, datacenter: '\u062a\u0647\u0631\u0627\u0646', datacenter_en: 'Tehran-Azadi' },
      ],
      foreign: [
        { id: 21, name: 'frankfurt-1', agent: { id: 'ag3', status: 'online' }, datacenter: '\u0647\u062a\u0632\u0646\u0631', datacenter_en: 'Hetzner' },
        { id: 22, name: 'tehran-copy', agent: { id: 'ag4', status: 'online' }, datacenter: '\u062a\u0647\u0631\u0627\u0646', datacenter_en: 'Tehran-Azadi' },
      ] },
  2: { iran: [{ id: 31, name: 'shiraz-1', agent: { id: 'ag5', status: 'online' }, datacenter_en: 'Shiraz' }], foreign: [] },
};
const DCS = { datacenters: [
  { id: 7, name: '\u062a\u0647\u0631\u0627\u0646', datacenter_en: 'Tehran-Azadi' },
  { id: 9, name: '\u0647\u062a\u0632\u0646\u0631', datacenter_en: 'Hetzner' },
] };
const AGENTS = { agents: [
  { id: 'ag1', name: 'tehran-1', status: 'online', country: 'IR' },
  { id: 'ag2', name: 'tehran-2', status: 'offline', country: 'IR' },
  { id: 'ag3', name: 'frankfurt-1', status: 'online', country: 'DE' },
  { id: 'ag4', name: 'tehran-copy', status: 'online', country: 'IR' },
] };
const AG_DETAIL = {
  ag1: { agent: { id: 'ag1', status: 'online', country: 'IR', effective_public_ip: '10.0.0.1' } },
  ag2: { agent: { id: 'ag2', status: 'offline', country: 'IR', effective_public_ip: '10.0.0.2' } },
  ag3: { agent: { id: 'ag3', status: 'online', country: 'DE', effective_public_ip: '192.0.2.1' } },
  ag4: { agent: { id: 'ag4', status: 'online', country: 'IR', effective_public_ip: '10.0.0.4' } },
};
const ENGINES = {
  ag1: { engines: [{ engine: 'ctunnel', enabled: true, installed: true, version: '2.0.0', params_schema: {method:['gre', 'out-of-scope-fixture', 'east-only']} }, { engine: 'frp', enabled: true, version: '0.61.1' }, { engine: 'matrix', enabled: true, version: 'fake-1.0' }] },
  ag3: { engines: [{ engine: 'ctunnel', enabled: true, installed: true, version: '2.0.0', params_schema: {method:['gre', 'out-of-scope-fixture', 'west-only']} }, { engine: 'frp', enabled: true, version: '0.61.1' }, { engine: 'matrix', enabled: true, version: 'fake-1.0' }] },
};

function wireApi() {
  let pairStarted = false;
  apiHandler = (p) => {
    if (p.startsWith('/api/mesh/topologies')) return TOPOS;
    if (p.startsWith('/api/ui/engines')) return AGENTS;
    if (p.startsWith('/api/benchmark/pair-run')) { pairStarted = true; return { status: 'started', engines: ['frp'] }; }
    if (p.startsWith('/api/benchmark/pair-stop')) return { status: 'stopped' };
    if (p.startsWith('/api/benchmark/pair-clear')) return { status: 'cleared' };
    if (p.startsWith('/api/benchmark/pair')) return pairStarted
      ? { running: true, phase: 'measure', cur_engine: 'frp', results: [] }
      : { running: false, results: [] };
    if (p.startsWith('/api/ui/topologies/1')) return { members: MEMBERS[1] };
    if (p.startsWith('/api/ui/topologies/2')) return { members: MEMBERS[2] };
    if (p.startsWith('/api/ui/topologies/')) return { members: { iran: [], foreign: [] } };
    if (p.startsWith('/api/mesh/datacenters')) return DCS;
    if (p.startsWith('/api/ui/agents/ag1/engines')) return ENGINES.ag1;
    if (p.startsWith('/api/ui/agents/ag3/engines')) return ENGINES.ag3;
    if (p.startsWith('/api/ui/agents/ag1')) return AG_DETAIL.ag1;
    if (p.startsWith('/api/ui/agents/ag2')) return AG_DETAIL.ag2;
    if (p.startsWith('/api/ui/agents/ag3')) return AG_DETAIL.ag3;
    if (p.startsWith('/api/ui/agents/ag4')) return AG_DETAIL.ag4;
    if (p.startsWith('/api/benchmark/method-board')) return { running: false, rows: [
      { method: '6to4', engine: 'ctunnel', reachability: 'ok', latency_ms: 12.5, throughput: 1048576, pmtu: 1420, score: 88 },
      { method: 'icmp-slip', engine: 'ctunnel', reachability: 'converge-timeout', error: 'no convergence' },
    ], best: '6to4' };
    throw new Error('unmocked path: ' + p);
  };
}

(async () => {
  wireApi();
  // the ctunnel catalog rides the feed: 49 real methods for the step-4 count
  vm.runInContext(`coresAvail = { cores: [{ core: 'ctunnel', latest_tag: 'ctunnel-v2.0.0', latest_version: '2.0.0', methods: Array.from({ length: 49 }, (_, i) => ({ id: i + 1, name: 'm' + (i + 1), title: 'Method ' + (i + 1), layer: 'L3', transport: 'udp', ipver: 'v4', overhead: 20, needs_port: false, userspace: false, mikrotik: false, family: 'fam' })) }] };`, sandbox);
  // ---- step 1: the stepper, the summary and the eligibility gating -----------
  await vm.runInContext('loadBenchWizard()', sandbox);
  await sleep(20);
  let html = el('benchWizard').innerHTML;
  assert.ok(html.includes('pbw-step cur') && html.includes('data-bw-goto="4"'), 'the stepper renders four steps');
  assert.ok((html.match(/data-bw-goto="\d+" disabled/g) || []).length === 3, 'future steps are not navigable');
  assert.ok(html.includes('Selection summary'), 'the selection summary renders from step 1');
  assert.ok(html.includes('Select topology'), 'step 1 names itself');
  assert.ok(el('bwBody').innerHTML.includes('main-mesh') && el('bwBody').innerHTML.includes('backup-link'), 'both topology cards render');
  await sleep(30); // eligibility fetches land
  html = el('bwBody').innerHTML;
  assert.ok(html.includes('Iran: 2') && html.includes('Foreign: 2'), 'topology 1 carries its real member counts');
  assert.ok(/data-bw-topo="2"[^>]*disabled/.test(html), 'topology 2 without a foreign side is not selectable');
  assert.ok(html.includes('No Iran/foreign pair in this topology'), 'the ineligible topology names its reason');
  assert.ok(html.includes('Only agents belonging to the selected topology'), 'the helper line renders');

  // ---- pick topology 1 → iran reset → next to step 2 -------------------------
  await vm.runInContext(`bwPickTopo('1', 'main-mesh')`, sandbox);
  assert.equal(vm.runInContext('bwState.topoName', sandbox), 'main-mesh', 'the topology pick records its name');
  assert.equal(vm.runInContext('bwState.iran', sandbox), null, 'a topology change resets the dependent picks');
  await vm.runInContext('bwNext()', sandbox);
  await sleep(40);
  html = el('benchWizard').innerHTML;
  const body2 = el('bwBody').innerHTML;
  assert.ok(html.includes('Select Iran agent'), 'step 2 names itself');
  assert.ok(body2.includes('data-bw-agent="iran"'), 'the iran cards render');
  assert.ok(body2.includes('data-bw-v="12" disabled'), 'the offline agent is not selectable');
  assert.ok(body2.includes('The agent is offline'), 'the offline reason is explained');
  assert.ok(body2.includes('10.0.0.1'), 'the agent card carries its real IP');
  assert.ok(body2.includes('Tehran-Azadi'), 'the agent card carries its datacenter');

  // ---- pick iran → step 3 → the different-datacenter rule --------------------
  await vm.runInContext(`bwPickAgent('iran', '11')`, sandbox);
  assert.equal(vm.runInContext('bwState.iranAgent', sandbox), 'ag1', 'the iran pick records the agent id');
  assert.equal(vm.runInContext('bwState.iranDC', sandbox), '7', 'the iran datacenter id resolves through the real list');
  await vm.runInContext('bwNext()', sandbox);
  await sleep(40);
  html = el('benchWizard').innerHTML;
  const body3 = el('bwBody').innerHTML;
  assert.ok(html.includes('Select foreign agent'), 'step 3 names itself');
  assert.ok(body3.includes('data-bw-v="22" disabled'), 'the same-datacenter foreign agent is not selectable');
  assert.ok(body3.includes('Same datacenter as the Iran agent'), 'the same-datacenter reason is explained');
  assert.ok(!body3.includes('data-bw-v="21" disabled'), 'the different-datacenter foreign agent stays selectable');

  // ---- pick foreign → step 4 → core cards with real method counts ------------
  await vm.runInContext(`bwPickAgent('foreign', '21')`, sandbox);
  assert.equal(vm.runInContext('bwState.foreignDC', sandbox), '9', 'the foreign datacenter id resolves');
  await vm.runInContext('bwNext()', sandbox);
  await sleep(40);
  html = el('benchWizard').innerHTML;
  const body4 = el('bwBody').innerHTML;
  assert.ok(html.includes('Select cores to benchmark'), 'step 4 names itself');
  assert.ok(body4.includes('gre') && !body4.includes('east-only') && !body4.includes('west-only') && !body4.includes('out-of-scope-fixture'), 'only actual shared methods');
  assert.ok(!body4.includes('data-bw-core="frp"') && !body4.includes('Recommended'), 'only CTunnel is offered');
  assert.ok(body4.includes('Benchmark unavailable') && el('bwNext').disabled, 'absent capability is explicit');
  vm.runInContext(`bwPickCore('ctunnel'); bwPickCore('frp');`, sandbox);
  await vm.runInContext('bwStart()', sandbox);
  assert.ok(!apiCalls.some(c => c.path.endsWith('/pair-run')), 'missing capability cannot be clicked around');
  // A fixture-only capable backend exercises the guarded request shape.
  vm.runInContext(`bwState.activeSupported = true; bwState.picked = []; bwPickCore('ctunnel');`, sandbox);
  apiHandler = p => p.endsWith('/pair-stop') ? {} : {running:true,run_id:'run-fixture',active_measurement_supported:true,results:[]};
  await vm.runInContext('bwStart()', sandbox);
  clearTimeout(vm.runInContext('bwState.timer', sandbox));
  const call=apiCalls.find(c => c.path.endsWith('/pair-run'));
  assert.ok(call && call.method==='POST');
  assert.equal(call.body.iran_agent,'ag1'); assert.equal(call.body.foreign_agent,'ag3');
  assert.equal(call.body.iran_server,11); assert.equal(call.body.foreign_server,21);
  assert.deepEqual(Array.from(call.body.methods),['gre']);
  assert.deepEqual(Array.from(call.body.engines),['ctunnel']);
  assert.ok(!apiCalls.some(c=>c.path.includes('run=1')), 'GET never starts active probing');
  await vm.runInContext('bwStop()', sandbox);
  assert.equal(apiCalls.find(c=>c.path.endsWith('/pair-stop')).body.run_id,'run-fixture');
  vm.runInContext(`bwState.running=false; bwState.view={run_id:'run-fixture',phase:'cleanup_pending', peers:['ag1','ag3'], resources:[{method:'gre',cleanup:['confirmed','queued']}], results:[{engine:'ctunnel',method:'gre',status:'insufficient',note:'Missing sample evidence.'}]}; bwRenderRun();`, sandbox);
  html=el('benchWizard').innerHTML;
  const tableRegion = html.match(/<div\b(?=[^>]*\bclass="[^"]*\bent-tbl-wrap\b[^"]*")(?=[^>]*\brole="region")(?=[^>]*\btabindex="0")(?=[^>]*\baria-label="Core benchmarks")[^>]*>\s*(<table\b[^>]*>)/);
  assert.ok(tableRegion && /class="[^"]*\bent-tbl\b/.test(tableRegion[1]) && /\bbench-results\b/.test(tableRegion[1]),
    'Core benchmarks: shared result table is inside a named, keyboard-focusable scroll region');
  assert.ok(!html.includes('aria-label="Method probes"'), 'the retired live-probe table is absent');
  assert.ok(html.includes('Cleanup unverified') && html.includes('ag1') && html.includes('ag3') && html.includes('queued') && html.includes('confirmed'), 'each receipt is visible separately');
  assert.ok(!html.includes('Both endpoints confirmed cleanup.') && html.includes('Missing sample evidence.'));
  vm.runInContext(`bwState.view.cleanup_confirmed=true; bwState.view.resources[0].cleanup=['confirmed','confirmed']; bwRenderRun()`,sandbox);
  assert.ok(el('benchWizard').innerHTML.includes('Both endpoints confirmed cleanup.'));
  vm.runInContext(`bwState.view={legacy:true,results:[{engine:'ctunnel',status:'ok'}]}; bwRenderRun()`,sandbox);
  assert.ok(el('benchWizard').innerHTML.includes('Cleanup unverified'), 'legacy result alone proves no cleanup');

  console.log('bench_wizard: all assertions passed');
})().catch(e => { console.error(e && e.stack || e); process.exit(1); });
