'use strict';
// Exercise the live chooser handlers with an in-memory DOM and API, not a server.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
function section(text, start, end) {
  const lo = text.indexOf(start), hi = text.indexOf(end, lo + start.length);
  assert.ok(lo >= 0 && hi > lo, start);
  return text.slice(lo, hi);
}
const app = source('app.js'), mesh = source('meshtabs.js');
const panel = section(app, '// ---------- Panel update (tab-update)', '// ---------- interactive terminal');
const cores = app.slice(app.indexOf('// ===== Cores artifact store (§2.22)'));
const agents = section(mesh, "  var agLastUpdUrl = '';", '  function openAgtEdit(');
const settle = () => new Promise(resolve => setImmediate(resolve));

function harness(respond) {
  const calls = [], elements = new Map(), attached = new Map();
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const el = id => {
    if (!elements.has(id)) elements.set(id, { id, value: '', innerHTML: '', textContent: '', hidden: false, disabled: false,
      classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, focus() {},
      querySelector: sel => sel.startsWith('#') ? el(sel.slice(1)) : null, querySelectorAll: () => [],
      addEventListener(event, handler) { this['on' + event] = handler; }, remove() { attached.delete(this.id); },
    });
    return elements.get(id);
  };
  const request = async (method, url, body) => {
    calls.push({ method, url, body: body == null ? undefined : JSON.parse(JSON.stringify(body)) });
    if (url === '/api/version') return { current: 'v1.0.0', latest: 'v1.1.0', channel: 'stable' };
    if (url === '/api/ui/engines/artifacts') return { artifacts: [] };
    if (url === '/api/update/github-token' || url === '/api/releases' || url === '/api/update/peer') return {};
    return respond(method, url, body);
  };
  const sandbox = vm.createContext({ $: el, esc, window: {}, location: { hash: '' }, tr: (_k, text) => text, currentLang: 'en',
    docTpl: (text, args) => text.replace(/\{(\d+)\}/g, (_, i) => args[i]),
    document: { createElement: () => ({ ...el(''), querySelector: el('').querySelector }), querySelectorAll: () => [],
      getElementById: id => attached.get(id) || (['artStoreModal', 'mtbAgtUpdate'].includes(id) ? null : el(id)),
      body: { appendChild: node => attached.set(node.id || (node.className === 'mtb-modal-ov' ? 'mtb-legacy' : ''), node) } },
    api: (url, body, method) => request(method || (body ? 'POST' : 'GET'), url, body),
    apiGet: url => request('GET', '/' + url), apiSend: (method, url, body) => request(method, '/' + url, body),
    at: url => url, FormData, getCSRFToken: () => '', userActiveAt: 0,
    fetch: async (url, opts) => ({ ok: true, json: async () => url === '/api/health' ? { version: 'v1.0.0' }
      : request(opts.method, url, Object.fromEntries(opts.body)) }),
    modalShow: (ov, close) => { ov.hidden = false; ov.close = close; }, modalHide: ov => { ov.hidden = true; },
    CORES_ALIAS: {}, CORES_ENGINE_NAME: {}, coresMergeFeedGroups() {}, renderCores() {}, loadCores() {},
    L: k => k, Lf: (k, args) => k + ' ' + JSON.stringify(args), isFa: () => false, bytes: n => n + ' B',
    mtbToast() {}, agtView: {}, renderAgtDetail() {},
    toastOk() {}, toastErr() {}, entConfirm: async () => true, setTimeout() {}, clearTimeout() {},
  });
  vm.runInContext(panel + '\n' + cores + '\n' + agents, sandbox);
  return { el, attached, calls, run: code => vm.runInContext(code, sandbox),
    posts: () => calls.filter(c => c.method === 'POST') };
}

const exp = new Date(Date.now() + 3_600_000).toISOString();
const env = channel => ({ channel, generation: 7, expires_at: exp });
const candidate = (channel, component = 'panel', fields = {}) => ({ channel, component, generation: 7,
  candidate_id: `${channel}-${component}-7`, os: 'linux', arch: 'amd64', version: 'v1.2.0-beta.1',
  commit: 'a'.repeat(40), sha256: 'b'.repeat(64), name: 'fixture-amd64', ...fields });
const panelOffer = (channel, fields = {}) => ({ ...env(channel), current: 'v1.0.0', candidate: candidate(channel),
  update_available: true, apply_supported: true, apply_blocked_reason: '', ...fields });
// What a Panel without a catalog answers: the GitHub discovery it always answered.
const legacyPanel = () => ({ channel: 'stable', stable: { tag: 'v1.1.0' }, prerelease: null });
const legacyAgents = () => ({ channel: 'stable', stable: { tag: 'v1.1.0', published_at: '2026-11-19T00:00:00Z' }, prerelease: null,
  commit: null, last_group_update: null, agents: [{ id: 'node-a', version: 'v1.0.0', outdated_stable: true,
    artifact_stable: { tag: 'v1.1.0', version: 'v1.1.0', channel: 'stable', size: 120, asset_name: 'quantum-agent-linux-amd64',
      url: 'https://github.com/Dark-modem/quantum/releases/download/v1.1.0/quantum-agent-linux-amd64' } }] });
function choices(markup) {
  assert.deepEqual([...markup.matchAll(/<option value="(stable|beta|dev)">([^<]+)</g)].map(m => m.slice(1)),
    [['stable', 'Latest / Stable'], ['beta', 'Beta'], ['dev', 'Dev']]);
}

async function pick(h, id, value) {
  const select = h.el(id);
  select.value = value;
  await select.onchange?.();
  await settle();
}

// A server without a catalog keeps the GitHub Update tab: one probe, then
// the pre-catalog flow, the legacy channel switch and the legacy review.
test('without a catalog the Update tab is the GitHub view it had before', async () => {
  const h = harness(() => legacyPanel());
  h.el('updChannel').innerHTML = '<option value="stable">Stable</option><option value="dev">Dev</option>';
  await h.run('loadUpdateView()');
  await settle();
  assert.deepEqual(h.calls.map(c => `${c.method} ${c.url}`).filter(c => c.includes('?channel=')),
    ['GET /api/update/available?channel=stable'], 'one probe, and no channel view after it');
  assert.match(h.el('updChannel').innerHTML, /<option value="stable" data-i18n="upd_channel_stable">Stable<\/option>/);
  assert.doesNotMatch(h.el('updChannel').innerHTML, /beta/);
  h.el('updateBtn').onclick();
  assert.equal(h.el('updReviewTitle').textContent, 'Update to v1.1.0', 'the legacy review of the GitHub release');
  h.el('updCheckBtn').onclick();
  await settle();
  assert.ok(h.calls.some(c => c.url === '/api/version?refresh=1'), 'the legacy check still refreshes the feed');
  h.el('updChannel').value = 'dev';
  await h.el('updChannel').onchange();
  await settle();
  assert.ok(h.posts().some(c => c.url === '/api/update/channel' && c.body.channel === 'dev'), 'the legacy switch still changes the channel');
  // The channel view takes over the same tab once a catalog is published.
  const g = harness(() => panelOffer('stable'));
  await g.run('loadUpdateView()');
  await settle();
  choices(g.el('updChannel').innerHTML);
  assert.equal(g.el('updateBtn').textContent, 'Review update');
  assert.equal(g.el('updateBtn').disabled, false);
});

test('without a catalog the agent modal is the GitHub one and artifacts open on the repo pane', async () => {
  const h = harness((method, url) => url === '/api/agents/updates' ? legacyAgents()
    : url.startsWith('/api/cores/available') ? { cores: [{ core: 'frp', latest_version: '0.61.2', assets: [] }] } : legacyPanel());
  h.run("openAgtUpd('node-a')");
  await settle();
  const ov = h.attached.get('mtb-legacy');
  assert.ok(ov, 'the GitHub-first modal opened');
  assert.match(ov.innerHTML, /id="mtbUpdGroup"/);
  assert.match(ov.innerHTML, /data-archan="stable"/);
  assert.doesNotMatch(ov.innerHTML, /mtbUpdChannel/);
  assert.deepEqual(h.calls.filter(c => c.url.startsWith('/api/agents/updates')).map(c => c.url), ['/api/agents/updates']);
  h.run('artModalOpen(null)');
  await settle();
  assert.equal(h.run('artMode'), 'repo');
  const modal = h.attached.get('artStoreModal').innerHTML;
  assert.match(modal, /data-art-mode="repo">[\s\S]*?From repo</);
  assert.doesNotMatch(modal, /data-art-mode="channel"/);
  assert.equal(h.el('artGo').textContent, 'Fetch from repo');
});

// The five tests below are the channel view. They publish the catalog up front,
// so no probe is made and `calls` holds only what each test does.
const catalog = h => h.run('releaseChannels.available = true');
const channelGets = h => h.calls.map(c => `${c.method} ${c.url}`).filter(c => c.includes('?channel='));

test('Panel channel choices are GET-only and a legacy response never authorizes an update', async () => {
  const h = harness(() => legacyPanel());
  await catalog(h);
  await h.run('loadUpdateView()');
  await settle();
  for (const ch of ['beta', 'dev']) await pick(h, 'updChannel', ch);
  assert.deepEqual(channelGets(h), ['stable', 'beta', 'dev'].map(ch => `GET /api/update/available?channel=${ch}`));
  choices(h.el('updChannel').innerHTML);
  assert.match(h.el('updateMsg').textContent, /unavailable/i);
  h.el('updateBtn').onclick();
  await h.el('updReviewGo').onclick();
  assert.deepEqual(h.posts(), []);
});

test('Panel displays a server apply blocker and does not post even if review is invoked', async () => {
  const h = harness(() => panelOffer('beta', { apply_supported: false, apply_blocked_reason: 'Bundle activation is not configured.' }));
  await catalog(h);
  await h.run('loadUpdateView()');
  await pick(h, 'updChannel', 'beta');
  assert.match(h.el('updateMsg').textContent, /Bundle activation is not configured/);
  assert.equal(h.el('updateBtn').disabled, true);
  h.el('updateBtn').onclick();
  await h.el('updReviewGo').onclick();
  h.el('rbTag').value = 'v0.9.0';
  await h.el('rbBtn').onclick();
  await settle();
  assert.deepEqual(h.posts(), [], 'the legacy tag action cannot bypass the explicit apply blocker');
});

test('Panel discards late discovery and stale review IDs; a rejection never retries legacy', async () => {
  let older, dev = panelOffer('dev');
  const h = harness(async (method, url) => {
    if (method === 'POST') throw new Error('Candidate is stale (HTTP 409)');
    if (url.endsWith('=beta')) return new Promise(resolve => { older = resolve; });
    return dev;
  });
  await catalog(h);
  await h.run('loadUpdateView()');
  await settle();
  h.el('updChannel').value = 'beta';
  const inFlight = h.el('updChannel').onchange();
  await pick(h, 'updChannel', 'dev');
  assert.equal(typeof older, 'function', 'Beta discovery was requested');
  older(panelOffer('beta'));
  await inFlight;
  assert.equal(h.el('updChannel').value, 'dev');
  h.el('updateBtn').onclick();
  dev = panelOffer('dev', { candidate: candidate('dev', 'panel', { candidate_id: 'newer-id' }) });
  await h.el('updCheckBtn').onclick();
  await h.el('updReviewGo').onclick();
  assert.deepEqual(h.posts(), [], 'confirmation cannot use a superseded ID, even within the same channel');
  h.el('updateBtn').onclick();
  await h.el('updReviewGo').onclick();
  assert.deepEqual(h.posts(), [{ method: 'POST', url: '/api/update', body: { channel: 'dev', candidate_id: 'newer-id' } }]);
  assert.match(h.el('updateMsg').textContent, /stale/i);
});

test('a per-agent confirmation queues the exact candidate without promoting its version', async () => {
  const h = harness((method, url) => method === 'POST' ? { status: 'queued' } : url.endsWith('=beta')
    ? { ...env('beta'), agents: [{ id: 'node-a', version: 'v1.0.0', os: 'linux', arch: 'amd64', status: 'online',
      update_available: true, candidate: candidate('beta', 'agent', { agent_id: 'node-a' }) }] }
    : { agents: [], stable: { tag: 'v1.1.0' } });
  await catalog(h);
  h.run("openAgtUpd('node-a')");
  await settle();
  const ov = h.attached.get('mtbAgtUpdate');
  assert.ok(ov, 'the selected agent has a channel chooser');
  choices(ov.innerHTML);
  assert.match(h.el('mtbUpdStatus').textContent, /unavailable/i);
  await h.el('mtbUpdConfirm').onclick();
  assert.deepEqual(h.calls.map(c => c.url), ['/api/agents/updates?channel=stable']);
  await pick(h, 'mtbUpdChannel', 'beta');
  assert.deepEqual(h.posts(), [], 'selecting a channel only checks it');
  assert.match(h.el('mtbUpdCurrent').textContent, /v1\.0\.0/);
  await h.el('mtbUpdConfirm').onclick();
  assert.deepEqual(h.posts(), [{ method: 'POST', url: '/api/agents/node-a/update', body: { channel: 'beta', candidate_id: 'beta-agent-7' } }]);
  assert.match(h.el('mtbUpdStatus').textContent, /queued.*waiting/i);
  assert.match(h.el('mtbUpdCurrent').textContent, /v1\.0\.0/);
  assert.doesNotMatch(h.el('mtbUpdCurrent').textContent, /v1\.2\.0/);
});

test('Core requires a channel and architecture match and reports staging, not activation', async () => {
  let bad = true;
  const h = harness((method, url) => method === 'POST' ? { status: 'staged', active_status: 'unknown' }
    : url.endsWith('beta&arch=arm64') ? { ...env('beta'), cores: [{ core: 'frp', arch: 'arm64', active_status: 'unknown',
      candidate: candidate('beta', 'core/frp', { arch: bad ? 'amd64' : 'arm64' }) }] }
      : { cores: [{ core: 'frp', latest_version: '0.61.2', assets: [] }] });
  await catalog(h);
  h.run('artModalOpen(null)');
  await settle();
  choices(h.attached.get('artStoreModal').innerHTML);
  assert.match(h.el('artChannelStatus').textContent, /unavailable/i);
  await h.el('artGo').onclick();
  assert.deepEqual(h.posts(), []);
  await pick(h, 'artChannelSel', 'beta');
  await pick(h, 'artChannelArch', 'arm64');
  await pick(h, 'artChannelCore', 'frp');
  assert.equal(h.el('artGo').disabled, true, 'a signed candidate for a different architecture cannot be staged');
  await h.el('artGo').onclick();
  assert.deepEqual(h.posts(), []);
  bad = false;
  await h.el('artChannelCheck').onclick();
  assert.equal(h.el('artGo').disabled, false);
  await h.el('artGo').onclick();
  assert.ok(h.calls.some(c => c.url === '/api/cores/available?channel=beta&arch=arm64'));
  assert.deepEqual(h.posts(), [{ method: 'POST', url: '/api/mesh/engines/artifacts', body: {
    source: 'repo', channel: 'beta', candidate_id: 'beta-core/frp-7', core: 'frp', arch: 'arm64' } }]);
  assert.match(h.el('artChannelStatus').textContent, /staged.*not been confirmed/i);
});
