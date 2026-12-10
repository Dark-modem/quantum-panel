const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, 'topology.js'), 'utf8');
const core = source.slice(0, source.indexOf("$('topologyCreateBtn').onclick"));
if (!core.includes('topologyGraph')) { console.error('harness: topologyGraph not found in loaded core'); process.exit(1); }

// Minimal DOM stand-ins: the map container (`topologyGraph` element) records
// its listeners so the test can dispatch click/keydown on it; elements are
// cached by id like the other topology harnesses.
const elements = new Map();
function el(id) {
  if (!elements.has(id)) elements.set(id, {
    id, hidden: false, disabled: false, value: '', textContent: '', innerHTML: '', dataset: {},
    getAttribute() { return null; },
    parentElement: { hidden: false, querySelector() { return null; } },
    classList: { _toggles: [], toggle(c, v) { this._toggles.push([c, v]); }, add() {}, remove() {} },
    setAttribute() {}, addEventListener() {}, contains() { return false; }, focus() {},
    style: {}, querySelector() { return null; }, querySelectorAll() { return []; },
  });
  return elements.get(id);
}
const boxListeners = {};
const box = el('topologyGraph');
box.addEventListener = (type, cb) => { (boxListeners[type] = boxListeners[type] || []).push(cb); };
// The handler accepts only clicks inside the map box; contains() must say so
// for the fake node (and nothing else in this harness needs it to be true).
box.contains = () => true;
box.querySelector = () => null;

const opened = [];
const tabs = [];
const warns = [];
const sandbox = {
  assert, console, Set,
  document: { activeElement: null, querySelectorAll() { return []; }, querySelector() { return null; }, addEventListener() {} },
  window: {},
  $: el, el,
  tr: (_k, fb) => fb,
  esc: s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'),
  _tunnelDetail: null, applyTunnelDetail() {}, renderTunnelsList() {},
  toastErr() {}, toastOk() {}, toastWarn(t, d) { warns.push([t, d]); },
  goTab(name) { tabs.push(name); },
  setRole() {}, openTunnelDetail() {},
  openAgtDetail(id) { opened.push(id); },
  skel: n => '',
  api: async () => ({ topologies: [], tunnels: [] }),
  entConfirm: async () => true,
  setInterval() {}, setTimeout() {},
};
vm.createContext(sandbox);
vm.runInContext(core, sandbox);
// The live-map wiring IIFE sits below the usual slice point; load just it so
// its box listeners (hover tip + node click/keyboard) register on the stub.
const liveMap = source.slice(source.indexOf('// The live map'), source.indexOf("$('topoWizX')"));
if (!liveMap.includes('topoNodeOpen')) { console.error('harness: live-map IIFE not found'); process.exit(1); }
vm.runInContext(liveMap, sandbox);

// A renamed agent: the SERVER row still carries the enrollment FQDN while the
// agent's display name is the owner's short rename. The map must title the
// node with the agent name and resolve the agent by server id.
const scen = `
window.__topoAgents = [
  { id: 'agt-ir-1', name: 'ir-plus-derak-tehran', role: 'iran', status: 'online', country: 'ir',
    topologies: ['Pair'],
    server: { id: 11, name: 'ir-plus-derak-tehran.iaas.derak.cloud', role: 'iran', datacenter: 'Tehran', datacenter_en: 'Tehran' } },
  { id: 'agt-fr-1', name: 'fra-1', role: 'foreign', status: 'online', country: 'de',
    topologies: ['Pair'],
    server: { id: 22, name: 'fra-1.example.net', role: 'foreign', datacenter: 'Frankfurt', datacenter_en: 'Frankfurt' } },
];
window.__topoTunnels = [];
window.__topoAgentTraffic = {};
topoServersByTopo = { Pair: {
  iran: [{ name: 'ir-plus-derak-tehran.iaas.derak.cloud', dc: 'Tehran', cc: 'IR', ip: '185.226.119.74', serverId: 11, agentId: 'agt-ir-1', agentName: 'ir-plus-derak-tehran' }],
  foreign: [{ name: 'fra-1.example.net', dc: 'Frankfurt', cc: 'DE', ip: '91.107.179.252', serverId: 22, agentId: 'agt-fr-1', agentName: 'fra-1' }],
} };
topoManagedServers = {};
const topo = { id: 't1', name: 'Pair', role: 'iran', country: 'de', local_ip: '185.226.119.74', remote_ip: '91.107.179.252', tunnel_ids: [] };
const html = topologyGraph(topo, []);
`;
vm.runInContext(scen, sandbox);
const html = sandbox.window.__html || vm.runInContext('html', sandbox);

assert.ok(html.includes('ir-plus-derak-tehran'), 'iran node shows the renamed agent display name');
assert.ok(!html.includes('<title>ir-plus-derak-tehran.iaas.derak.cloud'), 'iran node title must not be the stale server-row FQDN once an agent is linked');
assert.ok(!html.includes('aria-label="ir-plus-derak-tehran.iaas.derak.cloud'), 'iran node accessible label must not be the stale server-row FQDN');
assert.ok(html.includes('data-agview="agt-ir-1"'), 'iran node carries the agent id for the open flow');
assert.ok(html.includes('data-agview="agt-fr-1"'), 'foreign node carries the agent id for the open flow');
assert.ok(html.includes('fra-1'), 'foreign node shows its agent display name');

// Click dispatch: a click on a node child (or the node itself) must open the
// agent detail AND switch to the agents tab (the detail renders there).
function fakeNode(agview, serverName) {
  const attrs = { 'data-agview': agview };
  if (serverName != null) attrs['data-server-name'] = serverName;
  return {
    getAttribute(k) { return attrs[k] != null ? attrs[k] : null; },
    closest(sel) { return sel.includes('cl-n') || sel.includes('data-agview') ? this : null; },
  };
}
function dispatch(type, ev) {
  const cbs = boxListeners[type] || [];
  assert.ok(cbs.length > 0, 'topology map container must listen for ' + type);
  cbs.forEach(cb => cb(ev));
}
opened.length = 0; tabs.length = 0;
dispatch('click', { target: fakeNode('agt-ir-1', 'ir-plus-derak-tehran.iaas.derak.cloud'), preventDefault() {} });
assert.deepEqual(opened, ['agt-ir-1'], 'clicking the iran node opens its agent detail');
assert.deepEqual(tabs, ['magt'], 'clicking a map node switches to the agents tab');

// Keyboard: Enter/Space on a focused node behaves like a click.
opened.length = 0; tabs.length = 0;
dispatch('keydown', { key: 'Enter', target: fakeNode('agt-fr-1', 'fra-1.example.net'), preventDefault() {} });
assert.deepEqual(opened, ['agt-fr-1'], 'Enter on a focused node opens its agent detail');
opened.length = 0; tabs.length = 0;
dispatch('keydown', { key: ' ', target: fakeNode('agt-fr-1', 'fra-1.example.net'), preventDefault() {} });
assert.deepEqual(opened, ['agt-fr-1'], 'Space on a focused node opens its agent detail');

// A node whose agent was not resolved at render time (empty data-agview)
// still resolves by server name from the loaded agents cache.
opened.length = 0; tabs.length = 0;
dispatch('click', { target: fakeNode('', 'ir-plus-derak-tehran.iaas.derak.cloud'), preventDefault() {} });
assert.deepEqual(opened, ['agt-ir-1'], 'unresolved node resolves its agent by server name from the cache');

// A pure inventory server with no linked agent: honest notice, no opener call.
opened.length = 0; tabs.length = 0; warns.length = 0;
dispatch('click', { target: fakeNode('', 'no-such-server'), preventDefault() {} });
assert.deepEqual(opened, [], 'no agent linked — the opener is not called');
assert.ok(warns.some(w => String(w[0] + ' ' + w[1]).toLowerCase().includes('no agent linked') || String(w[0] + ' ' + w[1]).toLowerCase().includes('no agent is linked')), 'no agent linked — an honest notice is shown instead of silence');

console.log('Topology map nodes: renamed agent name wins, data-agview carries the agent id, click/Enter/Space open the agent (tab switch), cache resolution fallback, honest no-agent notice PASS');
