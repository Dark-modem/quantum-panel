'use strict';
// Drive the live Agents tab and enrollment wizard through meshtabs.js. The VM
// uses only the rendered markup, event handlers, and in-memory API responses.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, 'meshtabs.js'), 'utf8');
// The page also loads topology.js, which supplies the shared flag renderer.
const topology = fs.readFileSync(path.join(__dirname, 'topology.js'), 'utf8');
const flagStart = topology.indexOf('const TOPO_FLAG_DRAW =');
const flagEnd = topology.indexOf('const topoDDState =', flagStart);
assert.ok(flagStart >= 0 && flagEnd > flagStart, 'shared flag renderer source anchors');
const base = '/fixture-ui';
const listURL = base + '/api/ui/agents';
const mintURL = base + '/api/agents/tokens';
const now = 1_700_000_000;
const settle = () => new Promise(resolve => setImmediate(resolve));

function harness(respond, lang = 'en') {
  const calls = [], toasts = [], attached = new Map(), clicks = [], saved = new Map();
  const location = { origin: 'https://panel.example.test', hash: '#t=dashboard' };
  let role = 'iran';
  function element() {
    const children = new Map(), handlers = {};
    const attrs = new Map();
    let html = '';
    return {
      id: '', value: '', textContent: '', hidden: false, disabled: false, style: {},
      get innerHTML() { return html; },
      set innerHTML(value) { html = value; children.clear(); },
      child(key) {
        if (!children.has(key)) children.set(key, element());
        return children.get(key);
      },
      classList: { contains() { return false; }, add() {}, remove() {}, toggle() {} },
      addEventListener(type, handler) { handlers[type] = handler; },
      fire(type) {
        assert.equal(typeof handlers[type], 'function', `${this.id} has a ${type} handler`);
        handlers[type].call(this, { target: this });
      },
      setAttribute(key, value) { attrs.set(key, value); },
      getAttribute(key) { return attrs.get(key) ?? null; },
      _navHandlers: [],
      addEventListener(type, handler) { handlers[type] = handler; if (type === 'click') this._navHandlers.push(handler); },
      appendChild(child) {
        if (child.className === 'mtb-modal-ov') attached.set('lastOverlay', child);
        if (child.id) attached.set(child.id, child);
        if (this.className === 'mtb-toasts') toasts.push(child.querySelector('.mtb-toast-tx').textContent);
      },
      insertAdjacentElement() {}, focus() {}, setSelectionRange() {},
      remove() { attached.delete(this.id); },
      querySelectorAll() { return []; },
      querySelector(selector) {
        if (selector === 'input[name="mtbRole"]:checked' && html.includes('name="mtbRole"')) return { value: role };
        const marker = { '.mtb-body': 'class="mtb-body"', '[data-mtb-retry]': ' data-mtb-retry',
          '.mtb-toast-tx': 'class="mtb-toast-tx"', '.mtb-toast-x': 'class="mtb-toast-x"' }[selector];
        return marker && html.includes(marker) ? this.child(selector) : null;
      },
    };
  }
  const body = element(), side = element();
  attached.set('sideNav', side);
  const list = () => attached.get('tab-magt')?.querySelector('.mtb-body');
  function id(name) {
    if (attached.has(name)) return attached.get(name);
    for (const root of [list(), attached.get('mtbAgentModal')]) {
      const tag = root?.innerHTML.match(new RegExp(`<[^>]+\\sid="${name}"[^>]*>`))?.[0];
      if (!tag) continue;
      const child = root.child(name);
      if (!child.id) {
        child.id = name;
        child.value = tag.match(/ value="([^"]*)"/)?.[1] || '';
        if (tag.includes('style="display:none"')) child.style.display = 'none';
      }
      return child;
    }
    return null;
  }
  const sandbox = vm.createContext({
    window: { goTab() {} }, location, history: { replaceState(_state, _unused, hash) { location.hash = hash; } },
    Date: class extends Date { static now() { return now * 1000; } },
    document: { readyState: 'complete', cookie: '', body, head: element(),
      documentElement: { lang, getAttribute: key => key === 'data-base' ? base : null },
      getElementById: id, createElement: element, querySelector: s => s === '#sideNav' ? side : null, querySelectorAll: () => [],
      addEventListener(type, handler) { if (type === 'click') clicks.push(handler); },
    },
    localStorage: { getItem: k => saved.get(k), setItem: (k, v) => saved.set(k, v), removeItem: k => saved.delete(k) },
    requestAnimationFrame() {}, setTimeout() {},
    fetch: async (url, { method = 'GET', body } = {}) => {
      const req = { url, method, body: body === undefined ? undefined : JSON.parse(body) };
      calls.push(req);
      const reply = url === 'api/ui/overview' && method === 'GET' ? { data: {} } : respond(req);
      assert.ok(reply, `unexpected request: ${method} ${url}`);
      const { status = 200, data } = reply;
      return { ok: status < 400, status, text: async () => JSON.stringify(data), json: async () => data };
    },
  });
  vm.runInContext(topology.slice(flagStart, flagEnd), sandbox, { filename: 'topology.js (shared flags)' });
  vm.runInContext(source, sandbox, { filename: 'meshtabs.js' });
  // Browser fidelity: in the panel, app.js's top-level `function goTab` makes
  // window.goTab and the bare global the same binding, and meshtabs'
  // patchGoTab wraps that one binding — so a bare `goTab('magt')` inside a
  // document handler reaches activate(). In this VM they are separate, so
  // alias the global to the (now wrapped) window.goTab the same way.
  sandbox.goTab = sandbox.window.goTab;
  return { calls, toasts, saved, id, list, location, clicks,
    open() { sandbox.window.goTab('magt'); },
    // A real nav-button click: bindNav's capture listener (registered on the
    // sideNav stub during boot) clears a deep link's &ag=/&tun= id and calls
    // activate itself, so it — not bare goTab — is the «Agents nav re-click»
    // path. Replay the capture listener with a nav-button target.
    navClick(tab) {
      const btn = { getAttribute: k => k === 'data-tab' ? tab : null };
      const ev = { target: { closest: sel => sel === 'button[data-tab]' ? btn : null }, stopPropagation() {} };
      side._navHandlers.forEach(fn => fn(ev));
    },
    openDetail(id) { sandbox.window.openAgtDetail(id); },
    addAgent() {
      const button = id('mtbNewAgent');
      assert.ok(button, 'Add agent is rendered in the tab');
      clicks.forEach(handler => handler({ target: { closest: sel => sel === '#mtbNewAgent' ? button : null } }));
      assert.ok(id('mtbAgentModal'), 'the delegated click opened the wizard');
    },
    selectRole(value) { role = value; },
  };
}

function row(html, id) {
  const match = (html.match(/<tr>.*?<\/tr>/gs) || []).find(r => r.includes(`data-agd="${id}"`));
  assert.ok(match, `agent row and detail link: ${id}`);
  return match;
}

test('opening Agents loads current status badges, contact ages, and agent actions', async () => {
  const agents = [
    { id: 'agt_a', name: 'East & West <lab>', role: 'iran', status: 'online', last_seen: now - 30 },
    { id: 'agt_b', name: 'Node', role: 'foreign', status: 'offline', last_seen: now - 300 },
    { id: 'agt_c', name: 'Retired', status: 'revoked', last_seen: now - 7200 },
    { id: 'agt_d', name: 'Long absent', status: 'offline', last_seen: now - 3 * 86400 },
    { id: 'agt_e', name: 'Unreported' },
  ];
  const h = harness(({ url, method }) => url === listURL && method === 'GET' ? { data: { agents } } : null);
  assert.deepEqual(h.calls, [], 'the tab does not fetch before it is opened');
  h.open();
  assert.equal(h.id('tab-magt').hidden, false);
  assert.equal(h.location.hash, '#t=magt');
  assert.match(h.list().innerHTML, /ent-skel/);
  await settle();
  assert.deepEqual(h.calls.map(c => [c.method, c.url]), [['GET', listURL], ['GET', 'api/ui/overview']]);
  const html = h.list().innerHTML;
  const online = row(html, 'agt_a');
  assert.match(online, /East &amp; West &lt;lab&gt;.*badge ok.*>online</s);
  assert.match(online, /just now/);
  assert.match(online, /data-agview="agt_a"/);
  assert.match(online, /data-agdel="agt_a"/);
  assert.match(row(html, 'agt_b'), /badge err.*>offline<.*5 min ago/s);
  assert.match(row(html, 'agt_c'), /badge err.*>revoked<.*2 h ago/s);
  assert.match(row(html, 'agt_d'), /3 d ago/);
  assert.match(row(html, 'agt_e'), /badge dim.*>unknown<.*>—</s);
});

test('an empty Agents list keeps the table instead of hiding it', async () => {
  const h = harness(({ url, method }) => url === listURL && method === 'GET' ? { data: { agents: [] } } : null);
  h.open();
  await settle();
  const html = h.list().innerHTML;
  assert.match(html, /Connect your first agent/);
  assert.match(html, /<table class="ent-tbl">/);
  assert.match(html, /No agents connected yet/);
  assert.equal((html.match(/<th>/g) || []).length, 8, 'all eight columns stay visible');
});

test('the add-agent dialog has a name, a named close control and in-flow help for each step', async () => {
  const h = harness(({url}) => url === listURL ? {data: {agents: []}} : null);
  h.open(); await settle(); h.addAgent();
  const html = h.id('mtbAgentModal').innerHTML;
  assert.match(html, /role="dialog"[^>]*aria-labelledby="mtbNewAgentTitle"/);
  assert.match(html, /id="mtbNewAgentTitle"[^>]*>[^<]+/);
  assert.match(html, /class="mtb-x"[^>]*aria-label="Close"/);
  const help = [...html.matchAll(/<button[^>]+data-tipopen[^>]+aria-controls="([\w-]+)"[^>]+aria-expanded="false"/g)];
  assert.equal(help.length, 3);
  for (const [,id] of help) assert.match(html, new RegExp('<p[^>]*id="' + id + '"[^>]*hidden[^>]*>[^<]+</p>'));
});

test('the country picker starts hidden for the default Iran side', async () => {
  const h = harness(({ url, method }) => url === listURL && method === 'GET' ? { data: { agents: [] } } : null);
  h.open();
  await settle();
  h.addAgent();
  assert.match(h.id('mtbAgentModal').innerHTML, /<label id="mtbCountryRow" style="display:none">/);
});

test('a failed Agents load shows a retry instead of the empty-state onboarding', async () => {
  let available = false;
  const h = harness(({ url, method }) => url === listURL && method === 'GET'
    ? available ? { data: { agents: [] } } : { status: 503, data: { error: 'List temporarily unavailable' } } : null);
  h.open();
  await settle();
  assert.match(h.list().innerHTML, /role="alert"/);
  assert.doesNotMatch(h.list().innerHTML, /Connect your first agent/);
  const retry = h.list().querySelector('[data-mtb-retry]');
  assert.equal(typeof retry?.onclick, 'function');
  available = true;
  retry.onclick();
  await settle();
  assert.match(h.list().innerHTML, /Connect your first agent/);
  assert.doesNotMatch(h.list().innerHTML, /role="alert"/);
  assert.deepEqual(h.calls.map(c => [c.method, c.url]), [['GET', listURL], ['GET', listURL]]);
});

test('enrollment validates the live wizard, then reveals the synthetic token only on successful mint', async () => {
  const token = 'fixture-enrollment-value';
  let acceptMint = false;
  const h = harness(({ url, method }) => {
    if (url === listURL && method === 'GET') return { data: { agents: [] } };
    if (url === mintURL && method === 'POST') return acceptMint ? { data: { token } }
      : { status: 400, data: { error: 'Enrollment could not be created' } };
    return null;
  });
  h.open();
  await settle();
  h.addAgent();
  const label = h.id('mtbAgentLabel'), next = h.id('mtbWizNext'), mint = h.id('mtbMint');
  const form = h.id('mtbAgentForm'), out = h.id('mtbTokenOut');
  assert.equal(next.disabled, true, 'an empty label cannot advance');
  assert.equal(mint.hidden, true);
  label.value = '  Test node  ';
  label.fire('input');
  assert.equal(next.disabled, false);
  next.fire('click');
  h.selectRole('foreign');
  next.fire('click');
  assert.equal(mint.hidden, true, 'a foreign agent requires a country');
  h.id('mtbCountry').value = 'DE';
  next.fire('click');
  assert.equal(mint.hidden, true, 'the datacenter is also required');
  assert.deepEqual(h.calls.map(c => c.method), ['GET'], 'no mint before the review step');
  h.id('mtbDc').value = '  Test DC  ';
  next.fire('click');
  assert.equal(mint.hidden, false);
  h.id('mtbExpiry').value = '30';

  mint.fire('click');
  await settle();
  assert.equal(h.toasts.at(-1), 'Enrollment could not be created');
  assert.notEqual(form.style.display, 'none');
  assert.equal(out.style.display, 'none');
  assert.equal(h.id('mtbTokenVal').textContent, '');
  assert.equal(label.value, '  Test node  ', 'the draft remains editable');

  acceptMint = true;
  mint.fire('click');
  await settle();
  const post = { url: mintURL, method: 'POST', body: { role: 'foreign', country: 'DE',
    label: 'Test node', datacenter: 'Test DC', expires_days: 30 } };
  assert.deepEqual(h.calls.slice(1), [post, post]);
  assert.equal(form.style.display, 'none');
  assert.equal(out.style.display, 'block');
  assert.equal(h.id('mtbTokenVal').textContent, token);
  assert.equal(h.id('mtbCmd').textContent,
    `bash <(curl -fsSL https://raw.githubusercontent.com/Dark-modem/quantum-agent/main/install-agent.sh)` +
    ` --server ${h.location.origin}${base} --token ${token} --ssh-port 22`);
  assert.equal(h.id('mtbCmd').textContent.split('\n').length, 1, 'the command is one copyable line');
  assert.equal(h.saved.size, 0, 'success clears the wizard draft');
  assert.ok(!h.list().innerHTML.includes(token), 'the enrollment value stays out of the Agents list');
});

test('re-clicking the Agents tab leaves the open agent detail', async () => {
  // The detail subview kept the tab and loadAgt returned early, so a nav
  // click on «Agents» did nothing until a full page refresh (2026-12-10).
  const agents = [{ id: 'agt_a', name: 'A', role: 'iran', status: 'online', last_seen: now }];
  const h = harness(({ url, method }) => url === listURL && method === 'GET' ? { data: { agents } } : null);
  h.open();
  await settle();
  const before = h.calls.filter(c => c.url === listURL).length;
  h.openDetail('agt_a');
  h.navClick('magt'); // the second click on the same nav item must return to the list
  assert.equal(h.calls.filter(c => c.url === listURL).length, before + 1,
    'the list is fetched again instead of being skipped by the detail view');
});

// AGENT-CLICK REGRESSION (owner, production panel 2026-12-11): «روی هر ایجنت
// کلیک میکنم واردش بشم باز نمیشه اصلا» — clicking an agent's name/view button
// (or a topology map node) never opened its detail; the table stayed. Chain:
// the document handler set view=detail, then goTab('magt')→activate saw the
// tab already visible with no &ag= in the hash and reset the view to the
// table before loadAgt ever read it. The topology node click double-fired
// (its own goTab plus the document handler's bubbled [data-agview] goTab),
// which reset the view even from a hidden tab. These tests drive the REAL
// document click handlers and the REAL wrapped goTab→activate→loadAgt path.
const detailURL = id => base + '/api/ui/agents/' + id;
for (const [lang,labels] of Object.entries({en:['Last observed IPv4','Last observed IPv6','Unknown','Operator override (unverified)','Not linked','Remote removal unavailable'],fa:['آخرین IPv4 مشاهده‌شده','آخرین IPv6 مشاهده‌شده','نامشخص','آدرس دستی (تأییدنشده)','متصل نشده','حذف از سرور در دسترس نیست']})) {
  test('agent list and detail distinguish address evidence and unlinked datacenter: '+lang,async()=>{
    const agent={id:'agt_stable',name:'West & East',datacenter:'Delta <DC>',linked:false,server:null,addresses:{ipv4:{observed:'192.0.2.30',observed_at:now},ipv6:{observed:null}},public_ip_override:'2001:db8::50',effective_public_ip:'2001:db8::50'};
    const h=harness(({url,method})=> method!=='GET'?null:url===listURL?{data:{agents:[agent]}}:url===detailURL(agent.id)?{data:{agent,topologies:[],engines:[],tunnels:[]}}:null,lang);
    h.open();await settle();const list=row(h.list().innerHTML,agent.id);assert.ok(list.includes('Delta &lt;DC&gt;'),'registration datacenter must display even without server link');assert.ok(list.includes(labels[4]),'link state must be separate from DC');assert.ok(list.includes('data-agedit="agt_stable"'));assert.ok(list.includes(labels[5]));
    h.openDetail(agent.id);await settle();const html=h.id('mtbAgtDrawer')._drawerBody.innerHTML;for(const label of labels){assert.ok(html.includes(label),'missing: '+label)};assert.ok(html.indexOf('192.0.2.30')>html.indexOf(labels[0]));assert.ok(html.slice(html.indexOf(labels[1]),html.indexOf(labels[3])).includes(labels[2]),'missing family is explicitly unknown');assert.ok(html.indexOf('2001:db8::50')>html.indexOf(labels[3]),'override must never be the observed IPv6');assert.ok(html.includes('data-agedit="agt_stable"'));assert.equal(h.calls.filter(c=>c.method!=='GET').length,0);
  });
}

test('editing by immutable agent ID never copies a socket observation into the override', async()=>{
  const agent={id:'agt_edit',name:'Changed <name>',public_ip:'192.0.2.11',public_ip_override:'2001:db8::31'};
  const h=harness(({url,method})=>method==='GET'&&url===listURL?{data:{agents:[agent]}}:method==='GET'&&url===detailURL(agent.id)?{data:{agent}}:null);
  h.open();await settle();h.clicks.forEach(fn=>fn({target:{closest:sel=>sel==='[data-agedit]'?{getAttribute:()=>agent.id}:null}}));await settle();
  const modal=h.id('lastOverlay');assert.ok(modal,'edit dialog fetched with stable ID');assert.match(modal.innerHTML,/id="mtbAgIP"[^>]*value="2001:db8::31"/);assert.doesNotMatch(modal.innerHTML,/value="192\.0\.2\.11"/);assert.match(modal.innerHTML,/Operator override \(unverified\)/);assert.ok(h.calls.some(c=>c.url===detailURL(agent.id)));
});

function agentClickHarness() {
  const agents = [{ id: 'agt_a', name: 'A-node', role: 'iran', status: 'online', last_seen: now }];
  const h = harness(({ url, method }) => {
    if (method !== 'GET') return null;
    if (url === listURL) return { data: { agents } };
    if (url === detailURL('agt_a')) return { data: { agent: agents[0], topologies: [], tunnels: [], engines: [] } };
    return null;
  });
  // A click target shaped like the table's name/view button, and a
  // topology map node <g data-agview> (closest matches either selector shape).
  const targetFor = id => ({
    closest(sel) {
      if (sel.includes('[data-agd]') && sel.includes('[data-agview]')) return { getAttribute: k => k === 'data-agd' ? id : null };
      if (sel.includes('data-agview')) return { getAttribute: k => k === 'data-agview' ? id : null };
      return null;
    },
  });
  return { h, targetFor, clickOn(target) { h.clicks.forEach(fn => fn({ target })); } };
}

test('clicking an agent name while on the Agents tab opens its detail', async () => {
  const { h, targetFor, clickOn } = agentClickHarness();
  h.open();
  await settle();
  assert.ok(/<button\b[^>]*data-agd="agt_a"[^>]*>[^]*?A-node<\/button>/.test(h.list().innerHTML), 'the name itself must open detail with the keyboard, not just the separate View icon');
  assert.ok(/<div\b(?=[^>]*class="ent-tbl-wrap")(?=[^>]*role="region")(?=[^>]*tabindex="0")(?=[^>]*aria-label="Agents")[^>]*>/.test(h.list().innerHTML), 'the scrollable agent inventory is named and reachable with Tab');
  const listsBefore = h.calls.filter(c => c.url === listURL).length;
  clickOn(targetFor('agt_a'));
  await settle();
  assert.equal(h.calls.filter(c => c.url === listURL).length, listsBefore,
    'opening the detail does not refetch (and re-render) the table');
  assert.ok(h.calls.some(c => c.url === detailURL('agt_a')), 'the agent detail endpoint was fetched');
  const drawer = h.id('mtbAgtDrawer');
  assert.ok(drawer && drawer.hidden === false, 'the DD1 drawer opened');
  assert.match(drawer._drawerBody.innerHTML, /mtb-detail-name/, 'the detail painted inside the drawer');
  assert.match(drawer._drawerBody.innerHTML, /A-node/, 'the detail names the clicked agent');
  assert.match(h.list().innerHTML, /data-agd="agt_a"/, 'the table stays behind the drawer (no separate page)');
  assert.equal(h.location.hash, '#t=magt&ag=agt_a', 'the open detail is named in the hash (deep-link/refresh safe)');
});

test('clicking a topology map node from another tab opens the agent detail', async () => {
  const { h, targetFor, clickOn } = agentClickHarness();
  h.open();
  await settle();
  // Leave the Agents tab (hidden), then click a topology map node. topology.js
  // is not loaded in this harness (its node-click flow is pinned by
  // topology_node_click_ui.test.cjs), so replay its exact two statements —
  // openAgtDetail(id); goTab('magt') — then the bubbled document handlers,
  // exactly as one real node click reaches them: the node carries
  // data-agview, so meshtabs' document handler fires openAgtDetail + goTab a
  // second time, after the tab is already visible.
  h.id('tab-magt').hidden = true;
  h.openDetail('agt_a');
  h.open();
  clickOn(targetFor('agt_a'));
  await settle();
  assert.equal(h.id('tab-magt').hidden, false, 'the Agents tab became visible');
  assert.ok(h.calls.some(c => c.url === detailURL('agt_a')), 'the agent detail endpoint was fetched');
  assert.equal(h.calls.filter(c => c.url === listURL).length, 1,
    'the table was fetched only for the first visit — the node click never re-renders it');
  assert.match(h.id('mtbAgtDrawer')._drawerBody.innerHTML, /mtb-detail-name/, 'the detail painted inside the drawer');
  assert.equal(h.location.hash, '#t=magt&ag=agt_a');
});

test('opening a detail then re-clicking Agents nav returns to the list', async () => {
  // Regression guard for the fix: the open-detail hash token must not trap the
  // operator on the detail — bindNav clears it, so a nav re-click still lands
  // on the list (and re-clicking [data-agback] does the same).
  const { h, targetFor, clickOn } = agentClickHarness();
  h.open();
  await settle();
  clickOn(targetFor('agt_a'));
  await settle();
  assert.match(h.id('mtbAgtDrawer')._drawerBody.innerHTML, /mtb-detail-name/, 'detail open in drawer');
  h.navClick('magt'); // nav re-click on «Agents» while its detail is open (bindNav path)
  await settle();
  assert.equal(h.id('mtbAgtDrawer').hidden, true, 'nav re-click closes the drawer');
  assert.match(h.list().innerHTML, /data-agd="agt_a"/, 'nav re-click returns to the table');
  assert.equal(h.location.hash, '#t=magt');
  clickOn(targetFor('agt_a'));
  await settle();
  assert.match(h.id('mtbAgtDrawer')._drawerBody.innerHTML, /mtb-detail-name/, 'detail opens again after returning');
  const back = { closest: sel => sel.includes('[data-agback]') ? { getAttribute: () => null } : null };
  clickOn(back);
  await settle();
  assert.equal(h.id('mtbAgtDrawer').hidden, true, 'the Back button closes the drawer');
  assert.match(h.list().innerHTML, /data-agd="agt_a"/, 'the Back button returns to the table');
  assert.equal(h.location.hash, '#t=magt');
});


test('UI-002 tunnel markers: disabled reason and real row pending', () => {
  assert.ok(source.includes('data-tu-disabled-reason'), 'disabled tunnel rows carry the reason stamp');
  assert.ok(source.includes("setAttribute('aria-busy', 'true')"), 'pending row is aria-busy');
  assert.ok(source.includes("setAttribute('data-tu-pending', '')"), 'pending stamp is selectable');
  assert.ok(source.includes('ent-spinner'), 'pending stamp carries the spinner');
  assert.ok(source.includes('ent-drawer-ov') && source.includes('data-drawer-close'), 'drawer shell is wired');
});

test('DD1 drawer criteria: named modal, focus handling, inline-end shell', () => {
  const app = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  const css = fs.readFileSync(path.join(__dirname, 'enterprise.css'), 'utf8');
  // Named modal dialog: title element names the drawer for assistive tech.
  assert.ok(source.includes("aside.setAttribute('role', 'dialog')"), 'drawer is a dialog');
  assert.ok(source.includes("aside.setAttribute('aria-modal', 'true')"), 'drawer is modal');
  assert.ok(source.includes("aside.setAttribute('aria-labelledby', 'mtbAgtDrawerTitle')"), 'drawer is named by its title');
  assert.ok(source.includes("agtDrawerTitle.id = 'mtbAgtDrawerTitle'"), 'drawer title carries the referenced id');
  assert.ok(source.includes("agtDrawerTitle.textContent = L('agViewDtl')"), 'drawer is named before detail loads');
  // Escape, overlay click and Tab trap live on the drawer shell.
  assert.ok(source.includes("if (e.key === 'Escape')"), 'Escape closes the drawer');
  assert.ok(source.includes('if (e.target === ov) closeAgtDrawer()'), 'overlay click closes the drawer');
  assert.ok(source.includes("if (e.key !== 'Tab') return;"), 'Tab is trapped in the drawer');
  // Focus moves to the close button on open and returns to the opener.
  assert.match(app, /function openDrawer\(el\) \{ _drawerReturn = document\.activeElement; el\.hidden = false; const f = el\.querySelector\('\[data-drawer-close\]'\) \|\| el; f\.focus\(\); \}/);
  assert.match(app, /function closeDrawer\(el\) \{ el\.hidden = true; if \(_drawerReturn\) _drawerReturn\.focus\(\); \}/);
  // Inline-end, max 520px, pinned header/footer, full width on mobile.
  assert.match(css, /\.ent-drawer\{[^}]*inset-inline-end:0;width:min\(520px,100vw\)/);
  assert.match(css, /\.ent-drawer-h,\.ent-drawer-f\{flex:none;/);
  assert.match(css, /\.ent-drawer-b\{flex:1;overflow:auto;/);
  assert.match(css, /@media \(max-width:640px\)\{\.ent-drawer\{width:100vw\}\}/);
});

test('TW-FRONTEND1-27 empty states are announced (role=status)', () => {
  assert.match(source, /ent-empty\\?" role=\\?"status/, 'meshtabs entEmpty carries role=status like app.js stateEmpty');
});

test('TW-FRONTEND1-35 network vs 500 vs stale agents states', () => {
  // An HTTP 5xx is a reachable panel failing, not offline: only a transport
  // failure (status 0 / TypeError) may set err.net.
  assert.ok(!source.includes('r.status >= 500'), 'HTTP 500 is not marked as network-offline');
  assert.ok(source.includes('if (r.status === 0) err.net = true;'), 'transport failure stays offline');
  // A failed refresh keeps the shown list, labelled stale via shared.partial.
  assert.ok(source.includes("entError(e, loadAgt, 'state.shared.partial')"), 'stale list uses shared.partial copy');
  assert.ok(source.includes('if (!agtListLoaded) setBody('), 'refresh does not wipe the shown list with a skeleton');
  // The fa stale wording uses only the word «کهنه».
  const fa = fs.readFileSync(path.join(__dirname, 'i18n-fa.js'), 'utf8');
  assert.ok(fa.includes('ممکن است کهنه یا ناقص باشند'), 'fa partial copy says کهنه');
  assert.ok(fa.includes('ممکن است کهنه باشند'), 'fa dashboard error copy says کهنه');
});
