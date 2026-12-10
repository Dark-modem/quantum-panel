const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const source = fs.readFileSync(path.join(__dirname, 'topology.js'), 'utf8');
const faSource = fs.readFileSync(path.join(__dirname, 'i18n-fa.js'), 'utf8');
const title = 'Delete all tunnels in this topology first';
const notice = '{n} tunnel(s) still exist. Delete all tunnels in this topology first, including stopped tunnels.';
const guardToast = 'The topology must be off or empty before it can be deleted';
const emptyBody = 'This empty topology will be removed.';

function harness(topologies, tunnels, { fa = false, confirm = true, conflict = false, managed = [] } = {}) {
  const elements = new Map();
  const calls = [], confirms = [], warnings = [], errors = [], oks = [];
  function el(id) {
    if (!elements.has(id)) elements.set(id, {
      hidden: false, disabled: false, value: '', textContent: '', innerHTML: '',
      dataset: {}, getAttribute() { return null; },
      parentElement: { hidden: false, querySelector() { return null; } },
      classList: { toggle() {} }, contains() { return false; },
      addEventListener(type, callback) { this[type] = callback; }
    });
    return elements.get(id);
  }
  const sandbox = {
    // addEventListener/querySelector keep the document-level wiring in
    // topology.js (menus, Escape handling) loadable inside the sandbox.
    window: {}, document: { activeElement: null, hidden: false, querySelectorAll() { return []; }, querySelector() { return null; }, addEventListener() {} },
    $: el, _tunnelDetail: null, setInterval() {}, renderTunnelsList() {},
    esc: value => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'),
    toastWarn: (message, sub) => warnings.push([message, sub]), toastErr: (...args) => errors.push(args),
    toastOk: (title, sub) => oks.push([title, sub]),
    entConfirm: async (...args) => { confirms.push(args); return confirm; },
    api: async (url, body, method) => {
      calls.push({ url, body, method });
      if (method === 'DELETE' && /^\/api\/topologies\/[^/]+$/.test(url)) {
        if (conflict) throw new Error('409: topology still contains tunnels');
        const id = decodeURIComponent(url.slice('/api/topologies/'.length));
        topologies = topologies.filter(t => t.id !== id);
        return {};
      }
      if (method === 'DELETE' && /^\/api\/ui\/topologies\/[^/]+$/.test(url)) {
        const id = String(decodeURIComponent(url.slice('/api/ui/topologies/'.length)));
        managed = managed.filter(m => String(m.id) !== id);
        return {};
      }
      if (method === undefined && body === undefined) {
        if (url === '/api/topologies') return { topologies, tunnels };
        if (url === '/api/ui/topologies') return { topologies: managed };
        if (url === '/api/ui/agents') return { agents: [] };
        if (url === '/api/mesh/servers') return { servers: [] };
      }
      throw new Error(`Unexpected request: ${method || 'GET'} ${url}`);
    }
  };
  vm.createContext(sandbox);
  vm.runInContext(faSource, sandbox, { filename: 'i18n-fa.js' });
  sandbox.tr = (_key, fallback) => fa ? sandbox.window.FA_TEXT[fallback] || fallback : fallback;
  vm.runInContext(source, sandbox, { filename: 'topology.js' });
  vm.runInContext(`topologyData = ${JSON.stringify({ topologies, tunnels })};`, sandbox);
  return { sandbox, el, calls, confirms, warnings, errors, oks };
}

function topo(ids = [], id = 'pair') {
  return { id, name: 'Pair', role: 'iran', local_ip: '192.0.2.1', remote_ip: '192.0.2.2', tunnel_ids: ids };
}
function tunnel(id, state) { return { id, name: id, engine: 'frp', state }; }
function deleteButton(h, id = 'pair') {
  h.sandbox.topologyRender();
  const html = h.el('topologiesList').innerHTML;
  const button = html.match(new RegExp(`<button[^>]*data-topo-delete="${id}"[^>]*>`));
  assert.ok(button, 'delete button rendered');
  return { button: button[0], html };
}
function assertEnabledDanger(button, message) {
  assert.doesNotMatch(button, / disabled(?: |>|$)/, 'delete is never disabled');
  assert.ok(button.includes('topo-delete'), 'delete keeps its dedicated delete affordance (inline icon; the kebab variant carries the danger styling)');
  assert.ok(message === undefined || button.includes(`title="${message}"`), 'button explains the blocked state');
}
function assertCount(html, count) {
  const tag = html.match(/<td\b[^>]*class="topo-cell-tunnels"[^>]*>\s*(\d+)\s*<\/td>/);
  assert.ok(tag, 'existing-tunnel count rendered in the tunnels cell');
  assert.equal(Number(tag[1]), count);
}
function assertNoticeTooltip(html, message) {
  const wrapper = html.match(/<span\b[^>]*class="topo-delete-wrap"[^>]*>/);
  assert.ok(wrapper, 'delete wrapper retains a hoverable tooltip');
  assert.ok(wrapper[0].includes(`title="${message}"`), 'wrapper explains all existing tunnels, including stopped');
  assert.ok(!html.replace(/<[^>]*>/g, '').includes(message), 'verbose notice is not repeated in visible row content');
}

for (const state of ['healthy', 'up', 'down', 'stopped']) {
  test(`inventory tunnel in ${state} state keeps delete enabled but toasts the guard notice`, async () => {
    const h = harness([topo(['peer:2'])], [tunnel('peer:2', state)]);
    const { button, html } = deleteButton(h);
    assertEnabledDanger(button, title);
    assertCount(html, 1);
    assertNoticeTooltip(html, notice.replace('{n}', '1'));
    await h.sandbox.topologyDelete('pair');
    assert.equal(h.warnings.length, 1, 'a visible toast explains the blocked deletion');
    assert.deepEqual(h.warnings[0], ['Delete topology', guardToast]);
    assert.equal(h.confirms.length, 0, 'guard runs before confirmation');
    assert.deepEqual(h.calls, [], 'blocked deletion sends no API request, including DELETE');
  });
}

test('mixed live/down inventory is counted, while stale and unrelated IDs are ignored', async () => {
  const h = harness([topo(['matrix', 'peer:2', 'deleted'])], [
    tunnel('matrix', 'healthy'), tunnel('peer:2', 'down'), tunnel('unassigned', 'stopped')
  ]);
  const { html } = deleteButton(h);
  assertCount(html, 2);
  assertNoticeTooltip(html, notice.replace('{n}', '2'));
  await h.sandbox.topologyDelete('pair');
  assert.equal(h.warnings.length, 1);
  assert.equal(h.warnings[0][1], guardToast, 'the mixed inventory blocks with the off-or-empty guard');
  assert.equal(h.confirms.length, 0);
  assert.equal(h.calls.length, 0);
});

test('guard checks the requested topology, not the currently selected empty topology', async () => {
  const h = harness([topo([], 'empty'), topo(['matrix'])], [tunnel('matrix', 'healthy')]);
  vm.runInContext("topologySelected = 'empty';", h.sandbox);
  await h.sandbox.topologyDelete('pair');
  assert.equal(h.warnings.length, 1);
  assert.equal(h.confirms.length, 0);
  assert.equal(h.calls.length, 0);
});

test('delegated click cannot bypass the function guard when tunnels remain', async () => {
  const h = harness([topo(['peer:2'])], [tunnel('peer:2', 'stopped')]);
  h.el('tab-tunnel').click({ target: { closest() { return { dataset: { topoDelete: 'pair' } }; } } });
  await Promise.resolve();
  assert.equal(h.warnings.length, 1);
  assert.equal(h.confirms.length, 0);
  assert.equal(h.calls.length, 0);
});

for (const ids of [[], ['deleted-matrix', 'peer:99']]) {
  test(`${ids.length ? 'stale deleted IDs allow' : 'an empty group allows'} confirmed deletion without removing any engine`, async () => {
    const h = harness([topo(ids)], [tunnel('unassigned', 'healthy')]);
    const { button, html } = deleteButton(h);
    assertEnabledDanger(button);
    assertCount(html, 0);
    assert.ok(!html.includes(title));
    await h.sandbox.topologyDelete('pair');
    assert.deepEqual(h.confirms, [['Delete topology?', emptyBody, 'Delete topology']]);
    assert.deepEqual(h.warnings, [], 'empty topologies delete without a warning toast');
    assert.deepEqual(h.errors, [], 'the delete and the subsequent refresh succeed');
    assert.deepEqual(h.oks, [['Topology deleted', 'Pair']]);
    assert.deepEqual(h.calls.map(c => [c.url, c.method]), [
      ['/api/ui/topologies', undefined],
      ['/api/topologies/pair', 'DELETE'],
      ['/api/topologies', undefined],
      ['/api/ui/topologies', undefined],
      ['/api/ui/agents', undefined],
      ['/api/mesh/servers', undefined]
    ], 'only the topology is mutated; inventory refreshes are read-only');
    assert.equal(Object.keys(h.calls.find(c => c.method === 'DELETE').body).length, 0);
    assert.equal(h.el('topoStatPairs').textContent, '0', 'the refreshed list no longer counts the deleted topology');
    assert.equal(h.el('topologyError').hidden, true, 'inventory refresh did not surface an error');
  });
}

test('guard rechecks current inventory when a tunnel appears after an enabled row was rendered', async () => {
  const h = harness([topo(['peer:2'])], []);
  const { button } = deleteButton(h);
  assertEnabledDanger(button);
  vm.runInContext(`topologyData.tunnels = ${JSON.stringify([tunnel('peer:2', 'stopped')])}`, h.sandbox);
  await h.sandbox.topologyDelete('pair');
  assert.equal(h.warnings.length, 1, 'late inventory guard toasts instead of deleting');
  assert.equal(h.confirms.length, 0, 'late inventory guard runs before confirmation');
  assert.deepEqual(h.calls, [], 'a stale enabled row cannot send a DELETE');
});

test('duplicate and stale bindings do not inflate the existing inventory count', async () => {
  const h = harness([topo(['matrix', 'matrix', 'deleted'])], [tunnel('matrix', 'stopped')]);
  assert.equal(h.sandbox.topologyExistingTunnelCount(topo(['matrix', 'matrix', 'deleted'])), 1);
  await h.sandbox.topologyDelete('pair');
  assert.equal(h.warnings.length, 1);
  assert.equal(h.confirms.length, 0);
  assert.deepEqual(h.calls, []);
});

test('cancelled empty-group confirmation sends no DELETE request', async () => {
  const h = harness([topo()], [], { confirm: false });
  await h.sandbox.topologyDelete('pair');
  assert.equal(h.confirms.length, 1);
  assert.equal(h.calls.length, 0);
});

test('backend conflict remains handled without retrying or removing engines', async () => {
  const h = harness([topo()], [], { conflict: true });
  await h.sandbox.topologyDelete('pair');
  assert.deepEqual(h.calls.map(c => [c.url, c.method]), [
    ['/api/ui/topologies', undefined],
    ['/api/topologies/pair', 'DELETE']
  ]);
  assert.deepEqual(h.errors, [['Topology delete failed', '409: topology still contains tunnels']]);
});

test('Persian title, count notice, guard toast and empty confirmation are translated with unique keys', async () => {
  const h = harness([topo(['matrix'])], [tunnel('matrix', 'down')], { fa: true });
  const map = h.sandbox.window.FA_TEXT;
  for (const key of [title, notice, guardToast, emptyBody]) {
    assert.equal(faSource.split(JSON.stringify(key) + ':').length - 1, 1, `unique translation: ${key}`);
    assert.match(map[key], /[\u0600-\u06ff]/);
  }
  const { button, html } = deleteButton(h);
  assert.ok(button.includes(`title="${map[title]}"`));
  assertNoticeTooltip(html, map[notice].replace('{n}', '1'));
  assertCount(html, 1);
  await h.sandbox.topologyDelete('pair');
  assert.equal(h.warnings.length, 1, 'the blocked deletion warns in Persian');
  assert.deepEqual(h.warnings[0], [map['Delete topology'], map[guardToast]]);
  assert.equal(h.confirms.length, 0);
  assert.equal(h.calls.length, 0);
  const empty = harness([topo()], [], { fa: true });
  await empty.sandbox.topologyDelete('pair');
  assert.equal(empty.confirms[0][1], map[emptyBody]);
  assert.ok(!source.includes('Its tunnels and services keep running.'));
  assert.ok(!faSource.includes('Only the topology grouping is removed. Its tunnels and services keep running.'));
});

test('a tunnel removed from the Tunnels page no longer blocks the delete, even while an agent still reports it', async () => {
  const h = harness([topo(['matrix'])], []);
  // the agents keep reporting the tunnel they ran before its row was deleted
  vm.runInContext("window.__topoTunnels = [{ key: 'matrix', topology: 'Pair', state: 'down' }]", h.sandbox);
  vm.runInContext("topologySelected = 'pair';", h.sandbox);
  h.sandbox.fillHeadCard(h.sandbox.topologyCurrent());
  assert.equal(h.sandbox.topologyExistingTunnels(topo(['matrix'])).length, 0, 'the inventory no longer holds the tunnel');
  assert.equal(h.el('topologyDeleteBtn').disabled, false, 'the head card offers the delete');
  assert.equal(h.el('topologyDeleteBtn').title, '', 'no blocked-reason tooltip is left on it');
  await h.sandbox.topologyDelete('pair');
  assert.deepEqual(h.warnings, [], 'a stale agent row is not the off-or-empty guard');
  assert.deepEqual(h.confirms, [['Delete topology?', emptyBody, 'Delete topology']]);
  assert.ok(h.calls.some(c => c.method === 'DELETE' && c.url === '/api/topologies/pair'), 'the delete reaches the server');
});

test('an anchor row deletes its managed twin too, so the row cannot come back', async () => {
  const h = harness([topo()], [], { managed: [{ id: 7, name: 'Pair', enabled: true, tunnel_count: 0 }] });
  await h.sandbox.topologyDelete('pair');
  assert.deepEqual(h.errors, [], 'no request failed');
  assert.deepEqual(h.calls.filter(c => c.method === 'DELETE').map(c => c.url), [
    '/api/ui/topologies/7', '/api/topologies/pair'
  ], 'the managed topology goes first, then the display row');
  assert.deepEqual(h.oks, [['Topology deleted', 'Pair']]);
  assert.ok(!h.el('topologiesList').innerHTML.includes('Pair'), 'the refreshed list does not show the deleted topology again');
});

test('a managed-only row is deleted instead of refused', async () => {
  const h = harness([], [], { managed: [{ id: 9, name: 'Demo', enabled: true, tunnel_count: 0 }] });
  vm.runInContext(`topologyData = { topologies: [{ id: 'mesh:9', name: 'Demo', mesh: true, tunnel_ids: [] }], tunnels: [] };`, h.sandbox);
  await h.sandbox.topologyDelete('mesh:9');
  assert.deepEqual(h.warnings, [], 'the delete is not refused');
  assert.deepEqual(h.calls.filter(c => c.method === 'DELETE').map(c => c.url), ['/api/ui/topologies/9']);
  assert.deepEqual(h.errors, []);
});
