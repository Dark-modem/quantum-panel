'use strict';
// Exercise Matrix snapshots through the real refresh and selected-tunnel view.
// The old dashboard hero is hidden/inert and is not a user-visible target.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
const overview = fs.readFileSync(path.join(__dirname, 'tunnel_overview.js'), 'utf8');
function section(start, end) {
  const a = source.indexOf(start), b = source.indexOf(end, a + start.length);
  assert.ok(a >= 0 && b > a, 'source anchors: ' + start);
  return source.slice(a, b);
}
const code = section('function engLabel(e)', 'function latBadge(ms)')
  + section('function renderMatrixBody(targetId)', 'async function mxApplyClick()')
  + section('function renderMatrixDetail()', 'function renderTunnelsList()')
  + section('function openTunnelDetail(kind)', '// Two-step remove (inline confirm')
  + section('async function refreshDash()', 'function drawActivityChart(');

function harness(fallback) {
  const ids = ['tab-tunnel', 'matrixDetailCard', 'matrixDetailBody', 'mxDot', 'mxDotTxt',
    'tunnelOverviewHeader', 'tunnelOverviewDetails'];
  function node() {
    return { innerHTML: '', textContent: '', hidden: true, classList: { add() {}, remove() {}, toggle() {} } };
  }
  const elements = Object.fromEntries(ids.map(id => [id, node()]));
  const reports = [];
  let response;
  const context = vm.createContext({
    _quantumEmpty: true, _matrixState: fallback, _tunnelDetail: null,
    document: { hidden: false, querySelectorAll: () => [] }, $: id => elements[id] || null,
    api: async url => {
      assert.equal(url, '/api/dashboard?range=1h');
      if (response instanceof Error) throw response;
      return response;
    },
    dashRange: '1h', tunPeerCache: [],
    tr: (_key, fallback) => fallback, esc: s => String(s ?? ''), NA: '—',
    ICO_SRV: '', ICO_GRE: '', ICO_FRP: '',
    // Leave unrelated fleet and setup rendering to their own tests.
    refreshControllerFleet() {}, renderMatrixSetup() {}, renderTunnelsList() {}, renderDashPeers() {},
    setTraffic() {}, drawChart() {}, drawActivityChart() {},
    localStorage: { setItem() {}, removeItem() {} },
    fmtBytes: n => n + ' B', fmtSecs: n => String(n), fmtRate: n => n + ' B/s', latBadge: () => '', icmpChip: () => '',
    reportErr: (name, error) => reports.push([name, error]),
  });
  context.window = context;
  vm.runInContext(code, context, { filename: 'app.js (Matrix UI)' });
  vm.runInContext(overview, context, { filename: 'tunnel_overview.js' });
  return { context, elements, reports,
    refresh(d) { response = d; return context.refreshDash(); },
    html() { return elements.tunnelOverviewHeader.innerHTML + elements.tunnelOverviewDetails.innerHTML; },
  };
}

const mx = (role = 'hub', service = true, ping = true) => ({
  enabled: true, role, service, family: 'ipv6', port: 2097, addr: '2001:db8::1',
  ip: role === 'hub' ? '10.254.231.1' : '10.254.231.2', ports: [443, 8080], hub_ping_ok: ping,
  peers: role === 'hub' ? [{ name: 'Foreign node', addr: '2001:db8::2', ip: '10.254.231.2', ping_ok: ping }] : [],
  rx: 1234, tx: 5678,
});
const dashboard = matrix => ({ online: matrix.service,
  health: !matrix.service ? 'DOWN' : matrix.hub_ping_ok ? 'HEALTHY' : 'DEGRADED',
  matrix, role: '', active_engine: 'matrix', gre: { exists: false }, frp: {}, peers: [],
});

test('Matrix-only hub and node snapshots refresh the open detail without inventing GRE or FRP', async () => {
  for (const role of ['hub', 'node']) {
    for (const [service, ping, state, label] of [
      [true, true, 'ok', 'Connected'], [true, false, 'warn', 'Waiting for the other server'],
      [false, false, 'err', 'Not connected'],
    ]) {
      const h = harness(mx(role === 'hub' ? 'node' : 'hub', false, false));
      h.context.openTunnelDetail('matrix');
      const d = dashboard(mx(role, service, ping));
      assert.equal(await h.refresh(d), true, h.reports[0]?.[1]?.message);
      const model = h.context.dashboardModel(d, true);
      assert.equal(model.unset, false, 'a stopped Matrix service is still configured');
      assert.equal(model.state, state);
      assert.equal(model.role, role === 'hub' ? 'iran (matrix hub)' : 'foreign (matrix node)');
      assert.equal(h.context._quantumEmpty, false);
      assert.equal(h.elements.matrixDetailCard.hidden, false);
      assert.equal(h.elements.mxDotTxt.textContent, service ? 'Running' : 'Stopped');
      assert.equal(h.elements.tunnelOverviewHeader.hidden, false);
      const html = h.html();
      for (const text of ['Matrix', '10.254.231.1', '10.254.231.2', '2097', '443, 8080', label,
        role === 'hub' ? '2001:db8::2' : '2001:db8::1']) {
        assert.ok(html.includes(text), `${role}/${state}: ${text}`);
      }
      assert.doesNotMatch(html, /GRE|FRP|Not configured/);
    }
  }
});

test('FRP keeps the host role, but the selected Matrix view uses its own endpoint and ports', async () => {
  const d = { ...dashboard(mx()), active_engine: 'frp', role: 'foreign (client)', remote_pub: '198.51.100.1',
    frp: { up: true, svc: 'frpc', proxy_ports: [8443] }, gre: { exists: true } };
  const h = harness();
  assert.equal(await h.refresh(d), true, h.reports[0]?.[1]?.message);
  assert.equal(h.context.dashboardModel(d, true).role, 'foreign (client)');
  assert.equal(h.elements.tunnelOverviewHeader.hidden, true, 'the overview needs a selection');
  h.context.openTunnelDetail('matrix');
  assert.match(h.html(), /2001:db8::2/);
  assert.match(h.html(), /443, 8080/);
  assert.doesNotMatch(h.html(), /198\.51\.100\.1|8443|GRE|FRP/);
});

test('a waiting Matrix hub shows no remote endpoint and pending sync never shows connected', async () => {
  const h = harness(mx());
  h.context.openTunnelDetail('matrix');
  const waiting = { ...dashboard(mx()), health: 'DEGRADED' };
  waiting.matrix.peers = [];
  assert.equal(await h.refresh(waiting), true, h.reports[0]?.[1]?.message);
  assert.equal(h.context.dashboardModel(waiting, true).state, 'warn');
  assert.match(h.html(), /Waiting for foreign node/);
  assert.doesNotMatch(h.html(), /2001:db8::[12]/, 'neither the local address nor the old peer is a remote endpoint');

  const pending = { ...dashboard({ ...mx(), peer_sync_required: true }), health: 'DEGRADED' };
  assert.equal(await h.refresh(pending), true, h.reports[0]?.[1]?.message);
  assert.equal(h.context.dashboardModel(pending, true).matrix.connected, false);
  assert.match(h.elements.tunnelOverviewHeader.innerHTML, /Waiting for the other server/);
  assert.doesNotMatch(h.elements.tunnelOverviewHeader.innerHTML, /tv-on/);
});

test('an omitted Matrix snapshot keeps the fallback; explicit null closes and clears the detail', async () => {
  const h = harness(mx('node', true, false));
  h.context.openTunnelDetail('matrix');
  const old = { ...dashboard(mx()), online: false, health: 'DOWN' };
  delete old.matrix;
  assert.equal(await h.refresh(old), true, h.reports[0]?.[1]?.message);
  const compat = h.context.dashboardModel(old, true);
  assert.equal(compat.unset, false);
  assert.equal(compat.state, 'warn');
  assert.match(h.html(), /Waiting for the other server/);

  const removed = { ...old, matrix: null, active_engine: 'unknown' };
  assert.equal(await h.refresh(removed), true, h.reports[0]?.[1]?.message);
  const model = h.context.dashboardModel(removed, true);
  assert.equal(model.matrix.enabled, false);
  assert.equal(model.unset, true);
  assert.equal(h.context._matrixState.enabled, false);
  assert.equal(h.context._tunnelDetail, null);
  for (const id of ['matrixDetailCard', 'tunnelOverviewHeader', 'tunnelOverviewDetails']) {
    assert.equal(h.elements[id].hidden, true, id);
  }
  assert.equal(h.html(), '');
});

test('a failed dashboard request preserves the last good Matrix detail', async () => {
  const h = harness();
  assert.equal(await h.refresh(dashboard(mx())), true, h.reports[0]?.[1]?.message);
  h.context.openTunnelDetail('matrix');
  const html = h.html();
  const failure = new Error('Dashboard unavailable');
  assert.equal(await h.refresh(failure), false);
  assert.deepEqual(h.reports, [['dashboard', failure]]);
  assert.equal(h.context._tunnelDetail, 'matrix');
  assert.equal(h.html(), html);
});
