'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const source = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const app = source('app.js');
function section(src, start, end) {
  const a = src.indexOf(start), b = src.indexOf(end, a + start.length);
  assert.ok(a >= 0 && b > a, start);
  return src.slice(a, b);
}
function fixture(lang = 'en') {
  const elements = new Map();
  const retry = {};
  const el = id => {
    if (!elements.has(id)) elements.set(id, {
      id, hidden: true, innerHTML: '', textContent: '', value: '', dataset: {},
      classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
      parentElement: {}, contains() { return false; }, setAttribute() {}, addEventListener() {},
      querySelector(sel) { return sel === '[data-mtb-retry]' && this.innerHTML.includes('data-mtb-retry') ? retry : null; }, querySelectorAll() { return []; },
    });
    return elements.get(id);
  };
  const ctx = vm.createContext({
    window: {sc9Text:k=>({'state.topologies.error.title':'Could not load the topology','state.topologies.error.description':'The connection map could not be loaded.','state.topologies.empty.title':'No topologies yet','state.topologies.empty.description':'The connection map will be built here once agents are added.','state.shared.add_agent':'Add agent','state.shared.no_results.title':'No results found','state.shared.no_results.description':'Try a different search or clear the filters to see more.','state.shared.clear_filters':'Clear filters','state.topologies.loading.title':'Loading topology…','state.topologies.loading.description':'Fetching nodes and links.','state.shared.partial.title':'Some data could not be loaded','state.shared.partial.description':"What's shown may be incomplete or out of date.",'state.shared.retry':'Retry','state.cores.error.title':'Could not load cores','state.cores.error.description':'Core status could not be loaded.','state.cores.empty.title':'No cores installed yet','state.cores.empty.description':'Install a core so tunnels can run.','state.cores.empty.action':'Install core','state.cores.loading.title':'Loading cores…','state.cores.loading.description':'Fetching core versions and status.'}[k]||k)}, currentLang: lang, I18N: {en: {}}, $: el, location: {hash: ''},
    history: {replaceState(_state, _title, hash) { ctx.location.hash = hash; }},
    document: {activeElement: null, readyState: 'loading', cookie: '', documentElement: {lang, dir: lang === 'fa' ? 'rtl' : 'ltr', getAttribute() { return null; }},
      addEventListener() {}, getElementById: el, querySelector() { return null; }, querySelectorAll() { return []; }},
    skel: () => '<div class="ent-skel"></div>', _tunnelDetail: null, applyTunnelDetail() {}, renderTunnelsList() {},
    coresViewSync() {}, ctunPendingCore: '', ctunOpen: null, artRepoRow: () => null, coresAvail: {cores: []}, coresAvailBusy: false,
    verCmp: (a, b) => a.localeCompare(b, 'en', {numeric: true}),
  });
  vm.runInContext(source('i18n-fa.js') + '\n' + app.match(/^const esc = .*$/m)[0] + '\n' +
    section(app, 'function tr(k, fb)', '// Values and machine text') +
    section(app, 'const ST_ICO_EMPTY', '// Retry / action buttons'), ctx);
  return {ctx, el, retry, run: code => vm.runInContext(code, ctx)};
}
const anchor = {id: 'topo_demo', name: 'Demo', local_ip: '192.0.2.10', remote_ip: '198.51.100.20', role: 'iran', country: 'de', tunnel_ids: []};
const ir = {id: 1, name: 'Iran alpha', role: 'iran', datacenter: 'تهران', datacenter_en: 'Tehran'};
const fo = {id: 2, name: 'Foreign beta', role: 'foreign', datacenter: 'فرانکفورت', datacenter_en: 'Frankfurt', country: 'de'};
const meshTopo = (id, name, tunnel_count) => ({id, name, enabled: true, ...(tunnel_count === undefined ? {} : {tunnel_count})});
function meshDetail(id, name, tunnels = []) {
  return {topology: meshTopo(id, name), members: {iran: [{...ir, agent: {id: 'a1', status: 'online'}}], foreign: [{...fo, agent: {id: 'a2', status: 'offline'}}]}, tunnels};
}
const meshTunnel = (id, key, state) => ({id, tunnel_key: key, engine: 'gost', state, enabled: state !== 'disabled',
  local_server: fo, remote_server: ir, weight: 10, latency_ms: null,
  traffic_today: {wire_rx_bytes: 0, wire_tx_bytes: 0}});
function topology(lang, overrides = {}) {
  const f = fixture(lang);
  const responses = {'/api/topologies': {topologies: [anchor], tunnels: []}, '/api/ui/topologies': {topologies: []},
    '/api/ui/agents': {agents: []}, '/api/mesh/servers': {servers: [{...fo, address: '198.51.100.20'}, {...ir, address: '192.0.2.10'}]}, ...overrides};
  f.ctx.api = async url => {
    const r = responses[url];
    if (r instanceof Error) throw r;
    if (typeof r === 'function') return r();
    if (r === undefined) throw new Error('Unexpected fixture route: ' + url);
    return r;
  };
  f.run(source('topology.js').split("$('topologyCreateBtn').onclick")[0]);
  return {...f, responses};
}

test('topology list failure survives an ordinary repaint; success alone shows an empty inventory', async () => {
  const f = topology('en', {'/api/topologies': new Error('HTTP 503')});
  await f.ctx.topologyReload();
  f.ctx.topologyRender();
  assert.match(f.el('topologyError').innerHTML, /Could not load the topology/);
  assert.match(f.el('topologyError').innerHTML, /Retry/);
  assert.doesNotMatch(f.el('topologiesList').innerHTML, /No topologies yet/);
  f.responses['/api/topologies'] = {topologies: [], tunnels: []};
  await f.ctx.topologyReload();
  assert.equal(f.el('topologyError').hidden, true);
  assert.match(f.el('topologiesList').innerHTML, /No topologies yet/);
});

test('a missing linked inventory row is unverified, not down or evidence of no tunnels', async () => {
  const f = topology('en', {'/api/topologies': {topologies: [{...anchor, tunnel_ids: ['main']}], tunnels: []}});
  await f.ctx.topologyReload();
  await f.ctx.topologyOpen(anchor.id);
  assert.doesNotMatch(f.el('topologyGraph').innerHTML, /data-topology-cable="main"[^>]*cl-e err/);
  assert.match(f.el('topologyHeadPillTx').textContent, /Unknown/);
  assert.doesNotMatch(f.el('topologyHeadStats').innerHTML, /Overall uptime/);
  assert.match(f.el('topologyError').innerHTML, /Linked tunnel inventory is incomplete/);
});

test('a fresh managed topology with tunnel_count 0 reads No tunnels in the list, never Unknown', async () => {
  const f = topology('en', {'/api/ui/topologies': {topologies: [meshTopo(9, 'Fresh', 0)]}});
  await f.ctx.topologyReload();
  assert.match(f.el('topologiesList').innerHTML, /No tunnels/);
  assert.doesNotMatch(f.el('topologiesList').innerHTML, /Unknown/);
  assert.match(f.el('topologiesList').innerHTML, />0</);
});

test('managed topology detail uses the real verdicts and both server roles in Persian', async () => {
  const f = topology('fa', {'/api/ui/topologies': {topologies: [meshTopo(7, 'Demo')]},
    '/api/ui/topologies/7': meshDetail(7, 'Demo', [meshTunnel(1, 'demo-degraded', 'degraded'), meshTunnel(2, 'demo-disabled', 'disabled')])});
  await f.ctx.topologyReload();
  assert.doesNotMatch(f.el('topologiesList').innerHTML, /بدون تونل/);
  await f.ctx.topologyOpen(anchor.id);
  assert.equal(f.el('topologyTunnelsCount').textContent, '2');
  assert.match(f.el('topologyTunnelList').innerHTML, /demo-degraded/);
  assert.match(f.el('topologyTunnelList').innerHTML, />ضعیف</);
  assert.match(f.el('topologyTunnelList').innerHTML, />غیرفعال</);
  assert.match(f.el('topologyTunnelList').innerHTML, /0 B/);
  assert.match(f.el('topologyGraph').innerHTML, /data-topo-iran="Iran alpha" data-topo-foreign="Foreign beta"/);
  assert.match(f.el('topologyGraph').innerHTML, /سرورهای ایران<tspan/);
  assert.match(f.el('topologyGraph').innerHTML, /class="topo-graph" data-no-i18n/);
  assert.match(f.el('topologyTunnelList').innerHTML, /<tbody data-no-i18n>/);
  assert.match(f.el('topologyGraph').innerHTML, /فرانکفورت/);
  assert.doesNotMatch(f.el('topologyGraph').innerHTML, /cl-e ok topo-cable/);
  f.run("topoTunFilter = 'healthy'; topologyRender()");
  assert.match(f.el('topologyTunnelList').innerHTML, /هیچ تونلی با این فیلتر مطابقت ندارد/);
});

test('mesh-only topology is reachable; late and failed detail cannot invent a different pair’s data', async () => {
  let finishA;
  const f = topology('en', {'/api/ui/topologies': {topologies: [meshTopo(7, 'Demo'), meshTopo(8, 'Managed only')]},
    '/api/ui/topologies/7': () => new Promise(resolve => { finishA = resolve; }),
    '/api/ui/topologies/8': new Error('HTTP 503')});
  await f.ctx.topologyReload();
  assert.match(f.el('topologiesList').innerHTML, /Managed only/);
  const openingA = f.ctx.topologyOpen(anchor.id);
  await f.ctx.topologyOpen('mesh:8');
  finishA(meshDetail(7, 'Demo', [meshTunnel(1, 'only-a', 'healthy')]));
  await openingA;
  assert.equal(f.el('topologyHeadName').textContent, 'Managed only');
  assert.equal(f.el('topologyHeadPillTx').textContent, 'Unknown');
  assert.match(f.el('topologyError').innerHTML, /Could not load managed tunnels/);
  assert.doesNotMatch(f.el('topologyTunnelList').innerHTML, /only-a|No tunnels/);
  f.responses['/api/ui/topologies/8'] = meshDetail(8, 'Managed only');
  await f.ctx.topologyReload();
  assert.equal(f.el('topologyHeadPillTx').textContent, 'No tunnels');
});

function tunnels(lang, responses) {
  const f = fixture(lang);
  const host = {innerHTML: '', querySelector: sel => f.el('tunnel-host').querySelector.call(host, sel)};
  f.el('tab-mtun').querySelector = sel => sel === '.mtb-body' ? host : null;
  f.ctx.window.location = f.ctx.location;
  f.ctx.topologyFlagSvg = () => '<svg aria-hidden="true"></svg>';
  f.ctx.fetch = async url => {
    const r = responses[new URL(url, 'http://127.0.0.1/').pathname];
    if (r instanceof Error) return {ok: false, status: 503, text: async () => JSON.stringify({error: r.message})};
    return {ok: true, status: 200, text: async () => JSON.stringify(r ?? {})};
  };
  const src = source('meshtabs.js');
  f.run(src.slice(0, src.lastIndexOf('})();')) + '\nglobalThis.tuns = {loadTun, renderTun, renderTuDetail};\n})();');
  return {...f, host};
}
const settle = () => new Promise(resolve => setImmediate(resolve));

test('managed Tunnels retains successful rows with a retryable partial error, then renders a genuine empty result', async () => {
  const responses = {'/api/mesh/topologies': {topologies: [meshTopo(7, 'Demo'), meshTopo(8, 'Other')]},
    '/api/ui/topologies/7': meshDetail(7, 'Demo', [meshTunnel(1, 'known-tunnel', 'disabled')]),
    '/api/ui/topologies/8': new Error('HTTP 503')};
  const f = tunnels('en', responses);
  f.ctx.tuns.loadTun();
  await settle();
  assert.match(f.host.innerHTML, /known-tunnel/);
  assert.match(f.host.innerHTML, /data-tu-row="known-tunnel" data-no-i18n/);
  assert.ok(/<button\b[^>]*data-tuopen="known-tunnel"[^>]*>known-tunnel<\/button>/.test(f.host.innerHTML), 'the tunnel key itself is keyboard operable');
  assert.ok(/<div\b(?=[^>]*class="ent-tbl-wrap")(?=[^>]*role="region")(?=[^>]*tabindex="0")(?=[^>]*aria-label="Tunnels")[^>]*>/.test(f.host.innerHTML), 'the scrollable tunnel inventory is named and reachable with Tab');
  assert.match(f.host.innerHTML, /class="badge dim"[^>]*>.*disabled/i);
  assert.match(f.host.innerHTML, /Tunnel list is incomplete/);
  assert.match(f.host.innerHTML, /Some topology tunnel lists could not be loaded/);
  assert.match(f.host.innerHTML, /title="No resolved share was reported"/);
  assert.match(f.host.innerHTML, /<b>1<\/b><span>Loaded<\/span>/);
  responses['/api/ui/topologies/7'] = meshDetail(7, 'Demo');
  responses['/api/ui/topologies/8'] = meshDetail(8, 'Other');
  assert.equal(typeof f.retry.onclick, 'function');
  f.retry.onclick();
  await settle();
  assert.doesNotMatch(f.host.innerHTML, /data-mtb-retry|known-tunnel/);
  assert.match(f.host.innerHTML, /No tunnels/);
});

test('when all managed tunnel detail reads fail, Persian shows an error instead of an empty table', async () => {
  const f = tunnels('fa', {'/api/mesh/topologies': {topologies: [meshTopo(7, 'Demo')]}, '/api/ui/topologies/7': new Error('HTTP 503')});
  f.ctx.tuns.loadTun();
  await settle();
  assert.match(f.host.innerHTML, /فهرست تونل‌ها بارگیری نشد/);
  assert.match(f.host.innerHTML, /data-mtb-retry/);
  assert.doesNotMatch(f.host.innerHTML, /هنوز تونلی/);
});

test('Tunnels detail places Iran and foreign by the reported role, not request order', async () => {
  const row = meshTunnel(1, 'reversed', 'degraded');
  const f = tunnels('en', {'/api/ui/tunnels/reversed': {tunnel: {...row, topology: meshTopo(7, 'Demo')},
    now: {state: row.state}, totals: {}, history: {points: []}}, '/api/mesh/servers': {servers: [fo, ir]}});
  f.ctx.location.hash = '#t=mtun&tun=reversed';
  f.ctx.tuns.renderTun();
  await settle();
  assert.match(f.host.innerHTML, /Iran side<\/p><b[^>]*>Iran alpha/);
  assert.match(f.host.innerHTML, /Foreign side<\/p><b[^>]*>Foreign beta/);
  assert.doesNotMatch(f.host.innerHTML, /0 B/, 'an absent traffic window is not zero traffic');
});

function cores(lang, response) {
  const f = fixture(lang);
  f.ctx.api = response;
  const nodes = {'.cores-pick-head b': {}, '.cores-pick-list': {}, '[data-cores-pick-count]': {}, '[data-cores-pick-go]': {}};
  f.el('coresPickModal').querySelector = sel => nodes[sel];
  f.run(section(app, 'let coresCache = null;', 'async function coresPickInstall()'));
  return {...f, list: f.el('engList'), picker: nodes['.cores-pick-list']};
}

test('Cores deep links wait for the authenticated tab restore instead of loading at script initialization', () => {
  const f = fixture();
  f.ctx.location.hash = '#t=cores&core=gost';
  const opens = [];
  f.ctx.loadCores = () => opens.push('early load');
  f.ctx.goTab = name => opens.push(name);
  f.run(section(app, '(function coresWire()', '// the topbar breadcrumb back link') +
    section(app, 'function bootRestoreTab()', "document.querySelectorAll('[data-tab]')"));
  assert.deepEqual(opens, []);
  f.run('bootRestoreTab()');
  assert.deepEqual(opens, ['cores']);
});

test('Cores separates loading, an unavailable response, an empty catalog, and a filter miss', async () => {
  let finish;
  const f = cores('en', () => new Promise((_, reject) => { finish = reject; }));
  const pending = f.ctx.loadCores();
  assert.match(f.list.innerHTML, /eng-skel/);
  finish(new Error('HTTP 503'));
  await pending;
  assert.match(f.list.innerHTML, /Could not load cores/);
  assert.match(f.list.innerHTML, /data-state-action="cores"/);
  assert.doesNotMatch(f.list.innerHTML, /No cores installed yet/);
  f.ctx.api = async () => ({artifacts: null, agents: [], enabled: {}, warnings: [], key_configured: false});
  await f.ctx.loadCores(true);
  assert.match(f.list.innerHTML, /No cores installed yet/);
  f.ctx.api = async () => ({artifacts: [{engine: 'gost', version: '1.0.0', goos: 'linux', goarch: 'amd64'}], agents: []});
  await f.ctx.loadCores(true);
  f.run("coresSearch = 'no-match'; renderCores()");
  assert.match(f.list.innerHTML, /No results found/);
});

const agent = (id, name) => ({id, name, os: 'linux', arch: 'amd64', engines: [{id: 'gost', version: '3.0.0'}]});
const engine = (fields = {}) => ({engine: 'gost', enabled: true, desired_enabled: true, installed: true, instances: 0, health: null, version: '1.0.0', ...fields});
const installed = [{engine: 'gost', version: '1.0.0', goos: 'linux', goarch: 'amd64'}];

test('Cores does not claim running from desired enablement or old offline observations', async () => {
  const agents = [agent('idle', 'Idle agent'), agent('down', 'Down agent'), agent('offline', 'Offline agent'), agent('running', 'Running agent')];
  const detail = {
    idle: engine(), down: engine({instances: 1, health: 'down'}),
    offline: engine({instances: 1, health: 'healthy'}), running: engine({instances: 2, health: 'healthy'}),
  };
  const f = cores('en', async url => {
    if (url === '/api/ui/engines') return {artifacts: installed, agents};
    const a = agents.find(x => url.endsWith('/' + x.id));
    return {agent: {...a, status: a.id === 'offline' ? 'offline' : 'online', role: 'iran'}, engines: [detail[a.id]]};
  });
  await f.ctx.loadCores();
  f.ctx.coresPickerOpen('gost');
  const rows = f.picker.innerHTML.split('</label>');
  assert.match(rows[0], /Enabled.*Idle/);
  assert.doesNotMatch(rows[0], /cores-pick-state ok/);
  assert.match(rows[1], /Enabled.*Down/);
  assert.match(rows[2], /Enabled.*Offline/);
  assert.match(rows[3], /Enabled.*Running/);
  assert.doesNotMatch(f.list.innerHTML, /3\.0\.0|outdated/, 'hello catalog version is not the installed or release version');
});

test('a stale or absent install verdict never offers a legacy core for a fresh install',async()=>{
  for(const detailKnown of [false,true]){const f=cores('en',async url=>{if(url==='/api/ui/engines')return {artifacts:installed,agents:[agent('a','Agent')]};if(!detailKnown)throw new Error('HTTP 503');return {agent:{id:'a'},engines:[engine({installed:false,can_enable:true})]};});await f.ctx.loadCores();assert.doesNotMatch(f.list.innerHTML,/data-cores-pick="gost"/);f.ctx.coresPickerOpen('gost');assert.match(f.picker.innerHTML,/<input[^>]+disabled/);}
});

test('Cores detail failure leaves installation unknown, not uninstalled (Persian)', async () => {
  const f = cores('fa', async url => {
    if (url === '/api/ui/engines') return {artifacts: installed, agents: [agent('missing', 'Missing agent')]};
    throw new Error('HTTP 503');
  });
  await f.ctx.loadCores();
  assert.match(f.list.innerHTML, /وضعیت نصب بعضی ایجنت‌ها در دسترس نیست/);
  assert.match(f.list.innerHTML, /data-cores-open="gost"/);
  f.ctx.coresPickerOpen('gost');
  assert.match(f.picker.innerHTML, /نامشخص/);
  assert.doesNotMatch(f.picker.innerHTML, /نصب نشده/);
  f.run("coresFilter = 'notinstalled'; renderCores()");
  assert.doesNotMatch(f.list.innerHTML, /data-cores-open="gost"/);
});
