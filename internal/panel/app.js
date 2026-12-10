const BASE = document.documentElement.dataset.base || '';
const at = p => BASE + p;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const escapeHtml = esc;
// IP literals, the same rules as the panel's ipFamily: no brackets, zone or prefix.
const isIPv4 = ip => /^(\d{1,3}\.){3}\d{1,3}$/.test(ip) && ip.split('.').every(o => +o <= 255);
const isIPv6 = ip => {
  if (!/^[0-9a-f:]+$/i.test(ip) || !ip.includes(':') || /:::/.test(ip) || (ip.match(/::/g) || []).length > 1) return false;
  if (/^:[^:]/.test(ip) || /[^:]:$/.test(ip)) return false;
  const groups = ip.split(':').filter(g => g !== '');
  return groups.every(g => g.length <= 4) && (ip.includes('::') ? groups.length <= 7 : groups.length === 8);
};
const isIP = ip => isIPv4(ip) || isIPv6(ip);
// jsArg renders a value as a JS string literal for inline handlers
// (onclick="fn(${jsArg(x)})"). esc() alone is not enough there: the browser
// decodes &#39; back to ' before running the handler, so a quote in the value
// broke out of the string literal.
const jsArg = v => esc(JSON.stringify(String(v ?? '')));

function toast(msg) { toastMsg('info', String(msg)); }
function toastOk(title, sub) { toastMsg('ok', title, sub); }
function toastErr(title, sub) { toastMsg('err', title, sub); }
function toastWarn(title, sub) { toastMsg('warn', title, sub); }
// Typed enterprise toast. First line = title, rest (e.g. E-CODE hint) = sub.
function toastMsg(kind, title, sub) {
  let box = $('entToasts');
  if (!box) { // fallback to legacy toast if container missing
    const t = $('toast'); if (t) { t.textContent = title; t.classList.remove('hidden'); setTimeout(() => t.classList.add('hidden'), 2500); }
    return;
  }
  if (sub === undefined && /\n/.test(title)) {
    const i = title.indexOf('\n');
    sub = title.slice(i + 1).replace(/^↪\s*/, '');
    title = title.slice(0, i);
  }
  const life = kind === 'err' ? 5000 : 2800;
  const el = document.createElement('div');
  el.className = 'ent-toast ' + kind;
  el.setAttribute('role', kind === 'err' ? 'alert' : 'status');
  const b = document.createElement('b'); b.textContent = title;
  const wrap = document.createElement('div'); wrap.className = 'ent-toast-body'; wrap.appendChild(b);
  if (sub) { const s = document.createElement('small'); s.textContent = sub; wrap.appendChild(s); }
  const icoBox = document.createElement('span');
  icoBox.className = 'ent-toast-ico';
  icoBox.innerHTML = {
    ok: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.2l2.5 2.5 4.7-5"/></svg>',
    err: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V13"/><path d="M12 16.5h.01"/></svg>',
    warn: '<svg viewBox="0 0 24 24"><path d="M12 3l9.5 16h-19z"/><path d="M12 10v4"/><path d="M12 16.6h.01"/></svg>',
    info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11.5V16"/></svg>'
  }[kind] || '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11.5V16"/></svg>';
  // the green life line drains as the toast ages; × dismisses it at once
  let gone = false;
  const dismiss = () => { if (gone) return; gone = true; el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 320); };
  const bar = document.createElement('span'); bar.className = 'ent-toast-life'; bar.style.animationDuration = life + 'ms';
  const x = document.createElement('button'); x.type = 'button'; x.className = 'ent-toast-x'; x.setAttribute('aria-label', tr('', 'Dismiss')); x.textContent = '×';
  x.onclick = dismiss;
  el.appendChild(icoBox); el.appendChild(wrap); el.appendChild(x); el.appendChild(bar);
  box.appendChild(el);
  while (box.children.length > 4) box.firstChild.remove();
  setTimeout(dismiss, life);
}
// ---- Error surfacing: console.warn + deduplicated, rate-limited toast (language-aware) ----
const _errSeen = new Map();
let _errLastToast = 0;
var _sshfwdData = null;
var _clusterData = null;
function reportErr(ctx, err) {
  const msg = (err && err.message) ? err.message : String(err == null ? '' : err);
  console.warn('[quantum] ' + ctx + ' failed:', err);
  if (/session|expired|unauthorized/i.test(msg)) return; // login screen already handles this
  const now = Date.now();
  const key = ctx + '|' + msg;
  if (now - (_errSeen.get(key) || 0) < 30000) return;   // same error: at most once / 30s
  if (now - _errLastToast < 4000) return;                // any error toast: at most once / 4s
  _errSeen.set(key, now); _errLastToast = now;
  if (_errSeen.size > 50) _errSeen.delete(_errSeen.keys().next().value);
  toastErr(tr('err_' + ctx, tr('err_generic', 'Request failed') + ': ' + ctx), msg.split('\n')[0].slice(0, 160));
}
// ---- Poller: pauses while the tab is hidden, exponential backoff (cap 60s) after failures ----
// fn() resolves truthy/undefined = success, false (or throws) = failure.
function makePoller(fn, baseMs) {
  let fails = 0, timer = null, running = false;
  const delay = () => Math.min(60000, baseMs * Math.pow(2, fails));
  const schedule = () => { clearTimeout(timer); timer = setTimeout(tick, delay()); };
  async function tick() {
    timer = null;
    if (document.hidden) return;                // paused; visibilitychange resumes it
    if (running) { schedule(); return; }
    running = true;
    try { const ok = await fn(); fails = (ok === false) ? Math.min(fails + 1, 10) : 0; }
    catch (e) { fails = Math.min(fails + 1, 10); console.warn('[quantum] poll error', e); }
    finally { running = false; }
    schedule();
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { clearTimeout(timer); fails = 0; tick(); } });
  schedule();
}
// ---- Shared empty / error / loading state blocks (enterprise.css .ent-empty / .ent-skel) ----
const ST_ICO_EMPTY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/></svg>';
const ST_ICO_ERR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>';
// o: {title, msg, icon(svg html), actionKey, actionLabel, compact}
function stateEmpty(o) {
  return '<div class="ent-empty' + (o.compact ? ' ent-empty-sm' : '') + '" role="status"><span class="ent-empty-ic" aria-hidden="true">' + (o.icon || ST_ICO_EMPTY) + '</span>'
    + '<b>' + esc(o.title) + '</b>' + (o.msg ? '<span>' + esc(o.msg) + '</span>' : '')
    + (o.actionKey ? '<button type="button" class="quantum-btn quantum-btn-secondary u-btn-xs" data-state-action="' + esc(o.actionKey) + '">' + esc(o.actionLabel || tr('state_retry', 'Retry')) + '</button>' : '')
    + '</div>';
}
function stateError(msg, actionKey, compact) {
  return '<div class="ent-empty ent-error' + (compact ? ' ent-empty-sm' : '') + '" role="alert"><span class="ent-empty-ic" aria-hidden="true">' + ST_ICO_ERR + '</span>'
    + '<b>' + esc(tr('state_error_title', 'Could not load data')) + '</b>'
    + (msg ? '<span class="ent-err-text">' + esc(String(msg).split('\n')[0].slice(0, 200)) + '</span>' : '')
    + (actionKey ? '<button type="button" class="quantum-btn quantum-btn-secondary u-btn-xs" data-state-action="' + esc(actionKey) + '">' + esc(tr('state_retry', 'Retry')) + '</button>' : '')
    + '</div>';
}
// Retry / action buttons re-run the loader that rendered them.
const STATE_ACTIONS = {
  benchmark: () => loadBenchWizard(), logs: () => loadLogs(),
  errors: () => loadErrors(), status: () => refresh(), rslogs: () => refreshRightSidebarLogs(),
  setup: () => goTab('setup'),
  ctbagents: () => { ctbAgents = null; ctbAgentsErr = null; loadCtunBoard(); },
  ctbrun: () => ctbRun(),
  kt: () => loadKernelTuning(),
  cores: () => loadCores(true),
  topologies: () => topologyReload(),
};
// Command output of a tunnel action, in a closable panel under the actions.
function showActOut(title, text) {
  const w = $('actOutWrap'), o = $('actOut');
  if (!w || !o) return;
  o.textContent = text || 'ok';
  const t = $('actOutTitle');
  if (t) t.textContent = title || tr('', 'Output');
  w.classList.remove('hidden');
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-state-action]');
  if (!b) return;
  const fn = STATE_ACTIONS[b.dataset.stateAction];
  if (fn) { try { fn(); } catch (err) { reportErr('retry', err); } }
});
// ---- Modal a11y: Escape closes, Tab is trapped inside, focus returns to the opener ----
// Call BEFORE the modal is shown/focused. Returns release() to call when it closes.
function trapModal(ov, onClose) {
  const opener = document.activeElement;
  const onKey = e => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose(); return; }
    if (e.key !== 'Tab') return;
    const f = Array.from(ov.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
      .filter(x => !x.disabled && x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (!ov.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  document.addEventListener('keydown', onKey, true);
  return function release() {
    document.removeEventListener('keydown', onKey, true);
    if (opener && opener.focus && document.contains(opener)) { try { opener.focus(); } catch (_) { /* opener gone: nothing to restore */ } }
  };
}
// Show/hide a [hidden] modal overlay with trapModal wired in (idempotent).
function modalShow(ov, onClose) {
  if (!ov) return;
  if (!ov._release) ov._release = trapModal(ov, onClose);
  ov.hidden = false;
}
function modalHide(ov) {
  if (!ov) return;
  ov.hidden = true;
  if (ov._release) { const r = ov._release; ov._release = null; r(); }
}
let _csrfToken = '';
function getCSRFToken() {
  if (_csrfToken) return _csrfToken;
  const match = document.cookie.match(/(?:^|; )gre_csrf=([^;]*)/);
  if (match) return decodeURIComponent(match[1]);
  return '';
}
function setCSRFToken(tok) {
  if (tok) _csrfToken = tok;
}
// idle-timeout support: requests made within 30 s of real user input are marked active
let userActiveAt = Date.now();
['pointerdown','keydown','wheel','touchstart'].forEach(ev => window.addEventListener(ev, () => { userActiveAt = Date.now(); }, {passive: true, capture: true}));
async function api(path, body, method, extraHeaders) {
  const m = method || (body ? 'POST' : 'GET');
  const headers = {};
  if (Date.now() - userActiveAt < 30000) headers['X-User-Active'] = '1';
  if (body) headers['Content-Type'] = 'application/json';
  if (m === 'POST' || m === 'PATCH' || m === 'DELETE' || m === 'PUT') {
    const csrf = getCSRFToken();
    if (csrf) headers['X-CSRF-Token'] = csrf;
  }
  // extraHeaders carries the destructive-call confirmation token
  // (X-Confirm-Token) the dependency report mints — see topologyDelete.
  if (extraHeaders) Object.keys(extraHeaders).forEach(k => { headers[k] = extraHeaders[k]; });
  const r = await fetch(at(path), {
    method: m,
    headers: Object.keys(headers).length ? headers : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (r.status === 401 && !path.endsWith('/api/login')) {
    showLogin();
    throw new Error('session expired');
  }
  if (!r.ok) {
    const txt = await r.text();
    try {
      const j = JSON.parse(txt);
      if (j.error_code) {
        const e = new Error((j.error_code ? '[' + j.error_code + '] ' : '') + (j.error || r.statusText) + (j.hint ? '\n\u21AA ' + j.hint : ''));
        e.code = j.error_code; e.hint = j.hint; e.steps = j.steps;
        // the §1 structured packet (ui.title/what_to_do/details): surfaces that
        // render the localized detailed form read it from here — additive,
        // existing code keeps using code/hint/steps
        e.ui = j.ui || null;
        e.status = j.http_status;
        throw e;
      }
    } catch(e) { if (e.code) throw e; }
    throw new Error(txt || r.statusText);
  }
  const data = await r.json();
  if (data && data.csrf_token) setCSRFToken(data.csrf_token);
  return data;
}
function showLogin() { $('login').classList.remove('hidden'); $('app').classList.add('hidden'); }
function showApp() { $('login').classList.add('hidden'); $('app').classList.remove('hidden'); }
// Enterprise confirm modal (replaces native confirm(); same approve/cancel contract).
// confirmYes: danger button label; returns a Promise<boolean>.
let _entModalCleanup = null;
function entConfirm(title, body, confirmYes) {
  return new Promise(resolve => {
    const ov = $('entModal');
    $('entModalTitle').textContent = title;
    $('entModalBody').textContent = body;
    $('entModalYes').textContent = confirmYes || 'Confirm';
    const release = trapModal(ov, () => done(false));
    ov.hidden = false;
    $('entModalYes').focus();
    const done = v => {
      ov.hidden = true;
      release();
      resolve(v);
    };
    if (_entModalCleanup) _entModalCleanup();
    const yes = () => done(true), no = () => done(false);
    $('entModalYes').onclick = yes; $('entModalNo').onclick = no; $('entModalX').onclick = no;
    ov.onclick = e => { if (e.target === ov) done(false); };
    _entModalCleanup = () => { $('entModalYes').onclick = $('entModalNo').onclick = $('entModalX').onclick = null; ov.onclick = null; };
  });
}
// renameLink names a link that has no record of its own (the main tunnel:
// "main", Bagher's foreign servers: "bagher-N"); then redraws what shows it.
function renameLink(key, current) {
  const ov = $('nameModal'), inp = $('nameModalInput'), err = $('nameModalErr');
  if (!ov) return;
  inp.value = current || '';
  err.classList.add('hidden');
  const close = () => modalHide(ov);
  modalShow(ov, close);
  inp.focus();
  const save = async () => {
    try {
      await api('/api/link-name', { key, name: inp.value.trim() });
      close();
      toastOk(tr('', 'Name saved'), inp.value.trim());
      if (typeof refresh === 'function') refresh();
      if (/^bagher/.test(key) && typeof loadSSHFwd === 'function') loadSSHFwd();
      if (typeof refreshDash === 'function') refreshDash();
    } catch (e) {
      err.textContent = e.message;
      err.classList.remove('hidden');
    }
  };
  $('nameModalYes').onclick = save;
  $('nameModalNo').onclick = close;
  $('nameModalX').onclick = close;
  inp.onkeydown = e => { if (e.key === 'Enter') save(); };
}

// Skeleton blocks for loading states (Dashboard/Logs/Update reuse).
function skel(n) {
  let s = '';
  for (let i = 0; i < (n || 3); i++) s += '<div class="ent-skel u-h-14"></div>';
  return '<div class="u-grid u-gap-8">' + s + '</div>';
}
function topTitleSync(id) {
  const h1 = document.querySelector('.topbar h1'); if (!h1) return;
  const nid = id || ((location.hash.match(/t=([a-z]+)/) || [])[1]) || 'dashboard';
  const ni = document.querySelector('.sidebar-nav .nav-item[data-tab="' + nid + '"]');
  const lbl = ni ? (ni.querySelector('span[data-i18n]') || ni.querySelector('span:not([class*="badge"])')) : null;
  if (nid === 'update') {
    // The Update page carries its own heading; the toolbar keeps the brand
    // instead of duplicating the page label.
    let span = h1.querySelector('.tb-title-txt');
    if (!span) {
      h1.textContent = '';
      span = document.createElement('span');
      span.className = 'tb-title-txt';
      h1.appendChild(span);
    }
    span.textContent = 'Quantum';
    return;
  }
  if (nid === 'tunnel' && typeof topologySelected !== 'undefined' && topologySelected) {
    // a topology is open: breadcrumb like the agents' — section ‹ topology name
    const topo = typeof topologyCurrent === 'function' ? topologyCurrent() : null;
    if (topo && topo.name) {
      h1.innerHTML = '<span class="mtb-bc"><a href="#t=tunnel" data-bc-topo-back class="mtb-bc-link"></a><span class="mtb-bc-sep"> ‹ </span><span class="mtb-bc-cur"></span></span>';
      h1.querySelector('.mtb-bc-link').textContent = lbl ? lbl.textContent : 'Topology';
      h1.querySelector('.mtb-bc-cur').textContent = topo.name;
      return;
    }
  }
  if (nid === 'mtun' && window.mtbTunDetail) {
    h1.innerHTML = '<span class="mtb-bc"><a href="#t=mtun" data-tuback class="mtb-bc-link"></a><span class="mtb-bc-sep"> \u2039 </span><span class="mtb-bc-cur"></span></span>';
    h1.querySelector('.mtb-bc-link').textContent = lbl ? lbl.textContent : 'Tunnels';
    h1.querySelector('.mtb-bc-cur').textContent = window.mtbTunDetail;
    return;
  }
  if (nid === 'magt' && window.mtbAgtDetail) {
    h1.innerHTML = '<span class="mtb-bc"><a href="#t=magt" data-bc-back class="mtb-bc-link"></a><span class="mtb-bc-sep"> \u2039 </span><span class="mtb-bc-cur"></span></span>';
    h1.querySelector('.mtb-bc-link').textContent = lbl ? lbl.textContent : 'Agents';
    h1.querySelector('.mtb-bc-cur').textContent = window.mtbAgtDetail;
    return;
  }
  if (nid === 'cores') {
    // a core detail page is open: breadcrumb like the topology's — Cores ‹ core name.
    // Guarded: topTitleSync's early boot call runs before the ctun state parses.
    try {
      if (ctunOpen) {
        h1.innerHTML = '<span class="mtb-bc"><a href="#t=cores" data-ctun-back class="mtb-bc-link"></a><span class="mtb-bc-sep"> ‹ </span><span class="mtb-bc-cur"></span></span>';
        h1.querySelector('.mtb-bc-link').textContent = lbl ? lbl.textContent : 'Cores';
        h1.querySelector('.mtb-bc-cur').textContent = CORES_ENGINE_NAME[ctunOpen] || ctunOpen;
        return;
      }
    } catch (e) { /* ctun state not parsed yet — goTab re-syncs the title later */ }
  }
  if (!lbl) return;
  // Keep the title text in its own span so the glass chip can ellipsize it
  // instead of clipping mid-glyph on narrow topbars.
  let span = h1.querySelector('.tb-title-txt');
  if (!span) {
    h1.textContent = '';
    span = document.createElement('span');
    span.className = 'tb-title-txt';
    h1.appendChild(span);
  }
  span.textContent = lbl.textContent;
}
window.addEventListener('hashchange', function () {
  try { topTitleSync(); } catch (e) {}
  // Back/forward and in-page links must switch the panel, not just its title.
  // Injected mesh tabs register in the sidebar and are routed by the goTab wrapper.
  try {
    const m = (location.hash || '').match(/^#t=([a-z-]+)/);
    if (!m) return;
    let name = m[1] === 'topology' ? 'tunnel' : m[1];
    // spoof is a core now: an old #t=spoof link opens its core page
    if (name === 'spoof') { goTab('spoof'); return; }
    const routed = ['dashboard','tunnel','cores','cluster','setup','xray','firewall','logs','perf','watchdog','doctor','benchmark','cboard','netopt','update','settings','terminal'];
    const el = $('tab-' + name);
    if (el && el.hidden && (routed.includes(name) || document.querySelector('.sidebar-nav [data-tab="' + name + '"]'))) goTab(name);
  } catch (e) { /* hash routing is best-effort */ }
});
window.topTitleSync = topTitleSync;
try { topTitleSync(); } catch (e) {} // sync now — no static «Quantum» flash
window.addEventListener('load', function () { try { topTitleSync(); } catch (e) {} });
function goTab(name) {
  if (name === 'topology') name = 'tunnel';
  if (name === 'mtopo') name = 'tunnel'; // the mesh topologies view was removed
  if (name === 'setup' && typeof topologyCurrent === 'function' && !topologyCurrent()) {
    goTab('tunnel');
    toastWarn(tr('', 'Create and configure a topology first'));
    return;
  }
  if (name === 'terminal' && !$('termNav').classList.contains('hidden') && $('tab-terminal').hidden && !termState.ready) { /* allowed: overlay shows connect */ }
  if (name === 'terminal' && $('termNav').classList.contains('hidden')) return; // flag off: tab doesn't exist
    if (name === 'add-peer') { goTab('setup'); const c = $('setupAddPeerStep'); if (c && c.scrollIntoView) c.scrollIntoView({behavior:'smooth', block:'start'}); return; }
  // Bagher lives in Setup (create) and Tunnel (run) like every other tunnel.
  if (name === 'sshfwd' || name === 'bagher') { openBagherSetup(); return; }
  // Spoof is a tunnel method, so it is a core: its old tab routes into the
  // cores drill-down (core page), never a standalone page.
  if (name === 'spoof') { goTab('cores'); ctunPageOpen('spoof'); return; }
  ['dashboard','tunnel','cores','cluster','setup','xray','firewall','logs','perf','watchdog','doctor','benchmark','cboard','netopt','update','settings','terminal'].forEach(t => { const el = $('tab-'+t); if (el) el.hidden = t !== name; });
  const markTab = b => {
    const on = b.dataset.tab === name;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
    b.setAttribute('tabindex', on ? '0' : '-1');
  };
  document.querySelectorAll('.sidebar-nav [data-tab]').forEach(markTab);
  const dr = $('drawerNav');
  if (dr) dr.querySelectorAll('[data-tab]').forEach(markTab);
  tabHashWrite(name);
  topTitleSync(name);
  if (name === 'setup' || name === 'tunnel') { loadSSHFwd(); loadMatrix(); }
  if (name === 'cores') { loadCores(); loadCoresAvailable(); coresViewSync(); if (ctunOpen) renderCtunPage(); }
  if (name === 'cluster') {
    loadClusterStatus();
  }
  if (name === 'perf') loadPerf();
  if (name === 'tunnel') { if (typeof topologyReload === 'function') topologyReload(); loadCarrier(); loadFleet(); loadTunnelHealth(); loadLimits(); loadMatrix(); loadXray(true); }
  if (name === 'dashboard') loadUsage();
  if (name === 'watchdog') loadWatchdog();
  if (name === 'doctor') loadDoctor();
  if (name === 'benchmark') { loadBenchWizard(); }
  if (name === 'cboard') loadCtunBoard();
  if (name === 'netopt') loadKernelTuning();
  if (name === 'xray') loadXray();
  if (name === 'update') loadUpdateView();
  if (name === 'logs') { refreshLogPeers(); loadLogs(); loadErrors(); armLogFollow(); }
  if (name === 'terminal') termOnShow();
  if (name === 'dashboard') {
    // tab was hidden: the rAF loop stopped itself; resume it without replaying
    // the draw-in animation (refreshDash() also redraws within 5s anyway).
    const c = $('trafficChart');
    if (c && c._hist && !c._isDown && !c._animId) {
      c._forceAnim = false;
      drawChart(c._hist, c._isDown);
    }
  }
}
// tabHashWrite/restore: the current tab (and selected topology) survive a page
// refresh via the URL hash. Best-effort only; the dashboard stays the fallback.
function tabHashWrite(name) {
  const topo = name === 'tunnel' && typeof topologySelected !== 'undefined' && topologySelected ? '&topo=' + encodeURIComponent(topologySelected) : '';
  const core = name === 'cores' && typeof ctunOpen !== 'undefined' && ctunOpen ? '&core=' + encodeURIComponent(ctunOpen) : '';
  try { history.replaceState(null, '', '#t=' + name + topo + core); } catch (e) { /* hash persistence is best-effort */ }
}
function bootRestoreTab() {
  const m = (location.hash || '').match(/^#t=([a-z-]+)(?:&topo=([^&]+))?(?:&core=([^&]+))?/);
  if (!m) return;
  const name = m[1];
  if (name === 'tunnel' && m[2] && typeof topologySelected !== 'undefined') topologySelected = decodeURIComponent(m[2]);
  if (name === 'cores' && m[3] && typeof ctunOpen !== 'undefined') ctunPendingCore = decodeURIComponent(m[3]);
  if (name !== 'dashboard' && $('tab-' + name)) goTab(name);
}
// A sidebar/drawer nav click always lands on the page's list view. A drill-down
// (a core page, a topology detail, an agent detail) used to keep the page, so
// clicking the tab that was already open changed nothing and only a full page
// refresh brought the list back (found 2026-12-10). goTab itself stays as it
// was: internal callers (open a topology, resume the setup wizard) rely on it
// keeping the selection.
function navGo(name) {
  const target = (name === 'topology' || name === 'mtopo') ? 'tunnel' : name;
  const page = $('tab-' + target);
  if (page && !page.hidden) {
    if (target === 'cores' && typeof ctunPageClose === 'function' && ctunOpen) ctunPageClose();
    if (target === 'tunnel' && typeof topologySelected !== 'undefined' && topologySelected) {
      topologySelected = null;
      _tunnelDetail = null;
    }
  }
  goTab(name);
}
document.querySelectorAll('[data-tab]').forEach(b => { b.onclick = () => navGo(b.dataset.tab); });
// mobile drawer: clones the sidebar nav so phone users get a hamburger
// menu instead of the cramped tab strip. Synced with the
// sidebar on terminal-flag, add-peer visibility and update-badge changes.
function drawerSync() {
  const nav = $('drawerNav'); if (!nav) return;
  nav.innerHTML = $('sideNav') ? $('sideNav').innerHTML : '';
  // strip duplicated ids from the clone (single source of truth stays in sidebar)
  nav.querySelectorAll('[data-tab]').forEach(b => {
    b.onclick = () => { navGo(b.dataset.tab); drawerClose(); };
    if (b.id === 'termNav') b.id = '';
    if (b.querySelector('#updBadge')) b.querySelector('#updBadge').id = 'updBadgeM';
  });
  // hide the terminal entry in the drawer while the flag is off
  const t = nav.querySelector('[data-tab="terminal"]');
  if (t && $('termNav') && $('termNav').classList.contains('hidden')) t.classList.add('hidden');
  const bd = nav.querySelector('#updBadgeM');
  const src = $('updBadge');
  if (bd && src) bd.classList.toggle('hidden', src.classList.contains('hidden'));
  const cur = document.querySelector('.sidebar-nav [data-tab].on');
  nav.querySelectorAll('[data-tab]').forEach(b => {
    const on = !!cur && b.dataset.tab === cur.dataset.tab;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
    b.setAttribute('tabindex', on ? '0' : '-1');
  });
}
// Roving-tabindex keyboard nav for the tablist (Arrow Up/Down/Left/Right, Home, End).
function tabKeyNav(e) {
  const tab = e.target.closest && e.target.closest('[role="tab"]');
  if (!tab) return;
  const list = Array.from(tab.parentElement.querySelectorAll('[role="tab"]')).filter(b => !b.classList.contains('hidden') && b.offsetParent !== null);
  const i = list.indexOf(tab);
  if (i < 0) return;
  const rtl = document.documentElement.dir === 'rtl';
  let n = -1;
  if (e.key === 'ArrowDown' || (e.key === 'ArrowRight' && !rtl) || (e.key === 'ArrowLeft' && rtl)) n = (i + 1) % list.length;
  else if (e.key === 'ArrowUp' || (e.key === 'ArrowLeft' && !rtl) || (e.key === 'ArrowRight' && rtl)) n = (i - 1 + list.length) % list.length;
  else if (e.key === 'Home') n = 0;
  else if (e.key === 'End') n = list.length - 1;
  if (n < 0) return;
  e.preventDefault();
  list[n].focus();
  if (tab.closest('#drawerNav')) goTab(list[n].dataset.tab); // keep the drawer open while arrowing
  else list[n].click(); // automatic activation: selecting follows focus
}
['sideNav', 'drawerNav'].forEach(id => { const n = $(id); if (n) n.addEventListener('keydown', tabKeyNav); });
let _drawerOpener = null;
function drawerOpen() {
  _drawerOpener = document.activeElement;
  drawerSync(); $('drawer').classList.add('open'); $('drawerOv').classList.add('open');
  const cur = $('drawerNav').querySelector('[role="tab"][aria-selected="true"]') || $('drawerX');
  if (cur) cur.focus();
}
function drawerClose() {
  const wasOpen = $('drawer').classList.contains('open');
  $('drawer').classList.remove('open'); $('drawerOv').classList.remove('open');
  if (wasOpen && _drawerOpener && _drawerOpener.focus && document.contains(_drawerOpener)) { try { _drawerOpener.focus(); } catch (_) { /* opener gone */ } }
  _drawerOpener = null;
}
$('menuBtn').onclick = drawerOpen;
$('drawerX').onclick = drawerClose;
$('drawerOv').onclick = drawerClose;
// Picking ANY tab in the mobile drawer closes it. The mesh tabs (agents,
// tunnels, alerts, ...) are re-wired by meshtabs.js and no longer carry
// drawerSync's per-node handler, so listen in the capture phase instead.
document.addEventListener('click', e => {
  const b = e.target && e.target.closest ? e.target.closest('#drawerNav [data-tab]') : null;
  if (b && $('drawer').classList.contains('open')) drawerClose();
}, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape') drawerClose(); });
if ($('themeBtnM')) $('themeBtnM').onclick = () => setTheme(document.body.dataset.t === 'dark' ? 'light' : 'dark');
$('logoutBtnM').onclick = async () => { try { await api('/api/logout', {}); } catch(e){ /* logout best-effort: always fall through to login screen */ } showLogin(); };
drawerSync();
// theme (quantum-style: localStorage + data-t on html and body)
// lsGet: read a preference key, falling back to the pre-rebrand legacy key
// (quantum_* prefs used to be stored under the old pre-rebrand prefix) so
// users keep their theme/language/accent across the update. Writes always use
// the new key only.
var _LEGACY_PREF = 'has' + 'hem_';
function lsGet(k) {
  try { var v = localStorage.getItem(k); if (v !== null && v !== undefined) return v; } catch (e) { return null; }
  var legacy = (k === 'gre_theme') ? _LEGACY_PREF + 'theme' : k.replace(/^quantum_/, _LEGACY_PREF);
  if (legacy === k) return null;
  try { return localStorage.getItem(legacy); } catch (e) { return null; }
}
function setTheme(t, persist = true, repaint = persist) {
  document.documentElement.dataset.t = t; document.body.dataset.t = t;
  if (persist) { try { localStorage.setItem('gre_theme', t); } catch(e) { /* storage blocked (private mode): theme just won't persist */ } }
  const b = $('themeBtn');
  if (b) { const lab = t === 'dark' ? 'Light' : 'Dark', sp = b.querySelector('.sf-t');
    if (sp) { sp.textContent = lab; sp.removeAttribute('data-i18n'); } else b.textContent = lab;
    const u = b.querySelector('use'); if (u) u.setAttribute('href', t === 'dark' ? '#i-sun' : '#i-moon');
    b.setAttribute('aria-label', 'Switch to ' + lab.toLowerCase() + ' theme'); b.removeAttribute('data-i18n-aria'); }
  const bm = $('themeBtnM'); if (bm) bm.textContent = t === 'dark' ? 'Light' : 'Dark';
  // Canvas charts read theme colors when drawn; skip on first paint (I18N and the dashboard are not set up yet).
  if (repaint) { try { if (typeof refreshDash === 'function') refreshDash(); } catch(e) { /* dashboard not ready yet; polling repaints it */ } }
}
if ($('themeBtn')) $('themeBtn').onclick = () => setTheme(document.body.dataset.t === 'dark' ? 'light' : 'dark');
// No saved choice: follow the system appearance, live, until the user picks one.
function savedTheme() { try { return lsGet('gre_theme'); } catch(e) { return null; } }
const sysLight = window.matchMedia ? matchMedia('(prefers-color-scheme: light)') : null;
setTheme(savedTheme() || (sysLight && sysLight.matches ? 'light' : 'dark'), false);
if (sysLight && sysLight.addEventListener) sysLight.addEventListener('change', e => { if (!savedTheme()) setTheme(e.matches ? 'light' : 'dark', false, true); });

// i18n & Persian (Farsi) Language System
const I18N = {
  en: {
    nav_dashboard: "Dashboard",
    topology_return_tunnel: "Back to topology",
    topology_list_name: "Name",
    topology_list_iran: "Iran",
    topology_list_foreign: "Foreign",
    topology_list_state: "Status",
    topology_list_actions: "Actions",
    topology_search_ph: "Search topology name, server or IP...",
    topology_filter_dcs: "All datacenters",
    topology_view_label: "View",
    topology_view_list: "List view",
    topology_view_grid: "Grid view",
    nav_topology: "Topology",
    nav_cores: "Cores",
    eng_title: "Cores",
    eng_search_ph: "Search engines by name...",
    eng_refresh: "Refresh",
    eng_art_title: "Artifact store",
    eng_art_sub: "Signed core binaries the agents install — fetch from the quantum-cores repo or upload manually.",
    eng_art_add: "Add artifact",
    chk_title: "Methods checker",
    chk_sub: "Per source project: tunnel methods found upstream vs added to the cores manifests — the overnight completeness program.",
    topo_tunnels_t: "Established tunnels",
    topology_map_t: "Topology map",
    nav_agents: "Agents",
    agents_tokens_title: "Enrollment Tokens",
    agents_tokens_hint: "One token enrolls exactly one endpoint agent. The token is shown once — copy it and run the command on the endpoint server.",
    agents_role: "Agent role",
    agents_role_iran: "Iran (hub)",
    agents_role_foreign: "Foreign (node)",
    agents_token_label: "Label (optional)",
    agents_token_label_ph: "e.g. Tehran office",
    agents_token_expiry: "Expiry (days)",
    agents_token_create: "Create Enrollment Token",
    agents_add: "Add agent",
    agents_add_title: "Add an agent",
    agents_add_hint: "Pick the role, create a one-time code, then run the command on the endpoint server. The agent shows up in the list by itself once it connects.",
    agents_add_name: "Server name",
    agents_add_name_ph: "e.g. Frankfurt edge",
    agents_add_create: "Create code and command",
    agents_add_code: "Enrollment code",
    agents_add_script: "Install and enroll with the script",
    agents_add_script_hint: "Run it on the endpoint server as a user who may use sudo; the installer takes root itself.",
    agents_add_enroll: "Already installed: enroll only",
    agents_add_waiting: "Waiting for the agent to connect…",
    agents_add_connected: "Agent connected",
    agents_add_create_failed: "Could not create the code",
    agents_th_prefix: "Token",
    agents_th_role: "Role",
    agents_th_label: "Label",
    agents_th_status: "Status",
    agents_th_expires: "Expires",
    agents_th_actions: "Actions",
    agents_list_title: "Agents",
    agents_page_sub: "Endpoint servers enrolled with a token. Open one, or pair two agents into a tunnel.",
    agents_refresh_aria: "Refresh agents",
    agents_list_hint: "Endpoint servers enrolled with a token. Online agents take Matrix desired state and relay commands; revoked agents can never connect again.",
    agents_tunnels_title: "Matrix Tunnels (Agents)",
    agents_tunnel_create: "Create New Tunnel",
    agents_tunnels_hint: "Each tunnel pairs one Iran hub agent with one foreign node agent. Both endpoints must advertise the Matrix capability and 1-20 forwarded ports are required.",
    agents_token_once: "This token is shown only once. Copy it now — it cannot be viewed again.",
    agents_token_value: "Token",
    agents_copy: "Copy",
    agents_copy_token_aria: "Copy token",
    agents_copy_cmd_aria: "Copy enroll command",
    agents_token_cmd: "Command on the endpoint server",
    agents_token_cmd_hint: "Run this on the endpoint server as root. The agent connects to the panel and appears in the list below.",
    agents_done: "Done",
    agents_tunnel_name: "Tunnel name",
    agents_tunnel_name_ph: "e.g. Tehran-Frankfurt",
    agents_tunnel_hub: "Hub agent (Iran)",
    agents_tunnel_node: "Node agent (foreign)",
    agents_tunnel_family: "Address family",
    agents_tunnel_meshport: "Mesh port",
    agents_tunnel_meshport_hint: "0 = the hub agent picks a free port automatically.",
    agents_tunnel_ports: "Forwarded ports (comma separated, 1-20)",
    agents_tunnel_ports_hint: "Matrix forwards exactly these ports from the hub to the node. Port 22 is not allowed.",
    agents_diag_aria: "Diagnostics ping",
    agents_diag_ping: "Diagnostics Ping",
    agents_revoke_aria: "Revoke agent",
    agents_revoke: "Revoke",
    agents_close: "Close",
    topology_create: "Add topology",
    topology_hero_title: "Topologies",
    topology_stat_pairs: "Total topologies",
    topology_stat_with: "With tunnels",
    topology_stat_without: "Without tunnels",
    topology_col_name: "Name",
    topology_col_iran: "Iran servers",
    topology_col_foreign: "Foreign server",
    topology_filter_all: "All statuses",
    topology_filter_with: "With tunnels",
    topology_filter_without: "Without tunnels",
    topology_filter_countries: "All countries",
    topology_hint: "A topology groups tunnels between two servers. Create the topology first, then add or attach tunnels.",
    topology_unassigned: "Unassigned tunnels",
    topology_preserve: "Existing tunnels keep running. Open a topology to attach them without recreating them.",
    topology_back: "Back to the list",
    topology_edit: "Edit topology",
    topology_name: "Topology name",
    topology_role: "This server's role",
    topology_local: "This server's IP",
    topology_remote: "Other server's IP",
    topology_country: "Foreign server country",
    topology_save: "Save topology",
    topology_attach: "Attach an existing tunnel",
    topology_attach_btn: "Attach tunnel",
    topology_return: "Back to topology and attach the new tunnel",
    topology_cables: "Each cable represents one tunnel between the two servers.",
    nav_tunnel: "Topology",
    nav_cluster: "Cluster",
    nav_setup: "Setup",
    nav_logs: "Logs",
    nav_perf: "Performance",
    perf_mux_title: "TCP Multiplexing (transport.tcpMux)",
    perf_mux_hint: "Packs every user stream into ONE TCP connection between frpc and frps. Measured over GRE it roughly halves tunnel throughput (e.g. 460 vs 1010 Mbit on Finland). Default is OFF (max speed). It must be identical on the Iran hub AND every foreign server, otherwise frpc cannot log in.",
    nav_watchdog: "Watchdog",
    nav_doctor: "Diagnostics",
    nav_benchmark: "Benchmark",
    nav_cboard: "Method Board",
    ctb_title: "C-Tunnel Method Board",
    ctb_sub: "Pick an Iran and a foreign agent, then run the live board: every ctunnel transport method is probed through the real pair — reachability, latency, throughput, PMTU and a score, with the best method suggested at the end.",
    kt_title: "Kernel Tuning",
    kt_sub: "Live kernel network state per agent: TCP congestion control (BBR), queue discipline, GSO and MTU probing — read from the agents, nothing simulated.",
    spoof_title: "Spoof Tunnel",
    spoof_sub: "A tunnel that forges its source IP on both servers to cross whitelist-based Layer-3 firewalls, wrapped with WireGuard for a real encrypted link. Test which spoof IPs get through first, then bring the tunnel up.",
    spoof_idle: "Not configured",
    nav_xray: "Xray",
    xray_title: "Xray Tunnel",
    xray_sub: "Forward ports from the Iran server to a foreign server over Xray: Reality, XHTTP, gRPC or mKCP, direct or reverse. It runs its own Xray-core next to any Xray panel (3x-ui, Marzban) and never touches its files, services or ports.",
    xray_idle: "No tunnel yet",
    nav_update: "Update",
    upd_channel: "Update channel",
    upd_channel_stable: "Stable",
    upd_channel_dev: "Dev",
    upd_dev_warn: "Dev channel: test builds, may break. Not for production tunnels.",
    upd_dev_badge: "DEV",
    nav_settings: "Settings",
    tls_custom_title: "Use your own certificate",
    tls_ip_title: "HTTPS on this server\'s IP (self-signed)",
    tls_ip_hint: "No domain needed. The panel creates its own authority, signs a certificate for the IP (825 days), and serves HTTPS. Install the CA file below in your browser/OS once — afterwards the IP page shows no warning. Regenerate rotates only the server certificate; the CA stays trusted.",
    tls_custom_hint: "Paste a matching certificate + key, upload both files, or point at files already on this server. Validated before install; the previous certificate is kept as backup.",
    acc_title: "Panel access (port / login / address)",
    acc_hint: "Changing any of these restarts only the panel web service — tunnels keep running. After saving, reopen the panel at the new address shown.",
    acc_user: "Login username", acc_port: "HTTP port (1–65535)", acc_base: "Address path (after IP:port/…)",
    acc_pass: "Current password (confirm)", acc_save: "Save & Restart Panel",
    nav_terminal: "Terminal",
    sec_overview: "Overview",
    sec_tunnel: "Tunnel",
    sec_system: "System",
    theme: "Theme",
    logout: "Logout",
    refresh: "Refresh",
    kpi_traffic: "Traffic & Speed",
    kpi_status: "Tunnel Status",
    kpi_links: "Links (GRE / FRP)",
    kpi_latency: "Latency",
    kpi_cpu: "CPU",
    kpi_ram: "RAM",
    kpi_disk: "Disk",
    kpi_conns: "Uptime / Conns",
    details: "Details",
    chart_traffic_title: "Tunnel Traffic Throughput",
    chart_traffic_sub: "Real-time download and upload speeds over time",
    chart_activity_title: "Tunnel Activity & Connections",
    chart_activity_sub: "Active concurrent connections and session stream over time",
    download: "Download",
    upload: "Upload",

    // General
    status_active: "Active",
    status_down: "Down",
    status_healthy: "Healthy",
    status_connected: "Connected",
    status_disconnected: "Disconnected",
    status_unreachable: "Unreachable",
    status_running: "Running",
    status_stopped: "Stopped",
    status_error: "Error",
    actions: "Actions",
    confirm: "Confirm",
    apply: "Apply",
    copy: "Copy",
    copied: "Copied!",
    remove: "Remove",
    restart: "Restart",
    ping: "Ping",
    bundle: "Bundle",
    show_bundle: "Show Bundle",
    copy_bundle: "Copy Bundle",
    test: "Test",
    switch: "Switch",
    current: "Current",
    loading: "Loading…",
    save_settings: "Save Settings",

    // Server dashboard labels (tunnel identity lives in the selected tunnel view).
    dash_server_live: "Server Live Traffic",
    dash_server_connections: "Server Connections",
    dash_server_active: "Server Active Connections",
    dash_server_active_hint: "Established TCP and UDP connections on this server",
    dash_server_traffic: "Server Traffic Throughput",
    dash_server_usage: "Server Traffic Usage",
    dash_server_usage_hint: "Server-wide traffic history saved every minute and retained for seven days.",
    dash_server_system: "Server System",
    dash_last_update: "Last update",
    dash_health: "System health",
    dash_uptime: "Uptime",
    dash_cpu: "CPU",
    dash_ram: "RAM",
    dash_disk: "Disk",
    dash_agents: "Agents status",
    dash_view_all: "View all",
    dash_tunnels: "Tunnels",
    dash_conns: "Active connections",
    dash_res: "Server resources",
    dash_events: "Activity log",
    dash_events_empty: "No events recorded yet.",
    dash_notes: "Key notes",
    dash_view_details: "View details",
    dash_volume: "Server traffic volume",
    dash_volume_sub: "Download and upload of the agent servers",
    dash_server_traffic_down: "Traffic collection is paused. The history below shows previously recorded server traffic.",
    dash_this_server: "This server",
    dash_unknown: "Unknown",
    usage_total: "Server total",
    usage_range: "Selected range",
    usage_in: "Received",
    usage_out: "Sent",
    usage_topology: "Topology",
    usage_sum: "Total",
    usage_since: "Since reliable collection started",
    usage_grouping_hint: "Topology traffic uses current tunnel assignments and may differ from physical server traffic.",
    usage_unavailable: "Server traffic is unavailable.",
    usage_topologies_unavailable: "Topology traffic is unavailable.",

    // Dashboard Details & Cards
    card_server_title: "Server & Role",
    card_gre_title: "GRE Kernel Tunnel",
    card_frp_title: "FRP Relay & Traffic",
    card_peers_title: "Peer Tunnels",
    lbl_public_ip: "Public IP",
    lbl_role: "Role",
    lbl_forwarded_ports: "Forwarded Ports",
    lbl_gre_local: "Local GRE IP",
    lbl_gre_peer: "Peer GRE IP",
    lbl_gre_interface: "Interface",
    lbl_frp_status: "Status",
    lbl_control_port: "Control Port",
    lbl_bind_port: "Bind Port",
    lbl_tunnel_ports: "Tunnel Ports",
    lbl_uptime_since: "Active Since",
    lbl_peer_name: "Name",
    lbl_peer_id: "ID",
    lbl_peer_foreign_ip: "Foreign IP",
    lbl_peer_ports: "Ports",
    lbl_peer_latency: "Ping Latency",

    // Tunnel Tab
    tun_title: "Tunnel Topology & Status",
    tun_sub: "Live link metrics, peer inventory, and interface health",
    tun_main_card: "Main Link (Hub / Spoke 1)",
    tun_add_peer_btn: "+ Connect Another Server",
    tun_view_bundle_btn: "View Setup Bundle",

    // Setup Tab
    setup_title: "Quick setup: one tunnel, two servers",
    setup_sub: "Two servers, one tunnel. Answer on this machine; the Iran side gives you a token to paste on the Foreign side.",
    setup_step1: "1. Which server am I on right now?",
    setup_role_iran: "Iran — users connect here",
    setup_role_foreign: "Foreign — service runs here",
    setup_step2_engine: "2. Tunnel Engine",
    setup_eng_frp: "GRE + FRP",
    setup_eng_bh: "Backhaul",
    setup_eng_bagher: "Bagher",
    setup_bh_gre: "Run Backhaul over GRE?",
    setup_bh_gre_on: "With GRE",
    setup_bh_gre_off: "Without GRE",
    setup_bagher_host: "Foreign server public IP",
    setup_bagher_adv: "SSH port, pool size and internal FRP port",
    setup_bagher_sshport: "Foreign SSH port",
    setup_bagher_sshuser: "Foreign SSH user",
    setup_bagher_frpport: "Internal FRP port",
    setup_bagher_pool: "Connection pool size",
    setup_bagher_manual: "Foreign server without a panel: manual commands",
    setup_bagher_cmd: "Run on the foreign server",
    setup_bagher_auth: "authorized_keys line for the foreign server",
    setup_dial: "Route to the Iran server",
    setup_dial_auto: "Auto: GRE, or the public IP while GRE is blocked (recommended)",
    setup_dial_gre: "GRE only",
    setup_dial_public: "Public IP only",
    setup_step3_params: "3. Connection Parameters",
    setup_local_pub: "Iran public IP (auto, editable)",
    setup_remote_pub: "Remote public IP (the other server)",
    setup_local_gre: "Local GRE IP",
    setup_peer_gre: "Peer GRE IP",
    setup_ctrl_port: "Control / Bind port",
    setup_transport: "Transport Protocol",
    setup_forward_ports: "Forwarded Ports (single, ranges, mappings)",
    setup_bh_udp: "Also forward UDP on these ports",
    setup_step4_token: "4. Token & apply",
    setup_apply_btn: "Apply Setup",
    setup_unlock_btn: "Unlock to Replace",
    setup_relock_btn: "Keep Locked",
    setup_bundle_title: "Setup Bundle (Copy to Foreign server)",
    setup_foreign_step2: "2. Join tunnel (from Iran bundle)",
    setup_bundle_paste_lbl: "Setup bundle or token (from Iran side)",
    setup_bundle_paste_ph: "paste hsh1_..., bh1_..., or gh1_... bundle",
    setup_join_btn: "Connect to Iran",
    setup_foreign_step3: "3. Advanced (optional)",
    setup_add_peer_title: "Connect another foreign server",
    setup_peer_name_lbl: "Name (label for this tunnel)",
    setup_add_tunnel_btn: "Add tunnel",

    // Performance & Tuning Tab
    perf_status_pool: "Work-conn pool (frpc / frps)",
    perf_status_decision: "Auto Pool decision",
    perf_mode_auto: "Auto Pool",
    perf_mode_manual: "Manual",
    perf_ap_title: "Auto Pool (FRP work connections)",
    perf_ap_sub: "Sizes frpc poolCount and frps maxPoolCount from pool-full errors, active connections, CPU and free RAM. Scales up fast, scales down slowly, restarts only frpc and only when few users are connected.",
    perf_ap_toggle: "Auto Pool (recommended)",
    perf_ap_toggle_hint: "When off, the manual values below are written to frpc.toml / frps.toml as typed.",
    perf_ap_last_decision: "Last decision",
    perf_ap_errors: "Pool-full errors (last tick)",
    perf_ap_last_restart: "Last frpc restart",
    perf_ap_frps_note: "maxPoolCount was raised in frps.toml; restart frps during a quiet period to apply it.",
    perf_ap_saved: "Auto Pool updated",
    perf_ap_on_msg: "Pool is resized automatically every minute.",
    perf_ap_off_msg: "Manual values apply after Save & Apply.",
    perf_pool_count: "Client Pool Count (frpc)",
    perf_pool_sub: "Pre-opened work connections on foreign spokes.",
    perf_max_pool: "Max Pool Count (frps)",
    perf_max_sub: "Server-side maximum work connection headroom (always at least 1.5 × poolCount).",
    perf_save_tuning: "Save & Apply Capacity",
    perf_carrier_title: "Carrier & UDP Encapsulation (FOU)",
    perf_carrier_save: "Save Mode",

    // Watchdog
    wd_title: "Tunnel Watchdog",
    wd_hint: "Monitors GRE ping and FRP service every 1 minute. Sends Telegram alerts and optional auto-restart after consecutive failures.",
    wd_autorestart_label: "Auto-Restart on Failure",
    wd_autorestart_sub: "(Disabled by default to prevent CPU spike storms; alerts only)",
    wd_health: "Tunnel Health",
    wd_fails: "Consecutive Fails",
    wd_last_check: "Last Check",
    wd_restart_title: "Tunnel Auto-Restart Schedule",
    wd_restart_hint: "Periodically refreshes the tunnel interfaces and restarts FRP/Backhaul relay services gracefully without interrupting the web panel or losing configuration.",
    wd_restart_interval: "Restart Interval",
    wd_restart_save: "Save Schedule",
    wd_restart_now: "Restart Tunnel Now",
    wd_tg_title: "Telegram Alerts",
    wd_tg_hint: "Receive instant Telegram notifications when the tunnel drops or recovers. Middle of bot token is never exposed.",
    wd_tg_token: "Bot Token",
    wd_tg_chat: "Chat ID",
    wd_tg_route: "Telegram Route",
    wd_tg_save: "Save Telegram Settings",
    wd_tg_test: "Test Alert",
    wd_backup_title: "Encrypted Backups",
    wd_backup_hint: "Full backup of FRP tomls, panel settings, peers registry, and systemd units encrypted with OpenSSL AES-256-CBC keyed from your panel password.",
    wd_backup_now: "Create Backup Now",
    wd_backup_sched: "Backup Schedule",
    wd_backup_save: "Save Schedule",
    wd_events_title: "Watchdog Event Log",

    // Benchmark Tab
    bench_title: "Carrier Benchmark & Auto-Pilot",
    bench_peer_link_title: "Inter-Panel Link (Peer)",
    bench_peer_link_sub: "Master/Worker dual-path synchronization with remote panel.",
    bench_peer_test_btn: "Test Connection",
    bench_peer_cfg_btn: "Configure Link",
    bench_failover_title: "Automatic Failover",
    bench_failover_sub: "Strictly OFF by default. When OFF, the tunnel never switches automatically.",
    bench_failover_toggle: "Enable Automatic Failover (Auto-Switching)",
    bench_failover_threshold: "Packet Loss Trigger Threshold (%)",
    bench_failover_save: "Save Failover Policy",
    bench_leaderboard_title: "Carrier Performance Leaderboard",
    bench_run_btn: "Run Carrier Benchmark",
    pt_title: "Path Test Before Any Tunnel",
    pt_sub: "Finds which transports get through between your Iran and foreign servers, with the real FRP and Backhaul cores. Nothing is set up for good: temporary servers run for a few minutes and are removed. Safe next to a running tunnel: the test uses its own free ports and its own GRE interface and never touches the tunnel.",
    pt_idle: "Not running",
    pt_running: "Running",
    pt_cores: "Downloading cores",
    pt_done: "Finished",
    pt_role_aria: "Which server is this?",
    pt_role_iran: "This is the Iran server",
    pt_role_foreign: "This is the foreign server",
    pt_foreign_lbl: "Foreign server IP (optional)",
    pt_foreign_hint: "Used for the GRE and SSH (Bagher) checks. Left empty, it is taken from the foreign server when it connects.",
    pt_opts: "Options",
    pt_base_lbl: "First port",
    pt_min_lbl: "Minutes",
    pt_ssh_lbl: "Foreign SSH port",
    pt_ip_lbl: "This server's IP",
    pt_ip_ph: "Auto",
    pt_base_hint: "Empty: the first free ports from 41000 are used, never the ports of a running tunnel. The test listens on the first port and the next 10 (TCP and UDP); enter a port to test that one.",
    pt_start: "Start Test",
    pt_stop: "Stop Test",
    pt_code_lbl: "Test code from the Iran server",
    pt_code_hint: "Start the test on the Iran server's Benchmark tab first, then paste its code here.",
    pt_code_out: "Test code: paste it on the foreign server's Benchmark tab",
    pt_copy: "Copy",
    pt_copied: "Code copied",
    pt_need_code: "Paste the test code from the Iran server first.",
    pt_th_engine: "Engine",
    pt_th_transport: "Transport",
    pt_th_port: "Port",
    pt_th_result: "Result",
    pt_th_rtt: "Latency",
    pt_th_speed: "Speed",
    pt_ok: "Works",
    pt_fail: "Blocked",
    pt_wait: "Waiting",
    pt_skip: "Not tested",
    pt_eng_net: "Plain",
    pt_eng_bagher: "Bagher",
    pt_gre: "protocol 47",
    pt_left: "{t} left",
    pt_sum_noreach: "Plain TCP to the Iran server does not get through, so its results cannot be shown here. Open the Iran server's Benchmark tab to see them.",
    pt_sum_connecting: "Connecting to the Iran server...",
    pt_sum_wait: "Waiting for the foreign server. Paste the code on its Benchmark tab.",
    pt_sum_works: "{n} of {m} work",
    pt_sum_fast: "Fastest: {x}",
    pt_sum_testing: "still testing",
    bench_tbl_rank: "Carrier & Route",
    bench_tbl_trans: "Transport",
    bench_tbl_port: "Port",
    bench_tbl_rtt: "Latency (RTT)",
    bench_tbl_loss: "Packet Loss",
    bench_tbl_jitter: "Jitter",
    bench_tbl_score: "Quality Score",
    bench_tbl_status: "Status",
    bench_tbl_action: "Action",

    bench_wiz_title: "Pair Benchmark",
    bench_wiz_sub: "Compare cores between two agents in different datacenters within one topology.",
    bench_wiz_note: "Temporary test tunnels are created, measured and removed after the benchmark.",
    bench_wiz_badge: "Real measurements · No simulated results",

    // Diagnostics / Doctor Tab
    doc_title: "Network Doctor & Diagnostic Suite",
    doc_sub: "Automated end-to-end path tests, MTU probe, socket exhaustion check, and routing health",
    doc_run_btn: "Run Diagnostics",
    doc_fix_btn: "Quick Repair",
    doc_fix_box_btn: "Auto-Fix Detected Issues",
    doc_issues_title: "Issues & Recommendations",

    // Logs Tab
    logs_title: "System & Tunnel Service Logs",
    logs_sub: "Real-time journal logs for FRP services, GRE interfaces, and watchdog events",
    logs_svc_label: "Service",
    logs_lines_label: "Lines",
    logs_refresh_btn: "Refresh Logs",
    logs_copy_btn: "Copy Logs",

    // Settings & Update Tab
    settings_title: "Panel Security & Password",
    settings_cur_pass: "Current panel password",
    settings_new_pass: "New panel password",
    settings_change_btn: "Change Password",
    update_title: "Panel update",
    update_current: "Installed version",
    update_check_btn: "Check for updates",

    // Terminal Tab
    term_title: "Interactive Web Console (PTY)",
    term_connect: "Connect Terminal",
    term_clear: "Clear Screen",

    // Right Sidebar & Modals
    login_sub: "Sign in with your username and password",
    login_user_ph: "Username",
    login_pass_ph: "Password",
    login_signin: "Sign In",
    rs_header: "Live Activity Stream",
    rsc_title: "Connectivity Rescue", rsc_remote: "Reachable server (the one that can connect to this server)", rsc_ports: "Ports to connect (TCP + UDP)",
    rsc_code: "Rescue code from the blocked server", rsc_ban_t: "This server cannot connect to its peer",
    rsc_ban_d: "Ping works but every TCP connection is dropped on the way. A one-click fix reverses the connection direction.", rsc_ban_go: "Fix It",
    rsc_idle_ok: "No problem detected. If a peer can ping you but connections time out, this tool reverses the direction automatically.",
    rsc_idle_warn: "A one-way block was detected: ping works but TCP is dropped. Enable Rescue to reverse the direction.",
    rsc_b_off: "Off", rsc_b_susp: "Block detected", rsc_b_on: "Active", rsc_b_on_auto: "Active (Auto)", rsc_b_wait: "Waiting for peer", rsc_b_lift: "Block lifted",
    rsc_auto_is_off: "Auto-enable: off", rsc_auto_is_on: "Auto-enable: on",
    rsc_auto_on_q: "Let this panel enable Rescue by itself when a one-way block is detected? A false detection (for example a firewalled panel port) would then change the server without asking.",
    rsc_check: "Check now", rsc_enable: "Enable Rescue", rsc_join: "Join with code", rsc_apply: "Apply code", rsc_disable: "Disable and remove",
    rsc_cancel: "Cancel", rsc_getcode: "Show rescue code", rsc_copy: "Copy code", rsc_nocfg: "frp binaries are missing on this server. Run quantum update first.",
    rsc_origin: "This server is the blocked side. {n} port(s) are forwarded through {ip}.", rsc_origin_auto: "One-way block detected: connectivity automatically established through {ip} ({n} ports forwarded).", rsc_entry: "This server is the entry. {n} port(s) are served here and tunnelled to {ip}.", rsc_entry_auto: "This server is acting as the entry for {ip} ({n} ports tunnelled).",
    rsc_skipped: "Skipped (busy or reserved): {p}", rsc_conn: "Control link", rsc_conn_ok: "connected", rsc_conn_no: "not connected yet",
    rsc_svc: "Services", rsc_direct: "Kernel forward (full speed)", rsc_relay: "FRP relay (filtered path)", rsc_auto: "The other panel picks this up by itself within a few minutes if the two panels are paired. Otherwise use the code.",
    rsc_lift: "The direct route works again. You can disable Rescue and use the normal tunnel.",
    rsc_confirm_t: "Enable Connectivity Rescue?", rsc_confirm_b: "This starts three small services here and opens one firewalled control port. The reachable server is the only host allowed to use it. You can remove everything with one click.",
    rsc_dis_t: "Remove Rescue?", rsc_dis_b: "The forwarded ports on the entry server stop working until the normal tunnel is up.",
    rsc_probe_ok: "Peer reachable", rsc_probe_block: "One-way block confirmed", rsc_probe_down: "Peer unreachable (outage, not a block)", rsc_probe_svc: "Peer reachable but its panel is not listening",
    rsc_done: "Rescue enabled", rsc_removed: "Rescue removed", rsc_copied: "Copied",
    pal_open: "Search and commands", pal_search: "Search", pal_title: "Command palette", pal_ph: "Search pages and actions…",
    pal_nav: "navigate", pal_run: "run", pal_close: "close", pal_none: "Nothing matches", pal_go: "Go to", pal_act: "Actions", pal_look: "Appearance",
    sec_mesh: "Mesh management", nav_mesh: "Mesh UI", dash_agent_traffic: "Agent servers traffic", dash_fleet_counts: "Agents & active tunnels", dash_irf_traffic: "Iran & foreign server traffic", chart_irf_sub: "Download and upload of the agent servers, hourly", dash_agt_conn: "Agent connections (Iran / Foreign)", dash_agt_conn_sub: "Live agent websocket connections to the panel, split Iran / Foreign — recorded from dashboard open", side_iran: "Iran", side_foreign: "Foreign", pal_refresh: "Refresh data", pal_theme: "Toggle dark / light theme", pal_lang: "Switch language", pal_stream: "Show / hide Live Activity Stream",
    pal_sidebar: "Collapse / expand sidebar", pal_density: "Toggle table density", pal_diag: "Run diagnostics", pal_logout: "Log out",
    pal_accent: "Accent colour",
    sb_collapse: "Collapse sidebar", sb_expand: "Expand sidebar",
    tbl_filter: "Filter errors…", tbl_shown: "{n} of {t} shown",
    dens_title: "Table density", dens_comfy: "Comfortable", dens_compact: "Compact",
    onb_title: "Welcome to Quantum", onb_sub: "No tunnel yet. Three steps and you are live.",
    onb_s1: "Choose this server's role", onb_s1d: "Iran hub (server) or foreign server (client) from the Setup tab.",
    onb_s2: "Link the other server", onb_s2d: "Create the tunnel and paste the connection bundle on the other side.",
    onb_s3: "Verify and optimise", onb_s3d: "Run Diagnostics, then Optimize in the Tunnel tab.",
    onb_go: "Open Setup", onb_later: "Not Now", onb_dismiss: "Dismiss",
    badge_tunnel: "{n} tunnel(s) need attention", badge_doctor: "{n} diagnostic issue(s)",
    fleet_title: "Fleet health",
    fleet_all_ok: "All servers healthy",
    fleet_some: "{n} of {t} servers need attention",
    fleet_all_down: "All servers are down",
    fleet_meta: "Updated {time} · sampled every {s}s · last hour",
    fleet_hub: "Iran hub",
    fleet_healthy: "Healthy",
    fleet_degraded: "Degraded",
    fleet_down: "Down",
    fleet_avg: "Avg",
    fleet_loss: "Loss",
    fleet_uptime: "Uptime",
    fleet_nodata: "Collecting data…",
    fleet_frp_only: "FRP only",
    fleet_icmp_filtered: "ICMP filtered",
    fleet_session_up: "session up",
    fleet_updated: "updated",
    fleet_ago: "ago",
    dial_title: "Route to the Iran hub", dial_hint: "How this server reaches Iran: over the GRE inner IP, directly to the hub's public IP, or Auto (GRE when it works, public IP otherwise).", dial_auto: "Auto", dial_gre: "GRE inner IP", dial_public: "Public IP", dial_public_btn: "Iran public IP",
    fleet_topo_aria: "Tunnel topology: {hub} connected to {n} servers",
    fleet_ring_aria: "{h} of {t} servers healthy",
    rs_hide_aria: "Hide live activity stream",
    rs_hidden_toast: "Live Activity Stream hidden",
    rs_hidden_sub: "Bring it back from Logs → Live Activity Stream",
    rs_live: "Live", rs_paused: "Paused", rs_updated: "Updated", rs_no_issues: "No issues",
    rs_no_issues_sub: "No errors or warnings in the latest events.",
    rs_restore_hint: "Side panel with the latest events. Wide screens (1200px+) only.",
    rs_btn_hide: "Hide",
    rs_btn_show: "Show",
    appear_title: "Appearance",
    appear_hint: "Pick an accent colour. Every preset is contrast-checked for both dark and light themes.",
    appear_aria: "Accent colour",
    acc_blue: "Blue", acc_indigo: "Indigo", acc_violet: "Violet", acc_rose: "Rose", acc_emerald: "Emerald", acc_teal: "Teal", acc_orange: "Orange",
    rs_waiting: "Waiting for logs...",
    edit_tunnel_title: "Edit Tunnel",
    edit_tunnel_sub: "Modify tunnel parameters, carrier protocol, or forwarded ports. Changes apply immediately.",
    carrier_title: "Carrier Selection / Policy",
    save_carrier: "Save Mode",
    connect_iran: "Connect to Iran",
    reverse_ports: "Reverse ports (ranges & mappings allowed)",
    disabled: "Disabled",
    enabled: "Enabled",
    save: "Save",
    cancel: "Cancel",
    close: "Close",
    x002: "Iran",
    x003: "Foreign",
    x004: "Automatic",
    x005: "Manual",
    x006: "No recent errors",
    x007: "Engine",
    x008: "Carrier & Failover",
    x009: "Active Carrier",
    x010: "Failover Policy",
    x011: "Diagnostics",
    x012: "tunnel up",
    x013: "Open full card in Tunnel tab",
    x014: "All diagnostic tests passed with zero bottlenecks. Connection is operating at peak performance.",
    x015: "Recommendation: Run automated repair to resolve bottlenecks and optimize parameters.",
    x016: "Auto-Fix Detected Issues",
    x017: "Diagnosing…",
    x018: "Diagnostics complete",
    x019: "Health score",
    x020: "Diagnostics failed",
    x021: "Run Diagnostics",
    x022: "Apply Automated Optimizations?",
    x023: "Quick Repair enables TCP BBR, adds the MSS clamp if missing, turns on IPv4 forwarding, raises socket limits, restarts a stopped tunnel service and brings a missing GRE interface back. Tunnel settings are not changed.",
    x024: "Quick Repair",
    x025: "Applying fixes…",
    x026: "Applying…",
    x027: "Optimizations applied",
    x028: "System stack optimized",
    x029: "Fix failed",
    x030: "Quick Repair & Optimize",
    x031: "Active route",
    x032: "Best round-trip",
    x033: "Zero loss link",
    x034: "Packet drop rate",
    x035: "Last benchmark",
    x036: "candidates probed",
    x037: "None",
    x038: "No benchmark metrics yet. Click \"Run Carrier Benchmark\".",
    x039: "Healthy",
    x040: "Good",
    x041: "Warning",
    x042: "Down",
    x043: "Raw 47",
    x044: "ACTIVE",
    x045: "BEST",
    x046: "Current",
    x047: "Switch",
    x048: "Probing carriers...",
    x049: "Benchmarking carriers",
    x050: "Probing GRE, WSS, TCP, KCP, QUIC, and WS...",
    x051: "Benchmark Complete",
    x052: "Best Carrier",
    x053: "Benchmark failed",
    x054: "Applying carrier",
    x055: "Carrier Applied",
    x056: "Apply failed",
    err_generic: "Request failed",
    state_retry: "Retry",
    state_error_title: "Could not load data",
    rs_empty_title: "No log lines yet",
    rs_waiting_sys: "Waiting for system logs...",
    empty_bench_title: "No benchmark metrics yet",
    empty_bench_msg: "Run a carrier benchmark to compare protocols.",
    empty_peers_title: "No peer tunnels yet",
    empty_peers_msg: "Add one from Setup → Add another foreign server.",
    empty_logs_title: "No log lines",
    empty_logs_msg: "Nothing to show for this service yet.",
    empty_errors_title: "No panel errors",
    empty_errors_msg: "Clean run — every failure will appear here with its code.",
    aria_close: "Close",
    aria_menu: "Menu",
    aria_main_nav: "Main navigation",
    aria_toggle_visibility: "Toggle visibility",
    aria_copy: "Copy",
    aria_edit_ports: "Edit ports",
    aria_close_search: "Close search",
    aria_close_proxy: "Close proxy configuration",
    aria_font_smaller: "Smaller font",
    aria_font_larger: "Larger font",
    aria_fullscreen: "Fullscreen",
    err_status: "Refresh failed",
    err_dashboard: "Dashboard refresh failed",
    err_carrier: "Carrier status failed",
    err_peers: "Peers load failed",
    err_setup: "Setup defaults failed",
    err_logs: "Logs load failed",
    err_errors: "Error history failed",
    err_rslogs: "Live log stream failed",
    err_benchmark: "Benchmark load failed",
    err_peerlink: "Peer link status failed",
    err_bundle: "Bundle lookup failed",
    err_retry: "Retry failed",
    carrier_switch_confirm: "Switch both Iran & Foreign servers to carrier \"{id}\"?",
    ghtok_title: "GitHub release access",
    ghtok_sub: "Connect to your private release repository.",
    ghtok_pat: "Personal access token",
    ghtok_save: "Save token",
    ghtok_replace: "Replace token",
    ghtok_clear: "Remove token",
    ghtok_saved: "Token saved — update checks use it from now on.",
    ghtok_cleared: "Token removed.",
    ghtok_perm: "Required permission:",
    ghtok_perm_scope: "Contents — Read-only",
    ghtok_stored: "Stored on this server and sent only to github.com.",
    upd_title: "Panel update",
    upd_sub: "Review installed version, releases and update safety.",
    upd_vercard: "Version overview",
    upd_installed: "Installed build",
    upd_avail_stable: "Available stable release",
    upd_switch_title: "Review before switching",
    upd_switch_body: "The stable release has a lower version number than your development build. Switching may replace newer development changes.",
    upd_switch_hint: "Review the changes and compatibility before proceeding.",
    upd_check_again: "Check again",
    upd_svc: "Panel restart required. Tunnel connections continue running.",
    upd_cache_hint: "Release information is cached for up to 10 minutes. Check again asks GitHub for fresh data (at most once every 30 s).",
    upd_relnotes: "Release notes",
    upd_notes_empty: "No release notes available.",
    upd_channel_card: "Release channel",
    upd_install_selected: "Install Selected Version",
    upd_specific_hint: "For going back to an older release. Install the same version on the other server too.",
    ver_check_failed: "Version check failed: ",
    mx_title: "Matrix tunnel",
    mx_hint: "An encrypted tinc mesh between this server and its peer, independent of the main tunnel. The hub runs on the Iran side; the foreign side registers with the bundle. IPv4 rides the server's IPv4, IPv6 rides its global IPv6.",
    mx_family: "Family",
    mx_port: "Tinc port",
    mx_v6: "This server's IPv6 (IPv6 family)",
    mx_ports: "Forwarded ports (comma list)",
    mx_apply: "Apply Matrix Setup",
    mx_bridge: "Foreign server? Paste the Matrix bundle from the Iran panel here and register it.",
    mx_register: "Register",
    mx_hub_started: "Matrix hub started — copy the bundle to the foreign panel",
    mx_bundle_hint: "Matrix bundle — paste it on the foreign panel to register that server:",
    mx_node_registered: "Matrix node registered",
    mx_service: "Service",
    mx_role: "Role",
    mx_role_hub: "Hub (Iran)",
    mx_role_node: "Node (foreign)",
    mx_tinc_port: "Tinc port",
    mx_mesh_nodes: "Mesh nodes",
    mx_fwd_ports: "Forwarded ports",
    mx_hub: "Hub",
    mx_mesh_ip: "Mesh IP",
    mx_remove_title: "Remove Matrix tunnel?",
    mx_remove_body: "The tinc mesh, its service and the forwarding rules are removed on this server. The other side keeps its own copy until removed there. The panel stays.",
    mx_remove_btn: "Remove Matrix",
    mx_mesh_up: "mesh up",
    mx_mesh_down: "mesh down",
    mx_no_node: "No node registered yet — paste the bundle on the foreign panel.",
    mx_restart_ok: "Matrix service restarted",
    mx_remove_ok: "Matrix removed",
    tunnels_title: "Tunnels",
    tunnels_hint: "One row per tunnel: its live status, its full settings and its remove button.",
    tunnels_col_name: "Name",
    tunnels_col_ip: "Server address",
    tunnels_col_engine: "Engine",
    tunnels_col_ports: "Ports",
    tunnels_col_status: "Status",
    tunnels_col_acts: "Actions",
    tunnels_new: "New Tunnel",
    tunnels_hint2: "Click a tunnel's name to open its full settings — status details, carrier, health and every action.",
    tunnels_view: "View",
    tunnels_delete: "Delete",
    tunnels_back: "Back to tunnels",
    tunnels_detail_main: "Main tunnel settings",
    tunnels_detail_bagher: "Bagher tunnel settings",
    tunnels_detail_peer: "Tunnel settings",
    tunnels_ports: "ports"
  },
};

let currentLang = 'en';

// ---- Language: English source text; Persian through one phrase map (i18n-fa.js) ----
// tr() translates keyed strings (and templates with {placeholders}, before values are
// filled in); the DOM pass below translates everything else that reaches the page:
// static markup, HTML built in JS, toasts and dialogs. Values are never translated.
function setLanguage(lang, boot) {
  const next = (lang === 'fa') ? 'fa' : 'en';
  if (!boot && next !== currentLang) {
    // Switching rebuilds every string the page has rendered; a reload does that cleanly.
    try { localStorage.setItem('quantum_lang', next); } catch(e) { /* storage blocked: language cannot persist */ }
    location.reload();
    return;
  }
  currentLang = next;
  document.documentElement.setAttribute('dir', currentLang === 'fa' ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', currentLang);
  document.body.classList.toggle('is-rtl', currentLang === 'fa');
  if (currentLang === 'fa') faStart(); // before anything that can throw during boot
  try { applyTranslations(currentLang); } catch (e) { /* boot: later sections not initialised yet; they render translated */ }
}

// English text of a key, translated for the current language; null when the key is unknown.
function tv(k) { return (I18N.en && I18N.en[k] != null) ? tr(k) : null; }

function applyTranslations(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = tv(el.dataset.i18n);
    if (!v) return;
    if (el.tagName === 'INPUT' && (el.type === 'button' || el.type === 'submit')) el.value = v;
    else el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const v = tv(el.dataset.i18nAria);
    if (v) el.setAttribute('aria-label', v);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const v = tv(el.dataset.i18nPh);
    if (v) el.placeholder = v;
  });
  if (typeof rsSync === 'function') rsSync();
  if (typeof sbApply === 'function') sbApply();
  if (typeof densApply === 'function') densApply();
  if (typeof accRender === 'function') accRender();
  if (typeof fleetRender === 'function' && typeof _fleetLast !== 'undefined' && _fleetLast) fleetRender(_fleetLast);
  if (typeof drawerSync === 'function') drawerSync();
  try { if (typeof rscRender === 'function') rscRender(); } catch (e) { /* first call runs before the rescue state exists */ }
}

function tr(k, fb) {
  const en = (I18N.en && I18N.en[k]) ? I18N.en[k] : (fb || k);
  return currentLang === 'fa' ? faText(en) : en;
}

// Persian for an English string: exact phrase first, then known phrases inside it
// (text built as "Score: " + n keeps its numbers). Unknown text stays English.
let _faRe = null;
function faText(s) {
  const map = window.FA_TEXT;
  if (!map || !s || typeof s !== 'string') return s;
  const t = s.trim();
  if (!t || !/[A-Za-z]/.test(t)) return s;
  if (map[t]) return s.replace(t, map[t]);
  const n = t.replace(/\s+/g, ' '); // markup line breaks and indentation collapse to single spaces
  if (map[n]) return map[n];
  if (!_faRe) {
    const keys = Object.keys(map).filter(k => k.length >= 4 && /[A-Za-z]{2}/.test(k))
      .sort((a, b) => b.length - a.length)
      .map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    _faRe = new RegExp('(^|[^A-Za-z])(' + keys.join('|') + ')(?![A-Za-z])', 'g');
  }
  let hit = false;
  const out = n.replace(_faRe, (m, pre, k) => { hit = true; return pre + map[k]; });
  // No phrase found: leave the text exactly as it was (it may already be Persian).
  // A sentence still mostly English reads worse half-translated: keep it whole.
  return !hit || (out.match(/\b[a-z]{3,}\b/g) || []).length >= 3 ? s : out;
}

// Values and machine text stay as they are: IPs, ports, keys, logs, code, the terminal.
const FA_SKIP = 'script,style,code,pre,textarea,kbd,svg,.xterm,.mono,.u-mono,.rs-ev-msg,.rs-src,.log-line,[data-no-i18n]';
const FA_ATTRS = ['placeholder', 'title', 'aria-label'];
// Hints on value fields (placeholder, aria-label) are UI text even where the content is not.
const FA_SKIP_ATTR = '.xterm,[data-no-i18n]';
function faAttr(el, a) {
  const v = el.getAttribute(a);
  if (!v) return;
  const t = faText(v);
  if (t !== v) el.setAttribute(a, t);
}
function faTextNode(n) {
  const p = n.parentElement;
  if (!p || p.closest(FA_SKIP)) return;
  const t = faText(n.nodeValue);
  if (t !== n.nodeValue) n.nodeValue = t;
}
function faTree(root) {
  if (!root || (root.nodeType === 1 && root.closest(FA_SKIP_ATTR))) return;
  if (root.nodeType === 3) { faTextNode(root); return; }
  if (root.nodeType !== 1) return;
  [root, ...root.querySelectorAll('*')].forEach(el => {
    if (el.closest(FA_SKIP_ATTR)) return;
    FA_ATTRS.forEach(a => faAttr(el, a));
    if (el.tagName === 'INPUT' && (el.type === 'button' || el.type === 'submit') && el.value) el.value = faText(el.value);
  });
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) faTextNode(n);
}
function faStart() {
  const go = () => {
    document.documentElement.classList.remove('i18n-wait');
    if (!window.FA_TEXT) return;
    try { applyTranslations('fa'); } catch (e) { /* the DOM pass below still translates */ }
    faTree(document.body);
    document.title = faText(document.title);
    new MutationObserver(muts => muts.forEach(m => {
      if (m.type === 'childList') m.addedNodes.forEach(faTree);
      else if (m.type === 'characterData') faTextNode(m.target);
      else if (m.type === 'attributes') faAttr(m.target, m.attributeName);
    })).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: FA_ATTRS });
  };
  if (window.FA_TEXT) { go(); return; }
  const app = document.querySelector('script[src*="app.js"]');
  const q = app && app.src.includes('?') ? app.src.slice(app.src.indexOf('?')) : '';
  const s = document.createElement('script');
  s.src = 'i18n-fa.js' + q;
  s.onload = go; s.onerror = go;
  document.head.appendChild(s);
  setTimeout(() => document.documentElement.classList.remove('i18n-wait'), 3000); // never stay hidden
}

function toggleLang() {
  setLanguage(currentLang === 'fa' ? 'en' : 'fa');
}

if ($('langToggleBtn')) $('langToggleBtn').onclick = toggleLang;
if ($('langToggleBtnM')) $('langToggleBtnM').onclick = toggleLang;
// topbar language pill: the thumb slides to the active segment; the page
// reloads on switch (setLanguage), so boot re-syncs the thumb via the
// dir-attribute observer below.
const langTop = $('langToggleTop');
if (langTop) {
  langTop.onclick = () => toggleLang();
  const syncLangTop = function () {
    const en = currentLang === 'en';
    const rtl = document.documentElement.getAttribute('dir') === 'rtl';
    const th = langTop.querySelector('.lt-thumb');
    if (th) th.style.transform = en ? (rtl ? 'translateX(-100%)' : 'translateX(100%)') : 'translateX(0)';
    const segs = langTop.querySelectorAll('.lt-seg');
    if (segs[0]) segs[0].classList.toggle('on', !en);
    if (segs[1]) segs[1].classList.toggle('on', en);
    langTop.setAttribute('aria-label', en ? 'Switch to Persian' : 'Switch to English');
  };
  langTop._sync = syncLangTop;
  syncLangTop();
  new MutationObserver(syncLangTop).observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] });
}
try { setLanguage(lsGet('quantum_lang') || 'en', true); } catch(e) { /* storage blocked: stay on default language */ }

// Each value in its own <bdi> so "0.0 B/s" keeps its order inside a Persian line.
// Live traffic card: current rates are the numbers, the lifetime total is a footnote.
// Rates are null when unknown (cached page load), shown as a dash.
function setTraffic(t, rtDown, rtUp) {
  const set = (id, v) => { const el = $(id); if (el) el.textContent = v; };
  set('kpiDown', rtDown != null ? fmtRate(rtDown) : '—');
  set('kpiUpRate', rtUp != null ? fmtRate(rtUp) : '—');
  set('kpiTraffic', t && t.total != null ? fmtBytes(t.total) : '—');
  const sub = $('kpiTrafficSub');
  if (sub) sub.innerHTML = t && t.down != null ? '(↓ <bdi>' + esc(fmtBytes(t.down)) + '</bdi> · ↑ <bdi>' + esc(fmtBytes(t.up)) + '</bdi>)' : '';
  const ico = $('icoTraffic');
  if (ico) ico.dataset.lvl = (rtDown || 0) + (rtUp || 0) > 0 ? 'ok' : 'dim';
}
// Canvas cannot read CSS variables, so charts resolve the theme token to rgb.
const _tokCtx = document.createElement('canvas').getContext('2d');
function tokenRGB(name) {
  const v = getComputedStyle(document.body).getPropertyValue(name).trim();
  _tokCtx.fillStyle = 'gray';
  if (v) _tokCtx.fillStyle = v;
  const c = _tokCtx.fillStyle;
  if (c[0] === '#') return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  return (c.match(/[\d.]+/g) || [128, 128, 128]).slice(0, 3).map(Number);
}
const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
function engLabel(e) {
  e = String(e || '').toLowerCase();
  return e === 'backhaul' || e === 'gre-backhaul' ? 'Backhaul' : e === 'frp' ? 'FRP' : e === 'bagher' ? 'Bagher' : e === 'matrix' ? 'Matrix' : '';
}
// Snapshot Matrix is authoritative, including null after removal. The separate
// endpoint remains a compatibility fallback, never a reason to invent GRE/FRP.
function dashboardMatrix(d) {
  return d && Object.prototype.hasOwnProperty.call(d, 'matrix') ? d.matrix : window._matrixState;
}
function matrixSummary(mx) {
  if (!mx || !mx.enabled) return { enabled: false, service: false, connected: false, state: 'down', peers: [] };
  const peers = Array.isArray(mx.peers) ? mx.peers : [];
  const connected = !!mx.service && !mx.peer_sync_required && (mx.role === 'hub' ? peers.some(p => p.ping_ok) : !!mx.hub_ping_ok);
  const allConnected = !mx.peer_sync_required && (mx.role === 'hub' ? peers.length > 0 && peers.every(p => p.ping_ok) : !!mx.hub_ping_ok);
  return { ...mx, peers, connected, state: !mx.service ? 'down' : allConnected ? 'ok' : 'warn',
    remote: mx.role === 'hub' ? ((peers[0] || {}).addr || '') : (mx.addr || ''),
    localMesh: mx.ip || (mx.role === 'hub' ? '10.254.231.1' : '10.254.231.2'),
    remoteMesh: mx.role === 'hub' ? ((peers[0] || {}).ip || '10.254.231.2') : '10.254.231.1' };
}
function dashboardModel(d, empty) {
  const matrix = matrixSummary(dashboardMatrix(d)), g = d.gre || {}, f = d.frp || {}, peers = d.peers || [];
  const b = d.bagher || {}, bagherUp = !!(b.is_active || b.enabled || b.connected), xray = d.xray || [];
  const legacy = !!(g.exists || f.up || f.svc || f.port || peers.length);
  const unset = empty === true && !d.online && !bagherUp && !xray.length && !matrix.enabled;
  let state = dashState(d, unset, bagherUp || (!legacy && xray.some(x => x.link === 'up' || x.link === 'listening')));
  // Old servers do not yet include Matrix in their rollup. Merge conservatively:
  // a healthy FRP link never becomes down, and a running tinc is not connected.
  if (matrix.enabled && !Object.prototype.hasOwnProperty.call(d, 'matrix')) {
    const mxState = matrix.state === 'down' ? 'err' : matrix.state;
    state = !legacy && !bagherUp && !xray.length ? mxState : state === mxState ? state : 'warn';
  }
  let role = String(d.role || '').toLowerCase();
  if (!legacy && matrix.enabled) role = matrix.role === 'hub' ? 'iran (matrix hub)' : 'foreign (matrix node)';
  return { matrix, legacy, unset, state, role, on: !!d.online || matrix.service };
}
// Dashboard state: unset (fresh install), ok, warn, err.
function dashState(d, unset, bagherUp) {
  if (unset) return 'unset';
  if (d.health === 'HEALTHY') return 'ok';
  if (d.health === 'DEGRADED') return 'warn';
  if (bagherUp) return 'ok';
  return d.health ? 'err' : (d.online ? 'ok' : 'err');
}
function latBadge(ms) {
  const [txt, cls] = ms < 150 ? ['Good', 'ok'] : ms < 300 ? ['Fair', ''] : ['High', 'warn'];
  return '<span class="badge ' + cls + '"><span class="dot"></span>' + esc(tr('', txt)) + '</span>';
}
function dot(ok) { return `<span class="dot ${ok ? 'up' : 'down'}"></span>`; }
// Shared detail-card icons + builder (Dashboard AND peer cards use these;
// keep global so renderPeers works even when refreshDash never ran).
const ICO_SRV = '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><circle cx="7" cy="7.5" r="1" fill="currentColor"/><circle cx="7" cy="16.5" r="1" fill="currentColor"/></svg>';
const ICO_GRE = '<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>';
const ICO_FRP = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>';
function setBtnLoading(btn, isLoading, loadingText) {
  if (!btn) return;
  if (isLoading) {
    if (!btn.dataset.origHtml) btn.dataset.origHtml = btn.innerHTML;
    btn.disabled = true;
    btn.classList.add('is-loading');
    btn.innerHTML = '<span class="ent-spinner"></span> ' + (loadingText || 'Working…');
  } else {
    btn.disabled = false;
    btn.classList.remove('is-loading');
    if (btn.dataset.origHtml) {
      btn.innerHTML = btn.dataset.origHtml;
      delete btn.dataset.origHtml;
    }
  }
}
function peerAct(action, peerId) {
  return (async () => {
    const btn = document.querySelector(`[data-peer-act="${action}-${peerId}"]`);
    const actLabels = { 'restart-frps': 'Restarting…', 'restart-engine': 'Restarting…', 'restart-gre': 'Restarting…', ping: 'Pinging…' };
    const actNames = { 'restart-frps': 'Restart', 'restart-engine': 'Restart Service', 'restart-gre': 'Restart GRE', ping: 'Ping' };
    const name = tr('', actNames[action] || action);
    setBtnLoading(btn, true, tr('', actLabels[action] || 'Working…'));
    try {
      const r = await api('/api/action', {action, peer_id: peerId});
      showActOut(name, r.output || 'ok');
      toastOk(name, r.output ? String(r.output).slice(0, 120) : '');
      refresh();
    } catch(e) { toastErr(name + ' · ' + tr('', 'failed'), e.message); refresh(); }
    finally { setBtnLoading(btn, false); }
  })();
}
// Inline two-step remove: first click arms (5s + Undo), second click deletes.
// No modal — the confirm lives inside the card so it works from any tab.
const peerRemoveTimers = {};
function armRemovePeer(peerId, name) {
  const box = $('peer-confirm-' + peerId);
  if (!box) return;
  const btns = document.querySelectorAll(`[data-peer-remove="${peerId}"]`);
  btns.forEach(b => { b.classList.add('armed'); b.innerHTML = 'Confirm 5s <span class="peer-count" data-peer-n="' + peerId + '">5</span>'; });
  box.classList.remove('hidden');
  box.innerHTML = `<div class="peer-confirm-in">Remove <b>${esc(name)} (#${peerId})</b>? GRE + frps go away; other tunnels keep running. <button class="quantum-btn quantum-btn-ghost u-btn-28" onclick="disarmRemovePeer(${peerId})">Undo</button></div>`;
  clearTimeout(peerRemoveTimers[peerId]); clearInterval(peerRemoveTimers[peerId + '_n']);
  let n = 5;
  peerRemoveTimers[peerId + '_n'] = setInterval(() => {
    n--; const el = document.querySelector(`[data-peer-n="${peerId}"]`); if (el) el.textContent = n;
    if (n <= 0) clearInterval(peerRemoveTimers[peerId + '_n']);
  }, 1000);
  peerRemoveTimers[peerId] = setTimeout(() => disarmRemovePeer(peerId), 5000);
}
function disarmRemovePeer(peerId) {
  clearTimeout(peerRemoveTimers[peerId]); clearInterval(peerRemoveTimers[peerId + '_n']);
  const box = $('peer-confirm-' + peerId);
  if (box) { box.classList.add('hidden'); box.innerHTML = ''; }
  document.querySelectorAll(`[data-peer-remove="${peerId}"]`).forEach(b => { b.classList.remove('armed'); b.textContent = 'Remove'; b.disabled = false; });
}
async function removePeer(peerId, name) {
  disarmRemovePeer(peerId);
  const btns = document.querySelectorAll(`[data-peer-remove="${peerId}"]`);
  btns.forEach(b => { b.disabled = true; b.innerHTML = '<span class="ent-spinner"></span> Removing…'; });
  try {
    await api('/api/action', {action: 'remove-tunnel', peer_id: peerId});
    toastOk(tr('', 'Tunnel removed'), name);
    refresh();
  } catch(e) { toastErr(tr('', 'Tunnel removal failed'), e.message); refresh(); }
}
async function showPeerToken(peerId, name) {
  try {
    const r = await api('/api/peers?id=' + peerId);
    const show = r.bundle || r.token || '';
    toastOk(`bundle for '${name}'`, show + ' (also in logs)');
    showActOut(tr('', 'Bundle'), `Bundle for '${name}': ${show}\nForeign side: paste it into the token field (fills everything). Legacy token: ${r.token || '—'}`);
  } catch(e) { toastErr('token lookup failed', e.message); }
}
// ---- Tunnel link diagram: this server ⇄ pipe with moving packets ⇄ other server ----
// Live speed of one link from its byte counters between two server readings.
// at is when the server read them (counters_at, unix ms). The browser's own
// clock is not it: a poll returns the snapshot of up to 5 s before, so two
// polls 0.2 s apart could hold readings 5 s apart and showed 5x the speed.
const _linkSeen = {};
let _statusCountersAt = null; // counters_at of the last /api/status
function linkRate(key, rx, tx, at) {
  if (rx == null || tx == null) return null;
  const wall = Date.now() / 1000, t = at ? at / 1000 : wall, p = _linkSeen[key];
  if (p && (t <= p.t || (rx === p.rx && tx === p.tx))) {
    // the same reading again (or an older one): keep its speed; idle after 30 s
    return (wall - p.seen > 30) ? { dn: 0, up: 0 } : p.r;
  }
  _linkSeen[key] = { rx, tx, t, seen: wall, r: null };
  if (!p || t - p.t > 120 || rx < p.rx || tx < p.tx) return null;
  const dt = Math.max(1, t - p.t);
  return (_linkSeen[key].r = { dn: (rx - p.rx) / dt, up: (tx - p.tx) / dt });
}
// Packet speed on the pipe, in steps so a new poll rarely changes it (0 = idle).
function flowDur(bps) {
  if (bps == null) return 2.8;
  return bps < 1024 ? 0 : bps < 64e3 ? 2.6 : bps < 512e3 ? 1.9 : bps < 4e6 ? 1.3 : bps < 32e6 ? 0.9 : 0.6;
}
const ICO_GLOBE = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>';
// o: {state: 'ok'|'warn'|'down', here, hereSub, there, thereSub, tags: [[text, cls]],
//     gre, lat, rate: {dn, up} | null, ports: []}. dn = other server -> this one.
function tunViz(o) {
  const live = o.state !== 'down';
  // The phase comes from the clock, so a poll that redraws the card does not
  // restart the packets.
  const lane = (cls, bps) => {
    if (!live) return '';
    const d = flowDur(bps);
    if (!d) return `<i class="tv-lane ${cls} idle"></i>`;
    const ph = -((Date.now() / 1000) % d);
    return `<i class="tv-lane ${cls}" style="--d:${d}s;--p:${ph.toFixed(2)}s"><b></b><b></b><b></b><b></b></i>`;
  };
  const r = o.rate;
  const meta = [];
  if (o.lat) meta.push(`<span class="tv-lat">${esc(o.lat)}</span>`);
  if (live && r) meta.push(`<span class="tv-dn">↓ ${esc(fmtRate(r.dn))}</span><span class="tv-up">↑ ${esc(fmtRate(r.up))}</span>`);
  if (!live) meta.push(`<span class="tv-err">${esc(tr('', 'No connection'))}</span>`);
  const ports = (o.ports || []).map(String).filter(Boolean);
  const shown = ports.slice(0, 8);
  return `<div class="tv-wrap">
    <div class="tv ${live ? 'tv-on' : 'tv-off'}${o.state === 'warn' ? ' tv-warn' : ''}${o.gre ? ' tv-gre' : ''}">
      <div class="tv-node"><span class="tv-ico">${ICO_SRV}</span><b>${esc(o.here)}</b><small>${esc(o.hereSub || '')}</small></div>
      <div class="tv-link">
        <div class="tv-tag">${(o.tags || []).filter(t => t && t[0]).map(t => `<span class="${t[1] || ''}" data-no-i18n>${esc(t[0])}</span>`).join('')}</div>
        <div class="tv-pipe" role="img" aria-label="${esc(tr('', live ? 'Tunnel connected' : 'Tunnel down'))}">
          ${lane('tv-u', r && r.up)}${lane('tv-d', r && r.dn)}
          ${live ? '' : '<span class="tv-break" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M3 3l6 6M9 3l-6 6"/></svg></span>'}
        </div>
        <div class="tv-meta">${meta.join('')}</div>
      </div>
      <div class="tv-node"><span class="tv-ico far">${ICO_GLOBE}</span><b>${esc(o.there)}</b><small>${esc(o.thereSub || '')}</small></div>
    </div>
    ${shown.length ? `<div class="tv-ports"><span class="tv-ports-k">${esc(tr('', 'Forwarded'))}</span>${shown.map(p => `<span class="tv-port" data-no-i18n>${esc(p)}</span>`).join('')}${ports.length > shown.length ? `<span class="tv-port more">+${ports.length - shown.length}</span>` : ''}</div>` : ''}
  </div>`;
}
const vizState = o => o.health_state === 'down' ? 'down' : o.health_state === 'degraded' ? 'warn' : (o.health_state ? 'ok' : null);

function renderPeers(peers) {
  const box = $('peerCards');
  if (!box) return;
  tunPeerCache = peers || null;
  // The horizontal tunnels list + the drill-in detail mode follow the same data.
  renderTunnelsList();
  applyTunnelDetail(false);
  try { renderTunChips(window._lastLocal || null); } catch(_){ /* chips are cosmetic; cards still render */ }
  const b = (_sshfwdData || (window._lastDash && window._lastDash.bagher) || window._lastBagher || {});
  // Running is the service; linked is the session to the other server. "enabled"
  // alone used to show a stopped Bagher as active.
  const bagherRun = !!b.is_active, bagherLinked = bagherRun && !!b.connected;
  const bagherUp = bagherLinked;
  const bagherHasCfg = !!(bagherRun || b.has_config || (b.remote_host && b.remote_host.length) || (Array.isArray(b.ports) && b.ports.length));
  const bagherState = bagherLinked ? ['ok', 'Connected'] : (bagherRun ? ['warn', 'Waiting for the other server'] : ['err', 'Stopped']);
  
  let bagherCardHtml = '';
  if (bagherHasCfg) {
    const fwdPorts = Array.isArray(b.ports) ? b.ports.join(', ') : (b.ports || '—');
    const roleLabel = b.role === 'foreign' ? 'Foreign Client' : 'Iran Hub';
    // foreign servers after the first, each with its own SSH carrier
    const links = b.role === 'foreign' ? [] : (Array.isArray(b.links) ? b.links : []);
    const linkRow = l => {
      const st = l.connected ? ['ok', 'Connected'] : (l.is_active ? ['warn', 'Waiting for the other server'] : ['err', 'Stopped']);
      return `<div class="det-row bagher-link">
        <span class="det-k">${l.name ? `<bdi data-no-i18n>${esc(l.name)}</bdi> · ` : ''}<bdi class="mono" data-no-i18n>${esc(l.remote_host || '—')}</bdi></span>
        <span class="det-v bagher-link-v">
          <span class="badge ${st[0]}"><span class="dot"></span>${esc(tr('', st[1]))}</span>
          <span class="mono" data-no-i18n>${esc((l.ports || []).join(', '))}${l.udp ? ' +UDP' : ''}</span>
          ${l.latency_ms > 0 ? `<span class="mono" data-no-i18n>${l.latency_ms.toFixed(1)} ms</span>` : ''}
          <button class="quantum-btn quantum-btn-ghost u-btn-30" onclick="renameLink('bagher-${+l.id}', ${jsArg(l.name || '')})">${esc(tr('', 'Rename'))}</button>
          <button class="quantum-btn quantum-btn-secondary u-btn-30" onclick="bagherLinkCopyBundle(${+l.id})">${esc(tr('', 'Copy Bundle'))}</button>
          <button class="quantum-btn quantum-btn-ghost u-btn-30" onclick="bagherLinkRemove(${+l.id})">${esc(tr('', 'Remove'))}</button>
        </span>
        ${l.last_error && !l.connected ? `<span class="det-v det-ports bagher-link-err" data-no-i18n>${esc(String(l.last_error).slice(0, 160))}</span>` : ''}
      </div>`;
    };
    const linksHtml = b.role === 'foreign' ? '' : `<div class="det-card bagher-links">
        <div class="det-card-head">${ICO_SRV} <span>${esc(tr('', 'More foreign servers'))}</span></div>
        ${links.length ? links.map(linkRow).join('') : `<p class="u-hint-11">${esc(tr('', 'One Iran server can carry several foreign servers over Bagher, each on its own ports.'))}</p>`}
        <div class="u-mt-8"><button class="quantum-btn quantum-btn-secondary u-btn-30" onclick="openBagherAddLink()">${esc(tr('', 'Add Foreign Server'))}</button></div>
      </div>`;
    bagherCardHtml = `<div class="tunnel-card peer-card u-peer-card-wide u-bd-ok u-bg-s1" id="peer-card-bagher">
      <div class="tc-header u-flex-wrap-gap8">
        <div class="u-flex-center-gap10">
          <span class="status-indicator ${bagherUp ? 'active' : 'offline'}"><span class="dot"></span></span>
          <b class="u-fs-16-tx">Bagher${b.name ? ' · <bdi data-no-i18n>' + esc(b.name) + '</bdi>' : ''}</b>
          <span class="badge info" data-no-i18n>SSH + FRP</span>
          <span class="badge dim">${esc(roleLabel)}</span>
          <span class="badge ${bagherState[0]}"><span class="dot"></span>${esc(tr('', bagherState[1]))}</span>
          <button type="button" class="quantum-btn quantum-btn-ghost u-btn-30" onclick="renameLink('bagher-1', ${jsArg(b.name || '')})">${esc(tr('', 'Rename'))}</button>
        </div>
      </div>
      ${tunViz({
        state: bagherLinked ? 'ok' : (bagherRun ? 'warn' : 'down'),
        here: tr('', 'This server'), hereSub: tr('', b.role === 'foreign' ? 'Foreign' : 'Iran'),
        there: b.name || tr('', b.role === 'foreign' ? 'Iran server' : 'Foreign server'), thereSub: b.remote_host || '',
        tags: [['Bagher', 'eng'], ['SSH', ''], [b.udp ? 'UDP' : '', 'udp']],
        lat: (typeof b.latency_ms === 'number' && b.latency_ms > 0) ? b.latency_ms.toFixed(0) + ' ms' : null,
        rate: null, ports: Array.isArray(b.ports) ? b.ports : [],
      })}
      <div class="det-grid">
        <div class="det-card">
          <div class="det-card-head">${ICO_SRV} <span>Bagher Node</span></div>
          <div class="det-row"><span class="det-k">Foreign Endpoint</span><span class="det-v mono">${esc(b.remote_host || '—')}</span></div>
          <div class="det-row"><span class="det-k">Role</span><span class="det-v mono">${esc(roleLabel)}</span></div>
          <div class="det-row"><span class="det-k">Forwarded</span><span class="det-v mono">${esc(fwdPorts)}</span></div>
        </div>
        <div class="det-card">
          <div class="det-card-head"><span>Link Status</span></div>
          <div class="det-row"><span class="det-k">Service</span><span class="det-v"><span class="badge ${bagherRun ? 'ok' : 'err'}"><span class="dot"></span>${esc(tr('', bagherRun ? 'Running' : 'Stopped'))}</span></span></div>
          <div class="det-row"><span class="det-k">Session</span><span class="det-v"><span class="badge ${bagherLinked ? 'ok' : (bagherRun ? 'warn' : 'dim')}"><span class="dot"></span>${esc(tr('', bagherLinked ? 'Connected' : 'Not connected'))}</span></span></div>
          <div class="det-row"><span class="det-k">Latency</span><span class="det-v mono">${(typeof b.latency_ms === 'number' && b.latency_ms > 0) ? (b.latency_ms.toFixed(1) + ' ms') : '—'}</span></div>
          ${b.last_error && !bagherLinked ? `<div class="det-row"><span class="det-k">Last error</span><span class="det-v det-ports" data-no-i18n>${esc(String(b.last_error).slice(0, 160))}</span></div>` : ''}
        </div>
        ${linksHtml}
      </div>
      <div class="tc-acts u-flex u-wrap u-gap-8 u-mt-4">
        ${b.role === 'foreign' ? '' : `<button class="quantum-btn quantum-btn-secondary" onclick="openBagherQuickEdit()">${esc(tr('', 'Quick Edit'))}</button>
        <button class="quantum-btn quantum-btn-secondary" onclick="bagherCopyBundleClick()">${esc(tr('', 'Copy Bundle'))}</button>`}
        ${bagherRun ? `<button class="quantum-btn quantum-btn-secondary" onclick="bagherStopTunnelClick()">${esc(tr('', 'Stop'))}</button>`
          : (b.role === 'foreign' ? '' : `<button class="quantum-btn quantum-btn-primary" onclick="bagherStartClick()">${esc(tr('', 'Start'))}</button>`)}
        ${b.dnat_conflict ? `<button class="quantum-btn quantum-btn-secondary" onclick="sshfwdClearDnatClick()">${esc(tr('', 'Clear DNAT Conflicts'))}</button>` : ''}
        <button class="quantum-btn quantum-btn-ghost" onclick="openBagherSetup()">${esc(tr('', 'Open in Setup'))}</button>
        <button class="quantum-btn quantum-btn-danger" onclick="cleanBagherTunnelClick()">${esc(tr('', 'Remove Bagher'))}</button>
      </div>
    </div>`;
  }

  const L = window._lastLocal || {};
  const hasMain = !!(L.frp_up || L.frp_svc || (L.gre && L.gre.exists) || (L.proxies || []).length);
  const isForeign = /foreign/i.test(L.role || '') || L.frp_svc === 'frpc' || L.frp_svc === 'backhaul-client';
  const lbl = $('peerCardsLabel');
  if (lbl) lbl.classList.toggle('hidden', !(peers && peers.length) && !bagherCardHtml);
  renderCarriers();
  const emptyBox = $('tunnelsEmpty');
  if (!peers || !peers.length) {
    if (bagherCardHtml) {
      box.innerHTML = bagherCardHtml;
      if (emptyBox) emptyBox.innerHTML = '';
    } else if (!hasMain) {
      // Nothing on this server yet: one clear next step instead of empty cards.
      box.innerHTML = '';
      if (emptyBox) emptyBox.innerHTML = '<div class="u-col-full">' + stateEmpty({ title: tr('', 'No tunnel on this server yet'), msg: tr('', 'Set one up from the Setup tab. It takes about a minute on each server.'), actionKey: 'setup', actionLabel: tr('onb_go', 'Open Setup'), icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>' }) + '</div>';
    } else {
      // A foreign server has exactly one tunnel; only the Iran hub adds more.
      box.innerHTML = '';
      if (emptyBox) emptyBox.innerHTML = isForeign ? '' : '<p class="tun-empty-hint">' + esc(tr('', 'More foreign servers can be added from Setup → Add another foreign server.')) + '</p>';
    }
    return;
  }
  if (emptyBox) emptyBox.innerHTML = '';
  // unit / interface names (gre-t2, backhaul-server-2) are names, never translated
  const stBadge = (ok, label) => `<span class="badge ${ok ? 'ok' : 'err'}"><span class="dot"></span><bdi data-no-i18n>${esc(label)}</bdi></span>`;
  box.innerHTML = bagherCardHtml + peers.map(p => {
    const up = !!(p.gre_up || p.frp_up);
    const nm = p.name || ('peer-' + p.id);
    const traffic = (p.rx != null && p.tx != null)
      ? ('↓ ' + fmtBytes(p.rx) + ' · ↑ ' + fmtBytes(p.tx))
      : 'N/A';
    const isBh = p.engine === 'backhaul' || (p.frps_svc && p.frps_svc.includes('backhaul') && p.no_gre);
    const isGreBh = p.engine === 'gre-backhaul' || (p.frps_svc && p.frps_svc.includes('backhaul') && !p.no_gre);
    const engBadge = isBh
      ? `<span class="badge u-pill-sky">Backhaul</span>`
      : (isGreBh
         ? `<span class="badge u-pill-violet">GRE+Backhaul</span>`
         : `<span class="badge warn">FRP</span>`);
    const transBadge = p.transport ? `<span class="badge dim">${esc(p.transport)}</span>` : '';
    const fwdPorts = [].concat(p.raw_ports || p.ports || []).join(', ') || '—';
    const greIfLabel = isBh ? 'N/A (Standalone)' : (p.gre_if || 'gre-t' + p.id);
    const svcTitle = (isBh || isGreBh) ? 'Backhaul & Traffic' : 'FRP & Traffic';
    return `<div class="tunnel-card peer-card u-peer-card-wide" id="peer-card-${p.id}">
      <div class="tc-header u-flex-wrap-gap8">
        <div class="u-flex-center-gap10">
          <span class="status-indicator ${up ? 'active' : 'offline'}"><span class="dot"></span></span>
          <b class="u-fs-16-tx">${esc(nm)}</b>
          <span class="qs-hint mono">#${p.id}</span>
          ${engBadge}
          ${transBadge}
          ${(() => { // the header follows the link's health: a running service without its session is not "active"
            const v = vizState(p) || (up ? 'ok' : 'down');
            return `<span class="badge ${v === 'ok' ? 'ok' : v === 'warn' ? 'warn' : 'err'}"><span class="dot"></span>${esc(tr('', v === 'ok' ? 'active' : v === 'warn' ? 'degraded' : 'down'))}</span>`;
          })()}
        </div>
      </div>
      ${tunViz({
        state: vizState(p) || (up ? 'ok' : 'down'),
        here: tr('', 'Iran server'), hereSub: p.local_pub || '',
        there: nm, thereSub: p.remote_pub || '',
        tags: [[isBh || isGreBh ? 'Backhaul' : 'FRP', 'eng'], [p.transport || '', ''], [isBh ? '' : 'GRE', 'gre']],
        gre: !isBh, lat: linkPing(p).ok ? linkPing(p).txt : null, rate: linkRate('p' + p.id, p.rx, p.tx, _statusCountersAt),
        ports: p.raw_ports ? String(p.raw_ports).split(/[ ,]+/).filter(Boolean) : (p.ports || []),
      })}
      <div class="det-grid">
        <div class="det-card">
          <div class="det-card-head">${ICO_SRV} <span>Foreign Server</span></div>
          <div class="det-row"><span class="det-k">Foreign IP</span><span class="det-v mono">${esc(p.remote_pub || '—')}<button type="button" class="det-copy" data-copy="${esc(p.remote_pub || '')}" title="Copy" aria-label="Copy">⧉</button></span></div>
          <div class="det-row"><span class="det-k">Iran IP</span><span class="det-v mono">${esc(p.local_pub || '—')}<button type="button" class="det-copy" data-copy="${esc(p.local_pub || '')}" title="Copy" aria-label="Copy">⧉</button></span></div>
          <div class="det-row"><span class="det-k">Forwarded</span><span class="det-v" title="${esc(fwdPorts)}">${portCount(fwdPorts)}<button type="button" class="det-copy u-ml-5" onclick="editPeerPortsClick(${p.id})" title="Edit Ports" aria-label="Edit ports"><svg class="i" aria-hidden="true"><use href="#i-edit"/></svg></button></span></div>
        </div>
        ${isBh ? '' : `<div class="det-card">
          <div class="det-card-head">${ICO_GRE} <span>GRE Tunnel</span></div>
          <div class="det-row"><span class="det-k">Interface</span><span class="det-v">${stBadge(p.gre_up, greIfLabel)}</span></div>
          <div class="det-row"><span class="det-k">GRE Inner</span><span class="det-v mono">${esc(p.local_gre || '?') + ' ⇄ ' + esc(p.peer_gre || '?')}</span></div>
          <div class="det-row"><span class="det-k">Ping / Latency</span><span class="det-v">${pingBadge(p)}</span></div>
        </div>`}
        <div class="det-card">
          <div class="det-card-head">${(isBh || isGreBh) ? '<svg class="i" aria-hidden="true"><use href="#i-bolt"/></svg>' : ICO_FRP} <span>${svcTitle}</span></div>
          <div class="det-row"><span class="det-k">Service</span><span class="det-v">${stBadge(p.frp_up, p.frps_svc || 'service')}</span></div>
          <div class="det-row"><span class="det-k">Control Port</span><span class="det-v mono">${esc(String(p.frp_port || '—'))}<button type="button" class="det-copy" data-copy="${esc(String(p.frp_port || ''))}" title="Copy" aria-label="Copy">⧉</button></span></div>
          <div class="det-row"><span class="det-k">Traffic</span><span class="det-v mono">${esc(traffic)}</span></div>
          ${isBh ? `<div class="det-row"><span class="det-k">Ping / Latency</span><span class="det-v">${pingBadge(p)}</span></div>` : ''}
        </div>
      </div>
      <div class="peer-acts u-peer-acts-bar">
        ${isBh ? '' : `<button class="quantum-btn quantum-btn-secondary u-btn-30" data-peer-act="ping-${p.id}" onclick="peerAct('ping', ${p.id})">Ping</button>`}
        <button class="quantum-btn quantum-btn-secondary u-btn-30" onclick="openSwap(${p.id})">${esc(tr('', 'Swap carrier'))}</button>
        <button class="quantum-btn quantum-btn-secondary u-btn-30" onclick="editPeerPortsClick(${p.id})">Edit Peer</button>
        <button class="quantum-btn quantum-btn-secondary u-btn-30" onclick="showPeerToken(${p.id}, ${jsArg(nm)})">Bundle</button>
        <button class="quantum-btn quantum-btn-secondary u-btn-30" data-peer-act="restart-frps-${p.id}" onclick="peerAct('restart-frps', ${p.id})">Restart</button>
        <button class="quantum-btn quantum-btn-danger peer-remove-btn u-btn-30" data-peer-remove="${p.id}" onclick="peerRemoveClick(${p.id}, ${jsArg(nm)})">Remove</button>
      </div>
      <div id="peer-confirm-${p.id}" class="peer-confirm warnbox hidden"></div>
    </div>`;
  }).join('');
  box.querySelectorAll('[data-copy]').forEach(b => {
    b.onclick = () => {
      const v = b.dataset.copy;
      (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject())
        .then(() => { b.textContent = '✓'; b.classList.add('ok'); setTimeout(() => { b.textContent = '⧉'; b.classList.remove('ok'); }, 1200); })
        .catch(() => toastWarn('copy failed', v));
    };
  });
}

// ---- Tunnels list: one horizontal row per tunnel (status · view · delete) ----
let _tunnelDetail = null;   // null | 'main' | 'bagher' | peer id (number)

// ---- Matrix tunnel (tinc mesh): setup card on Setup, row + detail on Tunnel ----
async function loadMatrix() {
  try {
    window._matrixState = await api('/api/matrix/status');
  } catch (e) { window._matrixState = null; }
  renderMatrixSetup();
  renderTunnelsList();
  applyTunnelDetail(false);
  if (_tunnelDetail === 'matrix') renderMatrixDetail();
}

// Help uses its own enterprise modal; destructive confirmations stay independent.
const MX_HELP = {
  family: {
    title: 'Matrix transport family',
    paragraphs: [
      'IPv4 / IPv6 chooses the outer tinc server-to-server transport, not the user service address family.',
      'These are separate network families, but the current implementation supports only ONE Matrix pair per server. IPv4 and IPv6 Matrix pairs cannot run in parallel on the same server.',
      'For either choice, the internal mesh is IPv4 10.254.231.0/30 and public forwarded user ports use IPv4.'
    ]
  },
  port: {
    title: 'Tinc listener port',
    paragraphs: [
      'The tinc port is the private control/data listener, using TCP + UDP on BOTH ends. The default is 2097.',
      'Allow this port between the two servers on both ends. It is distinct from forwarded user ports, SSH port 22 and the panel port; do not reuse those listener ports.'
    ]
  },
  ports: {
    title: 'Forwarded user ports',
    paragraphs: [
      'Users connect to Iran IP:<port>. Matrix applies DNAT through qmx0 to the FOREIGN mesh address 10.254.231.2:<same port>, for TCP + UDP.',
      'The foreign service must listen on 10.254.231.2 or 0.0.0.0, not only 127.0.0.1. This forwarding uses IPv4 even when the outer tinc transport is IPv6.',
      'An existing Xray inbound on Iran :443 is NOT automatically routed through Matrix. Move or copy that inbound to the foreign server, preserving its UUID and Reality keys, and bind it to the mesh IP.',
      'Validate the foreign inbound first. Free Iran :443 ONLY as part of an explicit administrator cutover before forwarding that port. This help does not change live configurations.'
    ]
  }
};
function mxHelpButton(topic, label) {
  return `<button type="button" class="mx-help-btn" data-mx-help="${topic}" aria-label="${esc(tr('', label))}" aria-haspopup="dialog" aria-controls="mxHelpModal">?</button>`;
}
function mxHelpOpen(topic) {
  const help = MX_HELP[topic], ov = $('mxHelpModal');
  if (!help || !ov) return;
  $('mxHelpTitle').textContent = tr('', help.title);
  $('mxHelpBody').innerHTML = help.paragraphs.map(p => `<p>${esc(tr('', p))}</p>`).join('')
    + (topic === 'ports' ? `<div class="mx-help-route" dir="ltr">${esc(tr('', 'Iran :443 → Matrix → foreign :443 → Internet'))}</div>` : '');
  const close = () => modalHide(ov);
  $('mxHelpX').setAttribute('aria-label', tr('', 'Close'));
  $('mxHelpClose').textContent = tr('', 'Close');
  $('mxHelpX').onclick = $('mxHelpClose').onclick = close;
  ov.onclick = e => { if (e.target === ov) close(); };
  modalShow(ov, close);
  $('mxHelpClose').focus();
}
function mxSelectFamily(family, focus) {
  const group = $('mxFamilySeg');
  if (!group || !['ipv4', 'ipv6'].includes(family)) return;
  $('mxFamily').value = family;
  group.querySelectorAll('[data-mx-family]').forEach(b => {
    const selected = b.dataset.mxFamily === family;
    b.setAttribute('aria-checked', String(selected));
    b.tabIndex = selected ? 0 : -1;
    if (selected && focus) b.focus();
  });
}
let _mxSetupBusy = false;
function mxSetSetupBusy(busy) {
  _mxSetupBusy = busy;
  const box = $('mxState'), status = $('mxSetupStatus');
  if (box) box.setAttribute('aria-busy', String(busy));
  ['mxApplyBtn', 'mxRegisterBtn'].forEach(id => { const b = $(id); if (b) b.disabled = busy; });
  if (status) status.hidden = !busy;
}

function renderMatrixSetup() {
  // Keep in-flight setup feedback and the submitted fields intact during refresh.
  if (_mxSetupBusy) return;
  const st = window._matrixState, box = $('mxState'), badge = $('mxRoleBadge');
  if (!box || !st) { if (badge) badge.textContent = '—'; return; }
  badge.textContent = st.enabled ? (st.role === 'hub' ? tr('', 'Hub') : tr('', 'Node')) : tr('', 'off');
  badge.className = 'badge ' + (st.enabled ? 'ok' : 'dim');
  if (!st.enabled) {
    box.innerHTML = `
      <div class="u-flex-center-wrap10">
        <div class="fg"><div class="mx-field-label"><span id="mxFamilyLabel">${esc(tr('', 'Family'))}</span>${mxHelpButton('family', 'Help with Matrix transport family')}</div>
          <input type="hidden" id="mxFamily" value="ipv4">
          <div class="qs-seg mx-family-seg" id="mxFamilySeg" role="radiogroup" aria-labelledby="mxFamilyLabel" dir="ltr">
            <button type="button" role="radio" aria-checked="true" tabindex="0" data-mx-family="ipv4" data-no-i18n>IPv4</button>
            <button type="button" role="radio" aria-checked="false" tabindex="-1" data-mx-family="ipv6" data-no-i18n>IPv6</button>
          </div></div>
        <div class="fg"><div class="mx-field-label"><label for="mxPort">${esc(tr('', 'Tinc port'))}</label>${mxHelpButton('port', 'Help with Tinc port')}</div><input class="quantum-input u-w-120" id="mxPort" value="2097" inputmode="numeric" dir="ltr"></div>
        <div class="fg"><label for="mxV6">${esc(tr('', "This server's IPv6 (IPv6 family)"))}</label><input class="quantum-input u-mono" id="mxV6" placeholder="auto" dir="ltr"></div>
        <div class="fg u-flex-1"><div class="mx-field-label"><label for="mxPorts">${esc(tr('', 'Forwarded ports (comma list)'))}</label>${mxHelpButton('ports', 'Help with forwarded user ports')}</div><input class="quantum-input u-mono" id="mxPorts" placeholder="443, 8080" dir="ltr"></div>
      </div>
      <button type="button" class="quantum-btn quantum-btn-primary u-mt-8" id="mxApplyBtn">${esc(tr('', 'Apply Matrix Setup'))}</button>
      <div class="mx-setup-status u-mt-8" id="mxSetupStatus" role="status" aria-live="polite" hidden><span class="ent-spinner" aria-hidden="true"></span><span>${esc(tr('', 'Installing tinc or waiting for another package installation…'))} ${esc(tr('', 'Please keep this page open.'))}</span></div>
      <div class="u-mt-12">
        <p class="qs-hint">${esc(tr('', 'Foreign server? Paste the Matrix bundle from the Iran panel here and register it.'))}</p>
        <div class="u-flex-center-wrap10 u-mt-4">
          <input aria-label="Matrix bundle" class="quantum-input u-flex-1 u-mono" id="mxBundle" placeholder="hmx1_…" dir="ltr" autocomplete="off" spellcheck="false">
          <button type="button" class="quantum-btn quantum-btn-secondary" id="mxRegisterBtn">${esc(tr('', 'Register'))}</button>
        </div>
      </div>`;
    box.querySelectorAll('[data-mx-help]').forEach(b => { b.onclick = () => mxHelpOpen(b.dataset.mxHelp); });
    box.querySelectorAll('[data-mx-family]').forEach(b => {
      b.onclick = () => mxSelectFamily(b.dataset.mxFamily);
      b.onkeydown = e => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
        e.preventDefault();
        const family = e.key === 'Home' ? 'ipv4' : e.key === 'End' ? 'ipv6' : b.dataset.mxFamily === 'ipv4' ? 'ipv6' : 'ipv4';
        mxSelectFamily(family, true);
      };
    });
    $('mxApplyBtn').onclick = mxApplyClick;
    $('mxRegisterBtn').onclick = mxRegisterClick;
    return;
  }
  renderMatrixBody('mxState');
  if (st.role === 'hub') $('mxBridge') && ($('mxBridge').hidden = true);
}

function renderMatrixBody(targetId) {
  const st = window._matrixState;
  const box = $(targetId);
  if (!box || !st || !st.enabled) return;
  const peersHtml = (st.peers || []).map(p =>
    `<div class="det-row"><span class="det-k">${esc(p.name)} · ${esc(p.addr)}</span><span class="det-v"><span class="badge ${p.ping_ok ? 'ok' : 'err'}"><span class="dot"></span>${esc(tr('', p.ping_ok ? 'mesh up' : 'mesh down'))}</span> <span class="mono" data-no-i18n>${esc(p.ip)}</span></span></div>`).join('')
    || `<div class="det-row"><span class="det-k">${esc(tr('', 'No node registered yet — paste the bundle on the foreign panel.'))}</span></div>`;
  const hubPing = st.role === 'node'
    ? `<div class="det-row"><span class="det-k">${esc(tr('', 'Hub mesh ping'))}</span><span class="det-v"><span class="badge ${st.hub_ping_ok ? 'ok' : 'err'}"><span class="dot"></span>${esc(tr('', st.hub_ping_ok ? 'mesh up' : 'mesh down'))}</span></span></div>` : '';
  box.innerHTML = `
    <div class="det-grid">
      <div class="det-card">
        <div class="det-card-head">${ICO_SRV} <span>${esc(tr('', 'Service'))}</span></div>
        <div class="det-row"><span class="det-k">${esc(tr('', 'Role'))}</span><span class="det-v">${esc(tr('', st.role === 'hub' ? 'Hub (Iran)' : 'Node (foreign)'))}</span></div>
        <div class="det-row"><span class="det-k">${esc(tr('', 'Family'))}</span><span class="det-v mono" data-no-i18n>${esc(st.family)}</span></div>
        <div class="det-row"><span class="det-k">${esc(tr('', 'Tinc port'))}</span><span class="det-v mono" data-no-i18n>${esc(String(st.port))}</span></div>
        <div class="det-row"><span class="det-k">${esc(tr('', 'Service'))}</span><span class="det-v"><span class="badge ${st.service ? 'ok' : 'err'}"><span class="dot"></span>${esc(tr('', st.service ? 'Running' : 'Stopped'))}</span></span></div>
        ${hubPing}
      </div>
      <div class="det-card">
        <div class="det-card-head">${ICO_SRV} <span>${esc(tr('', 'Mesh nodes'))}</span></div>
        ${st.role === 'hub' ? peersHtml : `<div class="det-row"><span class="det-k">${esc(tr('', 'Hub'))}</span><span class="det-v mono" data-no-i18n>${esc(st.addr)}</span></div><div class="det-row"><span class="det-k">${esc(tr('', 'Mesh IP'))}</span><span class="det-v mono" data-no-i18n>${esc(st.ip || '')}</span></div>`}
      </div>
      <div class="det-card">
        <div class="det-card-head">${ICO_SRV} <span>${esc(tr('', 'Forwarded ports'))}</span></div>
        <div class="det-row"><span class="det-v mono" data-no-i18n>${esc((st.ports || []).join(', ') || '—')}</span></div>
      </div>
    </div>
    ${st.role === 'hub' && st.bundle ? `<div class="u-mt-8">
      <p class="qs-hint">${esc(tr('', 'Matrix bundle — paste it on the foreign panel to register that server:'))}</p>
      <textarea aria-label="Matrix bundle" class="quantum-input u-mono u-w-full" rows="3" readonly dir="ltr" onclick="this.select()">${esc(st.bundle)}</textarea>
    </div>` : ''}
    <div class="tc-acts u-flex u-wrap u-gap-8 u-mt-4">
      <button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" data-matrix-edit="${esc(targetId)}" onclick="matrixEditOpen()">${esc(tr('', 'Edit'))}</button>
      <button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" onclick="matrixRestartClick()">${esc(tr('', 'Restart'))}</button>
      <button type="button" class="quantum-btn quantum-btn-danger u-btn-30" onclick="matrixRemoveClick()">${esc(tr('', 'Remove Matrix'))}</button>
    </div>`;
}

async function mxApplyClick() {
  if (_mxSetupBusy) return;
  const ports = ($('mxPorts').value || '').split(/[ ,]+/).filter(Boolean).map(Number).filter(n => n > 0);
  const body = { family: $('mxFamily').value, port: Number($('mxPort').value) || 2097, ports, addr: ($('mxFamily').value === 'ipv6' && $('mxV6') ? $('mxV6').value.trim() : '') };
  mxSetSetupBusy(true);
  try {
    const r = await api('/api/matrix/setup', body);
    toastOk(tr('', 'Matrix hub started — copy the bundle to the foreign panel'));
    window._matrixState = r.state;
    window._matrixState.bundle = r.bundle;
    mxSetSetupBusy(false);
    renderMatrixSetup();
    renderTunnelsList();
  } catch (e) { toastErr(tr('', 'Matrix setup failed'), e.message); }
  finally { mxSetSetupBusy(false); }
}
async function mxRegisterClick() {
  if (_mxSetupBusy) return;
  const body = { bundle: ($('mxBundle').value || '').trim() };
  mxSetSetupBusy(true);
  try {
    const r = await api('/api/matrix/foreign-setup', body);
    toastOk(r.detail || tr('', 'Matrix node registered'));
    mxSetSetupBusy(false);
    await loadMatrix();
  } catch (e) { toastErr(tr('', 'Matrix registration failed'), e.message); }
  finally { mxSetSetupBusy(false); }
}
function matrixEditOpen() { return window.matrixEditPanelOpen(); }
function matrixRestartClick() {
  return api('/api/matrix/restart', {}).then(() => { toastOk(tr('', 'Matrix service restarted')); loadMatrix(); })
    .catch(e => toastErr(tr('', 'Matrix restart failed'), e.message));
}
function matrixRemoveClick() {
  entConfirm(tr('', 'Remove Matrix tunnel?'), tr('', 'The tinc mesh, its service and the forwarding rules are removed on this server. The other side keeps its own copy until removed there. The panel stays.'), tr('', 'Remove Matrix'))
    .then(ok => { if (ok) api('/api/matrix/remove', {}).then(() => { toastOk(tr('', 'Matrix removed')); if (_tunnelDetail === 'matrix') closeTunnelDetail(); loadMatrix(); }).catch(e => toastErr(tr('', 'Matrix removal failed'), e.message)); });
}

function renderMatrixDetail() {
  const st = window._matrixState, body = $('matrixDetailBody');
  if (!body) return;
  if (!st || !st.enabled) { _tunnelDetail = null; applyTunnelDetail(false); return; }
  $('mxDot').className = 'status-indicator ' + (st.service ? 'active' : 'offline');
  $('mxDotTxt').textContent = st.service ? tr('', 'Running') : tr('', 'Stopped');
  renderMatrixBody('matrixDetailBody');
  if (typeof renderTunnelOverview === 'function') renderTunnelOverview(_tunnelDetail);
}

function renderTunnelsList() {
  const card = $('tunnelsListCard'), box = $('tunnelsList');
  if (!card || !box) return;
  const L = window._lastLocal || {};
  const peers = tunPeerCache || [];
  const mx = window._matrixState;
  const b = (_sshfwdData || (window._lastDash && window._lastDash.bagher) || window._lastBagher || {});
  const bagherHasCfg = !!(b.is_active || b.has_config || (b.remote_host && b.remote_host.length) || (Array.isArray(b.ports) && b.ports.length));
  const hasMain = !!(L.frp_up || L.frp_svc || (L.gre && L.gre.exists) || (L.proxies || []).length);
  const rows = [];
  if (hasMain) {
    rows.push({
      kind: 'main',
      name: tr('', /iran/i.test(L.role || '') || L.frp_svc === 'frps' ? 'Main tunnel' : 'Tunnel to Iran'),
      ip: L.remote_pub || L.local_pub || '',
      state: vizState(L) || (L.frp_up ? 'ok' : 'down'),
      engine: tunEngine(L),
      ports: (L.proxies || []).length || null,
    });
  }
  peers.forEach(p => rows.push({
    kind: p.id,
    name: p.name || ('peer-' + p.id),
    ip: p.remote_pub || '',
    state: vizState(p) || ((p.frp_up || p.gre_up) ? 'ok' : 'down'),
    engine: p.engine || (p.frps_svc && p.frps_svc.includes('backhaul') ? (p.no_gre ? 'backhaul' : 'gre-backhaul') : 'frp'),
    ports: [].concat(p.raw_ports || p.ports || []).filter(Boolean).length || null,
  }));
  if (bagherHasCfg) {
    rows.push({
      kind: 'bagher',
      name: 'Bagher' + (b.name ? ' · ' + b.name : ''),
      ip: b.remote_host || '',
      state: (b.is_active && b.connected) ? 'ok' : (b.is_active ? 'warn' : 'down'),
      engine: 'bagher',
      ports: Array.isArray(b.ports) ? b.ports.length : null,
    });
  }
  if (mx && mx.enabled) {
    const mesh = matrixSummary(mx);
    rows.push({
      kind: 'matrix',
      name: 'Matrix tunnel',
      ip: mesh.remote || (mx.role === 'hub' ? tr('', 'Waiting for foreign node') : ''),
      state: mesh.state,
      engine: 'matrix-' + (mx.family || 'ipv4'),
      ports: (mx.ports || []).length || null,
    });
  }
  const visibleRows = typeof topologyFilterRows === 'function' ? topologyFilterRows(rows) : rows;
  // The empty group still has its topology diagram and Add Tunnel action.
  card.hidden = !visibleRows.length;
  const badge = $('tunnelsCountBadge');
  if (badge) badge.textContent = visibleRows.length ? String(visibleRows.length) : '—';
  if (!visibleRows.length) { box.innerHTML = ''; return; }
  const ICO_TRASH = '<svg class="i" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H8a2 2 0 01-2-2V6"/></svg>';
  box.innerHTML = visibleRows.map(r => {
    const eng = { frp: 'GRE + FRP', backhaul: 'Backhaul', 'gre-backhaul': 'Backhaul + GRE', bagher: 'Bagher' }[r.engine] || (r.engine && r.engine.startsWith('matrix-') ? 'Matrix · ' + r.engine.slice(7).toUpperCase() : '—');
    // string args must be esc()aped like jsArg: raw JSON quotes break the attribute
    const arg = typeof r.kind === 'number' ? String(r.kind) : esc(JSON.stringify(r.kind));
    const stTxt = r.state === 'ok' ? 'active' : r.state === 'warn' ? 'degraded' : 'down';
    const acts = [];
    if (r.kind === 'main') {
      acts.push(`<button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" data-peer-act="restart-frps-0" onclick="peerAct('restart-frps', 0)">${esc(tr('', 'Restart'))}</button>`);
    } else if (r.kind === 'bagher') {
      acts.push(b.is_active
        ? `<button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" onclick="bagherStopTunnelClick()">${esc(tr('', 'Stop'))}</button>`
        : `<button type="button" class="quantum-btn quantum-btn-primary u-btn-30" onclick="bagherStartClick()">${esc(tr('', 'Start'))}</button>`);
    } else if (r.kind === 'matrix') {
      acts.push(`<button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" onclick="matrixRestartClick()">${esc(tr('', 'Restart'))}</button>`);
    } else {
      if (r.engine !== 'backhaul') acts.push(`<button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" data-peer-act="ping-${r.kind}" onclick="peerAct('ping', ${r.kind})">${esc(tr('', 'Ping'))}</button>`);
      acts.push(`<button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" data-peer-act="restart-frps-${r.kind}" onclick="peerAct('restart-frps', ${r.kind})">${esc(tr('', 'Restart'))}</button>`);
    }
    const sub = r.kind === 'bagher' ? 'SSH + FRP' : (typeof r.kind === 'number' ? '#' + r.kind : '');
    return `<div class="tnl-row tnl-${r.state}">
      <div class="tnl-name">
        <span class="status-indicator ${r.state === 'ok' ? 'active' : 'offline'}"><span class="dot"></span></span>
        <span class="tnl-name-col">
          <button type="button" class="tnl-link" onclick="openTunnelDetail(${arg})" title="${esc(tr('', 'Tunnel settings'))}">${esc(r.name)}</button>
          ${sub ? `<small data-no-i18n>${esc(sub)}</small>` : ''}
        </span>
      </div>
      <div class="tnl-ip mono" data-no-i18n>${esc(r.ip || '—')}</div>
      <div class="tnl-eng"><span class="badge info" data-no-i18n>${esc(eng)}</span></div>
      <div class="tnl-ports mono" data-no-i18n>${r.ports || '—'}</div>
      <div class="tnl-state"><span class="badge ${r.state === 'ok' ? 'ok' : r.state === 'warn' ? 'warn' : 'err'}"><span class="dot"></span>${esc(tr('', stTxt))}</span></div>
      <div class="tnl-acts">
        ${acts.join('')}
        <button type="button" class="quantum-btn quantum-btn-ghost u-btn-30" onclick="openTunnelDetail(${arg})" title="${esc(tr('', 'View'))}" aria-label="${esc(tr('', 'View'))}"><svg class="i" aria-hidden="true"><use href="#i-eye"/></svg></button>
        <button type="button" class="quantum-btn quantum-btn-danger u-btn-30" onclick="tunnelListRemove(${arg}, ${jsArg(String(r.name))})" title="${esc(tr('', 'Delete'))}" aria-label="${esc(tr('', 'Delete'))}">${ICO_TRASH}</button>
      </div>
    </div>`;
  }).join('');
}

// Delete from the table reuses the same backend flows. Peer rows confirm with
// the global modal: the inline arm/undo box lives inside the status card,
// which is hidden while the table is the active view.
async function tunnelListRemove(kind, name) {
  if (kind === 'matrix') return matrixRemoveClick();
  if (kind === 'main') { const b = $('removeTunnelBtn'); if (b) b.click(); return; }
  if (kind === 'bagher') { if (typeof cleanBagherTunnelClick === 'function') cleanBagherTunnelClick(); return; }
  const ok = await entConfirm(
    tr('', 'Remove tunnel?'),
    docTpl('Remove {0} (#{1})? GRE + frps go away; other tunnels keep running. The panel stays.', [name, String(kind)]),
    tr('', 'Remove')
  );
  if (ok) removePeer(kind, name);
}

// Detail (drill-in) mode: View opens one tunnel's full settings and hides the rest.
function openTunnelDetail(kind) { if (typeof topologySelectForTunnel === 'function') topologySelectForTunnel(kind); _tunnelDetail = kind; if (kind === 'matrix') renderMatrixDetail(); applyTunnelDetail(true); }
function closeTunnelDetail() { _tunnelDetail = null; applyTunnelDetail(false); }

function applyTunnelDetail(scroll) {
  const tab = $('tab-tunnel'); if (!tab) return;
  const mode = _tunnelDetail;
  // auto-close when the open tunnel no longer exists (removed / not set up)
  if (mode && typeof mode === 'number' && !(tunPeerCache || []).some(p => p.id === mode)) _tunnelDetail = null;
  if (mode === 'main') {
    const L = window._lastLocal || {};
    if (!(L.frp_up || L.frp_svc || (L.gre && L.gre.exists) || (L.proxies || []).length)) _tunnelDetail = null;
  }
  const m = _tunnelDetail;
  tab.classList.toggle('td-mode', !!m);
  tab.classList.toggle('td-main', m === 'main');
  tab.classList.toggle('td-peer', !!m && m !== 'main');
  // list mode hides every tunnel-specific card — the table is the overview.
  // All of them open with View on the main tunnel: status, rescue, fleet
  // health, tunnel health, carriers and the GRE wrap.
  const hide = !m ? ['tunnelStatusCard', 'rescueCard', 'fleetCard', 'tunnelHealthCard', 'carriersCard', 'carrierCard', 'limitsCard', 'matrixDetailCard'] : (m === 'main'
    ? ['tunnelsListCard', 'dialCard', 'matrixDetailCard']
    : (m === 'matrix'
      ? ['tunnelsListCard', 'tunnelStatusCard', 'rescueCard', 'fleetCard', 'tunnelHealthCard', 'carriersCard', 'carrierCard', 'limitsCard', 'dialCard', 'tunnelsEmpty']
      : ['tunnelsListCard', 'fleetCard', 'limitsCard', 'tunnelHealthCard', 'carriersCard', 'carrierCard', 'dialCard', 'rescueCard', 'matrixDetailCard']));
  hide.forEach(id => { const c = $(id); if (c) c.classList.add('td-hide'); });
  ['tunnelsListCard', 'tunnelStatusCard', 'rescueCard', 'fleetCard', 'limitsCard', 'tunnelHealthCard', 'carriersCard', 'carrierCard', 'dialCard', 'matrixDetailCard']
    .filter(id => !hide.includes(id)).forEach(id => { const c = $(id); if (c) c.classList.remove('td-hide'); });
  const mxCard = $('matrixDetailCard');
  if (mxCard) mxCard.hidden = m !== 'matrix';
  const emptySlot = $('tunnelsEmpty');
  if (emptySlot) emptySlot.classList.toggle('td-hide', !!m || !!window._matrixState?.enabled);
  // the active peer card is marked on every rebuild (renderPeers rebuilds the DOM)
  document.querySelectorAll('#peerCards > .peer-card.td-keep').forEach(c => c.classList.remove('td-keep'));
  if (m && m !== 'main') { const c = $('peer-card-' + m); if (c) c.classList.add('td-keep'); }
  const bar = $('tunnelDetailBar'); if (bar) bar.classList.toggle('td-keep', !!m);
  const ttl = $('tunnelDetailTitle');
  if (ttl) {
    ttl.textContent = m === 'main' ? tr('', 'Main tunnel settings')
      : m === 'matrix' ? tr('', 'Matrix tunnel')
      : m === 'bagher' ? tr('', 'Bagher tunnel settings')
      : (m ? tr('', 'Tunnel settings') + ' — ' + String(((tunPeerCache || []).find(p => p.id === m) || {}).name || ('peer-' + m)) : '');
  }
  if (typeof topologyDisplayMode === 'function') topologyDisplayMode();
  if (m && scroll && bar && bar.scrollIntoView) bar.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (typeof renderTunnelOverview === 'function') renderTunnelOverview(m);
}
// Two-step remove (inline confirm, no modal): 1st click arms 5s + Undo,
// 2nd click while armed deletes. Same from Tunnel tab or Dashboard summary.
function peerRemoveClick(peerId, name) {
  const armed = document.querySelector(`[data-peer-remove="${peerId}"].armed`);
  if (armed) removePeer(peerId, name);
  else armRemovePeer(peerId, name);
}
// The global topbar identifies the host, never the selected tunnel or engine.
// Values sit in <bdi> so addresses keep their order in Persian.
const LS_ENGINE = { frp: 'GRE + FRP', backhaul: 'Backhaul (no GRE)', 'gre-backhaul': 'Backhaul (with GRE)', bagher: 'Bagher' };
function linkStrip() {
  // (phase 11, requirement 1) The management panel must not show its own
  // host/IP in the fixed top bar — the roleLine stays empty.
  const el = $('roleLine');
  if (el) { el.innerHTML = ''; el.title = ''; }
}
// Engine of the base tunnel: recorded, else derived from the running unit.
function tunEngine(st) {
  if (!st) return '';
  const svc = st.frp_svc || '';
  if (st.engine || st.tunnel_engine) return st.engine || st.tunnel_engine;
  if (svc.startsWith('backhaul')) return st.gre && st.gre.exists ? 'gre-backhaul' : 'backhaul';
  return (svc || (st.gre && st.gre.exists)) ? 'frp' : '';
}
function renderTunnel(st) {
  const gre = st.gre || {};
  const hasMain = !!(gre.exists || st.frp_up || st.frp_svc || (st.proxies || []).length);
  const up = !!(gre.exists || st.frp_up);
  const eng = tunEngine(st);
  const usesGre = eng === 'frp' || eng === 'gre-backhaul' || !!gre.exists;
  const isIran = /iran/i.test(st.role || '') || st.frp_svc === 'frps' || (st.frp_svc || '').startsWith('backhaul-server');
  const bhSvc = (st.frp_svc || '').startsWith('backhaul');
  const d = $('tunnelDot');
  if (d) {
    d.className = 'status-indicator ' + (!hasMain ? '' : (up ? 'active' : 'offline'));
    $('tunnelDotTxt').textContent = !hasMain ? tr('', 'Not set up') : tr('', up ? 'Up' : 'Down');
  }
  const svcBadge = st.frp_up
    ? `<span class="badge ok"><span class="dot"></span><bdi data-no-i18n>${esc(st.frp_svc || 'frp')}</bdi></span>`
    : `<span class="badge err"><span class="dot"></span><bdi data-no-i18n>${esc(st.frp_svc || 'service')}</bdi> · ${esc(tr('', 'stopped'))}</span>`;
  const ports = ((st.proxy_ports && st.proxy_ports.length) ? st.proxy_ports : (st.proxies || [])).join(', ') || '—';
  // the user's name for the other server when there is one
  const title = st.name ? st.name + (st.remote_pub ? ' · ' + st.remote_pub : '') : tr('', 'Tunnel') + (st.remote_pub ? ' · ' + st.remote_pub : '');
  let mainRate = linkRate('main', st.rx, st.tx, _statusCountersAt);
  const dashT = window._lastDash && window._lastDash.traffic;
  if (!mainRate && st.rx == null && !(tunPeerCache || []).length && dashT && dashT.speed_down != null) mainRate = { dn: dashT.speed_down, up: dashT.speed_up };
  const mainPing = linkPing(st);
  const mainViz = !hasMain ? '' : tunViz({
    state: vizState(st) || (up ? 'ok' : 'down'),
    here: tr('', 'This server'), hereSub: tr('', isIran ? 'Iran' : 'Foreign') + (st.local_pub ? ' · ' + st.local_pub : ''),
    there: st.name || tr('', isIran ? 'Foreign server' : 'Iran server'), thereSub: st.remote_pub || gre.peer_ip || st.gre_peer || '',
    tags: [[bhSvc ? 'Backhaul' : 'FRP', 'eng'], [eng !== 'frp' ? st.transport : '', ''], [usesGre ? 'GRE' : '', 'gre']],
    gre: usesGre, lat: mainPing.ok ? mainPing.txt : null, rate: mainRate,
    ports: (st.proxy_ports && st.proxy_ports.length) ? st.proxy_ports : (st.proxies || []),
  });
  // Main tunnel card: the same detail rows as a peer card. GRE rows only where
  // the engine uses GRE (a standalone Backhaul server has no gre-tunnel).
  const mainCard = !hasMain ? '' : `
    <div class="tunnel-card peer-card main-card u-peer-card-wide" id="peer-card-main">
      <div class="tc-header u-flex-wrap-gap8">
        <div class="u-flex-center-gap10">
          <span class="status-indicator ${up ? 'active' : 'offline'}"><span class="dot"></span></span>
          <b class="u-fs-16-tx" data-no-i18n>${esc(title)}</b>
          ${eng ? '<span class="badge info" data-no-i18n>' + esc(LS_ENGINE[eng] || eng) + '</span>' : ''}
          <span class="badge ${up ? 'ok' : 'err'}"><span class="dot"></span>${esc(tr('', up ? 'Active' : 'Down'))}</span>
          ${(usesGre && !st.ping_ok && st.frp_up) ? '<span class="badge info"><span class="dot"></span>' + esc(tr('fleet_frp_only', 'FRP only')) + '</span>' : ''}
          <button type="button" class="quantum-btn quantum-btn-ghost u-btn-30" onclick="renameLink('main', ${jsArg(st.name || '')})">${esc(tr('', 'Rename'))}</button>
        </div>
      </div>
      ${mainViz}
      <div class="det-grid">
        <div class="det-card">
          <div class="det-card-head">${ICO_SRV} <span>${esc(tr('', 'Server'))}</span></div>
          <div class="det-row"><span class="det-k">${esc(tr('', 'Role'))}</span><span class="det-v">${esc(tr('', isIran ? 'Iran' : 'Foreign'))}</span></div>
          <div class="det-row"><span class="det-k">${esc(tr('', 'Other server'))}</span><span class="det-v mono">${esc(st.remote_pub || gre.peer_ip || st.gre_peer || '—')}</span></div>
          <div class="det-row"><span class="det-k">${esc(tr('', 'Forwarded'))}</span><span class="det-v" title="${esc(ports)}">${portCount(ports)}<button type="button" class="det-copy u-ml-5" onclick="editMainPortsClick()" title="Edit Ports" aria-label="Edit ports"><svg class="i" aria-hidden="true"><use href="#i-edit"/></svg></button></span></div>
        </div>
        ${usesGre ? `<div class="det-card">
          <div class="det-card-head">${ICO_GRE} <span>${esc(tr('', 'GRE Tunnel'))}</span></div>
          <div class="det-row"><span class="det-k">${esc(tr('', 'Interface'))}</span><span class="det-v"><span class="badge ${gre.exists ? 'ok' : 'err'}"><span class="dot"></span><bdi data-no-i18n>${esc(gre.name || 'gre-tunnel')}</bdi>${gre.exists ? '' : ' · ' + esc(tr('', 'missing'))}</span></span></div>
          <div class="det-row"><span class="det-k">${esc(tr('', 'Inner address'))}</span><span class="det-v mono">${esc(gre.inner || '—')}</span></div>
          <div class="det-row"><span class="det-k">${esc(tr('', 'Ping / Latency'))}</span><span class="det-v">${pingBadge(st)}</span></div>
        </div>` : ''}
        <div class="det-card">
          <div class="det-card-head">${bhSvc ? '<svg class="i" aria-hidden="true"><use href="#i-bolt"/></svg>' : ICO_FRP} <span>${esc(tr('', bhSvc ? 'Backhaul Service' : 'FRP Service'))}</span></div>
          <div class="det-row"><span class="det-k">${esc(tr('', 'Service'))}</span><span class="det-v">${svcBadge}</span></div>
          <div class="det-row"><span class="det-k">${esc(tr('', 'Control port'))}</span><span class="det-v mono">${esc(String(st.frp_port || st.bind_port || '—'))}</span></div>
          ${st.transport ? `<div class="det-row"><span class="det-k">${esc(tr('', 'Transport'))}</span><span class="det-v mono">${esc(st.transport)}</span></div>` : ''}
        </div>
      </div>
      <div class="peer-acts u-peer-acts-bar">
        ${usesGre ? `<button class="quantum-btn quantum-btn-secondary u-btn-30" data-peer-act="ping-0" onclick="peerAct('ping', 0)">${esc(tr('', 'Ping'))}</button>` : ''}
        ${st.carrier_id ? `<button class="quantum-btn quantum-btn-secondary u-btn-30" onclick="openSwap(0)">${esc(tr('', 'Swap carrier'))}</button>` : ''}
        <button class="quantum-btn quantum-btn-secondary u-btn-30" onclick="editMainPortsClick()">${esc(tr('', 'Edit Tunnel'))}</button>
        ${isIran ? `<button class="quantum-btn quantum-btn-secondary u-btn-30" onclick="copyMainIranBundle()">${esc(tr('', 'Copy Bundle'))}</button>` : ''}
        ${usesGre ? `<button class="quantum-btn quantum-btn-secondary u-btn-30" data-peer-act="restart-gre-0" onclick="peerAct('restart-gre', 0)">${esc(tr('', 'Restart GRE'))}</button>` : ''}
        ${st.frp_svc ? `<button class="quantum-btn quantum-btn-secondary u-btn-30" data-peer-act="restart-engine-0" onclick="peerAct('restart-engine', 0)">${esc(tr('', 'Restart Service'))}</button>` : ''}
      </div>
    </div>`;
  $('tunnel').innerHTML = mainCard;
  window._lastLocal = st;

  // Server-wide actions only once a tunnel exists; Carrier only where GRE runs.
  const acts = $('tunnelActs');
  if (acts) acts.classList.toggle('hidden', !hasMain);
  const hint = $('tuneHint');
  if (hint) hint.classList.toggle('hidden', !hasMain);
  const cyc = $('tunnelCarrierCycleBtn');
  if (cyc) cyc.classList.toggle('hidden', !usesGre);
  const rb = $('restoreBtn');
  if (rb) rb.classList.toggle('hidden', !st.tune_backup);

  renderTunChips(st);
  renderCarriers();
}
// shared cache: refresh() fills it from /api/status before renderTunChips runs
let tunPeerCache = null;
// "1020, 1030, 10000-10050" -> "3 ports": the full list overflowed the card;
// the port chips above the details show them.
function portCount(list) {
  const n = String(list || '').split(/[ ,]+/).filter(x => x && x !== '—').length;
  return n ? `<span class="det-count">${n} ${esc(tr('', n === 1 ? 'port' : 'ports'))}</span>` : '—';
}
// One-line health chips per tunnel (compact status at a glance):
// legacy/base tunnel first, then every peer. Each chip shows live/dot,
// name, ping and traffic; clicking jumps to the peer row in the table.
// Compact by design: the Tunnel tab stays scannable with 5 peers.
// The chip states follow the link's health: a tunnel whose GRE ping goes
// unanswered but whose session is up (FRP only) is connected, not down.
function chipState(o) {
  const v = vizState(o) || ((o.frp_up || o.gre_up || (o.gre && o.gre.exists)) ? 'ok' : 'down');
  const p = linkPing(o);
  return { v, txt: p.ok ? p.txt : tr('', v === 'ok' ? 'connected' : v === 'warn' ? 'degraded' : 'down') };
}
function renderTunChips(st) {
  const box = $('tunChips');
  if (!box) return;
  const chips = [];
  if (st && (st.gre.exists || st.frp_up || (st.proxies || []).length)) {
    chips.push({
      key: 'base',
      name: tr('', 'Tunnel'),
      up: chipState(st).v !== 'down',
      ping: chipState(st).txt,
      sub: esc(st.frp_svc || 'frp') + ' :' + esc(st.frp_port || st.bind_port || '?'),
    });
  }
  (tunPeerCache || []).forEach((p, i) => {
    const cs = chipState(p);
    const traffic = (p.rx != null && p.tx != null)
      ? ('↓ ' + fmtBytes(p.rx) + ' · ↑ ' + fmtBytes(p.tx)) : null;
    chips.push({
      key: 'peer-' + (p.id ?? i),
      name: p.name || ('peer-' + (p.id ?? (i + 1))),
      up: cs.v !== 'down',
      ping: cs.txt,
      sub: traffic || ((p.ports || []).join(', ') || '—'),
    });
  });
  // One tunnel: its card already says all of this.
  if (chips.length < 2) { box.innerHTML = ''; return; }
  box.innerHTML = chips.map(c =>
    `<button class="tun-chip" data-chip="${esc(c.key)}"><span class="ent-st ${c.up ? 'on' : 'off'}"><i></i></span><span>${esc(c.name)}</span><span class="qs-hint">${esc(c.ping)} · ${esc(c.sub)}</span></button>`
  ).join('');
  box.querySelectorAll('[data-chip]').forEach(b => b.onclick = () => {
    const key = b.dataset.chip;
    const cards = document.querySelectorAll('#peerCards .peer-card');
    const idx = key === 'base' ? -1 : chips.findIndex(c => c.key === key) - (chips.length - (tunPeerCache || []).length);
    const target = key === 'base' ? $('tunnelStatusCard') : (cards[idx] || $('peerCards'));
    if (target && target.scrollIntoView) target.scrollIntoView({behavior: 'smooth', block: 'start'});
  });
}
// applyLegacyVisibility hides the legacy host-operator nav entries and
// bounces the user off those tabs when the surface is disabled.
let _legacyApplied = null;
function applyLegacyVisibility(on) {
  if (_legacyApplied === on) return;
  _legacyApplied = on;
  // Topology manages agents as well as legacy tunnels. Keep the page and
  // hide only its host-operator controls when legacy operations are off.
  const topology = $('tab-tunnel');
  if (topology) topology.classList.toggle('topo-managed-only', !on);
  const legacyTabs = ['agents', 'cluster', 'setup', 'xray', 'watchdog'];
  legacyTabs.forEach(t => {
    const btn = document.querySelector('.sidebar-nav [data-tab="' + t + '"]');
    if (btn) btn.classList.toggle('hidden', !on);
    const page = $('tab-' + t);
    if (page && !on) page.hidden = true;
  });
  if (!on) {
    const cur = document.querySelector('.sidebar-nav [data-tab].on');
    if (cur && legacyTabs.includes(cur.dataset.tab)) goTab('dashboard');
  }
}

async function refresh() {
  let ok = true;
  try {
    const s = await api('/api/status');
    _statusCountersAt = s.counters_at || null;
    // M3: legacy host-operator pages hidden unless the operator turned
    // them on (legacy_enabled in panel.json / GRE_PANEL_LEGACY=1). The
    // mesh management surface (/ui/mesh) is unaffected.
    applyLegacyVisibility(!!s.legacy_enabled);
    // peers first: renderTunChips (called inside renderTunnel) reads the cache
    tunPeerCache = s.peers || null;
    if (s.local && Object.prototype.hasOwnProperty.call(s.local, 'matrix')) {
      const bundle = window._matrixState && window._matrixState.bundle;
      window._matrixState = s.local.matrix ? { ...s.local.matrix, bundle: bundle || '' } : { enabled: false };
      renderMatrixSetup();
    }
    renderTunnel(s.local);
    renderPeers(s.peers);
    updatePeerHints(s);
    if (typeof uiObserve === 'function') uiObserve(s);
    linkStrip(s);
    if (typeof renderTunnelOverview === 'function') renderTunnelOverview(_tunnelDetail);
    if (s.local) {
      const isForeign = /foreign/i.test(s.local.role || '') || (s.local.frp_svc === 'frpc');
      const ap = $('setupAddPeerStep');
      if (ap) ap.hidden = isForeign;
    }
  } catch(e) {
    reportErr('status', e);
    { const g0 = $('dashGrid'); if (g0) g0.classList.remove('dash-loading'); }
    const pc = $('peerCards');
    if (pc && !pc.children.length) pc.innerHTML = stateError(e.message, 'status');
    ok = false;
  }
  refreshDash();
  loadCarrier().catch(e => reportErr('carrier', e));
  return ok;
}
// peer add-form: prefill Iran IP + suggest next control port / GRE pair
let setupDefaults = null;
async function updatePeerHints(s) {
  try {
    const d = setupDefaults || {};
    if (!$('pLocalPub').value) $('pLocalPub').value = d.local_public || '';
    const n = (s && s.peer_count) || 0;
    const hint = $('peerCountHint');
    if (hint) hint.textContent = docTpl('{0} / {1} tunnels', [n, (s && s.peer_max) || 10]);
    // Suggest a control port and GRE pair no tunnel here uses yet.
    const peers = (s && s.peers) || [], L = (s && s.local) || {};
    const usedPorts = new Set([L.frp_port, L.bind_port, ...peers.map(p => p.frp_port)].filter(Boolean).map(Number));
    const usedGre = new Set([(L.gre && L.gre.inner || '').split('/')[0], ...peers.map(p => p.local_gre)].filter(Boolean));
    let port = 7001;
    while (usedPorts.has(port)) port++;
    let k = n + 1;
    while (usedGre.has('10.1' + k + '.0.2') && k < 99) k++;
    if (!$('pFrpPort').value) $('pFrpPort').value = port;
    if (!$('pLocalGre').value) $('pLocalGre').value = '10.1' + k + '.0.2';
    if (!$('pPeerGre').value) $('pPeerGre').value = '10.1' + k + '.0.1';
  } catch(e) { reportErr('peers', e); }
}
$('addPeerBtn').onclick = async () => {
  const b = $('addPeerBtn');
  b.disabled = true;
  const oldTxt = b.textContent;
  b.innerHTML = '<span class="ent-spinner"></span> Adding…';
  $('peerToken').classList.add('hidden');
  $('peerWarn').classList.add('hidden');
  try {
    const pEng = $('pEngine') ? $('pEngine').value : 'frp';
    const pTrans = $('pTransport') ? $('pTransport').value : 'tcp';
    const body = {
      role: 'add-peer',
      engine: pEng,
      transport: pTrans,
      frp_transport: pEng === 'frp' ? pTrans : '',
      name: $('pName').value.trim(),
      local_public: $('pLocalPub').value.trim(),
      remote_public: $('pRemotePub').value.trim(),
      local_gre: $('pLocalGre') ? $('pLocalGre').value.trim() : '',
      peer_gre: $('pPeerGre') ? $('pPeerGre').value.trim() : '',
      frp_port: parseInt($('pFrpPort').value, 10),
      ports: $('pPorts').value,
      accept_udp: !!($('pAcceptUdp') && $('pAcceptUdp').checked && !$('wrapPeerUdp').classList.contains('hidden')),
      autogen: true,
    };
    let r;
    try {
      r = await api('/api/setup', body);
    } catch(e) {
      // 409 = port already served by another tunnel — show it inline,
      // same for a stale quantum.sh on this host (E-INSTALL-02 "Unknown command"):
      // tell the user to update instead of a bare failure.
      if (/already served|already used|peer table full/i.test(e.message)) {
        const w = $('peerWarn');
        w.innerHTML = '' + esc(e.message);
        w.classList.remove('hidden');
        toastWarn('pick a different port', e.code ? '[' + e.code + ']' : '');
        b.disabled = false;
        b.textContent = oldTxt;
        return;
      }
      if (/Unknown command|old version/i.test(e.message)) {
        const w = $('peerWarn');
        w.innerHTML = esc(e.message) + '<br>' + esc(tr('', 'Install the latest version in the Update tab, then add the server again.'));
        w.classList.remove('hidden');
        toastWarn('panel files outdated', e.code ? '[' + e.code + ']' : '');
        b.disabled = false;
        b.textContent = oldTxt;
        return;
      }
      throw e;
    }
    const out = $('peerOut');
    out.classList.remove('hidden');
    out.textContent = (r.steps || []).join('\n');
    if (r.bundle || r.token) renderBundleBox($('peerToken'), r.bundle || r.token);
    toastOk(tr('', 'Tunnel added'), $('pName').value.trim() || tr('', 'new server'));
    ['pName', 'pRemotePub', 'pPorts', 'pFrpPort', 'pLocalGre', 'pPeerGre'].forEach(id => { $(id).value = ''; });
    refresh();
  } catch(e) { toastErr(tr('', 'Could not add the tunnel'), e.message); }
  b.disabled = false;
  b.textContent = oldTxt;
};
// ---- dashboard ----
const NA = 'N/A';
const fmtBytes = n => {
  if (n == null) return NA;
  const u = ['B','KB','MB','GB','TB'];
  let i = 0, v = n;
  while (v >= 1024 && i < u.length-1) { v /= 1024; i++; }
  return (i === 0 ? v : v.toFixed(1)) + ' ' + u[i];
};
const fmtRate = bps => {
  if (bps == null || !isFinite(bps)) return NA;
  const u = ['B/s','KB/s','MB/s','GB/s'];
  let i = 0, v = bps;
  while (v >= 1024 && i < u.length-1) { v /= 1024; i++; }
  return v.toFixed(1) + ' ' + u[i];
};
// Axis labels share the unit of the top gridline (0.5 MB/s, not 512 KB/s),
// with at most one decimal and none when whole.
const fmtAxis = (bps, unit) => {
  const u = ['B/s','KB/s','MB/s','GB/s'];
  const i = Math.max(0, Math.min(3, Math.round(Math.log(unit || 1) / Math.log(1024))));
  return (Math.round((bps || 0) / Math.pow(1024, i) * 10) / 10) + ' ' + u[i];
};
const fmtSecs = s => {
  if (s == null) return NA;
  const d = Math.floor(s/86400), h = Math.floor(s%86400/3600), m = Math.floor(s%3600/60);
  if (d > 0) return d + 'd ' + h + 'h';
  if (h > 0) return h + 'h ' + m + 'm';
  return m + 'm';
};
const dr = (k, v) => `<div class="dr"><span class="k">${esc(k)}</span><span>${esc(v ?? NA)}</span></div>`;
let dashRange = '24h';
document.querySelectorAll('[data-range]').forEach(b => b.onclick = () => {
  dashRange = b.dataset.range;
  document.querySelectorAll('[data-range]').forEach(x => x.setAttribute('aria-pressed', x === b));
  const cv = $('trafficChart');
  if (cv) { cv._forceAnim = true; cv._ymax = null; }
  refreshDash();
});

function hydrateCachedTraffic() {
  try {
    const raw = localStorage.getItem('quantum_server_traffic_cache');
    if (!raw) return;
    const cache = JSON.parse(raw);
    // Never hydrate pre-migration tunnel counters as server totals.
    if (!cache || cache.scope !== 'server' || !cache.traffic) return;
    const t = cache.traffic;
    setTraffic(t, null, null);
    if (cache.history && cache.history.length >= 2) {
      setTimeout(() => {
        drawChart(cache.history, false);
        if (typeof drawActivityChart === 'function') drawActivityChart(cache.history, false);
      }, 20);
    }
  } catch (e) {}
}
try { hydrateCachedTraffic(); } catch (e) {}

// Throughput chart: cumulative counters to interval rate.
function drawChart(hist, isDown) {
  const cv = $('trafficChart');
  if (!cv) return;
  cv._isDown = isDown;
  if (hist) cv._hist = hist;

  const light = (document.body && document.body.dataset.t === 'light') ||
    (document.documentElement && document.documentElement.dataset.t === 'light');

  // Palette: cyan download, violet upload, down red.
  const C_GRID = light ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.06)';
  const C_AXIS = light ? 'rgba(24,24,27,0.65)' : 'rgba(255,255,255,0.6)'; // >= 4.5:1 on the card
  const C_IDLE = light ? 'rgba(24,24,27,0.65)' : 'rgba(255,255,255,0.6)';

  const dpr = window.devicePixelRatio || 1;
  const W = cv.clientWidth || (cv.parentElement ? cv.parentElement.clientWidth : 600) || 600;
  const H = 260;
  if (cv.width !== W * dpr || cv.height !== H * dpr) {
    cv.width = W * dpr;
    cv.height = H * dpr;
  }
  const ctx = cv.getContext('2d');

  const padL = 46, padR = 10, padT = 18, padB = 24;
  const iw = Math.max(10, W - padL - padR), ih = Math.max(10, H - padT - padB);
  cv._padL = padL;
  cv._iw = iw;

  const pts = (hist || []).filter(p => p && p.t != null && p.down != null && p.up != null && p.known !== false);
  if (pts.length < 2) {
    cv._series = [];
    if (cv._animId) { cancelAnimationFrame(cv._animId); cv._animId = null; }
    cv._peak = null; cv._peakRange = null;
    cv._ymax = null; cv._viewNow = null;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = C_IDLE; ctx.font = '12px -apple-system, system-ui, sans-serif'; ctx.textAlign = 'center';
    if (pts.length === 0) {
      ctx.fillText('No history yet', W/2, H/2 - 9);
      ctx.fillText('collecting every 5s while the panel runs', W/2, H/2 + 9);
    } else {
      ctx.fillText('Collecting… need at least 2 samples', W/2, H/2);
    }
    return;
  }

  // per-interval bytes/sec for up & down
  const series = [];
  const hi = {down: pts[0].down || 0, up: pts[0].up || 0};
  // Bytes moved from a to b. A drop is a reset and counts nothing; climbing
  // back from a dip to the value before it is measured from that value. Older
  // panels stored a 0 point when they read no interface, and the way back up
  // drew the whole lifetime total as one interval: a spike of hundreds of MB/s
  // that grew with the total.
  const moved = (a, b, k) => {
    const av = a[k] != null ? a[k] : hi[k], bv = b[k] != null ? b[k] : av;
    let d = Math.max(0, bv - av);
    if (av < hi[k] && bv >= hi[k]) d = bv - hi[k];
    if (bv >= hi[k] || bv > av) hi[k] = bv; // growth below it: a real reset, new baseline
    return d;
  };
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i-1], b = pts[i];
    const dt = (b.t - a.t) || 1;
    const dd = moved(a, b, 'down') / dt, du = moved(a, b, 'up') / dt;
    const dtot = dd + du;
    // Above 100 Gbit/s is a counter glitch, not traffic: older panels added the
    // whole main-NIC counter when the tunnel interface went away.
    const GLITCH = 12.5e9;
    if (dd > GLITCH || du > GLITCH || dtot > 2 * GLITCH) continue;
    series.push({t: b.t, down: dd, up: du, total: dtot, conns: b.conns || 0});
  }
  cv._series = series;

  const vals = series.filter(Boolean);
  if (!vals.length) {
    if (cv._animId) { cancelAnimationFrame(cv._animId); cv._animId = null; }
    cv._peak = null; cv._peakRange = null;
    cv._ymax = null; cv._viewNow = null;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = C_IDLE; ctx.font = '12px -apple-system, system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Waiting for traffic…', W/2, H/2);
    return;
  }

  // Nice ceiling in the 1024-based unit the axis prints, so the four gridlines
  // read 20 / 15 / 10 / 5 MB/s instead of 18.6 / 14.0 / 9.3 GB/s.
  const LADDER = [1, 1.2, 1.6, 2, 4, 6, 8, 10];
  const unitOf = v => Math.pow(1024, Math.max(0, Math.min(3, Math.floor(Math.log(Math.max(v, 1)) / Math.log(1024)))));
  const niceCeil = val => {
    const v = val || 1, u = unitOf(v), x = v / u, p = Math.pow(10, Math.floor(Math.log10(x)));
    return LADDER.find(n => n * p >= x - 1e-9) * p * u;
  };

  let rawMax = 0;
  vals.forEach(p => { rawMax = Math.max(rawMax, p.down || 0, p.up || 0); });
  const candidate = niceCeil(rawMax * 1.1);

  const isFirstShow = !cv._hasDrawn;
  const rangeChanged = cv._drawnRange !== dashRange;
  const forceAnim = !!cv._forceAnim;

  if (rangeChanged) cv._ymax = null;

  let max;
  const stored = (cv._ymax && cv._ymax.range === dashRange) ? cv._ymax.nice : null;
  if (stored == null) {
    max = candidate;
  } else if (candidate > stored) {
    max = candidate;
  } else if (candidate < stored * 0.15) {
    // a spike left the visible range: rescale at once instead of a rung per poll
    max = candidate;
  } else if (candidate < stored * 0.6) {
    // one nice-rung down per draw: next lower 1/2/5 step below stored
    const rung = v => { const u = unitOf(v), x = v / u, p = Math.pow(10, Math.floor(Math.log10(x)));
      const lower = LADDER.filter(k => k * p < x - 1e-9).pop(); return (lower ? lower * p : 0.8 * p) * u; };
    max = Math.max(candidate, rung(stored));
  } else {
    max = stored;
  }
  cv._ymax = { range: dashRange, nice: max };

  const t0 = pts[0].t;
  const t1 = pts[pts.length - 1].t;
  cv._t0 = t0;
  cv._t1 = t1;

  // The drawn view (time window and ceiling). A poll does not jump to the new
  // one: it glides there from what is on screen, so new samples slide in from
  // the right and the scale eases up or down.
  const target = { t0, t1, max };
  let vt0 = t0, vt1 = t1, vmax = max;
  const X = t => padL + ((t - vt0) / ((vt1 - vt0) || 1)) * iw;
  const Y = v => padT + ih - (v / (vmax || 1)) * ih;

  // Build precise point sequences
  const getSeq = key => {
    return series.map((p, i) => p ? { x: X(p.t), y: Y(p[key]), val: p[key], i, t: p.t } : null).filter(Boolean);
  };

  let seqUl = getSeq('up');
  let seqDl = getSeq('down');

  // Sticky peak detection on download series.
  let curMaxPt = null;
  for (const pt of seqDl) {
    if (!curMaxPt || pt.val > curMaxPt.val) curMaxPt = pt;
  }

  let peakPt = null;
  if (rangeChanged || isFirstShow || forceAnim || !cv._peak || cv._peakRange !== dashRange) {
    // Reset/re-seed peak from current visible max
    if (curMaxPt && curMaxPt.val > 0) {
      cv._peak = { val: curMaxPt.val, x: curMaxPt.x, t: curMaxPt.t };
      peakPt = curMaxPt;
    } else {
      cv._peak = null;
      peakPt = null;
    }
    cv._peakRange = dashRange;
  } else {
    // Moves only when a new point EXCEEDS stored val with hysteresis (new > stored*1.02)
    if (curMaxPt && curMaxPt.val > cv._peak.val * 1.02) {
      cv._peak = { val: curMaxPt.val, x: curMaxPt.x, t: curMaxPt.t };
      peakPt = curMaxPt;
    } else {
      // Stored peak point still visible in series?
      let match = null;
      if (cv._peak.t != null) {
        match = seqDl.find(p => p.t === cv._peak.t);
        if (!match) {
          // If downsample shifted timestamp slightly, find closest within 60s
          let minDt = Infinity;
          for (const p of seqDl) {
            const dt = Math.abs(p.t - cv._peak.t);
            if (dt < minDt && dt <= 60) { minDt = dt; match = p; }
          }
        }
      }
      if (match) {
        cv._peak.x = match.x;
        cv._peak.val = match.val;
        cv._peak.t = match.t;
        peakPt = match;
      } else {
        // Stored peak point scrolled out of view: re-seed from current visible max
        if (curMaxPt && curMaxPt.val > 0) {
          cv._peak = { val: curMaxPt.val, x: curMaxPt.x, t: curMaxPt.t };
          peakPt = curMaxPt;
        } else {
          cv._peak = null;
          peakPt = null;
        }
      }
    }
  }

  const peakT = peakPt ? peakPt.t : null;
  // Re-project the sequences for the view being drawn.
  const applyView = v => {
    vt0 = v.t0; vt1 = v.t1; vmax = v.max;
    seqUl = getSeq('up'); seqDl = getSeq('down');
    if (peakT != null) peakPt = seqDl.find(p => p.t === peakT) || peakPt;
  };

  // Monotone cubic (Fritsch-Carlson): smooth like a spline, but it never
  // overshoots a sample, so an idle stretch stays on the baseline instead of
  // dipping below zero next to a burst.
  const traceCurve = seq => {
    ctx.beginPath();
    const n = seq.length;
    if (!n) return;
    ctx.moveTo(seq[0].x, seq[0].y);
    if (n === 1) { ctx.lineTo(seq[0].x + 0.01, seq[0].y); return; }
    const d = [], m = new Array(n);
    for (let i = 0; i < n - 1; i++) {
      const dx = seq[i + 1].x - seq[i].x;
      d.push(dx ? (seq[i + 1].y - seq[i].y) / dx : 0);
    }
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
    for (let i = 0; i < n - 1; i++) {
      if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
      const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
      if (s > 9) { const k = 3 / Math.sqrt(s); m[i] = k * a * d[i]; m[i + 1] = k * b * d[i]; }
    }
    for (let i = 0; i < n - 1; i++) {
      const p = seq[i], q = seq[i + 1], h = (q.x - p.x) / 3;
      ctx.bezierCurveTo(p.x + h, p.y + h * m[i], q.x - h, q.y - h * m[i + 1], q.x, q.y);
    }
  };

  // Colors follow the legend tokens (--info download, --sc upload). A stopped
  // tunnel greys both lines: the history is stale, not an alarm. The strokes
  // fade in from the left, so the recent end reads strongest.
  const cDl = tokenRGB(isDown ? '--dim' : '--info'), cUl = tokenRGB(isDown ? '--dim' : '--sc');
  const hGrad = (c, a0, a1) => {
    const g = ctx.createLinearGradient(padL, 0, padL + iw, 0);
    g.addColorStop(0, rgba(c, a0)); g.addColorStop(1, rgba(c, a1));
    return g;
  };
  const gradDl = hGrad(cDl, 0.45, 1), gradUl = hGrad(cUl, 0.3, isDown ? 0.6 : 1);
  const colDlEnd = rgba(cDl, 1), colUlEnd = rgba(cUl, isDown ? 0.6 : 1);
  const gradFill = ctx.createLinearGradient(0, padT, 0, padT + ih);
  gradFill.addColorStop(0, rgba(cDl, light ? 0.2 : 0.3)); gradFill.addColorStop(0.6, rgba(cDl, light ? 0.05 : 0.08)); gradFill.addColorStop(1, rgba(cDl, 0));
  const gradFillUl = ctx.createLinearGradient(0, padT, 0, padT + ih);
  gradFillUl.addColorStop(0, rgba(cUl, light ? 0.12 : 0.16)); gradFillUl.addColorStop(1, rgba(cUl, 0));
  const glow = !isDown && !light;

  // Pre-compute x tick labels
  const fmtTick = t => {
    const d = new Date(t * 1000);
    const M = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()];
    return (dashRange === '1h' || dashRange === '24h')
      ? String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0')
      : M + ' ' + d.getDate();
  };
  const approxLabel = 64, nTicks = Math.max(2, Math.min(6, Math.floor(iw / approxLabel)));

  // Frame renderer
  const renderFrame = (progress, pulsePhase) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    ctx.strokeStyle = C_GRID; ctx.lineWidth = 1;
    ctx.fillStyle = C_AXIS; ctx.font = '12px -apple-system, system-ui, sans-serif'; ctx.textAlign = 'left';
    for (let g = 0; g <= 4; g++) {
      const y = Math.round(padT + ih * g / 4) + 0.5, val = vmax * (1 - g / 4);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      ctx.fillText(fmtAxis(val, unitOf(vmax)), 4, y + 3);
    }

    ctx.fillStyle = C_AXIS; ctx.font = '12px -apple-system, system-ui, sans-serif'; ctx.textAlign = 'center';
    for (let k = 0; k < nTicks; k++) {
      const tickTime = vt0 + ((vt1 - vt0) * k) / (nTicks - 1);
      const x = X(tickTime);
      const gx = Math.round(x) + 0.5;
      ctx.beginPath(); ctx.moveTo(gx, padT); ctx.lineTo(gx, padT + ih); ctx.stroke();
      ctx.fillText(fmtTick(tickTime), Math.min(Math.max(x, padL + 20), W - padR - 20), H - 7);
    }

    ctx.save();
    ctx.beginPath();
    ctx.rect(padL - 2, 0, (iw + 4) * Math.max(0, Math.min(1, progress)), H);
    ctx.clip();

    if (seqUl.length) {
      traceCurve(seqUl);
      const lastU = seqUl[seqUl.length - 1];
      ctx.lineTo(lastU.x, padT + ih); ctx.lineTo(seqUl[0].x, padT + ih); ctx.closePath();
      ctx.fillStyle = gradFillUl; ctx.fill();
      traceCurve(seqUl);
      ctx.strokeStyle = gradUl; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      if (glow) { ctx.shadowColor = rgba(cUl, 0.5); ctx.shadowBlur = 8; }
      ctx.stroke(); ctx.shadowBlur = 0;

      const lastUl = seqUl[seqUl.length - 1];
      ctx.beginPath(); ctx.arc(lastUl.x, lastUl.y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = colUlEnd; ctx.fill();
    }

    if (seqDl.length) {
      traceCurve(seqDl);
      const lastDl = seqDl[seqDl.length - 1];
      ctx.lineTo(lastDl.x, padT + ih);
      ctx.lineTo(seqDl[0].x, padT + ih);
      ctx.closePath();
      ctx.fillStyle = gradFill;
      ctx.fill();
    }

    if (seqDl.length) {
      traceCurve(seqDl);
      ctx.strokeStyle = gradDl; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      if (glow) { ctx.shadowColor = rgba(cDl, 0.6); ctx.shadowBlur = 12; }
      ctx.stroke(); ctx.shadowBlur = 0;
    }

    ctx.restore();

    if (peakPt && peakPt.val > 0 && progress >= Math.min(1, Math.max(0.2, (peakPt.x - padL) / iw))) {
      const px = peakPt.x, py = peakPt.y;
      const peakTxt = tr('', 'Peak') + ' ' + fmtRate(peakPt.val);
      ctx.font = '600 12px -apple-system, system-ui, sans-serif';
      const tw = ctx.measureText(peakTxt).width;
      const tagW = Math.round(tw + 12), tagH = 17;

      // Nudge flag away from active hover tooltip.
      let placeAbovePeak = (py - tagH - 12) >= padT;
      try {
        const tipEl = document.querySelector('.ent-chart-tip');
        if (tipEl && tipEl.style.display !== 'none') {
          const tipX = (cv.offsetLeft || 0) + (parseFloat(tipEl.style.left) || 0);
          if (Math.abs(tipX - px) < tagW + 40) placeAbovePeak = false;
        }
      } catch (_) { /* tooltip overlap check is cosmetic */ }
      const placeAbove = placeAbovePeak;
      const tagY = placeAbove ? (py - 12 - tagH / 2) : (py + 12 + tagH / 2);
      let tagX = px - tagW / 2;
      if (tagX < padL + 4) tagX = padL + 4;
      if (tagX + tagW > W - padR - 4) tagX = W - padR - 4 - tagW;

      const peakBorder = rgba(cDl, 0.45), peakTxtCol = rgba(cDl, 1), peakDotCol = rgba(cDl, 1), peakGlow = rgba(cDl, 0.6);

      ctx.beginPath();
      ctx.moveTo(px, placeAbove ? (py - 3) : (py + 3));
      ctx.lineTo(px, placeAbove ? (tagY + tagH / 2) : (tagY - tagH / 2));
      ctx.strokeStyle = peakBorder;
      ctx.lineWidth = 1;
      ctx.stroke();

      const rx = 4;
      if (ctx.roundRect) ctx.roundRect(tagX, tagY - tagH / 2, tagW, tagH, rx);
      else ctx.rect(tagX, tagY - tagH / 2, tagW, tagH);
      ctx.fillStyle = light ? 'rgba(255,255,255,0.94)' : 'rgba(15,23,42,0.88)';
      ctx.fill();
      ctx.strokeStyle = peakBorder;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = peakTxtCol;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(peakTxt, tagX + tagW / 2, tagY);

      ctx.beginPath(); ctx.arc(px, py, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = peakDotCol;
      ctx.shadowColor = peakGlow; ctx.shadowBlur = 6;
      ctx.fill(); ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.arc(px, py, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff'; ctx.fill();
    }

    if (seqDl.length && progress >= 1) {
      const lastDl = seqDl[seqDl.length - 1];
      if (isDown) {
        ctx.beginPath(); ctx.arc(lastDl.x, lastDl.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = colDlEnd; ctx.fill();
      } else if (prefersReduced) {
        ctx.beginPath(); ctx.arc(lastDl.x, lastDl.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = rgba(cDl, 0.25);
        ctx.fill();
        ctx.beginPath(); ctx.arc(lastDl.x, lastDl.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = colDlEnd; ctx.fill();
        ctx.beginPath(); ctx.arc(lastDl.x, lastDl.y, 1.3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff'; ctx.fill();
      } else {
        const ripR = 3.5 + pulsePhase * 7.5;
        const ripAlpha = (1 - pulsePhase) * (light ? 0.45 : 0.65);
        ctx.beginPath(); ctx.arc(lastDl.x, lastDl.y, ripR, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(cDl, ripAlpha.toFixed(2));
        ctx.lineWidth = 1.5; ctx.stroke();

        ctx.beginPath(); ctx.arc(lastDl.x, lastDl.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = rgba(cDl, light ? 0.22 : 0.3);
        ctx.fill();

        ctx.beginPath(); ctx.arc(lastDl.x, lastDl.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = colDlEnd;
        ctx.shadowColor = colDlEnd; ctx.shadowBlur = light ? 5 : 8;
        ctx.fill(); ctx.shadowBlur = 0;

        ctx.beginPath(); ctx.arc(lastDl.x, lastDl.y, 1.3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff'; ctx.fill();
      }
    }

    // Hover: a guide line and a ring on both lines at the hovered sample.
    const hv = cv._hoverT;
    if (hv != null && progress >= 1 && seqDl.length) {
      const near = seq => seq.reduce((b, p) => (!b || Math.abs(p.t - hv) < Math.abs(b.t - hv)) ? p : b, null);
      const pd = near(seqDl), pu = near(seqUl);
      const gx = Math.round(pd.x) + 0.5;
      ctx.save();
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = light ? 'rgba(24,24,27,0.3)' : 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(gx, padT); ctx.lineTo(gx, padT + ih); ctx.stroke();
      ctx.restore();
      for (const [p, c] of [[pu, colUlEnd], [pd, colDlEnd]]) {
        if (!p) continue;
        ctx.beginPath(); ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = light ? '#ffffff' : '#0f172a'; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = c; ctx.stroke();
      }
    }
  };

  // Determine animation need
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shouldAnimate = !prefersReduced && (isFirstShow || rangeChanged || forceAnim);
  cv._hasDrawn = true;
  cv._drawnRange = dashRange;
  cv._forceAnim = false;
  cv._dataSig = dashRange + '_' + (isDown ? '1' : '0') + '_' + (light ? '1' : '0') + '_' + Math.round(W);

  if (cv._animId) { cancelAnimationFrame(cv._animId); cv._animId = null; }

  // The view on screen when this poll arrived (mid-glide if the last one
  // has not finished): the glide starts from there.
  const fromView = (!prefersReduced && !shouldAnimate && cv._viewNow) ? cv._viewNow : null;
  const GLIDE = 900;
  const glideStart = performance.now();
  const ease = p => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const lerp = (a, b, k) => a + (b - a) * k;
  // Returns true while the glide is still moving.
  const stepView = now => {
    if (!fromView) { applyView(target); cv._viewNow = target; return false; }
    const p = Math.min(1, (now - glideStart) / GLIDE), k = ease(p);
    const v = { t0: lerp(fromView.t0, target.t0, k), t1: lerp(fromView.t1, target.t1, k), max: lerp(fromView.max, target.max, k) };
    applyView(v);
    cv._viewNow = v;
    return p < 1;
  };
  const phase = () => isDown || prefersReduced ? 0 : (Date.now() % 1600) / 1600;
  cv._redraw = () => renderFrame(1, phase());

  // One loop draws the glide and the pulse on the newest sample; a stopped
  // tunnel has no pulse, so its loop ends with the glide.
  const startLoop = () => {
    if (cv._animId) cancelAnimationFrame(cv._animId);
    const step = now => {
      if (document.hidden || ($('tab-dashboard') && $('tab-dashboard').hidden)) {
        applyView(target); cv._viewNow = target;
        cv._animId = null;
        return;
      }
      const moving = stepView(now);
      renderFrame(1, phase());
      cv._animId = (moving || !isDown) ? requestAnimationFrame(step) : null;
    };
    step(performance.now());
  };

  if (prefersReduced) {
    applyView(target); cv._viewNow = target;
    renderFrame(1, 0);
  } else if (shouldAnimate) {
    applyView(target); cv._viewNow = target;
    const animStart = performance.now();
    const DURATION = 800;
    const animStep = now => {
      const p = Math.min(1, (now - animStart) / DURATION);
      renderFrame(1 - Math.pow(1 - p, 4), 0);
      if (p < 1) cv._animId = requestAnimationFrame(animStep);
      else startLoop();
    };
    cv._animId = requestAnimationFrame(animStep);
  } else {
    startLoop();
  }
}
// Controller fleet (M-skeleton): real data from the agent registry, the
// agent-tunnel orchestrator and the security audit log. Nothing simulated:
// an unreachable source renders as —, never as a guess.
async function refreshControllerFleet() {
  const set = (id, v) => { const el = $(id); if (el) el.textContent = v; };
  const setSub = (id, v) => { const el = $(id); if (el) el.innerHTML = v; };
  try {
    const a = await api('/api/agents');
    const agents = (a && a.agents) || [];
    const online = agents.filter(x => x.status === 'online').length;
    const revoked = agents.filter(x => x.revoked).length;
    set('fleetAgents', agents.length ? (online + '/' + agents.length) : '0');
    const vers = {};
    agents.forEach(x => { if (x.version) vers[x.version] = (vers[x.version] || 0) + 1; });
    setSub('fleetAgentsSub', esc(agents.length ? (Object.keys(vers).map(v => v + ' ×' + vers[v]).join(' · ') + (revoked ? ' · ' + revoked + ' ' + tr('', 'revoked') : '')) : tr('', 'No agents enrolled yet')));
  } catch (e) { set('fleetAgents', '—'); }
  try {
    const t = await api('/api/agent-tunnels');
    const tunnels = (t && t.tunnels) || [];
    const active = tunnels.filter(x => x.state === 'active').length;
    const err = tunnels.filter(x => x.state === 'error').length;
    set('fleetTunnels', tunnels.length ? (active + '/' + tunnels.length) : '0');
    setSub('fleetTunnelsSub', esc(tunnels.length ? (err ? err + ' ' + tr('', 'in error') : tr('', 'all healthy')) : tr('', 'No agent tunnels yet')));
  } catch (e) { set('fleetTunnels', '—'); }
  try {
    const agents = ((await api('/api/agents')).agents) || [];
    const vers = Array.from(new Set(agents.map(x => x.version).filter(Boolean)));
    set('fleetVersions', vers.join(' · ') || '—');
  } catch (e) { /* second call failures stay silent; first call rendered */ }
  try {
    const ev = await api('/api/audit?n=4');
    const entries = (ev && ev.entries) || [];
    setSub('fleetEvents', esc(entries.length ? entries[0].slice(0, 140) : tr('', 'No recent events')));
  } catch (e) { set('fleetEvents', '—'); }
  const seen = $('fleetSeen');
  if (seen) seen.textContent = tr('', 'live') + ' · ' + new Date().toLocaleTimeString();
}

async function refreshDash() {
  refreshControllerFleet();
  const set = (id, v) => { const el = $(id); if (el) el.textContent = v; };
  const setHTML = (id, v) => { const el = $(id); if (el) el.innerHTML = v; };
  const chip = (txt, cls) => '<span class="badge ' + (cls || '') + '"><span class="dot"></span>' + esc(txt) + '</span>';
  try {
    const d = await api('/api/dashboard?range=' + dashRange);
    if (!d || typeof d !== 'object') return;
    window._lastDash = d;
    if (typeof linkStrip === 'function') linkStrip(d);
    const model = dashboardModel(d, window._quantumEmpty);
    const { matrix: mx, legacy: legacyConfigured, unset, state, role, on } = model;
    const peers = d.peers || [];
    const nPeers = d.peer_count || peers.length;
    { const g0 = $('dashGrid'); if (g0) g0.classList.remove('dash-loading'); }
    const multi = nPeers > 0;
    const bObj = d.bagher || {};
    window._lastBagher = bObj;
    const bagherUp = !!(bObj.is_active || bObj.enabled || bObj.connected);
    const xrLinks = d.xray || [];
    if (Object.prototype.hasOwnProperty.call(d, 'matrix')) {
      const bundle = window._matrixState && window._matrixState.bundle;
      window._matrixState = d.matrix ? { ...d.matrix, bundle: bundle || '' } : { enabled: false };
      renderMatrixSetup(); renderTunnelsList();
      if (_tunnelDetail === 'matrix') renderMatrixDetail();
    }
    if (mx.enabled) { window._quantumEmpty = false; const c = $('onbCard'); if (c) c.hidden = true; }
    const g = d.gre || {}, f = d.frp || {};
    const iran = /iran|master/.test(role), foreign = /foreign/.test(role);
    const engine = engLabel(d.active_engine);
    const upPeers = peers.filter(p => p.gre_up || p.frp_up).length;

    // Hero: overall state, the link between the two servers, latency.
    const hero = $('dashHero');
    if (hero) hero.dataset.state = state;
    set('kpiStatus', tr('', { unset: 'Not set up', ok: 'Healthy', warn: 'Degraded', err: 'Down' }[state]));
    const reasons = d.reasons || [];
    set('kpiStatusSub', state === 'unset' ? tr('', 'Run Setup to create the tunnel')
      : (state !== 'ok' && reasons.length) ? reasons[0]
      : multi ? upPeers + ' / ' + nPeers + ' ' + tr('', 'tunnels up')
      : state === 'ok' ? tr('', 'All links are working') : tr('', 'No link is answering'));
    set('heroLocalName', tr('', iran ? 'Iran server' : foreign ? 'Foreign server' : 'This server'));
    set('heroLocalIp', d.local_pub || '—');
    let remName, remIp;
    if (unset) { remName = 'Not linked yet'; remIp = '—'; }
    else if (multi && nPeers > 1) { remName = nPeers + ' ' + tr('', 'foreign servers'); remIp = upPeers + ' / ' + nPeers + ' ' + tr('', 'up'); }
    else if (multi) { remName = peers[0].name || 'Foreign server'; remIp = peers[0].remote_pub || '—'; }
    else if (mx.enabled && !legacyConfigured && !bagherUp) {
      remName = mx.role === 'hub' ? ((mx.peers[0] || {}).name || 'Foreign node (not registered)') : 'Iran hub';
      remIp = mx.remote || '—';
    }
    else {
      remName = d.main_name || (bagherUp && !(d.gre || {}).exists && bObj.name) || (iran ? 'Foreign server' : foreign ? 'Iran server' : 'Other server');
      remIp = d.remote_pub || g.peer || (bagherUp ? bObj.remote_host : '') || '—';
    }
    set('heroRemoteName', tr('', remName));
    set('heroRemoteIp', remIp);
    const chips = [];
    const engName = engine && engine !== 'Bagher' ? engine : 'FRP';
    if (multi) {
      const greUp = peers.filter(p => p.gre_up).length, frpUp = peers.filter(p => p.frp_up).length;
      chips.push(chip('GRE ' + greUp + '/' + nPeers, greUp ? 'ok' : 'err'), chip(engName + ' ' + frpUp + '/' + nPeers, frpUp ? 'ok' : 'err'));
    } else if (!unset && legacyConfigured) {
      if (g.exists || (!/backhaul/.test(role) && !(bagherUp && !f.up))) chips.push(chip('GRE', g.exists ? 'ok' : 'err'));
      if (f.up || f.svc || !bagherUp) chips.push(chip(engName, f.up ? 'ok' : 'err'));
    }
    if (bagherUp) chips.push(chip('Bagher', bObj.connected ? 'ok' : 'warn'));
    if (mx.enabled) {
      chips.push(chip('Matrix · ' + (mx.family || 'ipv4').toUpperCase(), mx.state === 'down' ? 'err' : mx.state));
      chips.push(chip(tr('', mx.connected ? 'Mesh connected' : mx.service ? 'Service running · mesh unverified' : 'Service stopped'), mx.state === 'down' ? 'err' : mx.state));
    }
    if (xrLinks.length) {
      const xrUp = xrLinks.filter(x => x.link === 'up' || x.link === 'listening').length;
      chips.push(chip('Xray ' + xrUp + '/' + xrLinks.length, xrUp === xrLinks.length ? 'ok' : xrUp ? 'warn' : 'err'));
    }
    setHTML('kpiLinks', chips.join(''));
    const nPorts = new Set([...(f.proxy_ports || []), ...(Array.isArray(bObj.ports) ? bObj.ports : []), ...(mx.enabled ? mx.ports || [] : [])].map(String)).size;
    const carrier = d.active_carrier && d.active_carrier !== 'direct' ? String(d.active_carrier).toUpperCase() : '';
    set('kpiLinksSub', unset ? tr('', 'Not configured')
      : [carrier ? tr('', 'via') + ' ' + carrier : '', nPorts ? nPorts + ' ' + tr('', nPorts === 1 ? 'port' : 'ports') : ''].filter(Boolean).join(' · '));
    // Once a tunnel exists the wire becomes a map of every link this server holds.
    const heroLinkEl = $('heroLink');
    if (heroLinkEl) {
      const links = unset ? [] : dashLinks(d, bObj, iran, foreign);
      heroLinkEl.classList.toggle('topo', links.length > 0);
      let host = heroLinkEl.querySelector('.hero-topo-host');
      if (!host) { host = document.createElement('div'); host.className = 'hero-topo-host'; heroLinkEl.appendChild(host); }
      host.innerHTML = links.length ? heroTopo(links, tr('', iran ? 'Iran server' : foreign ? 'Foreign server' : 'This server'), d.local_pub || '—') : '';
      host.querySelectorAll('[data-goto-link]').forEach(b => {
        b.onclick = () => {
          const k = b.dataset.gotoLink;
          if (k === 'matrix') { goTab('tunnel'); openTunnelDetail('matrix'); }
          else if (/^xray\d+$/.test(k)) gotoXrayLink(k.slice(4)); else if (k) gotoPeerCard(k); else goTab('tunnel');
        };
      });
    }
    let ms = null;
    if (multi) {
      peers.forEach(p => { const v = (p.ping_ok && p.ping_ms) ? parseFloat(p.ping_ms) : (p.health_state === 'healthy' && p.latency_ms >= 0 ? p.latency_ms : null); if (v != null && (ms == null || v < ms)) ms = v; });
    } else {
      ms = d.ping_ok && d.ping ? parseFloat(d.ping) : (d.health_state === 'healthy' && d.latency_ms >= 0 ? d.latency_ms : null);
      if (ms == null && bagherUp && bObj.latency_ms > 0) ms = bObj.latency_ms;
    }
    if (ms == null && mx.enabled && mx.connected && mx.latency_ms != null && mx.latency_ms >= 0) ms = mx.latency_ms;
    const hasMs = ms != null && isFinite(ms);
    set('kpiPing', hasMs ? Math.round(ms) + ' ms' : '—');
    setHTML('kpiPingSub', hasMs ? latBadge(ms) + (d.icmp_filtered ? icmpChip() : '') : esc(tr('', unset ? 'No tunnel yet' : 'No answer')));

    // Host metrics have their own scope. Tunnel setup/health never pauses them,
    // and legacy traffic/history/conns are never a fallback for server readings.
    const st = d.server_traffic || {};
    const number = v => typeof v === 'number' && Number.isFinite(v) && v >= 0;
    const trafficKnown = st.known === true;
    const rx = trafficKnown && number(st.rx) ? st.rx : null;
    const tx = trafficKnown && number(st.tx) ? st.tx : null;
    const t = { down: rx, up: tx, total: rx != null && tx != null ? rx + tx : null };
    const rtDown = trafficKnown && number(st.rx_rate) ? st.rx_rate : null;
    const rtUp = trafficKnown && number(st.tx_rate) ? st.tx_rate : null;
    const serverHistory = Array.isArray(d.server_history) ? d.server_history : [];
    setTraffic(t, rtDown, rtUp);
    ['kpiDown', 'kpiUpRate', 'kpiTraffic'].forEach((id, i) => {
      if ([rtDown, rtUp, t.total][i] == null) set(id, tr('dash_unknown', 'Unknown'));
    });

    // Established connections across this host, including non-tunnel services.
    const connections = d.server_connections || {};
    const hasConns = connections.known === true && number(connections.active);
    let peak = null;
    serverHistory.forEach(p => { if (p && number(p.conns) && (peak == null || p.conns > peak)) peak = p.conns; });
    set('kpiConns', hasConns ? String(connections.active) : tr('dash_unknown', 'Unknown'));
    set('kpiConnsSub', peak != null ? tr('', 'Peak') + ' ' + peak + ' · ' + dashRange.toUpperCase() : tr('dash_server_active_hint', 'Established TCP and UDP connections on this server'));
    { const ic = $('icoConns'); if (ic) ic.dataset.lvl = hasConns && connections.active > 0 ? 'ok' : 'dim'; }
    set('actNow', hasConns ? connections.active + ' ' + tr('', 'now') : tr('dash_unknown', 'Unknown'));
    { const ab = $('actLiveBadge'); if (ab) { ab.hidden = !hasConns; ab.classList.add('is-ok'); } }

    drawChart(serverHistory, !trafficKnown);
    drawActivityChart(serverHistory, !hasConns);
    try {
      if (trafficKnown) {
        localStorage.setItem('quantum_server_traffic_cache', JSON.stringify({
          scope: 'server', traffic: t, history: serverHistory, saved_at: Date.now()
        }));
      } else {
        localStorage.removeItem('quantum_server_traffic_cache');
      }
    } catch (e) {}
    const cd = $('chartDown'), cc = $('chartCard');
    if (cd) cd.classList.toggle('hidden', trafficKnown);
    if (cc) cc.classList.toggle('is-down', !trafficKnown);
    const badge = $('chartLiveBadge');
    if (badge) {
      badge.hidden = !trafficKnown;
      const paused = !trafficKnown || document.hidden;
      badge.classList.toggle('is-paused', paused);
      const txt = badge.querySelector('.live-txt');
      if (txt) txt.textContent = tr('', paused ? 'Paused' : 'Live');
    }

    const b = d.bagher || {};
    const bagherActive = !!(b.is_active || b.enabled);
    const dashBagherCard = $('dashBagherCard');
    if (dashBagherCard) {
      if (bagherActive) {
        dashBagherCard.classList.remove('hidden');
        const roleStr = b.role === 'foreign' ? 'Foreign Server' : 'Iran Server';
        set('dashBagherRoleSub', 'Stealth Hybrid Tunnel · Role: ' + roleStr);
        set('dashBagherPing', (typeof b.latency_ms === 'number' && b.latency_ms > 0) ? (b.latency_ms.toFixed(1) + ' ms') : '—');
        const tp = b.throughput || {};
        const rx = tp.rx_bytes_sec || b.rx_bytes_sec || 0;
        const tx = tp.tx_bytes_sec || b.tx_bytes_sec || 0;
        set('dashBagherRate', '↓ ' + fmtRate(rx) + ' · ↑ ' + fmtRate(tx));
        set('dashBagherForeign', b.remote_host || '—');
        const portsStr = Array.isArray(b.ports) ? b.ports.join(', ') : (b.ports || '—');
        set('dashBagherPorts', portsStr);
        const bBadge = $('dashBagherStatusBadge');
        if (bBadge) {
          if (b.connected) {
            bBadge.className = 'badge ok';
            set('dashBagherStatusText', 'Connected');
          } else {
            bBadge.className = 'badge warn';
            set('dashBagherStatusText', 'Waiting for Peer');
          }
        }
      } else {
        dashBagherCard.classList.add('hidden');
      }
    }
    // Chart hover tooltip (read-only; data source untouched).
    const cv = $('trafficChart');
    if (cv && !cv.dataset.tipBound) {
      cv.dataset.tipBound = '1';
      const wrap = cv.parentElement;
      if (wrap && getComputedStyle(wrap).position === 'static') wrap.classList.add('ent-chart-wrap');
      const tip = document.createElement('div');
      tip.className = 'ent-chart-tip'; tip.style.display = 'none';
      (wrap || cv.parentElement).appendChild(tip);
      cv.addEventListener('mousemove', e => {
        const s = cv._series;
        if (!s || !s.length) { tip.style.display = 'none'; return; }
        const r = cv.getBoundingClientRect();
        const mx = e.clientX - r.left;
        const my = e.clientY - r.top;
        const padL = cv._padL || 46;
        const iw = cv._iw || Math.max(1, r.width - padL - 10);
        const fx = (mx - padL) / (cv._iw || iw);
        if (fx < -0.05 || fx > 1.05) { tip.style.display = 'none'; return; }
        const t0 = cv._t0, t1 = cv._t1;
        let p = null;
        if (t0 != null && t1 != null) {
          const mt = t0 + fx * (t1 - t0);
          let minDt = Infinity;
          for (let i = 0; i < s.length; i++) {
            const item = s[i];
            if (!item || item.t == null) continue;
            const dt = Math.abs(item.t - mt);
            if (dt < minDt) { minDt = dt; p = item; }
          }
        } else {
          const idx = Math.max(0, Math.min(s.length - 1, Math.round(fx * (s.length - 1))));
          p = s[idx];
        }
        if (!p || p.t == null) { tip.style.display = 'none'; return; }
        if (cv._hoverT !== p.t) {
          cv._hoverT = p.t;
          if (!cv._animId && cv._redraw) cv._redraw();
        }
        const d = new Date(p.t * 1000);
        const M = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()];
        const hhmm = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
        const when = (dashRange === '1h' || dashRange === '24h') ? hhmm : M + ' ' + d.getDate() + ' ' + hhmm;
        tip.innerHTML = '<span class="tip-time">' + esc(when) + '</span><span class="tip-sep">·</span>' +
          '<span class="tip-down"><i class="sw-dl"></i>↓ ' + esc(fmtRate(p.down)) + '</span><span class="tip-sep">·</span>' +
          '<span class="tip-up"><i class="sw-ul"></i>↑ ' + esc(fmtRate(p.up)) + '</span>';
        tip.style.display = 'inline-flex';
        const tw = tip.offsetWidth || 180;
        const th = tip.offsetHeight || 30;
        let left = mx + 14;
        if (left + tw > r.width - 8) left = mx - tw - 14;
        left = Math.max(6, Math.min(left, r.width - tw - 6));
        let top = my - th - 12;
        if (top < 6) top = my + 18;
        tip.style.left = (cv.offsetLeft + left) + 'px';
        tip.style.top = (cv.offsetTop + top) + 'px';
      });
      cv.addEventListener('mouseleave', () => {
        tip.style.display = 'none';
        cv._hoverT = null;
        if (!cv._animId && cv._redraw) cv._redraw();
      });
    }
    const acv = $('activityChart');
    if (acv && !acv.dataset.tipBound) {
      acv.dataset.tipBound = '1';
      const wrap = acv.parentElement;
      if (wrap && getComputedStyle(wrap).position === 'static') wrap.classList.add('ent-chart-wrap');
      const tip = document.createElement('div');
      tip.className = 'ent-chart-tip'; tip.style.display = 'none';
      (wrap || acv.parentElement).appendChild(tip);
      acv.addEventListener('mousemove', e => {
        const pts = acv._pts;
        if (!pts || !pts.length) { tip.style.display = 'none'; return; }
        const r = acv.getBoundingClientRect();
        const mx = e.clientX - r.left;
        const my = e.clientY - r.top;
        const padL = acv._padL || 46;
        const iw = acv._iw || Math.max(1, r.width - padL - 10);
        const fx = (mx - padL) / iw;
        if (fx < -0.05 || fx > 1.05) { tip.style.display = 'none'; return; }
        const t0 = acv._t0, t1 = acv._t1;
        let p = null;
        if (t0 != null && t1 != null) {
          const mt = t0 + fx * (t1 - t0);
          let minDt = Infinity;
          for (let i = 0; i < pts.length; i++) {
            const item = pts[i];
            if (!item || item.t == null) continue;
            const dt = Math.abs(item.t - mt);
            if (dt < minDt) { minDt = dt; p = item; }
          }
        } else {
          const idx = Math.max(0, Math.min(pts.length - 1, Math.round(fx * (pts.length - 1))));
          p = pts[idx];
        }
        if (!p || p.t == null) { tip.style.display = 'none'; return; }
        const d = new Date(p.t * 1000);
        const M = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()];
        const hhmm = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
        const when = (dashRange === '1h' || dashRange === '24h') ? hhmm : M + ' ' + d.getDate() + ' ' + hhmm;
        tip.innerHTML = '<span class="tip-time">' + esc(when) + '</span><span class="tip-sep">·</span>' +
          '<span class="u-c-ok u-fw-600">● ' + esc(String(p.conns ?? 0)) + ' active connections</span>';
        tip.style.display = 'inline-flex';
        const tw = tip.offsetWidth || 160;
        const th = tip.offsetHeight || 30;
        let left = mx + 14;
        if (left + tw > r.width - 8) left = mx - tw - 14;
        left = Math.max(6, Math.min(left, r.width - tw - 6));
        let top = my - th - 12;
        if (top < 6) top = my + 18;
        tip.style.left = (acv.offsetLeft + left) + 'px';
        tip.style.top = (acv.offsetTop + top) + 'px';
      });
      acv.addEventListener('mouseleave', () => { tip.style.display = 'none'; });
    }
    if (cv) cv._hist = serverHistory;
    // System: ring gauges colored by load
    const s = d.system || {};
    const gauge = (gid, vid, pct) => {
      const ok = pct != null && isFinite(pct), el = $(gid);
      if (el) {
        el.style.setProperty('--p', ok ? Math.min(100, Math.max(0, pct)).toFixed(1) : 0);
        el.dataset.lvl = !ok ? 'dim' : pct >= 90 ? 'err' : pct >= 75 ? 'warn' : 'ok';
      }
      set(vid, ok ? Math.round(pct) + '%' : '—');
    };
    gauge('gCpu', 'kpiCpu', s.cpu_pct != null ? parseFloat(s.cpu_pct) : null);
    set('kpiCpuSub', [s.cores ? s.cores + ' ' + tr('', 'cores') : '', s.load ? tr('', 'load') + ' ' + String(s.load).split(' ')[0] : ''].filter(Boolean).join(' · ') || '—');
    const m = s.mem || {};
    gauge('gRam', 'kpiRam', m.pct != null ? parseFloat(m.pct) : null);
    set('kpiRamSub', m.used != null ? fmtBytes(m.used) + ' / ' + fmtBytes(m.total) : '—');
    gauge('gDisk', 'kpiDisk', s.disk_pct != null ? parseFloat(s.disk_pct) : null);
    set('kpiDiskSub', tr('', 'Root partition'));
    const u = d.uptime || {};
    set('kpiUp', u.system != null ? fmtSecs(u.system) : '—');
    set('kpiUpSub', tr('', 'Panel up') + ' ' + fmtSecs(u.panel));

    renderDashPeers(peers);

    // Details: what is configured, and nothing about parts that do not exist.
    const dval = v => `<span class="det-v">${esc(v ?? NA)}</span>`;
    const dmono = v => (!v || v === NA)
      ? `<span class="det-v">—</span>`
      : `<span class="u-flex u-ai-c u-gap-8 u-minw-0"><span class="det-v mono">${esc(v)}</span><button class="det-copy" data-copy="${esc(v)}" title="Copy" aria-label="Copy">⧉</button></span>`;
    const dbadge = (txt, cls) => `<span class="det-v"><span class="badge ${cls || ''}"><span class="dot"></span>${esc(txt)}</span></span>`;
    const detCard = (icon, title, rows) =>
      `<div class="det-card"><div class="det-head"><span class="det-ico">${icon}</span>${esc(title)}</div><div class="det-rows">${rows}</div></div>`;
    const detRow = (k, cell) => `<div class="det-row"><span class="det-k">${esc(k)}</span>${cell}</div>`;
    const roleCell = iran ? dbadge(tr('', 'Iran server'), 'ok') : foreign ? dbadge(tr('', 'Foreign server'), '') : dval(tr('', 'Not configured'));
    const bindPort = (f.port && f.port !== NA) ? String(f.port) : '';
    const proxyPorts = (f.proxy_ports || []).filter(p => p && String(p) !== bindPort);
    const isFrpc = (f.svc === 'frpc') || foreign;
    const portLabel = isFrpc ? tr('lbl_control_port', 'Server Port') : tr('lbl_bind_port', 'Bind Port');
    const proxyList = (f.proxy_ports && f.proxy_ports.length) ? f.proxy_ports.join(', ') : ((f.proxies || []).join(', ') || (mx.enabled && (mx.ports || []).join(', ')) || '—');
    const ICO_BOLT = '<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
    const serverCard = detCard(ICO_SRV, tr('card_server_title', 'Server & Role'), detRow(tr('lbl_public_ip', 'Public IP'), dmono(d.local_pub)) + detRow(tr('lbl_role', 'Role'), roleCell)
      + (unset ? '' : detRow(tr('lbl_forwarded_ports', 'Forwarded'), dval(proxyList))));
    let det;
    if (unset) {
      det = serverCard + `<div class="det-empty">${esc(tr('', 'Tunnel, engine and carrier details appear here after Setup.'))}</div>`;
    } else {
      const engCell = f.up ? dbadge(tr('status_running', 'Running'), 'ok') : dbadge(tr('', 'Stopped'), 'err');
      const failCell = d.auto_failover ? dbadge(tr('x004', 'Automatic'), 'ok') : dbadge(tr('x005', 'Manual'), '');
      const diagCell = d.last_error
        ? `<span class="badge err" title="${esc(d.last_error.detail || '')}"><span class="dot"></span>${esc(d.last_error.code || 'ERR')} (${esc(String(d.last_error.time || '').slice(11, 19))})</span>`
        : dbadge(tr('x006', 'No recent errors'), on ? 'ok' : '');
      det = serverCard
        + ((g.exists || g.local || g.peer || g.inner) ? detCard(ICO_GRE, tr('card_gre_title', 'GRE Tunnel'), detRow(tr('lbl_gre_local', 'Local'), dmono(g.local)) + detRow(tr('lbl_gre_peer', 'Peer'), dmono(g.peer)) + detRow(tr('lbl_gre_interface', 'Inner'), dmono(g.inner))) : '')
        + ((f.svc || f.up || f.port) ? detCard(ICO_FRP, tr('card_frp_title', 'Tunnel Engine'), detRow(tr('x007', 'Engine'), dval(engine || f.svc || '—')) + detRow(tr('lbl_frp_status', 'Status'), engCell) + detRow(portLabel, bindPort ? dmono(bindPort) : dval('—'))
          + (proxyPorts.length ? detRow(tr('lbl_tunnel_ports', 'Tunnel Ports'), `<span class="det-v det-ports">${proxyPorts.map(p => `<span class="det-v mono">${esc(String(p))}</span>`).join('')}</span>`) : '')
          + (u.frp_since ? detRow(tr('lbl_uptime_since', 'Since'), dval(u.frp_since)) : '')) : '')
        + (mx.enabled ? detCard(ICO_GRE, 'Matrix · tinc',
          detRow(tr('', 'Role'), dval(tr('', mx.role === 'hub' ? 'Hub (Iran)' : 'Node (foreign)')))
          + detRow(tr('', 'Service'), dbadge(tr('', mx.service ? 'Running' : 'Stopped'), mx.service ? 'ok' : 'err'))
          + detRow(tr('', 'Mesh'), dbadge(tr('', mx.connected ? 'Connected' : mx.service ? 'Not verified' : 'Disconnected'), mx.state === 'down' ? 'err' : mx.state))
          + detRow(tr('', 'Remote endpoint'), dmono(mx.remote))
          + detRow(tr('', 'Internal mesh (IPv4)'), dmono(mx.localMesh + ' → ' + mx.remoteMesh))
          + detRow(tr('', 'Interface'), dmono(mx.interface || 'qmx0'))
          + detRow(tr('', 'Transport family'), dval((mx.family || 'ipv4').toUpperCase()))
          + detRow(tr('', 'Tinc port (TCP + UDP)'), dmono(String(mx.port || 2097)))
          + detRow(tr('', 'Forwarded ports (TCP + UDP)'), dmono((mx.ports || []).join(', ') || '—'))
          + detRow(tr('', 'qmx0 traffic'), dval(mx.rx != null && mx.tx != null ? '↓ ' + fmtBytes(mx.rx) + ' · ↑ ' + fmtBytes(mx.tx) : '—'))) : '')
        + detCard(ICO_BOLT, tr('x008', 'Carrier & Failover'), detRow(tr('x009', 'Active Carrier'), dmono(String(d.active_carrier || 'direct'))) + detRow(tr('x010', 'Failover Policy'), failCell) + detRow(tr('x011', 'Diagnostics'), diagCell));
    }
    setHTML('dashDetails', det);
    // one-click copy for IP/port pills
    document.querySelectorAll('#dashDetails [data-copy]').forEach(b => { if (!b.dataset.cpBound) { b.dataset.cpBound = '1';
      b.onclick = () => { const v = b.dataset.copy; (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject())
        .then(() => { b.textContent = '✓'; b.classList.add('ok'); setTimeout(() => { b.textContent = '⧉'; b.classList.remove('ok'); }, 1200); })
        .catch(() => toastWarn('copy failed', v)); }; } });
    { const dp = $('detPulse'); if (dp) dp.classList.toggle('off', !on); }
    const ck = d.checked ? new Date(d.checked) : null;
    set('dashChecked', ck && !isNaN(ck) ? tr('', 'Checked') + ' ' + ck.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '—');
    if (typeof renderTunnelOverview === 'function') renderTunnelOverview(_tunnelDetail);
  } catch(e) { reportErr('dashboard', e); /* keep old values; N/A already default */ return false; }
  return true;
}
function drawActivityChart(hist, isDown) {
  const cv = $('activityChart');
  if (!cv) return;
  const dpr = window.devicePixelRatio || 1;
  const W = cv.clientWidth || (cv.parentElement ? cv.parentElement.clientWidth : 600) || 600, H = 130;
  if (cv.width !== W * dpr || cv.height !== H * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
  const ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  
  const light = (document.body && document.body.dataset.t === 'light') ||
    (document.documentElement && document.documentElement.dataset.t === 'light');
  const C_GRID = light ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.06)';
  const C_AXIS = light ? 'rgba(24,24,27,0.65)' : 'rgba(255,255,255,0.6)'; // >= 4.5:1 on the card
  const C_IDLE = light ? 'rgba(24,24,27,0.65)' : 'rgba(255,255,255,0.6)';
  
  const pts = (hist || []).filter(p => p && p.t != null && p.conns != null);
  cv._pts = pts;
  if (pts.length < 2) {
    ctx.fillStyle = C_IDLE; ctx.font = '12px -apple-system, system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Waiting for connection stream…', W/2, H/2);
    return;
  }
  
  const padL = 46, padR = 10, padT = 14, padB = 22;
  const iw = Math.max(10, W - padL - padR), ih = Math.max(10, H - padT - padB);
  cv._padL = padL; cv._iw = iw;
  
  let max = 5;
  pts.forEach(p => { if (p.conns > max) max = p.conns; });
  max = Math.ceil(max * 1.25);
  
  const t0 = pts[0].t, t1 = pts[pts.length - 1].t, dt = (t1 - t0) || 1;
  cv._t0 = t0; cv._t1 = t1;
  const X = t => padL + ((t - t0) / dt) * iw;
  const Y = v => padT + ih - (v / max) * ih;
  
  // Gridlines & Axis labels
  ctx.strokeStyle = C_GRID;
  ctx.lineWidth = 1;
  for (let g = 0; g <= 2; g++) {
    const y = Math.round(padT + ih * g / 2) + 0.5;
    const val = Math.round(max * (1 - g / 2));
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
    ctx.fillStyle = C_AXIS; ctx.font = '12px -apple-system, system-ui, sans-serif'; ctx.textAlign = 'right';
    ctx.fillText(String(val), padL - 8, y + 3);
  }
  
  // Time ticks on bottom
  const fmtTick = t => {
    const d = new Date(t * 1000);
    const M = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()];
    return (dashRange === '1h' || dashRange === '24h')
      ? String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0')
      : M + ' ' + d.getDate();
  };
  const nTicks = Math.max(2, Math.min(5, Math.floor(iw / 80)));
  ctx.fillStyle = C_AXIS; ctx.font = '12px -apple-system, system-ui, sans-serif'; ctx.textAlign = 'center';
  for (let k = 0; k < nTicks; k++) {
    const tickTime = t0 + (dt * k) / (nTicks - 1);
    const x = X(tickTime);
    ctx.fillText(fmtTick(tickTime), Math.min(Math.max(x, padL + 20), W - padR - 20), H - 5);
  }

  // Draw smooth Catmull-Rom curve
  const seq = pts.map(p => ({ x: X(p.t), y: Y(p.conns), val: p.conns, t: p.t }));
  ctx.beginPath();
  if (seq.length === 1) {
    ctx.moveTo(seq[0].x, seq[0].y);
    ctx.lineTo(seq[0].x + 0.01, seq[0].y);
  } else if (seq.length > 1) {
    ctx.moveTo(seq[0].x, seq[0].y);
    for (let i = 0; i < seq.length - 1; i++) {
      const p0 = seq[Math.max(0, i - 1)], p1 = seq[i], p2 = seq[i + 1], p3 = seq[Math.min(seq.length - 1, i + 2)];
      const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
      const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
      ctx.bezierCurveTo(c1x, c1y, c2x, c2y, p2.x, p2.y);
    }
  }
  
  const cOk = tokenRGB('--ok');
  const grad = ctx.createLinearGradient(0, padT, 0, padT + ih);
  grad.addColorStop(0, rgba(cOk, light ? 0.22 : 0.28)); grad.addColorStop(1, rgba(cOk, 0));
  ctx.strokeStyle = rgba(cOk, 1);
  ctx.lineWidth = 2; ctx.lineJoin = 'round';
  ctx.stroke();
  
  ctx.lineTo(seq[seq.length-1].x, padT + ih);
  ctx.lineTo(seq[0].x, padT + ih);
  ctx.closePath();
  ctx.fillStyle = grad; ctx.fill();

  // End live point
  const last = seq[seq.length - 1];
  ctx.beginPath(); ctx.arc(last.x, last.y, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = rgba(cOk, 1);
  ctx.fill();
  ctx.beginPath(); ctx.arc(last.x, last.y, 1.5, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff'; ctx.fill();
}

// ICMP is metadata (health.go): a link whose control session is live is healthy
// even when ICMP is filtered, so show its TCP latency plus a muted chip - never "no ping".
function icmpChip() { return '<span class="qs-hint u-ml-8 u-o-70">' + esc(tr('fleet_icmp_filtered', 'ICMP filtered')) + '</span>'; }
function linkPing(o) {
  if (o.ping_ok) return { ok: true, txt: o.ping_ms || 'ok', chip: '' };
  if (o.health_state === 'healthy') {
    const lat = (o.latency_ms != null && o.latency_ms >= 0) ? Math.round(o.latency_ms) + 'ms' : '';
    return { ok: true, txt: lat || tr('fleet_session_up', 'session up'), chip: o.icmp_filtered ? icmpChip() : '' };
  }
  return { ok: false, txt: '', chip: '' };
}
function pingText(o) { const p = linkPing(o); return p.ok ? p.txt : tr('status_down', 'down'); }
function reasonsTip(o) { return (o.health_state && o.health_state !== 'healthy' && (o.reasons || []).length) ? esc(o.reasons.join(' \u00b7 ')) : ''; }
function pingBadge(o) {
  const p = linkPing(o), tip = reasonsTip(o);
  return '<span class="badge ' + (p.ok ? 'ok' : 'err') + '"' + (tip ? ' title="' + tip + '"' : '') + '><span class="dot"></span>' + esc(p.ok ? p.txt : 'no answer') + '</span>' + p.chip;
}
function fleetMs(n) { return n.ping_ms >= 0 ? n.ping_ms : (n.latency_ms >= 0 ? n.latency_ms : -1); }
function renderDashPeers(peers) {
  const card = $('dashPeersCard'), list = $('dashPeersList');
  if (!card || !list) return;
  card.hidden = !peers.length;
  if (!peers.length) { list.innerHTML = ''; return; }
  const ttl = $('dashPeersTitle');
  if (ttl) ttl.textContent = tr('', 'Tunnels') + ' (' + peers.length + ')';
  const k = txt => '<small class="pt-k">' + esc(tr('', txt)) + '</small>';
  list.innerHTML = peers.map(p => {
    const up = !!(p.gre_up || p.frp_up);
    const pg = linkPing(p), tip = reasonsTip(p);
    const traffic = (p.rx != null || p.tx != null) ? fmtBytes((p.rx || 0) + (p.tx || 0)) : '—';
    return '<div class="pt-row" role="row" tabindex="0" data-goto-peer="' + p.id + '"' + (tip ? ' title="' + tip + '"' : '') + '>'
      + '<span class="pt-name" role="cell"><i class="pt-dot' + (up ? ' on' : '') + '"></i><b data-no-i18n>' + esc(p.name || ('peer-' + p.id)) + '</b></span>'
      + '<span role="cell">' + k('Foreign server') + '<span class="pt-mono">' + esc(p.remote_pub || '—') + '</span></span>'
      + '<span role="cell">' + k('Engine') + esc(engLabel(p.engine) || 'FRP') + '</span>'
      + '<span role="cell">' + k('Ports') + '<span class="pt-mono">' + esc((p.ports || []).join(', ') || '—') + '</span></span>'
      + '<span role="cell">' + k('Ping') + '<span class="badge ' + (pg.ok ? 'ok' : 'err') + '"><span class="dot"></span>' + esc(pg.ok ? pg.txt : tr('', 'No answer')) + '</span>' + pg.chip + '</span>'
      + '<span role="cell">' + k('Traffic') + '<span class="pt-mono">' + esc(traffic) + '</span></span>'
      + '</div>';
  }).join('');
  list.querySelectorAll('[data-goto-peer]').forEach(r => {
    r.onclick = () => gotoPeerCard(parseInt(r.dataset.gotoPeer, 10));
    r.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); r.click(); } };
  });
}
if ($('dashPeersOpen')) $('dashPeersOpen').onclick = () => goTab('tunnel');

// ---- Dashboard hero: this server and every tunnel it holds, as one map ----
// Same language as the Tunnel tab's link diagram (tunViz): violet packets go
// out, blue packets come in, GRE is a violet tube, a link that is down is a
// red dashed wire.
const HT_ROW = 64, HT_MAX = 6;
function dashLinks(d, bObj, iran, foreign) {
  const L = [], st = window._lastLocal || {}, peers = d.peers || [], g = d.gre || {}, f = d.frp || {};
  const eng = String(d.active_engine || '').toLowerCase();
  const msOf = o => { const p = linkPing(o); return p.ok ? p.txt : ''; };
  if (g.exists || f.up || f.svc) {
    const up = !!(g.exists || f.up);
    let rate = linkRate('main', st.rx, st.tx, _statusCountersAt);
    const t = d.traffic || {};
    if (!rate && st.rx == null && !peers.length && t.speed_down != null) rate = { dn: t.speed_down, up: t.speed_up };
    L.push({ key: 'main', name: d.main_name || tr('', peers.length ? 'Main tunnel' : (foreign ? 'Iran server' : 'Foreign server')),
      ip: d.remote_pub || g.peer || '', state: vizState(st) || (up ? 'ok' : 'down'),
      eng: /backhaul/.test(eng) || /^backhaul/.test(f.svc || '') ? 'Backhaul' : 'FRP', gre: !!g.exists,
      lat: msOf(st.health_state ? st : d), rate });
  }
  peers.forEach(p => {
    const bh = p.engine === 'backhaul' || p.engine === 'gre-backhaul' || /backhaul/.test(p.frps_svc || '');
    L.push({ key: String(p.id), name: p.name || ('peer-' + p.id), ip: p.remote_pub || '',
      state: vizState(p) || ((p.gre_up || p.frp_up) ? 'ok' : 'down'), eng: bh ? 'Backhaul' : 'FRP',
      gre: !(p.engine === 'backhaul' || p.no_gre), lat: msOf(p), rate: linkRate('p' + p.id, p.rx, p.tx, d.counters_at) });
  });
  if (bObj && (bObj.is_active || bObj.has_config || bObj.remote_host)) {
    L.push({ key: 'bagher', name: bObj.name || 'Bagher', ip: bObj.remote_host || '',
      state: bObj.connected ? 'ok' : (bObj.is_active ? 'warn' : 'down'), eng: 'SSH', gre: false,
      lat: bObj.latency_ms > 0 ? Math.round(bObj.latency_ms) + 'ms' : '', rate: null });
    // more foreign servers on the same Bagher hub
    (Array.isArray(bObj.links) ? bObj.links : []).forEach(l => L.push({ key: 'bagher' + l.id, name: l.name || 'Bagher ' + l.id,
      ip: l.remote_host || '', state: l.connected ? 'ok' : (l.is_active ? 'warn' : 'down'), eng: 'SSH', gre: false,
      lat: l.latency_ms > 0 ? Math.round(l.latency_ms) + 'ms' : '', rate: null }));
  }
  // Xray tunnel links (their foreign end: "listening" waits for Iran)
  (d.xray || []).forEach(x => L.push({ key: 'xray' + x.id, name: x.name || ('Xray ' + x.id), ip: x.remote || '',
    state: x.link === 'up' ? 'ok' : (x.link === 'listening' || x.link === 'checking') ? 'warn' : 'down',
    eng: 'Xray · ' + xrWireName(x), gre: false, lat: x.ping_ms > 0 ? Math.round(x.ping_ms) + 'ms' : '',
    rate: linkRate('xray-' + x.id, x.rx, x.tx, d.counters_at) }));
  const mx = matrixSummary(dashboardMatrix(d));
  if (mx.enabled) {
    const rate = linkRate('matrix-qmx0', mx.rx, mx.tx, d.counters_at);
    const meshPeers = mx.role === 'node' ? [{ name: 'Iran hub', addr: mx.addr, ip: mx.remoteMesh, ping_ok: mx.hub_ping_ok }] : mx.peers;
    (meshPeers.length ? meshPeers : [{ name: tr('', 'Waiting for foreign node'), addr: '' }]).forEach(p => {
      L.push({ key: 'matrix', name: p.name || (mx.role === 'hub' ? 'Foreign node' : 'Iran hub'), ip: p.addr || '',
        state: !mx.service ? 'down' : p.ping_ok && !mx.peer_sync_required ? 'ok' : 'warn', eng: 'Matrix · ' + (mx.family || 'ipv4').toUpperCase(),
        gre: false, lat: p.ping_ok && !mx.peer_sync_required ? tr('', 'mesh connected') : tr('', mx.service ? 'mesh unverified' : 'service stopped'),
        rate: meshPeers.length === 1 ? rate : null });
    });
  }
  return L;
}
// xrWireName: a link's transport in a word (Reality, XHTTP, CDN, mKCP...).
function xrWireName(x) {
  if (x.cdn) return 'CDN';
  if (x.transport === 'raw' && x.security === 'reality') return 'Reality';
  return { xhttp: 'XHTTP', grpc: 'gRPC', ws: 'WS', httpupgrade: 'HTTPUpgrade', kcp: 'mKCP', raw: 'RAW' }[x.transport] || x.transport || '';
}
// gotoXrayLink opens the Xray tab at one link's card.
function gotoXrayLink(id) {
  goTab('xray');
  setTimeout(() => { const el = $('xrLink' + id); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 400);
}
function heroTopo(links, hubName, hubIp) {
  const shown = links.slice(0, links.length > HT_MAX ? HT_MAX - 1 : HT_MAX);
  const more = links.length - shown.length;
  const rows = shown.length + (more ? 1 : 0), H = rows * HT_ROW, mid = H / 2;
  const now = Date.now() / 1000;
  const wire = (l, i) => {
    const y = i * HT_ROW + HT_ROW / 2;
    const d = `M0 ${mid} C130 ${mid} 170 ${y} 300 ${y}`;
    const pk = (cls, bps, dy) => {
      const dur = flowDur(bps);
      if (l.state === 'down' || !dur) return '';
      return `<path class="ht-pk ${cls}" d="${d}" transform="translate(0 ${dy})" style="animation-duration:${dur}s;animation-delay:${(-(now % dur)).toFixed(2)}s"/>`;
    };
    return `<g class="ht-w ht-${l.state}">${l.gre && l.state !== 'down' ? `<path class="ht-gre" d="${d}"/>` : ''}<path class="ht-base" d="${d}"/>`
      + pk('ht-up', l.rate && l.rate.up, -2.5) + pk('ht-dn', l.rate && l.rate.dn, 2.5) + '</g>';
  };
  const node = l => {
    const r = l.rate, meta = [];
    if (l.state === 'down') meta.push(`<span class="ht-err">${esc(tr('', 'No connection'))}</span>`);
    else {
      if (l.lat) meta.push(`<span class="ht-lat">${esc(l.lat)}</span>`);
      if (r) meta.push(`<span class="tv-dn">↓ ${esc(fmtRate(r.dn))}</span><span class="tv-up">↑ ${esc(fmtRate(r.up))}</span>`);
    }
    return `<button type="button" class="ht-node ht-${l.state}" data-goto-link="${esc(l.key)}">
      <i class="ht-dot" aria-hidden="true"></i>
      <span class="ht-id"><b data-no-i18n>${esc(l.name)}</b><small data-no-i18n>${esc(l.ip)}</small></span>
      <span class="ht-tags"><span class="ht-eng" data-no-i18n>${esc(l.eng)}</span>${l.gre ? '<span class="ht-gre-tag">GRE</span>' : ''}</span>
      <span class="ht-meta">${meta.join('')}</span>
    </button>`;
  };
  return `<div class="hero-topo">
    <div class="hero-node ht-hub">
      <span class="hero-node-ic" aria-hidden="true">${ICO_SRV}</span>
      <span class="hero-node-name">${esc(hubName)}</span>
      <span class="hero-node-ip" data-no-i18n>${esc(hubIp)}</span>
    </div>
    <svg class="ht-wires" viewBox="0 0 300 ${H}" preserveAspectRatio="none" height="${H}" aria-hidden="true">${shown.map(wire).join('')}${more ? wire({ state: 'more' }, shown.length) : ''}</svg>
    <div class="ht-nodes">${shown.map(node).join('')}${more ? `<button type="button" class="ht-node ht-more" data-goto-link="">+${more} ${esc(tr('', 'more'))}</button>` : ''}</div>
  </div>`;
}
// Scroll to a peer's full card (switches tab if needed).
function gotoPeerCard(peerId) {
  goTab('tunnel');
  requestAnimationFrame(() => {
    const el = $('peer-card-' + peerId);
    if (el && el.scrollIntoView) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  });
}
// ---- setup form (unified Setup tab: step 1 role, steps 2-3 per role, + add-peer card) ----
let setupExists = false;
let setupUnlocked = false;
function setRole(role) {
  $('sRole').value = role;
  const iran = role === 'iran';
  $('roleIran').setAttribute('aria-pressed', iran);
  $('roleForeign').setAttribute('aria-pressed', !iran);
  $('iranWrap').hidden = !iran;
  $('foreignWrap').hidden = iran;
  // the add-peer card is an Iran-side action: hidden on foreign role
  // (refresh() re-applies this from live status as well).
  if ($('setupAddPeerStep')) $('setupAddPeerStep').hidden = !iran;
  if (iran) { if (!$('sLocalGre').value) $('sLocalGre').value = '10.10.10.2'; if (!$('sPeerGre').value) $('sPeerGre').value = '10.10.10.1'; }
  else { if (!$('fLocalGre').value) $('fLocalGre').value = '10.10.10.1'; if (!$('fPeerGre').value) $('fPeerGre').value = '10.10.10.2'; }
  renderSetupLock();
}
$('roleIran').onclick = () => setRole('iran');
$('roleForeign').onclick = () => setRole('foreign');
// Locked form: when a tunnel exists the Iran fields are disabled and the
// warnbox explains the two paths. Unlocking is the explicit replace consent
// (no modal confirm, no second Overwrite button doing the same thing).
function renderSetupLock() {
  const iran = $('sRole').value !== 'foreign';
  const bagher = $('sEngine') && $('sEngine').value === 'bagher';
  const locked = iran && !bagher && setupExists && !setupUnlocked;
  const fs = $('iranFields');
  if (fs) fs.disabled = locked;
  const lw = $('setupLockWarn');
  if (lw) {
    if (locked) {
      lw.textContent = tr('', 'A tunnel already exists on this server, so the form is locked to stop it being replaced by accident. A new setup makes a new token and the foreign servers linked now disconnect. To connect one more foreign server, use Add Another Server instead.');
      lw.classList.remove('hidden');
    } else lw.classList.add('hidden');
  }
  const show = (id, on) => { const el = $(id); if (el) el.classList.toggle('hidden', !on); };
  if (!iran) { show('setupBtn', false); show('setupUnlockBtn', false); show('setupAddBtn', false); show('setupRelockBtn', false); return; }
  if (bagher) {
    $('setupBtn').textContent = bagherActive() ? tr('', 'Update Bagher and Remake the Bundle') : tr('', 'Start Bagher and Make the Bundle');
    show('setupBtn', true); show('setupUnlockBtn', false); show('setupAddBtn', false); show('setupRelockBtn', false);
    return;
  }
  if (!setupExists) {
    $('setupBtn').textContent = tr('', 'Apply Setup');
    show('setupBtn', true); show('setupUnlockBtn', false); show('setupAddBtn', false); show('setupRelockBtn', false);
  } else if (locked) {
    show('setupBtn', false); show('setupUnlockBtn', true); show('setupAddBtn', true); show('setupRelockBtn', false);
  } else {
    $('setupBtn').textContent = tr('', 'Apply Setup (Replace)');
    show('setupBtn', true); show('setupUnlockBtn', false); show('setupAddBtn', false); show('setupRelockBtn', true);
  }
}
$('setupUnlockBtn').onclick = () => { setupUnlocked = true; renderSetupLock(); };
$('setupRelockBtn').onclick = () => { setupUnlocked = false; renderSetupLock(); };
$('setupAddBtn').onclick = () => {
  const step = $('setupAddPeerStep');
  step.hidden = false;
  step.scrollIntoView({behavior: 'smooth', block: 'start'});
  setTimeout(() => $('pName').focus({preventScroll: true}), 400);
};
function renderBundleBox(bb, bundleStr) {
  if (!bb || !bundleStr) return;
  bb.innerHTML = `
    <div class="u-flex u-ai-c u-jc-sb u-gap-8 u-mb-8">
      <span class="u-fw-600 u-c-tx">${esc(tr('', 'Setup bundle for the foreign server'))}</span>
      <button type="button" class="quantum-btn quantum-btn-primary u-btn-30" data-copy-bundle>${esc(tr('', 'Copy Bundle'))}</button>
    </div>
    <div class="u-mono u-fs-12 u-bg-inset u-p-12x12 u-r-8 u-break u-c-info u-select-all u-bd-info" data-no-i18n>${esc(bundleStr)}</div>
    <div class="u-fs-12 u-c-mu u-mt-8">${esc(tr('', 'On the foreign server, open Setup, choose Foreign and paste this into the bundle box. It fills in everything else.'))}</div>
  `;
  bb.classList.remove('hidden');
  const btn = bb.querySelector('[data-copy-bundle]');
  btn.onclick = () => {
    (navigator.clipboard ? navigator.clipboard.writeText(bundleStr) : Promise.reject())
      .then(() => {
        btn.textContent = tr('', 'Copied');
        setTimeout(() => { btn.textContent = tr('', 'Copy Bundle'); }, 2000);
        toastOk(tr('', 'Bundle copied'), tr('', 'Paste it on the foreign server.'));
      })
      .catch(() => { prompt(tr('', 'Copy setup bundle:'), bundleStr); });
  };
}
function renderIranBundleBox(bundleStr) {
  window._currentIranBundle = bundleStr;
  renderBundleBox($('setupBundle'), bundleStr);
}

async function copyMainIranBundle() {
  try {
    let b = window._currentIranBundle;
    if (!b) {
      const d = await api('/api/setup');
      if (d && d.bundle) {
        b = d.bundle;
        window._currentIranBundle = b;
      }
    }
    if (!b) {
      toastWarn('No bundle found', 'Setup an Iran tunnel first');
      return;
    }
    await (navigator.clipboard ? navigator.clipboard.writeText(b) : Promise.reject());
    toastOk('Bundle Copied!', 'Paste on Foreign server');
  } catch(e) {
    if (window._currentIranBundle) prompt('Copy setup bundle:', window._currentIranBundle);
    else toastWarn('Copy failed', e.message);
  }
}

async function loadSetupDefaults() {
  try {
    const d = await api('/api/setup');
    setupDefaults = d;
    setupExists = !!d.exists;
    setupUnlocked = false;
    if (d.bundle) {
      window._currentIranBundle = d.bundle;
      // Keep bundle cached for on-demand actions; do not auto-display box on initial view
    }
    if (!$('sLocalPub').value) $('sLocalPub').value = d.local_public || '';
    if (!$('fLocalPub').value) $('fLocalPub').value = d.local_public || '';
    if (!$('pLocalPub').value) $('pLocalPub').value = d.local_public || '';
    $('sLocalGre').value = '10.10.10.2'; $('sPeerGre').value = '10.10.10.1';
    $('fLocalGre').value = '10.10.10.1'; $('fPeerGre').value = '10.10.10.2';
    if (d.iran_gre) { $('sLocalGre').value = d.iran_gre; $('fPeerGre').value = d.iran_gre; }
    if (d.foreign_gre) { $('sPeerGre').value = d.foreign_gre; $('fLocalGre').value = d.foreign_gre; }
    if (!$('sFrpPort').value) $('sFrpPort').value = d.frp_port || 7000;
    if (!$('fFrpPort').value) $('fFrpPort').value = d.frp_port || 7000;
    const isForeignHost = d.role_guess && /foreign|frpc/.test(d.role_guess);
    setRole(isForeignHost ? 'foreign' : 'iran');
  } catch(e) { reportErr('setup', e); }
}
// Iran-only apply: token is auto-generated server-side. When a tunnel exists
// the form must be unlocked first (the lock IS the replace consent).
async function doSetup() {
  if ($('sRole').value === 'foreign') return;
  if ($('sEngine') && $('sEngine').value === 'bagher') { await bagherIranApplyClick(); return; }
  if (setupExists && !setupUnlocked) { toastWarn(tr('', 'The form is locked'), tr('', 'Unlock it to replace the tunnel.')); return; }
  const btn = $('setupBtn');
  btn.disabled = true;
  const oldTxt = btn.textContent;
  btn.innerHTML = '<span class="ent-spinner"></span> ' + esc(tr('', 'Applying…'));
  $('setupToken').classList.add('hidden');
  $('setupWarn').classList.add('hidden');
  try {
    const selTrans = $('sTransport') ? $('sTransport').value : 'tcp';
    const body = {
      role: 'iran',
      engine: $('sEngine') ? $('sEngine').value : 'frp',
      transport: selTrans,
      frp_transport: ($('sEngine') && $('sEngine').value === 'frp') ? selTrans : '',
      local_public: $('sLocalPub').value.trim(),
      remote_public: $('sRemotePub').value.trim(),
      name: $('sMainName') ? $('sMainName').value.trim() : '',
      local_gre: $('sLocalGre') ? $('sLocalGre').value.trim() : '',
      peer_gre: $('sPeerGre') ? $('sPeerGre').value.trim() : '',
      frp_port: parseInt($('sFrpPort').value, 10),
      token: '',
      ports: ($('sIranPorts') && !$('wrapIranPorts').classList.contains('hidden')) ? $('sIranPorts').value.trim() : '',
      accept_udp: !!($('sAcceptUdp') && $('sAcceptUdp').checked && !$('sAcceptUdp').disabled && !$('wrapIranUdp').classList.contains('hidden')),
      force: setupExists,
    };
    let r;
    try {
      r = await api('/api/setup', body);
    } catch(e) {
      const w = $('setupWarn');
      w.textContent = e.message;
      w.classList.remove('hidden');
      toastErr(tr('', 'Setup failed'), e.message);
      if (e.steps && e.steps.length) { $('setupOut').classList.remove('hidden'); $('setupOut').textContent = e.steps.join('\n'); }
      btn.disabled = false;
      btn.textContent = oldTxt;
      return;
    }
    const out = $('setupOut');
    out.classList.remove('hidden');
    out.textContent = (r.steps || []).join('\n');
    $('setupToken').classList.add('hidden');
    $('setupBundle').classList.add('hidden');
    if (r.bundle) {
      window._currentIranBundle = r.bundle;
      renderIranBundleBox(r.bundle);
    }
    if (r.token) {
      const t = $('setupToken');
      t.innerHTML = esc(tr('', 'Token, only for panels older than the bundle format:')) + ' <b data-no-i18n>' + esc(r.token) + '</b>';
      t.classList.remove('hidden');
    }
    toastOk(tr('', 'Setup done'), tr('', 'Copy the bundle to the foreign server.'));
    setupExists = true;
    setupUnlocked = false;
    refresh();
  } catch(e) {
    toastErr(tr('', 'Setup failed'), e.message);
    if (e.steps && e.steps.length) {
      const out = $('setupOut');
      out.classList.remove('hidden');
      out.textContent = e.steps.join('\n');
    }
  }
  btn.disabled = false;
  btn.textContent = oldTxt;
  renderSetupLock();
}
$('setupBtn').onclick = () => doSetup();

function updateTransportSelect(selId, eng) {
  const el = $(selId);
  if (!el) return;
  // a new engine family starts from its own default transport
  const fam = eng === 'frp' ? 'frp' : 'backhaul';
  const had = [...el.options].some(o => o.value === 'tcpmux') ? 'backhaul' : 'frp';
  const cur = had === fam ? el.value : '';
  if (eng === 'frp') {
    el.innerHTML = `
      <option value="tcp">TCP (Default)</option>
      <option value="kcp">KCP ARQ UDP (Anti-Loss)</option>
      <option value="quic">QUIC UDP Stream (High-Speed)</option>
      <option value="websocket">WebSocket (HTTP Upgrade)</option>
      <option value="wss">WSS TLS (Obfuscated)</option>
    `;
    if (['tcp', 'kcp', 'quic', 'websocket', 'wss'].includes(cur)) el.value = cur;
    else el.value = 'tcp';
  } else {
    el.innerHTML = `
      <option value="tcpmux">TCPMUX (Multi-stream TCP - Recommended)</option>
      <option value="wssmux">WSSMUX (WebSocket + TLS Obfuscation)</option>
      <option value="tcp">TCP (Plain TCP, can also forward UDP)</option>
      <option value="ws">WS (Plain WebSocket)</option>
      <option value="wsmux">WSMUX (Multiplexed WebSocket)</option>
      <option value="wss">WSS (TLS WebSocket)</option>
      <option value="udp">UDP (forwards UDP only)</option>
    `;
    if (['tcpmux', 'wssmux', 'tcp', 'ws', 'wsmux', 'wss', 'udp'].includes(cur)) el.value = cur;
    else el.value = 'tcpmux';
  }
}

// Setup engines: GRE + FRP, Backhaul (GRE underneath is a yes/no, not an engine
// of its own) and Bagher. sEngine keeps the API value: frp | gre-backhaul |
// backhaul | bagher.
let _bhGre = true;
function setIranEngine(eng) {
  if (eng === 'gre-backhaul') { _bhGre = true; eng = 'backhaul'; }
  const isBh = eng === 'backhaul', isBagher = eng === 'bagher';
  const api_eng = isBh ? (_bhGre ? 'gre-backhaul' : 'backhaul') : eng;
  if ($('sEngine')) $('sEngine').value = api_eng;
  if ($('engGreFrp')) $('engGreFrp').setAttribute('aria-pressed', eng === 'frp');
  if ($('engBh')) $('engBh').setAttribute('aria-pressed', isBh);
  if ($('engBagher')) $('engBagher').setAttribute('aria-pressed', isBagher);
  if ($('bhGreOn')) $('bhGreOn').setAttribute('aria-pressed', _bhGre);
  if ($('bhGreOff')) $('bhGreOff').setAttribute('aria-pressed', !_bhGre);
  if ($('bhGreWrap')) $('bhGreWrap').classList.toggle('hidden', !isBh);
  if ($('bhGreHint')) $('bhGreHint').textContent = _bhGre
    ? tr('', 'The foreign server uses GRE when it works and the public IP while GRE is blocked, then goes back to GRE by itself.')
    : tr('', 'No GRE interface at all: for servers where GRE (protocol 47) is blocked for good.');
  const noGre = api_eng === 'backhaul';
  if ($('bhFamWrap')) $('bhFamWrap').classList.toggle('hidden', !noGre);
  if (!noGre && _bhFam === 6) { _bhFam = 4; syncBhFam(); }
  if ($('iranFields')) $('iranFields').hidden = isBagher;
  if ($('bagherFields')) $('bagherFields').hidden = !isBagher;
  if ($('wrapLocalGre')) $('wrapLocalGre').classList.toggle('hidden', noGre);
  if ($('wrapPeerGre')) $('wrapPeerGre').classList.toggle('hidden', noGre);
  if ($('wrapTransport')) $('wrapTransport').classList.remove('hidden');
  if (!isBagher) updateTransportSelect('sTransport', eng);
  if ($('wrapIranPorts')) $('wrapIranPorts').classList.toggle('hidden', eng === 'frp');
  syncIranUdp();
  if ($('qsLinkTxt')) $('qsLinkTxt').textContent = eng === 'frp' ? 'GRE ⇄ FRP' : isBagher ? 'SSH ⇄ Bagher' : (_bhGre ? 'GRE ⇄ Backhaul' : 'Backhaul');
  if ($('engHint')) {
    if (eng === 'frp') {
      $('engHint').textContent = tr('', 'High-stability Linux GRE kernel tunnel paired with FRP reverse proxy.');
    } else if (isBh) {
      $('engHint').textContent = tr('', 'Multiplexed Backhaul tunnel: one engine, with or without GRE under it.');
    } else {
      $('engHint').textContent = tr('', 'Stealth tunnel over an SSH connection pool.');
    }
  }
  if ($('iranBoxHint')) $('iranBoxHint').textContent = isBagher
    ? tr('', 'The bundle carries the SSH key, the ports and the pool. Paste it in the foreign server\'s Setup.')
    : tr('', 'Token is auto-generated. After setup, copy the bundle below to the Foreign side — one paste fills everything there.');
  if (isBagher) bagherSetupSync();
  else if ($('bagherManual')) $('bagherManual').classList.add('hidden');
  renderSetupLock();
}
// UDP in Setup: FRP always forwards it; Backhaul forwards it when asked (tcp
// inside the tunnel, the other transports with a second Backhaul on the udp
// transport); the udp transport carries UDP only. Bagher has its own box.
function syncIranUdp() {
  const eng = $('sEngine') ? $('sEngine').value : 'frp';
  const tr_ = $('sTransport') ? $('sTransport').value : '';
  const cb = $('sAcceptUdp'), wrap = $('wrapIranUdp'), hint = $('iranUdpHint');
  if (!cb || !wrap) return;
  const frp = eng === 'frp';
  wrap.classList.toggle('hidden', eng === 'bagher' || (!frp && tr_ === 'udp'));
  if (frp && !cb.disabled) cb.dataset.user = cb.checked ? '1' : '';
  if (!frp && cb.disabled) cb.checked = cb.dataset.user === '1';
  cb.disabled = frp;
  if (frp) cb.checked = true;
  if (hint) hint.textContent = frp ? tr('', 'FRP always forwards TCP and UDP on these ports.')
    : tr_ === 'tcp' ? tr('', 'UDP rides inside the tunnel.')
    : tr('', 'A second Backhaul with the udp transport carries UDP, on its own port (the first free one after this port; open it for TCP and UDP).');
}
if ($('sTransport')) $('sTransport').addEventListener('change', syncIranUdp);
if ($('sshfwdUdp')) $('sshfwdUdp').addEventListener('change', e => { e.target.dataset.touched = '1'; });
if ($('engGreFrp')) $('engGreFrp').onclick = () => setIranEngine('frp');
if ($('engBh')) $('engBh').onclick = () => setIranEngine('backhaul');
if ($('engBagher')) $('engBagher').onclick = () => setIranEngine('bagher');
// Backhaul without GRE connects the servers over IPv4 or IPv6 (GRE needs IPv4).
let _bhFam = 4;
function syncBhFam() {
  const six = _bhFam === 6, d = setupDefaults || {};
  if ($('bhFam4')) $('bhFam4').setAttribute('aria-pressed', !six);
  if ($('bhFam6')) $('bhFam6').setAttribute('aria-pressed', six);
  for (const id of ['sLocalPub', 'sRemotePub']) if ($(id)) $(id).setAttribute('inputmode', six ? 'text' : 'decimal');
  if ($('sRemotePub')) $('sRemotePub').placeholder = six ? 'e.g. 2001:db8::10' : 'e.g. 203.0.113.10';
  const cur = $('sLocalPub') ? $('sLocalPub').value.trim() : '';
  if ($('sLocalPub') && (!cur || (six ? isIPv4(cur) : isIPv6(cur)))) $('sLocalPub').value = (six ? d.local_public6 : d.local_public) || '';
  if ($('bhFamHint')) $('bhFamHint').textContent = !six ? ''
    : d.local_public6 ? tr('', 'The foreign server dials the IPv6 address of this server. Both servers need a public IPv6 address.')
    : tr('', 'No public IPv6 address was found on this server: enter it by hand, or connect over IPv4.');
}
if ($('bhFam4')) $('bhFam4').onclick = () => { _bhFam = 4; syncBhFam(); };
if ($('bhFam6')) $('bhFam6').onclick = () => { _bhFam = 6; syncBhFam(); };
if ($('bhGreOn')) $('bhGreOn').onclick = () => { _bhGre = true; setIranEngine('backhaul'); };
if ($('bhGreOff')) $('bhGreOff').onclick = () => { _bhGre = false; setIranEngine('backhaul'); };

// Bagher in Setup: saved values and the headless-foreign commands.
function bagherSetupSync() {
  const d = _sshfwdData || {};
  const fill = (id, v) => { const el = $(id); if (el && !el.value && v) el.value = v; };
  fill('sshfwdRemoteHost', d.remote_host);
  fill('sshfwdPorts', Array.isArray(d.ports) ? d.ports.join(', ') : '');
  fill('sshfwdRemotePort', d.remote_ssh_port > 0 ? d.remote_ssh_port : '');
  fill('sshfwdRemoteUser', d.remote_user);
  fill('sshfwdFRPPort', d.frp_bind_port > 0 ? d.frp_bind_port : '');
  fill('sshfwdPoolCount', d.pool_count > 0 ? d.pool_count : '');
  const u = $('sshfwdUdp');
  if (u && !u.dataset.touched) u.checked = !!d.udp;
  if ($('sshfwdForeignCmd')) $('sshfwdForeignCmd').value = d.foreign_setup_cmd || '';
  if ($('sshfwdAuthLine')) $('sshfwdAuthLine').value = d.auth_line || '';
  const iranBagher = $('sEngine') && $('sEngine').value === 'bagher' && $('sRole').value !== 'foreign';
  if ($('bagherManual')) $('bagherManual').classList.toggle('hidden', !(iranBagher && bagherActive() && (d.foreign_setup_cmd || d.auth_line)));
}
function bagherActive() {
  const d = _sshfwdData || {};
  return !!(d.is_active || d.enabled);
}
// Old links and the Benchmark tab land here: Setup with Bagher picked.
function openBagherSetup(host) {
  goTab('setup');
  setRole('iran');
  setIranEngine('bagher');
  if (host && $('sshfwdRemoteHost')) $('sshfwdRemoteHost').value = host;
}

if ($('pEngine')) {
  $('pEngine').addEventListener('change', () => {
    const v = $('pEngine').value;
    const isBh = v === 'backhaul';
    if ($('wrapPeerTransport')) $('wrapPeerTransport').classList.remove('hidden');
    updateTransportSelect('pTransport', v);
    if ($('wrapPeerLocalGre')) $('wrapPeerLocalGre').classList.toggle('hidden', isBh);
    if ($('wrapPeerPeerGre')) $('wrapPeerPeerGre').classList.toggle('hidden', isBh);
    syncPeerUdp();
  });
}

// Add-peer UDP: Backhaul peers only (FRP always forwards it; udp carries UDP only).
function syncPeerUdp() {
  const v = $('pEngine') ? $('pEngine').value : 'frp';
  const t = $('pTransport') ? $('pTransport').value : '';
  if ($('wrapPeerUdp')) $('wrapPeerUdp').classList.toggle('hidden', v === 'frp' || t === 'udp');
}
if ($('pTransport')) $('pTransport').addEventListener('change', syncPeerUdp);

// Foreign join: bundle-first UX supporting hsh1_, bh1_, and gh1_ bundles.
function parseBundleClient(s) {
  s = (s || '').trim();
  const v4 = isIPv4;
  if (s.startsWith('bh1_')) {
    const parts = s.slice(4).split('_');
    if (parts.length < 4 || parts.length > 5) return {error: 'bh1 bundle must have 4 or 5 parts'};
    const [iranPub, portS, transport, token] = parts;
    if (!isIP(iranPub)) return {error: 'bad Iran public IP in bundle'};
    const port = parseInt(portS, 10);
    if (!/^\d+$/.test(portS) || port < 1 || port > 65535) return {error: 'bad port in bundle'};
    if (!token || token.length > 128) return {error: 'bad token in bundle'};
    const rawPorts = (parts[4] || '').trim();
    return {engine: 'backhaul', iranPub, port, transport: (transport || 'tcpmux').replace(/\+udp\d*$/, ''), udp: /\+udp\d*$/.test(transport), token, rawPorts, ports: rawPorts ? rawPorts.split(',') : []};
  }
  if (s.startsWith('gh1_')) {
    const parts = s.slice(4).split('_');
    if (parts.length < 6 || parts.length > 7) return {error: 'gh1 bundle must have 6 or 7 parts'};
    const [iranPub, portS, iranGre, foreignGre, transport, token] = parts;
    if (!v4(iranPub)) return {error: 'bad Iran public IP in bundle'};
    const port = parseInt(portS, 10);
    if (!/^\d+$/.test(portS) || port < 1 || port > 65535) return {error: 'bad port in bundle'};
    if (!v4(iranGre)) return {error: 'bad Iran GRE IP in bundle'};
    if (!v4(foreignGre)) return {error: 'bad foreign GRE IP in bundle'};
    if (!token || token.length > 128) return {error: 'bad token in bundle'};
    const rawPorts = (parts[6] || '').trim();
    return {engine: 'gre-backhaul', iranPub, port, iranGre, foreignGre, transport: (transport || 'tcpmux').replace(/\+udp\d*$/, ''), udp: /\+udp\d*$/.test(transport), token, rawPorts, ports: rawPorts ? rawPorts.split(',') : []};
  }
  if (s.startsWith('hsh1_')) {
    const parts = s.slice(5).split('_');
    if (parts.length < 5 || parts.length > 8) return {error: 'bundle must have 5 to 8 underscore parts'};
    const [iranPub, portS, iranGre, foreignGre, token] = parts;
    if (!v4(iranPub)) return {error: 'bad Iran public IP in bundle'};
    const port = parseInt(portS, 10);
    if (!/^\d+$/.test(portS) || port < 1 || port > 65535) return {error: 'bad control port in bundle'};
    if (!v4(iranGre)) return {error: 'bad Iran GRE IP in bundle'};
    if (!v4(foreignGre)) return {error: 'bad foreign GRE IP in bundle'};
    if (!token || token.length > 128) return {error: 'bad token in bundle'};
    let ports = [];
    let fouPorts = [];
    let transport = 'tcp';
    for (let i = 5; i < parts.length; i++) {
      const p = parts[i];
      if (!p) continue;
      if (p.startsWith('tr-')) {
        transport = p.slice(3);
      } else if (p.startsWith('fou')) {
        const fps = p.slice(3).split('-').map(x => parseInt(x.trim(), 10)).filter(x => x >= 1 && x <= 65535);
        if (fps.length) fouPorts = fps;
      } else {
        const parsed = p.split(/[-,]/).map(x => parseInt(x.trim(), 10)).filter(x => x >= 1 && x <= 65535);
        if (parsed.length) ports = parsed;
      }
    }
    return {engine: 'frp', iranPub, port, iranGre, foreignGre, token, ports, fouPorts, transport};
  }
  return null;
}

// Pasting a bundle auto-fills ports + advanced fields. The bundle decides the
// engine and the FRP transport (the server applies them over the form), so the
// form shows them and hides options the engine does not use.
const JOIN_ENGINE = LS_ENGINE;
const isBagherBundle = s => /^BAGHER:/i.test(s || '');

// Shared request builder for the foreign "join" flow: the Setup tab's Connect
// button and the topology wizard's bundle-only foreign side both call it, so
// the requests they send can never drift. Returns { path, body } ready for
// api(), or { error } with an inline message (nothing has been sent yet).
// `over` lets a caller pin fields the join form would otherwise supply (the
// wizard runs without the join form): ports, frp_transport, name, dial,
// use_encryption, use_compression, proxy_protocol. Invalid input is rejected
// here before any API call is made.
async function joinRequestBody(raw, over) {
  over = over || {};
  raw = String(raw || '').trim();
  if (isBagherBundle(raw)) {
    return { path: '/api/sshfwd', body: { action: 'apply_bundle', bundle: raw, name: over.name !== undefined ? over.name : ($('jName') ? $('jName').value.trim() : '') } };
  }
  const isBundle = raw.startsWith('hsh1_') || raw.startsWith('bh1_') || raw.startsWith('gh1_');
  let bundle = null, token = raw;
  if (isBundle) {
    bundle = parseBundleClient(raw);
    if (!bundle || bundle.error) {
      return { error: tr('', bundle ? bundle.error : 'bad bundle') + '. ' + tr('', 'Check the paste, or use a legacy token and the manual fields.') };
    }
    token = bundle.token;
    if (over.ports === undefined && $('jPorts') && !$('jPorts').value.trim() && bundle.ports.length) {
      $('jPorts').value = bundle.rawPorts || bundle.ports.join(', ');
    }
  }
  if (!token) {
    return { error: tr('', 'Paste the bundle from the Iran server first: its Setup tab after Apply Setup, or Copy Bundle on its Tunnel tab.') };
  }
  const st = await api('/api/status').then(s => s.local || {}).catch(() => ({}));
  const d = await api('/api/setup').catch(() => ({}));
  const jPorts = $('jPorts');
  const ports = over.ports !== undefined ? over.ports
    : ((jPorts && jPorts.value.trim()) || ((st.proxy_ports || []).join(', ') || (st.proxies || []).join(', ')));
  const m = (st.gre || {});
  const adv = id => { const el = $(id); return el ? el.value.trim() : ''; };
  const ppVal = over.proxy_protocol !== undefined ? over.proxy_protocol : ($('jProxyProtocol') && $('jProxyProtocol').checked ? 'v2' : 'off');
  const frpTransVal = over.frp_transport !== undefined ? over.frp_transport : ($('jFRPTransport') ? $('jFRPTransport').value : 'tcp');
  const encVal = over.use_encryption !== undefined ? over.use_encryption : ($('jEncryption') && $('jEncryption').checked);
  const compVal = over.use_compression !== undefined ? over.use_compression : ($('jCompression') && $('jCompression').checked);
  const nameVal = over.name !== undefined ? over.name : ($('jName') ? $('jName').value.trim() : '');
  const dialVal = over.dial !== undefined ? over.dial : ($('jDial') ? $('jDial').value : 'auto');
  const body = bundle ? {
    role: 'foreign',
    engine: bundle.engine || 'frp',
    transport: bundle.transport || 'tcpmux',
    frp_transport: frpTransVal,
    use_encryption: encVal,
    use_compression: compVal,
    proxy_protocol: ppVal,
    local_public: adv('fLocalPub') || m.local || d.local_public || '',
    remote_public: bundle.iranPub || m.peer_ip || '',
    local_gre: bundle.foreignGre || (m.inner || '').split('/')[0] || '',
    peer_gre: bundle.iranGre || '',
    frp_port: bundle.port,
    token: raw,
    dial: bundle.engine === 'backhaul' ? '' : dialVal,
    accept_udp: !!bundle.udp,
    name: nameVal,
    ports, force: true,
  } : {
    role: 'foreign',
    frp_transport: frpTransVal,
    use_encryption: encVal,
    use_compression: compVal,
    proxy_protocol: ppVal,
    local_public: m.local || adv('fLocalPub') || d.local_public || '',
    remote_public: m.peer_ip || adv('fRemotePub') || $('sRemotePub').value.trim(),
    local_gre: (m.inner || '').split('/')[0] || adv('fLocalGre') || $('sLocalGre').value.trim(),
    peer_gre: peerInnerHint(st) || adv('fPeerGre') || $('sPeerGre').value.trim(),
    frp_port: st.frp_port || parseInt(adv('fFrpPort') || $('sFrpPort').value, 10) || 7000,
    name: nameVal,
    token, ports, force: true,
  };
  if (!body.ports) {
    return { error: bundle && bundle.ports.length === 0
      ? tr('', 'This bundle has no ports. Enter the reverse ports (for example 443, 2083) above.')
      : tr('', 'Enter the reverse ports, for example 443, 2083.') };
  }
  return { path: '/api/setup', body };
}

function joinBundleSync() {
  const w = $('joinWarn'), info = $('joinBundleInfo'), sel = $('jFRPTransport');
  const raw = $('jToken').value.trim();
  const isBundle = raw.startsWith('hsh1_') || raw.startsWith('bh1_') || raw.startsWith('gh1_');
  w.classList.add('hidden');
  info.hidden = true;
  sel.disabled = false;
  $('joinFrpOpts').hidden = false;
  $('jPortsWrap').hidden = false;
  $('joinDialWrap').classList.add('hidden');
  if (isBagherBundle(raw)) {
    // the Bagher bundle carries the ports, keys and pool: nothing to fill in
    $('joinFrpOpts').hidden = true;
    $('jPortsWrap').hidden = true;
    info.textContent = tr('', 'Bagher bundle: it carries the ports and keys. Connect starts the foreign side of the tunnel.');
    info.hidden = false;
    return;
  }
  if (!isBundle) return;
  const b = parseBundleClient(raw);
  if (!b || b.error) {
    w.textContent = tr('', b ? b.error : 'bad bundle') + '. ' + tr('', 'Check the paste, or use a legacy token and the manual fields.');
    w.classList.remove('hidden');
    return;
  }
  const forceSet = (id, v) => { const el = $(id); if (el) el.value = v; };
  forceSet('jPorts', b.rawPorts || (b.ports.length ? b.ports.join(', ') : ''));
  forceSet('fRemotePub', b.iranPub);
  forceSet('fFrpPort', String(b.port));
  if (b.engine !== 'backhaul') { forceSet('fLocalGre', b.foreignGre); forceSet('fPeerGre', b.iranGre); }
  if (b.engine === 'frp') {
    if ([...sel.options].some(o => o.value === b.transport)) sel.value = b.transport;
    sel.disabled = true;
  }
  $('joinFrpOpts').hidden = b.engine !== 'frp';
  $('joinDialWrap').classList.toggle('hidden', b.engine === 'backhaul');
  let msg = docTpl('{0} bundle: Iran server {1}, port {2}, transport {3}.', [JOIN_ENGINE[b.engine] || b.engine, b.iranPub, b.port, b.transport]);
  if (b.udp) msg += ' ' + tr('', 'UDP is forwarded too.');
  if (!b.ports.length) msg += ' ' + tr('', 'It has no ports: enter the reverse ports above.');
  info.textContent = msg;
  info.hidden = false;
}
$('jToken').addEventListener('input', joinBundleSync);

$('joinBtn').onclick = async () => {
  const b = $('joinBtn');
  b.disabled = true;
  const oldTxt = b.textContent;
  $('joinWarn').classList.add('hidden');
  if (isBagherBundle($('jToken').value.trim())) {
    b.innerHTML = '<span class="ent-spinner"></span> ' + esc(tr('', 'Connecting…'));
    await bagherForeignConnectClick($('jToken').value.trim());
    b.disabled = false;
    b.textContent = oldTxt;
    return;
  }
  // A join replaces whatever tunnel this server has: ask first.
  if (setupExists && !await entConfirm(tr('', 'Replace This Tunnel?'), tr('', 'This server already has a tunnel. Connecting replaces it, and anything it carries now stops.'), tr('', 'Replace and Connect'))) {
    b.disabled = false;
    return;
  }
  b.innerHTML = '<span class="ent-spinner"></span> ' + esc(tr('', 'Connecting…'));
  try {
    // Same builder the topology wizard's foreign flow sends through: one
    // shared body, so the two join paths can never drift. Invalid input is
    // rejected inside without any API call.
    const req = await joinRequestBody($('jToken').value.trim());
    if (req.error) {
      const w = $('joinWarn');
      w.textContent = req.error;
      w.classList.remove('hidden');
      b.disabled = false; b.textContent = oldTxt; return;
    }
    const r = await api(req.path, req.body);
    const out = $('joinOut');
    out.classList.remove('hidden');
    out.textContent = (r.steps || []).join('\n');
    toastOk(tr('', 'Connected to the Iran server'));
    refresh(); loadSetupDefaults();
  } catch(e) {
    const w = $('joinWarn');
    w.textContent = e.message;
    w.classList.remove('hidden');
    if (e.steps && e.steps.length) {
      const out = $('joinOut');
      out.classList.remove('hidden');
      out.textContent = e.steps.join('\n');
    }
  }
  b.disabled = false;
  b.textContent = oldTxt;
};
// best-effort Iran-side inner IP hint: known default, else peer GRE +/-1 guess
function peerInnerHint(st) {
  if (st && st.gre_peer) return st.gre_peer;
  return '';
}

function doLogin() {
  return (async () => {
    try {
      await api('/api/login', {username: $('u').value, password: $('p').value, code: $('totpCode').value.trim()});
      $('p').value = ''; $('totpCode').value = ''; $('codeField').classList.add('hidden'); $('loginErr').textContent = '';
      showApp(); bootRestoreTab(); refresh(); loadSetupDefaults(); loadVersion(); accessRefresh(); termFlagRefresh(); tlsRefresh(); twofaRefresh(); idleRefresh(); termAllowRefresh(); alertsRefresh(); metricsRefresh(); histRefresh(); advisorRefresh();
    } catch(e) {
      if (e.code === 'E-AUTH-09') { $('codeField').classList.remove('hidden'); $('totpCode').focus(); }
      $('loginErr').textContent = e.message;
    }
  })();
}
$('loginForm').addEventListener('submit', e => { e.preventDefault(); doLogin(); });
$('u').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('p').focus(); } });
$('toggle').addEventListener('click', () => {
  const i = $('p'), t = $('toggle'), e = $('eye');
  const show = i.type === 'password';
  i.type = show ? 'text' : 'password';
  t.setAttribute('aria-pressed', show); t.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  e.innerHTML = show
    ? '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/>'
    : '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>';
  i.focus();
});
// kinetic grid background (same as Quantum login)
(function(){
  const CELL_SIZE = 55, INFLUENCE_RADIUS = 260, MAX_WARP = 24;
  const INFLUENCE_RADIUS_SQ = INFLUENCE_RADIUS * INFLUENCE_RADIUS;
  const DOT_SPACING = 28, LERP_SPEED = 0.08;
  const LINE_BASE = { r: 255, g: 255, b: 255, a: 0.08 }; // set per theme in renderStaticBg
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let bgTheme = '', drawnTheme = '';
  const NODE_BASE_RADIUS = 1.8, NODE_ACTIVE_RADIUS = 3.2;
  const lerpN = (a,b,t) => a + (b - a) * t;
  const lerpColor = (base,active,t) => {
    const r = Math.round(lerpN(base.r,active.r,t)), g = Math.round(lerpN(base.g,active.g,t)),
          b = Math.round(lerpN(base.b,active.b,t)), a = lerpN(base.a,active.a,t);
    return 'rgba('+r+','+g+','+b+','+a.toFixed(3)+')';
  };
  const canvas = document.getElementById('kineticGrid');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, mouse = {x:-9999,y:-9999}, targetMouse = {x:-9999,y:-9999}, ripples = [];
  const theme = { bg:'#09090b', lineActive:{r:56,g:189,b:248,a:0.9},
    nodeActive:{r:56,g:189,b:248,a:1.0}, glow:'56,189,248', ripple:'56,189,248' };

  // Offscreen canvas cache for static background dot grid
  const bgCanvas = document.createElement('canvas');
  const bgCtx = bgCanvas.getContext('2d');
  function renderStaticBg() {
    // Follow the panel theme: the login page was dark even in the light theme.
    const light = document.body.dataset.t === 'light';
    bgTheme = document.body.dataset.t || '';
    drawnTheme = ''; // resize or theme change: draw the still frame again
    Object.assign(LINE_BASE, light ? { r: 0, g: 0, b: 0, a: 0.07 } : { r: 255, g: 255, b: 255, a: 0.08 });
    bgCanvas.width = W;
    bgCanvas.height = H;
    bgCtx.fillStyle = getComputedStyle(document.body).getPropertyValue('--bg').trim() || theme.bg;
    bgCtx.fillRect(0, 0, W, H);
    bgCtx.fillStyle = light ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.05)';
    for (let x = DOT_SPACING/2; x < W; x += DOT_SPACING) {
      for (let y = DOT_SPACING/2; y < H; y += DOT_SPACING) {
        bgCtx.beginPath();
        bgCtx.arc(x, y, 0.7, 0, Math.PI * 2);
        bgCtx.fill();
      }
    }
  }

  // Pre-allocated reusable grid point and proximity buffers
  let cols = 0, rows = 0, cellW = 0, cellH = 0;
  let pts = [], prox = [];
  function allocateBuffers() {
    cols = Math.max(2, Math.ceil(W / CELL_SIZE)) + 1;
    rows = Math.max(2, Math.ceil(H / CELL_SIZE)) + 1;
    cellW = W / (cols - 1);
    cellH = H / (rows - 1);
    pts = new Array(rows);
    prox = new Array(rows);
    for (let r = 0; r < rows; r++) {
      pts[r] = new Array(cols);
      prox[r] = new Float32Array(cols);
      for (let c = 0; c < cols; c++) {
        pts[r][c] = { x: 0, y: 0 };
      }
    }
  }

  function setSize(){
    W = innerWidth; H = innerHeight;
    canvas.width = W; canvas.height = H;
    renderStaticBg();
    allocateBuffers();
    if (mouse.x === -9999) { mouse = {x:W/2,y:H/2}; targetMouse = {x:W/2,y:H/2}; }
  }
  addEventListener('resize', setSize); setSize();
  addEventListener('mousemove', e => { targetMouse.x = e.clientX; targetMouse.y = e.clientY; });
  addEventListener('click', e => { if (!still) ripples.push({x:e.clientX,y:e.clientY,radius:0,opacity:1,born:performance.now()}); });

  function updateWarpedPoint(gx, gy, col, row, targetPt, rowIdx, colIdx){
    const edgeMargin = 1.5;
    const colPin = Math.min(col/edgeMargin,(cols-1-col)/edgeMargin,1);
    const rowPin = Math.min(row/edgeMargin,(rows-1-row)/edgeMargin,1);
    const pinFactor = colPin*colPin*rowPin*rowPin;

    const dx = gx - mouse.x, dy = gy - mouse.y;
    const distSq = dx * dx + dy * dy;
    let proximity = 0, mx = 0, my = 0;

    if (distSq < INFLUENCE_RADIUS_SQ && distSq > 0 && pinFactor > 0){
      const dist = Math.sqrt(distSq);
      const t = dist / INFLUENCE_RADIUS;
      proximity = (1 - t) * pinFactor;
      const eased = t < 0.01 ? 0 : (1 - t) * (1 - t) * Math.min(1, dist / 60);
      const warpAmt = eased * MAX_WARP * pinFactor;
      const invDist = 1 / dist;
      mx = -dx * invDist * warpAmt;
      my = -dy * invDist * warpAmt;
    }

    let rx = 0, ry = 0;
    const waveWidth = 55;
    for (let i = 0; i < ripples.length; i++){
      const r = ripples[i];
      const rdx = gx - r.x, rdy = gy - r.y;
      const rdistSq = rdx * rdx + rdy * rdy;
      const minR = Math.max(0, r.radius - waveWidth);
      const maxR = r.radius + waveWidth;
      if (rdistSq >= minR * minR && rdistSq <= maxR * maxR) {
        const rdist = Math.sqrt(rdistSq);
        const diff = rdist - r.radius;
        if (Math.abs(diff) < waveWidth){
          const strength = (1 - Math.abs(diff) / waveWidth) * r.opacity * 18 * pinFactor;
          const invRDist = rdist > 0 ? 1 / rdist : 0;
          const sign = diff < 0 ? 1 : -1;
          rx += rdx * invRDist * strength * sign;
          ry += rdy * invRDist * strength * sign;
        }
      }
    }

    targetPt.x = gx + mx + rx;
    targetPt.y = gy + my + ry;
    prox[rowIdx][colIdx] = proximity;
  }

  function draw(now){
    ctx.drawImage(bgCanvas, 0, 0);

    for (let i = ripples.length-1; i >= 0; i--){
      const r = ripples[i], age = (now-r.born)/1000;
      r.radius = Math.max(0,age*400); r.opacity = Math.max(0,1-age*1.2);
      if (r.opacity <= 0) {
        ripples[i] = ripples[ripples.length - 1];
        ripples.pop();
      }
    }

    for (let row = 0; row < rows; row++){
      for (let col = 0; col < cols; col++){
        updateWarpedPoint(col*cellW, row*cellH, col, row, pts[row][col], row, col);
      }
    }

    const drawSeg = (p1,p2,pr1,pr2) => {
      const avg = (pr1+pr2)/2, t = avg*avg*(3-2*avg);
      ctx.beginPath(); ctx.moveTo(p1.x,p1.y); ctx.lineTo(p2.x,p2.y);
      ctx.strokeStyle = lerpColor(LINE_BASE,theme.lineActive,t);
      ctx.lineWidth = lerpN(0.8,1.5,t); ctx.stroke();
    };
    ctx.lineCap = 'butt';
    for (let row = 0; row < rows; row++)
      for (let col = 0; col < cols-1; col++) drawSeg(pts[row][col],pts[row][col+1],prox[row][col],prox[row][col+1]);
    for (let col = 0; col < cols; col++)
      for (let row = 0; row < rows-1; row++) drawSeg(pts[row][col],pts[row+1][col],prox[row][col],prox[row+1][col]);
    for (let row = 0; row < rows; row++)
      for (let col = 0; col < cols; col++){
        const p = pts[row][col], pr = prox[row][col], t = pr*pr*(3-2*pr);
        const r = lerpN(NODE_BASE_RADIUS,NODE_ACTIVE_RADIUS,t);
        if (t > 0.3){
          const glowR = r+lerpN(0,6,(t-0.3)/0.7);
          const grd = ctx.createRadialGradient(p.x,p.y,r*0.5,p.x,p.y,glowR);
          grd.addColorStop(0,'rgba('+theme.glow+','+(t*0.3).toFixed(3)+')');
          grd.addColorStop(1,'rgba('+theme.glow+',0)');
          ctx.beginPath(); ctx.arc(p.x,p.y,glowR,0,Math.PI*2);
          ctx.fillStyle = grd; ctx.fill();
        }
        ctx.beginPath(); ctx.arc(p.x,p.y,r,0,Math.PI*2);
        ctx.fillStyle = lerpColor({r:255,g:255,b:255,a:0.2},theme.nodeActive,t); ctx.fill();
      }
    for (let i = 0; i < ripples.length; i++){
      const r = ripples[i];
      ctx.beginPath(); ctx.arc(r.x,r.y,Math.max(0,r.radius),0,Math.PI*2);
      ctx.strokeStyle = 'rgba('+theme.ripple+','+(r.opacity*0.28).toFixed(3)+')';
      ctx.lineWidth = 1.5; ctx.stroke();
    }
  }

  (function animate(now){
    if (document.hidden || $('login')?.classList.contains('hidden')) {
      requestAnimationFrame(animate);
      return;
    }
    if (bgTheme !== (document.body.dataset.t || '')) renderStaticBg();
    // Reduced motion: one still frame per theme, no warp toward the pointer.
    if (still && drawnTheme === bgTheme) { requestAnimationFrame(animate); return; }
    if (!still) {
      mouse.x = lerpN(mouse.x,targetMouse.x,LERP_SPEED);
      mouse.y = lerpN(mouse.y,targetMouse.y,LERP_SPEED);
    }
    draw(now);
    drawnTheme = bgTheme;
    requestAnimationFrame(animate);
  })(0);
})();
$('logoutBtn').onclick = async () => { try { await api('/api/logout', {}); } catch(e){ /* logout best-effort: always fall through to login screen */ } showLogin(); };
$('refreshBtn').onclick = refresh;
if ($('tunnelDetailBack')) $('tunnelDetailBack').onclick = () => closeTunnelDetail();
$('removeTunnelBtn').onclick = async () => {
  if (!await entConfirm(tr('', 'Remove Tunnel?'), tr('', 'The tunnel on this server is deleted: its GRE interface, tunnel service and their configs. The other server keeps its side until you remove it there. The panel stays.'), tr('', 'Remove Tunnel'))) return;
  const b = $('removeTunnelBtn');
  b.disabled = true;
  try {
    const r = await api('/api/action', {action: 'remove-tunnel'});
    showActOut(tr('', 'Remove Tunnel'), r.output || 'tunnel removed');
    toastOk(tr('', 'Tunnel removed'));
    refresh();
  } catch(e) { toastErr(tr('', 'Tunnel removal failed'), e.message); }
  b.disabled = false;
};
$('optimizeBtn').onclick = () => runNetOptimize($('optimizeBtn'));
$('restoreBtn').onclick = () => runNetRestore($('restoreBtn'));
if ($('actOutClose')) $('actOutClose').onclick = () => $('actOutWrap').classList.add('hidden');
let logSvc = 'frps', logTimer = null, logRaw = '', logFindings = [];
function logLevelMatch(line, lvl) {
  if (!lvl) return true;
  const l = line.toLowerCase();
  if (lvl === 'error') return /error|fail|refus|denied|panic|fatal/.test(l);
  if (lvl === 'warn') return /warn|error|fail|refus|denied|retry|timeout/.test(l);
  if (lvl === 'login') return /login|auth|sess|password|unauthor/.test(l);
  return true;
}
function paintLogs() {
  const q = ($('logSearch').value || '').toLowerCase();
  const lvl = $('logLevel').value;
  const lines = logRaw.split('\n').filter(ln => (!q || ln.toLowerCase().includes(q)) && logLevelMatch(ln, lvl));
  if (lines.length) $('logs').textContent = lines.join('\n');
  else $('logs').innerHTML = stateEmpty({ title: tr('empty_logs_title', 'No log lines'), msg: tr('empty_logs_msg', 'Nothing to show for this service yet.'), actionKey: 'logs', compact: true });
  $('logMeta').textContent = logRaw ? `${logRaw.split('\n').length} lines from ${logSvc} · showing ${lines.length}` : '—';
  const box = $('logFindings');
  if (!logFindings.length) { box.innerHTML = '<div class="qs-hint">\u2713 no known error signatures in these lines.</div>'; }
  else box.innerHTML = logFindings.map(f =>
    `<div class="u-bd-er u-tint-er u-r-10 u-p-12x12">` +
    `<div class="u-flex u-gap-8 u-ai-c u-wrap"><span class="badge err"><span class="dot u-bg-er"></span>${esc(f.code)}${f.count > 1 ? ' ×' + f.count : ''}</span>` +
    `<b>${esc(f.msg)}</b></div>` +
    (f.hint ? `<div class="qs-hint u-mt-4">\u21AA ${esc(f.hint)}</div>` : '') +
    (f.line ? `<div class="qs-hint u-mt-4 u-mono">“${esc(f.line)}”</div>` : '') +
    `</div>`).join('');
}
async function loadErrors() {
  try {
    const j = await api('/api/errors?n=50');
    const evs = j.events || [];
    const ec = $('errCount'); if (ec) ec.textContent = evs.length ? evs.length + ' recorded' : '';
    $('errList').innerHTML = evs.length ? '<div class="ent-tbl-wrap" tabindex="0"><table class="ent-tbl ent-stack"><thead><tr><th data-sort="0" tabindex="0" aria-sort="none">Code</th><th data-sort="1" tabindex="0" aria-sort="none">Time · Endpoint</th><th data-sort="2" tabindex="0" aria-sort="none">Detail</th></tr></thead><tbody>'
      + evs.slice().reverse().map(e =>
      `<tr><td data-label="Code"><span class="badge err"><span class="dot"></span>${esc(e.code)}</span></td>` +
      `<td data-label="Time" class="mono u-ws-normal">${esc(e.time || '')}<br>${esc(e.endpoint || '')}</td>` +
      `<td data-label="Detail" class="u-ws-normal">${esc(e.detail || '')}</td></tr>`).join('') + '</tbody></table></div>'
      : stateEmpty({ title: tr('empty_errors_title', 'No panel errors'), msg: tr('empty_errors_msg', 'Clean run — every failure will appear here with its code.'), compact: true });
    if (typeof tblRefilter === 'function') tblRefilter();
  } catch(e) { reportErr('errors', e); $('errList').innerHTML = stateError(e.message, 'errors', true); }
}
async function loadLogs() {
  const pre = $('logs');
  if (!logRaw) pre.innerHTML = skel(4);
  try {
    const r = await fetch(at('/api/logs?svc=' + encodeURIComponent(logSvc) + '&n=' + $('logLines').value));
    const j = await r.json();
    logRaw = j.logs || '';
    logFindings = j.findings || [];
    paintLogs();
  } catch(e) {
    reportErr('logs', e);
    if (!logRaw) { pre.innerHTML = stateError(e.message, 'logs', true); }
  }
}
function setLogSvc(svc) {
  logSvc = svc;
  document.querySelectorAll('#logSvcSeg [data-log]').forEach(x => x.setAttribute('aria-pressed', x === svc));
  loadLogs();
}
function armLogFollow() {
  if (logTimer) clearInterval(logTimer);
  logTimer = setInterval(() => {
    if (document.hidden) return;
    if (!$('app').classList.contains('hidden') && !$('tab-logs').hidden && $('logFollow').checked) { loadLogs(); loadErrors(); }
  }, 5000);
}
document.querySelectorAll('#logSvcSeg [data-log]').forEach(b => b.onclick = () => setLogSvc(b.dataset.log));
$('errRefresh').onclick = loadErrors;
$('logSearch').oninput = paintLogs;
$('logLevel').onchange = paintLogs;
$('logLines').onchange = loadLogs;
// peer tunnel log buttons appear once peers exist
async function refreshLogPeers() {
  try {
    const s = await api('/api/status');
    const seg = $('logSvcSeg');
    seg.querySelectorAll('[data-peerlog]').forEach(b => b.remove());
    (s.peers || []).forEach(p => {
      const b = document.createElement('button');
      b.dataset.log = p.frps_svc; b.setAttribute('data-peerlog', p.id);
      b.setAttribute('aria-pressed', logSvc === p.frps_svc);
      b.textContent = p.name || ('peer-' + p.id);
      b.onclick = () => setLogSvc(p.frps_svc);
      seg.appendChild(b);
    });
    const h = $('logPeerHint');
    if (h) h.textContent = (s.peers || []).length ? (s.peers.length + ' peer tunnel(s) — pick one to see its frps log.') : '';
    if (!h.textContent) h.classList.add('hidden'); else h.classList.remove('hidden');
  } catch(e) { reportErr('peers', e); }
}
function checkPassStrength(pw) {
  if (!pw) return { score: 0, text: '', color: 'var(--mu)' };
  let score = 0;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[a-z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 2) return { score, text: 'Strength: Weak (needs upper, lower, number, symbol & 12+ chars)', color: 'var(--er)' };
  if (score <= 4) return { score, text: 'Strength: Medium (add missing character types)', color: 'var(--wr)' };
  return { score, text: 'Strength: Strong (NIST 800-63B compliant)', color: 'var(--ok)' };
}
const npEl = $('newPass');
if (npEl) {
  npEl.addEventListener('input', () => {
    const sm = $('passStrengthMeter');
    if (!sm) return;
    const res = checkPassStrength(npEl.value);
    sm.textContent = res.text;
    sm.style.color = res.color;
  });
}
$('savePass').onclick = async () => {
  const cur = ($('curPass') ? $('curPass').value : '').trim();
  const v = ($('newPass') ? $('newPass').value : '').trim();
  if (!cur) { toastWarn('current password required', 'Please enter your current password.'); return; }
  if (!v || v.length < 12) { toastWarn('password too short', 'Minimum 12 characters required (NIST 800-63B).'); return; }
  const st = checkPassStrength(v);
  if (st.score < 5) {
    toastWarn('weak password', 'Must include uppercase, lowercase, numbers, and special symbols.');
    return;
  }
  const b = $('savePass'); b.disabled = true;
  try {
    const res = await api('/api/password', {current_password: cur, new_password: v});
    if ($('curPass')) $('curPass').value = '';
    if ($('newPass')) $('newPass').value = '';
    const sm = $('passStrengthMeter'); if (sm) sm.textContent = '';
    if (res && res.csrf_token) setCSRFToken(res.csrf_token);
    toastOk('password changed');
  }
  catch(e) { toastErr('password change failed', e.message); }
  b.disabled = false;
};
// ---------- Panel update (tab-update): version overview, review-first flow, GitHub access ----------
// Shared by the three explicit choosers, including meshtabs.js. A legacy
// release response is not a catalog and never authorizes an explicit POST.
const releaseChannels = {
  labels: { stable: 'Latest / Stable', beta: 'Beta', dev: 'Dev' },
  label(channel) { return tr('', this.labels[channel]); },
  options() { return Object.keys(this.labels).map(ch => '<option value="' + ch + '">' + esc(this.label(ch)) + '</option>').join(''); },
  // null until this server was asked: a Panel publishes a catalog only when
  // its administrator provisioned one. Everything channel-shaped in the UI
  // waits for this; without a catalog the UI is what it was before.
  available: null,
  async detect() {
    if (this.available === null) {
      try { await this.get('panel', 'stable'); this.available = true; }
      catch (_) { this.available = false; }
    }
    return this.available;
  },
  arch(value) { return value === 'amd64' || value === 'arm64'; },
  fresh(d) { return !!d && Date.parse(d.expires_at) > Date.now(); },
  stale() { return tr('', 'This release selection is no longer current. Check the channel again.'); },
  unavailable() { return tr('', 'Explicit release channels are unavailable on this server.'); },
  missing() { return tr('', 'No signed release for this target in the selected channel.'); },
  async get(kind, channel, arch) {
    const path = { panel: '/api/update/available', agent: '/api/agents/updates', core: '/api/cores/available' }[kind];
    if (!path || !Object.hasOwn(this.labels, channel) || (kind === 'core' && !this.arch(arch))) throw new Error(this.unavailable());
    const d = await api(path + '?channel=' + channel + (kind === 'core' ? '&arch=' + arch : ''));
    if (!d || d.channel !== channel || !Number.isSafeInteger(d.generation) || d.generation < 1 ||
        typeof d.expires_at !== 'string' || !Number.isFinite(Date.parse(d.expires_at)) ||
        !(kind === 'panel' ? typeof d.current === 'string' && typeof d.update_available === 'boolean' && Object.hasOwn(d, 'candidate')
          : Array.isArray(d[kind === 'agent' ? 'agents' : 'cores']))) throw new Error(this.unavailable());
    if (typeof d.error === 'string' && d.error) throw new Error(d.error);
    if (!this.fresh(d)) throw new Error(this.stale());
    return d;
  },
  candidate(d, c, component, arch, agentId) {
    return d && c && typeof c === 'object' && !Object.hasOwn(c, 'url') &&
      c.channel === d.channel && c.generation === d.generation && c.component === component &&
      c.os === 'linux' && this.arch(c.arch) && (!arch || c.arch === arch) && (agentId ? c.agent_id === agentId : c.agent_id == null) &&
      typeof c.candidate_id === 'string' && c.candidate_id.trim() && typeof c.version === 'string' && c.version &&
      typeof c.name === 'string' && c.name && typeof c.sha256 === 'string' && /^[a-f0-9]{64}$/i.test(c.sha256) ? c : null;
  },
  post(kind, d, c, id) {
    if (!this.fresh(d) || !c || c.channel !== d.channel || c.generation !== d.generation) throw new Error(this.stale());
    const body = { channel: d.channel, candidate_id: c.candidate_id };
    if (kind === 'panel') {
      if (d.apply_supported !== true) throw new Error(d.apply_blocked_reason || tr('', 'Applying this release is not supported.'));
      return api('/api/update', body);
    }
    if (kind === 'agent') return api('/api/agents/' + encodeURIComponent(id) + '/update', body);
    if (kind !== 'core') throw new Error(this.unavailable());
    const fd = new FormData();
    for (const [key, value] of Object.entries({ source: 'repo', ...body, core: id, arch: c.arch })) fd.append(key, value);
    return apiForm('/api/mesh/engines/artifacts', fd);
  },
};
let updState = { current: '', latest: '', avail: false, busy: false, channel: 'stable', checkedAt: 0, changes: [], error: '', rolledBack: '', cls: null };
let updChoice = { channel: '', data: null, loading: false, message: '' };

// Release notes are Markdown; render the few parts they use, escaped first.
function mdLite(src) {
  const inline = t => esc(t)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
  let html = '', list = false;
  for (const raw of String(src || '').replace(/\r/g, '').split('\n')) {
    const line = raw.trimEnd();
    const li = /^\s*[-*]\s+(.*)$/.exec(line);
    if (li) { if (!list) { html += '<ul>'; list = true; } html += '<li>' + inline(li[1]) + '</li>'; continue; }
    if (list) { html += '</ul>'; list = false; }
    const h = /^#{1,6}\s+(.*)$/.exec(line);
    if (h) html += '<h4>' + inline(h[1]) + '</h4>';
    else if (line.trim()) html += '<p>' + inline(line) + '</p>';
  }
  return html + (list ? '</ul>' : '');
}

// Version families, mirroring internal/panel/update_channel.go: 3 = stable
// vX.Y.Z, 2 = dev-rN, 1 = legacy panel-rN, 0 = unknown (e.g. a v1.32-dev
// build stamped at build time). The backend's update_available ranks every
// unknown build BELOW any release, so a newer development build reads as
// "update available" over an older stable release — this UI re-classifies
// the relationship before offering anything.
function updFamily(v) {
  const s = String(v || '');
  if (/^v\d+\.\d+\.\d+$/.test(s)) return 3;
  if (/^dev-r\d+$/.test(s)) return 2;
  if (/^panel-r\d+$/.test(s)) return 1;
  return 0;
}
function updCompare(a, b) {
  const ka = updFamily(a), kb = updFamily(b);
  if (ka !== kb) return ka < kb ? -1 : 1;
  const na = String(a || '').match(/\d+/g) || [], nb = String(b || '').match(/\d+/g) || [];
  for (let i = 0; i < 3; i++) {
    const x = +(na[i] || 0), y = +(nb[i] || 0);
    if (x !== y) return x < y ? -1 : 1;
  }
  return 0;
}
// The state machine behind the version card:
//   normal        — same family, strictly newer: a real update
//   switch-stable — a stable release offered while a development build runs
//   switch-dev    — the dev channel's prerelease offered over a stable build
//   unverified    — the target's relationship to the running build cannot be
//                   verified at all; the action stays disabled
//   none          — up to date (or the check failed)
function updClassify(cur, latest) {
  if (!latest) return { state: 'none', failed: true };
  const kc = updFamily(cur), kl = updFamily(latest);
  if (kc === kl) return (latest !== cur && updCompare(latest, cur) > 0) ? { state: 'normal' } : { state: 'none' };
  if (kl === 3) return { state: 'switch-stable' };
  if (kl === 2 && kc === 3) return { state: 'switch-dev' };
  return { state: 'unverified' };
}
function updBuildKind(ver) {
  const f = updFamily(ver);
  if (f === 2) return 'dev';
  if (f === 3) return 'stable';
  if (/-dev$/i.test(String(ver || ''))) return 'dev'; // v1.32-dev: a development build
  return '';
}
function updKindLabel(ver) {
  const k = updBuildKind(ver);
  return k === 'dev' ? tr('', 'Development') : k === 'stable' ? tr('', 'Stable') : '—';
}
function updChip(el, ver) {
  const k = updBuildKind(ver);
  if (!k) { el.hidden = true; return; }
  el.hidden = false;
  el.textContent = k === 'dev' ? tr('', 'Development') : tr('', 'Stable');
  el.className = 'upd-chip ' + k;
}
// The one sentence that says what a channel switch would do.
function updSwitchText(state) {
  return state === 'switch-dev'
    ? tr('', 'The development build is newer by channel, not by stability: prereleases may break. Switching replaces the stable release with the development build.')
    : tr('', 'The stable release has a lower version number than your development build. Switching may replace newer development changes.');
}

function updAgo(ts) {
  if (!ts) return '—';
  const d = Math.max(0, Math.floor(Date.now() / 1000) - ts);
  if (d < 60) return tr('', 'just now');
  if (d < 3600) return docTpl('{0} min ago', [Math.round(d / 60)]);
  return docTpl('{0} h ago', [Math.round(d / 3600)]);
}
function updRow(k, vHTML) { return '<div class="ver-row"><span class="k">' + esc(k) + '</span><span>' + vHTML + '</span></div>'; }
function updDot(cls, txt) { $('updDot').className = 'status-indicator ' + cls; $('updDotTxt').textContent = txt; }

// Token access state: the backend only reports set/unset; the token's health
// rides the last release check — our own backend words the 401/404/403
// failures in update_channel.go (getJSONAt), so they are safe to match.
function updTokenState(set, v) {
  if (!set) return { cls: 'warn', txt: tr('', 'Not configured') };
  if (v && v.error) {
    if (/401|invalid or expired/i.test(v.error)) return { cls: 'err', txt: tr('', 'Invalid token') };
    if (/403|404|cannot see|rate limit/i.test(v.error)) return { cls: 'err', txt: tr('', 'Permission insufficient') };
    return { cls: 'err', txt: tr('', 'Connection failed') };
  }
  return { cls: 'ok', txt: tr('', 'Connected') };
}

// ---- GitHub token (Update tab): stored server-side 0600, shown only as a state badge ----
async function loadGhToken(v) {
  const badge = $('ghtokBadge'), entry = $('ghtokEntry'), setBox = $('ghtokSet');
  if (!badge) return;
  let set = false;
  try { set = !!(await api('/api/update/github-token')).set; }
  catch (e) { badge.textContent = '—'; badge.className = 'badge dim'; return; }
  const st = updTokenState(set, v);
  badge.textContent = st.txt;
  badge.className = 'badge ' + st.cls;
  entry.hidden = !!set; // a saved token is never shown again; Replace reveals a fresh input
  setBox.hidden = !set;
}
if ($('ghtokEye')) $('ghtokEye').onclick = () => {
  const inp = $('ghtokInput'), show = inp.type === 'password';
  inp.type = show ? 'text' : 'password';
  $('ghtokEye').setAttribute('aria-label', show ? tr('', 'Hide token') : tr('', 'Show token'));
};
if ($('ghtokReplaceBtn')) $('ghtokReplaceBtn').onclick = () => {
  $('ghtokEntry').hidden = false;
  $('ghtokSet').hidden = true;
  const inp = $('ghtokInput');
  inp.value = '';
  inp.focus();
};
if ($('ghtokSaveBtn')) $('ghtokSaveBtn').onclick = async () => {
  const inp = $('ghtokInput'), msg = $('ghtokMsg'), btn = $('ghtokSaveBtn');
  msg.classList.add('hidden');
  btn.disabled = true;
  try {
    const r = await api('/api/update/github-token', { token: (inp.value || '').trim() });
    inp.value = '';
    msg.textContent = r.detail || tr('', 'Token saved — update checks use it from now on.');
    msg.classList.remove('hidden');
    toastOk(tr('', 'GitHub release access'), tr('', 'saved'));
    loadVersion(true);
  } catch (e) { toastErr(tr('', 'Token save failed'), e.message); }
  btn.disabled = false;
};
if ($('ghtokClearBtn')) $('ghtokClearBtn').onclick = async () => {
  const msg = $('ghtokMsg');
  try {
    await api('/api/update/github-token', { token: '' });
    msg.textContent = tr('', 'Token removed.');
    msg.classList.remove('hidden');
    loadVersion(true);
  } catch (e) { toastErr(tr('', 'Token remove failed'), e.message); }
};

// The Update tab is the signed channel view on a server that publishes a
// catalog, and the GitHub view it had before on any other server.
async function loadUpdateView() {
  if (!await releaseChannels.detect()) { updChannelLegacy(); loadVersion(); return; }
  $('updChannel').innerHTML = releaseChannels.options();
  $('updChannel').onchange = () => loadUpdChannel($('updChannel').value);
  const check = loadUpdChannel(updChoice.channel || 'stable');
  loadGhToken();
  await check;
  loadPeerVersion();
}
// The switch of the legacy GitHub update channel (stable / dev).
function updChannelLegacy() {
  const sel = $('updChannel');
  sel.innerHTML = '<option value="stable" data-i18n="upd_channel_stable">' + esc(tr('upd_channel_stable', 'Stable')) + '</option>' +
    '<option value="dev" data-i18n="upd_channel_dev">' + esc(tr('upd_channel_dev', 'Dev')) + '</option>';
  sel.onchange = async () => {
    try {
      await api('/api/update/channel', {channel: sel.value});
      toastOk(tr('upd_channel', 'Update channel'), sel.value === 'dev' ? tr('upd_channel_dev', 'Dev') : tr('upd_channel_stable', 'Stable'));
    } catch (e) { toastErr(tr('', 'Could not change the channel'), e.message); }
    loadVersion(true);
  };
}
async function loadUpdChannel(channel) {
  if (updState.busy || !Object.hasOwn(releaseChannels.labels, channel)) return;
  const choice = updChoice = { channel, data: null, loading: true, message: '' };
  updRenderChannel();
  try { choice.data = await releaseChannels.get('panel', channel); }
  catch (e) { choice.message = e.message; }
  if (updChoice !== choice) return;
  choice.loading = false;
  updRenderChannel();
}
function updChannelCandidate(d) { return releaseChannels.candidate(d, d && d.candidate, 'panel'); }
function updChannelActionable(d, c) {
  return !!c && d.update_available === true && d.apply_supported === true && releaseChannels.fresh(d);
}
function updRenderChannel() {
  const { channel, data: d, loading, message } = updChoice;
  const c = updChannelCandidate(d), canApply = updChannelActionable(d, c);
  const name = releaseChannels.label(channel), current = (d && d.current) || updState.current;
  $('updChannel').value = channel;
  $('updChannel').disabled = updState.busy;
  $('updChannelWarn').classList.toggle('hidden', channel !== 'dev');
  $('updCheckBtn').disabled = updState.busy;
  $('updCheckBtn').textContent = tr('', 'Check again');
  $('updCacheHint').removeAttribute?.('data-i18n');
  $('updCacheHint').textContent = tr('', 'Checking a channel does not change server settings.');
  $('verCurrent').textContent = current || '—';
  updChip($('updCurChip'), current);
  $('verLatest').textContent = c ? c.version : '—';
  $('updAvailLbl').textContent = tr('', 'Target release');
  const chip = $('updAvailChip');
  chip.hidden = !c;
  chip.textContent = name;
  chip.className = 'upd-chip' + (channel === 'beta' ? '' : ' ' + channel);
  $('verRowsUpd').innerHTML = updRow(tr('', 'Release channel'), esc(name)) +
    (c ? updRow(tr('', 'Asset'), '<bdi dir="ltr">' + esc(c.name) + '</bdi>') : '') +
    '<div class="ver-row" id="updPeerRow" hidden></div>';
  if (updPeerInfo) updRenderPeerVersion(updPeerInfo);
  $('updSwitchWarn').hidden = true;
  updRenderRollback(current);
  // The old tag installer does not implement the explicit update transaction.
  const legacyInstall = $('rbBtn');
  legacyInstall.disabled = true;
  const legacyDetails = legacyInstall.closest?.('details');
  if (legacyDetails) legacyDetails.hidden = true;
  $('updNotes').innerHTML = '';
  $('updNotesEmpty').hidden = false;
  const btn = $('updateBtn');
  btn.hidden = !c || updState.busy;
  btn.disabled = !canApply || updState.busy;
  btn.textContent = tr('', 'Review update');
  const badge = $('updBadge');
  if (badge) badge.classList.toggle('hidden', !canApply);
  if (typeof drawerSync === 'function') drawerSync();
  const status = loading ? 'Checking…' : !d || !c ? 'Channel unavailable' : d.update_available ? 'Update available' : 'No update available';
  updDot(d && c && !d.update_available ? 'ok' : 'warn', tr('', status));
  if (!updState.busy) {
    const blocker = d && d.apply_supported !== true ? tr('', d.apply_blocked_reason || 'Applying this release is not supported.') : '';
    $('updateMsg').textContent = message || (loading ? tr('', 'Checking…') : !c ? releaseChannels.missing() + (blocker ? ' ' + blocker : '') : blocker);
  }
}
function updRenderRollback(current) {
  const rb = $('updRollback');
  rb.hidden = !updState.rolledBack;
  if (updState.rolledBack) rb.textContent = docTpl('Version {0} did not start, so the panel went back to {1} by itself. See the Logs tab before trying again.', [updState.rolledBack, current]);
}

async function loadVersion(force) {
  const chk = $('updCheckBtn');
  if (force && !updChoice.channel) { chk.disabled = true; chk.textContent = tr('', 'Checking…'); }
  let v = null;
  try {
    v = await api('/api/version' + (force ? '?refresh=1' : ''));
    updState.current = v.current || ''; updState.latest = v.latest || '';
    updState.avail = !!v.update_available;
    updState.channel = v.channel || 'stable';
    updState.checkedAt = v.checked_at || 0;
    updState.changes = v.changes || [];
    updState.error = (!v.latest && v.error) ? String(v.error) : '';
    updState.rolledBack = v.rolled_back || '';
    updState.cls = updClassify(updState.current, updState.latest);
    if (updChoice.channel) updRenderChannel();
    else updRender();
  } catch (e) {
    updState.cls = { state: 'none', failed: true };
    if (!updChoice.channel) {
      updDot('warn', tr('', 'Check failed'));
      if (!updState.busy) $('updateMsg').textContent = e.message;
    }
  } finally {
    if (!updChoice.channel) {
      chk.disabled = updState.busy;
      chk.textContent = tr('', 'Check again');
    }
  }
  loadGhToken(v || undefined); // the token state rides the same render; it is answered locally, not by GitHub
  if (!updChoice.channel && !$('tab-update').hidden) { loadRollback(); loadPeerVersion(); }
}

function updRender() {
  const cls = updState.cls || { state: 'none', failed: true };
  const failed = !!cls.failed;
  const ok = !failed && !!updState.latest;
  $('verCurrent').textContent = updState.current || '—';
  $('verLatest').textContent = ok ? updState.latest : '—';
  updChip($('updCurChip'), updState.current);
  updChip($('updAvailChip'), ok ? updState.latest : '');
  $('updAvailLbl').textContent = tr('', {
    'switch-stable': 'Available stable release',
    'switch-dev': 'Available development build',
    'unverified': 'Target release',
  }[cls.state] || 'Latest release');

  const badge = $('updBadge');
  if (badge) badge.classList.toggle('hidden', !(cls.state === 'normal' || cls.state === 'switch-stable' || cls.state === 'switch-dev'));
  if (typeof drawerSync === 'function') drawerSync();

  const stTxt = {
    'normal': 'Update available',
    'switch-stable': 'Stable release available',
    'switch-dev': 'Development build available',
    'unverified': 'Update path unverified',
  }[cls.state] || (failed ? 'Check failed' : 'You\'re up to date');
  updDot(failed ? 'warn' : (cls.state === 'none' ? 'ok' : 'warn'), stTxt);

  const isDev = updState.channel === 'dev';
  $('updChannel').value = isDev ? 'dev' : 'stable';
  $('updChannelWarn').classList.toggle('hidden', !isDev);

  let rows = updRow(tr('', 'Latest release'), ok
    ? '<bdi dir="ltr">' + esc(updState.latest) + '</bdi>'
    : '<span class="qs-hint">' + esc(tr('', 'Unknown: the release could not be fetched')) + '</span>');
  if (ok) rows += updRow(tr('', 'Last successful check'), esc(updAgo(updState.checkedAt)));
  else if (updState.checkedAt) rows += updRow(tr('', 'Last attempted check'), esc(updAgo(updState.checkedAt)));
  rows += updRow(tr('', 'Release channel'), esc(isDev ? tr('', 'Development') : tr('', 'Stable')));
  rows += '<div class="ver-row" id="updPeerRow" hidden></div>';
  $('verRowsUpd').innerHTML = rows;

  const warn = $('updSwitchWarn');
  const risky = cls.state === 'switch-stable' || cls.state === 'switch-dev';
  warn.hidden = !risky;
  if (risky) $('updSwitchWarnBody').textContent = updSwitchText(cls.state);

  updRenderRollback(updState.current);

  const btn = $('updateBtn');
  if (cls.state === 'unverified') {
    btn.hidden = false;
    btn.disabled = true;
    btn.textContent = tr('', 'Review update');
  } else {
    const actionable = cls.state === 'normal' || cls.state === 'switch-stable' || cls.state === 'switch-dev';
    btn.hidden = !actionable || updState.busy;
    btn.disabled = updState.busy;
    btn.textContent = cls.state === 'switch-stable' ? tr('', 'Review stable switch')
      : cls.state === 'switch-dev' ? tr('', 'Review channel switch')
      : docTpl('Update to {0}', [updState.latest]);
  }
  if (!updState.busy) {
    $('updateMsg').textContent = failed
      ? (updState.error ? tr('', 'Version check failed: ') + updState.error : tr('', 'Could not reach GitHub to check for a new version. Check that this server can reach github.com, then press Check again.'))
      : cls.state === 'unverified'
        ? tr('', 'The relationship between the running build and the offered release cannot be verified, so the update path stays disabled.')
        : cls.state === 'switch-stable'
          ? tr('', 'A stable release is available. Reviewing first is required: switching may replace newer development changes.')
          : cls.state === 'switch-dev'
            ? tr('', 'The development channel offers a newer prerelease. Review before switching.')
            : cls.state === 'normal' ? tr('', 'A new version is ready. Updating restarts only the panel; tunnels keep running.') : '';
  }

  const changes = updState.changes || [];
  $('updNotes').innerHTML = changes.map(updRelHTML).join('');
  $('updNotesEmpty').hidden = !!changes.length;
}

// One release in the notes card: version + date + first line as the summary,
// the full notes expand below.
function updRelHTML(c) {
  const notes = String(c.notes || '').replace(/^\s*#{1,6}[^\n]*\n?/, m => m.includes(c.tag) ? '' : m);
  const text = notes.trim();
  const first = (text.split('\n').find(l => l.trim() && !/^#{1,6}\s/.test(l)) || '').replace(/^[-*]\s+/, '').replace(/\*\*/g, '');
  return '<details class="upd-rel"><summary class="upd-rel-head"><bdi dir="ltr">' + esc(c.tag) + '</bdi>' +
    '<span class="qs-hint">' + esc(c.date ? new Date(c.date).toLocaleDateString() : '') + '</span>' +
    '<span class="upd-rel-sum">' + esc(first) + '</span>' +
    '<span class="upd-rel-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg></span></summary>' +
    '<div class="upd-md" data-no-i18n>' + (mdLite(text) || '<p>' + esc(tr('', 'No notes for this release.')) + '</p>') + '</div></details>';
}

let updPeerInfo = null;
async function loadPeerVersion() {
  try { updPeerInfo = await api('/api/update/peer'); } catch (_) { return; }
  updRenderPeerVersion(updPeerInfo);
}
function updRenderPeerVersion(p) {
  const row = $('updPeerRow');
  if (!row || !p.configured) return;
  let v;
  if (!p.reachable) v = '<span class="qs-hint">' + esc(tr('', 'Not reachable')) + '</span>';
  else if (!p.version) v = '<span class="badge warn">' + esc(tr('', 'Older version: update it too')) + '</span>';
  else if (p.same) v = '<bdi dir="ltr">' + esc(p.version) + '</bdi> <span class="badge ok">' + esc(tr('', 'Same')) + '</span>';
  else v = '<bdi dir="ltr">' + esc(p.version) + '</bdi> <span class="badge warn">' + esc(tr('', 'Different: update both servers')) + '</span>';
  row.innerHTML = '<span class="k">' + esc(tr('', 'Other server')) + '</span><span>' + v + '</span>';
  row.hidden = false;
}

async function loadRollback() {
  const sel = $('rbTag'), b = $('rbBtn');
  try {
    const r = await api('/api/releases');
    const cur = updState.current;
    const rels = r.releases || [];
    sel.innerHTML = rels.map(x => '<option value="' + esc(x.tag) + '">' + esc(x.tag) +
      (x.date ? ' · ' + esc(new Date(x.date).toLocaleDateString()) : '') +
      (x.tag === cur ? ' · ' + esc(tr('', 'installed')) : '') + '</option>').join('') ||
      '<option value="">' + esc(tr('', 'No releases')) + '</option>';
    const syncBtn = () => { b.disabled = !!updChoice.channel || !sel.value || sel.value === updState.current || updState.busy; };
    sel.onchange = syncBtn;
    syncBtn();
  } catch (e) { sel.innerHTML = '<option value="">' + esc(e.message) + '</option>'; b.disabled = true; }
}

function updStep(name, state) {
  const li = $('updSteps').querySelector('[data-step="' + name + '"]');
  if (li) li.dataset.state = state;
}

// ---- the review dialog: every install and every channel switch goes through it ----
let _updReview = null;
function updOpenChannelReview() {
  const d = updChoice.data, c = updChannelCandidate(d);
  if (updState.busy || !updChannelActionable(d, c)) {
    if (d && !releaseChannels.fresh(d)) $('updateMsg').textContent = releaseChannels.stale();
    return;
  }
  const value = s => '<bdi dir="ltr">' + esc(s || '—') + '</bdi>';
  $('updReviewTitle').textContent = docTpl('Update to {0}', [c.version]);
  $('updReviewFacts').innerHTML =
    updRow(tr('', 'Installed version'), value(d.current)) +
    updRow(tr('', 'Target version'), value(c.version)) +
    updRow(tr('', 'Target channel'), esc(releaseChannels.label(d.channel))) +
    updRow(tr('', 'Asset'), value(c.name)) +
    updRow(tr('', 'OS · Arch'), value(c.os + ' · ' + c.arch)) +
    updRow('SHA-256', value(c.sha256)) +
    updRow(tr('', 'Expected downtime'), esc(tr('', 'A few seconds while the panel restarts')));
  const warn = $('updReviewWarn');
  warn.hidden = d.channel === 'stable';
  warn.textContent = tr('', 'Beta and Dev builds may be less stable than the installed build.');
  $('updReviewNotesBox').hidden = true;
  $('updReviewGo').textContent = tr('', 'Confirm update');
  $('updReviewGo').className = 'quantum-btn ' + (warn.hidden ? 'quantum-btn-primary' : 'quantum-btn-danger');
  _updReview = { data: d, candidate: c };
  modalShow($('updReviewModal'), updReviewClose);
  $('updReviewCancel').focus();
}
function updOpenReview() {
  if (updChoice.channel) return updOpenChannelReview();
  const cls = updState.cls;
  if (!cls || cls.state === 'unverified' || cls.state === 'none') return;
  $('updReviewTitle').textContent = cls.state === 'normal' ? docTpl('Update to {0}', [updState.latest])
    : cls.state === 'switch-dev' ? tr('', 'Review channel switch') : tr('', 'Review stable switch');
  const row = (k, val) => '<div class="ver-row"><span class="k">' + esc(k) + '</span><span>' + val + '</span></div>';
  const kindText = {
    'normal': 'Verified upgrade — same release family, strictly newer',
    'switch-stable': 'Channel switch — development build to stable release',
    'switch-dev': 'Channel switch — stable release to development build',
  }[cls.state] || '—';
  $('updReviewFacts').innerHTML =
    row(tr('', 'Installed version'), '<bdi dir="ltr">' + esc(updState.current) + '</bdi>') +
    row(tr('', 'Target version'), '<bdi dir="ltr">' + esc(updState.latest) + '</bdi>') +
    row(tr('', 'Installed channel'), esc(updKindLabel(updState.current))) +
    row(tr('', 'Target channel'), esc(updKindLabel(updState.latest))) +
    row(tr('', 'Classification'), esc(kindText)) +
    row(tr('', 'Artifact verification'), esc(tr('', 'Checksum manifest and signature are verified before install; a failed check refuses the update'))) +
    row(tr('', 'Configuration'), esc(tr('', 'Kept untouched; the previous binary is kept for rollback'))) +
    row(tr('', 'Automatic rollback'), esc(tr('', 'If the new panel does not start, the previous one is restored (systemd servers)'))) +
    row(tr('', 'Expected downtime'), esc(tr('', 'A few seconds while the panel restarts'))) +
    row(tr('', 'Tunnel agents'), esc(tr('', 'Keep running; the update changes the panel only')));
  const warn = $('updReviewWarn');
  if (cls.state === 'switch-stable' || cls.state === 'switch-dev') {
    warn.hidden = false;
    warn.innerHTML = '<div class="upd-warn-head"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9v4m0 4h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg><b>' + esc(tr('', 'Review before switching')) + '</b></div><p>' + esc(updSwitchText(cls.state)) + '</p>';
  } else warn.hidden = true;
  const notes = updState.changes || [];
  $('updReviewNotes').innerHTML = notes.map(c => mdLite(String(c.notes || ''))).join('') ||
    '<p>' + esc(tr('', 'No release notes available.')) + '</p>';
  $('updReviewNotesBox').hidden = !notes.length;
  $('updReviewNotesBox').open = !!notes.length;
  const go = $('updReviewGo');
  go.textContent = cls.state === 'normal' ? tr('', 'Confirm update')
    : cls.state === 'switch-stable' ? tr('', 'Switch to stable') : tr('', 'Switch to development');
  go.className = 'quantum-btn ' + (cls.state === 'normal' ? 'quantum-btn-primary' : 'quantum-btn-danger');
  _updReview = updState.latest; // install exactly the legacy version that was reviewed
  modalShow($('updReviewModal'), updReviewClose);
  $('updReviewCancel').focus();
}
$('updReviewGo').onclick = () => {
  const target = _updReview;
  updReviewClose();
  if (target && (typeof target !== 'string' || !updChoice.channel)) return runUpdate(target);
};
const updReviewClose = () => { _updReview = null; modalHide($('updReviewModal')); };
if ($('updReviewCancel')) $('updReviewCancel').onclick = updReviewClose;
if ($('updReviewX')) $('updReviewX').onclick = updReviewClose;

// Install the reviewed candidate. The omitted/tag path is legacy only.
async function runUpdate(target) {
  if (updState.busy || !target) return;
  const explicit = typeof target !== 'string';
  if (!explicit && updChoice.channel) return;
  if (explicit && (target.data !== updChoice.data || !updChannelActionable(target.data, target.candidate))) {
    $('updateMsg').textContent = releaseChannels.stale();
    return;
  }
  updState.busy = true;
  ['updateBtn', 'updCheckBtn', 'rbBtn', 'updChannel'].forEach(id => { $(id).disabled = true; });
  const restore = message => {
    updState.busy = false;
    if (updChoice.channel) {
      updChoice.data = null;
      updChoice.message = message;
      updRenderChannel();
    } else {
      ['updCheckBtn', 'updChannel'].forEach(id => { $(id).disabled = false; });
      loadVersion();
    }
  };
  let before = '';
  try { before = (await (await fetch(at('/api/health'), {cache: 'no-store'})).json()).version || ''; } catch (_) { /* unknown */ }
  const steps = $('updSteps');
  steps.hidden = false;
  steps.querySelectorAll('li').forEach(li => { delete li.dataset.state; });
  updStep('dl', 'active');
  const msg = $('updateMsg');
  msg.textContent = tr('', 'Downloading and verifying the new version. This can take a minute on slow links.');
  let r;
  try {
    r = explicit ? await releaseChannels.post('panel', target.data, target.candidate) : await api('/api/update', {tag: target});
  } catch (e) {
    updStep('dl', 'fail');
    msg.textContent = e.message;
    toastErr(tr('', 'Update failed'), e.message);
    restore(e.message);
    return;
  }
  if (/already latest/.test(r.detail || '')) {
    steps.hidden = true;
    msg.textContent = tr('', 'Already on the newest version.');
    restore(msg.textContent);
    return;
  }
  updStep('dl', 'done');
  updStep('restart', 'active');
  msg.textContent = r.guarded
    ? tr('', 'Installed. Restarting the panel; if the new version does not start within a minute, the previous one comes back by itself.')
    : tr('', 'Installed. Restarting the panel.');
  const t0 = Date.now();
  let warned = false;
  const tick = async () => {
    let h = null;
    try { h = await (await fetch(at('/api/health'), {cache: 'no-store'})).json(); } catch (_) { /* restarting */ }
    if (h && h.status === 'ok' && h.version && h.version !== before && (!explicit || h.version === target.candidate.version)) {
      updStep('restart', 'done');
      updStep('back', 'active');
      msg.textContent = docTpl('Running {0}. Reloading…', [h.version]);
      setTimeout(() => location.reload(), 1200);
      return;
    }
    const secs = (Date.now() - t0) / 1000;
    if (secs > 75 && !warned) {
      warned = true;
      msg.textContent = r.guarded
        ? tr('', 'The new version has not answered yet. If it does not start, the previous version comes back by itself; this page follows.')
        : tr('', 'The panel has not come back yet. If this lasts, run "systemctl status quantum-panel" on the server.');
    }
    if (secs > 150) {
      updStep('restart', 'fail');
      restore(msg.textContent);
      return;
    }
    setTimeout(tick, 2000);
  };
  setTimeout(tick, 2500);
}

$('updateBtn').onclick = () => updOpenReview();
$('updCheckBtn').onclick = () => updChoice.channel ? loadUpdChannel(updChoice.channel) : loadVersion(true);
$('rbBtn').onclick = async () => {
  const tag = $('rbTag').value; if (!tag || updState.busy || updChoice.channel) return;
  if (!await entConfirm(docTpl('Install {0}?', [tag]),
    docTpl('Installs {0} in place of {1}, even when it is older. Only the panel restarts; tunnels keep running. Install the same version on the other server too.', [tag, updState.current]),
    tr('', 'Install'))) return;
  runUpdate(tag);
};
// ---------- interactive terminal (Phase 3: xterm.js + WS + PTY) ----------
const termState = { ready: false, enabled: false, ws: null, term: null, fit: null, search: null, hb: null, fontSize: 14, libs: false, connecting: false };
function termLibURLs() { return [at('/xterm.js'), at('/xterm-fit.js'), at('/xterm-search.js')]; }
function termLoadLibs() {
  if (termState.libs) return Promise.resolve();
  if (window.Terminal && window.FitAddon && window.SearchAddon) { termState.libs = true; return Promise.resolve(); }
  return new Promise((resolve, reject) => {
    const urls = termLibURLs();
    let i = 0;
    const next = () => {
      if (i >= urls.length) { termState.libs = !!(window.Terminal); termState.libs ? resolve() : reject(new Error('terminal libs failed to load')); return; }
      const s = document.createElement('script');
      s.src = urls[i++]; s.async = false;
      s.onload = next; s.onerror = () => reject(new Error('cannot load terminal library'));
      document.head.appendChild(s);
    };
    next();
  });
}
function termSetDot(state, label) {
  const d = $('termDot');
  if (d) { d.className = 'status-indicator ' + (state === 'on' ? 'active' : state === 'warn' ? 'offline' : ''); $('termDotTxt').textContent = label; }
  const live = $('termLiveDot'); if (live) live.classList.toggle('hidden', state !== 'on');
  const btn = $('termConnBtn'); if (btn) btn.textContent = state === 'on' ? 'Disconnect' : 'Connect';
}
function termOverlay(show, title, sub) {
  const ov = $('termOverlay'); if (!ov) return;
  ov.classList.toggle('hidden', !show);
  if (title) $('termOverlayTitle').textContent = title;
  if (sub) $('termOverlaySub').textContent = sub;
}

// ---- optional TOTP 2FA (Settings) ----
const twofa = {enabled: false, step: 'idle'};
function twofaRender() {
  $('twofaState').textContent = twofa.enabled
    ? 'Enabled. Sign-in needs your password and an authenticator code (or a one-time recovery code).'
    : 'Disabled. Enable it to require an authenticator code at sign-in.';
  $('twofaSetupBox').classList.toggle('hidden', twofa.step !== 'setup');
  $('twofaDisableBox').classList.toggle('hidden', twofa.step !== 'disable');
  $('twofaCancel').classList.toggle('hidden', twofa.step === 'idle');
  $('twofaBtn').textContent = twofa.step === 'setup' ? 'Confirm & enable' : twofa.step === 'disable' ? 'Disable 2FA' : (twofa.enabled ? 'Disable 2FA…' : 'Enable 2FA');
}
async function advisorRefresh() {
  try {
    const r = await api('/api/carrier/advice');
    const a = (r.advice || [])[0] || {};
    $('advMsg').textContent = (a.level === 'warn' ? '' : a.level === 'ok' ? '✓ ' : 'ℹ ') + (a.message || '') + (a.suggest ? '  → consider: ' + a.suggest : '');
    $('advStats').textContent = (r.stats || []).map(x => x.carrier + ': ' + x.up_pct + '% up (' + x.samples + ' samples)').join(' · ');
    const [p, n] = await Promise.all([api('/api/suggest?kind=port&n=4'), api('/api/suggest?kind=sni&n=3')]);
    $('advSuggest').textContent = 'free ports: ' + ((p.ports || []).join(', ') || 'none') + ' · SNI: ' + ((n.sni || []).join(', ') || 'none');
  } catch(e) {}
}
$('advRefresh').onclick = advisorRefresh;
async function metricsRefresh() {
  try { const r = await api('/api/metrics-token'); $('metricsState').firstChild && ($('metricsState').textContent = r.enabled ? 'Enabled. Scrape GET …/metrics with the bearer token (rotate to get a new one; the old one stops working).' : 'Disabled. Generate a token to enable GET …/metrics for your scraper (Authorization: Bearer <token>). The token is shown once.'); } catch(e) {}
}
$('metricsRotate').onclick = async () => {
  if (!await entConfirm('Rotate Metrics Token?', 'The previous token stops working immediately. The new one is shown once.', 'Rotate')) return;
  try { const r = await api('/api/metrics-token', {action: 'rotate'}); const p = $('metricsTok'); p.textContent = r.token; p.classList.remove('hidden'); metricsRefresh(); }
  catch(e) { toastErr('metrics token', e.message); }
};
$('metricsOff').onclick = async () => {
  try { await api('/api/metrics-token', {action: 'disable'}); $('metricsTok').classList.add('hidden'); toastOk('metrics endpoint disabled'); metricsRefresh(); }
  catch(e) { toastErr('metrics token', e.message); }
};
async function histRefresh() {
  try {
    const idx = await api('/api/history');
    const sel = $('histLink'), cur = sel.value;
    sel.innerHTML = (idx.links || []).map(n => '<option>' + esc(n) + '</option>').join('');
    if (cur && (idx.links || []).includes(cur)) sel.value = cur;
    await histDraw();
  } catch(e) {}
}
async function histDraw() {
  const name = $('histLink').value, svg = $('histSvg');
  if (!name) { svg.innerHTML = ''; $('histSum').textContent = 'No links yet.'; return; }
  try {
    const r = await api('/api/history?link=' + encodeURIComponent(name) + '&hours=' + $('histHours').value);
    const pts = r.points || [];
    if (pts.length < 2) { svg.innerHTML = ''; $('histSum').textContent = 'Collecting data… (' + pts.length + ' point' + (pts.length === 1 ? '' : 's') + ')'; return; }
    const t0 = pts[0].t, t1 = pts[pts.length - 1].t, span = Math.max(1, t1 - t0);
    const lat = pts.filter(p => p.ms >= 0), maxMs = Math.max(1, ...lat.map(p => p.ms));
    const X = p => ((p.t - t0) / span * 300).toFixed(1), Y = p => (58 - p.ms / maxMs * 54).toFixed(1);
    let path = '', pen = false;
    for (const p of pts) { if (p.ms < 0) { pen = false; continue; } path += (pen ? 'L' : 'M') + X(p) + ',' + Y(p); pen = true; }
    const down = pts.map(p => p.state === 0 ? '<rect x="' + X(p) + '" y="0" width="2" height="60" fill="rgba(239,68,68,.35)"/>' : '').join('');
    svg.innerHTML = down + '<path d="' + path + '" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/>';
    const avg = lat.length ? (lat.reduce((a, p) => a + p.ms, 0) / lat.length).toFixed(1) : 'n/a';
    const upPct = (pts.filter(p => p.state > 0).length / pts.length * 100).toFixed(1);
    $('histSum').textContent = 'avg latency ' + avg + ' ms · max ' + (lat.length ? maxMs.toFixed(1) : 'n/a') + ' ms · up ' + upPct + '% · ' + pts.length + ' samples (red = down)';
  } catch(e) {}
}
$('histLink').onchange = histDraw; $('histHours').onchange = histDraw;
async function alertsRefresh() {
  try {
    const r = await api('/api/alerts');
    $('alEnabled').checked = !!r.enabled; $('alWebhook').value = r.webhook_url || '';
    $('alTelegram').checked = !!r.telegram; $('alDegraded').checked = !!r.notify_degraded; $('alGap').value = r.min_gap_sec || 120;
    $('alTgNote').textContent = r.telegram_configured ? '' : '(set bot token + chat id in the Watchdog tab first)';
  } catch(e) {}
}
$('alSave').onclick = async () => {
  try {
    await api('/api/alerts', {enabled: $('alEnabled').checked, webhook_url: $('alWebhook').value.trim(), telegram: $('alTelegram').checked,
      notify_degraded: $('alDegraded').checked, min_gap_sec: parseInt($('alGap').value || '120', 10)});
    toastOk('alert settings saved'); alertsRefresh();
  } catch(e) { toastErr('alerts', e.message); }
};
$('alTest').onclick = async () => {
  try { await api('/api/alerts', {action: 'test'}); toastOk('test alert sent'); }
  catch(e) { toastErr('test alert failed', e.message); }
};

// ---- panel access settings (port / username / base path) ----
async function accessRefresh() {
  try {
    const a = await api('/api/access');
    if ($('accUser') && !$('accUser').value) $('accUser').value = a.username || '';
    if ($('accPort') && !$('accPort').value) $('accPort').value = a.http_port || '';
    if ($('accBase') && !$('accBase').value) $('accBase').value = a.base_path || '';
    if ($('accCurrent')) $('accCurrent').innerHTML = 'Now: <b>' + esc(a.http_url || '') + '</b> · user <b>' + esc(a.username || '') + '</b>';
  } catch(e) { /* leave placeholder text */ }
}
const _accSave = $('accSave');
if (_accSave) _accSave.onclick = async () => {
  const cur = ($('accPass') ? $('accPass').value : '').trim();
  if (!cur) { toastWarn('current password required', 'Please enter your current password.'); return; }
  const body = { current_password: cur };
  const u = ($('accUser') ? $('accUser').value : '').trim();
  const pt = ($('accPort') ? $('accPort').value : '').trim();
  const bp = ($('accBase') ? $('accBase').value : '').trim();
  if (u) body.username = u;
  if (pt) body.port = parseInt(pt, 10);
  if (bp) body.base_path = bp;
  if (!body.username && !body.port && !body.base_path) { toastWarn('nothing to change', 'Edit the username, port, or path first.'); return; }
  if (!await entConfirm('Save & Restart Panel?', 'Only the panel web service restarts — tunnels keep running. You will need to reopen the panel at the new address.', 'Save & Restart')) return;
  const b = $('accSave'); b.disabled = true; b.textContent = 'Saving…';
  try {
    const r = await api('/api/access', body);
    if ($('accPass')) $('accPass').value = '';
    toastOk('access saved — panel restarting', 'Reopen: ' + (r.http_url || ''));
    setTimeout(() => { window.location.href = r.http_url || '/'; }, 4000);
  } catch(e) { toastErr('save failed', e.message); }
  b.disabled = false; b.textContent = tr('acc_save', 'Save & Restart Panel');
};

async function idleRefresh() { try { const r = await api('/api/session-settings'); $('idleMin').value = r.idle_minutes; } catch(e) {} }
$('idleSave').onclick = async () => {
  try { await api('/api/session-settings', {idle_minutes: parseInt($('idleMin').value || '0', 10)}); toastOk('idle timeout saved'); }
  catch(e) { toastErr('idle timeout', e.message); }
};
async function twofaRefresh() {
  try { const s = await api('/api/2fa'); twofa.enabled = !!s.enabled; if (s.enabled) $('twofaState').dataset.left = s.recovery_left; } catch(e) {}
  twofa.step = 'idle'; twofaRender();
}
$('twofaCancel').onclick = () => { twofa.step = 'idle'; twofaRender(); };
$('twofaBtn').onclick = async () => {
  try {
    if (twofa.step === 'idle' && !twofa.enabled) {
      const r = await api('/api/2fa/setup', {});
      $('twofaSecret').value = r.secret; $('twofaUri').value = r.uri; $('twofaConfirm').value = '';
      twofa.step = 'setup'; $('twofaCodes').classList.add('hidden');
    } else if (twofa.step === 'setup') {
      const r = await api('/api/2fa/enable', {code: $('twofaConfirm').value.trim()});
      twofa.enabled = true; twofa.step = 'idle';
      const c = $('twofaCodes'); c.textContent = 'Recovery codes — save them now, each works once:\n' + r.recovery_codes.join('\n'); c.classList.remove('hidden');
      toastOk('2FA enabled');
    } else if (twofa.step === 'idle' && twofa.enabled) {
      twofa.step = 'disable'; $('twofaPass').value = ''; $('twofaDisCode').value = '';
    } else if (twofa.step === 'disable') {
      await api('/api/2fa/disable', {password: $('twofaPass').value, code: $('twofaDisCode').value.trim()});
      twofa.enabled = false; twofa.step = 'idle'; $('twofaCodes').classList.add('hidden');
      toastOk('2FA disabled');
    }
  } catch(e) { toastErr('2FA', e.message); }
  twofaRender();
};
// terminal re-authentication: password (+2FA code) -> one-time 60 s ticket
function termGetTicket() {
  return new Promise((resolve, reject) => {
    const ov = $('termAuthModal');
    $('termAuthPass').value = ''; $('termAuthCode').value = '';
    api('/api/2fa').then(r => $('termAuthCodeBox').classList.toggle('hidden', !r.enabled)).catch(() => {});
    const release = trapModal(ov, () => cancel());
    ov.hidden = false; $('termAuthPass').focus();
    const close = () => { ov.hidden = true; release(); $('termAuthPass').value = ''; $('termAuthCode').value = ''; };
    const cancel = () => { close(); reject(new Error('cancelled')); };
    const go = async () => {
      try {
        const r = await api('/api/term/ticket', {password: $('termAuthPass').value, code: $('termAuthCode').value.trim()});
        close(); resolve(r.ticket);
      } catch(e) { close(); reject(e); }
    };
    $('termAuthYes').onclick = go; $('termAuthNo').onclick = cancel; $('termAuthX').onclick = cancel;
    $('termAuthPass').onkeydown = e => { if (e.key === 'Enter') go(); };
  });
}
async function termAllowRefresh() {
  try { const r = await api('/api/term/allowlist'); $('termAllow').value = (r.ips || []).join('\n'); $('termAllowMsg').textContent = 'Your current IP: ' + r.your_ip + (r.ips && r.ips.length ? '' : ' · no restriction active'); } catch(e) {}
}
$('termAllowSave').onclick = async () => {
  const ips = $('termAllow').value.split(/[\s,]+/).map(x => x.trim()).filter(Boolean);
  try { await api('/api/term/allowlist', {ips}); toastOk('terminal allowlist saved'); termAllowRefresh(); }
  catch(e) { toastErr('allowlist', e.message); }
};
async function termFlagRefresh() {
  try {
    const s = await api('/api/term/status');
    termState.enabled = !!s.enabled;
    const nav = $('termNav');
    if (nav) nav.classList.toggle('hidden', !s.enabled);
    if (typeof drawerSync === 'function') drawerSync();
    const dot = $('termFlagDot');
    if (dot) { dot.className = 'status-indicator ' + (s.enabled ? 'active' : ''); $('termFlagTxt').textContent = s.enabled ? 'enabled' : 'disabled'; }
    const tb = $('termToggleBtn'); if (tb) tb.textContent = s.enabled ? 'Disable terminal' : 'Enable terminal';
    const fm = $('termFlagMsg');
    if (fm) fm.textContent = s.enabled ? (s.busy ? 'Terminal tab is visible. A shell is currently active.' : 'Terminal tab is visible. No active shell.') : 'Terminal tab is hidden until enabled.';
    if (!s.enabled && !$('tab-terminal').hidden) goTab('dashboard');
  } catch(e) { /* status endpoint failure: leave tab hidden */ }
}
$('termToggleBtn').onclick = async () => {
  const want = !termState.enabled;
  if (want) {
    if (!await entConfirm('Enable Interactive Terminal?', 'Opens a root shell in the browser tab. Same login session, single shell, 10-minute idle kill, commands audit-logged.', 'Enable')) return;
  } else if (termState.ws) {
    if (!await entConfirm('Disable Terminal?', 'The active shell will be killed and the tab hidden. Other tabs keep working.', 'Disable')) return;
    termDisconnect();
  }
  try {
    const r = await api('/api/term/enable', {enabled: want});
    termState.enabled = !!r.enabled;
    toastOk(want ? 'terminal enabled' : 'terminal disabled');
    termFlagRefresh();
  } catch(e) { toastErr('terminal toggle failed', e.message); }
};
function termOnShow() {
  // lazy libs + fit when the tab first opens
  termLoadLibs().then(() => {
    termEnsure();
    setTimeout(() => { try { termState.fit && termState.fit.fit(); termSendResize(); } catch(_){ /* term.fit / ws send / close: harmless if terminal not ready */ } }, 60);
  }).catch(e => termOverlay(true, 'Terminal unavailable', e.message));
}
function termEnsure() {
  if (termState.term) return;
  const t = new window.Terminal({ fontSize: termState.fontSize, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace', cursorBlink: true, scrollback: 5000, theme: { background: '#0a0e17', foreground: '#e4e4e7', cursor: '#38bdf8', selectionBackground: 'rgba(56,189,248,.3)' } });
  termState.search = new window.SearchAddon.SearchAddon();
  t.loadAddon(termState.search);
  termState.fit = new window.FitAddon.FitAddon();
  t.loadAddon(termState.fit);
  t.open($('termBox'));
  t.onData(d => termSend({v:1, t:'in', d}));
  t.onResize(sz => termSend({v:1, t:'resize', cols: sz.cols, rows: sz.rows}));
  termState.term = t;
  t.writeln('\x1b[1;36mQuantum terminal\x1b[0m — press Connect for a root shell on this server.');
  t.writeln('Type \x1b[1mquantum\x1b[0m + Enter for the full tunnel menu (setup · peers · logs · update · HTTPS).');
  try { termState.fit.fit(); } catch(_){ /* term.fit / ws send / close: harmless if terminal not ready */ }
}
function termSend(m) { try { if (termState.ws && termState.ws.readyState === 1) termState.ws.send(JSON.stringify(m)); } catch(_){ /* term.fit / ws send / close: harmless if terminal not ready */ } }
function termSendResize() {
  const t = termState.term; if (!t) return;
  termSend({v:1, t:'resize', cols: t.cols, rows: t.rows});
}
function termB64(s) {
  // base64 -> binary string -> xterm (ASCII-safe path; UTF-8 passthrough)
  try {
    const bin = atob(s);
    if (termState.term) termState.term.write(bin);
  } catch(e) { if (termState.term) termState.term.write(s); }
}
async function termConnect() {
  if (termState.ws || termState.connecting) return;
  termState.connecting = true;
  try { await termLoadLibs(); } catch(e) { toastErr('terminal libs failed', e.message); termState.connecting = false; return; }
  termEnsure();
  let st = null;
  try { st = await api('/api/term/status'); } catch(e) { toastErr('terminal status failed', e.message); termState.connecting = false; return; }
  if (!st.enabled) { toastWarn('terminal disabled', 'Enable it from Settings first.'); termState.connecting = false; return; }
  let ticket;
  try { ticket = await termGetTicket(); }
  catch(e) { if (e && e.message !== 'cancelled') toastErr('terminal sign-in failed', e.message); termState.connecting = false; return; }
  const proto = location.protocol === 'https:' ? 'wss://' : 'ws://';
  let ws;
  try { ws = new WebSocket(proto + location.host + at('/api/term/ws') + '?ticket=' + encodeURIComponent(ticket)); }
  catch(e) { toastErr('websocket failed', e.message); termState.connecting = false; return; }
  termState.ws = ws;
  termSetDot('warn', 'connecting…');
  termOverlay(false);
  ws.onopen = () => { termState.connecting = false; termSetDot('on', 'connected'); $('termMeta').textContent = 'Root shell on this server · single session · 10m idle kill · 30m cap · type quantum for the tunnel menu'; try { termState.fit.fit(); } catch(_){ /* term.fit / ws send / close: harmless if terminal not ready */ } termSendResize(); termState.hb = setInterval(() => termSend({v:1,t:'hb'}), 25000); termState.term && termState.term.focus(); };
  ws.onmessage = ev => {
    let m; try { m = JSON.parse(ev.data); } catch(_) { return; /* non-JSON frame: ignore */ }
    if (m.v !== 1) return;
    if (m.t === 'out' && m.d) termB64(m.d);
    else if (m.t === 'exit') { termState.term.writeln('\r\n\x1b[1;33m[shell exited]\x1b[0m'); termDisconnect('Shell exited.'); }
    else if (m.t === 'err') { toastErr(m.code ? '[' + m.code + ']' : 'terminal error', m.msg || ''); if (/E-TERM-0[689]|E-TERM-11/.test(m.code || '')) termDisconnect(m.msg || 'Session ended.'); }
  };
  const gone = () => { if (termState.ws === ws) termDisconnect('Connection lost. Press Connect to reopen.'); };
  ws.onclose = gone; ws.onerror = gone;
}
function termDisconnect(note) {
  const ws = termState.ws; termState.ws = null;
  if (termState.hb) { clearInterval(termState.hb); termState.hb = null; }
  try { ws && ws.close(); } catch(_){ /* already closed */ }
  termSetDot('', 'disconnected');
  termOverlay(true, 'Disconnected', note || 'Press Connect to open a root shell on this server.');
}
$('termConnBtn').onclick = () => { termState.ws ? termDisconnect() : termConnect(); };
$('termOverlayBtn').onclick = () => termConnect();
// quantum quick buttons: type the command into the live shell + Enter.
// 'check'/'logs'/'update' are shortcuts for the matching quantum subcommands.
const termQuickMap = { check: 'quantum status', logs: 'quantum logs', update: 'quantum update' };
function termTypeCmd(cmd) {
  if (!termState.ws || !termState.term) { toastWarn('not connected', 'Press Connect first, then run quantum commands.'); return; }
  termSend({v:1, t:'in', d: cmd + '\r'});
  termState.term.focus();
}
$('termQuantumBtn').onclick = () => termTypeCmd('quantum');
document.querySelectorAll('#tab-terminal .term-quick button').forEach(b => b.onclick = () => termTypeCmd(termQuickMap[b.dataset.q] || b.dataset.q));
$('termKillBtn').onclick = async () => {
  if (!termState.ws) { toastWarn('no active session', 'Nothing to kill — connect first.'); return; }
  if (!await entConfirm('Kill Terminal Session?', 'The root shell ends immediately. Unsaved command-line state is lost.', 'Kill')) return;
  try { await api('/api/term/kill', {}); toastOk('session killed'); } catch(e) { toastErr('kill failed', e.message); }
  termDisconnect();
};
$('termClearBtn').onclick = () => { termState.term && termState.term.clear(); termState.term && termState.term.focus(); };
$('termFullBtn').onclick = () => { const w = $('termWrap'); w.classList.toggle('full'); setTimeout(() => { try { termState.fit.fit(); termSendResize(); } catch(_){ /* term.fit / ws send / close: harmless if terminal not ready */ } }, 60); };
$('termFontUp').onclick = () => { termState.fontSize = Math.min(22, termState.fontSize + 1); if (termState.term) { termState.term.options.fontSize = termState.fontSize; try { termState.fit.fit(); termSendResize(); } catch(_){ /* term.fit / ws send / close: harmless if terminal not ready */ } } };
$('termFontDown').onclick = () => { termState.fontSize = Math.max(10, termState.fontSize - 1); if (termState.term) { termState.term.options.fontSize = termState.fontSize; try { termState.fit.fit(); termSendResize(); } catch(_){ /* term.fit / ws send / close: harmless if terminal not ready */ } } };
$('termCopyBtn').onclick = async () => {
  try {
    const sel = termState.term ? termState.term.getSelection() : '';
    if (!sel) { toastWarn('nothing selected', 'Drag to select text in the terminal first.'); return; }
    await navigator.clipboard.writeText(sel);
    toastOk('copied', sel.length + ' chars');
  } catch(e) { toastErr('copy failed', e.message); }
};
$('termSearchBtn').onclick = () => { $('termSearchBar').classList.toggle('hidden'); $('termSearchInput').focus(); };
$('termSearchClose').onclick = () => { $('termSearchBar').classList.add('hidden'); };
const termDoSearch = next => {
  const q = $('termSearchInput').value; if (!q || !termState.search) return;
  next ? termState.search.findNext(q) : termState.search.findPrevious(q);
};
$('termSearchNext').onclick = () => termDoSearch(true);
$('termSearchPrev').onclick = () => termDoSearch(false);
$('termSearchInput').addEventListener('keydown', e => { if (e.key === 'Enter') termDoSearch(!e.shiftKey); if (e.key === 'Escape') $('termSearchBar').classList.add('hidden'); });
document.querySelectorAll('#termKeys button').forEach(b => b.onclick = () => { termSend({v:1, t:'in', d: b.dataset.k}); termState.term && termState.term.focus(); });
window.addEventListener('resize', () => {
  if (!$('tab-terminal').hidden && termState.fit) { try { termState.fit.fit(); termSendResize(); } catch(_){ /* term.fit / ws send / close: harmless if terminal not ready */ } }
  const c = $('trafficChart'); if (c && c._hist && !$('tab-dashboard').hidden) { drawChart(c._hist, c._isDown); drawActivityChart(c._hist, c._isDown); }
});
// ---------- Performance (tab-perf) ----------
let perfState = { proxy_encryption: false, proxy_compression: false, auto_pool: true };
const PERF_LIMITS = { pool: [2, 1000], max: [10, 2000] };
const AP_DECISION = { hold: 'Holding', scale_up: 'Scaled up', scale_down: 'Scaled down', deferred: 'Waiting', applied: 'Applied', hub_raise_max: 'Max raised' };

function perfAgo(ts) {
  if (!ts) return '—';
  const d = Math.max(0, Math.floor(Date.now() / 1000) - ts);
  if (d < 90) return docTpl('{0} s ago', [d]);
  if (d < 5400) return docTpl('{0} min ago', [Math.round(d / 60)]);
  if (d < 172800) return docTpl('{0} h ago', [Math.round(d / 3600)]);
  return new Date(ts * 1000).toLocaleDateString();
}
function onOff(v) { return tr('', v ? 'On' : 'Off'); }
function perfSetText(id, v) { const el = $(id); if (el) el.textContent = v; }
// Numbers, ports and units keep left-to-right order inside Persian text.
function perfSetLtr(id, v) { const el = $(id); if (el) el.innerHTML = '<bdi dir="ltr">' + esc(v) + '</bdi>'; }

// Checkbox values as typed, and whether they differ from the saved ones.
function perfForm() {
  return {
    proxy_encryption: $('perfEncCheck').checked,
    proxy_compression: $('perfCompCheck').checked,
    tcp_mux: $('perfMuxCheck').checked,
    proxy_protocol: $('perfPPSelect').value,
    bandwidth_limit_mb: Math.max(0, Math.min(10000, parseInt($('perfBwInput').value, 10) || 0)),
    health_check: $('perfHcCheck').checked,
  };
}
function perfDirty() {
  const f = perfForm(), s = perfState;
  return f.proxy_encryption !== !!s.proxy_encryption || f.proxy_compression !== !!s.proxy_compression || f.tcp_mux !== !!s.tcp_mux
    || f.proxy_protocol !== (s.proxy_protocol || 'off') || f.bandwidth_limit_mb !== (s.bandwidth_limit_mb || 0) || f.health_check !== !!s.health_check;
}
function perfSyncDirty() {
  const dirty = perfDirty();
  $('perfDirty').hidden = !dirty;
}
['perfEncCheck', 'perfCompCheck', 'perfMuxCheck', 'perfPPSelect', 'perfHcCheck'].forEach(id => { const el = $(id); if (el) el.addEventListener('change', perfSyncDirty); });
if ($('perfBwInput')) $('perfBwInput').addEventListener('input', perfSyncDirty);

function fmtBufMB(b) { return b ? (b >= 1048576 ? (Math.round(b / 104857.6) / 10) + ' MB' : Math.round(b / 1024) + ' KB') : '—'; }

// Kernel network stack rows: [label, value, level, note]
function netStackRows(n) {
  const rows = [];
  const bbr = n.cc === 'bbr', fq = /^fq/.test(n.qdisc || '');
  rows.push([tr('', 'Congestion control'), (n.cc || '?') + ' · ' + (n.qdisc || '?'), bbr && fq ? 'ok' : 'warn',
    bbr ? (fq ? tr('', 'BBR with fq pacing') : tr('', 'BBR works best with the fq queue')) : tr('', 'BBR keeps speed up on lossy links')]);
  const buf = Math.min(n.rmem_max || 0, n.wmem_max || 0);
  rows.push([tr('', 'Socket buffers'), fmtBufMB(n.rmem_max) + ' / ' + fmtBufMB(n.wmem_max), buf >= 8388608 ? 'ok' : 'warn',
    buf >= 8388608 ? tr('', 'Receive / send maximum') : tr('', 'Too small for fast, long links')]);
  if (n.conntrack_max > 0) {
    const pct = Math.round(100 * (n.conntrack || 0) / n.conntrack_max);
    rows.push([tr('', 'Connection tracking'), (n.conntrack || 0).toLocaleString() + ' / ' + n.conntrack_max.toLocaleString(),
      pct >= 90 ? 'err' : pct >= 70 || n.conntrack_max < 65536 ? 'warn' : 'ok',
      pct >= 70 ? docTpl('{0}% full: new connections may be dropped', [pct]) : docTpl('{0}% in use', [pct])]);
  } else {
    rows.push([tr('', 'Connection tracking'), '—', '', tr('', 'Module not loaded')]);
  }
  if (n.gre_mtu > 0) {
    const held = n.path_mtu > 0 && n.gre_mtu <= n.path_mtu;
    rows.push([tr('', 'GRE MTU'), String(n.gre_mtu), n.gre_mtu <= 1420 ? 'ok' : 'warn',
      held ? docTpl('Held at {0}: larger packets did not cross the path', [n.path_mtu])
        : n.gre_mtu <= 1420 ? tr('', 'Leaves room for the outer headers') : tr('', 'Large packets may fragment')]);
  } else {
    rows.push([tr('', 'GRE MTU'), '—', '', tr('', 'No GRE interface')]);
  }
  rows.push([tr('', 'MSS clamp'), n.mss_rule ? (n.mss_rule === 'pmtu' ? 'PMTU' : n.mss_rule) : onOff(false), n.mss_rule ? 'ok' : 'warn',
    n.mss_rule ? tr('', 'TCP segments fit the tunnel') : tr('', 'Some sites may stall on large packets')]);
  rows.push([tr('', 'Kept after reboot'), tr('', n.persisted ? 'Yes' : 'No'), n.persisted ? 'ok' : 'warn',
    n.persisted ? tr('', 'Saved in sysctl.d') : tr('', 'Lost on the next reboot')]);
  return rows;
}

function renderNetStack(n) {
  const list = $('netStackList'), badge = $('netStackBadge');
  if (!n || !n.known) {
    list.innerHTML = '<div class="ns-empty">' + esc(tr('', 'Kernel values cannot be read on this system.')) + '</div>';
    badge.className = 'badge'; badge.textContent = '—';
    perfSetText('perfNetVal', '—'); perfSetText('perfNetSub', '—');
    return;
  }
  const rows = netStackRows(n);
  list.innerHTML = rows.map(([k, v, lvl, note]) =>
    `<div class="ns-row" data-lvl="${lvl}"><span class="ns-dot" aria-hidden="true"></span><span class="ns-k">${esc(k)}<span class="ns-sub">${esc(note)}</span></span><span class="ns-v" data-no-i18n><bdi dir="ltr">${esc(v)}</bdi></span></div>`).join('');
  const bad = rows.filter(r => r[2] === 'warn' || r[2] === 'err').length;
  badge.className = 'badge ' + (bad ? 'warn' : 'ok');
  badge.textContent = bad ? docTpl('{0} to improve', [bad]) : tr('', 'Optimized');
  perfSetText('perfNetVal', bad ? tr('', 'Not optimized') : tr('', 'Optimized'));
  perfSetLtr('perfNetSub', (n.cc || '?') + ' + ' + (n.qdisc || '?') + (n.gre_mtu ? ' · MTU ' + n.gre_mtu : ''));
  $('perfRestoreBtn').hidden = !n.backup;
}

async function loadPerf() {
  let s;
  try {
    s = await api('/api/perf');
  } catch (e) {
    toastErr(tr('', 'Could not load performance settings'), e.message);
    return;
  }
  perfState = s;
  const ap = s.auto_pool_state || {};
  const isFrp = s.engine === 'frp', isBh = s.engine === 'backhaul';

  // What this server runs decides which cards show.
  const note = $('perfEngineNote');
  note.hidden = !!s.engine;
  if (!s.engine) note.textContent = tr('', 'No tunnel is set up on this server yet. The settings for its engine show here once a tunnel exists; the network stack can be optimized now.');
  $('perfFrpCard').hidden = !isFrp;
  $('autoPoolCard').hidden = !isFrp;
  $('perfBhCard').hidden = !isBh;
  renderBhPool(s);

  // Sync status
  const ind = $('perfSyncInd');
  if (!isFrp) {
    ind.className = 'status-indicator offline';
    perfSetText('perfSyncTxt', isBh ? 'Backhaul' : tr('', 'No tunnel'));
    ind.title = '';
  } else {
    ind.className = 'status-indicator ' + (s.in_sync ? 'ok' : 'warn');
    perfSetText('perfSyncTxt', tr('', s.in_sync ? 'Applied' : 'Not applied yet'));
    ind.title = s.sync_details || '';
  }
  $('perfApplyTopBtn').hidden = !isFrp || s.in_sync;

  // Overview
  const speedFirst = !s.proxy_encryption && !s.proxy_compression && !s.tcp_mux;
  perfSetText('perfEngLabel', isBh ? tr('', 'Tunnel engine') : tr('', 'FRP transport'));
  perfSetText('perfPoolLabel', isBh ? tr('', 'Connection pool') : tr('perf_status_pool', 'Work-conn pool (frpc / frps)'));
  if (isBh) {
    perfSetText('perfCryptoVal', 'Backhaul');
    perfSetText('perfCryptoSub', tr('', s.backhaul_role === 'foreign' ? 'Foreign server (dials)' : 'Iran server (listens)'));
    perfSetLtr('perfPoolVal', String(s.backhaul_pool_live || s.backhaul_pool || 8));
    perfSetText('perfPoolSub', tr('', s.backhaul_role === 'foreign' ? 'Open to the Iran server' : 'Set on the foreign server'));
  } else {
    perfSetText('perfCryptoVal', isFrp ? tr('', speedFirst ? 'Speed-first' : 'Custom') : tr('', 'Not used'));
    perfSetText('perfCryptoSub', docTpl('Encryption {0} · Compression {1} · Multiplexing {2}', [onOff(s.proxy_encryption), onOff(s.proxy_compression), onOff(s.tcp_mux)])
      + (s.proxy_protocol && s.proxy_protocol !== 'off' ? ' · PROXY ' + s.proxy_protocol : ''));
    perfSetLtr('perfPoolVal', isFrp ? `${s.effective_pool_count} / ${s.effective_max_pool}` : '—');
    perfSetText('perfPoolSub', s.auto_pool ? tr('perf_mode_auto', 'Auto Pool') : tr('perf_mode_manual', 'Manual'));
  }
  renderNetStack(s.net);

  // FRP transport
  $('perfEncCheck').checked = !!s.proxy_encryption;
  $('perfCompCheck').checked = !!s.proxy_compression;
  $('perfPPSelect').value = s.proxy_protocol || 'off';
  $('perfBwInput').value = s.bandwidth_limit_mb || 0;
  $('perfHcCheck').checked = !!s.health_check;
  const ppl = $('perfPPLive');
  ppl.hidden = !s.proxy_protocol_live || s.proxy_protocol_live === (s.proxy_protocol || 'off');
  ppl.textContent = ppl.hidden ? '' : docTpl('In the running config: {0}', [s.proxy_protocol_live]);
  $('perfMuxCheck').checked = !!s.tcp_mux;
  const mux = $('perfMuxLive');
  const live = s.tcp_mux_live;
  const want = s.tcp_mux ? 'on' : 'off';
  if (!live) {
    mux.textContent = '';
    mux.hidden = true;
  } else {
    mux.hidden = false;
    let t = docTpl('In the running config: {0}', [live === 'mixed' ? tr('', 'mixed (servers disagree)') : onOff(live === 'on')]);
    if (s.tcp_mux_set && live !== want) t += ' · ' + tr('', 'differs from the setting above, press Apply & Restart Tunnels');
    else if (live === 'on') t += ' · ' + tr('', 'the slower path is active');
    mux.textContent = t;
    mux.classList.toggle('perf-err', live === 'mixed' || (s.tcp_mux_set && live !== want) || live === 'on');
  }
  const roleBadge = $('perfRoleBadge');
  roleBadge.textContent = tr('', s.role === 'iran' ? 'Iran server' : s.role === 'foreign' ? 'Foreign server' : 'No FRP tunnel');
  roleBadge.className = 'badge ' + (s.role === 'none' ? '' : 'info');
  // frps ignores proxy encryption and compression: they live in frpc's proxies.
  const onIran = s.role === 'iran';
  ['perfEncCheck', 'perfCompCheck', 'perfPPSelect', 'perfBwInput', 'perfHcCheck'].forEach(id => { $(id).disabled = onIran; });
  const rh = $('perfRoleHint');
  rh.hidden = !onIran;
  rh.textContent = onIran ? tr('', 'Encryption, compression, PROXY protocol, bandwidth limit and health check are set on each foreign server, in its frpc. Multiplexing must match on both sides.') : '';
  perfSyncDirty();

  // Auto Pool
  $('perfAutoPool').checked = !!s.auto_pool;
  perfSetText('perfApDecision', s.auto_pool ? (ap.last_decision ? tr('', AP_DECISION[ap.last_decision] || ap.last_decision) : tr('', 'Waiting')) : tr('', 'Off'));
  perfSetText('perfApReason', s.auto_pool ? (ap.last_reason || tr('', 'The first check runs within a minute')) : tr('perf_mode_manual', 'Manual'));
  perfSetText('perfApErrors', ap.last_tick ? String(ap.errors_last_tick || 0) : '—');
  perfSetText('perfApConns', ap.last_tick ? docTpl('{0} active connections', [ap.active_conns || 0]) : '—');
  perfSetText('perfApRestart', perfAgo(ap.last_restart));
  perfSetText('perfApQuiet', ap.last_tick ? docTpl('Checked {0}', [perfAgo(ap.last_tick)]) : '—');
  $('perfApFrpsNote').hidden = !(s.auto_pool && ap.frps_restart_needed);
  $('perfPoolCount').value = s.auto_pool ? s.effective_pool_count : (s.frp_pool_count || 20);
  $('perfMaxPool').value = s.auto_pool ? s.effective_max_pool : (s.frp_max_pool || 60);
  perfSetText('perfPoolHint', s.role === 'iran' ? tr('', 'Used by the foreign servers, not by this one.') : tr('perf_pool_sub', 'Pre-opened work connections on foreign spokes.'));
  perfSetText('perfMaxHint', s.role === 'foreign' ? tr('', 'Used by the Iran server, not by this one.') : tr('perf_max_sub', 'Server-side maximum work connection headroom (always at least 1.5 × poolCount).'));
  updateAutoPoolUI(!!s.auto_pool);
}

// Backhaul connection pool: set on the foreign server (it dials).
function renderBhPool(s) {
  const foreign = s.backhaul_role === 'foreign';
  const inp = $('perfBhPool');
  if (document.activeElement !== inp) inp.value = s.backhaul_pool || 8;
  inp.disabled = !foreign;
  $('perfBhSaveBtn').disabled = !foreign;
  const badge = $('perfBhBadge');
  badge.className = 'badge ' + (foreign ? 'info' : '');
  badge.textContent = tr('', foreign ? 'Foreign server' : 'Iran server');
  perfSetText('perfBhStatus', !foreign ? tr('', 'This server listens: set the pool on each foreign server.')
    : s.backhaul_pool_live ? docTpl('Running tunnel: {0}', [s.backhaul_pool_live]) : '');
  perfBhCheck();
}
function perfBhCheck() {
  const n = Number($('perfBhPool').value), ok = Number.isInteger(n) && n >= 1 && n <= 64;
  $('perfBhHint').classList.toggle('perf-err', !ok);
  if (perfState.backhaul_role === 'foreign') $('perfBhSaveBtn').disabled = !ok;
  return ok ? n : null;
}
$('perfBhPool').addEventListener('input', perfBhCheck);
$('perfBhSaveBtn').onclick = async () => {
  const n = perfBhCheck();
  if (n === null) return;
  if (perfState.backhaul_pool_live && n !== perfState.backhaul_pool_live &&
      !await entConfirm(tr('', 'Apply the Backhaul Pool?'), docTpl('backhaul-client restarts with a pool of {0}. Connections drop for a few seconds.', [n]), tr('', 'Save & Apply Pool'))) return;
  const b = $('perfBhSaveBtn');
  b.disabled = true;
  try {
    const r = await api('/api/perf', { action: 'backhaul-pool', backhaul_pool: n });
    toastOk(tr('', 'Backhaul pool saved'), tr('', r.restarted ? 'backhaul-client restarted with the new pool.' : 'The running tunnel already uses it.'));
  } catch (e) {
    toastErr(tr('', 'Could not set the Backhaul pool'), e.message);
  } finally {
    b.disabled = false;
    await loadPerf();
  }
};

function updateAutoPoolUI(isAuto) {
  const badge = $('perfAutoPoolBadge');
  badge.className = 'badge ' + (isAuto ? 'ok' : 'info');
  badge.textContent = isAuto ? tr('perf_mode_auto', 'Auto Pool') : tr('perf_mode_manual', 'Manual');
  $('perfPoolCount').readOnly = isAuto;
  $('perfMaxPool').readOnly = isAuto;
  $('perfSaveTuningBtn').hidden = isAuto;
  perfSetText('perfTuningStatus', isAuto ? tr('', 'Turn off Auto Pool to set these by hand.') : '');
  perfPoolCheck();
}

// Inline check of the manual pool values; returns [pool, maxPool] or null.
function perfPoolCheck() {
  const err = $('perfPoolErr');
  if ($('perfAutoPool').checked) { err.hidden = true; return null; }
  const pool = Number($('perfPoolCount').value), maxPool = Number($('perfMaxPool').value);
  let msg = '', bad = true;
  if (!Number.isInteger(pool) || pool < PERF_LIMITS.pool[0] || pool > PERF_LIMITS.pool[1]) msg = docTpl('Client Pool Count must be a whole number from {0} to {1}.', PERF_LIMITS.pool);
  else if (!Number.isInteger(maxPool) || maxPool < PERF_LIMITS.max[0] || maxPool > PERF_LIMITS.max[1]) msg = docTpl('Max Pool Count must be a whole number from {0} to {1}.', PERF_LIMITS.max);
  else {
    bad = false;
    const need = Math.ceil(pool * 1.5);
    if (maxPool < need) msg = docTpl('Max Pool Count will be raised to {0} (1.5 × Client Pool Count).', [need]);
  }
  err.hidden = !msg;
  err.textContent = msg;
  err.classList.toggle('perf-err', bad);
  $('perfSaveTuningBtn').disabled = bad;
  return bad ? null : [pool, maxPool];
}
['perfPoolCount', 'perfMaxPool'].forEach(id => $(id).addEventListener('input', perfPoolCheck));

$('perfAutoPool').onchange = async () => {
  const on = $('perfAutoPool').checked;
  updateAutoPoolUI(on);
  try {
    await api('/api/perf', { action: 'update', auto_pool: on });
    toastOk(tr('perf_ap_saved', 'Auto Pool updated'), on ? tr('perf_ap_on_msg', 'Pool is resized automatically every minute.') : tr('perf_ap_off_msg', 'Manual values apply after Save & Apply.'));
  } catch (e) {
    toastErr(tr('', 'Could not change Auto Pool'), e.message);
  }
  await loadPerf();
};

$('perfSaveTuningBtn').onclick = async () => {
  const v = perfPoolCheck();
  if (!v) return;
  const btn = $('perfSaveTuningBtn');
  btn.disabled = true;
  try {
    await api('/api/perf', { action: 'set-tuning', auto_pool: false, frp_pool_count: v[0], frp_max_pool: v[1] });
    toastOk(tr('', 'Capacity updated'), tr('', 'Pool sizes saved and the tunnel restarted with them.'));
    await loadPerf();
  } catch (e) {
    toastErr(tr('', 'Could not apply pool sizes'), e.message);
  } finally {
    btn.disabled = false;
  }
};

async function doPerfApply(btnEl) {
  const orig = btnEl.textContent;
  const buttons = [$('perfApplyBtn'), $('perfApplyTopBtn'), $('perfResetBtn')];
  buttons.forEach(b => { b.disabled = true; });
  btnEl.textContent = tr('', 'Applying…');
  const msgEl = $('perfApplyMsg');
  msgEl.textContent = tr('', 'Rewriting the FRP config and restarting the tunnel. Connections drop for a few seconds.');
  try {
    await api('/api/perf', Object.assign({ action: 'apply' }, perfForm()));
    toastOk(tr('', 'Settings applied'), tr('', 'The tunnel restarted with the new settings.'));
    msgEl.textContent = '';
  } catch (e) {
    toastErr(tr('', 'Could not apply settings'), e.message);
    msgEl.textContent = e.message;
  } finally {
    btnEl.textContent = orig;
    buttons.forEach(b => { b.disabled = false; });
    await loadPerf();
  }
}

$('perfApplyBtn').onclick = () => doPerfApply($('perfApplyBtn'));
$('perfApplyTopBtn').onclick = () => doPerfApply($('perfApplyTopBtn'));
$('perfResetBtn').onclick = async () => {
  const ok = await entConfirm(tr('', 'Reset to Defaults?'), tr('', 'Turns Auto Pool on and encryption, compression and multiplexing off, then restarts the tunnel. Connections drop for a few seconds.'), tr('', 'Reset to Defaults'));
  if (!ok) return;
  const b = $('perfResetBtn');
  b.disabled = true;
  try {
    await api('/api/perf', { action: 'reset' });
    toastOk(tr('', 'Settings reset'), tr('', 'The tunnel restarted with the default settings.'));
  } catch (e) {
    toastErr(tr('', 'Could not reset settings'), e.message);
  } finally {
    b.disabled = false;
    await loadPerf();
  }
};

// Optimize Network / Restore are shared by the Tunnel and Performance tabs.
async function runNetOptimize(b) {
  if (!await entConfirm(tr('', 'Optimize Network?'), tr('', 'Applies FQ + BBR, larger TCP buffers, GRE MTU 1380 and MSS clamp 1340. The current settings are saved first, so Restore can bring them back. The tunnel keeps running.'), tr('', 'Optimize'))) return;
  b.disabled = true;
  try {
    const r = await api('/api/action', {action: 'optimize'});
    showActOut(tr('', 'Optimize Network'), r.output || 'optimized');
    $('restoreBtn').classList.remove('hidden');
    toastOk(tr('', 'Network optimized'));
    refresh();
    if (!$('tab-perf').hidden) loadPerf();
  } catch(e) { toastErr(tr('', 'Could not optimize the network'), e.message); }
  b.disabled = false;
}
async function runNetRestore(b) {
  if (!await entConfirm(tr('', 'Restore Previous Settings?'), tr('', 'Puts back the network settings saved before Optimize Network ran.'), tr('', 'Restore'))) return;
  b.disabled = true;
  try {
    const r = await api('/api/action', {action: 'restore'});
    showActOut(tr('', 'Restore Previous Settings'), r.output || 'restored');
    toastOk(tr('', 'Settings restored'));
    refresh();
    if (!$('tab-perf').hidden) loadPerf();
  } catch(e) { toastErr(tr('', 'Could not restore the settings'), e.message); }
  b.disabled = false;
}
$('perfOptimizeBtn').onclick = () => runNetOptimize($('perfOptimizeBtn'));
$('perfRestoreBtn').onclick = () => runNetRestore($('perfRestoreBtn'));

// ---------- Carrier: direct GRE or GRE inside WSS ----------
let carrierState = { mode: 'direct', active: 'direct', wss_port: 8443 };

function carrierName(c) {
  c = c || '';
  if (c === '6to4' || c === '4in6') return c;
  return c.startsWith('wss') ? 'WSS :' + (c.split(':')[1] || '8443') : tr('', 'Direct GRE');
}
// gwKey: the wrap tile a carrier belongs to
const gwKey = c => (c || '').startsWith('wss') ? 'wss' : (c === '6to4' || c === '4in6') ? c : 'direct';

async function loadCarrier() {
  let s;
  try {
    s = await api('/api/carrier');
  } catch (e) {
    reportErr('carrier', e);
    perfSetText('carrierLinkVal', tr('', 'Error'));
    perfSetText('carrierLinkSub', e.message);
    return;
  }
  carrierState = s;
  const cur = s.active || s.active_carrier || 'direct';
  const key = gwKey(cur);

  const badge = $('carrierActiveBadge');
  badge.textContent = carrierName(cur);
  badge.className = 'badge ' + (key === 'direct' ? 'info' : 'ok');
  badge.dir = key === 'direct' ? '' : 'ltr';
  (key === 'direct' ? perfSetText : perfSetLtr)('carrierActiveVal', carrierName(cur));
  perfSetText('carrierActiveSub', tr('', {
    wss: 'GRE inside TLS WebSocket',
    '6to4': 'GRE over a private IPv6 inside IPv4 (protocol 41)',
    '4in6': 'GRE over the public IPv6 addresses',
    direct: 'Raw GRE, protocol 47',
  }[key]));

  const lv = $('carrierLinkVal');
  if (!s.gre_exists) {
    lv.textContent = tr('', 'No tunnel');
    perfSetText('carrierLinkSub', tr('', 'No GRE interface on this server'));
  } else if (s.ping_status === 'ok') {
    perfSetLtr('carrierLinkVal', s.ping_rtt || tr('', 'Up'));
    perfSetText('carrierLinkSub', tr('', 'The other server replies over GRE'));
  } else {
    lv.textContent = tr('', 'No reply');
    perfSetText('carrierLinkSub', tr('', 'The other server did not answer a ping over GRE'));
  }
  lv.classList.toggle('perf-err', !!s.gre_exists && s.ping_status !== 'ok');

  const w = s.wss || {};
  perfSetText('carrierWSSVal', !w.running ? tr('', 'Off') : w.connected ? tr('', 'Connected') : tr('', 'Listening'));
  perfSetText('carrierWSSTxt', w.running
    ? docTpl('Port {0} · {1} packets out, {2} in', [s.wss_port, (w.packets_sent || 0).toLocaleString(), (w.packets_recv || 0).toLocaleString()])
    : docTpl('Port {0}', [s.wss_port || 8443]));

  gwPick = key;
  gwRender();
  $('carrierApplyBtn').disabled = !s.gre_exists;
  const wpIn = $('carrierWSSPortInput');
  if (s.wss_port && document.activeElement !== wpIn) wpIn.value = s.wss_port;
  const sniIn = $('carrierWSSSNIInput');
  if (document.activeElement !== sniIn) sniIn.value = s.wss_sni || '';
  const remIn = $('carrierWSSRemoteInput');
  if (document.activeElement !== remIn) remIn.value = s.wss_remote || '';

  const tunCarrier = $('tunnelCarrierTxt');
  if (tunCarrier) tunCarrier.textContent = cur.toUpperCase();
}
// The two wrap tiles: the active one is marked, the picked one is selected.
let gwPick = 'direct';
function gwTarget() { return gwPick === 'wss' ? 'wss:' + (carrierState.wss_port || 8443) : gwPick; }
function gwRender() {
  const cur = carrierState.active || carrierState.active_carrier || 'direct';
  const curKey = gwKey(cur);
  if ($('gwV6')) $('gwV6').classList.toggle('hidden', gwPick !== '4in6');
  document.querySelectorAll('#gwOpts .gw-opt').forEach(b => {
    const k = b.dataset.gw;
    b.classList.toggle('cur', k === curKey);
    b.classList.toggle('sel', k === gwPick);
    b.setAttribute('aria-checked', String(k === gwPick));
    b.disabled = !carrierState.gre_exists;
  });
  // Without a GRE interface there is nothing to carry yet.
  $('carrierSaveModeBtn').disabled = !carrierState.gre_exists || gwTarget() === cur;
}
$('gwOpts').addEventListener('click', e => {
  const b = e.target.closest('.gw-opt');
  if (!b || b.disabled) return;
  gwPick = b.dataset.gw;
  gwRender();
});

const tunnelCarrierCycleBtn = $('tunnelCarrierCycleBtn');
if (tunnelCarrierCycleBtn) {
  tunnelCarrierCycleBtn.onclick = async () => {
    const cur = (carrierState.active || carrierState.active_carrier || 'direct');
    const next = cur.startsWith('wss') ? 'Direct GRE' : 'WSS (TLS)';
    if (!await entConfirm(tr('', 'Switch GRE wrap?'), docTpl('GRE packets will be carried over {0}. The tunnel reconnects, which takes a few seconds. The other server switches too when it is linked.', [next]), tr('', 'Switch Wrap'))) return;
    tunnelCarrierCycleBtn.disabled = true;
    try {
      const res = await api('/api/carrier', { action: 'cycle' });
      toastOk(tr('', 'GRE wrap switched'), tr('', 'Active:') + ' ' + (res.active || res.active_carrier || 'updated'));
      await loadCarrier();
    } catch (e) {
      toastErr('Switch failed', e.message);
    } finally {
      tunnelCarrierCycleBtn.disabled = false;
    }
  };
}

const carrierApplyBtn = $('carrierApplyBtn');
if (carrierApplyBtn) {
  carrierApplyBtn.onclick = async () => {
    carrierApplyBtn.disabled = true;
    try {
      await api('/api/carrier', { action: 'apply' });
      toastOk(tr('', 'GRE wrap re-applied'), carrierName(carrierState.active || carrierState.active_carrier));
      await loadCarrier();
    } catch (e) {
      toastErr(tr('', 'Could not re-apply the GRE wrap'), e.message);
    } finally {
      carrierApplyBtn.disabled = false;
    }
  };
}

const carrierSaveModeBtn = $('carrierSaveModeBtn');
carrierSaveModeBtn.onclick = async () => {
  const m = gwTarget();
  const r6 = m === '4in6' && $('carrierRemote6') ? $('carrierRemote6').value.trim() : '';
  if (r6 && !isIPv6(r6)) {
    toastErr(tr('', 'Invalid IPv6 address'), r6);
    $('carrierRemote6').focus();
    return;
  }
  if (!await entConfirm(tr('', 'Switch GRE wrap?'), docTpl('GRE packets will be carried over {0}. The tunnel reconnects, which takes a few seconds. The other server switches too when it is linked.', [carrierName(m)]), tr('', 'Switch Wrap'))) return;
  carrierSaveModeBtn.disabled = true;
  carrierSaveModeBtn.innerHTML = '<span class="ent-spinner"></span> ' + esc(tr('', 'Switching…'));
  try {
    const res = await api('/api/carrier', { action: 'switch', target: m, remote6: r6 || undefined });
    toastOk(tr('', 'GRE wrap switched'), res.detail || carrierName(res.active || res.active_carrier || m));
  } catch (e) {
    toastErr(tr('', 'Could not switch the GRE wrap'), e.message);
  }
  carrierSaveModeBtn.textContent = tr('', 'Switch Wrap');
  await loadCarrier();
};


const carrierSaveWSSBtn = $('carrierSaveWSSBtn');
carrierSaveWSSBtn.onclick = async () => {
  const p = Number($('carrierWSSPortInput').value);
  const sni = $('carrierWSSSNIInput').value.trim();
  const remote = $('carrierWSSRemoteInput').value.trim().replace(/^\[|\]$/g, '');
  if (!Number.isInteger(p) || p < 1 || p > 65535) {
    toastErr(tr('', 'Invalid port'), tr('', 'Enter a port from 1 to 65535.'));
    $('carrierWSSPortInput').focus();
    return;
  }
  if (remote && !isIP(remote) && !/^[A-Za-z0-9]([A-Za-z0-9.-]{0,251}[A-Za-z0-9])?$/.test(remote)) {
    toastErr(tr('', 'Invalid address'), tr('', 'Enter an IPv4, an IPv6 or a host name.'));
    $('carrierWSSRemoteInput').focus();
    return;
  }
  carrierSaveWSSBtn.disabled = true;
  try {
    const body = { action: 'set_wss', wss_port: p, wss_sni: sni };
    if (remote) body.wss_remote = remote;
    await api('/api/carrier', body);
    toastOk(tr('', 'WSS settings saved'), docTpl('Port {0}', [p]) + (sni ? ' · SNI ' + sni : '') + (remote ? ' · ' + remote : ''));
  } catch (e) {
    toastErr(tr('', 'Could not save WSS settings'), e.message);
  } finally {
    carrierSaveWSSBtn.disabled = false;
  }
  await loadCarrier();
};

// ---------- Carriers: swap how one tunnel travels, on both servers ----------
// Every carrier a tunnel can run on. A family with gre rides inside the
// tunnel's GRE.
const SW_BH = [
  ['tcpmux', 'TCPMUX', 'Many streams over a few TCP connections. Recommended.', ['TCP', 'MUX']],
  ['wssmux', 'WSSMUX', 'TLS WebSocket with multiplexing. Looks like HTTPS.', ['TLS', 'MUX']],
  ['tcp', 'TCP', 'One connection per stream. Carries UDP too.', ['TCP']],
  ['ws', 'WS', 'WebSocket. Gets through HTTP-only paths.', ['WS']],
  ['wsmux', 'WSMUX', 'WebSocket with multiplexing.', ['WS', 'MUX']],
  ['wss', 'WSS', 'TLS WebSocket. Looks like HTTPS.', ['TLS']],
  ['udp', 'UDP', 'UDP transport. Carries UDP only.', ['UDP']],
];
const SW_FAMS = [
  { eng: 'frp', name: 'GRE + FRP', sub: 'FRP inside GRE', gre: true, opts: [
    ['tcp', 'TCP', 'Plain TCP. Simple and fast.', ['TCP']],
    ['kcp', 'KCP', 'Over UDP and resends lost packets. For lossy links.', ['UDP']],
    ['quic', 'QUIC', 'Over UDP with quick reconnects.', ['UDP']],
    ['websocket', 'WebSocket', 'Looks like web traffic to filters.', ['WS']],
  ] },
  { eng: 'gre-backhaul', name: 'Backhaul over GRE', sub: 'Backhaul inside GRE', gre: true, opts: SW_BH },
  { eng: 'backhaul', name: 'Backhaul', sub: 'No GRE needed', opts: SW_BH },
];
// "backhaul:tcpmux" -> "Backhaul · TCPMUX"
function carrierText(id) {
  const [eng, t] = String(id || '').split(':');
  const fam = SW_FAMS.find(f => f.eng === eng);
  if (!fam) return id || '—';
  const o = fam.opts.find(x => x[0] === t);
  return fam.name + ' · ' + (o ? o[1] : (t || '').toUpperCase());
}
// The carrier a status object runs on (a peer record or the base tunnel).
function tunnelCarrierId(o, main) {
  if (main) return o.carrier_id || '';
  const eng = o.engine || ((o.frps_svc || '').startsWith('backhaul') ? (o.no_gre ? 'backhaul' : 'gre-backhaul') : 'frp');
  return eng + ':' + (eng === 'frp' ? (o.frp_transport || 'tcp') : (o.transport || 'tcpmux'));
}
const swIsIran = L => /iran/i.test(L.role || '') || L.frp_svc === 'frps' || (L.frp_svc || '').startsWith('backhaul-server');

// Carriers card: one row per tunnel with its carrier and a Swap button.
function renderCarriers() {
  const card = $('carriersCard'), box = $('carriersList');
  if (!card || !box) return;
  const L = window._lastLocal || {};
  const peers = tunPeerCache || [];
  const hasMain = !!(L.frp_up || L.frp_svc || (L.gre && L.gre.exists));
  const iran = swIsIran(L) || peers.length > 0;
  const rows = [];
  // The base tunnel has its own row unless a peer record already stands for it.
  if (hasMain && L.carrier_id && !peers.some(p => p.legacy)) {
    rows.push({ id: 0, name: tr('', iran ? 'Main tunnel' : 'Tunnel to Iran'), ip: L.remote_pub || '', state: vizState(L) || (L.frp_up ? 'ok' : 'down'), carrier: L.carrier_id });
  }
  peers.forEach(p => rows.push({ id: p.id, name: p.name || ('peer-' + p.id), ip: p.remote_pub || '', state: vizState(p) || ((p.frp_up || p.gre_up) ? 'ok' : 'down'), carrier: tunnelCarrierId(p) }));
  card.classList.toggle('hidden', !rows.length);
  if (!rows.length) return;
  const hint = $('carriersHint');
  if (hint) hint.textContent = iran
    ? tr('', 'How each tunnel travels. When a network starts blocking or slowing one, swap it: both servers switch, and if the new carrier does not connect they go back on their own.')
    : tr('', 'How this tunnel travels. Swap it here or on the Iran server: the Iran server switches both, and if the new carrier does not connect they go back on their own.');
  box.innerHTML = rows.map(r => {
    const [eng, t] = r.carrier.split(':');
    const fam = SW_FAMS.find(f => f.eng === eng) || {};
    const o = (fam.opts || []).find(x => x[0] === t) || [];
    const job = _swJobs[r.id];
    const busy = job && job.state === 'running';
    const tags = [fam.gre ? '<span class="cr-tag gre">GRE</span>' : '', ...(o[3] || []).map(x => `<span class="cr-tag">${esc(x)}</span>`)].join('');
    return `<div class="cr-row cr-${r.state}${busy ? ' cr-busy' : ''}">
      <span class="cr-dot" aria-hidden="true"></span>
      <div class="cr-id"><b>${esc(r.name)}</b><small>${esc(r.ip)}</small></div>
      <div class="cr-car"><span class="cr-eng" data-no-i18n>${esc(fam.name || eng)}</span><b data-no-i18n>${esc(o[1] || (t || '').toUpperCase())}</b><span class="cr-tags" data-no-i18n>${tags}</span></div>
      <button class="quantum-btn ${busy ? 'quantum-btn-ghost' : 'quantum-btn-secondary'} u-btn-30" onclick="openSwap(${r.id})">${busy ? '<span class="ent-spinner"></span> ' + esc(tr('', 'Swapping…')) : esc(tr('', 'Swap'))}</button>
    </div>`;
  }).join('');
}

// ---- Swap dialog ----
let _sw = null;          // {id, info, sel, follow, followErr, manual, job}
const _swJobs = {};      // tunnel id -> last job seen (drives the Carriers card)
let _swTimer = null;

async function openSwap(id) {
  _sw = { id, info: null, sel: '', follow: null, followErr: '', manual: false, job: null };
  $('swapTitle').textContent = tr('', 'Swap carrier');
  $('swapBody').innerHTML = `<div class="sw-load"><span class="ent-spinner"></span> ${esc(tr('', 'Loading…'))}</div>`;
  swFoot();
  modalShow($('swapModal'), closeSwap);
  let r;
  try {
    r = await api('/api/tunnel/swap?id=' + id);
  } catch (e) {
    $('swapBody').innerHTML = `<div class="sw-result err">${esc(e.message)}</div>`;
    return;
  }
  if (!_sw || _sw.id !== id) return;
  if (r.error) {
    $('swapBody').innerHTML = `<div class="sw-result warn">${esc(r.error)}</div>`;
    return;
  }
  _sw.info = r;
  $('swapTitle').textContent = tr('', 'Swap carrier') + ' — ' + (r.tunnel.main ? tr('', 'Main tunnel') : r.tunnel.name);
  if (r.job && r.job.state === 'running') {
    _sw.job = r.job;
    renderSwapProgress();
    pollSwap(id);
    return;
  }
  renderSwapPick();
  api('/api/tunnel/swap?id=' + id + '&probe=1').then(p => {
    if (!_sw || _sw.id !== id || _sw.job) return;
    _sw.follow = !!p.follow;
    _sw.followErr = p.follow_error || '';
    renderSwapPick();
  }).catch(e => {
    if (!_sw || _sw.id !== id || _sw.job) return;
    _sw.follow = false;
    _sw.followErr = e.message;
    renderSwapPick();
  });
}
function closeSwap() {
  modalHide($('swapModal'));
  _sw = null;
}

// The two servers with the carrier between them: now -> next.
function swRoute(t, from, to, state) {
  // On the foreign server the Iran server's view comes back: t.remote_pub is this server.
  const viaIran = !!(_sw && _sw.info && _sw.info.via_iran), L = window._lastLocal || {};
  const next = to ? `<span class="sw-pill next" data-no-i18n>${esc(carrierText(to))}</span>` : `<span class="sw-pill next empty">${esc(tr('', 'Pick a carrier below'))}</span>`;
  return `<div class="sw-route ${state || ''}">
    <div class="sw-end"><span class="tv-ico">${ICO_SRV}</span><b>${esc(tr('', 'Iran server'))}</b><small>${esc(viaIran ? L.remote_pub || '' : L.local_pub || '')}</small></div>
    <div class="sw-mid">
      <div class="sw-pills">
        <span class="sw-pill cur" data-no-i18n>${esc(carrierText(from))}</span>
        <svg class="sw-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M14 6l6 6-6 6"/></svg>
        ${next}
      </div>
      <div class="sw-wire" aria-hidden="true"><i></i></div>
    </div>
    <div class="sw-end"><span class="tv-ico far">${ICO_GLOBE}</span><b>${esc(viaIran ? tr('', 'This server') : t.main ? tr('', 'Foreign server') : t.name)}</b><small>${esc(t.remote_pub || '')}</small></div>
  </div>`;
}

function renderSwapPick() {
  const info = _sw.info, t = info.tunnel, cur = info.current;
  const fams = SW_FAMS.map(f => {
    let why = '';
    if (f.gre && !t.gre_ok) why = tr('', 'Needs GRE; this tunnel has none');
    else if (!(f.eng === 'frp' ? info.bins.frps : info.bins.backhaul)) why = tr('', info.via_iran ? 'Not installed on this server or on the Iran server' : 'Not installed on this server');
    const opts = f.opts.map(o => {
      const id = f.eng + ':' + o[0];
      const isCur = id === cur, isSel = id === _sw.sel;
      const off = isCur || !!why;
      return `<button type="button" class="sw-opt${isCur ? ' cur' : ''}${isSel ? ' sel' : ''}" data-sw="${esc(id)}" aria-pressed="${isSel}"${off ? ' disabled' : ''}>
        <span class="sw-opt-h"><b data-no-i18n>${esc(o[1])}</b>${isCur ? `<span class="sw-badge">${esc(tr('', 'Current'))}</span>` : ''}</span>
        <span class="sw-opt-d">${esc(tr('', o[2]))}</span>
        <span class="sw-opt-tags" data-no-i18n>${o[3].map(x => `<i>${esc(x)}</i>`).join('')}</span>
      </button>`;
    }).join('');
    return `<section class="sw-fam${why ? ' off' : ''}">
      <div class="sw-fam-h"><b data-no-i18n>${esc(f.name)}</b><span>${esc(why || tr('', f.sub))}</span></div>
      <div class="sw-grid">${opts}</div>
    </section>`;
  }).join('');
  let follow;
  if (info.via_iran) {
    follow = _sw.follow === null ? `<div class="sw-follow wait"><span class="ent-spinner"></span> ${esc(tr('', 'Checking that the Iran server can switch this server…'))}</div>`
      : _sw.follow ? `<div class="sw-follow ok"><span class="sw-fdot"></span> ${esc(tr('', 'The Iran server runs the swap and switches both servers. If the new carrier does not connect within 45 s, both go back.'))}</div>`
      : `<div class="sw-follow warn"><span class="sw-fdot"></span><div>${esc(tr('', "The Iran server cannot reach this server's panel, so it cannot switch it. Swap the carrier on the Iran server."))}<small data-no-i18n>${esc(_sw.followErr)}</small></div></div>`;
  } else if (_sw.follow === null) follow = `<div class="sw-follow wait"><span class="ent-spinner"></span> ${esc(tr('', 'Checking that the foreign server can follow…'))}</div>`;
  else if (_sw.follow) follow = `<div class="sw-follow ok"><span class="sw-fdot"></span> ${esc(tr('', 'The foreign server follows on its own. If the new carrier does not connect within 45 s, both servers go back.'))}</div>`;
  else follow = `<div class="sw-follow warn"><span class="sw-fdot"></span><div>${esc(tr('', 'The foreign server\'s panel cannot be reached from here, so it cannot follow on its own.'))}
      <small data-no-i18n>${esc(_sw.followErr)}</small>
      <label class="sw-manual"><input type="checkbox" id="swapManual"${_sw.manual ? ' checked' : ''}> ${esc(tr('', 'Swap this server anyway; I will paste the new bundle into Setup on the foreign server'))}</label></div></div>`;
  $('swapBody').innerHTML = swRoute(t, cur, _sw.sel, 'pick') + follow + `<div class="sw-fams">${fams}</div>`;
  const m = $('swapManual');
  if (m) m.onchange = () => { _sw.manual = m.checked; swFoot(); };
  swFoot();
}

function swFoot() {
  const go = $('swapGo'), cancel = $('swapCancel');
  const picking = _sw && _sw.info && !_sw.job;
  go.classList.toggle('hidden', !picking);
  go.disabled = !(picking && _sw.sel && (_sw.follow === true || (_sw.follow === false && _sw.manual)));
  cancel.textContent = tr('', picking || !_sw || !_sw.job ? 'Cancel' : 'Close');
}

$('swapBody').addEventListener('click', e => {
  const b = e.target.closest('[data-sw]');
  if (!b || b.disabled || !_sw || _sw.job) return;
  _sw.sel = _sw.sel === b.dataset.sw ? '' : b.dataset.sw;
  renderSwapPick();
});
$('swapClose').onclick = closeSwap;
$('swapCancel').onclick = closeSwap;
$('swapGo').onclick = async () => {
  if (!_sw || !_sw.sel) return;
  const go = $('swapGo');
  go.disabled = true;
  try {
    const res = await api('/api/tunnel/swap', { id: _sw.id, carrier: _sw.sel, manual: !!_sw.manual });
    _sw.job = res.job;
    _swJobs[_sw.id] = res.job;
    renderSwapProgress();
    renderCarriers();
    pollSwap(_sw.id);
  } catch (e) {
    toastErr(tr('', 'Could not swap the carrier'), e.message);
    go.disabled = false;
  }
};

const SW_STEPS = {
  foreign: 'Tell the foreign server',
  local: 'Switch this server',
  verify: 'Wait for the tunnel to connect',
  revert: 'Put both servers back',
};
// Steps as the foreign server sees a swap the Iran server runs.
const SW_STEPS_FAR = {
  foreign: 'Switch this server',
  local: 'Switch the Iran server',
};
function renderSwapProgress() {
  const j = _sw.job, t = _sw.info.tunnel, steps0 = _sw.info.via_iran ? Object.assign({}, SW_STEPS, SW_STEPS_FAR) : SW_STEPS;
  const secs = j.took_ms ? (j.took_ms / 1000).toFixed(1) : '';
  const wire = j.state === 'running' ? 'run' : j.state === 'ok' ? 'ok' : j.state === 'manual' ? 'warn' : 'bad';
  const icon = s => s === 'ok' ? '<svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg>'
    : s === 'fail' ? '<svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg>'
    : s === 'run' ? '<span class="ent-spinner"></span>' : s === 'skip' ? '<svg viewBox="0 0 16 16"><path d="M4 8h8"/></svg>' : '';
  const steps = (j.steps || []).map(s => `<li class="sw-step ${esc(s.state)}"><span class="sw-step-ic">${icon(s.state)}</span>
      <div><b>${esc(tr('', steps0[s.key] || s.key))}</b>${s.detail ? `<small data-no-i18n>${esc(s.detail)}</small>` : ''}</div></li>`).join('');
  let res = '';
  if (j.state === 'ok') res = `<div class="sw-result ok">${esc(docTpl('The tunnel is connected on {0}. Took {1} s.', [carrierText(j.to), secs]))}</div>`;
  else if (j.state === 'reverted') res = `<div class="sw-result warn">${esc(docTpl('{0} did not connect, so both servers went back to {1}. The tunnel works as before.', [carrierText(j.to), carrierText(j.from)]))}<small data-no-i18n>${esc(j.error || '')}</small></div>`;
  else if (j.state === 'failed') res = `<div class="sw-result err">${esc(j.error || tr('', 'The swap failed.'))}</div>`;
  else if (j.state === 'manual') res = `<div class="sw-result warn">${esc(docTpl('This server now runs {0}. Paste this bundle into Setup on the foreign server to bring the tunnel back.', [carrierText(j.to)]))}
      ${j.bundle ? `<textarea class="quantum-input sw-bundle" readonly aria-label="${esc(tr('', 'Bundle'))}" data-no-i18n>${esc(j.bundle)}</textarea>
      <button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" id="swapCopyBundle">${esc(tr('', 'Copy Bundle'))}</button>` : ''}</div>`;
  $('swapBody').innerHTML = swRoute(t, j.from, j.to, wire) + `<ol class="sw-steps">${steps}</ol>` + res;
  const cb = $('swapCopyBundle');
  if (cb) cb.onclick = () => (navigator.clipboard ? navigator.clipboard.writeText(j.bundle) : Promise.reject())
    .then(() => toastOk(tr('', 'Bundle copied'), ''))
    .catch(() => toastWarn(tr('', 'Copy failed'), j.bundle));
  swFoot();
}

function pollSwap(id) {
  clearInterval(_swTimer);
  _swTimer = setInterval(async () => {
    let r;
    try { r = await api('/api/tunnel/swap?id=' + id); } catch (_) { return; }
    const j = r && r.job;
    if (!j) return;
    _swJobs[id] = j;
    if (_sw && _sw.id === id && _sw.info) { _sw.job = j; renderSwapProgress(); }
    if (j.state === 'running') return;
    clearInterval(_swTimer);
    _swTimer = null;
    renderCarriers();
    const name = r.tunnel ? (r.tunnel.main ? tr('', 'Main tunnel') : r.tunnel.name) : '';
    if (j.state === 'ok') toastOk(tr('', 'Carrier swapped'), name + ' · ' + carrierText(j.to));
    else if (j.state === 'reverted') toastWarn(tr('', 'Swap undone'), docTpl('{0} did not connect, so both servers went back to {1}.', [carrierText(j.to), carrierText(j.from)]));
    else if (j.state === 'manual') toastWarn(tr('', 'Switched here only'), tr('', 'Paste the new bundle into Setup on the foreign server.'));
    else toastErr(tr('', 'Carrier swap failed'), j.error || '');
    refresh();
    loadTunnelHealth();
  }, 1000);
}

// ---------- Spoof core (cores -> Spoof -> Details) ----------
// An IP-spoofing UDP pipe (ParsaKSH/spoof-tunnel) wrapped with WireGuard. The
// Iran server is "local", the foreign server "remote". Spoof is a TUNNEL
// METHOD, so it lives in the cores drill-down like every other core: the
// state still comes from /api/spoof, and the page is drawn by
// renderCtunPage (renderSpoofCore) — the old sidebar tab is gone.
let _spoof = null;
let _spoofErr = '';
let _spoofTesterTimer = null;
const SPOOF_TRANSPORTS = ['tcp', 'udp', 'icmp', 'icmpv6'];

async function loadSpoof() {
  try {
    _spoof = await api('/api/spoof');
    _spoofErr = '';
  } catch (e) {
    _spoofErr = e.message;
  }
  if (ctunOpen === 'spoof') renderCtunPage();
  loadSpoofTester();
}

// spoofBadgeHTML: the core page's state pill (idle/configured/starting/up).
function spoofBadgeHTML(d) {
  if (!d) return '';
  const h = d.health || {};
  let cls = 'dim', txt = tr('spoof_idle', 'Not configured');
  if (d.enabled && h.core_active && h.wg_active) { cls = 'ok'; txt = tr('', 'Tunnel up'); }
  else if (d.enabled) { cls = 'warn'; txt = tr('', 'Starting…'); }
  else if (d.has_keys || (d.spoof_ips && d.spoof_ips.length)) { cls = 'info'; txt = tr('', 'Configured'); }
  return '<span class="badge ' + cls + '">' + esc(txt) + '</span>';
}

function spoofOpt(sel, cur) {
  return SPOOF_TRANSPORTS.map(t => `<option value="${t}"${t === cur ? ' selected' : ''}>${t.toUpperCase()}</option>`).join('');
}

// the page body under the core hero (role, health, setup form, bundle, tester)
function spoofPageBody() {
  const d = _spoof;
  if (!d) return '<div class="u-grid u-gap-8">' + skel(3) + '</div>';
  const h = d.health || {};
  const notInst = d.installed ? '' : `<div class="sw-result warn">${esc(tr('', 'The spoof core is not installed on this server yet. Install it from the terminal:'))}
      <textarea class="quantum-input sw-bundle" readonly data-no-i18n>quantum spoof install</textarea></div>`;
  const isLocal = d.role === 'local';
  const roleSeg = `<div class="qs-seg u-mb-12" role="group">
      <button type="button" id="spRoleLocal" class="${isLocal ? 'active' : ''}" aria-pressed="${isLocal}">${esc(tr('', 'This is the Iran server'))}</button>
      <button type="button" id="spRoleRemote" class="${!isLocal ? 'active' : ''}" aria-pressed="${!isLocal}">${esc(tr('', 'This is the foreign server'))}</button>
    </div>`;

  // Runtime health strip.
  const dot = (on, label) => `<span class="sp-hdot ${on ? 'on' : 'off'}"></span>${esc(label)}`;
  const health = d.installed ? `<div class="sp-health">
      ${dot(h.core_active, tr('', 'Pipe'))}
      ${dot(h.wg_active, tr('', 'WireGuard'))}
      ${dot(h.peer_ping, tr('', 'Peer reachable'))}
      ${h.handshake ? `<span class="sp-hs" data-no-i18n>${esc(tr('', 'Last handshake'))}: ${esc(h.handshake)}</span>` : ''}
    </div>` : '';

  // Setup form. The foreign server fills most fields by importing the bundle.
  const ips = (d.spoof_ips || []).join('\n');
  const form = `<div class="sp-grid">
      <label class="qs-label" data-i18n-skip>${esc(tr('', "The other server's public IP"))}</label>
      <input class="quantum-input u-ltr u-mono" id="spPeerIP" value="${esc(d.peer_public_ip || '')}" placeholder="198.51.100.10" autocomplete="off">
      <div class="sp-row3">
        <div><label class="qs-label">${esc(tr('', 'Public port'))}</label><input class="quantum-input u-ltr u-mono" id="spListen" value="${esc(String(d.listen_port || 8090))}" inputmode="numeric"></div>
        <div><label class="qs-label">${esc(tr('', 'Recv port'))}</label><input class="quantum-input u-ltr u-mono" id="spRecv" value="${esc(String(d.recv_port || 5001))}" inputmode="numeric"></div>
        <div><label class="qs-label">${esc(tr('', 'Spoof port'))}</label><input class="quantum-input u-ltr u-mono" id="spSpoofPort" value="${esc(String(d.spoof_port || 443))}" inputmode="numeric"></div>
      </div>
      <div class="sp-row2">
        <div><label class="qs-label">${esc(tr('', 'Send transport'))}</label><select class="quantum-input" id="spSend">${spoofOpt(d.send_transport)}</select></div>
        <div><label class="qs-label">${esc(tr('', 'Recv transport'))}</label><select class="quantum-input" id="spRecvT">${spoofOpt(d.recv_transport)}</select></div>
      </div>
      <label class="qs-label">${esc(tr('', 'Spoof source IPs (one per line, from the tester)'))}</label>
      <textarea class="quantum-input u-ltr u-mono sp-ips" id="spIPs" rows="3" placeholder="203.0.113.7">${esc(ips)}</textarea>
      <div class="sp-acts">
        <button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" id="spSaveBtn">${esc(tr('', 'Save'))}</button>
        ${d.enabled
          ? `<button type="button" class="quantum-btn quantum-btn-ghost u-btn-30" id="spDownBtn">${esc(tr('', 'Stop tunnel'))}</button>`
          : ''}
        <button type="button" class="quantum-btn quantum-btn-primary u-btn-30" id="spUpBtn">${esc(d.enabled ? tr('', 'Apply & restart') : tr('', 'Bring tunnel up'))}</button>
      </div>
    </div>`;

  // WireGuard / bundle block, role-dependent.
  let keyBlock;
  if (isLocal) {
    keyBlock = `<div class="sp-sub"><b>${esc(tr('', 'Link to the foreign server'))}</b>
      <p class="qs-hint">${esc(tr('', 'Generate a bundle here and paste it into the Spoof tab on the foreign server. It carries the WireGuard keys for both sides.'))}</p>
      <button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" id="spBundleBtn">${esc(tr('', 'Generate foreign bundle'))}</button>
      <div id="spBundleOut"></div></div>`;
  } else {
    keyBlock = `<div class="sp-sub"><b>${esc(tr('', 'Import the bundle from the Iran server'))}</b>
      <p class="qs-hint">${esc(tr('', 'Paste the bundle generated in the Spoof tab on the Iran server. It fills the peer IP, ports, transports and WireGuard keys.'))}</p>
      <textarea class="quantum-input u-ltr u-mono sp-ips" id="spBundleIn" rows="2" placeholder="spf1_…"></textarea>
      <button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" id="spImportBtn">${esc(tr('', 'Import bundle'))}</button></div>`;
  }

  return notInst + roleSeg + health + form + keyBlock + spoofTesterHTML();
}

// renderSpoofCore paints the whole spoof core page into the drill-down host.
function renderSpoofCore() {
  const host = $('ctunPage');
  if (!host) return;
  if (_spoofErr) { host.innerHTML = stateError(_spoofErr, null, true); return; }
  const ico = '<span class="ctun-hero-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2l7 4v6c0 4-3 7-7 10-4-3-7-6-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg></span>';
  const hero = '<div class="ctun-hero">' + ico +
    '<div class="ctun-hero-tx"><h2 class="tc-title u-fs-16 u-fw-700 u-m-0">' + esc(tr('spoof_title', 'Spoof Tunnel')) + '</h2>' +
    '<span class="ctun-hero-sub">' + esc(tr('', 'Forged source IP over WireGuard — a tunnel method for whitelist firewalls')) + '</span></div>' +
    '<span class="u-flex-1"></span>' + spoofBadgeHTML(_spoof) +
    '<button type="button" class="quantum-btn quantum-btn-secondary" data-ctun-back>' + esc(tr('', 'Back to cores')) + '</button></div>';
  // the long explanation lives under the hero, not inside it (a long sub-line
  // wrapped the whole title onto its own row)
  const intro = '<p class="qs-hint sp-intro">' + esc(tr('spoof_sub', 'A tunnel that forges its source IP on both servers to cross whitelist-based Layer-3 firewalls, wrapped with WireGuard for a real encrypted link. Test which spoof IPs get through first, then bring the tunnel up.')) + '</p>';
  host.innerHTML = hero + intro + spoofPageBody();
  spoofWire();
  renderSpoofTester();
}

function spoofWire() {
  const d = _spoof;
  const setRole = role => spoofPost({ action: 'save', role });
  if ($('spRoleLocal')) $('spRoleLocal').onclick = () => { if (d.role !== 'local') setRole('local'); };
  if ($('spRoleRemote')) $('spRoleRemote').onclick = () => { if (d.role !== 'remote') setRole('remote'); };
  if ($('spSaveBtn')) $('spSaveBtn').onclick = () => spoofPost(spoofFormReq('save'));
  if ($('spUpBtn')) $('spUpBtn').onclick = () => spoofPost(spoofFormReq('up'), true);
  if ($('spDownBtn')) $('spDownBtn').onclick = () => spoofPost({ action: 'down' });
  if ($('spBundleBtn')) $('spBundleBtn').onclick = spoofGenBundle;
  if ($('spImportBtn')) $('spImportBtn').onclick = spoofImport;
  spoofTesterWire();
}

// spoofFormReq reads the form into a request of the given action.
function spoofFormReq(action) {
  const num = id => { const v = parseInt(($(id) || {}).value, 10); return isNaN(v) ? 0 : v; };
  const ips = (($('spIPs') || {}).value || '').split('\n').map(s => s.trim()).filter(Boolean);
  return {
    action,
    peer_public_ip: ($('spPeerIP') || {}).value || '',
    listen_port: num('spListen'), recv_port: num('spRecv'), spoof_port: num('spSpoofPort'),
    send_transport: ($('spSend') || {}).value, recv_transport: ($('spRecvT') || {}).value,
    spoof_ips: ips,
  };
}

async function spoofPost(req, isUp) {
  const btns = ['spSaveBtn', 'spUpBtn', 'spDownBtn'].map($).filter(Boolean);
  btns.forEach(b => b.disabled = true);
  try {
    const r = await api('/api/spoof', req);
    _spoof = r.spoof || _spoof;
    if (r.detail) toastOk(tr('', 'Spoof Tunnel'), r.detail);
    else if (req.action === 'save') toastOk(tr('', 'Saved'), '');
    await loadSpoof();
  } catch (e) {
    toastErr(tr('', 'Spoof Tunnel'), e.message);
    btns.forEach(b => b.disabled = false);
  }
}

async function spoofGenBundle() {
  const btn = $('spBundleBtn');
  btn.disabled = true;
  try {
    const r = await api('/api/spoof', spoofFormReq('bundle'));
    _spoof = r.spoof || _spoof;
    $('spBundleOut').innerHTML = `<textarea class="quantum-input sw-bundle" readonly data-no-i18n>${esc(r.bundle)}</textarea>
      <button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" id="spCopyBundle">${esc(tr('', 'Copy Bundle'))}</button>`;
    $('spCopyBundle').onclick = () => (navigator.clipboard ? navigator.clipboard.writeText(r.bundle) : Promise.reject())
      .then(() => toastOk(tr('', 'Bundle copied'), '')).catch(() => toastWarn(tr('', 'Copy failed'), r.bundle));
  } catch (e) {
    toastErr(tr('', 'Could not generate the bundle'), e.message);
  } finally {
    btn.disabled = false;
  }
}

async function spoofImport() {
  const bundle = ($('spBundleIn') || {}).value || '';
  if (!bundle.trim()) { toastWarn(tr('', 'Paste a bundle first'), ''); return; }
  const btn = $('spImportBtn');
  btn.disabled = true;
  try {
    await api('/api/spoof', { action: 'import', bundle });
    toastOk(tr('', 'Bundle imported'), tr('', 'Now run the tester and bring the tunnel up.'));
    await loadSpoof();
  } catch (e) {
    toastErr(tr('', 'Could not import the bundle'), e.message);
    btn.disabled = false;
  }
}

// ---- Spoof IP tester ----
function spoofTesterHTML() {
  return `<div class="sp-sub sp-tester"><b>${esc(tr('', 'Spoof IP tester'))}</b>
    <p class="qs-hint">${esc(tr('', 'Finds which source IPs the firewall lets through. Run the receiver on one server and the sender on the other, then swap. Passing IPs become that server\'s spoof list.'))}</p>
    <div class="sp-row2">
      <div><label class="qs-label">${esc(tr('', 'Mode'))}</label><select class="quantum-input" id="stMode"><option value="receiver">${esc(tr('', 'Receiver'))}</option><option value="sender">${esc(tr('', 'Sender'))}</option></select></div>
      <div><label class="qs-label">${esc(tr('', 'Protocol'))}</label><select class="quantum-input" id="stProto"><option value="icmp">ICMP</option><option value="tcp">TCP</option></select></div>
    </div>
    <div class="sp-row3">
      <div><label class="qs-label">${esc(tr('', 'Timeout (s)'))}</label><input class="quantum-input u-ltr u-mono" id="stTimeout" value="30" inputmode="numeric"></div>
      <div><label class="qs-label">${esc(tr('', 'Packets/IP'))}</label><input class="quantum-input u-ltr u-mono" id="stCount" value="10" inputmode="numeric"></div>
      <div><label class="qs-label">${esc(tr('', 'Max loss %'))}</label><input class="quantum-input u-ltr u-mono" id="stLoss" value="20" inputmode="numeric"></div>
    </div>
    <div id="stSenderRow" class="hidden"><label class="qs-label">${esc(tr('', 'Destination IP (the receiver server)'))}</label><input class="quantum-input u-ltr u-mono" id="stDst" placeholder="198.51.100.10"></div>
    <label class="qs-label">${esc(tr('', 'Source IPs / ranges / CIDRs (one per line)'))}</label>
    <textarea class="quantum-input u-ltr u-mono sp-ips" id="stSources" rows="3" placeholder="203.0.113.0/24"></textarea>
    <div class="sp-acts">
      <button type="button" class="quantum-btn quantum-btn-primary u-btn-30" id="stStart">${esc(tr('', 'Start test'))}</button>
      <button type="button" class="quantum-btn quantum-btn-ghost u-btn-30 hidden" id="stStop">${esc(tr('', 'Stop'))}</button>
    </div>
    <div id="stResult"></div></div>`;
}

function spoofTesterWire() {
  const mode = $('stMode');
  if (mode) mode.onchange = () => { const s = $('stSenderRow'); if (s) s.classList.toggle('hidden', mode.value !== 'sender'); };
  if ($('stStart')) $('stStart').onclick = spoofTesterStart;
  if ($('stStop')) $('stStop').onclick = () => api('/api/spoof/tester', { action: 'stop' }).then(loadSpoofTester).catch(() => {});
}

async function spoofTesterStart() {
  const num = (id, dflt) => { const v = parseInt(($(id) || {}).value, 10); return isNaN(v) ? dflt : v; };
  const sources = (($('stSources') || {}).value || '').split('\n').map(s => s.trim()).filter(Boolean);
  const req = {
    action: 'start', mode: ($('stMode') || {}).value, protocol: ($('stProto') || {}).value,
    sources, dst_ip: ($('stDst') || {}).value || '',
    timeout: num('stTimeout', 30), packet_count: num('stCount', 10), max_loss: num('stLoss', 20),
  };
  try {
    await api('/api/spoof/tester', req);
    loadSpoofTester();
  } catch (e) {
    toastErr(tr('', 'Could not start the tester'), e.message);
  }
}

async function loadSpoofTester() {
  clearInterval(_spoofTesterTimer);
  let t;
  try { t = await api('/api/spoof/tester'); } catch (_) { return; }
  _spoof && (_spoof._tester = t);
  renderSpoofTester(t);
  if (t.status === 'running') {
    _spoofTesterTimer = setInterval(async () => {
      let s;
      try { s = await api('/api/spoof/tester'); } catch (_) { return; }
      _spoof && (_spoof._tester = s);
      renderSpoofTester(s);
      if (s.status !== 'running') clearInterval(_spoofTesterTimer);
    }, 1500);
  }
}

function renderSpoofTester(t) {
  t = t || (_spoof && _spoof._tester) || (_spoof && _spoof.tester);
  const box = $('stResult');
  if (!box || !t) return;
  const start = $('stStart'), stop = $('stStop');
  if (start) start.disabled = t.status === 'running';
  if (stop) stop.classList.toggle('hidden', t.status !== 'running');
  if (t.status === 'running') {
    box.innerHTML = `<div class="sp-trun"><span class="ent-spinner"></span> ${esc(tr('', 'Testing…'))} <b data-no-i18n>${t.progress || 0}%</b></div>`;
    return;
  }
  if (t.status === 'error') { box.innerHTML = `<div class="sw-result err">${esc(t.error || tr('', 'The test failed.'))}</div>`; return; }
  if (t.status === 'stopped') { box.innerHTML = `<div class="sw-result warn">${esc(tr('', 'Test stopped. The tester reports its results only when the timeout ends.'))}</div>`; return; }
  if (t.status === 'done' && t.mode === 'sender') { box.innerHTML = `<div class="sw-result ok">${esc(tr('', 'Packets sent. The results are on the receiver server.'))}</div>`; return; }
  const passed = t.passed || [];
  if (t.status === 'done' && !passed.length) { box.innerHTML = `<div class="sw-result warn">${esc(tr('', 'No IPs passed. Try more sources or a higher loss threshold.'))}</div>`; return; }
  if (!passed.length) { box.innerHTML = ''; return; }
  const rows = passed.map(p => `<tr><td class="u-mono" data-no-i18n>${esc(p.ip)}</td><td class="u-mono" data-no-i18n>${p.received}/${p.sent}</td><td class="u-mono" data-no-i18n>${p.loss_pct.toFixed(1)}%</td></tr>`).join('');
  box.innerHTML = `<div class="sw-result ok">${esc(docTpl('{0} usable spoof IPs found.', [String(passed.length)]))}</div>
    <table class="sp-ttable"><thead><tr><th>${esc(tr('', 'IP'))}</th><th>${esc(tr('', 'Received'))}</th><th>${esc(tr('', 'Loss'))}</th></tr></thead><tbody>${rows}</tbody></table>
    <button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" id="stUse">${esc(tr('', 'Use these as my spoof IPs'))}</button>`;
  if ($('stUse')) $('stUse').onclick = () => {
    const el = $('spIPs');
    if (el) { el.value = passed.map(p => p.ip).join('\n'); toastOk(tr('', 'Spoof IPs filled'), tr('', 'Save or bring the tunnel up to apply.')); }
  };
}

// ---------- Xray Tunnel (tab-xray) ----------
// A port forward over Xray-core: direct (Iran dials the foreign server) or
// reverse (the foreign server dials Iran). The Iran server makes a link with
// the wizard and hands the foreign server a bundle (xr1_...). The links list
// refreshes every few seconds; the wizard is drawn only on its own actions,
// so a refresh never loses what was typed.
let _xray = null;
let _xrTimer = null;
let _xrWiz = null;     // the open wizard: {step, id, mode, preset, profile, ...}
let _xrCheckT = null;  // debounce of the wizard's port check
let _xrCheck = null;   // its last answer
// the HTTPS ports Cloudflare proxies (the server checks the same list)
const XR_CDN_PORTS = [443, 2053, 2083, 2087, 2096, 8443];
const ICO_CLOUD = '<svg viewBox="0 0 24 24"><path d="M7 18h10.5a4 4 0 0 0 .4-7.98A6 6 0 0 0 6.2 9.4 4.3 4.3 0 0 0 7 18z"/></svg>';
const XR_STEPS = [['core', 'Xray-core'], ['ports', 'Ports are free'], ['config', 'Xray accepts the config'], ['service', 'Service running'], ['link', 'Link works']];
// meter: speed, stealth, stability (out of 5)
const XR_PRESETS = {
  reality: { name: 'Reality', wire: 'VLESS · RAW · Reality · Vision', meter: [5, 4, 4], hint: 'The fastest. On the wire it looks like a visit to a normal HTTPS site.' },
  xhttp: { name: 'XHTTP', wire: 'VLESS · XHTTP · Reality', meter: [4, 5, 4], hint: 'Ordinary HTTP requests instead of one long stream: for when plain Reality gets cut.' },
  grpc: { name: 'gRPC', wire: 'VLESS · gRPC · Reality', meter: [4, 4, 3], hint: 'Many streams over one connection, like an app talking to its API.' },
  kcp: { name: 'mKCP', wire: 'VLESS · mKCP · UDP', meter: [3, 2, 3], hint: 'Over UDP, encrypted by mKCP: for when TCP is throttled.' },
  cdn: { name: 'CDN', wire: 'VLESS · XHTTP · TLS · Cloudflare', meter: [3, 5, 5], hint: 'Through Cloudflare: a censor sees only a Cloudflare site, and a blocked server IP stays reachable. Needs a domain on Cloudflare.' },
};
const ICO_USERS = '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/></svg>';
const ICO_APP = '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>';
const ICO_INFO = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>';
const xrArrow = cls => `<svg class="${cls}" viewBox="0 0 56 10" aria-hidden="true"><path class="xr-dash" d="M2 5h46"/><path d="M44 1l6 4-6 4"/></svg>`;

async function loadXray(quiet) {
  if (!$('xrayLinks')) return;
  try {
    _xray = await api('/api/xray');
  } catch (e) {
    if (!quiet) $('xrayLinks').innerHTML = stateError(e.message, null, true);
    return;
  }
  renderXray();
  xrArm();
}

// xrShown: the Xray tab is open, or the Tunnel tab with Xray links on it.
function xrShown() {
  const x = $('tab-xray'), t = $('tab-tunnel');
  return (x && !x.hidden) || (t && !t.hidden && !!(_xray && (_xray.links || []).length));
}

// xrArm refreshes every 4 s (2 s while the core installs) while the links are on screen.
function xrArm() {
  clearTimeout(_xrTimer);
  if (!xrShown()) return;
  _xrTimer = setTimeout(() => {
    if (xrShown() && !document.hidden) loadXray(true); else xrArm();
  },_xray && _xray.install && _xray.install.running ? 2000 : 4000);
}

function renderXray() {
  const d = _xray;
  const links = d.links || [];
  // the foreign end of a direct link only listens: "ready" is its good state
  const up = links.filter(l => !l.disabled && l.health && (l.health.link === 'up' || l.health.link === 'listening')).length;
  const b = $('xrayBadge');
  if (b) {
    let cls = 'dim', txt = tr('xray_idle', 'No tunnel yet');
    if (links.length && up === links.length) { cls = 'ok'; txt = links.length === 1 ? tr('', 'Tunnel up') : up + ' ' + tr('', 'links up'); }
    else if (links.length) { cls = 'warn'; txt = up + '/' + links.length + ' ' + tr('', 'links up'); }
    b.className = 'badge ' + cls;
    b.textContent = txt;
  }
  $('xrayTop').innerHTML = xrTopHTML(d);
  // A link's open bundle or bring-up steps survive the refresh.
  const keep = {};
  document.querySelectorAll('#xrayLinks [id^="xrOut"]').forEach(o => { if (o.innerHTML) keep[o.id] = [o.innerHTML, o.dataset.bundle]; });
  $('xrayLinks').innerHTML = links.length ? `<div class="xr-stack">${links.map(l => xrLinkCard(l)).join('')}</div>` : '';
  Object.keys(keep).forEach(id => {
    const o = $(id);
    if (!o) return;
    o.innerHTML = keep[id][0];
    if (keep[id][1]) o.dataset.bundle = keep[id][1];
  });
  if ($('tunXrayCards')) $('tunXrayCards').innerHTML = links.map(l => xrLinkCard(l, true)).join('');
  if (!_xrWiz) $('xrayWizard').innerHTML = xrStartHTML(links.length > 0);
}

// xrTopHTML: the core (install or its progress) and the Xray panels next door.
function xrTopHTML(d) {
  const parts = [];
  const ins = d.install || {};
  if (!d.installed) {
    const log = ins.log ? `<pre class="xr-log" data-no-i18n>${esc(ins.log.split('\n').slice(-12).join('\n'))}</pre>` : '';
    parts.push(`<div class="xr-note ${ins.done && !ins.ok ? 'warn' : 'info'}">${ICO_INFO}<div class="xr-note-body">
      <b>${esc(tr('', ins.running ? 'Installing Xray-core…' : 'Xray-core is not installed on this server yet'))}</b>
      <span>${esc(tr('', 'The tunnel uses its own copy of Xray-core (the official release, checked by its checksum) in its own folder. An Xray panel on this server keeps its own.'))}</span>
      ${ins.done && !ins.ok ? `<span class="xr-bad">${esc(tr('', 'The install failed. The log is below; the server may not reach GitHub or its mirrors.'))}</span>` : ''}
      ${log}
      <div class="xr-bar"><button type="button" class="quantum-btn quantum-btn-primary u-btn-30" onclick="xrInstall()" ${ins.running ? 'disabled' : ''}>${esc(tr('', ins.running ? 'Installing…' : 'Install Xray-core'))}</button></div>
    </div></div>`);
  }
  const panels = d.panels || [];
  if (panels.length) {
    parts.push(`<div class="xr-note info">${ICO_INFO}<div class="xr-note-body">
      <b>${esc(tr('', 'Found on this server:'))} <span data-no-i18n>${esc(panels.map(p => p.name).join(', '))}</span></b>
      <span>${esc(tr('', 'No conflict: the tunnel runs its own Xray-core under its own services (quantum-xray-N) and never touches their files, services or ports. A port they use is refused with its owner named, and a free one is suggested.'))}</span>
    </div></div>`);
  }
  return parts.length ? `<div class="xr-stack">${parts.join('')}</div>` : '';
}

function xrStartHTML(hasLinks) {
  return `<div class="xr-bar">
    <button type="button" class="quantum-btn quantum-btn-primary" onclick="xrWizOpen()">${esc(tr('', hasLinks ? 'Add a tunnel' : 'Create a tunnel (on the Iran server)'))}</button>
    <button type="button" class="quantum-btn quantum-btn-secondary" onclick="xrImportOpen()">${esc(tr('', 'Paste a bundle (on the foreign server)'))}</button>
  </div>`;
}

// ---- a link: its live scene and actions ----

function xrLane(cls, bps, live) {
  if (!live) return '';
  const d = flowDur(bps);
  if (!d) return `<i class="tv-lane ${cls} idle"></i>`;
  const ph = -((Date.now() / 1000) % d);
  return `<i class="tv-lane ${cls}" style="--d:${d}s;--p:${ph.toFixed(2)}s"><b></b><b></b><b></b><b></b></i>`;
}

// xrWire is the short line between the users (or the service) and a server.
const xrWire = live => `<i class="xr-wire${live ? ' live' : ''}"></i>`;

// xrScene draws users -> Iran == tunnel == foreign -> service. o: {state:
// ok|warn|down|off, mode, here: iran|foreign, iranSub, forSub, up, dn (bytes/s
// Iran->foreign and back, null when unknown), tags, meta, ports}
function xrScene(o) {
  const live = o.state !== 'down' && o.state !== 'off';
  const busy = live && ((o.up || 0) >= 1024 || (o.dn || 0) >= 1024);
  const rev = o.mode === 'reverse';
  const here = esc(tr('', 'this server'));
  const node = (side, ico, far, sub) => `<div class="tv-node"><span class="tv-ico${far ? ' far' : ''}">${ico}</span>
      <b>${esc(tr('', side === 'iran' ? 'Iran' : 'Foreign'))}</b><small data-no-i18n>${esc(sub || '')}</small>${o.here === side ? `<em>${here}</em>` : ''}</div>`;
  return `<div class="tv xr-scene ${live ? 'tv-on' : 'tv-off'}${o.state === 'warn' ? ' tv-warn' : ''}${o.state === 'off' ? ' xr-paused' : ''}">
    <div class="xr-end"><span class="tv-ico">${ICO_USERS}</span>${esc(tr('', 'Users'))}</div>
    ${xrWire(busy)}
    ${node('iran', ICO_SRV, false, o.iranSub)}
    <div class="tv-link">
      <div class="xr-dial${rev ? ' rev' : ''}">${xrArrow('')}<span>${esc(tr('', rev ? 'the foreign server dials Iran' : 'Iran dials the foreign server'))}</span></div>
      <div class="tv-tag">${(o.tags || []).filter(t => t && t[0]).map(t => `<span class="${t[1] || ''}" ${t[2] ? '' : 'data-no-i18n'}>${esc(t[0])}</span>`).join('')}</div>
      <div class="xr-pipe"><div class="tv-pipe" role="img" aria-label="${esc(tr('', live ? 'Tunnel connected' : 'Tunnel down'))}">
        ${xrLane('tv-u', o.up, live)}${xrLane('tv-d', o.dn, live)}
        ${live ? '' : '<span class="tv-break" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M3 3l6 6M9 3l-6 6"/></svg></span>'}
      </div>${o.cdn ? `<span class="xr-cdn" role="img" aria-label="Cloudflare" title="Cloudflare">${ICO_CLOUD}</span>` : ''}</div>
      <div class="tv-meta">${(o.meta || []).join('')}</div>
    </div>
    ${node('foreign', ICO_GLOBE, true, o.forSub)}
    ${xrWire(busy)}
    <div class="xr-end"><span class="tv-ico">${ICO_APP}</span>${esc(tr('', 'Service'))}<small class="u-mono" data-no-i18n>127.0.0.1</small></div>
  </div>`;
}

// xrTags: what the link is, and what a censor sees on the wire.
function xrTags(p) {
  const tags = [];
  const wire = ['VLESS', { raw: 'RAW', xhttp: 'XHTTP', grpc: 'gRPC', ws: 'WS', httpupgrade: 'HTTPUpgrade', kcp: 'mKCP' }[p.transport] || p.transport];
  if (p.security === 'reality') wire.push('Reality'); else if (p.security === 'tls') wire.push('TLS');
  if (p.vision) wire.push('Vision');
  tags.push([wire.join(' · '), 'eng']);
  if (p.cdn && p.sni) tags.push([tr('', 'through Cloudflare as') + ' ' + p.sni, 'mask', true]);
  else if (p.security !== 'none' && p.sni) tags.push([tr('', 'looks like') + ' ' + p.sni, 'mask', true]);
  else if (p.transport === 'kcp') tags.push([tr('', 'encrypted UDP'), 'mask', true]);
  return tags;
}

function xrLinkCard(l, compact) {
  const h = l.health || {};
  const iran = l.side === 'iran';
  const link = l.disabled ? 'off' : (h.link || 'checking');
  const state = link === 'up' ? 'ok' : (link === 'listening' || link === 'checking') ? 'warn' : link === 'off' ? 'off' : 'down';
  const r = linkRate('xray-' + l.id, l.rx, l.tx, _xray.counters_at);
  // rx/tx are this server's: on Iran rx comes from the foreign server.
  const up = r ? (iran ? r.up : r.dn) : null, dn = r ? (iran ? r.dn : r.up) : null;
  const meta = [];
  if (h.ping_ms > 0) meta.push(`<span class="tv-lat" data-no-i18n>${esc(tr('', 'ping'))} ${h.ping_ms.toFixed(h.ping_ms < 10 ? 1 : 0)} ms</span>`);
  if (state !== 'down' && state !== 'off' && r) meta.push(`<span class="tv-dn">↓ ${esc(fmtRate(dn))}</span><span class="tv-up">↑ ${esc(fmtRate(up))}</span>`);
  if (state === 'down') meta.push(`<span class="tv-err">${esc(tr('', 'No connection'))}</span>`);
  if (link === 'listening') meta.push(`<span>${esc(tr('', 'the Iran server checks this link'))}${h.conns ? ' · ' + h.conns + ' ' + esc(tr('', 'connections')) : ''}</span>`);
  // the tunnel port sits on the server that listens: foreign (direct) or Iran (reverse)
  const rev = l.mode === 'reverse', tp = ' :' + l.tunnel_port;
  const iranAddr = iran ? (_xray.public_ip || '') : (l.remote || ''), forAddr = iran ? (l.remote || '') : '';
  const scene = xrScene({
    state, mode: l.mode, here: l.side, up, dn, meta, tags: xrTags(l.profile || {}), cdn: !!(l.profile || {}).cdn,
    iranSub: iranAddr + (rev ? tp : ''), forSub: forAddr + (rev ? '' : tp),
  });
  const badge = { ok: ['ok', 'Connected'], warn: ['warn', link === 'listening' ? 'Ready' : 'Checking…'], down: ['err', 'No connection'], off: ['dim', 'Stopped'] }[state];
  const ports = (l.ports || []).map(p => `<span class="tv-port" data-no-i18n>${p}</span>`).join('');
  const err = (state === 'down' && h.error) ? `<div class="xr-err" data-no-i18n>${esc(tr('', h.error))}</div>` : '';
  const head = `<b data-no-i18n>${esc(l.name || (tr('', 'Link') + ' ' + l.id))}</b>
      <span class="badge ${badge[0]}"><span class="dot"></span>${esc(tr('', badge[1]))}</span>
      <small>Xray · ${esc(tr('', l.mode === 'reverse' ? 'Reverse' : 'Direct'))} · ${esc(tr('', iran ? 'Iran end' : 'foreign end'))}</small>
      <span class="xr-grow"></span>`;
  // the Tunnel tab's copy: the picture, and the way to the full card
  if (compact) {
    return `<div class="xr-link">
    <div class="xr-link-h">${head}
      <button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" onclick="gotoXrayLink(${l.id})">${esc(tr('', 'Open in the Xray tab'))}</button></div>
    ${scene}${err}</div>`;
  }
  return `<div class="xr-link" id="xrLink${l.id}">
    <div class="xr-link-h">
      ${head}
      ${iran ? `<button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" onclick="xrShowBundle(${l.id})">${esc(tr('', 'Bundle'))}</button>
        <button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" onclick="xrWizEdit(${l.id})">${esc(tr('', 'Edit'))}</button>` : ''}
      ${l.disabled
        ? `<button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" onclick="xrAct('start', ${l.id})">${esc(tr('', 'Start'))}</button>`
        : `<button type="button" class="quantum-btn quantum-btn-ghost u-btn-30" onclick="xrAct('apply', ${l.id})">${esc(tr('', 'Restart'))}</button>
           <button type="button" class="quantum-btn quantum-btn-ghost u-btn-30" onclick="xrAct('stop', ${l.id})">${esc(tr('', 'Stop'))}</button>`}
      <button type="button" class="quantum-btn quantum-btn-ghost u-btn-30" onclick="xrRemove(${l.id})">${esc(tr('', 'Remove'))}</button>
    </div>
    ${scene}
    <div class="tv-ports"><span class="tv-ports-k">${esc(tr('', 'Forwarded'))}</span>${ports}${l.udp ? '<span class="tv-port more">+UDP</span>' : ''}</div>
    ${err}
    ${iran ? '' : `<div class="qs-hint">${esc(tr('', 'Its settings come from the Iran server: change them there and paste the new bundle here.'))}</div>`}
    <div id="xrOut${l.id}"></div>
  </div>`;
}

async function xrInstall() {
  try {
    await api('/api/xray', { action: 'install' });
    toastOk(tr('', 'Installing Xray-core'), tr('', 'This takes a minute; the tab shows its progress.'));
  } catch (e) { toastErr(tr('', 'Install failed'), e.message); }
  loadXray(true);
}

async function xrAct(action, id) {
  // looked up each time: the 4 s refresh may have redrawn the card meanwhile
  const out = () => $('xrOut' + id);
  const put = html => { const o = out(); if (o) { o.innerHTML = html; delete o.dataset.bundle; } };
  put(action === 'stop' ? '' : xrRunHTML({}));
  try {
    const r = await api('/api/xray', { action, id });
    if (r.steps) await xrRunPlay('xrOut' + id, r);
    else put('');
    if (r.status === 'error') toastErr(tr('', 'The link did not come up'), r.error || '');
  } catch (e) {
    put(`<div class="xr-err">${esc(e.message)}</div>`);
  }
  xrayHealthSoon();
}

// xrayHealthSoon: refresh shortly (the server checks health in the background).
function xrayHealthSoon() { setTimeout(() => loadXray(true), 1200); }

async function xrRemove(id) {
  const l = ((_xray && _xray.links) || []).find(x => x.id === id) || {};
  if (!await entConfirm(tr('', 'Remove this Xray link?'), tr('', 'Its service and config are deleted on this server. Remove it on the other server too.'), tr('', 'Remove'))) return;
  try {
    await api('/api/xray', { action: 'remove', id });
    toastOk(tr('', 'Link removed'), l.name || '');
  } catch (e) { toastErr(tr('', 'Remove failed'), e.message); }
  loadXray(true);
}

async function xrShowBundle(id) {
  const out = $('xrOut' + id);
  if (!out) return;
  if (out.dataset.bundle) { out.innerHTML = ''; delete out.dataset.bundle; return; }
  try {
    const r = await api('/api/xray', { action: 'bundle', id });
    out.dataset.bundle = '1';
    out.innerHTML = xrBundleHTML(r.bundle, 'xrB' + id);
  } catch (e) { out.innerHTML = `<div class="xr-err">${esc(e.message)}</div>`; }
}

function xrBundleHTML(bundle, id) {
  return `<div class="xr-sub">
    <label class="qs-label" for="${id}">${esc(tr('', 'Bundle for the foreign server'))}</label>
    <textarea class="quantum-input xr-bundle" id="${id}" readonly data-no-i18n>${esc(bundle)}</textarea>
    <div class="xr-bar"><button type="button" class="quantum-btn quantum-btn-primary u-btn-30" onclick="xrCopy('${id}')">${esc(tr('', 'Copy bundle'))}</button>
      <span class="qs-hint">${esc(tr('', 'On the foreign server: Xray tab, Paste a bundle. It carries the link\'s keys, so keep it private.'))}</span></div>
  </div>`;
}

function xrCopy(id) { const t = $(id); if (t) copyTextSafe(t.value, tr('', 'Copied'), tr('', 'Paste it in the Xray tab on the foreign server.')); }

// ---- bringing a link up, step by step ----

// xrRunHTML: the steps. res {} = the server is working (first step
// spinning); shown = how many of res.steps to show (the next one spins).
function xrRunHTML(res, shown) {
  const steps = (res && res.steps) || [];
  const n = shown == null ? steps.length : shown;
  const spin = res && (shown != null ? shown < steps.length : !steps.length) ? n : -1;
  return `<ol class="xr-run">${XR_STEPS.map(([k, label], i) => {
    const s = i < n ? steps.find(x => x.key === k) : null;
    const cls = s ? (s.ok ? 'ok' : s.wait ? 'wait' : 'bad') : i === spin ? 'go' : '';
    const detail = s && s.detail ? `<small data-no-i18n>${esc(tr('', s.detail))}</small>` : '';
    return `<li class="${cls}"><i></i><span>${esc(tr('', label))}${detail}</span></li>`;
  }).join('')}</ol>`;
}

// xrRunPlay shows a result's steps one after another, as the server went,
// in the element with id boxId (found again each step: it may be redrawn).
async function xrRunPlay(boxId, res) {
  const n = (res.steps || []).length;
  for (let i = 0; i <= n; i++) {
    const box = $(boxId);
    if (!box) return;
    box.innerHTML = xrRunHTML(res, i);
    if (i < n) await new Promise(r => setTimeout(r, 260));
  }
}

// ---- the wizard (Iran server) ----

function xrPresetOf(name) {
  const defs = (_xray && _xray.preset_defs) || {};
  return JSON.parse(JSON.stringify(defs[name] || defs.reality || { transport: 'raw', security: 'reality', vision: true }));
}

function xrWizOpen() {
  _xrCheck = null;
  _xrWiz = { step: 1, mode: 'direct', preset: 'reality', profile: xrPresetOf('reality'), remote: '', ports: '', udp: false,
    tunnel_port: 443, name: '', public_ip: (_xray && _xray.public_ip) || '', expert: '' };
  xrWizRender();
}

function xrWizEdit(id) {
  const l = ((_xray && _xray.links) || []).find(x => x.id === id);
  if (!l) return;
  _xrCheck = null;
  _xrWiz = { step: 2, id, mode: l.mode, preset: (l.profile && l.profile.preset) || '', profile: JSON.parse(JSON.stringify(l.profile || {})),
    remote: l.remote || '', ports: (l.ports || []).join(', '), udp: !!l.udp, tunnel_port: l.tunnel_port, name: l.name || '',
    public_ip: (_xray && _xray.public_ip) || '', listen: l.listen || '', expert: l.expert ? JSON.stringify(l.expert, null, 2) : '' };
  xrWizRender();
  const w = $('xrayWizard');
  if (w && w.scrollIntoView) w.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function xrWizClose() { _xrWiz = null; $('xrayWizard').innerHTML = ''; loadXray(true); }

function xrWizRender() {
  const w = _xrWiz;
  const titles = ['Direction', 'Settings', 'Review', 'Connect'];
  const nav = `<ol class="xr-wiz-nav">${titles.map((t, i) => `<li class="${i + 1 === w.step ? 'on' : i + 1 < w.step ? 'done' : ''}">${esc(tr('', t))}</li>`).join('')}</ol>`;
  const body = [null, xrWizStep1, xrWizStep2, xrWizStep3, xrWizStep4][w.step]();
  $('xrayWizard').innerHTML = `<div class="xr-wiz">
    <div class="xr-wiz-h"><b>${esc(tr('', w.id ? 'Edit link' : 'New Xray tunnel'))}</b>
      <button type="button" class="quantum-btn quantum-btn-ghost u-btn-30" onclick="xrWizClose()">${esc(tr('', w.step === 4 ? 'Done' : 'Cancel'))}</button></div>
    ${nav}${body}</div>`;
  if (w.step === 2) xrWizCheckSoon();
}

function xrWizGo(step) {
  if (_xrWiz.step === 2) {
    xrWizRead();
    if (step > 2) {
      const msg = xrWizProblem();
      if (msg) { toastErr(tr('', 'Check the settings'), msg); return; }
    }
  }
  _xrWiz.step = step;
  xrWizRender();
}

// Step 1: who dials whom.
function xrWizStep1() {
  const w = _xrWiz;
  const card = (mode, title, why, tag) => `<button type="button" class="xr-choice${w.mode === mode ? ' on' : ''}" onclick="xrWizMode('${mode}')" aria-pressed="${w.mode === mode}">
      ${tag ? `<span class="xr-tagline">${esc(tr('', tag))}</span>` : ''}
      <b>${esc(tr('', title))}</b>
      <span class="xr-mini${mode === 'reverse' ? ' rev' : ''}"><span class="tv-ico">${ICO_SRV}</span>${esc(tr('', 'Iran'))}${xrArrow('xr-arrow')}${esc(tr('', 'Foreign'))}<span class="tv-ico far">${ICO_GLOBE}</span></span>
      <small>${esc(tr('', why))}</small>
    </button>`;
  return `<div class="xr-choices">
      ${card('direct', 'Direct', 'The Iran server connects to the foreign server. The usual choice.', 'Recommended')}
      ${card('reverse', 'Reverse', 'The foreign server connects to the Iran server. Use it when the Iran server cannot reach the foreign one, or its connections out get cut.', '')}
    </div>
    <div class="xr-wiz-foot"><span></span><button type="button" class="quantum-btn quantum-btn-primary" onclick="xrWizGo(2)">${esc(tr('', 'Next'))}</button></div>`;
}

function xrWizMode(mode) {
  _xrWiz.mode = mode;
  // XHTTP suits a link the foreign server keeps open to Iran
  if (!_xrWiz.id && mode === 'reverse' && _xrWiz.preset === 'reality') xrWizPresetSet('xhttp');
  if (!_xrWiz.id && mode === 'direct' && _xrWiz.preset === 'xhttp') xrWizPresetSet('reality');
  xrWizRender();
}

function xrWizPresetSet(name) {
  // a disguise site carries over between Reality presets only (not a CDN domain)
  const old = _xrWiz.profile || {};
  _xrWiz.preset = name;
  _xrWiz.profile = xrPresetOf(name);
  if (_xrWiz.profile.security === 'reality' && old.security === 'reality') _xrWiz.profile.sni = old.sni || '';
  if (_xrWiz.profile.cdn && !XR_CDN_PORTS.includes(_xrWiz.tunnel_port)) _xrWiz.tunnel_port = 443;
}

// xrWizRefresh redraws the settings after a choice that changes which fields apply.
function xrWizRefresh() {
  xrWizRead();
  _xrWiz.advOpen = true;
  if (_xrWiz.profile.cdn && !XR_CDN_PORTS.includes(_xrWiz.tunnel_port)) _xrWiz.tunnel_port = 443;
  xrWizRender();
}

function xrWizPreset(name) { xrWizRead(); xrWizPresetSet(name); xrWizRender(); }

// Step 2: the profile, the servers and the ports.
function xrWizStep2() {
  const w = _xrWiz, p = w.profile || {};
  const rev = w.mode === 'reverse';
  const meter = (label, n) => `<span>${esc(tr('', label))}</span><span>${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
  const presets = Object.keys(XR_PRESETS).map(k => {
    const x = XR_PRESETS[k];
    const rec = (k === 'reality' && !rev) || (k === 'xhttp' && rev);
    return `<button type="button" class="xr-choice${w.preset === k ? ' on' : ''}" onclick="xrWizPreset('${k}')" aria-pressed="${w.preset === k}">
      ${rec ? `<span class="xr-tagline">${esc(tr('', 'Recommended'))}</span>` : ''}
      <b data-no-i18n>${esc(x.name)}</b><code data-no-i18n>${esc(x.wire)}</code>
      <span class="xr-meter">${meter('Speed', x.meter[0])}${meter('Stealth', x.meter[1])}${meter('Stability', x.meter[2])}</span>
      <small>${esc(tr('', x.hint))}</small></button>`;
  }).join('');
  const f = (id, label, val, ph, hint, extra) => `<div class="xr-field"><label class="qs-label" for="${id}">${esc(tr('', label))}</label>
      <input class="quantum-input u-ltr u-mono" id="${id}" value="${esc(val == null ? '' : String(val))}" placeholder="${esc(ph || '')}" autocomplete="off" ${extra || ''}>
      ${hint ? `<div class="qs-hint" id="${id}Hint">${hint}</div>` : `<div class="qs-hint" id="${id}Hint"></div>`}</div>`;
  const reality = p.security === 'reality', cdn = !!p.cdn;
  const sniList = ((_xray && _xray.sni) || {})[rev ? 'reverse' : 'direct'] || [];
  // where the domain's DNS record points: the server the CDN connects to
  const origin = rev ? (w.public_ip || tr('', "this server's IP")) : (w.remote || tr('', "the foreign server's IP"));
  const cdnHTML = !cdn ? '' : `<div class="xr-fields">
      ${f('xrSni', 'Domain on Cloudflare', p.sni, 'tun.example.com', esc(tr('', 'A domain or subdomain whose DNS is on Cloudflare.')))}
      ${f('xrAddr', 'Clean Cloudflare IP (optional)', p.address, '104.16.0.1', esc(tr('', 'The address the dialing server connects to. Empty: the domain itself.')))}
    </div>
    <div class="xr-note info">${ICO_INFO}<div class="xr-note-body"><b>${esc(tr('', 'On Cloudflare'))}</b>
      <ol class="xr-list">
        <li>${esc(tr('', 'DNS: an A record for the domain to'))} <bdi class="u-mono" data-no-i18n>${esc(origin)}</bdi>, ${esc(tr('', 'with the proxy on (orange cloud).'))}</li>
        <li>${esc(tr('', 'SSL/TLS mode: Full (not Full strict). The link uses a certificate the panel makes for the domain.'))}</li>
        <li>${esc(tr('', 'Network: turn on WebSockets or gRPC if you pick those transports in the advanced settings.'))}</li>
      </ol></div></div>`;
  return `<div class="xr-presets">${presets}</div>
    <div class="xr-fields">
      ${f('xrRemote', rev ? 'Foreign server IP (optional)' : 'Foreign server IP or domain', w.remote, '198.51.100.10', esc(tr('', rev
        ? 'Only to show and count its traffic: in reverse mode the foreign server connects here.'
        : cdn ? "It goes in the domain's DNS record; the Iran server connects through Cloudflare." : 'The Iran server connects to it.')))}
      ${rev ? f('xrPubIP', "This server's public IP", w.public_ip, '203.0.113.5', esc(tr('', 'The foreign server connects to this address.'))) : ''}
      ${f('xrPorts', 'Ports to forward', w.ports, '2053, 8080', esc(tr('', 'Users connect to these ports here; each reaches the same port on the foreign server (your 3x-ui inbounds).')), 'inputmode="numeric"')}
      ${cdn ? `<div class="xr-field"><label class="qs-label" for="xrTunnel">${esc(tr('', rev ? 'Tunnel port on this server' : 'Tunnel port on the foreign server'))}</label>
        <select class="quantum-input u-ltr" id="xrTunnel">${XR_CDN_PORTS.map(x => `<option value="${x}"${x === w.tunnel_port ? ' selected' : ''}>${x}</option>`).join('')}</select>
        <div class="qs-hint" id="xrTunnelHint">${esc(tr('', 'Cloudflare passes HTTPS only on these ports.'))}</div></div>`
        : f('xrTunnel', rev ? 'Tunnel port on this server' : 'Tunnel port on the foreign server', w.tunnel_port, '443', esc(tr('', '443 looks most like normal HTTPS.')), 'inputmode="numeric"')}
      ${f('xrName', 'Name (optional)', w.name, 'Frankfurt', '')}
      <div class="xr-field"><span class="qs-label">${esc(tr('', 'UDP'))}</span>
        <label class="xr-check"><input type="checkbox" id="xrUdp" ${w.udp ? 'checked' : ''}> ${esc(tr('', 'Forward UDP too (games, calls, QUIC)'))}</label></div>
    </div>
    ${reality ? `<div class="xr-field">
      <label class="qs-label" for="xrSni">${esc(tr('', 'Disguise site (SNI)'))}</label>
      <div class="xr-bar"><input class="quantum-input u-ltr u-mono xr-grow" id="xrSni" value="${esc(p.sni || '')}" placeholder="${esc(sniList[0] || '')}" autocomplete="off">
        <button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" onclick="xrSniTest()">${esc(tr('', 'Find a working site'))}</button></div>
      <div class="qs-hint">${esc(tr('', rev ? 'Reality borrows this site\'s TLS handshake on the Iran server, so it must open from Iran (TLS 1.3 with h2). The test runs from this server.' : 'Reality borrows this site\'s TLS handshake: a censor sees a visit to it. It must work from Iran (TLS 1.3 with h2); the test runs from this server.'))}</div>
      <div class="xr-sni" id="xrSniOut"></div></div>` : ''}
    ${cdnHTML}
    ${xrAdvHTML(w)}
    <div class="xr-wiz-foot">
      ${w.id ? '<span></span>' : `<button type="button" class="quantum-btn quantum-btn-ghost" onclick="xrWizGo(1)">${esc(tr('', 'Back'))}</button>`}
      <button type="button" class="quantum-btn quantum-btn-primary" onclick="xrWizGo(3)">${esc(tr('', 'Next'))}</button></div>`;
}

// xrAdvHTML: every setting of the profile, closed by default.
function xrAdvHTML(w) {
  const p = w.profile || {}, o = (_xray && _xray.options) || {};
  const sel = (id, label, list, val, none, extra) => `<div class="xr-field"><label class="qs-label" for="${id}">${esc(tr('', label))}</label>
      <select class="quantum-input" id="${id}" ${extra || ""}>${none ? `<option value="">${esc(tr('', none))}</option>` : ''}${(list || []).map(v => `<option value="${esc(v)}"${String(v) === String(val) ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select></div>`;
  const inp = (id, label, val, ph, hint) => `<div class="xr-field"><label class="qs-label" for="${id}">${esc(tr('', label))}</label>
      <input class="quantum-input u-ltr u-mono" id="${id}" value="${esc(val == null || val === 0 ? '' : String(val))}" placeholder="${esc(ph || '')}" autocomplete="off">${hint ? `<div class="qs-hint">${esc(tr('', hint))}</div>` : ''}</div>`;
  const chk = (id, label, on) => `<label class="xr-check"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}> ${esc(tr('', label))}</label>`;
  const fr = p.fragment || {}, k = p.kcp || {}, nz = p.noise || {};
  const t = p.transport;
  return `<details class="xr-adv"${w.advOpen ? ' open' : ''} ontoggle="if(_xrWiz)_xrWiz.advOpen=this.open">
    <summary>${esc(tr('', 'Advanced settings'))}</summary>
    <div class="xr-adv-body">
      <h5>${esc(tr('', 'Transport'))}</h5>
      <div class="xr-fields">
        ${sel('xaTransport', 'Transport', o.transports, t, '', 'onchange="xrWizRefresh()"')}
        ${sel('xaSecurity', 'Security', o.securities, p.security, '', 'onchange="xrWizRefresh()"')}
        ${t === 'xhttp' || t === 'ws' || t === 'httpupgrade' || t === 'grpc' ? inp('xaPath', t === 'grpc' ? 'gRPC service name' : 'Path', p.path, t === 'grpc' ? 'random if empty' : '/random if empty') : ''}
        ${t === 'xhttp' ? sel('xaMode', 'XHTTP mode', o.xhttp_modes, p.xhttp_mode || 'auto') : ''}
        ${t !== 'kcp' && t !== 'raw' ? inp('xaHost', 'HTTP Host', p.host, '') : ''}
        <div class="xr-field"><span class="qs-label">Vision</span>${chk('xaVision', 'Vision flow (raw + Reality/TLS)', p.vision)}</div>
      </div>
      ${p.security === 'reality' ? `<h5>Reality</h5><div class="xr-fields">
        ${sel('xaFp', 'Fingerprint', o.fingerprints, p.fingerprint || 'chrome')}
        ${inp('xaTarget', 'Target (host:port)', p.target, (p.sni || 'site') + ':443', 'Where Reality takes the handshake from; the SNI on port 443 when empty.')}
        ${inp('xaSpider', 'SpiderX', p.spider_x, '/')}
        ${sel('xaXver', 'PROXY protocol to the target', ['0', '1', '2'], String(p.xver || 0))}
      </div>` : ''}
      ${p.security === 'tls' ? `<h5>TLS</h5><div class="xr-fields">
        ${p.cdn ? '' : inp('xaSniTLS', 'TLS server name', p.sni, 'tun.example.com', 'The panel makes a certificate for this name and the dialing end trusts only that one.')}
        <div class="xr-field"><span class="qs-label">CDN</span><label class="xr-check"><input type="checkbox" id="xaCDN" ${p.cdn ? 'checked' : ''} onchange="xrWizRefresh()"> ${esc(tr('', 'Through a CDN (Cloudflare)'))}</label></div>
        ${inp('xaCert', 'Your own certificate file (optional)', p.cert_file, '/etc/ssl/tun.crt', 'On the server end. Empty: the panel\'s own certificate.')}
        ${inp('xaKey', 'Your own key file (optional)', p.key_file, '/etc/ssl/tun.key')}
      </div>` : ''}
      ${t === 'kcp' ? `<h5>mKCP</h5><div class="xr-fields">
        ${inp('xaKMTU', 'MTU', k.mtu, '1350')}${inp('xaKTTI', 'TTI (ms)', k.tti, '20')}${inp('xaKUp', 'Upload capacity (MB/s)', k.up, '20')}${inp('xaKDown', 'Download capacity (MB/s)', k.down, '100')}
        <div class="xr-field"><span class="qs-label">${esc(tr('', 'Congestion control'))}</span>${chk('xaKCong', 'On', k.congestion)}</div></div>
      <h5>${esc(tr('', 'Noise (anti-DPI, on the dialing end)'))}</h5>
      <div class="xr-fields">
        ${sel('xaNzType', 'Noise packets', ['rand', 'str', 'hex', 'base64'], nz.type || '', 'Off', 'onchange="xrWizRefresh()"')}
        ${nz.type === 'rand' ? inp('xaNzLen', 'Length (bytes)', nz.length, '10-60') : nz.type ? inp('xaNzPkt', 'Packet', nz.packet, nz.type === 'hex' ? 'deadbeef' : nz.type === 'base64' ? 'aGVsbG8=' : 'hello') : ''}
        ${nz.type ? inp('xaNzDelay', 'Delay (ms)', nz.delay, '10-20') + inp('xaNzCount', 'How many', nz.count, '1', 'Sent before the first real packet to each address; the other end drops them.') : ''}
      </div>` : ''}
      <h5>${esc(tr('', 'Connection'))}</h5>
      <div class="xr-fields">
        ${inp('xaMux', 'Mux concurrency (0 = off)', p.mux, '0', 'Not with Vision or in reverse mode.')}
        ${sel('xaCong', 'TCP congestion', o.congestions, p.congestion, 'System default')}
        ${inp('xaMark', 'Socket mark', p.mark, '0')}
        <div class="xr-field"><span class="qs-label">${esc(tr('', 'Sockets'))}</span>${chk('xaTFO', 'TCP Fast Open', p.tfo)}${chk('xaMPTCP', 'Multipath TCP', p.mptcp)}</div>
        ${inp('xaListen', 'Listen address for the users\' ports', w.listen, '0.0.0.0')}
      </div>
      ${t !== 'kcp' ? `<h5>${esc(tr('', 'Fragment (anti-DPI, on the dialing end)'))}</h5>
      <div class="xr-fields">
        ${inp('xaFrPk', 'Packets', fr.packets, 'tlshello', 'tlshello or a range like 1-3; empty = off')}
        ${inp('xaFrLen', 'Length', fr.length, '100-200')}
        ${inp('xaFrDelay', 'Delay (ms)', fr.delay, '10-20')}
      </div>` : ''}
      <div class="xr-field"><label class="qs-label" for="xaExpert">${esc(tr('', 'Expert JSON (merged over the generated config)'))}</label>
        <textarea class="quantum-input xr-json" id="xaExpert" spellcheck="false" placeholder='{"outbounds": [{"tag": "tunnel", "streamSettings": {"sockopt": {"tcpKeepAliveIdle": 30}}}]}' data-no-i18n>${esc(w.expert || '')}</textarea>
        <div class="qs-hint">${esc(tr('', 'Objects merge key by key; inbounds and outbounds merge by tag. Xray checks the result before it is used. This server only.'))}</div></div>
    </div></details>`;
}

// xrWizRead copies the step 2 inputs into the wizard.
function xrWizRead() {
  const w = _xrWiz;
  if (!w || w.step !== 2 || !$('xrPorts')) return;
  const v = id => { const el = $(id); return el ? el.value.trim() : undefined; };
  const n = id => { const s = v(id); if (s === undefined) return undefined; const x = parseInt(s, 10); return isNaN(x) ? 0 : x; };
  const c = id => { const el = $(id); return el ? el.checked : undefined; };
  w.remote = v('xrRemote') || '';
  if ($('xrPubIP')) w.public_ip = v('xrPubIP');
  w.ports = v('xrPorts') || '';
  w.tunnel_port = n('xrTunnel') || 0;
  w.name = v('xrName') || '';
  w.udp = !!c('xrUdp');
  const p = w.profile = w.profile || {};
  if ($('xrSni')) p.sni = v('xrSni');
  if (!$('xaTransport')) return;
  const before = p.transport + '/' + p.security;
  p.transport = v('xaTransport'); p.security = v('xaSecurity');
  if ($('xaPath')) p.path = v('xaPath');
  if ($('xaMode')) p.xhttp_mode = v('xaMode');
  if ($('xaHost')) p.host = v('xaHost');
  p.vision = !!c('xaVision');
  if ($('xaFp')) { p.fingerprint = v('xaFp'); p.target = v('xaTarget'); p.spider_x = v('xaSpider'); p.xver = n('xaXver'); }
  if ($('xaSniTLS')) p.sni = v('xaSniTLS');
  if ($('xaCert')) { p.cert_file = v('xaCert'); p.key_file = v('xaKey'); p.cdn = !!c('xaCDN'); }
  if ($('xrAddr')) p.address = v('xrAddr');
  if (p.security !== 'tls') p.cdn = false;
  if (p.transport !== 'kcp') p.noise = null; // noise rides on UDP only
  if ($('xaKMTU')) p.kcp = Object.assign(p.kcp || {}, { mtu: n('xaKMTU'), tti: n('xaKTTI'), up: n('xaKUp'), down: n('xaKDown'), congestion: !!c('xaKCong') });
  if ($('xaNzType')) {
    const t = v('xaNzType');
    p.noise = !t ? null : { type: t, length: v('xaNzLen') || (t === 'rand' ? '10-60' : ''), packet: v('xaNzPkt') || '',
      delay: v('xaNzDelay') || '', count: n('xaNzCount') || 1 };
  }
  p.mux = n('xaMux'); p.congestion = v('xaCong'); p.mark = n('xaMark'); p.tfo = !!c('xaTFO'); p.mptcp = !!c('xaMPTCP');
  if ($('xaListen')) w.listen = v('xaListen');
  if ($('xaFrPk')) {
    const pk = v('xaFrPk');
    p.fragment = pk ? { packets: pk, length: v('xaFrLen') || '100-200', delay: v('xaFrDelay') } : null;
  }
  w.expert = $('xaExpert') ? $('xaExpert').value : w.expert;
  // a new transport or security: the old path and Vision may not fit it
  if (before !== p.transport + '/' + p.security) {
    if (p.transport !== 'raw' || p.security === 'none') p.vision = false;
    if (p.transport === 'kcp') { p.security = 'none'; p.kcp = p.kcp || { mtu: 1350, tti: 20, up: 20, down: 100, congestion: true }; }
    w.preset = '';
  }
}

function xrWizPorts() {
  return String(_xrWiz.ports || '').split(/[\s,]+/).filter(Boolean).map(x => parseInt(x, 10));
}

// xrWizProblem: what must be fixed before the review (the server checks again).
function xrWizProblem() {
  const w = _xrWiz;
  const ports = xrWizPorts();
  if (!ports.length || ports.some(p => !(p > 0 && p < 65536))) return tr('', 'Enter the ports to forward, like 2053, 8080.');
  if (!(w.tunnel_port > 0 && w.tunnel_port < 65536)) return tr('', 'Enter a tunnel port.');
  if (w.mode === 'direct' && !w.remote) return tr('', "Enter the foreign server's IP.");
  const pr = w.profile || {};
  if (pr.cdn && !pr.sni) return tr('', 'Enter the domain on Cloudflare.');
  if (pr.cdn && !XR_CDN_PORTS.includes(w.tunnel_port)) return tr('', 'Cloudflare passes HTTPS only on these ports.') + ' ' + XR_CDN_PORTS.join(', ');
  if (pr.security === 'tls' && !pr.sni) return tr('', 'Enter the TLS server name.');
  if (w.mode === 'reverse' && !w.public_ip) return tr('', "Enter this server's public IP: the foreign server connects to it.");
  if (w.expert && w.expert.trim()) { try { const j = JSON.parse(w.expert); if (!j || typeof j !== 'object' || Array.isArray(j)) throw 0; } catch (_) { return tr('', 'The expert JSON is not a JSON object.'); } }
  if (_xrCheck && _xrCheck.conflicts && _xrCheck.conflicts.length) return _xrCheck.conflicts.map(c => `${c.proto.toUpperCase()} ${c.port}: ${c.owner}`).join(' · ');
  return '';
}

function xrWizReq(action) {
  const w = _xrWiz;
  let expert;
  if (w.expert && w.expert.trim()) { try { expert = JSON.parse(w.expert); } catch (_) { expert = undefined; } } else if (w.id) expert = {};
  const p = Object.assign({}, w.profile);
  if (w.preset) p.preset = w.preset;
  return { action, id: w.id || 0, mode: w.mode, remote: w.remote, ports: xrWizPorts(), udp: w.udp, tunnel_port: w.tunnel_port,
    name: w.name, listen: w.listen || '', public_ip: w.mode === 'reverse' ? w.public_ip : (w.public_ip || ''), profile: p, expert };
}

// The live check: which ports are taken and by whom, and a free tunnel port.
function xrWizCheckSoon() {
  clearTimeout(_xrCheckT);
  const fire = () => { clearTimeout(_xrCheckT); _xrCheckT = setTimeout(xrWizCheck, 500); };
  ['xrPorts', 'xrTunnel', 'xrUdp'].forEach(id => { const el = $(id); if (el) { el.oninput = fire; el.onchange = fire; } });
  fire();
}

async function xrWizCheck() {
  if (!_xrWiz || _xrWiz.step !== 2) return;
  xrWizRead();
  if (!xrWizPorts().length) return;
  try { _xrCheck = await api('/api/xray', xrWizReq('check')); } catch (_) { return; }
  if (!_xrWiz || _xrWiz.step !== 2) return;
  const cs = _xrCheck.conflicts || [];
  const tp = _xrWiz.tunnel_port;
  const onTunnel = cs.filter(c => c.port === tp), onPorts = cs.filter(c => c.port !== tp);
  const hp = $('xrPortsHint'), ht = $('xrTunnelHint');
  if (hp) hp.innerHTML = onPorts.length
    ? `<span class="xr-bad" data-no-i18n>${esc(onPorts.map(c => `${c.proto.toUpperCase()} ${c.port}: ${tr('', 'used by')} ${c.owner}`).join(' · '))}</span>`
    : `<span class="xr-ok">${esc(tr('', 'Free on this server'))}</span>`;
  const sug = _xrCheck.suggest_tunnel_port;
  if (ht && _xrWiz.mode === 'reverse') ht.innerHTML = onTunnel.length
    ? `<span class="xr-bad" data-no-i18n>${esc(tr('', 'used by') + ' ' + onTunnel[0].owner)}</span>${sug ? ` <button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" onclick="xrUsePort(${sug})">${esc(tr('', 'Use'))} ${sug}</button>` : ''}`
    : `<span class="xr-ok">${esc(tr('', 'Free on this server'))}</span>`;
}

function xrUsePort(p) { const el = $('xrTunnel'); if (el) { el.value = p; xrWizCheckSoon(); } }

async function xrSniTest() {
  xrWizRead();
  const out = $('xrSniOut');
  const rev = _xrWiz.mode === 'reverse';
  const list = ((_xray && _xray.sni) || {})[rev ? 'reverse' : 'direct'] || [];
  const mine = (_xrWiz.profile || {}).sni;
  const sni = [...new Set([mine, ...list].filter(Boolean))];
  if (out) out.innerHTML = `<span class="qs-hint">${esc(tr('', 'Testing from this server…'))}</span>`;
  try {
    const r = await api('/api/xray', { action: 'snitest', sni });
    if (!out) return;
    out.innerHTML = (r.results || []).map(x => `<button type="button" class="${x.ok ? 'ok' : 'bad'}${x.sni === mine ? ' on' : ''}" ${x.ok ? `onclick="xrSniPick('${esc(x.sni)}')"` : 'disabled'} title="${esc(x.ok ? Math.round(x.ms) + ' ms' : (x.error || ''))}">${esc(x.sni)}${x.ok ? ' · ' + Math.round(x.ms) + ' ms' : ''}</button>`).join('');
    const best = (r.results || []).find(x => x.ok);
    if (best && !mine) xrSniPick(best.sni);
  } catch (e) { if (out) out.innerHTML = `<span class="xr-bad">${esc(e.message)}</span>`; }
}

function xrSniPick(s) {
  const el = $('xrSni');
  if (el) el.value = s;
  _xrWiz.profile.sni = s;
  document.querySelectorAll('#xrSniOut button').forEach(b => b.classList.toggle('on', b.textContent.split(' · ')[0] === s));
}

// Step 3: what will be made, drawn as it will run.
function xrWizStep3() {
  const w = _xrWiz, p = Object.assign({}, w.profile);
  const rev = w.mode === 'reverse';
  // an empty SNI gets the first default on the server
  if (p.security === 'reality' && !p.sni) p.sni = (((_xray && _xray.sni) || {})[rev ? 'reverse' : 'direct'] || [''])[0];
  const row = (k, v) => `<dt>${esc(tr('', k))}</dt><dd data-no-i18n>${esc(v)}</dd>`;
  const scene = xrScene({ state: 'ok', mode: w.mode, here: 'iran', up: null, dn: null, tags: xrTags(p), cdn: !!p.cdn,
    iranSub: rev ? (w.public_ip + ' :' + w.tunnel_port) : '', forSub: rev ? (w.remote || '') : (w.remote + ' :' + w.tunnel_port),
    meta: [`<span>${esc(tr('', 'preview'))}</span>`] });
  return `${scene}
    <dl class="xr-review">
      ${row('Direction', tr('', rev ? 'Reverse: the foreign server dials Iran' : 'Direct: Iran dials the foreign server'))}
      ${row('Wire', xrTags(p)[0][0])}
      ${p.cdn ? row('Domain', p.sni) + row('Connects to', p.address || p.sni) : ''}
      ${p.security === 'reality' ? row('Disguise', p.sni) : ''}
      ${row('Ports', xrWizPorts().join(', ') + (w.udp ? ' + UDP' : ''))}
      ${row('Tunnel port', String(w.tunnel_port) + (rev ? ' ' + tr('', '(on this server)') : ' ' + tr('', '(on the foreign server)')))}
    </dl>
    <div class="xr-note info">${ICO_INFO}<div class="xr-note-body"><span>${esc(tr('', w.id
      ? 'Saving restarts the link here. If the foreign server needs the change too, a new bundle is shown to paste there.'
      : 'The link starts here first; then copy its bundle to the foreign server, which completes it.'))}</span></div></div>
    <div class="xr-wiz-foot">
      <button type="button" class="quantum-btn quantum-btn-ghost" onclick="xrWizGo(2)">${esc(tr('', 'Back'))}</button>
      <button type="button" class="quantum-btn quantum-btn-primary" id="xrCreateBtn" onclick="xrWizSubmit()">${esc(tr('', w.id ? 'Save and restart' : 'Create the tunnel'))}</button></div>`;
}

// Step 4: the bring-up, then the bundle for the foreign server.
function xrWizStep4() {
  const r = _xrWiz.result || {};
  return `<div id="xrWizRun">${xrRunHTML(r.steps ? r : {})}</div><div id="xrWizTail">${r.done ? xrWizTail() : ''}</div>`;
}

function xrWizTail() {
  const w = _xrWiz, r = w.result || {};
  if (r.bundle && (w.isNew || r.bundle_changed)) {
    return `${w.isNew ? '' : `<div class="xr-note warn">${ICO_INFO}<div class="xr-note-body"><b>${esc(tr('', 'The foreign server needs this change:'))}</b><span>${esc(tr('', 'paste the new bundle in its Xray tab.'))}</span></div></div>`}${xrBundleHTML(r.bundle, 'xrWizBundle')}`;
  }
  if (r.status === 'ok') return `<div class="qs-hint">${esc(tr('', 'Nothing changed for the foreign server: no new bundle is needed.'))}</div>`;
  return '';
}

async function xrWizSubmit() {
  const w = _xrWiz;
  const req = xrWizReq(w.id ? 'update' : 'create');
  w.isNew = !w.id;
  w.step = 4;
  w.result = {};
  xrWizRender();
  let r;
  try {
    r = await api('/api/xray', req);
  } catch (e) {
    // refused before anything ran (a taken port, a bad field): back to the settings
    w.step = 2;
    xrWizRender();
    toastErr(tr('', 'Not created'), e.message);
    return;
  }
  w.result = Object.assign({}, r, { done: false });
  if (!w.id && r.link) w.id = r.link.id;
  await xrRunPlay('xrWizRun', r);
  w.result.done = true;
  if ($('xrWizTail')) $('xrWizTail').innerHTML = xrWizTail();
  if (r.status === 'error') toastErr(tr('', 'The link did not come up'), r.error || '');
  else toastOk(tr('', req.action === 'create' ? 'Tunnel created' : 'Link saved'), '');
  loadXray(true);
}

// ---- the foreign server: paste the bundle ----

function xrImportOpen() {
  _xrWiz = { step: 0, importing: true };
  $('xrayWizard').innerHTML = `<div class="xr-wiz">
    <div class="xr-wiz-h"><b>${esc(tr('', 'Paste the bundle from the Iran server'))}</b>
      <button type="button" class="quantum-btn quantum-btn-ghost u-btn-30" onclick="xrWizClose()">${esc(tr('', 'Close'))}</button></div>
    <div class="xr-field"><label class="qs-label" for="xrBundleIn">${esc(tr('', 'Bundle (xr1_…)'))}</label>
      <textarea class="quantum-input xr-bundle" id="xrBundleIn" placeholder="xr1_…" spellcheck="false" data-no-i18n></textarea>
      <div class="qs-hint">${esc(tr('', 'From the Iran server: Xray tab, the link\'s Bundle button. The same bundle again updates the link.'))}</div></div>
    <div class="xr-fields">
      <div class="xr-field"><label class="qs-label" for="xrImpName">${esc(tr('', 'Name (optional)'))}</label><input class="quantum-input" id="xrImpName" autocomplete="off"></div>
    </div>
    <div class="xr-bar"><button type="button" class="quantum-btn quantum-btn-primary" onclick="xrImport()">${esc(tr('', 'Import and start'))}</button></div>
    <div id="xrImpRun"></div></div>`;
}

async function xrImport() {
  const bundle = ($('xrBundleIn') || {}).value || '';
  const box = $('xrImpRun');
  if (!bundle.trim()) { toastErr(tr('', 'Paste the bundle first'), ''); return; }
  box.innerHTML = xrRunHTML({});
  try {
    const r = await api('/api/xray', { action: 'import', bundle, name: ($('xrImpName') || {}).value || '' });
    await xrRunPlay('xrImpRun', r);
    if (r.status === 'error') toastErr(tr('', 'The link did not come up'), r.error || '');
    else toastOk(tr('', r.updated ? 'Link updated' : 'Link added'), '');
  } catch (e) {
    box.innerHTML = `<div class="xr-err">${esc(e.message)}</div>`;
  }
  loadXray(true);
}

// ---------- Watchdog & Backup (tab-watchdog) ----------
let wdState = { enabled: false, tg_bot_token_masked: '', ports: [] };

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

async function loadWatchdog() {
  try {
    const s = await api('/api/watchdog');
    wdState = s;

    // Status hero card
    const ind = $('wdStatusInd');
    if (ind) {
      ind.className = 'status-indicator ' + (s.enabled ? 'active' : 'offline');
      $('wdStatusTxt').textContent = s.enabled ? 'Active' : 'Disabled';
    }
    const tog = $('wdToggleBtn');
    if (tog) {
      tog.textContent = s.enabled ? 'Disable' : 'Enable';
      tog.className = 'quantum-btn ' + (s.enabled ? 'quantum-btn-ghost' : 'quantum-btn-primary');
    }
    const hVal = $('wdHealthVal');
    if (hVal) {
      if (!s.enabled) {
        hVal.innerHTML = '<span class="u-c-dim">○ Disabled</span>';
      } else if (s.status === 'up') {
        hVal.innerHTML = '<span class="u-c-ok">● Online</span>';
      } else {
        hVal.innerHTML = '<span class="u-c-er">● Offline</span>';
      }
    }
    const hDet = $('wdHealthDetail');
    if (hDet) hDet.textContent = s.check_result || s.status;
    const fVal = $('wdFailsVal');
    if (fVal) fVal.textContent = (s.consec_fails || 0) + ' / ' + (s.fail_threshold || 2);
    const lVal = $('wdLastCheckVal');
    if (lVal) lVal.textContent = s.last_check || 'Never';

    if ($('wdAutoRestart')) {
      $('wdAutoRestart').checked = !!s.auto_restart;
      $('wdAutoRestart').onchange = async () => {
        try {
          await api('/api/watchdog', { action: 'set-autorestart', auto_restart: $('wdAutoRestart').checked });
          toastOk('Watchdog auto-restart ' + ($('wdAutoRestart').checked ? 'enabled' : 'disabled'));
        } catch(e) {
          toastErr('Failed to update auto-restart', e.message);
        }
      };
    }

    // Telegram card
    if ($('wdBotToken')) $('wdBotToken').value = s.tg_bot_token_masked || '';
    if ($('wdChatId')) $('wdChatId').value = s.tg_chat_id || '';
    if (s.tg_route === 'tunnel') {
      $('wdRouteTunnel').checked = true;
      $('wdTunnelPortGroup').classList.remove('hidden');
      $('wdTgRouteBadge').textContent = 'Tunnel (SOCKS5)';
      $('wdTgRouteBadge').className = 'badge info';
    } else {
      $('wdRouteDirect').checked = true;
      $('wdTunnelPortGroup').classList.add('hidden');
      $('wdTgRouteBadge').textContent = 'Direct';
      $('wdTgRouteBadge').className = 'badge';
    }

    // Tunnel ports dropdown
    const sel = $('wdTunnelPortSelect');
    if (sel) {
      sel.innerHTML = '';
      const ports = s.tunnel_ports || [];
      if (ports.length === 0 && s.tg_tunnel_port) ports.push(s.tg_tunnel_port);
      ports.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p;
        opt.textContent = 'Port ' + p;
        if (p === s.tg_tunnel_port) opt.selected = true;
        sel.appendChild(opt);
      });
      const optManual = document.createElement('option');
      optManual.value = 'custom';
      optManual.textContent = 'Custom port…';
      sel.appendChild(optManual);
      if (s.tg_tunnel_port && !ports.includes(s.tg_tunnel_port)) {
        optManual.selected = true;
        $('wdTunnelPortManual').value = s.tg_tunnel_port;
        $('wdTunnelPortManual').classList.remove('hidden');
      }
    }

    // Tunnel Auto-Restart Scheduler card
    const rBadge = $('wdRestartBadge');
    const rSel = $('wdRestartHoursSelect');
    const rCustom = $('wdRestartCustomHours');
    const rSub = $('wdRestartStatusSub');
    const rHours = s.restart_every_hours || 0;
    if (rBadge) {
      if (rHours > 0) {
        rBadge.textContent = 'Every ' + rHours + 'h';
        rBadge.className = 'badge ok';
      } else {
        rBadge.textContent = 'Disabled';
        rBadge.className = 'badge';
      }
    }
    if (rSel) {
      const known = [0, 1, 3, 6, 12, 24];
      if (known.includes(rHours)) {
        rSel.value = String(rHours);
        if (rCustom) rCustom.classList.add('hidden');
      } else {
        rSel.value = 'custom';
        if (rCustom) {
          rCustom.value = rHours;
          rCustom.classList.remove('hidden');
        }
      }
    }
    if (rSub) {
      rSub.textContent = 'Next restart: ' + (s.next_restart_human || 'Not scheduled') + (s.last_restart_date ? ' · Last run: ' + s.last_restart_date : '');
    }

    // Backup schedule
    $('wdSchedBadge').textContent = s.schedule_human || 'Off';
    $('wdSchedBadge').className = 'badge ' + (s.schedule_mode !== 'off' ? 'info' : '');
    if (s.schedule_mode === 'interval') {
      $('wdSchedInterval').checked = true;
      $('wdSchedHoursGroup').classList.remove('hidden');
      $('wdSchedDailyGroup').classList.add('hidden');
      $('wdSchedHours').value = s.backup_every_hours || 6;
    } else if (s.schedule_mode === 'daily') {
      $('wdSchedDaily').checked = true;
      $('wdSchedHoursGroup').classList.add('hidden');
      $('wdSchedDailyGroup').classList.remove('hidden');
      $('wdSchedDailyAt').value = s.backup_daily_at || '03:00';
    } else {
      $('wdSchedOff').checked = true;
      $('wdSchedHoursGroup').classList.add('hidden');
      $('wdSchedDailyGroup').classList.add('hidden');
    }

    // Backup list
    const bList = $('wdBackupList');
    if (bList) {
      if (!s.backups || s.backups.length === 0) {
        bList.innerHTML = '<div class="qs-hint">No backups stored on disk yet.</div>';
      } else {
        bList.innerHTML = '';
        s.backups.forEach(b => {
          const item = document.createElement('div');
          item.className = 'wd-backup-item';
          item.innerHTML = `
            <div class="wd-backup-meta">
              <span class="wd-backup-name">${esc(b.name)}</span>
              <span class="wd-backup-info">${formatBytes(b.size)} · ${esc(b.time)}</span>
            </div>
            <div class="wd-backup-acts">
              <button class="quantum-btn quantum-btn-secondary u-btn-xs" data-dl="${esc(b.name)}">Download</button>
              <button class="quantum-btn quantum-btn-danger u-btn-xs" data-rst="${esc(b.name)}">Restore</button>
            </div>
          `;
          bList.appendChild(item);
        });
        bList.querySelectorAll('[data-dl]').forEach(btn => {
          btn.onclick = () => {
            window.location.href = at('/api/watchdog/backup-download?f=' + encodeURIComponent(btn.dataset.dl));
          };
        });
        bList.querySelectorAll('[data-rst]').forEach(btn => {
          btn.onclick = () => restoreBackupFile(btn.dataset.rst);
        });
      }
    }

    // Event mini-log
    const eList = $('wdEventLog');
    if (eList) {
      if (!s.recent_events || s.recent_events.length === 0) {
        eList.innerHTML = '<div class="qs-hint">No watchdog events recorded yet.</div>';
      } else {
        eList.innerHTML = '';
        s.recent_events.forEach(ev => {
          const item = document.createElement('div');
          item.className = 'wd-event-item';
          item.innerHTML = `
            <span class="wd-event-time">${esc(ev.time)}</span>
            <span class="wd-event-detail">${esc(ev.detail || ev.code)}</span>
          `;
          eList.appendChild(item);
        });
      }
    }
  } catch(e) {
    toastErr('watchdog error', e.message);
  }
}

// Watchdog UI listeners
$('wdToggleBtn').onclick = async () => {
  const act = wdState.enabled ? 'off' : 'on';
  try {
    await api('/api/watchdog', { action: act });
    toastOk(act === 'on' ? 'Watchdog enabled' : 'Watchdog disabled');
    loadWatchdog();
  } catch(e) {
    toastErr('toggle failed', e.message);
  }
};

$('wdShowTokenBtn').onclick = () => {
  const inp = $('wdBotToken');
  inp.type = inp.type === 'password' ? 'text' : 'password';
};

$('wdRouteDirect').onchange = () => {
  $('wdTunnelPortGroup').classList.add('hidden');
};
$('wdRouteTunnel').onchange = () => {
  $('wdTunnelPortGroup').classList.remove('hidden');
};

$('wdTunnelPortSelect').onchange = () => {
  if ($('wdTunnelPortSelect').value === 'custom') {
    $('wdTunnelPortManual').classList.remove('hidden');
    $('wdTunnelPortManual').focus();
  } else {
    $('wdTunnelPortManual').classList.add('hidden');
  }
};

$('wdSaveTgBtn').onclick = async () => {
  const botToken = $('wdBotToken').value.trim();
  const chatId = $('wdChatId').value.trim();
  const route = $('wdRouteTunnel').checked ? 'tunnel' : 'direct';
  let port = 0;
  if (route === 'tunnel') {
    const selVal = $('wdTunnelPortSelect').value;
    port = selVal === 'custom' ? parseInt($('wdTunnelPortManual').value) : parseInt(selVal);
    if (!port || port < 1 || port > 65535) {
      toastWarn('invalid port', 'Please select or enter a valid tunnel port (1-65535).');
      return;
    }
  }
  try {
    await api('/api/watchdog', {
      action: 'set-telegram',
      bot_token: botToken,
      chat_id: chatId,
      route: route,
      tunnel_port: port,
    });
    toastOk('Telegram settings saved');
    $('wdTgMsg').textContent = 'Saved at ' + new Date().toLocaleTimeString();
    loadWatchdog();
  } catch(e) {
    toastErr('save failed', e.message);
  }
};

$('wdTestTgBtn').onclick = async () => {
  const btn = $('wdTestTgBtn');
  btn.disabled = true;
  btn.textContent = 'Testing…';
  $('wdTgMsg').textContent = 'Sending test alert via ' + ($('wdRouteTunnel').checked ? 'tunnel' : 'direct') + '…';
  try {
    const res = await api('/api/watchdog', { action: 'test' });
    toastOk('Telegram test OK', res.detail);
    $('wdTgMsg').textContent = '✓ ' + (res.detail || 'Test alert delivered');
  } catch(e) {
    toastErr('Telegram test failed', e.message);
    $('wdTgMsg').textContent = '✗ ' + e.message;
  }
  btn.disabled = false;
  btn.textContent = 'Test Alert';
};

$('wdSchedOff').onchange = () => {
  $('wdSchedHoursGroup').classList.add('hidden');
  $('wdSchedDailyGroup').classList.add('hidden');
};
$('wdSchedInterval').onchange = () => {
  $('wdSchedHoursGroup').classList.remove('hidden');
  $('wdSchedDailyGroup').classList.add('hidden');
};
$('wdSchedDaily').onchange = () => {
  $('wdSchedHoursGroup').classList.add('hidden');
  $('wdSchedDailyGroup').classList.remove('hidden');
};

$('wdSaveSchedBtn').onclick = async () => {
  let mode = 'off';
  let hours = 0;
  let atTime = '';
  if ($('wdSchedInterval').checked) {
    mode = 'interval';
    hours = parseInt($('wdSchedHours').value) || 6;
  } else if ($('wdSchedDaily').checked) {
    mode = 'daily';
    atTime = $('wdSchedDailyAt').value || '03:00';
  }
  try {
    await api('/api/watchdog', { action: 'set-schedule', mode: mode, hours: hours, at: atTime });
    toastOk('Schedule saved');
    loadWatchdog();
  } catch(e) {
    toastErr('save schedule failed', e.message);
  }
};

// Tunnel Auto-Restart Scheduler listeners
if ($('wdRestartHoursSelect')) {
  $('wdRestartHoursSelect').onchange = () => {
    if ($('wdRestartHoursSelect').value === 'custom') {
      $('wdRestartCustomHours').classList.remove('hidden');
      $('wdRestartCustomHours').focus();
    } else {
      $('wdRestartCustomHours').classList.add('hidden');
    }
  };
}

if ($('wdSaveRestartSchedBtn')) {
  $('wdSaveRestartSchedBtn').onclick = async () => {
    const selVal = $('wdRestartHoursSelect').value;
    let hours = 0;
    if (selVal === 'custom') {
      hours = parseInt($('wdRestartCustomHours').value) || 0;
      if (hours < 1) {
        toastWarn('Invalid hours', 'Please specify a positive integer for custom hours.');
        return;
      }
    } else {
      hours = parseInt(selVal) || 0;
    }
    setBtnLoading($('wdSaveRestartSchedBtn'), true, 'Saving…');
    try {
      const res = await api('/api/watchdog', { action: 'set-restart-schedule', restart_hours: hours });
      toastOk(res.detail || 'Schedule saved');
      loadWatchdog();
    } catch(e) {
      toastErr('Failed to save schedule', e.message);
    } finally {
      setBtnLoading($('wdSaveRestartSchedBtn'), false);
    }
  };
}

if ($('wdRestartTunnelNowBtn')) {
  $('wdRestartTunnelNowBtn').onclick = async () => {
    const ok = await entConfirm({
      title: 'Restart Tunnel Services?',
      body: 'This will perform a graceful soft-restart of GRE interface and FRP/Backhaul relay services. The web panel will stay online.',
      yesText: 'Restart Tunnel',
      noText: 'Cancel'
    });
    if (!ok) return;
    setBtnLoading($('wdRestartTunnelNowBtn'), true, 'Restarting…');
    try {
      const res = await api('/api/watchdog', { action: 'restart-tunnel-now' });
      toastOk('Tunnel Restarted', res.detail || 'Services refreshed successfully');
      loadWatchdog();
    } catch(e) {
      toastErr('Restart failed', e.message);
    } finally {
      setBtnLoading($('wdRestartTunnelNowBtn'), false);
    }
  };
}

$('wdBackupNowBtn').onclick = async () => {
  const btn = $('wdBackupNowBtn');
  btn.disabled = true;
  btn.textContent = 'Backing up…';
  $('wdBackupNowMsg').textContent = 'Encrypting configuration files…';
  try {
    const res = await api('/api/watchdog', { action: 'backup-now' });
    toastOk('Backup created');
    $('wdBackupNowMsg').textContent = 'Done at ' + new Date().toLocaleTimeString();
    loadWatchdog();
  } catch(e) {
    toastErr('backup failed', e.message);
    $('wdBackupNowMsg').textContent = 'Failed: ' + e.message;
  }
  btn.disabled = false;
  btn.textContent = 'Create Backup Now';
};

// Backup key export (needs the panel password again).
if ($('wdKeyBtn')) $('wdKeyBtn').onclick = async () => {
  const pw = $('wdKeyPass') ? $('wdKeyPass').value : '';
  if (!pw) { toastWarn('Password required', 'Enter the panel password to reveal the backup key.'); return; }
  try {
    const r = await api('/api/watchdog', { action: 'backup-key', password: pw });
    $('wdKeyPass').value = '';
    copyTextSafe(r.key, 'Backup key copied', 'Store it outside this server. Decrypt: ' + r.decrypt);
  } catch (e) { toastErr('Backup key', e.message || String(e)); }
};
async function restoreBackupFile(filename) {
  if (!await entConfirm('Restore Backup ' + filename + '?', 'This will decrypt the backup using your panel password, overwrite existing FRP configs and systemd units, and restart services.', 'Restore')) return;
  try {
    const res = await api('/api/watchdog', { action: 'restore', file: filename });
    toastOk('Backup restored', 'Tunnel services restarted.');
    loadWatchdog();
  } catch(e) {
    toastErr('restore failed', e.message);
  }
}

// ---------- panel TLS (Settings: Let's Encrypt via certbot) ----------
async function tlsRefresh() {
  try {
    const s = await api('/api/tls');
    const dot = $('tlsDot');
    if (dot) {
      dot.className = 'status-indicator ' + (!s.enabled ? '' : (s.days_left != null && s.days_left < 15 ? 'offline' : 'active'));
      $('tlsDotTxt').textContent = s.enabled ? (s.days_left != null ? s.days_left + ' days left' : 'enabled') : 'no certificate';
    }
    const info = $('tlsInfo');
    if (info) {
      if (s.enabled) {
        const src = { letsencrypt: "Let's Encrypt", custom: 'your own certificate', ip: 'self-signed IP certificate' }[s.source] || (s.issuer || '');
        let txt = (s.source === 'ip' ? 'IP' : 'Domain') + ' <b>' + esc(s.domain || '—') + '</b> · ' + esc(src) + ' · expires <b>' + esc(s.expiry || '') + '</b>' + (s.days_left != null ? ' (' + esc(String(s.days_left)) + ' days)' : '') + '<br>HTTPS: <b>' + esc(s.https_url || '') + '</b><br>HTTP IP access: ' + esc(s.http_url || '');
        if (s.port_conflict) {
          txt += '<br><span class="u-c-er">Port conflict: ' + esc(s.port_conflict_detail || '') + '</span>';
        }
        info.innerHTML = txt;
      } else {
        info.innerHTML = 'No certificate installed yet. Enter the domain above: its A record must point to this server and port 80 must be reachable from the internet. certbot is installed automatically when missing.';
      }
    }
    const msg = $('tlsMsg');
    if (msg) msg.textContent = s.enabled ? ('HTTPS serves on port ' + (s.https_port || 7443) + ' alongside HTTP on ' + (s.http_port || 7777) + '.') : ('HTTPS appears on port ' + (s.https_port || 7443) + ' after the first certificate.');
    const remBtn = $('tlsRemoveBtn');
    if (remBtn) remBtn.style.display = s.enabled ? 'inline-block' : 'none';
    // Renew works the way the certificate was made; a custom one is renewed by its owner
    const renBtn = $('tlsRenewBtn');
    if (renBtn) renBtn.style.display = s.enabled && s.source !== 'custom' ? '' : 'none';
    if (s.enabled && s.expiring_soon) toastWarn('certificate expiring soon', (s.expiry || '') + ' — Renew now or wait for certbot auto-renew.');
    if (s.domain && s.source !== 'ip' && !$('tlsDomain').value) $('tlsDomain').value = s.domain;
  } catch(e) { /* leave placeholder text */ }
}

$('tlsIssueBtn').onclick = async () => {
  const domain = $('tlsDomain').value.trim();
  if (!domain) { toastWarn('domain required', 'Enter the panel domain first (e.g. panel.example.com).'); return; }

  const b = $('tlsIssueBtn');
  b.disabled = true; b.textContent = 'Checking…';
  let skipDNS = false;
  try {
    const chk = await api('/api/tls/check', { domain });
    if (chk.valid_domain === false) {
      toastErr('Invalid domain', 'Enter only the name, e.g. panel.example.com.');
      b.disabled = false; b.textContent = 'Get Certificate';
      return;
    }
    if (chk.port_conflict) {
      toastErr('Port conflict', chk.port_conflict_error || 'Port conflict with active tunnel detected.');
      b.disabled = false; b.textContent = 'Get Certificate';
      return;
    }
    if (chk.dns_ok === false) {
      b.disabled = false; b.textContent = 'Get Certificate';
      // a CDN or NAT can make the lookup differ while Let's Encrypt still reaches this server
      if (!await entConfirm('DNS Does Not Match', (chk.dns_error || 'The domain does not point to this server.') + ' Let\'s Encrypt will fail unless the domain reaches this server on port 80. Try anyway?', 'Try Anyway')) return;
      skipDNS = true;
    }
  } catch(e) { /* proceed if check endpoint unreachable */ }
  b.disabled = false; b.textContent = 'Get Certificate';

  if (!skipDNS && !await entConfirm('Get HTTPS Certificate?', 'Certbot will issue a Let\'s Encrypt certificate for ' + domain + '. HTTP and active tunnels continue running without interruption.', 'Get Certificate')) return;
  b.disabled = true; b.textContent = 'Issuing… (up to 2 min)';
  try {
    const r = await api('/api/tls', {domain, email: $('tlsEmail').value.trim(), skip_dns_check: skipDNS});
    toastOk('certificate installed', 'HTTPS: ' + (r.https_url || ''));
    tlsRefresh();
  } catch(e) { toastErr('certificate failed', e.message); }
  b.disabled = false; b.textContent = 'Get Certificate';
};

$('tlsRenewBtn').onclick = async () => {
  const b = $('tlsRenewBtn'); b.disabled = true; b.textContent = 'Renewing…';
  try {
    const r = await api('/api/tls/renew', {});
    if (r.renewed === false) toastOk('certificate is current', 'Not due for renewal yet (Let\'s Encrypt renews in the last 30 days). Expires: ' + (r.expiry || ''));
    else toastOk('certificate renewed', 'Expires: ' + (r.expiry || ''));
    tlsRefresh();
  } catch(e) { toastErr('renew failed', e.message); }
  b.disabled = false; b.textContent = 'Renew Now';
};

$('tlsRemoveBtn').onclick = async () => {
  if (!await entConfirm('Remove Domain?', 'This will disable HTTPS and return the panel to HTTP (IP:port) access. Active tunnels will NOT be affected.', 'Remove Domain')) return;
  const b = $('tlsRemoveBtn'); b.disabled = true; b.textContent = 'Removing…';
  try {
    const r = await api('/api/tls', { action: 'remove' });
    toastOk('Domain removed', r.message || 'Reverted to HTTP IP access.');
    $('tlsDomain').value = '';
    tlsRefresh();
  } catch(e) { toastErr('remove failed', e.message); }
  b.disabled = false; b.textContent = 'Remove Domain';
};

$('tlsProxyConfBtn').onclick = async () => {
  const domain = $('tlsDomain').value.trim() || 'panel.example.com';
  try {
    const p = await api('/api/tls/proxy-config?domain=' + encodeURIComponent(domain));
    const box = $('tlsProxyBox');
    if (box) {
      $('tlsNginxCode').textContent = p.nginx || '';
      $('tlsCaddyCode').textContent = p.caddy || '';
      box.style.display = 'block';
    }
  } catch(e) { toastErr('Proxy Config Failed', e.message); }
};


async function readFileAsText(f) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsText(f); }); }
const _tlsCustomBtn = $('tlsCustomBtn');
if (_tlsCustomBtn) _tlsCustomBtn.onclick = async () => {
  const certTxt = ($('tlsCustomCert') ? $('tlsCustomCert').value : '').trim();
  const keyTxt = ($('tlsCustomKey') ? $('tlsCustomKey').value : '').trim();
  const certF = ($('tlsCustomCertFile') && $('tlsCustomCertFile').files[0]) || null;
  const keyF = ($('tlsCustomKeyFile') && $('tlsCustomKeyFile').files[0]) || null;
  const certP = ($('tlsCustomCertPath') ? $('tlsCustomCertPath').value : '').trim();
  const keyP = ($('tlsCustomKeyPath') ? $('tlsCustomKeyPath').value : '').trim();
  const modes = [certTxt && keyTxt ? 1 : 0, certF && keyF ? 1 : 0, certP && keyP ? 1 : 0].reduce((a, b) => a + b, 0);
  if (modes !== 1) { toastWarn('one input method', 'Paste both PEM texts, or pick both files, or fill both server paths — exactly one way.'); return; }
  if (!await entConfirm('Install Custom Certificate?', 'The pair is validated before install. HTTPS reloads in-process; tunnels keep running.', 'Install')) return;
  const b = $('tlsCustomBtn'); b.disabled = true; b.textContent = 'Installing…';
  try {
    let r;
    if (certF && keyF) {
      const fd = new FormData();
      fd.append('cert', certF, certF.name || 'server.crt');
      fd.append('key', keyF, keyF.name || 'server.key');
      const resp = await fetch(at('/api/tls/custom'), {
        method: 'POST', body: fd,
        headers: {'X-CSRF-Token': getCSRFToken() || ''},
      });
      if (resp.status === 401) { showLogin(); throw new Error('session expired'); }
      r = await resp.json();
      if (!resp.ok) {
        const e = new Error(((r && r.error_code ? '[' + r.error_code + '] ' : '') + (r && (r.error || resp.statusText))) + ((r && r.hint) ? '\n\u21AA ' + r.hint : ''));
        e.code = r && r.error_code; throw e;
      }
      if (r && r.csrf_token) setCSRFToken(r.csrf_token);
    } else if (certP && keyP) {
      r = await api('/api/tls/custom', { cert_path: certP, key_path: keyP });
    } else {
      r = await api('/api/tls/custom', { cert: certTxt, key: keyTxt });
    }
    toastOk('custom certificate installed', 'HTTPS: ' + (r.https_url || '') + (r.expiry ? ' · expires ' + r.expiry : ''));
    tlsRefresh();
  } catch(e) { toastErr('install failed', e.message); }
  b.disabled = false; b.textContent = 'Install Custom Certificate';
};


const _tlsIPBtn = $('tlsIPBtn');
if (_tlsIPBtn) _tlsIPBtn.onclick = async () => {
  const ip = ($('tlsIP') ? $('tlsIP').value : '').trim();
  if (!ip) { toastWarn('IP required', 'Enter this server\'s IP address first.'); return; }
  if (!await entConfirm('Issue Self-signed IP Certificate?', 'HTTPS will serve on the IP with a certificate from the panel\'s own authority. Tunnels keep running.', 'Issue')) return;
  const b = $('tlsIPBtn'); b.disabled = true; b.textContent = 'Issuing…';
  try {
    const r = await api('/api/tls/ip', { ip });
    toastOk('IP certificate installed', 'HTTPS: ' + (r.https_url || '') + (r.expiry ? ' · expires ' + r.expiry : ''));
    tlsRefresh();
  } catch(e) { toastErr('issue failed', e.message); }
  b.disabled = false; b.textContent = 'Issue IP Certificate';
};
const _tlsIPRegenBtn = $('tlsIPRegenBtn');
if (_tlsIPRegenBtn) _tlsIPRegenBtn.onclick = async () => {
  if (!await entConfirm('Regenerate Server Certificate?', 'Only the server certificate rotates — the CA stays the same, so browsers keep trusting it.', 'Regenerate')) return;
  const b = $('tlsIPRegenBtn'); b.disabled = true; b.textContent = 'Regenerating…';
  try {
    const r = await api('/api/tls/ip', { regenerate: true });
    toastOk('certificate regenerated', 'HTTPS: ' + (r.https_url || ''));
    tlsRefresh();
  } catch(e) { toastErr('regenerate failed', e.message); }
  b.disabled = false; b.textContent = 'Regenerate';
};
const _tlsCABtn = $('tlsCABtn');
if (_tlsCABtn) _tlsCABtn.onclick = () => { window.open(at('/api/tls/ip/ca'), '_blank'); };

$('tlsProxyCloseBtn').onclick = () => {
  const box = $('tlsProxyBox');
  if (box) box.style.display = 'none';
};

// ---------- Diagnostics & Doctor (tab-doctor) ----------
let doctorData = null;
let doctorRunning = false;

async function loadDoctor(forceRun = false) {
  try {
    let rep;
    if (forceRun) {
      rep = await api('/api/doctor', { action: 'run' });
    } else {
      rep = await api('/api/doctor');
    }
    renderDoctor(rep);
  } catch(e) {
    toastErr('Diagnostics failed', e.message);
  }
}

// A server template ("Tunnel service {0} is not running") in the panel language.
function docTpl(tpl, args) {
  let s = currentLang === 'fa' ? faText(tpl || '') : (tpl || '');
  (args || []).forEach((a, i) => { s = s.split('{' + i + '}').join(a); });
  return s;
}
// docTpl as HTML: each value is isolated (<bdi>) so IPs, names and numbers keep
// their order inside Persian sentences.
function docTplHTML(tpl, args) {
  const t = currentLang === 'fa' ? faText(tpl || '') : (tpl || '');
  return t.split(/(\{\d+\})/).map(part => {
    const m = /^\{(\d+)\}$/.exec(part);
    return m ? '<bdi>' + esc((args || [])[+m[1]] || '') + '</bdi>' : esc(part);
  }).join('');
}
function docAgo(ts) {
  const t = Date.parse(ts || '');
  if (!t) return '';
  const sec = Math.round((t - Date.now()) / 1000);
  const rtf = new Intl.RelativeTimeFormat(currentLang === 'fa' ? 'fa' : 'en', { numeric: 'auto' });
  if (Math.abs(sec) < 60) return rtf.format(sec, 'second');
  if (Math.abs(sec) < 3600) return rtf.format(Math.round(sec / 60), 'minute');
  if (Math.abs(sec) < 86400) return rtf.format(Math.round(sec / 3600), 'hour');
  return rtf.format(Math.round(sec / 86400), 'day');
}
function docBadge(el, text, cls) {
  if (!el) return;
  el.textContent = tr('', text);
  el.className = 'badge ' + cls;
}
function docSet(id, text) { const el = $(id); if (el) el.textContent = text; }
const DOC_SEV = { critical: ['Critical', 'err'], warning: ['Warning', 'warn'], minor: ['Minor', 'dim'] };
const DOC_RATING = { excellent: ['Excellent', 'ok'], good: ['Good', 'info'], warning: ['Needs attention', 'warn'], critical: ['Critical', 'err'], unset: ['Not set up', 'dim'] };
const DOC_ENGINE = { frp: 'FRP', gre: 'GRE', backhaul: 'Backhaul (no GRE)', 'gre-backhaul': 'Backhaul (with GRE)', 'gre-frp': 'GRE + FRP' };

function renderDoctor(rep) {
  if (!rep) return;
  doctorData = rep;
  // Fresh install: nothing to diagnose yet, so no score, no "issues", no auto-fix.
  // The report knows (a Bagher-only server has no dashboard tunnel); older servers fall back to the dashboard flag.
  const unset = rep.configured === undefined ? window._quantumEmpty === true : !rep.configured;
  const findings = rep.findings || [];
  const crit = findings.filter(f => f.severity === 'critical').length;

  // Hero
  docSet('docScoreVal', !unset && rep.score != null ? rep.score : '—');
  const circle = $('docScoreCircle');
  if (circle) circle.className = 'doc-score-circle ' + (unset ? '' : (rep.rating || ''));
  const rt = DOC_RATING[unset ? 'unset' : rep.rating] || ['Unknown', 'dim'];
  docBadge($('docRatingBadge'), rt[0], rt[1]);
  let summary;
  if (unset) summary = tr('doc_unset', 'No tunnel on this server yet. Diagnostics start once one is set up.');
  else if (!findings.length) summary = tr('', 'Everything checks out. The tunnel is healthy.');
  else if (crit) summary = docTpl(crit === 1 ? '1 critical problem: the tunnel is not working properly. Fix it first.' : '{0} critical problems: the tunnel is not working properly. Fix them first.', [String(crit)]);
  else summary = docTpl(findings.length === 1 ? 'The tunnel works. 1 thing can be improved.' : 'The tunnel works. {0} things can be improved.', [String(findings.length)]);
  docSet('docSummaryMsg', summary);
  const meta = $('docMetaSub');
  if (meta) {
    const parts = [];
    const item = (k, v) => parts.push('<span>' + esc(tr('', k)) + ' <b data-no-i18n>' + esc(v) + '</b></span>');
    if (!unset) {
      item('Engine', DOC_ENGINE[rep.engine] || rep.engine || '—');
      if (rep.role) item('Role', rep.role);
    }
    if (rep.timestamp) item('Checked', docAgo(rep.timestamp));
    if (rep.duration_ms) item('Took', new Intl.NumberFormat(currentLang === 'fa' ? 'fa' : 'en', { style: 'unit', unit: 'second', unitDisplay: 'long', maximumFractionDigits: 1 }).format(rep.duration_ms / 1000));
    meta.innerHTML = parts.join('');
  }
  const fixBtn = $('docFixBtn');
  if (fixBtn) fixBtn.classList.toggle('hidden', unset || !rep.fix_available);
  const copyBtn = $('docCopyBtn');
  if (copyBtn) copyBtn.classList.toggle('hidden', unset || !rep.timestamp);

  // Findings
  const box = $('docIssuesBox');
  docSet('docIssuesCount', unset || !findings.length ? '' : docTpl(findings.length === 1 ? '1 finding' : '{0} findings', [String(findings.length)]));
  if (box) {
    let html = '';
    if (unset) {
      html = '<div class="qs-hint">' + esc(tr('doc_unset', 'No tunnel on this server yet. Diagnostics start once one is set up.')) +
        '</div><button type="button" class="quantum-btn quantum-btn-primary u-mt-12 u-self-start" onclick="goTab(&quot;setup&quot;)">' + esc(tr('onb_go', 'Open Setup')) + '</button>';
    } else if (!findings.length) {
      html = '<div class="doc-ok-line"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6L9 17l-5-5"/></svg><span>' +
        esc(tr('', 'No problems found')) + '</span></div>';
    } else {
      html = findings.map(f => {
        const sev = DOC_SEV[f.severity] || DOC_SEV.minor;
        return '<div class="doc-find"><span class="badge ' + sev[1] + '">' + esc(tr('', sev[0])) + '</span>' +
          '<div class="doc-find-title" data-no-i18n>' + docTplHTML(f.title_tpl || f.title, f.args) + '</div>' +
          (f.fix || f.fix_tpl ? '<div class="doc-find-fix" data-no-i18n>' + docTplHTML(f.fix_tpl || f.fix, f.args) + '</div>' : '') +
          (f.auto ? '<span class="doc-find-auto">✓ ' + esc(tr('', 'Quick Repair fixes this')) + '</span>' : '') + '</div>';
      }).join('');
      if (rep.fix_available) {
        html += '<div class="doc-box-foot"><span class="qs-hint">' + esc(tr('', 'Quick Repair applies the fixes marked above. It never changes tunnel settings.')) + '</span>' +
          '<button class="quantum-btn quantum-btn-primary u-btn-sm" id="docBoxFixBtn" onclick="fixDoctor()"><span>' + esc(tr('', 'Quick Repair')) + '</span></button></div>';
      }
    }
    const le = rep.last_error;
    if (!unset && le && le.code) {
      html += '<div class="doc-lasterr"><span>' + esc(tr('', 'Last tunnel error')) + '</span><code>' + esc(le.code) + '</code>' +
        '<span class="mono" data-no-i18n>' + esc(le.time || '') + '</span><span data-no-i18n>' + esc(le.detail || '') + '</span></div>';
    }
    const notes = rep.notes || [];
    if (!unset && notes.length) html += '<div class="doc-notes">' + notes.map(n => '<span>' + esc(tr('', n)) + '</span>').join('') + '</div>';
    box.innerHTML = html;
  }

  renderDocTunnels(unset ? [] : (rep.tunnels || []), unset ? null : rep.bagher);

  // Latency & jitter: inside the GRE tunnel; else the peer's public IP
  const ping = rep.ping_result || {}, ul = rep.underlay || {};
  const p = ping.tested ? ping : (ul.tested ? ul : null);
  const ms = v => (v || 0).toFixed(1) + ' ms';
  const avg = $('docAvgRttVal');
  if (avg) {
    avg.textContent = !p ? tr('', 'Not measured') : (p.success ? ms(p.avg_rtt) : tr('', 'No reply'));
    avg.classList.toggle('is-muted', !p || !p.success);
  }
  docSet('docPingSub', !p ? tr('', rep.gre_expected === false && !unset ? 'This server has no GRE tunnel to ping through' : 'Ping through the GRE tunnel')
    : (p === ping ? docTpl('Inside the tunnel, to {0}', [ping.target || '']) : docTpl('Outside the tunnel, to the peer public IP {0}', [ul.target || ''])));
  docSet('docLossVal', p ? (p.packet_loss || 0).toFixed(0) + '% (' + (p.received || 0) + '/' + (p.sent || 0) + ')' : '—');
  docSet('docJitterVal', p && p.success ? (p.jitter || 0).toFixed(2) + ' ms' : '—');
  docSet('docMinMaxVal', p && p.success ? (p.min_rtt || 0).toFixed(1) + ' / ' + (p.max_rtt || 0).toFixed(1) + ' ms' : '—');
  docSet('docUnderlayVal', !ul.tested ? '—' : (ul.success ? ms(ul.avg_rtt) + ' · ' + (ul.packet_loss || 0).toFixed(0) + '%' : tr('', 'No reply')));
  const pb = $('docPingBadge');
  if (!p) docBadge(pb, 'Not tested', 'dim');
  else if (!p.success) docBadge(pb, 'No reply', 'err');
  else if (p.packet_loss > 15) docBadge(pb, 'High loss', 'err');
  else if (p.packet_loss > 2 || p.jitter > 25) docBadge(pb, 'Unstable', 'warn');
  else if (p.avg_rtt > 250) docBadge(pb, 'High latency', 'warn');
  else docBadge(pb, 'Good', 'ok');

  // MTU
  const mtu = rep.mtu_result || {}, k = rep.kernel_audit || {};
  const mv = $('docMtuVal');
  if (mv) {
    mv.textContent = !mtu.tested ? tr('', 'Not measured') : (mtu.max_packet ? mtu.max_packet + ' B' : tr('', 'No reply'));
    mv.classList.toggle('is-muted', !mtu.tested || !mtu.max_packet);
  }
  docSet('docMtuSub', mtu.tested ? tr('', 'Largest packet that crosses the tunnel unfragmented') : tr('', rep.gre_expected === false && !unset ? 'Measured on GRE tunnels only' : 'Measured when the peer answers through the tunnel'));
  docSet('docMtuIfVal', mtu.interface ? mtu.interface + ' B' : '—');
  docSet('docMssRecVal', mtu.mss ? String(mtu.mss) : '—');
  const mssEl = $('docMssVal');
  if (mssEl) mssEl.innerHTML = k.mss_rule ? '<span class="badge ok">' + esc(k.mss_rule === 'pmtu' ? 'PMTU' : 'MSS ' + k.mss_rule) + '</span>'
    : '<span class="badge ' + (rep.gre_expected ? 'warn' : 'dim') + '">' + esc(tr('', rep.gre_expected ? 'Missing' : 'Not needed')) + '</span>';
  const mb = $('docMtuBadge');
  if (!mtu.tested) docBadge(mb, 'Not tested', 'dim');
  else if (!mtu.max_packet) docBadge(mb, 'Unknown', 'dim');
  else if (mtu.max_packet >= mtu.interface) docBadge(mb, 'Good', 'ok');
  else docBadge(mb, 'Too large', 'warn');

  // Throughput
  const speed = rep.speed_result || {};
  const sv = $('docSpeedVal');
  if (sv) {
    sv.textContent = speed.tested ? (speed.throughput_mbps || 0).toFixed(1) + ' Mbps' : tr('', 'Not measured');
    sv.classList.toggle('is-muted', !speed.tested);
  }
  docSet('docSpeedSub', speed.detail ? tr('', speed.detail) : tr('', 'iPerf3 through the GRE tunnel'));
  const iv = $('docIperfStatusVal');
  if (iv) iv.innerHTML = speed.server_active ? '<span class="badge ok">' + esc(tr('', 'Listening')) + ' :5201</span>' : '<span class="badge dim">' + esc(tr('', 'Stopped')) + '</span>';
  const sb = $('docSpeedBadge');
  if (!speed.tested) docBadge(sb, 'Not tested', 'dim');
  else if (speed.throughput_mbps > 50) docBadge(sb, 'Fast', 'ok');
  else if (speed.throughput_mbps > 15) docBadge(sb, 'Moderate', 'info');
  else docBadge(sb, 'Slow', 'warn');
  docSet('docIperfTxt', tr('', speed.server_active ? 'Stop iPerf3 Server' : 'Start iPerf3 Server'));
  const ib = $('docIperfBtn');
  if (ib) ib.classList.toggle('hidden', rep.gre_expected === false || unset);

  // Kernel
  docSet('docCongestionVal', k.congestion_alg ? k.congestion_alg.toUpperCase() : '—');
  const on = (ok, yes, no, noCls) => '<span class="badge ' + (ok ? 'ok' : (noCls || 'warn')) + '">' + esc(tr('', ok ? yes : no)) + '</span>';
  const bbr = $('docBbrVal'); if (bbr) bbr.innerHTML = on(k.bbr_enabled, 'On', 'Off');
  const fwd = $('docIpFwdVal');
  if (fwd) fwd.innerHTML = k.ip_forwarding ? on(true, 'On') : on(false, '', rep.gre_expected ? 'Off' : 'Off (not needed)', rep.gre_expected ? 'err' : 'dim');
  docSet('docSomaxVal', k.somaxconn ? String(k.somaxconn) : '—');
  docSet('docNofileVal', k.limit_nofile ? String(k.limit_nofile) : '—');
  const kernelIssues = findings.filter(f => f.area === 'kernel').length;
  docBadge($('docKernelBadge'), kernelIssues ? 'Needs tuning' : 'Tuned', kernelIssues ? 'warn' : 'ok');

  // Reverse-path card: per-peer two-direction diagnosis + fix buttons.
  renderRevPath(rep.revpath || []);
}

// Tunnels card: one row per tunnel (service, session, data) plus Bagher.
function renderDocTunnels(tunnels, bagher) {
  const card = $('docTunnelsCard'), box = $('docTunnelsBox');
  if (!card || !box) return;
  const layer = (name, v) => {
    const cls = v === 'ok' ? 'ok' : (v === 'fail' ? 'fail' : '');
    return '<span class="doc-layer ' + cls + '">' + esc(tr('', name)) + '</span>';
  };
  const verdict = v => v === 'PASS' ? '<span class="badge ok">' + esc(tr('', 'Working')) + '</span>'
    : (v === 'FAIL' ? '<span class="badge err">' + esc(tr('', 'Failing')) + '</span>' : '<span class="badge warn">' + esc(tr('', 'Unreachable')) + '</span>');
  let rows = tunnels.map(t => {
    const l = t.layers || {};
    const lat = t.latency_ms >= 0 ? '<span class="doc-tun-lat">' + t.latency_ms + ' ms</span>' : '';
    return '<div class="doc-tun"><div class="doc-tun-name"><span data-no-i18n>' + esc(t.name || ('tunnel-' + t.id)) + '</span> <span class="doc-tun-eng">' +
      esc(DOC_ENGINE[t.engine] || t.engine || '') + '</span></div>' + verdict(t.verdict) +
      '<div class="doc-layers">' + layer('Service', l.service) + layer('Session', l.session) + layer('Data', l.data) + lat + '</div>' +
      (t.verdict !== 'PASS' && t.reason ? '<div class="doc-tun-reason" data-no-i18n>' + esc(t.reason) + '</div>' : '') + '</div>';
  }).join('');
  if (bagher) {
    const ok = bagher.active && bagher.connected;
    rows += '<div class="doc-tun"><div class="doc-tun-name">Bagher <span class="doc-tun-eng">SSH + FRP</span></div>' +
      (ok ? '<span class="badge ok">' + esc(tr('', 'Working')) + '</span>' : '<span class="badge err">' + esc(tr('', 'Failing')) + '</span>') +
      '<div class="doc-layers">' + layer('Service', bagher.active ? 'ok' : 'fail') + layer('Session', bagher.active ? (bagher.connected ? 'ok' : 'fail') : '') +
      (bagher.latency_ms > 0 ? '<span class="doc-tun-lat">' + bagher.latency_ms.toFixed(1) + ' ms</span>' : '') + '</div></div>';
  }
  card.classList.toggle('hidden', !rows);
  box.innerHTML = rows;
}

// Plain-text report for support chats (always English: it is read by whoever helps).
function doctorReportText(rep) {
  const L = [];
  const p = rep.ping_result || {}, u = rep.underlay || {}, m = rep.mtu_result || {}, k = rep.kernel_audit || {}, s = rep.speed_result || {};
  L.push('Quantum Doctor — ' + (rep.timestamp || '') + ' — score ' + rep.score + '/100 (' + rep.rating + ')');
  L.push('Engine: ' + (rep.engine || '-') + ' · Role: ' + (rep.role || '-'));
  if (p.tested) L.push('Tunnel ping ' + p.target + ': ' + (p.success ? p.avg_rtt.toFixed(1) + ' ms, loss ' + p.packet_loss + '%, jitter ' + p.jitter.toFixed(1) + ' ms' : 'no reply'));
  if (u.tested) L.push('Public IP ping ' + u.target + ': ' + (u.success ? u.avg_rtt.toFixed(1) + ' ms, loss ' + u.packet_loss + '%' : 'no reply'));
  if (m.tested) L.push('MTU: interface ' + m.interface + ', largest packet ' + (m.max_packet || 'unknown'));
  if (s.tested) L.push('Throughput: ' + s.throughput_mbps + ' Mbps');
  L.push('Kernel: ' + (k.congestion_alg || '?') + ', MSS ' + (k.mss_rule || 'none') + ', forwarding ' + (k.ip_forwarding ? 'on' : 'off') + ', somaxconn ' + k.somaxconn + ', nofile ' + k.limit_nofile);
  (rep.tunnels || []).forEach(t => L.push('Tunnel ' + t.name + ' [' + t.engine + ']: ' + t.verdict + (t.reason ? ' — ' + t.reason : '')));
  if (rep.bagher) L.push('Bagher: ' + (rep.bagher.active ? 'running' : 'stopped') + ', ' + (rep.bagher.connected ? 'connected' : 'not connected'));
  const f = rep.findings || [];
  L.push(f.length ? 'Findings:' : 'Findings: none');
  f.forEach(x => L.push('- [' + x.severity + '] ' + x.title + (x.fix ? ' → ' + x.fix : '')));
  (rep.notes || []).forEach(n => L.push('Note: ' + n));
  if (rep.last_error) L.push('Last tunnel error: ' + rep.last_error.code + ' ' + rep.last_error.time + ' ' + (rep.last_error.detail || ''));
  return L.join('\n');
}

// ---- Reverse path (Phase 4): diagnosis cards + dry-run / apply ----
function revVerdictBadge(v) {
  if (v === 'HEALTHY') return '<span class="badge ok"><span class="dot"></span>HEALTHY</span>';
  if (v === 'UNKNOWN') return '<span class="badge dim">UNKNOWN</span>';
  return '<span class="badge warn"><span class="dot"></span>' + esc(v) + '</span>';
}
function renderRevPath(entries) {
  const box = $('docRevPathBox');
  if (!box) return;
  const card = $('docRevPathCard');
  if (card) card.classList.toggle('hidden', !entries || !entries.length); // hubs with peers only
  if (!entries || !entries.length) { box.innerHTML = ''; return; }
  box.innerHTML = entries.map(e => {
    const d = e.diagnosis || {};
    const ev = (d.evidence || []).map(x => '<div class="qs-hint">· ' + esc(x) + '</div>').join('');
    const fix = d.suggested_fix ? '<div class="qs-hint">Fix: ' + esc(d.suggested_fix) + '</div>' : '';
    const btn = (d.verdict && d.verdict !== 'HEALTHY' && d.verdict !== 'UNKNOWN')
      ? '<div class="u-flex u-gap-8 u-mt-8 u-wrap">'
        + '<button class="quantum-btn quantum-btn-secondary u-btn-xs" onclick="revFix(' + e.peer_id + ',false)">Show plan</button>'
        + '<button class="quantum-btn quantum-btn-primary u-btn-xs" onclick="revFix(' + e.peer_id + ',true)">Apply fix</button>'
        + '</div><div class="qs-hint" id="revSteps' + e.peer_id + '"></div>'
      : '';
    return '<div class="det-card u-col-full"><div class="det-head"><span>' + esc(e.name || ('peer-' + e.peer_id)) + '</span>'
      + revVerdictBadge(d.verdict) + '</div>'
      + '<div class="qs-hint">confidence: ' + esc(d.confidence || '?') + ' · checked: ' + esc(e.checked || '?') + '</div>'
      + ev + fix + btn + '</div>';
  }).join('');
}
async function revFix(peerId, apply) {
  const out = $('revSteps' + peerId);
  if (out) out.textContent = apply ? 'Applying…' : 'Planning…';
  try {
    const r = await api('/api/revpath/fix', { peer_id: peerId, apply: !!apply });
    const steps = (r.steps || []).map(s => (s.ok ? '✓ ' : '✗ ') + s.action + ': ' + (s.detail || '')).join('\n');
    const head = r.dry_run ? 'Plan (nothing applied):\n' : ('Before: ' + ((r.before || {}).verdict || '?') + ' → After: ' + ((r.after || {}).verdict || '?') + '\n');
    if (out) out.innerHTML = '<pre class="qs-hint u-pre-wrap">' + esc(head + steps) + '</pre>';
    if (r.after) await loadDoctor(false);
  } catch (e) { if (out) out.textContent = e.message; reportErr('revpath', e); }
}

// ---- Tunnel Health: cached result on open, POST on demand ----
function renderTunnelHealth(res) {
  const box = $('thBox'), meta = $('thMeta');
  if (!box) return;
  const rows = (res && res.tunnels) || [];
  if (meta) meta.textContent = res && res.checked ? tr('', 'Checked') + ' ' + docAgo(res.checked) : tr('', 'Not tested yet');
  if (!rows.length) {
    if (res && res.checked) box.innerHTML = '<div class="qs-hint">' + esc(tr('', 'No tunnels found on this server.')) + '</div>';
    return;
  }
  const layer = (name, v) => '<span class="doc-layer ' + (v === 'ok' ? 'ok' : (v === 'fail' ? 'fail' : '')) + '">' + esc(tr('', name)) + '</span>';
  const verdict = v => v === 'PASS' ? '<span class="badge ok">' + esc(tr('', 'Working')) + '</span>'
    : (v === 'FAIL' ? '<span class="badge err">' + esc(tr('', 'Failing')) + '</span>' : '<span class="badge warn">' + esc(tr('', 'Unreachable')) + '</span>');
  box.innerHTML = rows.map(t => {
    const l = t.layers || {};
    const lat = t.latency_ms >= 0 ? '<span class="doc-tun-lat">' + t.latency_ms + ' ms' + (t.latency_kind ? ' · ' + esc(t.latency_kind) : '') + '</span>' : '';
    return '<div class="doc-tun"><div class="doc-tun-name"><span data-no-i18n>' + esc(t.name || ('tunnel-' + t.id)) + '</span> <span class="doc-tun-eng">' +
      esc(LS_ENGINE[t.engine] || t.engine || '') + '</span></div>' + verdict(t.verdict) +
      '<div class="doc-layers">' + layer('Service', l.service) + layer('Session', l.session) + layer('Data', l.data) + lat + '</div>' +
      (t.reason && t.verdict !== 'PASS' ? '<div class="doc-tun-reason" data-no-i18n>' + esc(t.reason) + '</div>' : '') + '</div>';
  }).join('');
}
async function loadTunnelHealth() {
  try { renderTunnelHealth(await api('/api/tunnel-health?cached=1')); }
  catch (e) { reportErr('tunnel-health', e); }
}
async function runTunnelHealthClick() {
  const btn = $('thRunBtn');
  if (btn) { btn.disabled = true; btn.textContent = tr('', 'Testing…'); }
  try { renderTunnelHealth(await api('/api/tunnel-health/run', {})); }
  catch (e) { toastErr(tr('', 'Tunnel health test failed'), e.message || e); reportErr('tunnel-health', e); }
  finally { if (btn) { btn.disabled = false; btn.textContent = tr('', 'Test All Tunnels'); } }
}
(function initTunnelHealthEvents() {
  const b = $('thRunBtn');
  if (b) b.addEventListener('click', runTunnelHealthClick);
})();



// ---- Server usage and named topology attribution, retained for 7 days ----
let usageTimer = null;
// Usage columns: one per day for the 7-day range, else the minute points
// folded into at most 36 columns. Each column stacks received over sent.
function usageCols(d, tot) {
  if ((d.range || '7d') === '7d') {
    if (Array.isArray(tot.days) && tot.days.length) {
      return tot.days.map(x => ({ rx: x.rx, tx: x.tx, label: x.day.slice(5), title: x.day }));
    }
    const days = new Map();
    (tot.points || []).forEach(p => {
      if (!p || p.rx == null || p.tx == null || !Number.isFinite(p.t)) return;
      const day = new Date(p.t * 1000).toISOString().slice(0, 10);
      const row = days.get(day) || { rx: 0, tx: 0, label: day.slice(5), title: day };
      row.rx += p.rx; row.tx += p.tx; days.set(day, row);
    });
    return [...days.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(x => x[1]);
  }
  const pts = (tot.points || []).filter(p => p && p.rx != null && p.tx != null && Number.isFinite(p.t));
  if (!pts.length) return [];
  const n = Math.min(36, pts.length), per = Math.ceil(pts.length / n), out = [];
  for (let i = 0; i < pts.length; i += per) {
    const g = pts.slice(i, i + per);
    const t = new Date(g[0].t * 1000);
    const hm = String(t.getHours()).padStart(2, '0') + ':' + String(t.getMinutes()).padStart(2, '0');
    out.push({ rx: g.reduce((a, p) => a + p.rx, 0), tx: g.reduce((a, p) => a + p.tx, 0), label: hm, title: hm });
  }
  return out;
}
function usageChart(cols) {
  if (!cols.length) return '';
  const max = Math.max(1, ...cols.map(c => c.rx + c.tx));
  const every = Math.ceil(cols.length / 8); // at most ~8 labels
  return '<div class="ug-chart" role="img" aria-label="' + esc(tr('', 'Traffic over time')) + '">' +
    cols.map((c, i) => {
      const sum = c.rx + c.tx;
      const h = sum ? Math.max(3, Math.round((sum / max) * 100)) : 0;
      const r = sum ? Math.round((c.rx / sum) * 100) : 0;
      return '<div class="ug-col" title="' + esc(c.title + ' — ↓ ' + fmtBytes(c.rx) + ' · ↑ ' + fmtBytes(c.tx)) + '">' +
        '<div class="ug-stack" style="--h:' + h + '%;--r:' + r + '%"><i class="r"></i><i class="t"></i></div>' +
        '<span class="ug-x">' + (i % every === 0 ? esc(c.label) : '') + '</span></div>';
    }).join('') + '</div>';
}
function renderUsage(d) {
  const box = $('usageBody');
  if (!box) return;
  d = d || {};
  // Physical server totals are independent of topology/tunnel interface sums.
  const tot = d.server_total || {}, win = d.server_window || {};
  const valid = v => typeof v === 'number' && Number.isFinite(v) && v >= 0;
  const value = (row, key) => row.known === true && valid(row[key]) ? row[key] : null;
  const sumOf = row => {
    const total = value(row, 'total'), rx = value(row, 'rx'), tx = value(row, 'tx');
    return total != null ? total : rx != null && tx != null ? rx + tx : null;
  };
  const bytes = v => v == null ? tr('dash_unknown', 'Unknown') : fmtBytes(v);
  const sum = sumOf(tot), windowSum = sumOf(win);
  const rows = Array.isArray(d.topologies) ? d.topologies.slice() : [];
  // The unassigned bucket is only a fallback for a live tunnel outside every
  // named topology; never render it as an empty placeholder row. Unknown
  // traffic stays unknown: unreadable or stale-only records (a deleted tunnel
  // or topology is purged server-side) must never resurrect the row, so it
  // needs a live tunnel AND measured nonzero traffic.
  const un = d.unassigned;
  if (un && un.tunnel_count > 0 && un.known === true &&
      ((valid(un.rx) && un.rx > 0) || (valid(un.tx) && un.tx > 0))) {
    rows.push({ ...un, name: tr('', 'Unassigned tunnels') });
  }
  const top = Math.max(1, ...rows.map(l => sumOf(l) || 0));
  const list = rows.map(l => {
    const s = sumOf(l), rx = value(l, 'rx'), tx = value(l, 'tx');
    const w = s != null ? Math.round(s / top * 100) : 0, r = s > 0 && rx != null ? Math.round(rx / s * 100) : 0;
    const count = valid(l.tunnel_count) ? l.tunnel_count + ' ' + tr('', 'tunnels') : '';
    return '<div class="ug-row' + (s === 0 ? ' zero' : '') + '">' +
      '<div class="ug-name"><b data-no-i18n>' + esc(l.name || l.id || tr('usage_topology', 'Topology')) + '</b><small>' +
      esc([count, s == null ? tr('dash_unknown', 'Unknown') : ''].filter(Boolean).join(' · ')) + '</small></div>' +
      '<div class="ug-bar" aria-hidden="true"><span style="--w:' + w + '%;--r:' + r + '%"><i class="r"></i><i class="t"></i></span></div>' +
      '<span class="ug-n ug-in">↓ ' + esc(bytes(rx)) + '</span><span class="ug-n ug-out">↑ ' + esc(bytes(tx)) + '</span>' +
      '<span class="ug-n sum">' + esc(bytes(s)) + '</span></div>';
  }).join('');
  box.innerHTML =
    '<div class="ug-stats">' +
      '<div class="ug-stat"><span>' + esc(tr('usage_total', 'Server total')) + '</span><b>' + esc(bytes(sum)) + '</b><small>' + esc(tr('usage_since', 'Since reliable collection started')) + '</small></div>' +
      '<div class="ug-stat ug-in"><span>↓ ' + esc(tr('usage_in', 'Received')) + '</span><b>' + esc(bytes(value(tot, 'rx'))) + '</b></div>' +
      '<div class="ug-stat ug-out"><span>↑ ' + esc(tr('usage_out', 'Sent')) + '</span><b>' + esc(bytes(value(tot, 'tx'))) + '</b></div>' +
    '</div>' +
    '<p class="qs-hint">' + esc(tr('usage_range', 'Selected range')) + ' · ' + esc(bytes(windowSum)) + '</p>' +
    (win.known === true ? usageChart(usageCols(d, win)) : '<p class="qs-hint">' + esc(tr('usage_unavailable', 'Server traffic is unavailable.')) + '</p>') +
    '<div class="ug-legend"><span class="r">' + esc(tr('usage_in', 'Received')) + '</span><span class="t">' + esc(tr('usage_out', 'Sent')) + '</span></div>' +
    '<p class="qs-hint">' + esc(tr('usage_grouping_hint', 'Topology traffic uses current tunnel assignments and may differ from physical server traffic.')) + '</p>' +
    (d.topology_error ? '<p class="qs-hint">' + esc(tr('usage_topologies_unavailable', 'Topology traffic is unavailable.')) + '</p>' : '') +
    '<div class="ug-list"><div class="ug-head"><span>' + esc(tr('usage_topology', 'Topology')) + '</span><span></span><span>↓ ' + esc(tr('usage_in', 'Received')) +
    '</span><span>↑ ' + esc(tr('usage_out', 'Sent')) + '</span><span>' + esc(tr('usage_sum', 'Total')) + '</span></div>' + list + '</div>';
}
async function loadUsage() {
  try {
    const r = ($('usageRange') || {}).value || '7d';
    renderUsage(await api('/api/traffic/usage?range=' + encodeURIComponent(r)));
  } catch (e) { reportErr('usage', e); }
}
(function initUsage() {
  const sel = $('usageRange');
  if (sel) sel.addEventListener('change', loadUsage);
  if (!usageTimer) usageTimer = setInterval(() => {
    const t = document.getElementById("usageCard")?.closest("section");
    if (t && !t.hidden && !document.hidden) loadUsage();
  }, 60000);
})();

// ---- Speed and volume limits per foreign server (limits.go) ----
// One rule per server IP: a rate for both directions and/or a volume that
// cuts the server's links when used up, reset monthly or by hand.
let _limitsData = null, limitsTimer = null;
const fmtGB = n => {
  n = +n || 0;
  if (n >= 1e12) return (n / 1e12).toFixed(2) + ' TB';
  if (n >= 1e9) return (n / 1e9).toFixed(2) + ' GB';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + ' MB';
  return Math.round(n / 1e3) + ' KB';
};
const fmtMbit = bps => {
  const m = (+bps || 0) * 8 / 1e6;
  return (m >= 100 ? Math.round(m) : m.toFixed(m >= 10 ? 1 : 2)) + ' Mbit/s';
};
function limLinkName(k) {
  if (k === 'main') return tr('', 'Main tunnel');
  const m = /^(peer|bagher|xray)-(\d+)$/.exec(k);
  if (!m) return k;
  return { peer: tr('', 'Peer'), bagher: 'Bagher', xray: 'Xray' }[m[1]] + ' ' + m[2];
}
const limDate = sec => new Date(sec * 1000).toLocaleDateString(currentLang === 'fa' ? 'fa-IR' : undefined, { month: 'short', day: 'numeric' });
function limRow(s) {
  const r = s.rule, ip = s.ip;
  const used = r ? r.used_rx + r.used_tx : 0;
  const q = r && r.quota_gb > 0 ? r.quota_gb * 1e9 : 0;
  const pct = q ? Math.min(100, used / q * 100) : 0;
  const [cls, label] = !r ? ['dim', tr('', 'Unlimited')]
    : r.blocked ? ['err', tr('', 'Cut: volume used up')]
    : q && pct >= 90 ? ['warn', tr('', '90% of the volume used')]
    : s.orphan ? ['dim', tr('', 'No tunnel to it now')]
    : ['info', tr('', 'Limited')];
  const rate = r && r.rate_mbit > 0 ? r.rate_mbit : 0;
  const live = r ? Math.max(s.speed_rx, s.speed_tx) * 8 / 1e6 : 0;
  const lp = rate ? Math.min(100, live / rate * 100) : 0;
  const meter = (p, c) => `<div class="lm-meter ${c}" aria-hidden="true"><i style="--p:${p.toFixed(1)}%"></i></div>`;
  const speed = `<div class="lm-box"><div class="lm-k"><span>${esc(tr('', 'Speed'))}</span><b class="lm-num">${rate ? esc(rate + ' Mbit/s') : esc(tr('', 'Unlimited'))}</b></div>` +
    meter(lp, rate ? (lp >= 95 ? 'warn' : '') : 'inf') +
    `<div class="lm-sub">${r ? '<span class="lm-num">↓ ' + esc(fmtMbit(s.speed_rx)) + ' · ↑ ' + esc(fmtMbit(s.speed_tx)) + '</span>' : esc(tr('', 'Not measured: no limit set'))}</div></div>`;
  const vol = `<div class="lm-box"><div class="lm-k"><span>${esc(tr('', 'Volume'))}</span><b class="lm-num">${q ? esc(fmtGB(used) + ' / ' + fmtGB(q)) : r ? esc(fmtGB(used)) : esc(tr('', 'Unlimited'))}</b></div>` +
    meter(pct, q ? (r.blocked || pct >= 100 ? 'err' : pct >= 90 ? 'warn' : '') : 'inf') +
    `<div class="lm-sub">${r ? esc((q && r.reset === 'monthly' && s.next_reset ? tr('', 'Resets on') + ' ' + limDate(s.next_reset) : q ? tr('', 'Reset by hand') : tr('', 'No volume limit')) + ' · ' + tr('', 'counted since') + ' ' + limDate(r.period_start)) : ''}</div></div>`;
  const acts = [`<button type="button" class="quantum-btn quantum-btn-secondary u-btn-30" onclick="openLimitEdit(${jsArg(ip)})">${esc(r ? tr('', 'Edit limits') : tr('', 'Set limits'))}</button>`];
  if (r && (used > 0 || r.blocked)) acts.push(`<button type="button" class="quantum-btn quantum-btn-ghost u-btn-30" onclick="limitAction('reset', ${jsArg(ip)})">${esc(tr('', 'Reset usage'))}</button>`);
  if (r) acts.push(`<button type="button" class="quantum-btn quantum-btn-ghost u-btn-30" onclick="limitAction('remove', ${jsArg(ip)})">${esc(tr('', 'Remove limits'))}</button>`);
  return `<div class="lm-row${r && r.blocked ? ' cut' : cls === 'warn' ? ' warn' : ''}">
    <div class="lm-head"><div class="lm-name"><b class="lm-num">${esc(s.name || ip)}</b>${s.name || s.alias ? '<small class="lm-num">' + esc([s.name ? ip : '', s.alias || ''].filter(Boolean).join(' · ')) + '</small>' : ''}</div>
      <div class="lm-links">${(s.links || []).map(k => '<span>' + esc(limLinkName(k)) + '</span>').join('')}</div>
      <span class="badge ${cls}">${esc(label)}</span></div>
    <div class="lm-grid">${speed}${vol}</div>
    <div class="lm-acts">${acts.join('')}</div></div>`;
}
function renderLimits(d) {
  _limitsData = d;
  const box = $('limitsBody');
  if (!box) return;
  const err = $('limitsErr');
  if (err) { err.textContent = d.error ? tr('', 'Limits could not be applied:') + ' ' + d.error : ''; err.classList.toggle('hidden', !d.error); }
  const list = d.servers || [], ruled = list.filter(s => s.rule), cut = ruled.filter(s => s.rule.blocked).length;
  const b = $('limitsBadge');
  if (b) {
    b.className = 'badge ' + (cut ? 'err' : ruled.length ? 'info' : 'dim');
    b.textContent = cut ? cut + ' ' + tr('', 'cut') : ruled.length ? ruled.length + ' ' + tr('', 'limited') : tr('', 'Unlimited');
  }
  box.innerHTML = list.length ? '<div class="lm-list">' + list.map(limRow).join('') + '</div>'
    : '<p class="qs-hint">' + esc(tr('', 'No foreign server yet. Servers show here once a tunnel to them is set up.')) + '</p>';
}
async function loadLimits() {
  try { renderLimits(await api('/api/limits')); } catch (e) { reportErr('limits', e); }
}
(function initLimits() {
  if (!limitsTimer) limitsTimer = setInterval(() => {
    const t = $('tab-tunnel');
    if (t && !t.hidden && !document.hidden) loadLimits();
  }, 10000);
})();
function openLimitEdit(ip) {
  const s = ((_limitsData || {}).servers || []).find(x => x.ip === ip);
  const ov = $('limitModal');
  if (!s || !ov) return;
  const r = s.rule || {};
  $('limitModalTitle').textContent = tr('', 'Limits') + ' — ' + (s.name || ip);
  $('limitModalSrv').innerHTML = '<b class="lm-num">' + esc(ip) + '</b>' + ((s.links || []).length ? ' · ' + s.links.map(k => esc(limLinkName(k))).join(', ') : '');
  const day = $('lmDay');
  if (!day.options.length) for (let i = 1; i <= 28; i++) day.add(new Option(String(i), String(i)));
  const today = new Date().getDate();
  day.value = String(r.reset_day || (today > 28 ? 1 : today));
  $('lmSpeed').value = r.rate_mbit > 0 ? r.rate_mbit : '';
  $('lmQuota').value = r.quota_gb > 0 ? r.quota_gb : '';
  const st = { speed: r.rate_mbit > 0, quota: r.quota_gb > 0, monthly: r.reset !== 'never' || !(r.quota_gb > 0) };
  const err = $('limitModalErr');
  err.classList.add('hidden');
  const press = (off, on, v) => { $(off).setAttribute('aria-pressed', String(!v)); $(on).setAttribute('aria-pressed', String(v)); };
  const sync = () => {
    press('lmSpeedOff', 'lmSpeedOn', st.speed); $('lmSpeedWrap').hidden = !st.speed;
    press('lmQuotaOff', 'lmQuotaOn', st.quota); $('lmQuotaWrap').hidden = !st.quota; $('lmResetSec').hidden = !st.quota;
    press('lmResetNever', 'lmResetMonthly', st.monthly); $('lmDayWrap').hidden = !st.monthly;
  };
  const set = (k, v, focus) => () => { st[k] = v; sync(); if (focus) $(focus).focus(); };
  $('lmSpeedOff').onclick = set('speed', false); $('lmSpeedOn').onclick = set('speed', true, 'lmSpeed');
  $('lmQuotaOff').onclick = set('quota', false); $('lmQuotaOn').onclick = set('quota', true, 'lmQuota');
  $('lmResetNever').onclick = set('monthly', false); $('lmResetMonthly').onclick = set('monthly', true);
  ov.querySelectorAll('.lm-chips button').forEach(b => { b.onclick = () => { $(b.parentNode.dataset.for).value = b.dataset.v; }; });
  sync();
  const close = () => modalHide(ov);
  const save = async () => {
    const body = {
      action: 'set', ip,
      rate_mbit: st.speed ? parseFloat($('lmSpeed').value) : 0,
      quota_gb: st.quota ? parseFloat($('lmQuota').value) : 0,
      reset: st.quota && st.monthly ? 'monthly' : 'never',
      reset_day: parseInt(day.value, 10) || 1,
    };
    const bad = st.speed && !(body.rate_mbit >= 0.1) ? tr('', 'Enter the speed in Mbit/s (at least 0.1).')
      : st.quota && !(body.quota_gb >= 0.01) ? tr('', 'Enter the volume in GB (at least 0.01).') : '';
    if (bad) { err.textContent = bad; err.classList.remove('hidden'); return; }
    const btn = $('limitModalYes');
    btn.disabled = true;
    try {
      renderLimits(await api('/api/limits', body));
      close();
      toastOk(tr('', 'Limits saved'), s.name || ip);
    } catch (e) {
      err.textContent = e.message;
      err.classList.remove('hidden');
    } finally {
      btn.disabled = false;
    }
  };
  $('limitModalYes').onclick = save;
  $('limitModalNo').onclick = close;
  $('limitModalX').onclick = close;
  modalShow(ov, close);
  $(st.speed ? 'lmSpeed' : 'lmSpeedOn').focus();
}
async function limitAction(action, ip) {
  const s = ((_limitsData || {}).servers || []).find(x => x.ip === ip) || {};
  const ask = action === 'reset'
    ? [tr('', 'Reset the used volume?'), tr('', "This server's used volume goes back to 0. If its links were cut, they come back now."), tr('', 'Reset usage')]
    : [tr('', 'Remove the limits?'), tr('', 'This server gets unlimited speed and volume. If its links were cut, they come back now.'), tr('', 'Remove limits')];
  if (!await entConfirm(...ask)) return;
  try {
    renderLimits(await api('/api/limits', { action, ip }));
    toastOk(action === 'reset' ? tr('', 'Usage reset') : tr('', 'Limits removed'), s.name || ip);
  } catch (e) {
    toastErr(tr('', 'Failed'), e.message);
  }
}

async function runDoctor() {
  if (doctorRunning) return;
  doctorRunning = true;
  const btn = $('docRunBtn');
  const label = btn && btn.querySelector('span');
  const t0 = Date.now();
  const tick = () => { if (label) label.textContent = tr('x017', 'Diagnosing…') + ' ' + Math.round((Date.now() - t0) / 1000) + 's'; };
  let timer = null;
  if (btn) { btn.disabled = true; btn.classList.add('doc-pulse'); tick(); timer = setInterval(tick, 1000); }
  try {
    renderDoctor(await api('/api/doctor', { action: 'run' }));
    toastOk(tr('x018', "Diagnostics complete"), `${tr('x019', "Health score")}: ${doctorData && doctorData.rating !== 'unset' ? doctorData.score + '/100' : '—'}`);
  } catch(e) {
    toastErr(tr('x020', "Diagnostics failed"), e.message);
  } finally {
    doctorRunning = false;
    clearInterval(timer);
    if (btn) { btn.disabled = false; btn.classList.remove('doc-pulse'); }
    if (label) label.textContent = tr('doc_run_btn', "Run Diagnostics");
  }
}

async function fixDoctor() {
  const confirmTitle = tr('x022', "Apply Automated Optimizations?");
  const confirmDesc = tr('x023', "Quick Repair enables TCP BBR, adds the MSS clamp if missing, turns on IPv4 forwarding, raises socket limits, restarts a stopped tunnel service and brings a missing GRE interface back. Tunnel settings are not changed.");
  const confirmBtn = tr('x024', "Quick Repair");

  if (!await entConfirm(confirmTitle, confirmDesc, confirmBtn)) return;
  const btn = $('docFixBtn');
  let boxBtn = $('docBoxFixBtn');
  if (btn) {
    btn.disabled = true;
    const sp = btn.querySelector('span');
    if (sp) sp.textContent = tr('x025', "Applying fixes…");
  }
  if (boxBtn) {
    boxBtn.disabled = true;
    const sp = boxBtn.querySelector('span');
    if (sp) sp.textContent = tr('x026', "Applying…");
  }
  try {
    const res = await api('/api/doctor', { action: 'fix' });
    const appliedList = (res && res.fix && res.fix.applied) || (res && res.applied) || [];
    toastOk(tr('x027', "Optimizations applied"),
      appliedList.length > 0 ? appliedList.join(' · ') : (tr('x028', "System stack optimized")));
    if (res && res.report) renderDoctor(res.report);
    else await loadDoctor(true);
    boxBtn = null; // re-rendered
  } catch(e) {
    toastErr(tr('x029', "Fix failed"), e.message);
  } finally {
    if (btn) {
      btn.disabled = false;
      const sp = btn.querySelector('span');
      if (sp) sp.textContent = tr('doc_fix_btn', "Quick Repair");
    }
    if (boxBtn) {
      boxBtn.disabled = false;
      const sp = boxBtn.querySelector('span');
      if (sp) sp.textContent = tr('doc_fix_btn', "Quick Repair");
    }
  }
}

async function toggleIperf() {
  const isRunning = doctorData && doctorData.speed_result && doctorData.speed_result.server_active;
  const action = isRunning ? 'iperf-stop' : 'iperf-start';
  const btn = $('docIperfBtn');
  const txt = $('docIperfTxt');
  if (btn) btn.disabled = true;
  if (txt) txt.textContent = tr('', isRunning ? 'Stopping…' : 'Starting…');
  try {
    const res = await api('/api/doctor', { action });
    toastOk(isRunning ? 'iPerf3 Stopped' : 'iPerf3 Started', (res && res.message) || (isRunning ? 'Server listener stopped' : 'Listening on port 5201'));
    if (doctorData && doctorData.speed_result) { doctorData.speed_result.server_active = !isRunning; renderDoctor(doctorData); }
  } catch(e) {
    toastErr('iPerf3 action failed', e.message);
  } finally {
    if (btn) btn.disabled = false;
    if (txt && doctorData && doctorData.speed_result) {
      txt.textContent = tr('', doctorData.speed_result.server_active ? 'Stop iPerf3 Server' : 'Start iPerf3 Server');
    }
  }
}

if ($('docRunBtn')) $('docRunBtn').onclick = runDoctor;
if ($('docFixBtn')) $('docFixBtn').onclick = fixDoctor;
if ($('docIperfBtn')) $('docIperfBtn').onclick = toggleIperf;
if ($('docCopyBtn')) $('docCopyBtn').onclick = () => { if (doctorData) copyTextSafe(doctorReportText(doctorData), tr('', 'Report copied'), tr('', 'Paste it in a support chat')); };

// boot: if already logged in, status works; else show login
(async () => {
  try { await api('/api/status'); showApp(); bootRestoreTab(); refresh(); loadSetupDefaults(); loadVersion(); termFlagRefresh(); tlsRefresh(); twofaRefresh(); idleRefresh(); termAllowRefresh(); alertsRefresh(); metricsRefresh(); histRefresh(); advisorRefresh(); }
  catch(e) { showLogin(); }
})();
// light pollers: skip when the tab is in the background (background tabs
// throttle timers anyway and would wake queuing overlapping refreshes);
// clear the chart cache on hide so a long-hidden tab does not burst on return.
// Pollers (makePoller): skip while hidden, exponential backoff up to 60s on failure, immediate run on return.
makePoller(async () => { if ($('app').classList.contains('hidden')) return true; return await refresh(); }, 15000);
armLogFollow();
makePoller(async () => { if ($('app').classList.contains('hidden') || $('tab-dashboard').hidden) return true; return await refreshDash(); }, 5000);
document.addEventListener('visibilitychange', () => {
  const badge = $('chartLiveBadge');
  const cv = $('trafficChart');
  if (badge) {
    const paused = document.hidden || (cv && !!cv._isDown);
    badge.classList.toggle('is-paused', paused);
    const txt = badge.querySelector('.live-txt');
    if (txt) txt.textContent = tr('', paused ? 'Paused' : 'Live');
  }
  if (document.hidden) {
    if (cv) {
      cv._hist = null;
      if (cv._animId) { cancelAnimationFrame(cv._animId); cv._animId = null; }
    }
  }
  // resume: makePoller() re-runs refresh/refreshDash/rs-logs immediately on visibility
});

// Live Activity Stream: journal lines -> {time, source, level, message},
// newest first. Redraws only when the lines change and holds still while the
// pointer is over the list, so reading or selecting text is not interrupted.
const RS_SRC = [
  [/^frps/, 'FRPS', 'src-frps'], [/^frpc/, 'FRPC', 'src-frpc'],
  [/^backhaul/, 'BH', 'src-bh'], [/^gre-tunnel|^ip$/, 'GRE', 'src-gre'],
  [/^quantum-watchdog|watchdog/, 'WD', 'src-wd'], [/^gre-panel|^quantum-panel|^quantum-agent|^quantum/, 'PANEL', ''],
];
function rsParse(line) {
  // journalctl short format: "Oct 18 03:54:17 host unit[pid]: message"
  const m = line.match(/^[A-Z][a-z]{2}\s+\d{1,2}\s+(\d{2}:\d{2}:\d{2})\s+\S+\s+([^\s:[]+)(?:\[\d+\])?:\s?(.*)$/);
  let time = '', unit = '', msg = line;
  if (m) { time = m[1]; unit = m[2]; msg = m[3]; }
  else { const t = line.match(/\b(\d{2}:\d{2}:\d{2})\b/); if (t) time = t[1]; }
  // systemd's own lines ("Started frps.service") belong to the unit they name.
  if (unit === 'systemd') { const u = msg.match(/\b(frps|frpc|backhaul[\w-]*|gre-tunnel|gre-panel|quantum-panel|gre-agent|quantum-agent|quantum-watchdog)\b/); unit = u ? u[1] : 'systemd'; }
  let level = '';
  const lv = msg.match(/^\d{4}\/\d{2}\/\d{2} \d{2}:\d{2}:\d{2}(?:\.\d+)? \[([A-Z])\]/);
  if (lv) level = lv[1] === 'E' ? 'err' : lv[1] === 'W' ? 'warn' : '';
  else if (/\blevel=(error|fatal)|\[(ERROR|FATAL|CMD-ERROR)\]|\bpanic:|\b(failed|failure)\b/i.test(msg)) level = 'err';
  else if (/\blevel=warn|\[(WARN|WARNING)\]|\bwarning\b/i.test(msg)) level = 'warn';
  // Drop the program's own timestamp, level and source-file prefix.
  const kv = msg.match(/\bmsg="((?:[^"\\]|\\.)*)"/); // logrus: time=... level=... msg="..."
  if (kv) msg = kv[1].replace(/\\"/g, '"');
  msg = msg.replace(/^\d{4}\/\d{2}\/\d{2} \d{2}:\d{2}:\d{2}(?:\.\d+)?\s*/, '')
    .replace(/^\[[A-Z]\]\s*/, '').replace(/^(?:\[[\w./:-]+\]\s*)+/, '').trim();
  let src = unit ? unit.toUpperCase().slice(0, 8) : 'LOG', cls = '';
  for (const [re, label, c] of RS_SRC) if (re.test(unit)) { src = label; cls = c; break; }
  return { time, src, cls, level, msg: msg || line };
}
const rsState = { sig: '', hover: false, filter: 'all', events: [] };
try { if (lsGet('quantum_rs_filter') === 'issues') rsState.filter = 'issues'; } catch (e) { /* storage blocked */ }
function rsLive() {
  const el = $('rsLive'); if (!el) return;
  const paused = rsState.hover || document.hidden;
  el.classList.toggle('is-paused', paused);
  el.querySelector('.rs-live-txt').textContent = paused ? tr('rs_paused', 'Paused') : tr('rs_live', 'Live');
}
function rsDraw() {
  const rs = $('rsLogs'); if (!rs) return;
  const evs = rsState.events;
  const issues = evs.filter(e => e.level).length;
  const cnt = $('rsIssueCount');
  if (cnt) { cnt.textContent = String(issues); cnt.classList.toggle('hidden', !issues); }
  document.querySelectorAll('[data-rs-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.rsFilter === rsState.filter)));
  const shown = rsState.filter === 'issues' ? evs.filter(e => e.level) : evs;
  if (!shown.length) {
    rs.innerHTML = rsState.filter === 'issues'
      ? stateEmpty({ title: tr('rs_no_issues', 'No issues'), msg: tr('rs_no_issues_sub', 'No errors or warnings in the latest events.'), compact: true })
      : stateEmpty({ title: tr('rs_empty_title', 'No log lines yet'), msg: tr('rs_waiting_sys', 'Waiting for system logs...'), compact: true });
    return;
  }
  rs.innerHTML = shown.map(e =>
    '<div class="rs-ev' + (e.level ? ' lvl-' + e.level : '') + '">'
    + '<div class="rs-ev-meta"><span class="rs-src ' + e.cls + '">' + esc(e.src) + '</span>'
    + (e.time ? '<time class="rs-ev-time">' + esc(e.time) + '</time>' : '') + '</div>'
    + '<div class="rs-ev-msg" dir="ltr" title="' + esc(e.msg) + '">' + esc(e.msg) + '</div></div>').join('');
}
async function refreshRightSidebarLogs() {
  rsLive();
  if (document.hidden || window.innerWidth < 1200 || rsIsHidden() || rsState.hover) return true;
  const rs = $('rsLogs');
  try {
    const s = await api('/api/logs?svc=stream&n=40');
    if (!rs) return true;
    const lines = (s.lines || (s.logs ? s.logs.trim().split('\n') : [])).filter(l => l && !/^-- /.test(l));
    const up = $('rsUpdated');
    if (up) { const d = new Date(); up.textContent = tr('rs_updated', 'Updated') + ' ' + [d.getHours(), d.getMinutes(), d.getSeconds()].map(n => String(n).padStart(2, '0')).join(':'); }
    const retryEl = document.getElementById('rsRetry'); if (retryEl) retryEl.remove();
    const sig = lines.join('\n');
    if (sig === rsState.sig && rs.querySelector('.rs-ev, .ent-empty')) return true;
    rsState.sig = sig;
    rsState.events = lines.map(rsParse).reverse();
    rsDraw();
    return true;
  } catch(e) {
    // Soft error: keep last-good events and show a quiet retry line; a hard
    // error card only replaces an empty stream. Transient 401s after a
    // controller restart must not wipe the panel.
    if (rs && rsState.events.length) {
      if (!document.getElementById('rsRetry')) {
        const d = document.createElement('div');
        d.id = 'rsRetry'; d.className = 'u-hint-12'; d.dir = 'auto';
        d.textContent = tr('rs_retrying', 'Connection interrupted — retrying…');
        rs.prepend(d);
      }
    } else {
      reportErr('rslogs', e);
      if (rs && !rs.querySelector('.rs-ev')) rs.innerHTML = stateError(e.message, 'rslogs', true);
    }
    return false;
  }
}
if ($('rsLogs')) {
  $('rsLogs').addEventListener('mouseenter', () => { rsState.hover = true; rsLive(); });
  $('rsLogs').addEventListener('mouseleave', () => { rsState.hover = false; rsLive(); refreshRightSidebarLogs(); });
}
document.querySelectorAll('[data-rs-filter]').forEach(b => b.onclick = () => {
  rsState.filter = b.dataset.rsFilter;
  try { localStorage.setItem('quantum_rs_filter', rsState.filter); } catch (e) { /* storage blocked */ }
  rsDraw();
});
if ($('rsOpenLogs')) $('rsOpenLogs').onclick = () => goTab('logs');
makePoller(refreshRightSidebarLogs, 3000);
setTimeout(refreshRightSidebarLogs, 300);

// ============================================================
// Live Activity Stream: closable, restorable from Logs
// ============================================================
function rsIsHidden() { return document.documentElement.dataset.rs === '0'; }
function rsSync() {
  const hid = rsIsHidden();
  const b = $('rsToggleBtn');
  if (b) { b.textContent = tr(hid ? 'rs_btn_show' : 'rs_btn_hide', hid ? 'Show' : 'Hide'); b.setAttribute('aria-pressed', hid ? 'false' : 'true'); }
}
function rsSet(hidden, silent) {
  hidden = true; // demo review: the Live Activity Stream is removed from the UI

  document.documentElement.dataset.rs = hidden ? '0' : '1';
  try { localStorage.setItem('quantum_rs_hidden', hidden ? '1' : '0'); } catch (e) { /* storage blocked: choice lasts this session */ }
  rsSync();
  if (hidden && !silent) toastOk(tr('rs_hidden_toast', 'Live Activity Stream hidden'), tr('rs_hidden_sub', 'Bring it back from Logs \u2192 Live Activity Stream'));
  if (!hidden) refreshRightSidebarLogs();
}
$('rsClose').onclick = () => rsSet(true);
$('rsToggleBtn').onclick = () => rsSet(!rsIsHidden(), true);
rsSync();

// ============================================================
// Accent presets (contrast-checked; see enterprise.css)
// ============================================================
const ACCENTS = [
  ['blue', 'hsl(217 91% 60%)'], ['indigo', 'hsl(243 75% 62%)'], ['violet', 'hsl(265 83% 60%)'], ['rose', 'hsl(341 75% 50%)'],
  ['emerald', 'hsl(160 84% 36%)'], ['teal', 'hsl(178 80% 34%)'], ['orange', 'hsl(22 90% 46%)'],
];
function accCurrent() { return document.documentElement.dataset.acc || 'blue'; }
function accSet(name) {
  if (name === 'blue') delete document.documentElement.dataset.acc; else document.documentElement.dataset.acc = name;
  try { if (name === 'blue') localStorage.removeItem('quantum_accent'); else localStorage.setItem('quantum_accent', name); } catch (e) { /* storage blocked: choice lasts this session */ }
  accRender();
  try { if (typeof refreshDash === 'function') refreshDash(); } catch (e) { /* dashboard repaints on its next poll */ }
}
function accRender() {
  const g = $('accGrid'); if (!g) return;
  const cur = accCurrent();
  g.innerHTML = ACCENTS.map(([n, c]) => {
    const label = tr('acc_' + n, n);
    return '<button type="button" role="radio" class="acc-sw" data-acc="' + n + '" aria-checked="' + (n === cur) + '" aria-label="' + esc(label) + '" title="' + esc(label) + '" style="--sw:' + c + '"><span class="acc-dot"></span><span class="acc-name">' + esc(label) + '</span></button>';
  }).join('');
}
$('accGrid').addEventListener('click', e => { const b = e.target.closest('.acc-sw'); if (b) accSet(b.dataset.acc); });
$('accGrid').addEventListener('keydown', e => {
  if (!/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return;
  const names = ACCENTS.map(a => a[0]); const rtl = document.documentElement.dir === 'rtl';
  const fwd = (e.key === 'ArrowRight') !== rtl && e.key !== 'ArrowLeft' || e.key === 'ArrowDown';
  const i = names.indexOf(accCurrent()); const n = (i + (fwd ? 1 : -1) + names.length) % names.length;
  e.preventDefault(); accSet(names[n]);
  const nb = $('accGrid').querySelector('[data-acc="' + names[n] + '"]'); if (nb) nb.focus();
});
accRender();


// ============================================================
// Fleet: health hero + topology + per-server sparklines (Tunnel tab).
// Display only. Data: /api/fleet (server-persisted ping history).
// Hidden entirely when there are no peer tunnels (e.g. foreign server).
// ============================================================
const FLEET_COL = { healthy: 'var(--ok)', degraded: 'var(--wr)', down: 'var(--er)' };
function fleetFmt(k, vars) { let t = tr(k, k); for (const x in (vars || {})) t = t.replace('{' + x + '}', vars[x]); return t; }
function fleetSpark(h) {
  const W = 120, H = 36, P = 3, MAX = 60;
  if (!h || h.length < 2) return '<div class="fl-nodata">' + esc(tr('fleet_nodata', 'Collecting data…')) + '</div>';
  // downsample to <= MAX buckets (avg of answered pings; a bucket with any loss keeps a loss mark)
  const step = Math.max(1, Math.ceil(h.length / MAX)), pts = [];
  for (let i = 0; i < h.length; i += step) {
    const b = h.slice(i, i + step), ok = b.filter(x => x.ms >= 0);
    pts.push({ ms: ok.length ? ok.reduce((a, x) => a + x.ms, 0) / ok.length : -1, loss: ok.length < b.length });
  }
  const vals = pts.filter(p => p.ms >= 0).map(p => p.ms);
  const lo = vals.length ? Math.min(...vals) : 0, hi = vals.length ? Math.max(...vals) : 1, span = Math.max(hi - lo, 5);
  const x = i => P + (W - 2 * P) * (pts.length === 1 ? 1 : i / (pts.length - 1));
  const y = v => H - P - (H - 2 * P) * ((v - lo) / span);
  let d = '', pen = false, lossMarks = '';
  pts.forEach((p, i) => {
    if (p.ms < 0) { pen = false; lossMarks += '<line x1="' + x(i).toFixed(1) + '" x2="' + x(i).toFixed(1) + '" y1="' + (H - P - 4) + '" y2="' + (H - P) + '" class="fl-loss"/>'; return; }
    d += (pen ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.ms).toFixed(1); pen = true;
  });
  const area = d && vals.length > 1 ? '<path d="' + d + ' L' + x(pts.length - 1).toFixed(1) + ' ' + (H - P) + ' L' + x(0).toFixed(1) + ' ' + (H - P) + ' Z" class="fl-area"/>' : '';
  return '<svg class="fl-spark" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' + area + '<path d="' + d + '" class="fl-line" vector-effect="non-scaling-stroke"/>' + lossMarks + '</svg>';
}
// The fleet map is the dashboard's map (heroTopo): the same wires, packets and
// node cards, so the hub looks the same wherever it is drawn.
function fleetLinks(nodes) {
  const peers = tunPeerCache || [], L = window._lastLocal || {};
  return nodes.map(n => {
    const p = peers.find(x => x.id === n.id);
    const ms = fleetMs(n) >= 0 ? Math.round(fleetMs(n)) + ' ms' : '';
    return {
      key: n.engine === 'matrix' ? 'matrix' : p ? String(n.id) : 'main', name: n.name, ip: n.remote_pub || '',
      state: n.health === 'healthy' ? 'ok' : n.health === 'degraded' ? 'warn' : 'down',
      eng: n.engine === 'matrix' ? 'Matrix' : /backhaul/.test(n.engine || '') ? 'Backhaul' : 'FRP', gre: n.engine !== 'backhaul' && n.engine !== 'matrix',
      lat: ms, rate: n.engine === 'matrix' ? linkRate('matrix-qmx0', n.rx, n.tx, _statusCountersAt) : p ? linkRate('p' + p.id, p.rx, p.tx, _statusCountersAt) : linkRate('main', L.rx, L.tx, _statusCountersAt),
    };
  });
}
function fleetRender(d) {
  const card = $('fleetCard'); if (!card) return;
  const nodes = (d && d.nodes) || [];
  card.hidden = !nodes.length;
  if (!nodes.length) return;
  const t = nodes.length, h = d.healthy || 0, bad = t - h;
  const state = h === t ? 'healthy' : (d.down === t ? 'down' : 'degraded');
  const ring = $('fleetRing');
  ring.style.setProperty('--p', Math.round(h * 100 / t));
  ring.style.setProperty('--c', FLEET_COL[state]);
  ring.setAttribute('aria-label', fleetFmt('fleet_ring_aria', { h, t }));
  $('fleetRingNum').textContent = h + '/' + t;
  const sum = $('fleetSum');
  sum.textContent = h === t ? tr('fleet_all_ok', 'All servers healthy') : (d.down === t ? tr('fleet_all_down', 'All servers are down') : fleetFmt('fleet_some', { n: bad, t }));
  sum.style.color = FLEET_COL[state];
  $('fleetMeta').textContent = fleetFmt('fleet_meta', { time: String(d.checked || '').slice(11, 19) + ' UTC', s: d.interval_s || 15 }) + (d.snapshot_age_ms >= 0 ? ' · ' + tr('fleet_updated', 'updated') + ' ' + Math.round(d.snapshot_age_ms / 1000) + 's ' + tr('fleet_ago', 'ago') : '');
  const topo = $('fleetTopo');
  topo.innerHTML = heroTopo(fleetLinks(nodes), tr('fleet_hub', 'Iran hub'), d.hub || '');
  topo.querySelectorAll('[data-goto-link]').forEach(b => b.onclick = () => {
    if (b.dataset.gotoLink === 'matrix') openTunnelDetail('matrix');
    else gotoPeerCard(b.dataset.gotoLink || 'main');
  });
  $('fleetGrid').innerHTML = nodes.map(n => {
    const st = n.stats || {}, ms = fleetMs(n) >= 0 ? Math.round(fleetMs(n)) : null;
    const eng = n.engine === 'matrix' ? 'Matrix (tinc mesh)' : n.engine === 'backhaul' ? 'Backhaul (no GRE)' : n.engine === 'gre-backhaul' ? 'Backhaul (with GRE)' : 'FRP';
    const cls = n.health === 'healthy' ? 'ok' : n.health === 'degraded' ? 'warn' : 'err';
    return '<article class="fl-card fl-' + n.health + '" aria-label="' + esc(n.name) + '"' + (reasonsTip(n) ? ' title="' + reasonsTip(n) + '"' : '') + '>'
      + '<header class="fl-head"><span class="fl-name" title="' + esc(n.name) + '">' + esc(n.name) + '</span><span class="badge ' + cls + '"><span class="dot"></span>' + esc(tr('fleet_' + n.health, n.health)) + '</span></header>'
      + '<div class="fl-ip mono">' + esc(n.remote_pub || '—') + ' · ' + esc(eng) + (n.transport ? ' · ' + esc(n.transport) : '') + (n.frp_only ? ' · ' + esc(tr('fleet_frp_only', 'FRP only')) : '') + (n.icmp_filtered ? ' · ' + esc(tr('fleet_icmp_filtered', 'ICMP filtered')) : '') + '</div>'
      + '<div class="fl-ms"><b>' + (ms != null ? ms : '—') + '</b><span>ms</span></div>'
      + fleetSpark(n.history)
      + '<footer class="fl-stats"><div><span>' + esc(tr('fleet_avg', 'Avg')) + '</span><b>' + (st.samples && st.avg_ms ? Math.round(st.avg_ms) + ' ms' : '—') + '</b></div>'
      + '<div><span>' + esc(tr('fleet_loss', 'Loss')) + '</span><b>' + (st.samples ? st.loss_pct + '%' : '—') + '</b></div>'
      + '<div><span>' + esc(tr('fleet_uptime', 'Uptime')) + '</span><b>' + (st.samples ? st.up_pct + '%' : '—') + '</b></div></footer></article>';
  }).join('');
}
let _fleetLast = null;
async function loadFleet() {
  try { _fleetLast = await api('/api/fleet'); fleetRender(_fleetLast); return true; }
  catch (e) { reportErr('fleet', e); return false; }
}
makePoller(async () => { if ($('app').classList.contains('hidden') || $('tab-tunnel').hidden) return true; return await loadFleet(); }, 10000);

// ============================================================
// Dial route (foreign side only): GRE inner IP vs Iran public IP vs auto.
// ============================================================
let _dial = null;
async function loadDial() {
  try { _dial = await api('/api/dial'); dialRender(); return true; }
  catch (e) { reportErr('dial', e); return false; }
}
function dialRender() {
  const d = _dial || {}, card = $('dialCard'); if (!card) return;
  card.hidden = !d.available; if (!d.available) return;
  const b = $('dialBadge'); b.className = 'badge ' + (d.active === 'public' ? 'info' : 'ok');
  $('dialBadgeTxt').textContent = (d.active === 'public' ? tr('dial_public', 'Public IP') : d.active === 'gre' ? 'GRE' : (d.addr || '?')) + ' · ' + (d.addr || '') + ':' + (d.port || '');
  const acts = $('dialActs'); acts.textContent = '';
  [['auto', 'dial_auto', 'Auto'], ['gre', 'dial_gre', 'GRE inner IP'], ['public', 'dial_public_btn', 'Iran public IP']].forEach(([m, k, def]) => {
    const btn = document.createElement('button'); btn.type = 'button';
    btn.className = 'quantum-btn ' + (d.mode === m ? 'quantum-btn-primary' : 'quantum-btn-secondary');
    btn.textContent = tr(k, def) + (d.mode === m ? ' ✓' : '');
    btn.onclick = async () => {
      btn.disabled = true;
      try { _dial = await api('/api/dial', { mode: m }); dialRender(); toastOk && toastOk('Dial', m); }
      catch (e) { reportErr('dial', e); btn.disabled = false; }
    };
    acts.appendChild(btn);
  });
}
makePoller(async () => { if ($('app').classList.contains('hidden') || $('tab-tunnel').hidden) return true; return await loadDial(); }, 15000);

// ============================================================
// Connectivity Rescue: detect a one-way block and reverse the dial direction.
// Nothing is changed until the user clicks; the banner only reports.
// ============================================================
let _rsc = null, _rscFull = false, _rscMode = '';
function rscSet(id, v) { const e = $(id); if (e) e.textContent = v; }
async function loadRescue() {
  try { _rsc = await api('/api/rescue' + (_rscFull ? '?full=1' : '')); rscRender(); return true; }
  catch (e) { reportErr('rescue', e); return false; }
}
function rscBadge(kind, key) {
  const b = $('rscBadge'); b.className = 'badge ' + kind;
  rscSet('rscBadgeTxt', tr(key, key));
}
function rscBtn(id, key, cls, fn) {
  const b = document.createElement('button'); b.type = 'button'; b.id = id; b.className = 'quantum-btn ' + cls;
  b.textContent = tr(key, key); b.onclick = fn; return b;
}
function rscRender() {
  const s = _rsc || {}, card = $('rescueCard'), ban = $('rscBanner');
  const active = !!s.role, show = true; // always visible: Iran hub must reach Join with code
  card.hidden = !show;
  // Banner: only on the tunnel-less detection state, and only outside the card's own tab flow.
  ban.hidden = !(s.suspected && !active);
  if (!show) return;
  const acts = $('rscActs'); acts.textContent = '';
  const det = $('rscDet'); det.textContent = '';
  $('rscForm').hidden = _rscMode !== 'enable'; $('rscJoin').hidden = _rscMode !== 'join';
  const ic = $('rscIc'); ic.className = 'rsc-ic' + (active ? (s.block_lifted ? ' warn' : ' ok') : (s.suspected ? ' warn' : ''));
  let msg = '';
  if (!s.frp_ok) msg = tr('rsc_nocfg', '');
  if (active) {
    const onBadge = s.auto_triggered ? 'rsc_b_on_auto' : 'rsc_b_on';
    if (s.role === 'origin') {
      rscBadge(s.connected ? 'ok' : 'warn', s.connected ? onBadge : 'rsc_b_wait');
      msg = msg || fleetFmt(s.auto_triggered ? 'rsc_origin_auto' : 'rsc_origin', { n: (s.ports || []).length, ip: s.remote_ip });
    } else {
      rscBadge(s.connected ? 'ok' : 'warn', s.connected ? onBadge : 'rsc_b_wait');
      msg = msg || fleetFmt(s.auto_triggered ? 'rsc_entry_auto' : 'rsc_entry', { n: (s.ports || []).length, ip: s.remote_ip });
    }
    if (s.block_lifted) { rscBadge('warn', 'rsc_b_lift'); msg += ' ' + tr('rsc_lift', ''); }
    const rows = [[tr('rsc_conn', ''), s.connected ? tr('rsc_conn_ok', '') : tr('rsc_conn_no', '')],
      ['TCP/UDP', (s.ports || []).join(', ')]];
    if (s.direct && s.direct.length) rows.push([tr('rsc_direct', ''), s.direct.join(', ')]);
    if (s.role === 'entry' && s.relay && s.relay.length) rows.push([tr('rsc_relay', ''), s.relay.join(', ')]);
    if (s.skipped && s.skipped.length) rows.push([tr('rsc_skipped', '').replace('{p}', '').replace(/[:：]\s*$/, ''), s.skipped.join(', ')]);
    if (s.services) rows.push([tr('rsc_svc', ''), Object.entries(s.services).map(([k, v]) => k + (v ? ' ✓' : ' ✗')).join('  ')]);
    rows.forEach(([k, v]) => { const d = document.createElement('div'); d.className = 'rsc-row'; const a = document.createElement('span'); a.textContent = k; const b = document.createElement('b'); b.textContent = v; d.append(a, b); det.appendChild(d); });
    if (s.role === 'origin' && s.offer_pending) { const h = document.createElement('div'); h.className = 'qs-hint'; h.textContent = tr('rsc_auto', ''); det.appendChild(h); }
    if (s.role === 'origin') acts.appendChild(rscBtn('rscGetCode', 'rsc_getcode', 'quantum-btn-secondary', rscShowCode));
    acts.appendChild(rscBtn('rscDisable', 'rsc_disable', 'quantum-btn-danger', rscDisable));
  } else if (_rscMode === 'enable') {
    rscBadge('', 'rsc_b_off'); msg = msg || tr('rsc_idle_warn', '');
    acts.appendChild(rscBtn('rscEnableGo', 'rsc_enable', 'quantum-btn-primary', rscEnable));
    acts.appendChild(rscBtn('rscCancel', 'rsc_cancel', 'quantum-btn-secondary', () => { _rscMode = ''; rscRender(); }));
  } else if (_rscMode === 'join') {
    rscBadge('', 'rsc_b_off'); msg = msg || tr('rsc_auto', '');
    acts.appendChild(rscBtn('rscJoinGo', 'rsc_apply', 'quantum-btn-primary', rscJoin));
    acts.appendChild(rscBtn('rscCancel', 'rsc_cancel', 'quantum-btn-secondary', () => { _rscMode = ''; rscRender(); }));
  } else {
    rscBadge(s.suspected ? 'warn' : '', s.suspected ? 'rsc_b_susp' : 'rsc_b_off');
    msg = msg || tr(s.suspected ? 'rsc_idle_warn' : 'rsc_idle_ok', '');
    acts.appendChild(rscBtn('rscOpenEnable', 'rsc_enable', 'quantum-btn-primary', rscOpenEnable));
    acts.appendChild(rscBtn('rscOpenJoin', 'rsc_join', 'quantum-btn-secondary', () => { _rscMode = 'join'; rscRender(); $('rscCode').focus(); }));
    acts.appendChild(rscBtn('rscProbe', 'rsc_check', 'quantum-btn-ghost', rscProbe));
    acts.appendChild(rscBtn('rscAuto', s.auto_mode ? 'rsc_auto_is_on' : 'rsc_auto_is_off', 'quantum-btn-ghost', rscToggleAuto));
  }
  rscSet('rscMsg', msg);
}
async function rscOpenEnable() {
  _rscFull = true; await loadRescue(); const s = _rsc || {};
  _rscMode = 'enable';
  if (!$('rscRemote').value && s.suggest_remote) $('rscRemote').value = s.suggest_remote;
  if (!$('rscPorts').value && (s.suggest_ports || []).length) $('rscPorts').value = s.suggest_ports.join(', ');
  rscRender(); $('rscRemote').focus();
}
async function rscToggleAuto() {
  const on = !(_rsc && _rsc.auto_mode);
  if (on && !await entConfirm(tr('rsc_title', ''), tr('rsc_auto_on_q', ''), tr('rsc_enable', ''))) return;
  try { await api('/api/rescue', { action: 'auto', enabled: on }); await loadRescue(); }
  catch (e) { toastErr(e.message || String(e)); }
}
async function rscProbe() {
  const b = $('rscProbe'); if (b) b.disabled = true;
  try {
    const r = await api('/api/rescue', { action: 'probe' });
    const v = r.result && r.result.verdict;
    const k = { ok: 'rsc_probe_ok', one_way_block: 'rsc_probe_block', host_unreachable: 'rsc_probe_down', service_down: 'rsc_probe_svc' }[v] || 'rsc_probe_down';
    (v === 'ok' ? toastOk : toastWarn)(tr(k, k));
    await loadRescue();
  } catch (e) { toastErr(e.message || String(e)); reportErr('rescue', e); }
  finally { if ($('rscProbe')) $('rscProbe').disabled = false; }
}
async function rscEnable() {
  if (!await entConfirm(tr('rsc_confirm_t', ''), tr('rsc_confirm_b', ''), tr('rsc_enable', ''))) return;
  const b = $('rscEnableGo'); if (b) b.disabled = true;
  try {
    await api('/api/rescue', { action: 'enable', remote_ip: $('rscRemote').value.trim(), ports: $('rscPorts').value.trim() });
    _rscMode = ''; toastOk(tr('rsc_done', '')); await loadRescue(); rscShowCode();
  } catch (e) { toastErr(e.message || String(e)); }
  finally { if ($('rscEnableGo')) $('rscEnableGo').disabled = false; }
}
async function rscJoin() {
  const b = $('rscJoinGo'); if (b) b.disabled = true;
  try {
    await api('/api/rescue', { action: 'join', code: $('rscCode').value.trim() });
    $('rscCode').value = ''; _rscMode = ''; toastOk(tr('rsc_done', '')); await loadRescue();
  } catch (e) { toastErr(e.message || String(e)); }
  finally { if ($('rscJoinGo')) $('rscJoinGo').disabled = false; }
}
async function rscDisable() {
  if (!await entConfirm(tr('rsc_dis_t', ''), tr('rsc_dis_b', ''), tr('rsc_disable', ''))) return;
  try { await api('/api/rescue', { action: 'disable' }); _rscMode = ''; toastOk(tr('rsc_removed', '')); await loadRescue(); }
  catch (e) { toastErr(e.message || String(e)); }
}
async function rscShowCode() {
  try {
    const r = await api('/api/rescue', { action: 'code' });
    const box = $('rscDet'); let row = $('rscCodeRow');
    if (!row) { row = document.createElement('div'); row.id = 'rscCodeRow'; row.className = 'rsc-code'; box.appendChild(row); }
    row.textContent = '';
    const inp = document.createElement('input'); inp.className = 'quantum-input mono'; inp.readOnly = true; inp.value = r.code; inp.setAttribute('aria-label', tr('rsc_code', ''));
    inp.onfocus = () => inp.select();
    const cp = document.createElement('button'); cp.type = 'button'; cp.className = 'quantum-btn quantum-btn-secondary'; cp.textContent = tr('rsc_copy', '');
    cp.onclick = () => { navigator.clipboard.writeText(r.code).then(() => toastOk(tr('rsc_copied', '')), () => { inp.select(); }); };
    row.append(inp, cp);
  } catch (e) { toastErr(e.message || String(e)); }
}
$('rscBanGo').onclick = () => { goTab('tunnel'); openTunnelDetail('main'); setTimeout(() => { $('rescueCard').scrollIntoView({ behavior: 'smooth', block: 'start' }); rscOpenEnable(); }, 150); };
makePoller(async () => { if ($('app').classList.contains('hidden')) return true; return await loadRescue(); }, 20000);
// First paint must not wait a whole poll interval: fetch once as soon as the app is visible.
(function rscFirst(n) { if (!$('app').classList.contains('hidden')) { loadRescue(); return; } if (n < 40) setTimeout(() => rscFirst(n + 1), 500); })(0);

// ============================================================
// Stage 3: command palette, collapsible sidebar + alert badges,
// table tools (filter / sort / density), onboarding.
// ============================================================
// ---- nav badges (sidebar + drawer share them) ----
function navBadge(tab, n, kind, titleKey) {
  document.querySelectorAll('[data-tab="' + tab + '"] .nav-badge').forEach(b => {
    b.classList.toggle('hidden', !n);
    b.textContent = n > 9 ? '9+' : String(n || '');
    b.className = 'nav-badge u-ml-auto ' + (kind || 'warn') + (n ? '' : ' hidden');
    const t = n ? fleetFmt(titleKey, { n }) : '';
    b.title = t; b.setAttribute('aria-label', t);
  });
}
function uiObserve(s) {
  const peers = (s && s.peers) || [], L = (s && s.local) || {};
  let bad = peers.filter(p => p.health_state ? p.health_state !== 'healthy' : !(p.gre_up && p.frp_up && p.ping_ok)).length;
  const anyDown = peers.some(p => !p.gre_up && !p.frp_up);
  if (!peers.length && L.gre && L.gre.exists && !L.frp_up) bad = 1;
    const mx = matrixSummary(L.matrix || dashboardMatrix(window._lastDash));
    if (mx.enabled && mx.state !== 'ok') bad++;
    navBadge('tunnel', bad, (anyDown || (mx.enabled && mx.state === 'down') || (!peers.length && bad)) ? 'err' : 'warn', 'badge_tunnel');
  // onboarding: only when nothing is configured at all
  // `role` is always populated (it has a default), so it cannot signal "configured".
  const bObj = (_sshfwdData || (window._lastDash && window._lastDash.bagher) || window._lastBagher || {});
  const bagherConfigured = !!(bObj.is_active || bObj.enabled || bObj.connected || bObj.has_config || (bObj.remote_host && bObj.remote_host.length) || (Array.isArray(bObj.ports) && bObj.ports.length));
  const empty = !peers.length && !(L.gre && L.gre.exists) && !L.frp_up && !L.frp_svc && !bagherConfigured && !mx.enabled;
  let dismissed = false; try { dismissed = lsGet('quantum_onb_done') === '1'; } catch (e) { /* storage blocked */ }
  window._quantumEmpty = empty; // refreshDash shows a neutral "not set up" state instead of errors
  const c = $('onbCard'); if (c) c.hidden = !empty || dismissed;
}
{ const _rd = renderDoctor; renderDoctor = function (rep) { _rd(rep); try { navBadge('doctor', !rep || rep.configured === false ? 0 : ((rep.findings || []).filter(f => f.severity !== 'minor').length), rep && rep.rating === 'critical' ? 'err' : 'warn', 'badge_doctor'); } catch (e) { /* cosmetic */ } }; }
{ const og = $('onbGo'); if (og) og.onclick = () => goTab('setup'); }
function onbHide() { try { localStorage.setItem('quantum_onb_done', '1'); } catch (e) { /* session only */ } const oc = $('onbCard'); if (oc) oc.hidden = true; }
{ const ol = $('onbLater'); if (ol) ol.onclick = onbHide; const ox = $('onbX'); if (ox) ox.onclick = onbHide; }

// ---- sidebar collapse ----
function sbIsCollapsed() { return document.documentElement.dataset.sb === '1'; }
function sbApply() {
  const c = sbIsCollapsed();
  ['sbToggle', 'sbToggleM'].forEach(id => {
    const b = $(id);
    if (b) { b.setAttribute('aria-pressed', c ? 'true' : 'false'); const t = tr(c ? 'sb_expand' : 'sb_collapse', c ? 'Expand sidebar' : 'Collapse sidebar'); b.setAttribute('aria-label', t); b.title = t; }
  });
  // icon-only rows still need an accessible name + tooltip (sidebar + drawer)
  document.querySelectorAll('#sideNav [data-tab], #drawerNav [data-tab]').forEach(n => {
    const lab = n.querySelector('[data-i18n]'); const t = lab ? lab.textContent.trim() : '';
    if (c && t) { n.title = t; n.setAttribute('aria-label', t); } else { n.removeAttribute('title'); n.removeAttribute('aria-label'); }
  });
}
function sbSet(c) {
  if (c) document.documentElement.dataset.sb = '1'; else delete document.documentElement.dataset.sb;
  try { localStorage.setItem('quantum_sb', c ? '1' : '0'); } catch (e) { /* session only */ }
  sbApply();
}
$('sbToggle').onclick = () => sbSet(!sbIsCollapsed());
{ const stm = $('sbToggleM'); if (stm) stm.onclick = () => sbSet(!sbIsCollapsed()); }
sbApply();

// ---- table density ----
function densApply() {
  const c = document.documentElement.dataset.dens === 'compact';
  document.querySelectorAll('#densSeg [data-dens]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.dens === 'compact') === c ? 'true' : 'false'));
}
function densSet(v) {
  if (v === 'compact') document.documentElement.dataset.dens = 'compact'; else delete document.documentElement.dataset.dens;
  try { localStorage.setItem('quantum_dens', v); } catch (e) { /* session only */ }
  densApply();
}
$('densSeg').addEventListener('click', e => { const b = e.target.closest('[data-dens]'); if (b) densSet(b.dataset.dens); });
densApply();

// ---- table tools: filter + sortable headers (errors table) ----
function tblRefilter() {
  const wrap = $('errList'), inp = $('errFilter'); if (!wrap || !inp) return;
  const q = inp.value.trim().toLowerCase(), rows = wrap.querySelectorAll('tbody tr');
  let shown = 0;
  rows.forEach(r => { const ok = !q || r.textContent.toLowerCase().includes(q); r.hidden = !ok; if (ok) shown++; });
  const c = $('errFilterCount'); if (c) c.textContent = rows.length && q ? fleetFmt('tbl_shown', { n: shown, t: rows.length }) : '';
}
$('errFilter').addEventListener('input', tblRefilter);
function tblSort(th) {
  const table = th.closest('table'), idx = +th.dataset.sort, body = table.tBodies[0];
  const dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
  table.querySelectorAll('th[data-sort]').forEach(h => h.setAttribute('aria-sort', 'none'));
  th.setAttribute('aria-sort', dir);
  const rows = Array.from(body.rows);
  rows.sort((a, b) => { const x = a.cells[idx].textContent.trim(), y = b.cells[idx].textContent.trim(); return (dir === 'ascending' ? 1 : -1) * x.localeCompare(y, undefined, { numeric: true }); });
  rows.forEach(r => body.appendChild(r));
}
document.addEventListener('click', e => { const th = e.target.closest && e.target.closest('th[data-sort]'); if (th) tblSort(th); });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('th[data-sort]')) { e.preventDefault(); tblSort(e.target); } });

// ---- command palette ----
const PAL = { open: false, items: [], shown: [], sel: 0, release: null };
const palMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');
{ const k = $('palKbd'); if (k) k.textContent = palMac ? '\u2318 K' : 'Ctrl K'; }
function palItems() {
  const go = tr('pal_go', 'Go to'), act = tr('pal_act', 'Actions'), look = tr('pal_look', 'Appearance');
  const it = [];
  document.querySelectorAll('#sideNav [data-tab]').forEach(b => {
    if (b.classList.contains('hidden')) return;
    const lab = b.querySelector('[data-i18n]'); const t = lab ? lab.textContent.trim() : b.dataset.tab;
    it.push({ g: go, t, k: b.dataset.tab, ic: b.querySelector('svg') ? b.querySelector('svg').outerHTML : '', run: () => navGo(b.dataset.tab) });
  });
  it.push({ g: act, t: tr('pal_refresh', 'Refresh data'), k: 'refresh reload', run: () => $('refreshBtn').click() });
  it.push({ g: act, t: tr('pal_diag', 'Run diagnostics'), k: 'doctor health check diagnostics', run: () => { goTab('doctor'); loadDoctor(true); } });
  it.push({ g: act, t: tr('pal_stream', 'Show / hide Live Activity Stream'), k: 'stream logs live activity', run: () => rsSet(!rsIsHidden(), true) });
  it.push({ g: act, t: tr('pal_logout', 'Log out'), k: 'logout sign out exit', run: () => $('logoutBtn').click() });
  it.push({ g: look, t: tr('pal_theme', 'Toggle dark / light theme'), k: 'theme dark light mode', run: () => { const b = $('themeBtnTop'); if (b) b.click(); } });
  it.push({ g: look, t: tr('pal_lang', 'Switch language'), k: 'language persian farsi english', run: () => toggleLang() });
  it.push({ g: look, t: tr('pal_sidebar', 'Collapse / expand sidebar'), k: 'sidebar menu collapse', run: () => sbSet(!sbIsCollapsed()) });
  it.push({ g: look, t: tr('pal_density', 'Toggle table density'), k: 'density compact comfortable table', run: () => densSet(document.documentElement.dataset.dens === 'compact' ? 'comfortable' : 'compact') });
  ACCENTS.forEach(([n, c]) => it.push({ g: look, t: tr('pal_accent', 'Accent colour') + ': ' + tr('acc_' + n, n), k: 'accent color colour ' + n, sw: c, run: () => accSet(n) }));
  return it;
}
function palScore(item, toks) {
  const h = (item.t + ' ' + item.k + ' ' + item.g).toLowerCase(); let sc = 0;
  for (const t of toks) { const i = h.indexOf(t); if (i < 0) return -1; sc += i === 0 ? 0 : (h.charAt(i - 1) === ' ' ? 2 : 6) + i / 100; }
  return sc;
}
function palRender() {
  const q = $('palInput').value.trim().toLowerCase(), toks = q.split(/\s+/).filter(Boolean);
  let list = PAL.items.map((x, i) => ({ x, s: toks.length ? palScore(x, toks) : i })).filter(r => r.s >= 0);
  if (toks.length) list.sort((a, b) => a.s - b.s);
  PAL.shown = list.map(r => r.x); PAL.sel = Math.min(PAL.sel, Math.max(0, PAL.shown.length - 1));
  const box = $('palList');
  if (!PAL.shown.length) { box.innerHTML = '<div class="pal-none" role="status">' + esc(tr('pal_none', 'Nothing matches')) + '</div>'; $('palInput').removeAttribute('aria-activedescendant'); return; }
  let lastG = '', html = '';
  PAL.shown.forEach((x, i) => {
    if (x.g !== lastG && !toks.length) { html += '<div class="pal-g" role="presentation">' + esc(x.g) + '</div>'; lastG = x.g; }
    html += '<div class="pal-it' + (i === PAL.sel ? ' on' : '') + '" role="option" id="palo' + i + '" data-i="' + i + '" aria-selected="' + (i === PAL.sel) + '">'
      + (x.sw ? '<i class="pal-sw" style="background:' + x.sw + '"></i>' : '<span class="pal-ic" aria-hidden="true">' + (x.ic || '') + '</span>') + '<span class="pal-t">' + esc(x.t) + '</span>'
      + (toks.length ? '<span class="pal-gt">' + esc(x.g) + '</span>' : '') + '</div>';
  });
  box.innerHTML = html;
  $('palInput').setAttribute('aria-activedescendant', 'palo' + PAL.sel);
}
function palSel(n) {
  if (!PAL.shown.length) return;
  PAL.sel = (n + PAL.shown.length) % PAL.shown.length;
  document.querySelectorAll('#palList .pal-it').forEach(el => { const on = +el.dataset.i === PAL.sel; el.classList.toggle('on', on); el.setAttribute('aria-selected', on); if (on) el.scrollIntoView({ block: 'nearest' }); });
  $('palInput').setAttribute('aria-activedescendant', 'palo' + PAL.sel);
}
function palOpen() {
  if (PAL.open || $('app').classList.contains('hidden')) return;
  if (document.querySelector('.ent-modal-ov:not([hidden])')) return;
  PAL.open = true; PAL.items = palItems(); PAL.sel = 0;
  $('palInput').value = ''; $('pal').hidden = false;
  PAL.release = trapModal($('pal'), palClose);
  palRender(); $('palInput').focus();
}
function palClose() {
  if (!PAL.open) return; PAL.open = false; $('pal').hidden = true;
  if (PAL.release) { PAL.release(); PAL.release = null; }
}
function palRun(i) { const x = PAL.shown[i]; if (!x) return; palClose(); try { x.run(); } catch (e) { reportErr('palette', e); } }
$('palBtn').onclick = palOpen;
$('palClose').onclick = palClose;
$('palInput').addEventListener('input', () => { PAL.sel = 0; palRender(); });
$('palInput').addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); palSel(PAL.sel + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); palSel(PAL.sel - 1); }
  else if (e.key === 'Enter') { e.preventDefault(); palRun(PAL.sel); }
});
$('palList').addEventListener('click', e => { const el = e.target.closest('.pal-it'); if (el) palRun(+el.dataset.i); });
$('palList').addEventListener('mousemove', e => { const el = e.target.closest('.pal-it'); if (el && +el.dataset.i !== PAL.sel) palSel(+el.dataset.i); });
$('pal').addEventListener('mousedown', e => { if (e.target === $('pal')) palClose(); });
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') { e.preventDefault(); PAL.open ? palClose() : palOpen(); }
});

// ============================================================
// Edit Peer / Edit Tunnel Modal
// ============================================================
let _editPortsPeerId = null;
let _editPortsList   = [];
let _editPeerBundle  = '';

function openEditPeer(peerId) {
  _editPortsPeerId = peerId;
  _editPeerBundle  = '';
  const modal = $('editPortsModal');
  if (!modal) return;

  let name = '', remoteIp = '', carrier = 'direct', ports = [], engine = 'frp', transport = 'tcpmux';
  const p = (peerId === 0) ? (window._lastLocal || {}) : ((tunPeerCache || []).find(x => x.id === peerId) || {});
  if (peerId === 0) {
    const st = p;
    name = st.name || ''; // the main tunnel's own name, empty until one is given
    remoteIp = (st.gre && (st.gre.peer_ip || st.gre_peer)) || '';
    carrier = (st.carrier && (st.carrier.active || st.carrier.mode)) || 'direct';
    engine = st.engine || (st.frp_svc && st.frp_svc.includes('backhaul') ? (st.no_gre ? 'backhaul' : 'gre-backhaul') : 'frp');
    transport = st.transport || 'tcpmux';
    ports = st.proxy_ports || [];
    if (!ports.length && st.proxies) {
      ports = st.proxies.map(x => {
        const m = String(x).match(/\d+/);
        return m ? parseInt(m[0], 10) : null;
      }).filter(Boolean);
    }
  } else {
    name = p.name || ('peer-' + peerId);
    remoteIp = p.remote_pub || '';
    carrier = p.carrier || 'direct';
    engine = p.engine || (p.frps_svc && p.frps_svc.includes('backhaul') ? (p.no_gre ? 'backhaul' : 'gre-backhaul') : 'frp');
    transport = p.transport || 'tcpmux';
    if (p.raw_ports) {
      // a list from the panel, a string from older quantum.sh
      ports = String(p.raw_ports).split(/[\s,]+/).filter(Boolean);
    } else {
      ports = p.ports ? [...p.ports] : [];
    }
  }

  _editPortsList = [...ports];

  $('editPortsTitle').textContent = 'Edit Tunnel \u2014 ' + (name || tr('', 'Main tunnel'));
  $('editPortsSub').textContent   = tr('', 'Rename the tunnel or change its foreign IP and forwarded ports. To change how it travels, use Swap carrier.');
  
  if ($('editPeerName'))   $('editPeerName').value = name;
  if ($('editPeerRemote')) $('editPeerRemote').value = remoteIp;
  if ($('editPeerProxyProtocol')) {
    $('editPeerProxyProtocol').checked = (p.proxy_protocol === 'v2');
  }
  // How the tunnel travels is changed with Swap carrier, which switches both
  // servers; this dialog only edits names, addresses and ports.
  const carNow = tunnelCarrierId(p, peerId === 0);
  if ($('editPeerCarrierNow')) $('editPeerCarrierNow').textContent = carNow ? carrierText(carNow) : '—';
  if ($('editPeerSwapBtn')) {
    const L = window._lastLocal || {};
    $('editPeerSwapBtn').classList.toggle('hidden', !carNow || !(swIsIran(L) || (tunPeerCache || []).length));
    $('editPeerSwapBtn').onclick = () => { closeEditPorts(); openSwap(peerId); };
  }
  if ($('editPortsNew'))  $('editPortsNew').value = '';
  if ($('editPortsWarn')) $('editPortsWarn').classList.add('hidden');

  renderEditPortsChips();
  modalShow(modal, closeEditPorts);
  if ($('editPeerName')) $('editPeerName').focus();
}

function openEditPorts(peerId, peerName, currentPorts) {
  openEditPeer(peerId);
}

function closeEditPorts() {
  modalHide($('editPortsModal'));
}

function renderEditPortsChips() {
  const box = $('editPortsChips');
  if (!box) return;
  if (!_editPortsList.length) {
    box.innerHTML = '<span class="u-c-dim u-fs-12">No ports \u2014 add one below.</span>';
    return;
  }
  box.innerHTML = _editPortsList.map(p =>
    `<span class="u-iflex u-ai-c u-gap-4 u-bg-s2 u-bd-ln u-r-8 u-p-4x12 u-fs-13 u-fw-600 u-tnum">` +
    esc(String(p)) +
    `<button type="button" onclick="removeEditPort(${jsArg(String(p))})" title="Remove port ${esc(String(p))}" ` +
 `class="u-bg-none u-bd-0 u-c-er u-cursor-pointer u-p-0x0x0x4 u-fs-14 u-lh-1 u-iflex">\u00d7</button></span>`
  ).join('');
}

function removeEditPort(port) {
  _editPortsList = _editPortsList.filter(p => String(p) !== String(port));
  renderEditPortsChips();
}

function addEditPort() {
  const inp    = $('editPortsNew');
  const warnEl = $('editPortsWarn');
  const val    = inp.value.trim();
  warnEl.classList.add('hidden');
  const portRe = /^(\d{1,5}|\d{1,5}-\d{1,5}|\d{1,5}=\d{1,5})$/;
  if (!portRe.test(val)) {
    warnEl.textContent = 'Enter a valid port (e.g. 8080), range (10000-10050), or mapping (2083=8443).';
    warnEl.classList.remove('hidden');
    inp.focus();
    return;
  }
  if (val.includes('-')) {
    const [s, e] = val.split('-').map(Number);
    if (s < 1 || s > 65535 || e < 1 || e > 65535 || s >= e) {
      warnEl.textContent = 'Invalid port range: start must be less than end (1-65535).';
      warnEl.classList.remove('hidden');
      inp.focus();
      return;
    }
  } else if (val.includes('=')) {
    const [s, e] = val.split('=').map(Number);
    if (s < 1 || s > 65535 || e < 1 || e > 65535) {
      warnEl.textContent = 'Invalid port mapping: ports must be 1-65535.';
      warnEl.classList.remove('hidden');
      inp.focus();
      return;
    }
  } else {
    const n = Number(val);
    if (n < 1 || n > 65535) {
      warnEl.textContent = 'Port must be between 1 and 65535.';
      warnEl.classList.remove('hidden');
      inp.focus();
      return;
    }
  }
  if (_editPortsList.includes(val)) {
    warnEl.textContent = 'Port/range "' + val + '" is already in the list.';
    warnEl.classList.remove('hidden');
    inp.focus();
    return;
  }
  _editPortsList.push(val);
  inp.value = '';
  renderEditPortsChips();
  inp.focus();
}

async function saveEditPorts() {
  const warnEl = $('editPortsWarn');
  warnEl.classList.add('hidden');
  if (!_editPortsList.length) {
    warnEl.textContent = 'You must keep at least one port.';
    warnEl.classList.remove('hidden');
    return;
  }

  const nameVal      = $('editPeerName') ? $('editPeerName').value.trim() : '';
  const remoteVal    = $('editPeerRemote') ? $('editPeerRemote').value.trim() : '';
  const ppVal        = $('editPeerProxyProtocol') ? ($('editPeerProxyProtocol').checked ? 'v2' : 'off') : '';
  const encVal       = $('editPeerEncryption') && $('editPeerEncryption').checked;
  const compVal      = $('editPeerCompression') && $('editPeerCompression').checked;

  if (remoteVal) {
    if (!isIPv6(remoteVal) && (!isIPv4(remoteVal) || remoteVal.split('.').some(o => String(+o) !== o))) {
      warnEl.textContent = tr('', 'Enter a valid IP address for Remote Public IP.');
      warnEl.classList.remove('hidden');
      return;
    }
  }

  const btn  = $('editPortsSave');
  const orig = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<span class="ent-spinner"></span> Saving\u2026';
  try {
    const payload = {
      id: _editPortsPeerId,
      ports: _editPortsList.join(', ')
    };
    if (nameVal) payload.name = nameVal;
    if (remoteVal) payload.remote_pub = remoteVal;
    if (ppVal) payload.proxy_protocol = ppVal;
    if ($('editPeerEncryption')) payload.use_encryption = encVal;
    if ($('editPeerCompression')) payload.use_compression = compVal;

    const res = await api('/api/peers', payload, 'PATCH');
    if (res && res.bundle) {
      _editPeerBundle = res.bundle;
    }
    if (res && res.warning) {
      toastWarn('Saved with note', res.warning);
    } else {
      toastOk('Tunnel updated', 'Tunnel configuration saved \u2014 changes take effect immediately.');
    }
    closeEditPorts();
    refresh();
  } catch(e) {
    warnEl.textContent = e.message || 'Save failed.';
    warnEl.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btn.innerHTML = orig;
  }
}

async function copyEditPeerBundle() {
  if (_editPeerBundle) {
    (navigator.clipboard ? navigator.clipboard.writeText(_editPeerBundle) : Promise.reject())
      .then(() => toastOk('Bundle copied', 'Setup bundle copied to clipboard.'))
      .catch(() => toastWarn('Copy failed', _editPeerBundle));
    return;
  }
  if (_editPortsPeerId !== null && _editPortsPeerId > 0) {
    try {
      const r = await api('/api/peers?id=' + _editPortsPeerId);
      const b = r.bundle || r.token || '';
      if (b) {
        _editPeerBundle = b;
        (navigator.clipboard ? navigator.clipboard.writeText(b) : Promise.reject())
          .then(() => toastOk('Bundle copied', 'Setup bundle copied to clipboard.'))
          .catch(() => toastWarn('Copy bundle', b));
        return;
      }
    } catch(e) { reportErr('bundle', e); }
  }
  toast('Save changes first to generate an updated bundle.');
}

function editPeerPortsClick(peerId) {
  openEditPeer(peerId);
}

function editMainPortsClick() {
  openEditPeer(0);
}

// Wire up modal buttons
(function initEditPortsModal() {
  function on(id, ev, fn) { const el = $(id); if (el) el.addEventListener(ev, fn); }
  on('editPortsClose',         'click', closeEditPorts);
  on('editPortsCancel',        'click', closeEditPorts);
  on('editPortsSave',          'click', saveEditPorts);
  on('editPortsAddBtn',        'click', addEditPort);
  on('editPeerCopyBundleBtn',  'click', copyEditPeerBundle);
  on('editPortsNew', 'keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addEditPort(); } });
  const ov = $('editPortsModal');
  if (ov) ov.addEventListener('click', e => { if (e.target === ov) closeEditPorts(); });
})();

// ---------- Pair Benchmark (tab-benchmark) — the four-step wizard ----------
// topology -> Iran agent -> foreign agent -> cores. Cores WITH a method
// catalog (ctunnel) run every method through the method-board runner on the
// same agent pair; cores without one run the classic engine benchmark
// (pair-run). Both runners are the existing backend logic — nothing new
// server-side, no simulated numbers anywhere.
let bwState = {
  step: 1, topo: null, topoName: '',
  iran: null, iranAgent: '', iranDC: '',
  foreign: null, foreignAgent: '', foreignDC: '',
  picked: [], pool: null,
  running: false, view: null, timer: null,
  boardRunning: false, boardView: null,
  pairErr: null, boardErr: null, boardNote: '', loadErr: null,
};
// per-topology members, per-agent facts and the datacenter list — cached so
// stepping back and forth never refetches what it already knows
let bwCache = { members: {}, agents: {}, engines: {}, dcs: null, topos: null, topoBusy: {}, dcIds: {} };

async function loadBenchWizard() {
  const host = $('benchWizard');
  if (!host) return;
  if (bwState.running || bwState.boardRunning) { bwPoll(); return; }
  if ((bwState.view && (bwState.view.results || []).length) || (bwState.boardView && (bwState.boardView.rows || []).length)) { bwRenderRun(); return; }
  host.innerHTML = '<div class="u-grid u-gap-8">' + skel(4) + '</div>';
  bwState.loadErr = null;
  try {
    const [topos, st] = await Promise.all([
      api('/api/mesh/topologies'),
      api('/api/benchmark/pair'),
    ]);
    bwCache.topos = (topos && topos.topologies) || [];
    bwState.pool = bwCache.topos;
    benchHistoryRender(st.history);
    if (st.running) { bwState.running = true; bwState.view = st; bwState.timer = setTimeout(bwPoll, 2000); bwRenderRun(); return; }
    if ((st.results || []).length) { bwState.view = st; bwRenderRun(); return; }
    bwRender();
  } catch (err) {
    bwState.loadErr = (err && err.message) || String(err);
    bwRender();
  }
}
// step completion drives the stepper: done = green + tick, current = blue,
// future = gray and not navigable until the previous step completes
function bwStepDone(n) {
  if (n === 1) return !!bwState.topo;
  if (n === 2) return !!bwState.iran;
  if (n === 3) return !!bwState.foreign;
  if (n === 4) return (bwState.picked || []).length > 0;
  return false;
}
function bwStepperHTML() {
  const steps = [[1, 'Topology'], [2, 'Iran agent'], [3, 'Foreign agent'], [4, 'Cores']];
  return '<div class="pbw-steps" role="list" aria-label="' + esc(tr('', 'Benchmark steps')) + '">' +
    steps.map(([n, lbl], i) => {
      const done = bwStepDone(n) && n < bwState.step;
      const cur = n === bwState.step;
      const reachable = n <= bwState.step;
      const cls = 'pbw-step' + (cur ? ' cur' : '') + (done ? ' done' : '');
      return '<button type="button" role="listitem" class="' + cls + '" data-bw-goto="' + n + '"' + (reachable ? '' : ' disabled') + '>' +
        '<span class="pbw-dot">' + (done ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>' : String(n)) + '</span>' +
        '<span class="pbw-lbl">' + esc(tr('', lbl)) + '</span></button>' +
        (i < steps.length - 1 ? '<span class="pbw-line' + (bwStepDone(steps[i + 1][0]) ? ' filled' : '') + '" aria-hidden="true"></span>' : '');
    }).join('') + '</div>';
}
// the persistent selection summary — visible from step 1, collapsible on mobile
function bwSummaryHTML() {
  const g = bwState;
  const row = (k, v) => '<div class="pbw-sum-row"><span>' + esc(k) + '</span><b>' + v + '</b></div>';
  let methods = 0;
  (g.picked || []).forEach(e => { methods += bwCoreMethodCount(e); });
  const dash = '<span class="art-dash">—</span>';
  const coresVal = (g.picked || []).length
    ? esc(String(g.picked.length)) + ' · ' + esc(tr('', '{n} methods').replace('{n}', String(methods)))
    : dash;
  const open = window.matchMedia && window.matchMedia('(max-width: 700px)').matches ? '' : ' open';
  return '<details class="pbw-sum"' + open + '><summary>' + esc(tr('', 'Selection summary')) +
    '<span class="pbw-sum-badge">' + esc(String((g.picked || []).length)) + ' ' + esc(tr('', 'cores')) + '</span></summary>' +
    '<div class="pbw-sum-body">' +
    row(tr('', 'Topology'), g.topoName ? esc(g.topoName) : dash) +
    row(tr('', 'Iran agent'), g.iran ? esc(bwMemberName('iran', g.iran)) : dash) +
    row(tr('', 'Iran datacenter'), g.iranDC ? esc(bwDcLabel(g.iranDC)) : dash) +
    row(tr('', 'Foreign agent'), g.foreign ? esc(bwMemberName('foreign', g.foreign)) : dash) +
    row(tr('', 'Foreign datacenter'), g.foreignDC ? esc(bwDcLabel(g.foreignDC)) : dash) +
    row(tr('', 'Selected cores'), coresVal) +
    '</div></details>';
}
function bwMemberName(side, id) {
  const m = bwMembers(side).find(x => String(x.id) === String(id));
  return m ? (m.name || '#' + m.id) : (id ? '#' + id : '—');
}
function bwMembers(side) {
  const m = bwState.topo != null ? bwCache.members[bwState.topo] : null;
  return (m && m[side]) || [];
}
async function bwFetchMembers(topoId) {
  if (bwCache.members[topoId]) return bwCache.members[topoId];
  const d = await api('/api/ui/topologies/' + encodeURIComponent(topoId));
  const members = (d && d.members) || { iran: [], foreign: [] };
  bwCache.members[topoId] = members;
  return members;
}
async function bwFetchAgent(aid) {
  if (bwCache.agents[aid]) return bwCache.agents[aid];
  const d = await api('/api/ui/agents/' + encodeURIComponent(aid));
  bwCache.agents[aid] = d || null;
  return bwCache.agents[aid];
}
async function bwFetchEngines(aid) {
  if (bwCache.engines[aid]) return bwCache.engines[aid];
  const d = await api('/api/ui/agents/' + encodeURIComponent(aid) + '/engines');
  const rows = (d && d.engines) || [];
  bwCache.engines[aid] = rows;
  return rows;
}
async function bwFetchDCs() {
  if (bwCache.dcs) return bwCache.dcs;
  try {
    const d = await api('/api/mesh/datacenters');
    bwCache.dcs = (d && d.datacenters) || [];
  } catch (e) {
    bwCache.dcs = [];
  }
  return bwCache.dcs;
}
// the REAL datacenter identifier for a member: resolved through the
// datacenters list, never guessed from the display name alone
async function bwResolveDcIds() {
  const members = bwState.topo != null ? bwCache.members[bwState.topo] : null;
  if (!members) return;
  const dcs = await bwFetchDCs();
  ['iran', 'foreign'].forEach(side => (members[side] || []).forEach(m => {
    const key = String(m.id);
    if (bwCache.dcIds[key]) return;
    const nameEn = String(m.datacenter_en || '').toLowerCase();
    const nameFa = String(m.datacenter || '').toLowerCase();
    const dc = dcs.find(d => {
      const en = String(d.datacenter_en || d.name_en || '').toLowerCase();
      const fa = String(d.name || '').toLowerCase();
      return (nameEn && en === nameEn) || (nameFa && fa === nameFa);
    });
    bwCache.dcIds[key] = dc ? String(dc.id) : (nameEn || nameFa);
  }));
}
function bwDcLabel(dcKey) {
  const dcs = bwCache.dcs || [];
  const dc = dcs.find(d => String(d.id) === String(dcKey));
  if (dc) return dc.datacenter_en || dc.name_en || dc.name || String(dcKey);
  return String(dcKey);
}
// the last ten finished runs, newest first — the server keeps exactly ten, so
// clearing the wizard never loses what was already measured
function benchHistoryRender(rows) {
  const card = $('benchHistCard'), host = $('benchHistList');
  if (!card || !host) return;
  rows = (Array.isArray(rows) ? rows : []).slice(0, 10);
  bwState.history = rows;
  card.hidden = rows.length === 0;
  host.innerHTML = '';
  if (!rows.length) return;
  const badge = $('benchHistN');
  if (badge) badge.textContent = String(rows.length);
  const when = sec => sec ? new Date(sec * 1000).toLocaleString(currentLang === 'fa' ? 'fa-IR' : undefined,
    { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';
  const head = ['When', 'Topology', 'Agents', 'Cores', 'Best core']
    .map(k => '<span>' + esc(tr('', k)) + '</span>').join('');
  const body = rows.map(r => {
    const total = (r.engines || []).length;
    const agents = (r.iran_agent || '—') + ' → ' + (r.foreign_agent || '—');
    const best = r.best_engine
      ? esc(r.best_engine) + (r.best_score ? ' · ' + String(r.best_score) : '')
      : '<span class="art-dash">—</span>';
    return '<div class="bh-row">' +
      '<span class="bh-when">' + esc(when(r.finished)) + '</span>' +
      '<span class="bh-topo" title="' + esc(r.topo_name || '') + '">' + esc(r.topo_name || '—') + '</span>' +
      '<span class="bh-agents" title="' + esc(agents) + '">' + esc(agents) + '</span>' +
      '<span class="bh-engs">' + String(r.ok || 0) + '/' + String(total) + '</span>' +
      '<span class="bh-best">' + best + '</span></div>';
  }).join('');
  host.innerHTML = '<div class="bh-head">' + head + '</div>' + body;
}
function bwRender() {
  const host = $('benchWizard');
  if (!host) return;
  if (bwState.loadErr) { host.innerHTML = stateError(bwState.loadErr, 'benchwiz', true); return; }
  const stepTitles = {
    1: ['Select topology', 'Choose one existing topology for this benchmark.'],
    2: ['Select Iran agent', 'Pick the Iran agent of this benchmark — only members of the selected topology.'],
    3: ['Select foreign agent', 'Pick the foreign agent — it must sit in a different datacenter than the Iran agent.'],
    4: ['Select cores to benchmark', 'Select one or more cores. Every available method belonging to each selected core will be tested.'],
  };
  const t = stepTitles[bwState.step] || stepTitles[1];
  const nextLbl = bwState.step === 4 ? tr('', 'Start benchmark') : tr('', 'Next');
  host.innerHTML =
    '<div class="pbw-stepper-wrap">' + bwStepperHTML() + '</div>' +
    '<div class="pbw-sum-wrap" id="pbwSumWrap">' + bwSummaryHTML() + '</div>' +
    '<div class="pbw-step-head"><span class="pbw-step-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="12" cy="19" r="2.5"/><path d="M7.5 6h9M6.3 8l4.7 8.8M17.7 8l-4.7 8.8"/></svg></span>' +
    '<div><h2 class="tc-title u-fs-16 u-fw-700 u-m-0">' + esc(tr('', t[0])) + '</h2>' +
    '<span class="pbw-step-sub">' + esc(tr('', t[1])) + '</span></div></div>' +
    '<div id="bwBody"></div>' +
    '<div class="pbw-acts">' +
    '<button type="button" class="quantum-btn quantum-btn-secondary" id="bwBack"' + (bwState.step === 1 ? ' hidden' : '') + '>' + esc(tr('', 'Back')) + '</button>' +
    '<span class="u-flex-1"></span>' +
    '<button type="button" class="quantum-btn quantum-btn-primary" id="bwNext">' + esc(nextLbl) + '</button>' +
    '</div>';
  bwBody();
  const back = $('bwBack'), next = $('bwNext');
  if (back) back.onclick = () => { if (bwState.step > 1) { bwState.step--; bwRender(); } };
  if (next) next.onclick = bwNext;
  bwSyncNext();
}
// the Next/Start button enables only when the current step holds a valid pick
function bwSyncNext() {
  const next = $('bwNext');
  if (!next) return;
  let ok = false;
  if (bwState.step === 1) ok = !!bwState.topo;
  if (bwState.step === 2) ok = !!bwState.iran;
  if (bwState.step === 3) ok = !!bwState.foreign;
  if (bwState.step === 4) ok = (bwState.picked || []).length > 0;
  next.disabled = !ok;
}
// step-1 eligibility: per-topology member fetches run once and cache
async function bwLoadElig() {
  const topos = bwState.pool || [];
  await Promise.all(topos.map(async t => {
    if (bwCache.members[t.id] || bwCache.topoBusy[t.id]) return;
    bwCache.topoBusy[t.id] = true;
    try { await bwFetchMembers(t.id); } catch (e) { /* the card renders counts as — */ }
    delete bwCache.topoBusy[t.id];
    if (bwState.step === 1) bwRenderTopoCards();
  }));
}
function bwRenderTopoCards() {
  const body = $('bwBody');
  if (!body || bwState.step !== 1) return;
  const topos = bwState.pool || [];
  const cards = topos.map(t => {
    const m = bwCache.members[t.id];
    const iran = m ? m.iran.length : null;
    const foreign = m ? m.foreign.length : null;
    const bad = m ? (m.iran.length === 0 || m.foreign.length === 0) : false;
    const on = String(bwState.topo) === String(t.id);
    const counts = [];
    if (iran != null) counts.push(esc(tr('', 'Iran: {n}').replace('{n}', String(iran))));
    if (foreign != null) counts.push(esc(tr('', 'Foreign: {n}').replace('{n}', String(foreign))));
    const countLine = counts.length ? '<span class="pbw-card-sub">' + counts.join(' · ') + '</span>' : '';
    const reason = bad ? '<span class="pbw-card-bad">' + esc(tr('', 'No Iran/foreign pair in this topology')) + '</span>' : '';
    return '<button type="button" class="pbw-card' + (on ? ' on' : '') + (bad ? ' disabled' : '') + '" data-bw-topo="' + esc(String(t.id)) + '" data-bw-name="' + esc(t.name || '') + '"' + (bad ? ' disabled' : '') + ' aria-pressed="' + on + '">' +
      '<span class="pbw-card-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="12" cy="19" r="2.5"/><path d="M7.5 6h9M6.3 8l4.7 8.8M17.7 8l-4.7 8.8"/></svg></span>' +
      '<span class="pbw-card-tx"><b>' + esc(t.name || '#' + t.id) + '</b>' + countLine + reason + '</span>' +
      '<span class="pbw-radio' + (on ? ' on' : '') + '" aria-hidden="true">' + (on ? '<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>' : '') + '</span>' +
      '</button>';
  }).join('');
  body.innerHTML =
    '<div class="pbw-cards pbw-cards-3">' + (cards || '<div class="ent-empty ent-empty-sm" role="status"><b>' + esc(tr('', 'No topologies yet')) + '</b></div>') + '</div>' +
    '<p class="pbw-hint"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11v5"/></svg>' + esc(tr('', 'Only agents belonging to the selected topology will be available in the next steps.')) + '</p>';
}
function bwAgentCard(m, side, picked, disabled, reason) {
  const detail = m.agent ? bwCache.agents[m.agent.id] : null;
  const ag = detail ? (detail.agent || {}) : {};
  const rowStatus = (m.agent && m.agent.status) || ag.status || '';
  const online = String(rowStatus) === 'online';
  const country = String(ag.country || '').toLowerCase();
  const flag = side === 'iran' ? topologyFlagSvg('ir') : topologyFlagSvg(country);
  const ip = ag.effective_public_ip || ag.public_ip || '';
  const sub = [m.datacenter_en || m.datacenter || '—', country || '', ip ? '<bdi dir="ltr">' + esc(ip) + '</bdi>' : '']
    .filter(Boolean).map(x => String(x)).join(' · ');
  return '<button type="button" class="pbw-card pbw-agent' + (picked ? ' on' : '') + (disabled ? ' disabled' : '') + '" data-bw-agent="' + side + '" data-bw-v="' + esc(String(m.id)) + '"' + (disabled ? ' disabled' : '') + ' aria-pressed="' + picked + '">' +
    '<span class="pbw-card-ico">' + flag + '</span>' +
    '<span class="pbw-card-tx"><b>' + esc(m.name || '#' + m.id) + '</b>' +
    '<span class="pbw-card-sub">' + sub + '</span></span>' +
    '<span class="badge ' + (online ? 'ok' : 'dim') + '"><span class="dot"></span>' + esc(online ? tr('', 'Online') : tr('', 'Offline')) + '</span>' +
    '<span class="pbw-radio' + (picked ? ' on' : '') + '" aria-hidden="true">' + (picked ? '<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>' : '') + '</span>' +
    (disabled && reason ? '<span class="pbw-card-bad pbw-bad-full">' + esc(reason) + '</span>' : '') +
    '</button>';
}
async function bwRenderAgentStep(side) {
  const body = $('bwBody');
  if (!body) return;
  body.innerHTML = '<div class="u-grid u-gap-8">' + skel(3) + '</div>';
  let members;
  try { members = await bwFetchMembers(bwState.topo); }
  catch (err) { body.innerHTML = stateError(err.message, 'bwmem', true); return; }
  const list = members[side] || [];
  // enrich the cards with the agent detail facts (country, public IP, status)
  await Promise.all(list.map(async m => {
    if (!m.agent || !m.agent.id) return;
    try { await bwFetchAgent(m.agent.id); } catch (e) { /* the card renders what the member row carries */ }
  }));
  await bwResolveDcIds();
  const iranDcId = bwCache.dcIds[String(bwState.iran)] || '';
  const cards = list.map(m => {
    const detail = m.agent ? bwCache.agents[m.agent.id] : null;
    const ag = detail ? (detail.agent || {}) : {};
    const online = String(ag.status || (m.agent && m.agent.status) || '') === 'online';
    const picked = String(side === 'iran' ? bwState.iran : bwState.foreign) === String(m.id);
    let disabled = false;
    let reason = '';
    if (!m.agent) { disabled = true; reason = tr('', 'No enrolled agent on this server'); }
    else if (!online) { disabled = true; reason = tr('', 'The agent is offline'); }
    if (!isIranSide(side) && !disabled && bwState.iran) {
      const myDc = bwCache.dcIds[String(m.id)] || '';
      if (myDc && iranDcId && myDc === iranDcId) { disabled = true; reason = tr('', 'Same datacenter as the Iran agent — pick a different datacenter'); }
    }
    return bwAgentCard(m, side, picked, disabled, reason);
  }).join('');
  const info = isIranSide(side)
    ? tr('', 'Only agents belonging to the selected topology will be available in the next steps.')
    : tr('', 'The foreign agent must sit in a different datacenter than the Iran agent.');
  body.innerHTML = '<div class="pbw-cards pbw-cards-2">' + (cards || '<div class="ent-empty ent-empty-sm" role="status"><b>' + esc(tr('', 'No agents on this side yet')) + '</b></div>') + '</div>' +
    '<p class="pbw-hint"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11v5"/></svg>' + esc(info) + '</p>';
}
function isIranSide(side) { return side === 'iran'; }
function bwCoreMethodCount(engine) {
  const repo = artRepoRow(engine);
  const methods = ctunMethods(repo);
  return methods ? methods.length : 0;
}
async function bwRenderCoreStep() {
  const body = $('bwBody');
  if (!body) return;
  body.innerHTML = '<div class="u-grid u-gap-8">' + skel(3) + '</div>';
  let engA = [], engB = [];
  try { engA = await bwFetchEngines(bwState.iranAgent); engB = await bwFetchEngines(bwState.foreignAgent); }
  catch (err) { body.innerHTML = stateError(err.message, 'bweng', true); return; }
  // the engines enabled on BOTH endpoint agents — the same rule pair-run enforces
  const runOf = rows => { const set = {}; rows.forEach(e => { if (e.enabled === true) set[e.engine] = e; }); return set; };
  const mA = runOf(engA), mB = runOf(engB);
  const common = Object.keys(mA).filter(e => mB[e]).sort();
  const cores = common.map(e => {
    const version = (mA[e] && mA[e].version) || (mB[e] && mB[e].version) || '';
    const both = !!(mA[e] && mA[e].version && mB[e] && mB[e].version);
    return { engine: e, version: version, both: both, methods: bwCoreMethodCount(e) };
  });
  bwState.cores = cores;
  bwState.picked = (bwState.picked || []).filter(e => common.indexOf(e) >= 0);
  bwSyncNext();
  if (!cores.length) {
    body.innerHTML = '<div class="ent-empty" role="status"><b>' + esc(tr('', 'No engine is enabled on both agents')) + '</b>' +
      '<span>' + esc(tr('', 'Enable a core on both endpoint agents and come back — the benchmark runs only what both sides can build.')) + '</span></div>';
    return;
  }
  const cards = cores.map(c => {
    const on = (bwState.picked || []).indexOf(c.engine) >= 0;
    const cat = c.engine === 'matrix' ? '<span class="eng-badge eng-badge-cat">' + esc(tr('', 'Recommended')) + '</span>' : '<span class="eng-badge eng-badge-exp">' + esc(tr('', 'Experimental')) + '</span>';
    const methodLine = c.methods > 0
      ? '<span class="pbw-methods"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M8 13h8"/></svg>' + esc(tr('', 'All {n} methods will be tested').replace('{n}', String(c.methods))) + '</span>'
      : '<span class="pbw-methods dim">' + esc(tr('', 'Engine benchmark — the core publishes no method catalog')) + '</span>';
    const ready = c.both
      ? '<span class="pbw-ready ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>' + esc(tr('', 'Ready on both agents')) + (c.version ? ' · <bdi dir="ltr">v' + esc(c.version) + '</bdi>' : '') + '</span>'
      : '<span class="pbw-ready dim">' + esc(tr('', 'Enabled, but no reported version')) + '</span>';
    return '<button type="button" class="pbw-card pbw-core' + (on ? ' on' : '') + '" data-bw-core="' + esc(c.engine) + '" aria-pressed="' + on + '">' +
      '<span class="pbw-check' + (on ? ' on' : '') + '" aria-hidden="true">' + (on ? '<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>' : '') + '</span>' +
      '<span class="pbw-card-tx"><b>' + esc(CORES_ENGINE_NAME[c.engine] || c.engine) + '</b>' + cat +
      '<span class="pbw-card-sub"><bdi dir="ltr">' + esc(c.engine) + '</bdi></span>' +
      methodLine + ready + '</span>' +
      '</button>';
  }).join('');
  const anyCatalog = cores.some(c => c.methods > 0);
  const execNote = anyCatalog
    ? tr('', 'Catalog cores run every method through the method probes on the same agent pair; cores without a catalog run the classic engine benchmark.')
    : tr('', 'Each selected core builds a temporary tunnel between the two agents, is measured, then removed.');
  body.innerHTML = '<div class="pbw-cards pbw-cards-2">' + cards + '</div>' +
    '<p class="pbw-hint"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11v5"/></svg>' + esc(execNote) + '</p>' +
    '<div class="pbw-warn" role="note"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>' +
    esc(tr('', 'Temporary test tunnels will be created between the selected agents and removed after the benchmark.')) + '</div>';
}
async function bwBody() {
  const body = $('bwBody');
  if (!body) return;
  if (bwState.step === 1) {
    body.innerHTML = '<div class="u-grid u-gap-8">' + skel(3) + '</div>';
    bwRenderTopoCards();
    bwLoadElig();
    return;
  }
  if (bwState.step === 2) { await bwRenderAgentStep('iran'); return; }
  if (bwState.step === 3) { await bwRenderAgentStep('foreign'); return; }
  await bwRenderCoreStep();
}
// stepping forward revalidates the dependent picks: a topology change resets
// the agents, an Iran change re-checks the foreign datacenter rule
function bwPickTopo(id, name) {
  if (String(bwState.topo) === String(id)) return;
  bwState.topo = id;
  bwState.topoName = name || '';
  bwState.iran = null; bwState.iranAgent = ''; bwState.iranDC = '';
  bwState.foreign = null; bwState.foreignAgent = ''; bwState.foreignDC = '';
  bwState.picked = [];
  bwRender();
}
async function bwPickAgent(side, id) {
  const members = bwMembers(side);
  const m = members.find(x => String(x.id) === String(id));
  if (!m) return;
  await bwResolveDcIds();
  const dcId = bwCache.dcIds[String(m.id)] || '';
  if (side === 'iran') {
    if (String(bwState.iran) === String(id)) return; // single select, no toggle-off
    bwState.iran = m.id;
    bwState.iranAgent = (m.agent && m.agent.id) || '';
    bwState.iranDC = dcId;
    // the foreign pick revalidates against the new Iran datacenter
    if (bwState.foreign && bwCache.dcIds[String(bwState.foreign)] === dcId) {
      bwState.foreign = null; bwState.foreignAgent = ''; bwState.foreignDC = '';
    }
  } else {
    bwState.foreign = m.id;
    bwState.foreignAgent = (m.agent && m.agent.id) || '';
    bwState.foreignDC = dcId;
  }
  bwRender();
}
function bwPickCore(engine) {
  const k = (bwState.picked || []).indexOf(engine);
  if (k >= 0) bwState.picked.splice(k, 1); else bwState.picked.push(engine);
  bwSyncNext();
  bwSyncSummary();
  bwRenderCoreStep();
}
// the summary rides every pick without re-rendering the whole step
function bwSyncSummary() {
  const w = $('pbwSumWrap');
  if (w) w.innerHTML = bwSummaryHTML();
}
function bwNext() {
  if (bwState.step === 4) { bwStart(); return; }
  bwState.step++;
  bwRender();
}
async function bwStart() {
  const picked = bwState.picked || [];
  if (!picked.length) return;
  const catalogCores = picked.filter(e => bwCoreMethodCount(e) > 0);
  const plainEngines = picked.filter(e => bwCoreMethodCount(e) === 0);
  bwState.running = plainEngines.length > 0;
  bwState.boardRunning = catalogCores.length > 0;
  bwState.pairErr = null;
  bwState.boardErr = null;
  bwState.boardNote = '';
  bwRenderRun();
  if (bwState.running) {
    try {
      const st = await api('/api/benchmark/pair-run', {
        topology_id: Number(bwState.topo),
        iran_server: Number(bwState.iran),
        foreign_server: Number(bwState.foreign),
        engines: plainEngines,
      });
      bwState.view = st;
    } catch (err) {
      bwState.running = false;
      bwState.pairErr = (err && err.message) || String(err);
    }
  }
  if (bwState.boardRunning) {
    try {
      const d = await api('/api/benchmark/method-board?iran=' + encodeURIComponent(bwState.iranAgent) + '&kharej=' + encodeURIComponent(bwState.foreignAgent) + '&run=1');
      bwState.boardView = ctbNormBoard(d);
      if (bwState.boardView && !bwState.boardView.running) bwState.boardRunning = false;
    } catch (err) {
      bwState.boardRunning = false;
      bwState.boardErr = (err && err.message) || String(err);
    }
  }
  if (!bwState.running && !bwState.boardRunning) { bwRenderRun(); return; }
  bwPoll();
}
async function bwPoll() {
  if (!bwState.running && !bwState.boardRunning) { bwRenderRun(); return; }
  const jobs = [];
  if (bwState.running) {
    jobs.push(api('/api/benchmark/pair').then(st => { bwState.view = st; if (!st.running) bwState.running = false; benchHistoryRender(st.history); }).catch(err => { bwState.pairErr = (err && err.message) || String(err); }));
  }
  if (bwState.boardRunning && bwState.iranAgent && bwState.foreignAgent) {
    jobs.push(api('/api/benchmark/method-board?iran=' + encodeURIComponent(bwState.iranAgent) + '&kharej=' + encodeURIComponent(bwState.foreignAgent))
      .then(d => { bwState.boardView = ctbNormBoard(d); if (bwState.boardView && !bwState.boardView.running) bwState.boardRunning = false; })
      .catch(err => { bwState.boardErr = (err && err.message) || String(err); }));
  }
  await Promise.all(jobs);
  bwRenderRun();
  if (bwState.running || bwState.boardRunning) bwState.timer = setTimeout(bwPoll, 2000);
  else toastOk(tr('', 'Benchmark'), tr('', 'Benchmark finished'));
}
function bwStop() {
  api('/api/benchmark/pair-stop', {}, 'POST').catch(() => {});
  // the method probes have no stop endpoint — the run continues and the
  // view says so honestly instead of pretending it stopped
  if (bwState.boardRunning) bwState.boardNote = tr('', 'The method probes keep running to completion — they have no stop switch.');
  bwRenderRun();
}
// per-item status vocabulary: Completed / Failed / Stopped / Pending —
// mapped from the two runners' real rows, nothing invented
function bwRunStatus(status) {
  const s = String(status || '');
  if (s === 'ok') return ['ok', tr('', 'Completed')];
  if (s === 'converge-timeout') return ['bad', tr('', 'Did not come up')];
  if (s === 'failed') return ['bad', tr('', 'Failed')];
  if (s === 'stopped') return ['warn', tr('', 'Stopped')];
  return ['dim', s || tr('', 'Pending')];
}
function bwPhaseLine() {
  const g = bwState;
  const pairPhase = { create: 'Building the temporary tunnels', converge: 'Waiting for the tunnels to come up', measure: 'Measuring the counters', cleanup: 'Removing the temporary tunnels' };
  const parts = [];
  if (g.running && g.view) {
    const ph = String(g.view.phase || '');
    parts.push(esc(tr('', 'Cores')) + ': <b>' + esc(String(g.view.cur_engine || '')) + '</b> — ' + esc(tr('', pairPhase[ph] || ph || 'Running')));
  }
  if (g.boardRunning && g.boardView) {
    parts.push(esc(tr('', 'Method probes')) + ': <b>' + esc(String(g.boardView.cur || '')) + '</b>');
  }
  if (g.pairErr) parts.push('<span class="pbw-pollerr">' + esc(tr('', 'Engine benchmark')) + ': ' + esc(g.pairErr) + '</span>');
  if (g.boardErr) parts.push('<span class="pbw-pollerr">' + esc(tr('', 'Method probes')) + ': ' + esc(g.boardErr) + '</span>');
  if (g.boardNote) parts.push('<span class="pbw-pollerr">' + esc(g.boardNote) + '</span>');
  return parts.length ? '<div class="pbw-progress">' + parts.map(p => '<div>' + p + '</div>').join('') + '</div>' : '';
}
function bwRenderRun() {
  const host = $('benchWizard');
  if (!host) return;
  const g = bwState;
  const pairRows = (g.view && g.view.results) || [];
  const boardRows = (g.boardView && g.boardView.rows) || [];
  const doneCount = pairRows.filter(r => r.status === 'ok').length + boardRows.filter(r => ctbReach(r.reachability) === 'ok').length;
  const cleanupLine = g.running
    ? (String((g.view || {}).phase) === 'cleanup' ? esc(tr('', 'Cleaning up the temporary tunnels…')) : esc(tr('', 'Temporary tunnels are removed after each measurement.')))
    : (pairRows.length ? esc(tr('', 'Temporary tunnels removed — cleanup confirmed.')) : '');
  const pairTable = pairRows.length
    ? '<h3 class="pbw-sec-title">' + esc(tr('', 'Core benchmarks')) + '</h3>' +
      '<div class="bench-table-wrap"><table class="quantum-table"><thead><tr>' +
      '<th>' + esc(tr('', 'Core')) + '</th><th>' + esc(tr('', 'Status')) + '</th><th>' + esc(tr('', 'Converge')) + '</th>' +
      '<th>' + esc(tr('', 'Download')) + '</th><th>' + esc(tr('', 'Upload')) + '</th><th>' + esc(tr('', 'RTT')) + '</th>' +
      '<th>' + esc(tr('', 'Score')) + '</th><th>' + esc(tr('', 'Note')) + '</th></tr></thead><tbody>' +
      pairRows.map(r => {
        const st = bwRunStatus(r.status);
        const badge = '<span class="badge ' + st[0] + '"><span class="dot"></span>' + esc(st[1]) + '</span>';
        return '<tr><td class="mono" dir="ltr">' + esc(r.engine) + '</td>' +
          '<td>' + badge + '</td>' +
          '<td class="u-text-center">' + (r.converge_s != null ? esc(Number(r.converge_s).toFixed(1) + 's') : '—') + '</td>' +
          '<td class="u-text-center">' + (r.down_bps ? '<bdi dir="ltr">' + esc(fmtSpeedRate(r.down_bps)) + '</bdi>' : '—') + '</td>' +
          '<td class="u-text-center">' + (r.up_bps ? '<bdi dir="ltr">' + esc(fmtSpeedRate(r.up_bps)) + '</bdi>' : '—') + '</td>' +
          '<td class="u-text-center">' + (r.rtt_ms ? esc(Math.round(r.rtt_ms) + ' ms') : '—') + '</td>' +
          '<td class="u-text-center">' + (r.score ? esc(String(r.score)) : '—') + '</td>' +
          '<td class="u-text-center">' + (r.note ? '<span class="qs-hint">' + esc(r.note) + '</span>' : '—') + '</td></tr>';
      }).join('') + '</tbody></table></div>'
    : '';
  const boardTable = boardRows.length
    ? '<h3 class="pbw-sec-title">' + esc(tr('', 'Method probes')) + '</h3>' +
      '<div class="bench-table-wrap"><table class="quantum-table"><thead><tr>' +
      '<th>' + esc(tr('', 'Method')) + '</th><th>' + esc(tr('', 'Core')) + '</th><th>' + esc(tr('', 'Status')) + '</th>' +
      '<th>' + esc(tr('', 'Latency')) + '</th><th>' + esc(tr('', 'Throughput')) + '</th><th>' + esc(tr('', 'PMTU')) + '</th>' +
      '<th>' + esc(tr('', 'Score')) + '</th><th>' + esc(tr('', 'Error')) + '</th></tr></thead><tbody>' +
      boardRows.map(r => {
        const st = ctbReach(r.reachability);
        const badge = st === 'ok'
          ? '<span class="badge ok"><span class="dot"></span>' + esc(tr('', 'Completed')) + '</span>'
          : st === 'bad'
            ? '<span class="badge err"><span class="dot"></span>' + esc(tr('', 'Failed')) + '</span>'
            : (r.reachability ? '<span class="badge dim"><bdi dir="ltr">' + esc(String(r.reachability)) + '</bdi></span>' : '<span class="badge dim">' + esc(tr('', 'Pending')) + '</span>');
        return '<tr><td class="mono" dir="ltr">' + esc(r.method || '—') + '</td>' +
          '<td class="mono" dir="ltr">' + esc(r.engine || '—') + '</td>' +
          '<td>' + badge + '</td>' +
          '<td class="u-text-center">' + (r.latency_ms != null && r.latency_ms !== '' ? '<bdi dir="ltr">' + esc(String(Math.round(Number(r.latency_ms) * 100) / 100)) + ' ms</bdi>' : '—') + '</td>' +
          '<td class="u-text-center">' + (r.throughput != null && r.throughput !== '' && Number(r.throughput) > 0 ? '<bdi dir="ltr">' + esc(ctbRate(Number(r.throughput))) + '</bdi>' : '—') + '</td>' +
          '<td class="u-text-center">' + (r.pmtu != null && r.pmtu !== '' ? esc(String(r.pmtu)) : '—') + '</td>' +
          '<td class="u-text-center">' + (r.score != null && r.score !== '' ? '<bdi dir="ltr">' + esc(String(r.score)) + '</bdi>' : '—') + '</td>' +
          '<td class="u-text-center">' + (r.error ? '<span class="qs-hint" title="' + esc(String(r.error)) + '">' + esc(String(r.error).slice(0, 80)) + '</span>' : '—') + '</td></tr>';
      }).join('') + '</tbody></table></div>'
    : '';
  host.innerHTML =
    '<div class="pbw-stepper-wrap">' + bwStepperHTML() + '</div>' +
    '<div class="pbw-progress-head">' +
    '<span class="badge ' + (g.running || g.boardRunning ? 'ok' : 'dim') + '"><span class="dot"></span>' + esc(g.running || g.boardRunning ? tr('', 'Running') : tr('', 'Finished')) + '</span>' +
    '<span class="qs-hint">' + esc(tr('', '{n} completed').replace('{n}', String(doneCount))) + '</span>' +
    '<span class="u-flex-1"></span>' +
    (cleanupLine ? '<span class="qs-hint pbw-cleanup">' + cleanupLine + '</span>' : '') +
    '</div>' +
    bwPhaseLine() +
    (g.running || g.boardRunning ? '<div class="u-grid u-gap-8">' + skel(2) + '</div>' : '') +
    pairTable + boardTable +
    (g.boardNote ? '<p class="qs-hint">' + esc(g.boardNote) + '</p>' : '') +
    '<div class="mtb-acts">' +
    '<button type="button" class="quantum-btn quantum-btn-secondary" id="bwStop"' + (g.running ? '' : ' hidden') + '>' + esc(tr('', 'Stop')) + '</button>' +
    '<button type="button" class="quantum-btn quantum-btn-secondary" id="bwAgain">' + esc(tr('', 'Run again')) + '</button>' +
    '<button type="button" class="quantum-btn quantum-btn-primary" id="bwNew">' + esc(tr('', 'New benchmark')) + '</button></div>';
  const stopB = $('bwStop'), againB = $('bwAgain'), newB = $('bwNew');
  if (stopB) stopB.onclick = bwStop;
  if (againB) againB.onclick = () => { clearTimeout(g.timer); g.running = false; g.boardRunning = false; bwStart(); };
  if (newB) newB.onclick = async () => {
    await api('/api/benchmark/pair-clear', {}, 'POST').catch(() => {});
    clearTimeout(g.timer);
    bwState = {
      step: 1, topo: null, topoName: '', iran: null, iranAgent: '', iranDC: '',
      foreign: null, foreignAgent: '', foreignDC: '',
      picked: [], pool: bwCache.topos,
      running: false, view: null, timer: null,
      boardRunning: false, boardView: null,
      pairErr: null, boardErr: null, boardNote: '', loadErr: null,
    };
    loadBenchWizard();
  };
}
(function bwWire() {
  const host = $('benchWizard');
  if (!host) return;
  host.addEventListener('click', ev => {
    const el = ev.target && ev.target.closest ? ev.target.closest.bind(ev.target) : null;
    if (!el) return;
    const goto = el('[data-bw-goto]');
    if (goto) {
      const n = Number(goto.getAttribute('data-bw-goto')) || 1;
      if (n <= bwState.step && n !== bwState.step) { bwState.step = n; bwRender(); }
      return;
    }
    const topo = el('[data-bw-topo]');
    if (topo) { bwPickTopo(topo.getAttribute('data-bw-topo'), topo.getAttribute('data-bw-name')); return; }
    const agent = el('[data-bw-agent]');
    if (agent && !agent.disabled) { bwPickAgent(agent.getAttribute('data-bw-agent'), agent.getAttribute('data-bw-v')); return; }
    const core = el('[data-bw-core]');
    if (core) { bwPickCore(core.getAttribute('data-bw-core')); return; }
  });
})();

// ---------- C-Tunnel method board (tab-cboard, §2.23) ----------------------
// The live test page dedicated to the ctunnel core: pick an Iran and a
// foreign agent, fire GET /api/benchmark/method-board?iran=&kharej=&run=1
// and every transport method is probed through the real pair — reachability,
// latency, throughput, PMTU and a score — with the best method suggested.
// The endpoint is landing in parallel (BACKEND-42/43): until it answers,
// the page says so honestly instead of inventing numbers.
let ctbAgents = null;      // the fleet rows from /api/ui/agents
let ctbAgentsErr = null;
let ctbAgentsLoading = false;
let ctbState = { iran: '', kharej: '', running: false, view: null, timer: null, err: null };

async function loadCtunBoard() {
  const host = $('ctunBoard');
  if (!host) return;
  if (ctbState.running) { ctbPoll(); return; }
  if (!ctbAgents && !ctbAgentsErr && !ctbAgentsLoading) {
    ctbAgentsLoading = true;
    try {
      const d = await api('/api/ui/agents');
      ctbAgents = (d && d.agents) || [];
    } catch (err) {
      ctbAgentsErr = (err && err.message) || String(err);
    } finally {
      ctbAgentsLoading = false;
    }
  }
  ctbRender();
}
function ctbSideList(side) {
  const rows = ctbAgents || [];
  return side === 'iran' ? rows.filter(a => a.role === 'iran') : rows.filter(a => a.role !== 'iran');
}
function ctbAgentCard(a, side) {
  const on = (side === 'iran' ? ctbState.iran : ctbState.kharej) === String(a.id);
  const online = String(a.status || '') === 'online';
  return '<button type="button" class="mtb-agent-card bw-card' + (on ? ' on' : '') + '" data-ctb-pick="' + side + '" data-ctb-v="' + esc(String(a.id)) + '" aria-pressed="' + on + '">' +
    '<span class="mtb-agc-ico">' + topologyFlagSvg(String(a.country || '').toLowerCase()) + '</span>' +
    '<span class="mtb-agc-tx"><b>' + esc(a.name || '#' + a.id) + '</b><i>' + esc(a.arch || '') + '</i></span>' +
    '<span class="badge ' + (online ? 'ok' : 'dim') + '"><span class="dot"></span>' + esc(online ? tr('', 'Online') : tr('', 'Offline')) + '</span>' +
    (on ? '<span class="tu-pick-ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg></span>' : '') +
    '</button>';
}
function ctbPick(side, v) {
  if (side !== 'iran' && side !== 'kharej') return;
  if (!v) return;
  // a picked card toggles off on a second click
  if (side === 'iran') ctbState.iran = ctbState.iran === v ? '' : v;
  else ctbState.kharej = ctbState.kharej === v ? '' : v;
  ctbState.err = null;
  ctbRender();
}
function ctbRender() {
  const host = $('ctunBoard');
  if (!host) return;
  if (ctbAgentsErr) { host.innerHTML = stateError(ctbAgentsErr, 'ctbagents', true); return; }
  if (ctbAgentsLoading) { host.innerHTML = '<div class="u-grid u-gap-8">' + skel(3) + '</div>'; return; }
  if (ctbState.view) { ctbRenderRun(); return; }
  if (ctbState.err) { host.innerHTML = stateError(ctbState.err, 'ctbrun', true); return; }
  const sides = [
    ['iran', tr('', 'Iran side'), tr('', 'Pick the Iran agent of the pair')],
    ['kharej', tr('', 'Foreign side'), tr('', 'Pick the foreign agent of the pair')],
  ];
  const body = sides.map(([side, lbl, hint]) => {
    const list = ctbSideList(side);
    return '<div class="ctb-side"><p class="qs-hint u-m-0"><b>' + esc(lbl) + '</b> — ' + esc(hint) + '</p>' +
      (list.length ? '<div class="tu-cards">' + list.map(a => ctbAgentCard(a, side)).join('') + '</div>'
        : '<div class="ent-empty ent-empty-sm" role="status"><b>' + esc(tr('', 'No agents on this side yet')) + '</b><span>' + esc(tr('', 'Enroll an agent to test the method board through it.')) + '</span></div>') +
      '</div>';
  }).join('');
  const ready = ctbState.iran && ctbState.kharej;
  host.innerHTML = '<div class="ctb-pickgrid">' + body + '</div>' +
    '<div class="mtb-acts"><span class="qs-hint">' + esc(tr('', 'The live run probes every method through the chosen pair — it can take a few minutes.')) + '</span>' +
    '<button type="button" class="quantum-btn quantum-btn-primary" id="ctbRunBtn"' + (ready ? '' : ' disabled') + '>' + esc(tr('', 'Run live board')) + '</button></div>';
  const run = $('ctbRunBtn');
  if (run) run.onclick = ctbRun;
}
// ctbNormBoard reads the board payload defensively: the endpoint is landing
// in parallel, so results may ride `results`/`rows`/`methods` and the best
// suggestion `best`/`suggested` (object or bare method string) — anything
// absent stays absent and renders —.
function ctbNormBoard(d) {
  if (!d || typeof d !== 'object') return null;
  const rows = (Array.isArray(d.results) && d.results) || (Array.isArray(d.rows) && d.rows) || (Array.isArray(d.methods) && d.methods) || [];
  // the backend (BACKEND-42) flags the winner with rows[].recommended and
  // repeats it as the bare `best` string — prefer the recommended row so the
  // best card carries the winner's own stats
  let bestObj = d.best && typeof d.best === 'object' ? d.best : (d.suggested && typeof d.suggested === 'object' ? d.suggested : null);
  const bestName = (d.best && typeof d.best === 'string' && d.best) || (d.suggested && typeof d.suggested === 'string' && d.suggested) || '';
  if (!bestObj) {
    const rec = rows.find(r => r && r.recommended === true);
    bestObj = rec || (bestName ? { method: bestName } : null);
  }
  return {
    running: d.running === true,
    phase: d.phase || d.stage || '',
    cur: d.cur_method || d.current || d.cur || '',
    iranName: d.iran_name || '',
    kharejName: d.kharej_name || '',
    rows: rows,
    best: bestObj,
    pmtu: d.pmtu != null ? d.pmtu : (bestObj && bestObj.pmtu != null ? bestObj.pmtu : null),
    deploy: d.deploy && typeof d.deploy === 'object' ? d.deploy : null,
    error: d.error || '',
  };
}
// the board's reachability vocabulary (BACKEND-42): ok | converge-timeout |
// stopped | failed | unprobed — ok/bad get the strong badges, the rest render
// as a dim badge carrying the raw word (nothing invented)
function ctbReach(v) {
  const s = String(v == null ? '' : v).toLowerCase();
  if (s === 'pass' || s === 'ok' || s === 'reachable' || s === 'up' || s === 'alive') return 'ok';
  if (s === 'blocked' || s === 'fail' || s === 'failed' || s === 'down' || s === 'unreachable' || s === 'filtered') return 'bad';
  return '';
}
// wire bits-per-second formatter (the board's throughput unit) — bps/Kbps/Mbps/Gbps
function ctbRate(v) {
  const n = Number(v);
  if (!isFinite(n) || n <= 0) return '';
  if (n >= 1e9) return (n / 1e9).toFixed(1) + ' Gbps';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + ' Mbps';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + ' Kbps';
  return Math.round(n) + ' bps';
}
async function ctbRun() {
  if (ctbState.running || !ctbState.iran || !ctbState.kharej) return;
  ctbState.running = true;
  ctbState.err = null;
  ctbState.view = null;
  ctbRenderRunning(null);
  try {
    const d = await api('/api/benchmark/method-board?iran=' + encodeURIComponent(ctbState.iran) + '&kharej=' + encodeURIComponent(ctbState.kharej) + '&run=1');
    ctbState.view = ctbNormBoard(d);
  } catch (err) {
    ctbState.running = false;
    ctbState.err = (err && err.message) || String(err);
    ctbState.view = null;
    ctbRender();
    return;
  }
  if (ctbState.view && ctbState.view.running) ctbPoll();
  else { ctbState.running = false; ctbRenderRun(); }
}
async function ctbPoll() {
  if (!ctbState.running) return;
  try {
    const d = await api('/api/benchmark/method-board?iran=' + encodeURIComponent(ctbState.iran) + '&kharej=' + encodeURIComponent(ctbState.kharej));
    ctbState.view = ctbNormBoard(d);
    ctbState.err = null;
    ctbRenderRun();
    if (ctbState.view && ctbState.view.running) ctbState.timer = setTimeout(ctbPoll, 2000);
    else { ctbState.running = false; ctbRenderRun(); toastOk(tr('', 'Method board'), tr('', 'Live board finished')); }
  } catch (err) {
    ctbState.err = (err && err.message) || String(err);
    ctbRenderRun();
    ctbState.timer = setTimeout(ctbPoll, 3000);
  }
}
function ctbRenderRunning(view) {
  const host = $('ctunBoard');
  if (!host) return;
  const cur = view && view.cur ? '<b>' + esc(String(view.cur)) + '</b> · ' : '';
  host.innerHTML = '<div class="ctb-running" role="status"><span class="dot"></span>' +
    esc(tr('', 'Probing every method through the live pair')) + ' — ' + cur + esc(tr('', 'results stream in as each method answers.')) + '</div>' +
    '<div class="u-grid u-gap-8">' + skel(4) + '</div>';
}
function ctbRow(r) {
  const reach = ctbReach(r.reachability);
  const badge = reach === 'ok'
    ? '<span class="badge ok"><span class="dot"></span>' + esc(tr('', 'Reachable')) + '</span>'
    : reach === 'bad'
      ? '<span class="badge err"><span class="dot"></span>' + esc(tr('', 'Blocked')) + '</span>'
      : (r.reachability
        ? '<span class="badge dim" title="' + esc(tr('', 'converge-timeout / stopped / unprobed — the row keeps its honest word')) + '"><bdi dir="ltr">' + esc(String(r.reachability)) + '</bdi></span>'
        : '<span class="badge dim">—</span>');
  const lat = (r.latency_ms != null && r.latency_ms !== '') ? '<bdi dir="ltr">' + esc(String(Math.round(Number(r.latency_ms) * 100) / 100)) + ' ms</bdi>' : '—';
  const thr = (r.throughput != null && r.throughput !== '' && Number(r.throughput) > 0) ? '<bdi dir="ltr">' + esc(ctbRate(Number(r.throughput))) + '</bdi>' : '—';
  const pmtu = (r.pmtu != null && r.pmtu !== '') ? esc(String(r.pmtu)) : '—';
  const score = (r.score != null && r.score !== '') ? '<bdi dir="ltr">' + esc(String(r.score)) + '</bdi>' : '—';
  const bestMark = r.recommended === true ? '<span class="ctun-yes" title="' + esc(tr('', 'Recommended by the board')) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 7.7l5.4-.8z"/></svg></span>' : '';
  return '<tr>' +
    '<td><b>' + esc(r.method || r.name || '—') + '</b>' + bestMark + '</td>' +
    '<td>' + ctunLayerBadge(r.layer) + '</td>' +
    '<td>' + ctunTextBadge(r.transport) + '</td>' +
    '<td class="u-text-center">' + esc(ctunIpver(r.ipver)) + '</td>' +
    '<td>' + badge + '</td>' +
    '<td class="num">' + lat + '</td>' +
    '<td class="num">' + thr + '</td>' +
    '<td class="num">' + pmtu + '</td>' +
    '<td class="num">' + score + '</td>' +
    '<td class="ctb-note">' + (r.error ? '<span class="qs-hint" title="' + esc(String(r.error)) + '">' + esc(String(r.error).slice(0, 80)) + '</span>' : '—') + '</td>' +
    '</tr>';
}
function ctbBestCard(view) {
  const b = view.best;
  if (!b) return '';
  const stat = (k, v) => v ? '<span class="ctb-best-stat"><span>' + esc(k) + '</span><bdi dir="ltr">' + esc(String(v)) + '</bdi></span>' : '';
  const deployReady = !!view.deploy;
  return '<div class="ctb-best">' +
    '<div class="ctb-best-main"><span class="ctb-best-lbl">' + esc(tr('', 'Best method')) + '</span>' +
    '<b>' + esc(b.method || b.name || '—') + '</b>' +
    '<i>' + esc([b.layer, b.transport, b.ipver ? ctunIpver(b.ipver) : ''].filter(Boolean).join(' · ') || '—') + '</i></div>' +
    '<div class="ctb-best-stats">' +
    stat(tr('', 'Score'), b.score != null && b.score !== '' ? String(b.score) : '') +
    stat(tr('', 'Latency'), b.latency_ms != null && b.latency_ms !== '' ? Math.round(Number(b.latency_ms) * 100) / 100 + ' ms' : '') +
    stat(tr('', 'Throughput'), b.throughput != null && b.throughput !== '' && Number(b.throughput) > 0 ? ctbRate(Number(b.throughput)) : '') +
    stat('PMTU', view.pmtu != null && view.pmtu !== '' ? String(view.pmtu) : '') +
    '</div>' +
    '<button type="button" class="quantum-btn quantum-btn-primary" id="ctbDeploy"' + (deployReady ? '' : ' disabled title="' + esc(tr('', 'The deploy action lands with the backend — the suggested method is recorded here')) + '"') + '>' + esc(tr('', 'Deploy best')) + '</button></div>' +
    (deployReady ? '' : '<p class="qs-hint u-m-0">' + esc(tr('', 'Deploy wiring arrives with the backend — until it lands the card only records the suggestion.')) + '</p>');
}
function ctbRenderRun() {
  const host = $('ctunBoard');
  if (!host) return;
  const view = ctbState.view;
  if (!view) { ctbRender(); return; }
  // running with no rows yet: the progress banner + skeleton
  if (view.running && !view.rows.length) { ctbRenderRunning(view); return; }
  const rows = view.rows.map(ctbRow).join('');
  const errBox = ctbState.err
    ? '<div class="ctb-pollerr" role="alert">' + esc(tr('', 'Polling error — retrying')) + ': ' + esc(ctbState.err) + '</div>'
    : '';
  const feedErr = view.error && !view.rows.length
    ? stateError(view.error, 'ctbrun', true)
    : '';
  // live run: the banner rides the table so rows-so-far stream in as each
  // method answers; the best card waits for the finished board
  const runBanner = view.running
    ? '<div class="ctb-running" role="status"><span class="dot"></span>' +
      esc(tr('', 'Probing every method through the live pair')) + ' — ' +
      (view.cur ? '<b>' + esc(String(view.cur)) + '</b> · ' : '') +
      esc(tr('', 'results stream in as each method answers.')) + '</div>'
    : '';
  host.innerHTML =
    '<div class="tc-header u-bb-ln u-pb-16 u-mb-16"><div><span class="tc-title u-fs-16 u-fw-700">' + esc(tr('', 'Live board')) + '</span>' +
    '<div class="qs-hint u-mt-4">' + esc(tr('', 'Pair: {iran} \u2194 {kharej}')
      .replace('{iran}', view.iranName || ctbAgentName(ctbState.iran)).replace('{kharej}', view.kharejName || ctbAgentName(ctbState.kharej))) + '</div></div>' +
    '<span class="badge ' + (view.rows.length ? 'ok' : 'dim') + '"><span class="dot"></span>' + esc(tr('', '{n} methods probed').replace('{n}', String(view.rows.length))) + '</span></div>' +
    errBox + feedErr + runBanner +
    (view.rows.length
      ? '<div class="bench-table-wrap"><table class="quantum-table"><thead><tr>' +
        '<th>' + esc(tr('', 'Method')) + '</th><th>' + esc(tr('', 'Layer')) + '</th><th>' + esc(tr('', 'Transport')) + '</th><th>' + esc(tr('', 'IP')) + '</th>' +
        '<th>' + esc(tr('', 'Reachability')) + '</th><th>' + esc(tr('', 'Latency')) + '</th><th>' + esc(tr('', 'Throughput')) + '</th>' +
        '<th>' + esc(tr('', 'PMTU')) + '</th><th>' + esc(tr('', 'Score')) + '</th><th>' + esc(tr('', 'Error')) + '</th>' +
        '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
        (view.running ? '' : ctbBestCard(view))
      : (!feedErr ? '<div class="ent-empty" role="status"><b>' + esc(tr('', 'No method results yet')) + '</b><span>' + esc(tr('', 'Run the live board to probe every ctunnel method through the pair.')) + '</span></div>' : '')) +
    (view.running ? '' : '<div class="mtb-acts"><button type="button" class="quantum-btn quantum-btn-secondary" id="ctbAgain">' + esc(tr('', 'Run again')) + '</button>' +
    '<button type="button" class="quantum-btn quantum-btn-secondary" id="ctbNew">' + esc(tr('', 'New pair')) + '</button></div>');
  const again = $('ctbAgain'), fresh = $('ctbNew');
  if (again) again.onclick = () => { ctbRun(); };
  if (fresh) fresh.onclick = () => { clearTimeout(ctbState.timer); ctbState = { iran: '', kharej: '', running: false, view: null, timer: null, err: null }; ctbRender(); };
  const dep = $('ctbDeploy');
  if (dep && view.deploy) dep.onclick = ctbDeployBest;
}
function ctbAgentName(id) {
  const a = (ctbAgents || []).find(x => String(x.id) === String(id));
  return a ? (a.name || '#' + a.id) : (id ? '#' + id : '—');
}
async function ctbDeployBest() {
  const view = ctbState.view;
  if (!view || !view.best || !view.deploy) return;
  try {
    await api('/api/benchmark/method-board/deploy', {
      iran: ctbState.iran, kharej: ctbState.kharej, method: view.best.method || view.best.name || '',
    }, 'POST');
    toastOk(tr('', 'Method board'), tr('', 'Best method deploy requested: {m}').replace('{m}', String(view.best.method || '')));
  } catch (err) {
    toastErr(tr('', 'Method board'), (err && err.message) || String(err));
  }
}

// ---------- Kernel Tuning (tab-netopt) -------------------------------------
// Live kernel network state per agent — BBR, queue discipline, GSO and MTU
// probing — from GET /api/optimization/kernel. The endpoint is landing in
// parallel (BACKEND-42/43): until it answers the card shows the honest
// error/empty state, never invented values.
let ktData = null;
let ktErr = null;
let ktLoading = false;
// ktNorm reads the payload defensively: the real shape (BACKEND-42) rides
// `agents` as {agent, name, online, status, congestion_control, bbr_available,
// qdisc, tcp_mtu_probing, gso, …error} — but the fallback spellings stay so a
// future field rename cannot silently blank the card. Each fact may be a
// boolean or a sysctl string ('bbr', 'fq', '1'…).
function ktNorm(d) {
  const rows = Array.isArray(d) ? d : (d && (d.agents || d.rows || d.kernels || d.nodes)) || [];
  return rows.map(r => {
    const ag = r.agent && typeof r.agent === 'object' ? r.agent : {};
    // the display name wins over the agent-id string (the real shape carries
    // agent: id + name: display name side by side)
    const name = ag.name || r.name || r.agent_name || (typeof r.agent === 'string' ? r.agent : '') || r.agent_id || r.id || '';
    const id = ag.id || r.agent_id || r.agent || r.id || '';
    const bbr = r.bbr != null ? r.bbr : (r.congestion_control != null ? r.congestion_control : null);
    const fq = r.fq != null ? r.fq : (r.qdisc != null ? r.qdisc : null);
    const gso = r.gso != null ? r.gso : (r.gso_enabled != null ? r.gso_enabled : null);
    const mtu = r.mtu_probing != null ? r.mtu_probing : (r.tcp_mtu_probing != null ? r.tcp_mtu_probing : (r.mtu_probe != null ? r.mtu_probe : null));
    const offline = r.online === false;
    return { id, name, bbr, fq, gso, mtu, offline, detail: r.detail || r.error || (offline ? tr('', 'Agent offline') : '') };
  }).filter(r => r.id || r.name);
}
function ktCell(v, goodVal) {
  if (v == null || v === '') return '<span class="art-dash">—</span>';
  if (v === true) return '<span class="ctun-yes" aria-label="on">✓</span>';
  if (v === false) return '<span class="ctun-no" aria-label="off">✗</span>';
  const s = String(v);
  const on = ktCellTruth(s, goodVal);
  return '<span class="' + (on ? 'ctun-yes' : 'ctun-tb') + '"><bdi dir="ltr">' + esc(s) + '</bdi></span>';
}
function renderKernelTuning() {
  const host = $('ktBody');
  if (!host) return;
  if (ktLoading) { host.innerHTML = '<div class="u-grid u-gap-8">' + skel(3) + '</div>'; return; }
  if (ktErr) { host.innerHTML = stateError(ktErr, 'kt', true); return; }
  const rows = ktData || [];
  if (!rows.length) {
    host.innerHTML = '<div class="ent-empty" role="status"><b>' + esc(tr('', 'No kernel state reported yet')) + '</b>' +
      '<span>' + esc(tr('', 'The agents report their kernel tuning here as soon as the optimization endpoint serves it.')) + '</span></div>';
    return;
  }
  const bbrOn = rows.filter(r => ktCellTruth(r.bbr, 'bbr')).length;
  host.innerHTML = '<p class="qs-hint u-m-0">' + esc(tr('', '{n} of {m} agents report BBR').replace('{n}', String(bbrOn)).replace('{m}', String(rows.length))) + '</p>' +
    '<div class="kt-tblwrap"><table class="ent-tbl kt-tbl"><thead><tr>' +
    '<th>' + esc(tr('', 'Agent')) + '</th><th>' + esc(tr('', 'BBR')) + '</th><th>' + esc(tr('', 'Queue (fq)')) + '</th>' +
    '<th>' + esc(tr('', 'GSO')) + '</th><th>' + esc(tr('', 'MTU probing')) + '</th><th>' + esc(tr('', 'Notes')) + '</th>' +
    '</tr></thead><tbody>' +
    rows.map(r => '<tr>' +
      '<td><b>' + esc(r.name || '—') + '</b></td>' +
      '<td>' + ktCell(r.bbr, 'bbr') + '</td>' +
      '<td>' + ktCell(r.fq, 'fq') + '</td>' +
      '<td>' + ktCell(r.gso) + '</td>' +
      '<td>' + ktCell(r.mtu) + '</td>' +
      '<td class="ctb-note">' + (r.detail ? '<span class="qs-hint" title="' + esc(String(r.detail)) + '">' + esc(String(r.detail).slice(0, 80)) + '</span>' : '—') + '</td>' +
      '</tr>').join('') +
    '</tbody></table></div>' +
    '<p class="qs-hint u-m-0">' + esc(tr('', 'Read-only for now: the apply path for kernel tuning lands with the backend.')) + '</p>';
}
// boolean/string truthiness for the summary line (mirrors ktCell's on-rule);
// 'fq_codel' counts as a fair queue the same way 'fq' does
function ktCellTruth(v, goodVal) {
  if (v === true) return true;
  if (v === false || v == null || v === '') return false;
  const s = String(v);
  if (goodVal) return s.toLowerCase().split(/[\s,]+/).some(t => t === goodVal || t.startsWith(goodVal + '_'));
  return /^(1|on|yes|enabled|true)$/i.test(s);
}
async function loadKernelTuning() {
  const host = $('ktBody');
  if (!host || ktLoading) return;
  ktLoading = true;
  ktErr = null;
  renderKernelTuning();
  try {
    const d = await api('/api/optimization/kernel');
    ktData = ktNorm(d);
  } catch (err) {
    ktErr = (err && err.message) || String(err);
    ktData = null;
  } finally {
    ktLoading = false;
    renderKernelTuning();
  }
}
(function ktWire() {
  const ref = $('ktRefresh');
  if (ref) ref.addEventListener('click', () => loadKernelTuning());
})();
(function ctbWire() {
  const host = $('ctunBoard');
  if (!host) return;
  host.addEventListener('click', e => {
    const pick = e.target && e.target.closest ? e.target.closest('[data-ctb-pick]') : null;
    if (pick) { ctbPick(pick.getAttribute('data-ctb-pick'), pick.getAttribute('data-ctb-v')); }
  });
})();

// ---------- Bagher (SSH pool carrier): created in Setup, run from the Tunnel tab ----------
_sshfwdData = null;

function formatSpeedRate(bytesPerSec) {
  if (!bytesPerSec || bytesPerSec <= 0) return '0 B/s';
  const k = 1024;
  const sizes = ['B/s', 'KB/s', 'MB/s', 'GB/s'];
  const i = Math.min(Math.floor(Math.log(bytesPerSec) / Math.log(k)), sizes.length - 1);
  return (bytesPerSec / Math.pow(k, i)).toFixed(1) + ' ' + sizes[i];
}
// bwRenderRun and the method-board table call it fmtSpeedRate — same formatter
function fmtSpeedRate(v) { return formatSpeedRate(v); }

async function loadSSHFwd() {
  try {
    _sshfwdData = await api('/api/sshfwd');
    renderSSHFwd();
  } catch (err) {
    reportErr('sshfwd', err);
  }
}

function renderSSHFwd() {
  bagherSetupSync();
  if ($('sEngine') && $('sEngine').value === 'bagher') renderSetupLock();
  // the Tunnel tab's Bagher card reads _sshfwdData
  if (window._lastLocal) { try { renderPeers(tunPeerCache); } catch (_) { /* cosmetic */ } }
}

// Universal Clipboard Copy with legacy execCommand and prompt fallbacks
function copyTextSafe(text, title, msg) {
  if (!text) {
    toastErr('Copy Error', 'No text to copy.');
    return;
  }
  const fallback = () => {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      ta.setAttribute('readonly', '');
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, 999999);
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) {
        toastOk(title || 'Copied', msg || 'Copied to clipboard successfully.');
        return;
      }
    } catch (e) {
      console.warn('execCommand copy failed:', e);
    }
    window.prompt('Copy with Ctrl+C:', text);
  };

  if (navigator && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(text).then(() => {
      toastOk(title || 'Copied', msg || 'Copied to clipboard successfully.');
    }).catch(err => {
      console.warn('clipboard.writeText failed, using fallback:', err);
      fallback();
    });
  } else {
    fallback();
  }
}

// Start a stopped Iran-side Bagher with its saved settings.
async function bagherStartClick() {
  try {
    toast(tr('', 'Starting Bagher'), '');
    const res = await api('/api/sshfwd', { action: 'enable', mode: 'bagher', role: 'iran' });
    toastOk(tr('', 'Bagher started'), (res && res.message) || '');
    await loadSSHFwd();
  } catch (err) {
    toastErr(tr('', 'Bagher did not start'), err.message || String(err));
  }
}

async function bagherIranApplyClick() {
  const val = id => ($(id) ? $(id).value.trim() : '');
  const remote_host = val('sshfwdRemoteHost');
  const ports = val('sshfwdPorts');
  const w = $('setupWarn');
  w.classList.add('hidden');
  if (!remote_host || !ports) {
    w.textContent = !remote_host ? tr('', 'Enter the foreign server public IP.') : tr('', 'Enter at least one port to forward, for example 443, 8443.');
    w.classList.remove('hidden');
    $(!remote_host ? 'sshfwdRemoteHost' : 'sshfwdPorts').focus();
    return;
  }
  const btn = $('setupBtn');
  const oldTxt = btn.textContent;
  btn.disabled = true;
  btn.innerHTML = '<span class="ent-spinner"></span> ' + esc(tr('', 'Applying…'));
  try {
    const res = await api('/api/sshfwd', {
      action: 'enable',
      mode: 'bagher',
      role: 'iran',
      remote_host,
      remote_user: val('sshfwdRemoteUser') || 'root',
      name: val('sshfwdName') || undefined, // empty keeps the saved name
      ssh_port: parseInt(val('sshfwdRemotePort'), 10) || 22,
      ports,
      pool_count: parseInt(val('sshfwdPoolCount'), 10) || 25,
      udp: !!($('sshfwdUdp') && $('sshfwdUdp').checked),
      frp_bind_port: parseInt(val('sshfwdFRPPort'), 10) || 55400
    });
    if (res && res.bundle) renderBundleBox($('setupBundle'), res.bundle);
    toastOk(tr('', 'Bagher is running'), tr('', 'Copy the bundle to the foreign server.'));
    await loadSSHFwd();
  } catch (err) {
    w.textContent = err.message || String(err);
    w.classList.remove('hidden');
    toastErr(tr('', 'Setup failed'), err.message || String(err));
  }
  btn.disabled = false;
  btn.textContent = oldTxt;
  renderSetupLock();
}

// Foreign side: the BAGHER: bundle pasted into Setup's bundle box.
async function bagherForeignConnectClick(bundle) {
  const w = $('joinWarn'), out = $('joinOut');
  w.classList.add('hidden');
  try {
    // The body comes from the shared join builder, so the Setup tab, this
    // click and the topology wizard's foreign flow all send the same request.
    const req = await joinRequestBody(bundle);
    const res = await api(req.path, req.body);
    out.classList.remove('hidden');
    out.textContent = (res && res.message) || tr('', 'Connected to the Iran server');
    toastOk(tr('', 'Connected to the Iran server'));
    await loadSSHFwd();
    refresh();
  } catch (err) {
    w.textContent = err.message || String(err);
    w.classList.remove('hidden');
  }
}

async function bagherStopTunnelClick() {
  try {
    toastOk('Stopping...', 'Stopping Bagher tunnel services...');
    await api('/api/sshfwd', { action: 'disable' });
    toastOk('Tunnel Stopped', 'Bagher tunnel service disabled successfully.');
    await loadSSHFwd();
  } catch (err) {
    toastErr('Failed to Stop Tunnel', err.message || err);
  }
}

async function cleanBagherTunnelClick() {
  const ok = await entConfirm('Purge Bagher Tunnel', 'Clean and purge Bagher Tunnel?\n\nThis will stop and remove all Bagher systemd services (frps, frpc, ssh-fwd), delete systemd service units, remove generated frp configs, clear firewall rules, and reset the tunnel to initial state. The SSH keypair is preserved.', 'Purge Services');
  if (!ok) return;
  try {
    toastOk('Cleaning Tunnel', 'Purging Bagher services and configuration...');
    const res = await api('/api/sshfwd', { action: 'clean' });
    if (res && res.status === 'ok') {
      toastOk('Tunnel Cleaned', 'Bagher tunnel has been completely reset.');
      if ($('sEngine') && $('sEngine').value === 'bagher') $('setupBundle').classList.add('hidden');
      await loadSSHFwd();
      if (typeof refreshDash === 'function') await refreshDash();
      if (typeof refreshTunnel === 'function') await refreshTunnel();
    } else {
      toastErr('Clean Failed', res ? res.message : 'Unknown error');
    }
  } catch (err) {
    toastErr('Clean Error', err.message || err);
  }
}

function sshfwdCopyForeignClick() {
  copyTextSafe(($('sshfwdForeignCmd') || {}).value, 'Command Copied', 'Run it on the foreign server.');
}
function sshfwdCopyAuthClick() {
  copyTextSafe(($('sshfwdAuthLine') || {}).value, 'Line Copied', 'Add it to authorized_keys on the foreign server.');
}

// Clears the Connectivity Rescue DNAT redirect that can steal Bagher's ports
// (backend: /api/sshfwd clear_dnat -> cleanDnatConflict).
async function sshfwdClearDnatClick() {
  if (!await entConfirm('Clear DNAT Conflicts?', 'Turns off the Connectivity Rescue port redirect (quantum-rescue-dnat) so Bagher can use its ports. Rescue stays off until you enable it again.', 'Clear DNAT Conflicts')) return;
  try {
    const res = await api('/api/sshfwd', { action: 'clear_dnat' });
    toastOk('DNAT Cleared', (res && res.message) || 'Rescue redirect removed.');
    await loadSSHFwd();
  } catch (err) {
    toastErr('Clear Failed', err.message || err);
  }
}

function bagherCopyBundleClick() {
  const val = ((_sshfwdData || {}).bundle || '').trim();
  if (!val) {
    toastErr(tr('', 'No bundle yet'), tr('', 'Start Bagher in Setup first.'));
    return;
  }
  copyTextSafe(val, tr('', 'Bundle copied'), tr('', 'Paste it on the foreign server.'));
}

(function initSSHFwdEvents() {
  function on(id, ev, fn) { const el = $(id); if (el) el.addEventListener(ev, fn); }
  on('sshfwdCopyAuthBtn', 'click', sshfwdCopyAuthClick);
  on('sshfwdCopyForeignBtn', 'click', sshfwdCopyForeignClick);

  // Auto-select text on click
  ['sshfwdForeignCmd', 'sshfwdAuthLine'].forEach(id => {
    const el = $(id);
    if (el) el.addEventListener('click', () => { el.select(); });
  });
})();

function openBagherQuickEdit() {
  const d = _sshfwdData || {};
  if ($('bagherQuickRemoteHost')) $('bagherQuickRemoteHost').value = d.remote_host || ($('sshfwdRemoteHost') ? $('sshfwdRemoteHost').value : '');
  if ($('bagherQuickPorts')) {
    const p = Array.isArray(d.ports) ? d.ports.join(', ') : (d.ports || ($('sshfwdPorts') ? $('sshfwdPorts').value : ''));
    $('bagherQuickPorts').value = p;
  }
  if ($('bagherQuickPoolCount')) $('bagherQuickPoolCount').value = d.pool_count || 25;
  if ($('bagherQuickBindPort')) $('bagherQuickBindPort').value = d.frp_bind_port || 55400;
  if ($('bagherQuickUdp')) $('bagherQuickUdp').checked = !!d.udp;
  const warn = $('bagherQuickEditWarn');
  if (warn) { warn.textContent = ''; warn.classList.add('hidden'); }
  modalShow($('bagherQuickEditModal'), closeBagherQuickEdit);
}

function closeBagherQuickEdit() {
  modalHide($('bagherQuickEditModal'));
}

// More foreign servers on this Bagher hub: each gets its own SSH carrier and
// its own bundle; the ports of two foreign servers may not overlap.
function bagherAddLinkStep(done) {
  $('bagherAddLinkForm').hidden = done;
  $('bagherAddLinkDone').hidden = !done;
  $('bagherAddLinkSave').hidden = done;
  $('bagherAddLinkCopy').hidden = !done;
  $('bagherAddLinkCancel').textContent = tr('', done ? 'Done' : 'Cancel');
}
function openBagherAddLink() {
  ['bagherLinkName', 'bagherLinkHost', 'bagherLinkPorts', 'bagherLinkSSHPort', 'bagherLinkUser'].forEach(id => { $(id).value = ''; });
  $('bagherLinkUdp').checked = !!(_sshfwdData || {}).udp;
  $('bagherAddLinkWarn').classList.add('hidden');
  bagherAddLinkStep(false);
  modalShow($('bagherAddLinkModal'), closeBagherAddLink);
}
function closeBagherAddLink() {
  modalHide($('bagherAddLinkModal'));
}
async function saveBagherAddLink() {
  const warn = $('bagherAddLinkWarn');
  const say = m => { warn.textContent = m; warn.classList.remove('hidden'); };
  const remote_host = $('bagherLinkHost').value.trim(), ports = $('bagherLinkPorts').value.trim();
  if (!remote_host) return say(tr('', 'Enter the foreign server address.'));
  if (!ports) return say(tr('', 'Enter at least one port.'));
  warn.classList.add('hidden');
  const btn = $('bagherAddLinkSave');
  btn.disabled = true;
  try {
    const res = await api('/api/sshfwd', {
      action: 'add_link', remote_host, ports, udp: $('bagherLinkUdp').checked, name: $('bagherLinkName').value.trim(),
      ssh_port: parseInt($('bagherLinkSSHPort').value, 10) || 0, remote_user: $('bagherLinkUser').value.trim(),
    });
    if (res.status_data) { _sshfwdData = res.status_data; renderSSHFwd(); }
    $('bagherLinkBundle').value = res.bundle || '';
    bagherAddLinkStep(true);
    toastOk(tr('', 'Foreign server added'), tr('', 'Paste the bundle on that server.'));
  } catch (err) {
    say(err.message || String(err));
  } finally {
    btn.disabled = false;
  }
}
function copyBagherAddLinkBundle() {
  copyTextSafe($('bagherLinkBundle').value, tr('', 'Bundle copied'), tr('', 'Paste it on the foreign server.'));
}
function bagherLinkCopyBundle(id) {
  const l = (((_sshfwdData || {}).links) || []).find(x => x.id === id);
  if (!l || !l.bundle) { toastErr(tr('', 'No bundle yet'), tr('', 'Open the Tunnel tab again in a moment.')); loadSSHFwd(); return; }
  copyTextSafe(l.bundle, tr('', 'Bundle copied'), tr('', 'Paste it on the foreign server.'));
}
async function bagherLinkRemove(id) {
  const l = (((_sshfwdData || {}).links) || []).find(x => x.id === id) || {};
  const ok = await entConfirm(tr('', 'Remove foreign server'),
    tr('', 'Stop the Bagher link to {host} and remove it from this server? Its ports stop working here. On the foreign server, remove Bagher from its Tunnel tab.').replace('{host}', l.remote_host || ('#' + id)),
    tr('', 'Remove'));
  if (!ok) return;
  try {
    const res = await api('/api/sshfwd', { action: 'remove_link', id });
    if (res.status_data) { _sshfwdData = res.status_data; renderSSHFwd(); }
    toastOk(tr('', 'Foreign server removed'), l.remote_host || '');
  } catch (err) {
    toastErr(tr('', 'Remove failed'), err.message || String(err));
  }
}

async function saveBagherQuickEdit() {
  const remote_host = $('bagherQuickRemoteHost') ? $('bagherQuickRemoteHost').value.trim() : '';
  const ports = $('bagherQuickPorts') ? $('bagherQuickPorts').value.trim() : '';
  const pool_count = parseInt($('bagherQuickPoolCount') ? $('bagherQuickPoolCount').value : '', 10) || 25;
  const frp_bind_port = parseInt($('bagherQuickBindPort') ? $('bagherQuickBindPort').value : '', 10) || 55400;
  const udp = !!($('bagherQuickUdp') && $('bagherQuickUdp').checked);
  const warn = $('bagherQuickEditWarn');

  if (!remote_host) {
    if (warn) { warn.textContent = 'Please enter a valid Foreign Server IP / Host.'; warn.classList.remove('hidden'); }
    return;
  }
  if (!ports) {
    if (warn) { warn.textContent = 'Please specify at least one forwarded port.'; warn.classList.remove('hidden'); }
    return;
  }
  if (warn) warn.classList.add('hidden');

  try {
    toastOk('Updating...', 'Applying Bagher tunnel changes...');
    const res = await api('/api/sshfwd', {
      action: 'enable',
      mode: 'bagher',
      role: 'iran',
      remote_host, // SSH port and user stay as set up (this used to reset them to 22 / root)
      ports,
      pool_count,
      frp_bind_port,
      udp
    });
    toastOk('Bagher Updated', 'Tunnel settings updated and applied successfully!');
    closeBagherQuickEdit();
    if (typeof loadSSHFwd === 'function') await loadSSHFwd();
    if (typeof pollDashboard === 'function') await pollDashboard();
  } catch (err) {
    if (warn) { warn.textContent = err.message || String(err); warn.classList.remove('hidden'); }
    toastErr('Update Failed', err.message || String(err));
  }
}

window.bagherIranApplyClick = bagherIranApplyClick;
window.bagherStartClick = bagherStartClick;
window.openBagherSetup = openBagherSetup;
window.bagherStopTunnelClick = bagherStopTunnelClick;
window.bagherCopyBundleClick = bagherCopyBundleClick;
window.cleanBagherTunnelClick = cleanBagherTunnelClick;
window.openBagherQuickEdit = openBagherQuickEdit;
window.closeBagherQuickEdit = closeBagherQuickEdit;
window.saveBagherQuickEdit = saveBagherQuickEdit;
window.openBagherAddLink = openBagherAddLink;
window.closeBagherAddLink = closeBagherAddLink;
window.saveBagherAddLink = saveBagherAddLink;
window.copyBagherAddLinkBundle = copyBagherAddLinkBundle;
window.bagherLinkCopyBundle = bagherLinkCopyBundle;
window.bagherLinkRemove = bagherLinkRemove;
window.sshfwdClearDnatClick = sshfwdClearDnatClick;
window.sshfwdCopyForeignClick = sshfwdCopyForeignClick;
window.sshfwdCopyAuthClick = sshfwdCopyAuthClick;


// ==========================================
// Cluster: pools, Iran hubs, DNS failover, extra hubs of a foreign server
// ==========================================
_clusterData = null;
let _clTimer = null, _clPoolEdit = null, _clDnsFilled = false, _clHcFilled = false, _clJoinCode = '';

const CL_MODE = {
  failover: 'All traffic on the first healthy server (lowest priority number); the next one takes over within seconds.',
  balance: 'Each new connection goes to a healthy server, in proportion to its weight.',
  sticky: 'Each user (source IP) always goes to the same server, so their exit IP does not change. Users are spread by weight.',
  latency: 'All traffic on the healthy server with the lowest ping. It moves only when another one is clearly faster for 10 seconds.',
  least: 'New connections go to the servers with the fewest open connections (per unit of weight). Best for long connections such as VLESS and VMess.',
};
const CL_MODE_NAME = { failover: 'Failover', balance: 'Balance', sticky: 'Sticky per user', latency: 'Lowest latency', least: 'Least connections' };
const CL_STATE = {
  ok: ['ok', 'Healthy'], degraded: ['warn', 'Degraded'], 'fail-open': ['err', 'No Healthy Server'],
  forward: ['warn', 'Forwarded to Another Hub'], down: ['err', 'Down'], disabled: ['dim', 'Disabled'], starting: ['dim', 'Starting'],
};
const CL_PROTO = { both: 'TCP+UDP', tcp: 'TCP', udp: 'UDP' };

function clPoll() {
  clearTimeout(_clTimer);
  _clTimer = setTimeout(() => {
    const tab = $('tab-cluster');
    if (tab && !tab.hidden && !document.hidden) loadClusterStatus(); else clPoll();
  }, 3000);
}

async function loadClusterStatus(manual) {
  try {
    const d = await api('/api/cluster/status');
    _clusterData = d;
    renderClusterUI(d);
  } catch (e) {
    if (manual) toastErr(tr('cl_load_err', 'Cannot load the cluster'), e.message || String(e));
  }
  clPoll();
}

const clMs = v => (v == null || v < 0) ? '—' : Math.round(v) + ' ms';
const clSt = (kind, text) => `<span class="ent-st ${kind}"><i></i>${esc(tr('', text))}</span>`;
// A linked hub on another panel version: the cluster needs the same one everywhere.
const clHubVerBadge = h => !h.version_differs ? ''
  : `<span class="badge warn">${esc(tr('', h.version ? 'Different: update both servers' : 'Older version: update it too'))}</span>`;

function renderClusterUI(d) {
  const links = d.links || [], pools = d.pools || [], hubs = d.hubs || [], joined = d.joined_hubs || [];
  const spoke = links.length === 0 && joined.length > 0;
  $('clHubView').classList.toggle('hidden', spoke);
  $('clSpokeView').classList.toggle('hidden', !spoke);
  const rb = $('clRoleBadge');
  rb.className = 'badge info';
  rb.textContent = spoke ? tr('cl_role_spoke', 'Foreign server') : tr('cl_role_hub', 'Iran hub');
  const kpi = (label, value, kind) => `<div class="cl-kpi ${kind || ''}"><span>${esc(tr('', label))}</span><b>${esc(value)}</b></div>`;
  if (spoke) {
    const on = joined.filter(h => h.active && h.session).length;
    $('clKpis').innerHTML = kpi('Iran hubs served', on + ' / ' + joined.length, on === joined.length ? 'ok' : 'warn');
  } else {
    const okPools = pools.filter(p => p.state === 'ok').length;
    const up = links.filter(l => l.up).length;
    const hubsUp = hubs.filter(h => h.up).length;
    $('clKpis').innerHTML =
      kpi('Healthy pools', okPools + ' / ' + pools.length, pools.length && okPools < pools.length ? 'warn' : '') +
      kpi('Foreign servers up', up + ' / ' + links.length, up < links.length ? 'warn' : '') +
      kpi('Iran hubs reachable', hubsUp + ' / ' + hubs.length, hubsUp < hubs.length ? 'warn' : '') +
      kpi('DNS failover', d.dns && d.dns.enabled ? tr('', 'On') : tr('', 'Off'));
  }
  const errs = [];
  if (d.apply_error) errs.push(tr('', 'The kernel rules could not be applied:') + ' ' + d.apply_error);
  (d.warnings || []).forEach(w => errs.push(w));
  $('clApplyErr').classList.toggle('hidden', !errs.length);
  $('clApplyErr').textContent = errs.join('\n');
  if (spoke) {
    clRenderJoined(joined);
  } else {
    clRenderPools(pools, links);
    clRenderLinks(links);
    clRenderHubs(hubs, d);
    clRenderDNS(d.dns || {});
    clRenderHealth(d);
  }
  const map = _clView === 'map';
  $('clMapBody').classList.toggle('hidden', !map);
  $('clViewMap').classList.toggle('on', map);
  $('clViewMap').setAttribute('aria-pressed', map);
  $('clViewList').classList.toggle('on', !map);
  $('clViewList').setAttribute('aria-pressed', !map);
  if (map) {
    $('clHubView').classList.add('hidden');
    $('clSpokeView').classList.add('hidden');
    clMapRender(d);
    clInspect(d);
  }
  clRenderEvents(d.events || []);
}

// ---- pools ----

function clRenderPools(pools, links) {
  const box = $('clPools');
  if (!pools.length) {
    box.innerHTML = `<div class="ent-empty">${esc(tr('', 'No pools yet. Add a foreign server in Setup, press New Pool on its port (for example 443), then add more foreign servers in Setup with the same port: they join the pool by themselves.'))}</div>`;
    return;
  }
  box.innerHTML = pools.map(p => clPoolCard(p, links)).join('');
}

function clPoolCard(p, links) {
  const st = CL_STATE[p.state] || CL_STATE.starting;
  const P = jsArg(p.port), R = jsArg(p.proto);
  const status = p.member_status || [];
  const color = link => Math.max(0, (p.members || []).findIndex(m => m.link === link)) % 6;
  const bar = (p.targets || []).map(t => {
    const s = status.find(x => x.link === t.link) || {};
    return `<span class="cl-c${color(t.link)}" style="width:${(t.share * 100).toFixed(1)}%" title="${esc((s.name || 'link ' + t.link) + ' ' + Math.round(t.share * 100) + '%')}"></span>`;
  }).join('');
  // Weight matters in balance, sticky and least connections, priority in failover; latency uses neither.
  const cfgCol = p.mode === 'failover' ? 'priority' : (p.mode === 'balance' || p.mode === 'sticky' || p.mode === 'least') ? 'weight' : '';
  const rows = (p.members || []).map(m => {
    const s = status.find(x => x.link === m.link) || {};
    let health;
    if (s.missing) health = clSt('off', 'Tunnel removed');
    else if (m.drain) health = clSt('warn', 'Draining');
    else if (!s.listening) health = clSt('off', 'Not serving this port');
    else if (s.check === 'fail') health = clSt('err', 'Service down');
    else if (s.up) health = clSt('on', 'Up');
    else health = clSt('err', 'Down');
    if (s.check === 'fail' && s.check_reason) health += `<div class="u-hint-12">${esc(tr('', s.check_reason))}</div>`;
    else if (s.check === 'ok') health += `<div class="u-hint-12">${esc(tr('', 'service check passes'))}</div>`;
    const L = m.link;
    let tags = s.stale ? ` <span class="badge warn">${esc(tr('', 'Peer id now another server'))}</span>` : '';
    if (m.backup) tags += ` <span class="badge dim">${esc(tr('', 'Standby'))}</span>`;
    if (s.full) tags += ` <span class="badge warn">${esc(tr('', 'Full'))}</span>`;
    const share = s.share ? Math.round(s.share * 100) + '%' : '—';
    const conns = (s.conns == null || s.conns < 0) ? '—' : String(s.conns) + (m.max_conn ? ' / ' + m.max_conn : '');
    return `<tr>
      <td><span class="cl-sw cl-c${color(L)}"></span><b>${esc(s.name || ('link ' + L))}</b>${tags}<div class="u-hint-12">${esc(L === 0 ? tr('', 'main tunnel') : tr('', 'peer') + ' ' + L)}${m.port ? ' · ' + tr('', 'port') + ' ' + m.port : ''}</div></td>
      <td class="cl-wrap">${health}</td>
      <td class="num">${conns}</td>
      <td class="num">${clMs(s.latency_ms)}</td>
      <td class="num">${share}</td>
      ${cfgCol === 'weight' ? `<td><input class="quantum-input cl-num" type="number" min="1" max="100" value="${m.weight || 1}" aria-label="${esc(tr('', 'Weight'))}" onchange="clMemberSet(${P},${R},${L},'weight',this.value)"></td>` : ''}
      ${cfgCol === 'priority' ? `<td><input class="quantum-input cl-num" type="number" min="0" max="1000" value="${m.priority || 0}" aria-label="${esc(tr('', 'Priority'))}" onchange="clMemberSet(${P},${R},${L},'priority',this.value)"></td>` : ''}
      <td class="cl-acts">
        <button class="quantum-btn quantum-btn-secondary u-btn-xs" onclick="clMemberAct(${P},${R},${L},'${m.drain ? 'resume' : 'drain'}')">${esc(tr('', m.drain ? 'Resume' : 'Drain'))}</button>
        <button class="quantum-btn quantum-btn-ghost u-btn-xs" onclick="clMemberAct(${P},${R},${L},'remove')">${esc(tr('', 'Remove'))}</button>
      </td></tr>`;
  }).join('');
  const inPool = new Set((p.members || []).map(m => m.link));
  const addable = links.filter(l => !inPool.has(l.id));
  const addSel = addable.length ? `<select class="quantum-input cl-sel" aria-label="${esc(tr('', 'Add a foreign server'))}" onchange="clMemberAdd(${P},${R},this.value)">
      <option value="">${esc(tr('', 'Add a foreign server…'))}</option>
      ${addable.map(l => `<option value="${l.id}">${esc(l.name)} (${esc(l.remote || '')})</option>`).join('')}</select>` : '';
  const modeSel = `<select class="quantum-input cl-sel" aria-label="${esc(tr('', 'Mode'))}" onchange="clPoolPatch(${P},${R},{mode:this.value})">
      ${Object.keys(CL_MODE_NAME).map(k => `<option value="${k}" ${p.mode === k ? 'selected' : ''}>${esc(tr('', CL_MODE_NAME[k]))}</option>`).join('')}</select>`;
  return `<div class="cl-pool">
    <div class="cl-pool-h">
      <div class="u-flex u-ai-c u-gap-8 u-wrap">
        <b class="cl-port">${p.port}</b><span class="badge dim">${CL_PROTO[p.proto] || esc(p.proto)}</span>
        ${p.name ? `<span class="u-c-tx2">${esc(p.name)}</span>` : ''}
        <span class="badge ${st[0]}">${esc(tr('', st[1]))}</span>
      </div>
      <div class="u-flex u-gap-8 u-wrap u-ai-c">${modeSel}
        ${p.mode === 'failover' && p.no_failback ? `<button class="quantum-btn quantum-btn-secondary u-btn-xs" onclick="clPoolFailback(${P},${R})">${esc(tr('', 'Fail Back Now'))}</button>` : ''}
        <button class="quantum-btn quantum-btn-secondary u-btn-xs" onclick="clPoolOpen(${P},${R})">${esc(tr('', 'Edit'))}</button>
        <button class="quantum-btn quantum-btn-secondary u-btn-xs" onclick="clPoolPatch(${P},${R},{disabled:${!p.disabled}})">${esc(tr('', p.disabled ? 'Enable' : 'Disable'))}</button>
        <button class="quantum-btn quantum-btn-ghost u-btn-xs" onclick="clPoolDelete(${P},${R})">${esc(tr('', 'Delete'))}</button>
      </div>
    </div>
    <div class="ent-help u-m-0">${esc(tr('', CL_MODE[p.mode] || ''))}${p.check ? ' ' + esc(tr('', 'Service check every')) + ' ' + (p.check_every || 3) + ' s.' : ''}${p.mode === 'failover' && p.no_failback ? ' ' + esc(tr('', 'Failback is manual.')) : ''}</div>
    <div class="cl-bar" role="img" aria-label="${esc(tr('', 'Where new connections go'))}">${bar}</div>
    ${rows ? `<div class="ent-tbl-wrap"><table class="ent-tbl"><thead><tr><th>${esc(tr('', 'Foreign Server'))}</th><th>${esc(tr('', 'Health'))}</th><th class="num">${esc(tr('', 'Connections'))}</th><th class="num">${esc(tr('', 'Latency'))}</th><th class="num">${esc(tr('', 'Share'))}</th>${cfgCol ? `<th>${esc(tr('', cfgCol === 'weight' ? 'Weight' : 'Priority'))}</th>` : ''}<th></th></tr></thead><tbody>${rows}</tbody></table></div>`
      : `<div class="ent-empty">${esc(tr('', 'No foreign server in this pool yet.'))}</div>`}
    ${addSel}
  </div>`;
}

function clPoolFind(port, proto) {
  return ((_clusterData && _clusterData.pools) || []).find(p => p.port === Number(port) && p.proto === proto);
}

// clPoolPatch saves a pool with some fields changed (mode, disabled).
async function clPoolPatch(port, proto, changes) {
  const p = clPoolFind(port, proto);
  if (!p) return;
  const body = clPoolBody(p);
  Object.assign(body, { orig_port: p.port, orig_proto: p.proto }, changes);
  try {
    await api('/api/cluster/pool', body);
    toastOk(tr('', 'Pool saved'));
  } catch (e) { toastErr(tr('', 'Cannot save the pool'), e.message || String(e)); }
  loadClusterStatus();
}

// clPoolBody is a pool as the API takes it (the status adds state fields).
function clPoolBody(p) {
  return { port: p.port, proto: p.proto, name: p.name || '', mode: p.mode, disabled: !!p.disabled, members: p.members || [], excluded: p.excluded || [],
    check: p.check || '', check_every: p.check_every || 0, no_failback: !!p.no_failback, failback: p.failback || 0 };
}

async function clPoolFailback(port, proto) {
  try {
    await api('/api/cluster/pool/failback', { port: Number(port), proto });
    toastOk(tr('', 'Failing back'), tr('', 'New connections go to the first server again; open ones stay where they are.'));
  } catch (e) { toastErr(tr('', 'Cannot fail back'), e.message || String(e)); }
  loadClusterStatus();
}

async function clPoolDelete(port, proto) {
  if (!await entConfirm(tr('', 'Delete Pool'), tr('', 'Delete the pool on port') + ' ' + port + '? ' + tr('', 'Its tunnels go back to their own public ports; each relay restarts once.'), tr('', 'Delete Pool'))) return;
  try {
    await api('/api/cluster/pool/delete', { port: Number(port), proto });
    toastOk(tr('', 'Pool deleted'));
  } catch (e) { toastErr(tr('', 'Cannot delete the pool'), e.message || String(e)); }
  loadClusterStatus();
}

async function clMemberAdd(port, proto, link) {
  if (link === '') return;
  try {
    await api('/api/cluster/member', { port: Number(port), proto, link: Number(link), action: 'add' });
    toastOk(tr('', 'Foreign server added'), tr('', 'Its relay restarts once to move behind the pool.'));
  } catch (e) { toastErr(tr('', 'Cannot add the server'), e.message || String(e)); }
  loadClusterStatus();
}

async function clMemberSet(port, proto, link, field, value) {
  const n = Number(value);
  const body = { port: Number(port), proto, link: Number(link), action: 'set' };
  if (field === 'weight') body.weight = n; else body.priority = n;
  try { await api('/api/cluster/member', body); } catch (e) { toastErr(tr('', 'Cannot save'), e.message || String(e)); }
  loadClusterStatus();
}

async function clMemberAct(port, proto, link, action) {
  if (action === 'remove' && !await entConfirm(tr('', 'Remove From Pool'), tr('', 'Remove this foreign server from the pool? It is not added back by itself, even though its ports include the pool port.'), tr('', 'Remove'))) return;
  try {
    await api('/api/cluster/member', { port: Number(port), proto, link: Number(link), action });
    if (action === 'drain') toastOk(tr('', 'Draining'), tr('', 'No new connections; open ones finish. Resume it after the maintenance.'));
  } catch (e) { toastErr(tr('', 'Cannot change the member'), e.message || String(e)); }
  loadClusterStatus();
}

// ---- pool dialog ----

function clPoolOpen(port, proto) {
  const d = _clusterData || {};
  const links = d.links || [];
  const p = port != null ? clPoolFind(port, proto) : null;
  _clPoolEdit = p ? { port: p.port, proto: p.proto } : null;
  $('clPoolTitle').textContent = tr('', p ? 'Edit Pool' : 'New Pool');
  $('clPoolPort').value = p ? p.port : '';
  $('clPoolPortHelp').classList.toggle('hidden', !!p);
  $('clPoolProto').value = p ? p.proto : 'both';
  $('clPoolName').value = p ? (p.name || '') : '';
  $('clPoolMode').value = p ? p.mode : 'failover';
  $('clPoolCheck').value = p ? (p.check || '') : '';
  $('clPoolCheckEvery').value = p && p.check_every ? p.check_every : 3;
  $('clPoolFailback').value = p && p.no_failback ? 'manual' : 'auto';
  const byLink = new Map((p ? p.members : []).map(m => [m.link, m]));
  $('clPoolMembers').innerHTML = links.length ? links.map((l, i) => clPoolMemberRow(l, byLink.get(l.id) || { link: l.id, weight: 1, priority: i }, byLink.has(l.id))).join('')
    : `<div class="ent-empty">${esc(tr('', 'No tunnels on this server yet: add the foreign servers in Setup first.'))}</div>`;
  clPoolModeHelp();
  modalShow($('clPoolModal'), clPoolClose);
  setTimeout(() => $('clPoolPort').focus(), 30);
}

function clPoolClose() { modalHide($('clPoolModal')); }

// One tunnel in the pool dialog: in or out, and its settings when in.
function clPoolMemberRow(l, m, on) {
  const num = (k, label, v, min, max, ph) => `<label class="cl-pm-f"><span>${esc(tr('', label))}</span><input class="quantum-input cl-num" type="number" min="${min}" max="${max}" data-k="${k}" value="${v === undefined || v === null ? '' : v}" placeholder="${esc(tr('', ph || ''))}"></label>`;
  return `<div class="cl-pm" data-link="${l.id}">
    <label class="u-check-row"><input type="checkbox" class="cl-pm-on" value="${l.id}" ${on ? 'checked' : ''} onchange="this.closest('.cl-pm').querySelector('.cl-pm-opts').hidden=!this.checked">
      <b>${esc(l.name)}</b> <span class="u-mono u-c-mu">${esc(l.remote || '')} · ${esc((l.ports || []).join(', ') || '—')}</span></label>
    <div class="cl-pm-opts" ${on ? '' : 'hidden'}>
      ${num('weight', 'Weight', m.weight || 1, 1, 100)}
      ${num('priority', 'Priority', m.priority || 0, 0, 1000)}
      ${num('port', 'Port', m.port || '', 1, 65535, 'same')}
      ${num('max_conn', 'Max connections', m.max_conn || '', 0, 1000000, 'no limit')}
      <label class="u-check-row cl-pm-f"><input type="checkbox" data-k="backup" ${m.backup ? 'checked' : ''}> ${esc(tr('', 'Standby'))}</label>
    </div></div>`;
}

// A new pool picks the tunnels that already serve its port.
function clPoolPortChanged() {
  if (_clPoolEdit) return;
  const port = clParsePorts($('clPoolPort').value)[0];
  const links = (_clusterData && _clusterData.links) || [];
  $('clPoolMembers').querySelectorAll('.cl-pm-on').forEach(cb => {
    const l = links.find(x => x.id === Number(cb.value));
    cb.checked = !!(l && (l.ports || []).includes(port));
    cb.closest('.cl-pm').querySelector('.cl-pm-opts').hidden = !cb.checked;
  });
}

function clPoolModeHelp() {
  const mode = $('clPoolMode').value;
  $('clPoolModeHelp').textContent = tr('', CL_MODE[mode] || '');
  $('clPoolFailbackRow').classList.toggle('hidden', mode !== 'failover');
  $('clPoolCheckEvery').disabled = !$('clPoolCheck').value;
}

// clParsePorts reads "443", "443, 8443" or "2000-2005" (at most 50 ports).
function clParsePorts(s) {
  const out = [];
  for (const f of String(s).split(',').map(x => x.trim()).filter(Boolean)) {
    const m = f.match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!m) return [];
    const a = Number(m[1]), b = m[2] ? Number(m[2]) : a;
    if (a < 1 || b > 65535 || b < a || b - a > 50) return [];
    for (let p = a; p <= b; p++) if (!out.includes(p)) out.push(p);
  }
  return out.length <= 50 ? out : [];
}

async function clPoolSave() {
  const ports = clParsePorts($('clPoolPort').value);
  if (!ports.length || (_clPoolEdit && ports.length > 1)) {
    toastErr(tr('', _clPoolEdit ? 'Enter a port from 1 to 65535' : 'Enter a port, a list (443, 8443) or a range (2000-2005), at most 50 ports'));
    return;
  }
  const links = (_clusterData && _clusterData.links) || [];
  const prev = _clPoolEdit ? clPoolFind(_clPoolEdit.port, _clPoolEdit.proto) : null;
  const members = [], checked = [];
  $('clPoolMembers').querySelectorAll('.cl-pm').forEach(row => {
    const id = Number(row.dataset.link);
    if (!row.querySelector('.cl-pm-on').checked) return;
    checked.push(id);
    const old = (prev && (prev.members || []).find(m => m.link === id)) || {};
    const v = k => row.querySelector(`[data-k="${k}"]`);
    members.push(Object.assign({}, old, {
      link: id, weight: Number(v('weight').value) || 1, priority: Number(v('priority').value) || 0,
      port: Number(v('port').value) || 0, max_conn: Number(v('max_conn').value) || 0, backup: v('backup').checked,
    }));
  });
  const base = { proto: $('clPoolProto').value, name: $('clPoolName').value.trim(), mode: $('clPoolMode').value, members,
    disabled: prev ? !!prev.disabled : false, check: $('clPoolCheck').value, check_every: Number($('clPoolCheckEvery').value) || 0,
    no_failback: $('clPoolFailback').value === 'manual', failback: prev ? (prev.failback || 0) : 0 };
  const btn = $('clPoolSave');
  btn.disabled = true;
  let saved = 0;
  try {
    for (const port of ports) {
      // Tunnels left out that serve the port would join by themselves: keep them out.
      const excluded = links.filter(l => !checked.includes(l.id) && ((l.ports || []).includes(port) || (prev && (prev.excluded || []).includes(l.id)))).map(l => l.id);
      const body = Object.assign({ port, excluded }, base);
      if (_clPoolEdit) { body.orig_port = _clPoolEdit.port; body.orig_proto = _clPoolEdit.proto; }
      await api('/api/cluster/pool', body);
      saved++;
    }
    toastOk(tr('', ports.length > 1 ? 'Pools saved' : 'Pool saved') + (ports.length > 1 ? ' (' + saved + ')' : ''), tr('', 'The relays of its tunnels restart once to move behind the pool.'));
    clPoolClose();
  } catch (e) { toastErr(tr('', 'Cannot save the pool') + (ports.length > 1 ? ' (' + ports[saved] + ')' : ''), e.message || String(e)); }
  finally { btn.disabled = false; }
  loadClusterStatus();
}

// ---- tunnels ----

function clRenderLinks(links) {
  $('clLinks').innerHTML = links.length ? links.map(l => {
    const health = (l.up ? clSt('on', 'Up') : clSt('err', 'Down')) +
      (l.reason ? `<div class="u-hint-12">${esc(tr('', l.reason))}</div>` : '') +
      (l.bind_error ? `<div class="u-hint-12 u-c-er">${esc(l.bind_error)}</div>` : '');
    const ports = l.bound
      ? `<span class="badge info" title="${esc(l.addr)}">${esc(tr('', 'In a pool'))}</span> <span class="u-mono">${esc((l.listen_tcp || []).join(', ') || '—')}</span>`
      : `<span class="u-mono">${esc((l.ports || []).join(', ') || '—')}</span>`;
    return `<tr><td><b>${esc(l.name)}</b><div class="u-hint-12">${esc(l.id === 0 ? tr('', 'main tunnel') : tr('', 'peer') + ' ' + l.id)} · ${esc(l.engine)}</div></td>
      <td class="mono">${esc(l.remote || '—')}</td><td class="cl-wrap">${health}</td><td class="num">${clMs(l.latency_ms)}</td><td>${ports}</td></tr>`;
  }).join('') : `<tr><td colspan="5"><div class="ent-empty">${esc(tr('', 'No tunnels on this server yet. Pools are made of the tunnels to your foreign servers (Setup).'))}</div></td></tr>`;
}

// ---- Iran hubs ----

function clRenderHubs(hubs, d) {
  $('clHubForward').checked = !!d.hub_forward;
  const box = $('clHubs');
  if (!hubs.length) {
    box.innerHTML = `<div class="ent-empty">${esc(tr('', 'No other Iran hub is linked. Show Join Code here and paste it on the other Iran server.'))}</div>`;
    return;
  }
  const rows = hubs.map(h => {
    const status = !h.up ? clSt('err', 'Unreachable') + (h.error ? `<div class="u-hint-12">${esc(h.error)}</div>` : '')
      : h.healthy ? clSt('on', 'Up') : clSt('warn', 'Up, no working tunnel');
    const pools = Object.keys(h.pools || {}).sort().map(k => {
      const v = h.pools[k], s = CL_STATE[v.state] || CL_STATE.starting;
      return `<span class="badge ${s[0]}">${esc(k)}</span>`;
    }).join(' ') || '—';
    return `<tr><td><b>${esc(h.name || h.id)}</b><div class="u-hint-12 u-mono">${esc(h.id)}${h.version ? ' · ' + esc(h.version) : ''}</div>${clHubVerBadge(h)}</td>
      <td class="mono">${esc(h.public_ip || '—')}</td><td class="cl-wrap">${status}${h.last_seen ? `<div class="u-hint-12">${esc(tr('', 'last seen'))} ${esc(h.last_seen)}</div>` : ''}</td>
      <td class="num">${clMs(h.up ? h.latency_ms : -1)}</td><td>${pools}</td>
      <td><button class="quantum-btn quantum-btn-ghost u-btn-xs" onclick="clHubRemove(${jsArg(h.id)},${jsArg(h.name || h.id)})">${esc(tr('', 'Unlink'))}</button></td></tr>`;
  }).join('');
  box.innerHTML = `<div class="ent-tbl-wrap"><table class="ent-tbl"><thead><tr><th>${esc(tr('', 'Hub'))}</th><th>${esc(tr('', 'Public IP'))}</th><th>${esc(tr('', 'Status'))}</th><th class="num">${esc(tr('', 'Latency'))}</th><th>${esc(tr('', 'Pools There'))}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

async function clJoinCodeOpen() {
  try {
    const r = await api('/api/cluster/join-code', {});
    _clJoinCode = r.code || '';
    $('clJoinCode').textContent = _clJoinCode;
    modalShow($('clJoinCodeModal'), clJoinCodeClose);
  } catch (e) { toastErr(tr('', 'Cannot make the join code'), e.message || String(e)); }
}
function clJoinCodeClose() { modalHide($('clJoinCodeModal')); }
function clJoinCodeCopy() { copyTextSafe(_clJoinCode, tr('', 'Join code copied'), tr('', 'Paste it on the other Iran server: Cluster, Link a Hub.')); }

function clHubAddOpen() {
  $('clHubCode').value = '';
  modalShow($('clHubAddModal'), clHubAddClose);
  setTimeout(() => $('clHubCode').focus(), 30);
}
function clHubAddClose() { modalHide($('clHubAddModal')); }

async function clHubAdd() {
  const code = $('clHubCode').value.trim();
  if (!code) return;
  const btn = $('clHubAddBtn');
  btn.disabled = true;
  try {
    const r = await api('/api/cluster/hubs/add', { code });
    toastOk(tr('', 'Hub linked'), (r.hub && (r.hub.name || r.hub.public_ip)) || '');
    clHubAddClose();
  } catch (e) { toastErr(tr('', 'Cannot link the hub'), e.message || String(e)); }
  finally { btn.disabled = false; }
  loadClusterStatus();
}

async function clHubRemove(id, name) {
  if (!await entConfirm(tr('', 'Unlink Hub'), tr('', 'Stop backing up with') + ' ' + name + '? ' + tr('', 'It is asked to forget this hub too.'), tr('', 'Unlink'))) return;
  try { await api('/api/cluster/hubs/delete', { id }); toastOk(tr('', 'Hub unlinked')); }
  catch (e) { toastErr(tr('', 'Cannot unlink the hub'), e.message || String(e)); }
  loadClusterStatus();
}

// ---- settings ----

function clRenderHealth(d) {
  if (_clHcFilled || !d.health) return;
  _clHcFilled = true;
  $('clHcInterval').value = d.health.interval_ms;
  $('clHcFall').value = d.health.fall;
  $('clHcRise').value = d.health.rise;
}

async function clSettingsSave(health) {
  const body = {};
  if (health) body.health = { interval_ms: Number($('clHcInterval').value), fall: Number($('clHcFall').value), rise: Number($('clHcRise').value) };
  else body.hub_forward = $('clHubForward').checked;
  try {
    await api('/api/cluster/settings', body);
    toastOk(tr('', 'Saved'));
    _clHcFilled = false;
  } catch (e) { toastErr(tr('', 'Cannot save'), e.message || String(e)); }
  loadClusterStatus();
}

async function clRulesShow() {
  const box = $('clRules');
  try {
    const r = await fetch(at('/api/cluster/rules'));
    box.textContent = (await r.text()) || tr('', 'No rules: no pool and no forwarding.');
  } catch (e) { box.textContent = String(e); }
  box.classList.remove('hidden');
}

function clRenderDNS(dns) {
  const b = $('clDnsBadge');
  b.className = 'badge ' + (!dns.enabled ? 'dim' : dns.error ? 'err' : 'ok');
  b.textContent = tr('', !dns.enabled ? 'Off' : dns.error ? 'Error' : 'On');
  if (!_clDnsFilled) {
    _clDnsFilled = true;
    $('clDnsName').value = dns.name || '';
    $('clDnsTTL').value = dns.ttl || 60;
    $('clDnsEnabled').checked = !!dns.enabled;
    $('clDnsProvider').value = dns.provider === 'webhook' ? 'webhook' : 'cloudflare';
    $('clDnsURL').value = dns.url || '';
    _clDnsSaved = { provider: dns.provider === 'webhook' ? 'webhook' : 'cloudflare', hasToken: !!dns.has_token };
    clDnsProviderChanged();
  }
  const lines = [];
  if (dns.enabled) {
    lines.push(tr('', 'Points to:') + ' ' + ((dns.records || []).join(', ') || '—'));
    if ((dns.want || []).length) lines.push(tr('', 'Working hubs:') + ' ' + dns.want.join(', '));
    lines.push(tr('', dns.leader ? 'This hub writes the record.' : 'Another hub writes the record (the one with the lowest id).'));
    if (dns.last_run) lines.push(tr('', 'Last check:') + ' ' + dns.last_run);
  }
  if (dns.error) lines.push(tr('', 'Error:') + ' ' + dns.error);
  $('clDnsState').textContent = lines.join('\n');
}

// The token saved for one provider is never used by the other one.
let _clDnsSaved = { provider: 'cloudflare', hasToken: false };
function clDnsProviderChanged() {
  const prov = $('clDnsProvider').value, hook = prov === 'webhook';
  $('clDnsURLRow').classList.toggle('hidden', !hook);
  $('clDnsTokenLabel').textContent = tr('', hook ? 'Secret (optional, sent as Authorization: Bearer)' : 'Cloudflare API token (Zone, DNS, Edit)');
  $('clDnsHookHelp').classList.toggle('hidden', !hook);
  const saved = _clDnsSaved.provider === prov && _clDnsSaved.hasToken;
  $('clDnsToken').placeholder = tr('', saved ? 'Saved; paste a new one to replace it' : hook ? 'Optional' : 'API token');
}

async function clDnsSave(test) {
  const provider = $('clDnsProvider').value;
  const body = { provider, url: $('clDnsURL').value.trim(), name: $('clDnsName').value.trim(), ttl: Number($('clDnsTTL').value) || 60, enabled: $('clDnsEnabled').checked, test: !!test };
  const tok = $('clDnsToken').value.trim();
  if (tok) body.token = tok;
  try {
    const r = await api('/api/cluster/dns', body);
    if (test) toastOk(tr('', provider === 'webhook' ? 'The webhook answered' : 'Cloudflare answered'), tr('', provider === 'webhook' ? 'Working hubs sent:' : 'The record points to:') + ' ' + ((r.records || []).join(', ') || '—'));
    else { toastOk(tr('', 'DNS failover saved')); $('clDnsToken').value = ''; _clDnsFilled = false; }
  } catch (e) { toastErr(tr('', test ? 'The test failed' : 'Cannot save'), e.message || String(e)); }
  if (!test) loadClusterStatus();
}

// ---- foreign server ----

function clRenderJoined(joined) {
  $('clJoined').innerHTML = joined.map(h => {
    const st = !h.active ? clSt('err', 'Stopped') : h.session ? clSt('on', 'Connected') : clSt('warn', 'Running, not connected');
    const act = h.first ? `<span class="u-hint-12">${esc(tr('', 'set up in Setup'))}</span>`
      : `<button class="quantum-btn quantum-btn-ghost u-btn-xs" onclick="clLeaveHub(${h.id},${jsArg(h.name)})">${esc(tr('', 'Leave'))}</button>`;
    return `<tr><td><b>${esc(h.first ? tr('', 'First hub') : h.name)}</b></td><td class="mono">${esc(h.iran_pub || '—')}</td>
      <td>${st}</td><td class="mono">${esc(h.svc || '')}</td><td>${act}</td></tr>`;
  }).join('');
}

// clJoinHub joins with the form whose ids start with p (the list view's or the map inspector's).
async function clJoinHub(p) {
  p = p || 'clJoin';
  const bundle = $(p + 'Bundle').value.trim();
  if (!bundle) return;
  const btn = $(p + 'Btn'), out = $(p + 'Out');
  btn.disabled = true;
  btn.textContent = tr('', 'Joining… (up to 4 min)');
  out.classList.add('hidden');
  try {
    const r = await api('/api/cluster/join-hub', { bundle, name: $(p + 'Name').value.trim() });
    toastOk(tr('', 'Hub joined'));
    out.textContent = r.output || '';
    out.classList.toggle('hidden', !r.output);
    $(p + 'Bundle').value = '';
  } catch (e) {
    toastErr(tr('', 'Cannot join the hub'), e.message || String(e));
  } finally {
    btn.disabled = false;
    btn.textContent = tr('', 'Join Hub');
  }
  loadClusterStatus();
}

async function clLeaveHub(id, name) {
  if (!await entConfirm(tr('', 'Leave Hub'), tr('', 'Stop serving') + ' ' + name + '? ' + tr('', 'Its client, config and GRE interface are removed from this server.'), tr('', 'Leave'))) return;
  try { await api('/api/cluster/leave-hub', { id }); toastOk(tr('', 'Left the hub')); }
  catch (e) { toastErr(tr('', 'Cannot leave the hub'), e.message || String(e)); }
  loadClusterStatus();
}

// ---- cluster map ----
// A picture of the cluster: users and the other Iran hubs on the left, this
// hub with its pools in the middle, the foreign servers on the right. Line
// thickness is the share of new connections, color the health. Clicking any
// part opens it in the inspector next to the map, where everything about it
// can be changed. The map is redrawn on every poll; the inspector's forms are
// only rebuilt when the selection changes (or after a save), so a poll never
// wipes what is being typed.

let _clView = (() => { try { return localStorage.getItem('clView') || 'map'; } catch (e) { return 'map'; } })();
let _clSel = '', _clInsKey = null, _clInsMode = '';

function clSetView(v) {
  _clView = v === 'list' ? 'list' : 'map';
  try { localStorage.setItem('clView', _clView); } catch (e) {}
  if (_clusterData) renderClusterUI(_clusterData);
}

function clTrunc(s, n) { s = String(s ?? ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
const CL_MODE_SHORT = { failover: 'Failover', balance: 'Balance', sticky: 'Sticky', latency: 'Latency', least: 'Least conn' };
const clPoolKind = st => ({ ok: 'ok', degraded: 'warn', forward: 'warn', 'fail-open': 'err', down: 'err' }[st] || 'off');
const clPoolKey = p => p.port + '/' + p.proto;

// clSelPool / clSelLink find what a selection key points to.
function clSelParse(key) {
  const [k, a, b] = String(key || '').split(':');
  return { k, a, b };
}
function clPoolByKey(pk) {
  const [port, proto] = String(pk || '').split('/');
  return clPoolFind(port, proto);
}

// clSelect selects a part of the map ("" = this hub) and fills the inspector.
function clSelect(key) {
  const { k } = clSelParse(key);
  if (k === 'add') {
    const what = clSelParse(key).a;
    if (what === 'pool') return clPoolOpen();
    if (what === 'hub') return clHubAddOpen();
    if (what === 'server') return goTab('setup');
  }
  _clSel = key;
  _clInsKey = null;
  if (_clusterData) { clMapRender(_clusterData); clInspect(_clusterData); }
  const ins = $('clIns');
  // the inspector sits under the map on narrow screens: bring it into view
  if (ins && ins.getBoundingClientRect().top >= $('clMap').getBoundingClientRect().bottom) ins.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function clMapWire() {
  const svg = $('clMap');
  if (!svg || svg._wired) return;
  svg._wired = true;
  svg.addEventListener('click', e => {
    const g = e.target.closest('[data-sel]');
    if (g) clSelect(g.getAttribute('data-sel'));
  });
  svg.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const g = e.target.closest('[data-sel]');
    if (g) { e.preventDefault(); clSelect(g.getAttribute('data-sel')); }
  });
}

// ---- drawing ----

function clSvgNode(key, x, y, w, h, cls, inner, label) {
  const sel = _clSel === key ? ' sel' : '';
  return `<g class="cl-n ${cls}${sel}" data-sel="${esc(key)}" role="button" tabindex="0" aria-label="${esc(label)}"><title>${esc(label)}</title>` +
    `<rect class="cl-n-bg" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>${inner}</g>`;
}

function clSvgEdge(key, x1, y1, x2, y2, cls, width, flow, label, tag) {
  const dx = Math.max(40, (x2 - x1) / 2);
  const p = `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
  const sel = key && _clSel === key ? ' sel' : '';
  const attrs = key ? ` data-sel="${esc(key)}" role="button" tabindex="0" aria-label="${esc(label)}"` : '';
  return `<g class="cl-e ${cls}${sel}"${attrs}><title>${esc(label)}</title><path class="cl-e-hit" d="${p}"/>` +
    `<path class="cl-e-line" d="${p}" stroke-width="${width.toFixed(1)}"/>${flow ? `<path class="cl-e-flow" d="${p}"/>` : ''}` +
    (tag ? `<text class="cl-t-share" x="${(0.216 * x1 + 0.189 * dx + 0.784 * x2 - 0.441 * dx).toFixed(1)}" y="${(0.216 * y1 + 0.784 * y2 - 6).toFixed(1)}">${esc(tag)}</text>` : '') + `</g>`;
}

const clDot = (cx, cy, kind) => `<circle class="cl-dot ${kind}" cx="${cx}" cy="${cy}" r="5"/>`;
const clTxt = (x, y, cls, s) => `<text class="${cls}" x="${x}" y="${y}">${esc(s)}</text>`;

function clMapRender(d) {
  const svg = $('clMap');
  if (!svg) return;
  clMapWire();
  const links = d.links || [], joined = d.joined_hubs || [];
  if (links.length === 0 && joined.length > 0) return clMapRenderSpoke(d, svg);
  const pools = d.pools || [], hubs = d.hubs || [], dns = d.dns || {};
  const W = 820, SRV_H = 62, SRV_G = 14, POOL_H = 52, POOL_G = 10, SIDE_H = 58, SIDE_G = 16;
  const nSrv = links.length + 1, nSide = 3 + hubs.length;
  const hubH = 96 + (pools.length + 1) * (POOL_H + POOL_G);
  const H = Math.max(nSrv * (SRV_H + SRV_G), hubH + 24, nSide * (SIDE_H + SIDE_G)) + 36;
  const col = (n, h, g) => (H - (n * (h + g) - g)) / 2;
  const hubX = 262, hubW = 236, hubY = (H - hubH) / 2;
  const srvX = 600, srvW = 206, srvY0 = col(nSrv, SRV_H, SRV_G);
  const sideX = 14, sideW = 190, sideY0 = col(nSide, SIDE_H, SIDE_G);
  const srvY = i => srvY0 + i * (SRV_H + SRV_G);
  const sideY = i => sideY0 + i * (SIDE_H + SIDE_G);
  const poolY = j => hubY + 84 + j * (POOL_H + POOL_G);
  const linkIdx = new Map(links.map((l, i) => [l.id, i]));
  let edges = '', nodes = '';

  // traffic and conns per link, over every pool
  const connsBy = {}, totalConns = { n: 0, known: false };
  pools.forEach(p => (p.member_status || []).forEach(s => {
    if (s.conns != null && s.conns >= 0) { connsBy[s.link] = (connsBy[s.link] || 0) + s.conns; totalConns.n += s.conns; totalConns.known = true; }
  }));

  // left column: users, DNS, linked hubs, + link a hub
  const uy = sideY(0);
  nodes += clSvgNode('users', sideX, uy, sideW, SIDE_H, '', clTxt(sideX + 16, uy + 25, 'cl-t1', tr('', 'Users')) +
    clTxt(sideX + 16, uy + 44, 'cl-t2', totalConns.known ? totalConns.n + ' ' + tr('', 'open connections') : tr('', 'connect to this hub')), tr('', 'Users'));
  edges += clSvgEdge('', sideX + sideW, uy + SIDE_H / 2, hubX, hubY + 36, 'ok', 3, true, tr('', 'Users'));
  const dy = sideY(1);
  const dnsKind = !dns.enabled ? 'off' : dns.error ? 'err' : 'ok';
  nodes += clSvgNode('dns', sideX, dy, sideW, SIDE_H, dns.enabled ? '' : 'dim', clDot(sideX + 18, dy + 21, dnsKind) +
    clTxt(sideX + 32, dy + 25, 'cl-t1', tr('', 'DNS Failover')) +
    clTxt(sideX + 16, dy + 44, 'cl-t2', dns.enabled ? clTrunc(dns.name, 22) : tr('', 'Off')), tr('', 'DNS Failover'));
  if (dns.enabled) edges += clSvgEdge('', sideX + sideW, dy + SIDE_H / 2, hubX, hubY + 56, dnsKind === 'ok' ? 'standby' : 'err', 2, false, tr('', 'DNS Failover'));
  hubs.forEach((h, i) => {
    const y = sideY(2 + i), kind = !h.up ? 'err' : h.healthy ? 'ok' : 'warn';
    nodes += clSvgNode('peer:' + h.id, sideX, y, sideW, SIDE_H, '', clDot(sideX + 18, y + 21, kind) +
      clTxt(sideX + 32, y + 25, 'cl-t1', clTrunc(h.name || h.id, 11)) +
      clTxt(sideX + 16, y + 44, 'cl-t2', (h.public_ip || '') + (h.up ? ' · ' + clMs(h.latency_ms) : '')) +
      clTxt(sideX + sideW - 12, y + 25, 'cl-t2 cl-tr', tr('', 'Iran hub')), tr('', 'Iran hub') + ' ' + (h.name || h.id));
    edges += clSvgEdge('peer:' + h.id, sideX + sideW, y + SIDE_H / 2, hubX, hubY + hubH - 30, kind === 'err' ? 'err' : 'standby', 2, false,
      tr('', 'Linked hub') + ' ' + (h.name || h.id));
  });
  const ay = sideY(2 + hubs.length);
  nodes += clSvgNode('add:hub', sideX, ay, sideW, SIDE_H, 'add', clTxt(sideX + sideW / 2, ay + 34, 'cl-t1 cl-tc', '+ ' + tr('', 'Link a Hub')), tr('', 'Link a Hub'));

  // middle: this hub and its pools
  const okPools = pools.filter(p => p.state === 'ok').length;
  nodes += clSvgNode('hub', hubX, hubY, hubW, hubH, 'hubbox', clTxt(hubX + 16, hubY + 24, 'cl-t2', tr('', 'This Iran hub')) +
    clTxt(hubX + 16, hubY + 46, 'cl-t1', clTrunc(d.name || d.node_id, 24)) +
    clTxt(hubX + 16, hubY + 66, 'cl-t2', (d.public_ip || '') + (pools.length ? ' · ' + okPools + '/' + pools.length + ' ' + tr('', 'healthy') : '')), tr('', 'This Iran hub'));
  pools.forEach((p, j) => {
    const y = poolY(j), pk = clPoolKey(p), kind = clPoolKind(p.state);
    nodes += clSvgNode('pool:' + pk, hubX + 14, y, hubW - 28, POOL_H, 'pool' + (p.disabled ? ' dim' : ''),
      clTxt(hubX + 28, y + 33, 'cl-tb', String(p.port)) +
      clTxt(hubX + 96, y + 22, 'cl-t1', clTrunc(p.name || tr('', CL_MODE_SHORT[p.mode] || p.mode), 11)) +
      clTxt(hubX + 96, y + 40, 'cl-t2', (CL_PROTO[p.proto] || p.proto) + (p.name ? ' · ' + tr('', CL_MODE_SHORT[p.mode] || p.mode) : '')) +
      clDot(hubX + hubW - 28, y + 15, kind), tr('', 'Pool') + ' ' + p.port + ' ' + tr('', (CL_STATE[p.state] || CL_STATE.starting)[1]));
    const status = p.member_status || [];
    (p.members || []).forEach(m => {
      const i = linkIdx.get(m.link);
      if (i === undefined) return;
      const s = status.find(x => x.link === m.link) || {};
      const share = s.share || 0;
      let cls;
      if (s.missing || !s.listening) cls = 'off';
      else if (m.drain) cls = 'off';
      else if (s.check === 'fail' || !s.up) cls = 'err';
      else if (share > 0) cls = p.state === 'fail-open' ? 'warn' : 'ok';
      else if (m.backup) cls = 'standby';
      else cls = 'idle';
      const w = share > 0 ? 2 + share * 8 : 1.6;
      const what = cls === 'err' ? tr('', 'Down') : m.drain ? tr('', 'Draining') : m.backup ? tr('', 'Standby') : share > 0 ? Math.round(share * 100) + '%' : tr('', 'idle');
      edges += clSvgEdge('member:' + pk + ':' + m.link, hubX + hubW - 14, y + POOL_H / 2, srvX, srvY(i) + SRV_H / 2, cls, w, share > 0 && !p.disabled,
        p.port + ' → ' + (s.name || 'link ' + m.link) + ': ' + what, share > 0 && share < 1 ? Math.round(share * 100) + '%' : '');
    });
  });
  const npy = poolY(pools.length);
  nodes += clSvgNode('add:pool', hubX + 14, npy, hubW - 28, POOL_H, 'add', clTxt(hubX + hubW / 2, npy + 31, 'cl-t1 cl-tc', '+ ' + tr('', 'New Pool')), tr('', 'New Pool'));

  // right: foreign servers
  links.forEach((l, i) => {
    const y = srvY(i), kind = l.up ? 'ok' : 'err';
    nodes += clSvgNode('link:' + l.id, srvX, y, srvW, SRV_H, l.bound ? '' : 'dim', clDot(srvX + 18, y + 22, kind) +
      clTxt(srvX + 32, y + 26, 'cl-t1', clTrunc(l.name, 13)) +
      clTxt(srvX + srvW - 12, y + 26, 'cl-t2 cl-tr', clMs(l.latency_ms)) +
      clTxt(srvX + 16, y + 46, 'cl-t2', clTrunc((l.remote || '—') + ' · ' + l.engine, 20)) +
      clTxt(srvX + srvW - 12, y + 46, 'cl-t2 cl-tr', connsBy[l.id] != null ? connsBy[l.id] + ' ' + tr('', 'conn') : ''),
      tr('', 'Foreign Server') + ' ' + l.name + ': ' + tr('', l.up ? 'Up' : 'Down'));
  });
  const ny = srvY(links.length);
  nodes += clSvgNode('add:server', srvX, ny, srvW, SRV_H, 'add', clTxt(srvX + srvW / 2, ny + 36, 'cl-t1 cl-tc', '+ ' + tr('', 'Add a foreign server')), tr('', 'Add a foreign server') + ' (' + tr('', 'Setup') + ')');

  svg.setAttribute('viewBox', `0 0 ${W} ${Math.round(H)}`);
  svg.innerHTML = edges + nodes;
  clMapCenter(svg);
}

// clMapCenter scrolls a map wider than the screen (phones) to its middle
// once, so this server and both sides of it show; the user can pan.
function clMapCenter(svg) {
  const box = svg.parentElement;
  if (!box || box._centered || box.scrollWidth <= box.clientWidth) return;
  box._centered = true;
  box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2;
}

function clMapRenderSpoke(d, svg) {
  const joined = d.joined_hubs || [];
  const W = 820, NH = 62, NG = 16, n = joined.length + 1;
  const H = Math.max(n * (NH + NG), 140) + 36;
  const y0 = (H - (n * (NH + NG) - NG)) / 2, cy = H / 2;
  const meX = 60, meW = 250, hubX = 520, hubW = 260;
  let edges = '', nodes = '';
  nodes += clSvgNode('me', meX, cy - 40, meW, 80, 'hubbox', clTxt(meX + 16, cy - 14, 'cl-t2', tr('', 'This foreign server')) +
    clTxt(meX + 16, cy + 10, 'cl-t1', clTrunc(d.name || '', 26)) +
    clTxt(meX + 16, cy + 28, 'cl-t2', joined.length + ' ' + tr('', 'Iran hubs')), tr('', 'This foreign server'));
  joined.forEach((h, i) => {
    const y = y0 + i * (NH + NG), kind = !h.active ? 'err' : h.session ? 'ok' : 'warn';
    edges += clSvgEdge('joined:' + h.id, meX + meW, cy, hubX, y + NH / 2, kind === 'ok' ? 'ok' : kind, kind === 'ok' ? 4 : 2, kind === 'ok', (h.first ? tr('', 'First hub') : h.name) + ' ' + (h.iran_pub || ''));
    nodes += clSvgNode('joined:' + h.id, hubX, y, hubW, NH, '', clDot(hubX + 18, y + 22, kind) +
      clTxt(hubX + 32, y + 26, 'cl-t1', clTrunc(h.first ? tr('', 'First hub') : h.name, 20)) +
      clTxt(hubX + 16, y + 46, 'cl-t2', (h.iran_pub || '—') + ' · ' + (h.svc || '')), tr('', 'Iran hub') + ' ' + (h.name || ''));
  });
  const ay = y0 + joined.length * (NH + NG);
  nodes += clSvgNode('joinnew', hubX, ay, hubW, NH, 'add', clTxt(hubX + hubW / 2, ay + 36, 'cl-t1 cl-tc', '+ ' + tr('', 'Join Another Iran Hub')), tr('', 'Join Another Iran Hub'));
  svg.setAttribute('viewBox', `0 0 ${W} ${Math.round(H)}`);
  svg.innerHTML = edges + nodes;
  clMapCenter(svg);
}

// ---- inspector ----

// clInspect rebuilds the inspector when the selection changed, else only its
// live part (state, health, counters).
function clInspect(d) {
  const box = $('clIns');
  if (!box) return;
  const spoke = (d.links || []).length === 0 && (d.joined_hubs || []).length > 0;
  let key = _clSel || (spoke ? 'me' : 'hub');
  // a selection that no longer exists falls back to the hub
  const { k, a, b } = clSelParse(key);
  if ((k === 'pool' || k === 'member') && !clPoolByKey(a)) key = 'hub';
  if (k === 'member' && clPoolByKey(a) && !(clPoolByKey(a).members || []).some(m => String(m.link) === b)) key = 'pool:' + a;
  if (k === 'link' && !(d.links || []).some(l => String(l.id) === a)) key = 'hub';
  if (k === 'peer' && !(d.hubs || []).some(h => h.id === a)) key = 'hub';
  if (k === 'joined' && !(d.joined_hubs || []).some(h => String(h.id) === a)) key = 'me';
  if (spoke && !['me', 'joined', 'joinnew'].includes(clSelParse(key).k)) key = 'me';
  if (!spoke && ['me', 'joined', 'joinnew'].includes(clSelParse(key).k)) key = 'hub';
  _clSel = key;
  if (_clInsKey !== key) {
    _clInsKey = key;
    box.innerHTML = clInsForm(key, d);
  }
  const live = $('clInsLive');
  if (live) live.innerHTML = clInsLive(key, d);
}

// clInsRefresh rebuilds the inspector's forms on the next render (after a save).
function clInsRefresh() { _clInsKey = null; loadClusterStatus(); }

const clKV = rows => `<dl>${rows.filter(r => r && r[1] !== undefined && r[1] !== null && r[1] !== '').map(r => `<dt>${esc(tr('', r[0]))}</dt><dd>${r[2] ? r[1] : esc(r[1])}</dd>`).join('')}</dl>`;
const clIn = (id, label, val, attrs) => `<div class="fg"><label for="${id}">${esc(tr('', label))}</label><input class="quantum-input" id="${id}" value="${esc(val ?? '')}" ${attrs || ''}></div>`;

function clInsLive(key, d) {
  const { k, a, b } = clSelParse(key);
  if (k === 'pool') {
    const p = clPoolByKey(a), st = CL_STATE[p.state] || CL_STATE.starting, status = p.member_status || [];
    const rows = (p.members || []).map(m => {
      const s = status.find(x => x.link === m.link) || {};
      const h = s.missing ? clSt('off', 'Tunnel removed') : m.drain ? clSt('warn', 'Draining') : !s.listening ? clSt('off', 'Not serving this port')
        : s.check === 'fail' ? clSt('err', 'Service down') : s.up ? clSt('on', 'Up') : clSt('err', 'Down');
      const tags = (m.backup ? ` <span class="badge dim">${esc(tr('', 'Standby'))}</span>` : '') + (s.full ? ` <span class="badge warn">${esc(tr('', 'Full'))}</span>` : '');
      return `<button type="button" class="cl-row-btn" onclick="clSelect(${jsArg('member:' + a + ':' + m.link)})">
        <span><b>${esc(s.name || 'link ' + m.link)}</b>${tags}<br>${h}</span>
        <span class="u-mono u-ta-r">${s.share ? Math.round(s.share * 100) + '%' : '—'}<br><span class="u-hint-12">${s.conns != null && s.conns >= 0 ? s.conns + ' ' + esc(tr('', 'conn')) : ''}</span></span></button>`;
    }).join('') || `<div class="ent-empty">${esc(tr('', 'No foreign server in this pool yet.'))}</div>`;
    return `<div class="u-flex u-gap-8 u-ai-c u-wrap"><span class="badge ${st[0]}">${esc(tr('', st[1]))}</span><span class="u-hint-12">${esc(tr('', 'Click a server to change its settings in this pool.'))}</span></div>
      <div class="cl-ins-list">${rows}</div>`;
  }
  if (k === 'member') {
    const p = clPoolByKey(a), m = (p.members || []).find(x => String(x.link) === b), s = (p.member_status || []).find(x => String(x.link) === b) || {};
    const h = s.missing ? clSt('off', 'Tunnel removed') : m.drain ? clSt('warn', 'Draining') : !s.listening ? clSt('off', 'Not serving this port')
      : s.check === 'fail' ? clSt('err', 'Service down') : s.up ? clSt('on', 'Up') : clSt('err', 'Down');
    const l = (d.links || []).find(x => String(x.id) === b) || {};
    return clKV([['Health', h, true], ['Why', s.check === 'fail' ? tr('', s.check_reason || '') : (!s.up && l.reason ? tr('', l.reason) : '')],
      ['Service check', s.check ? tr('', s.check === 'ok' ? 'passes' : s.check === 'pending' ? 'starting' : 'fails') : ''],
      ['Share', s.share ? Math.round(s.share * 100) + '%' : '0%'], ['Connections', s.conns != null && s.conns >= 0 ? s.conns + (m.max_conn ? ' / ' + m.max_conn : '') : '—'],
      ['Latency', clMs(s.latency_ms)]]);
  }
  if (k === 'link') {
    const l = (d.links || []).find(x => String(x.id) === a);
    return clKV([['Health', (l.up ? clSt('on', 'Up') : clSt('err', 'Down')), true], ['Why', l.reason ? tr('', l.reason) : ''], ['Error', l.bind_error || ''],
      ['Latency', clMs(l.latency_ms)], ['Ping', clMs(l.icmp_ms)], ['Control session', tr('', l.session ? 'connected' : 'none')], ['Up since', l.since || ''],
      ['Foreign IP', l.remote || '—'], ['Engine', l.engine + ' · ' + l.svc], ['Ports', (l.ports || []).join(', ') || '—'],
      ['Private address', l.bound ? l.addr + ' (' + tr('', 'in a pool') + ')' : tr('', 'not used: listens on the public ports')]]);
  }
  if (k === 'hub') {
    const pools = d.pools || [], links = d.links || [];
    return clKV([['Hub id', d.node_id], ['Pools', pools.filter(p => p.state === 'ok').length + ' / ' + pools.length + ' ' + tr('', 'healthy')],
      ['Foreign servers up', links.filter(l => l.up).length + ' / ' + links.length], ['Rules applied', d.applied_at || '—'],
      ['Ping', tr('', d.icmp ? 'works' : 'not available (only the sessions are checked)')], ['Error', d.apply_error || '']]);
  }
  if (k === 'peer') {
    const h = (d.hubs || []).find(x => x.id === a);
    const st = !h.up ? clSt('err', 'Unreachable') : h.healthy ? clSt('on', 'Up') : clSt('warn', 'Up, no working tunnel');
    const pools = Object.keys(h.pools || {}).sort().map(x => { const v = h.pools[x], s = CL_STATE[v.state] || CL_STATE.starting; return `<span class="badge ${s[0]}">${esc(x)}</span>`; }).join(' ') || '—';
    return clKV([['Status', st, true], ['Error', h.error || ''], ['Public IP', h.public_ip || '—'], ['Latency', clMs(h.up ? h.latency_ms : -1)],
      ['Last seen', h.last_seen || '—'], ['Version', (esc(h.version || '') + ' ' + clHubVerBadge(h)).trim(), true], ['Hub id', h.id], ['Pools There', pools, true]]);
  }
  if (k === 'dns') {
    const dns = d.dns || {};
    const st = !dns.enabled ? clSt('off', 'Off') : dns.error ? clSt('err', 'Error') : clSt('on', 'On');
    return clKV([['Status', st, true], ['Points to', (dns.records || []).join(', ') || '—'], ['Working hubs', (dns.want || []).join(', ') || '—'],
      ['Writer', dns.enabled ? tr('', dns.leader ? 'this hub' : 'another hub (the lowest id)') : ''], ['Last check', dns.last_run || ''], ['Error', dns.error || '']]);
  }
  if (k === 'users') {
    let n = 0, known = false;
    (d.pools || []).forEach(p => (p.member_status || []).forEach(s => { if (s.conns >= 0) { n += s.conns; known = true; } }));
    return clKV([['Open connections', known ? String(n) : '—'], ['Connect to', (d.public_ip || '—') + ((d.dns || {}).enabled ? ' · ' + d.dns.name : '')]]);
  }
  if (k === 'me') return clKV([['Iran hubs', String((d.joined_hubs || []).length)]]);
  if (k === 'joined') {
    const h = (d.joined_hubs || []).find(x => String(x.id) === a);
    const st = !h.active ? clSt('err', 'Stopped') : h.session ? clSt('on', 'Connected') : clSt('warn', 'Running, not connected');
    return clKV([['Status', st, true], ['Iran Server', h.iran_pub || '—'], ['Unit', h.svc || ''], ['GRE', h.gre_if && h.gre_if !== 'none' ? h.gre_if : tr('', 'none: dials the public IP')]]);
  }
  return '';
}

function clInsHead(title, sub) {
  return `<div class="cl-ins-h"><div><b>${esc(title)}</b>${sub ? `<div class="u-hint-12">${esc(sub)}</div>` : ''}</div></div><div id="clInsLive"></div>`;
}

function clInsForm(key, d) {
  const { k, a, b } = clSelParse(key);
  if (k === 'pool') {
    const p = clPoolByKey(a), P = jsArg(p.port), R = jsArg(p.proto);
    _clInsMode = p.mode;
    const inPool = new Set((p.members || []).map(m => m.link));
    const addable = (d.links || []).filter(l => !inPool.has(l.id));
    return clInsHead(tr('', 'Pool') + ' ' + p.port, (CL_PROTO[p.proto] || p.proto) + (p.name ? ' · ' + p.name : '')) + `
      <div class="cl-ins-sec">
        <span class="ent-label">${esc(tr('', 'Mode'))}</span>
        <div class="cl-modes" role="group" aria-label="${esc(tr('', 'Mode'))}">${Object.keys(CL_MODE_NAME).map(m =>
          `<button type="button" class="cl-mode${p.mode === m ? ' on' : ''}" data-mode="${m}" aria-pressed="${p.mode === m}" onclick="clInsModePick('${m}')">${esc(tr('', CL_MODE_NAME[m]))}</button>`).join('')}</div>
        <div class="ent-help u-m-0" id="clIModeHelp">${esc(tr('', CL_MODE[p.mode] || ''))}</div>
        <div class="ent-grid-2">
          ${clIn('clIPort', 'Public port', p.port, 'type="number" min="1" max="65535"')}
          <div class="fg"><label for="clIProto">${esc(tr('', 'Protocol'))}</label><select class="quantum-input" id="clIProto">
            ${['both', 'tcp', 'udp'].map(x => `<option value="${x}" ${p.proto === x ? 'selected' : ''}>${esc(tr('', x === 'both' ? 'TCP and UDP' : x.toUpperCase()))}</option>`).join('')}</select></div>
        </div>
        ${clIn('clIName', 'Name (optional)', p.name || '', 'maxlength="40"')}
        <label class="u-check-row"><input type="checkbox" id="clICheck" ${p.check ? 'checked' : ''}> ${esc(tr('', 'Service check: connect through the tunnel to the service'))}</label>
        ${clIn('clICheckEvery', 'Check every (seconds)', p.check_every || 3, 'type="number" min="1" max="60"')}
        <label class="u-check-row ${p.mode === 'failover' ? '' : 'hidden'}" id="clIFailbackRow"><input type="checkbox" id="clINoFailback" ${p.no_failback ? 'checked' : ''}> ${esc(tr('', 'Manual failback: stay on the backup until Fail Back Now'))}</label>
        <div class="u-flex u-gap-8 u-wrap"><button type="button" class="quantum-btn quantum-btn-primary" onclick="clInsPoolSave(${P},${R})">${esc(tr('', 'Save Pool'))}</button></div>
      </div>
      <div class="cl-ins-sec">
        ${addable.length ? `<select class="quantum-input" aria-label="${esc(tr('', 'Add a foreign server'))}" onchange="clMemberAdd(${P},${R},this.value).then(clInsRefresh)">
          <option value="">${esc(tr('', 'Add a foreign server…'))}</option>${addable.map(l => `<option value="${l.id}">${esc(l.name)} (${esc(l.remote || '')})</option>`).join('')}</select>` : ''}
        <div class="u-flex u-gap-8 u-wrap">
          ${p.mode === 'failover' && p.no_failback ? `<button type="button" class="quantum-btn quantum-btn-secondary" onclick="clPoolFailback(${P},${R})">${esc(tr('', 'Fail Back Now'))}</button>` : ''}
          <button type="button" class="quantum-btn quantum-btn-secondary" onclick="clPoolPatch(${P},${R},{disabled:${!p.disabled}}).then(clInsRefresh)">${esc(tr('', p.disabled ? 'Enable' : 'Disable'))}</button>
          <button type="button" class="quantum-btn quantum-btn-ghost" onclick="clPoolDelete(${P},${R})">${esc(tr('', 'Delete Pool'))}</button>
        </div>
      </div>`;
  }
  if (k === 'member') {
    const p = clPoolByKey(a), m = (p.members || []).find(x => String(x.link) === b);
    const s = (p.member_status || []).find(x => String(x.link) === b) || {};
    const P = jsArg(p.port), R = jsArg(p.proto), L = Number(b);
    return clInsHead((s.name || 'link ' + b) + ' → ' + p.port, tr('', 'Settings of this server in pool') + ' ' + p.port + ' (' + tr('', CL_MODE_NAME[p.mode] || p.mode) + ')') + `
      <div class="cl-ins-sec">
        <div class="fg"><label for="clIWeight">${esc(tr('', 'Weight'))} <b id="clIWeightV">${m.weight || 1}</b></label>
          <input class="cl-range" id="clIWeight" type="range" min="1" max="100" value="${m.weight || 1}" oninput="$('clIWeightV').textContent=this.value"></div>
        <div class="ent-grid-2">
          ${clIn('clIPrio', 'Priority', m.priority || 0, 'type="number" min="0" max="1000"')}
          ${clIn('clIMPort', 'Port', m.port || '', `type="number" min="1" max="65535" placeholder="${p.port}"`)}
        </div>
        ${clIn('clIMax', 'Max connections', m.max_conn || '', `type="number" min="0" max="1000000" placeholder="${esc(tr('', 'no limit'))}"`)}
        <label class="u-check-row"><input type="checkbox" id="clIBackup" ${m.backup ? 'checked' : ''}> ${esc(tr('', 'Standby: traffic only when no other server can take it'))}</label>
        <label class="u-check-row"><input type="checkbox" id="clIDrain" ${m.drain ? 'checked' : ''}> ${esc(tr('', 'Drain: no new connections, open ones finish'))}</label>
        <div class="ent-help u-m-0">${esc(tr('', 'Weight counts in balance, sticky and least connections; priority in failover (lower first).'))}</div>
        <div class="u-flex u-gap-8 u-wrap">
          <button type="button" class="quantum-btn quantum-btn-primary" onclick="clInsMemberSave(${P},${R},${L})">${esc(tr('', 'Save'))}</button>
          <button type="button" class="quantum-btn quantum-btn-secondary" onclick="clSelect(${jsArg('pool:' + a)})">${esc(tr('', 'Back to Pool'))}</button>
          <button type="button" class="quantum-btn quantum-btn-ghost" onclick="clMemberAct(${P},${R},${L},'remove').then(clInsRefresh)">${esc(tr('', 'Remove From Pool'))}</button>
        </div>
      </div>`;
  }
  if (k === 'link') {
    const l = (d.links || []).find(x => String(x.id) === a);
    const pools = (d.pools || []).filter(p => (p.members || []).some(m => m.link === l.id));
    const others = (d.pools || []).filter(p => !(p.members || []).some(m => m.link === l.id));
    return clInsHead(l.name, (l.id === 0 ? tr('', 'main tunnel') : tr('', 'peer') + ' ' + l.id) + ' · ' + l.engine) + `
      <div class="cl-ins-sec">
        <span class="ent-label">${esc(tr('', 'Pools'))}</span>
        ${pools.map(p => { const s = (p.member_status || []).find(x => x.link === l.id) || {};
          return `<button type="button" class="cl-row-btn" onclick="clSelect(${jsArg('member:' + clPoolKey(p) + ':' + l.id)})"><span><b>${p.port}</b> ${esc(CL_PROTO[p.proto] || p.proto)} · ${esc(tr('', CL_MODE_NAME[p.mode] || p.mode))}</span><span class="u-mono">${s.share ? Math.round(s.share * 100) + '%' : '—'}</span></button>`; }).join('')
          || `<div class="ent-empty">${esc(tr('', 'Not in any pool: it listens on its own public ports.'))}</div>`}
        ${others.length ? `<select class="quantum-input" aria-label="${esc(tr('', 'Add to a pool'))}" onchange="clInsAddToPool(${l.id},this.value)">
          <option value="">${esc(tr('', 'Add to a pool…'))}</option>${others.map(p => `<option value="${esc(clPoolKey(p))}">${p.port} ${esc(CL_PROTO[p.proto] || p.proto)}${p.name ? ' · ' + esc(p.name) : ''}</option>`).join('')}</select>` : ''}
        <div class="ent-help u-m-0">${esc(tr('', 'The tunnel itself (ports, transport, token) is edited in the Tunnel tab.'))}</div>
        <div><button type="button" class="quantum-btn quantum-btn-secondary" onclick="goTab('tunnel')">${esc(tr('', 'Open Tunnel Tab'))}</button></div>
      </div>`;
  }
  if (k === 'hub') {
    const h = d.health || {};
    return clInsHead(tr('', 'This Iran hub'), d.name || d.node_id) + `
      <div class="cl-ins-sec">
        <div class="ent-grid-2">
          ${clIn('clIHubName', 'Hub name', d.name || '', 'maxlength="40"')}
          ${clIn('clIHubIP', 'Public IP', d.public_ip || '', `placeholder="${esc(tr('', 'detected'))}" inputmode="decimal"`)}
        </div>
        <span class="ent-label">${esc(tr('', 'Health Check'))}</span>
        <div class="ent-grid-2">
          ${clIn('clIHcInt', 'Check every (ms)', h.interval_ms || 1000, 'type="number" min="500" max="10000" step="100"')}
          ${clIn('clIHcFall', 'Out after failed checks', h.fall || 3, 'type="number" min="1" max="30"')}
          ${clIn('clIHcRise', 'Back after good checks', h.rise || 3, 'type="number" min="1" max="60"')}
        </div>
        <label class="u-check-row"><input type="checkbox" id="clIHubFwd" ${d.hub_forward ? 'checked' : ''}> ${esc(tr('', 'Forward a pool to another hub when no foreign server here can serve it'))}</label>
        <div><button type="button" class="quantum-btn quantum-btn-primary" onclick="clInsHubSave()">${esc(tr('', 'Save'))}</button></div>
      </div>
      <div class="cl-ins-sec">
        <div class="u-flex u-gap-8 u-wrap">
          <button type="button" class="quantum-btn quantum-btn-primary" onclick="clPoolOpen()">${esc(tr('', 'New Pool'))}</button>
          <button type="button" class="quantum-btn quantum-btn-secondary" onclick="clJoinCodeOpen()">${esc(tr('', 'Show Join Code'))}</button>
          <button type="button" class="quantum-btn quantum-btn-secondary" onclick="clHubAddOpen()">${esc(tr('', 'Link a Hub'))}</button>
          <button type="button" class="quantum-btn quantum-btn-ghost" onclick="clInsRules()">${esc(tr('', 'Show Kernel Rules'))}</button>
        </div>
        <pre class="ent-code hidden cl-ins-pre" id="clIRules"></pre>
      </div>`;
  }
  if (k === 'peer') {
    const h = (d.hubs || []).find(x => x.id === a);
    return clInsHead(h.name || h.id, tr('', 'Linked Iran hub')) + `
      <div class="cl-ins-sec">
        <div class="ent-help u-m-0">${esc(tr('', 'When every foreign server of a pool is down here, its port is forwarded to a hub where the same pool works.'))}</div>
        <div><button type="button" class="quantum-btn quantum-btn-ghost" onclick="clHubRemove(${jsArg(h.id)},${jsArg(h.name || h.id)}).then(clInsRefresh)">${esc(tr('', 'Unlink'))}</button></div>
      </div>`;
  }
  if (k === 'dns') {
    const dns = d.dns || {}, hook = dns.provider === 'webhook';
    return clInsHead(tr('', 'DNS Failover'), tr('', 'A domain that always points to the Iran hubs that work.')) + `
      <div class="cl-ins-sec">
        <div class="fg"><label for="clIDnsProv">${esc(tr('', 'Provider'))}</label><select class="quantum-input" id="clIDnsProv" onchange="clInsDnsProv()">
          <option value="cloudflare" ${hook ? '' : 'selected'}>Cloudflare</option><option value="webhook" ${hook ? 'selected' : ''}>${esc(tr('', 'Webhook (any DNS provider or script)'))}</option></select></div>
        ${clIn('clIDnsName', 'Record name', dns.name || '', 'placeholder="vpn.example.com" autocomplete="off"')}
        <div class="${hook ? '' : 'hidden'}" id="clIDnsURLRow">${clIn('clIDnsURL', 'Webhook URL', dns.url || '', 'placeholder="https://example.com/quantum-dns" autocomplete="off"')}</div>
        <div class="ent-grid-2">
          ${clIn('clIDnsTTL', 'TTL (seconds)', dns.ttl || 60, 'type="number" min="60" max="3600"')}
          <div class="fg"><label for="clIDnsTok" id="clIDnsTokL">${esc(tr('', hook ? 'Secret (optional, sent as Authorization: Bearer)' : 'Cloudflare API token (Zone, DNS, Edit)'))}</label>
            <input class="quantum-input" id="clIDnsTok" type="password" autocomplete="off" placeholder="${esc(tr('', dns.has_token ? 'Saved; paste a new one to replace it' : hook ? 'Optional' : 'API token'))}"></div>
        </div>
        <label class="u-check-row"><input type="checkbox" id="clIDnsOn" ${dns.enabled ? 'checked' : ''}> ${esc(tr('', 'Keep the record pointed at the working hubs'))}</label>
        <div class="u-flex u-gap-8 u-wrap">
          <button type="button" class="quantum-btn quantum-btn-secondary" onclick="clInsDnsSave(true)">${esc(tr('', 'Test'))}</button>
          <button type="button" class="quantum-btn quantum-btn-primary" onclick="clInsDnsSave(false)">${esc(tr('', 'Save'))}</button>
        </div>
      </div>`;
  }
  if (k === 'users') {
    return clInsHead(tr('', 'Users'), tr('', 'Who connects to this hub')) + `
      <div class="cl-ins-sec"><div class="ent-help u-m-0">${esc(tr('', 'Users connect to this hub\'s public IP, or to the DNS name when DNS failover is on. Each pool sends their new connections to a working foreign server.'))}</div>
      <div class="u-flex u-gap-8 u-wrap"><button type="button" class="quantum-btn quantum-btn-secondary" onclick="clSelect('dns')">${esc(tr('', 'DNS Failover'))}</button></div></div>`;
  }
  if (k === 'me') {
    return clInsHead(tr('', 'This foreign server'), tr('', 'Serves several Iran hubs: when one Iran server dies, users who connect through the others keep working.')) +
      `<div class="cl-ins-sec"><div><button type="button" class="quantum-btn quantum-btn-primary" onclick="clSelect('joinnew')">${esc(tr('', 'Join Another Iran Hub'))}</button></div></div>`;
  }
  if (k === 'joined') {
    const h = (d.joined_hubs || []).find(x => String(x.id) === a);
    return clInsHead(h.first ? tr('', 'First hub') : h.name, h.iran_pub || '') + `<div class="cl-ins-sec">` +
      (h.first ? `<div class="ent-help u-m-0">${esc(tr('', 'The first hub is set up in Setup.'))}</div>`
        : `<div><button type="button" class="quantum-btn quantum-btn-ghost" onclick="clLeaveHub(${h.id},${jsArg(h.name)}).then(clInsRefresh)">${esc(tr('', 'Leave'))}</button></div>`) + `</div>`;
  }
  if (k === 'joinnew') {
    return clInsHead(tr('', 'Join Another Iran Hub'), '') + `
      <div class="cl-ins-sec">
        <ol class="cl-steps"><li>${esc(tr('', 'On the other Iran server: Setup, add a foreign server with this server\'s IP and the same ports.'))}</li><li>${esc(tr('', 'Copy the bundle it prints and paste it here.'))}</li></ol>
        <div class="fg"><label for="clIJoinBundle">${esc(tr('', 'Bundle (hsh1_, bh1_ or gh1_)'))}</label><textarea class="quantum-input u-mono u-resize-none" id="clIJoinBundle" rows="3" placeholder="hsh1_…"></textarea></div>
        ${clIn('clIJoinName', 'Name (optional)', '', 'maxlength="32" placeholder="tehran-2"')}
        <div><button type="button" class="quantum-btn quantum-btn-primary" id="clIJoinBtn" onclick="clJoinHub('clIJoin')">${esc(tr('', 'Join Hub'))}</button></div>
        <pre class="ent-code hidden cl-ins-pre" id="clIJoinOut"></pre>
      </div>`;
  }
  return '';
}

// clInsAddToPool adds the foreign server to the pool picked ("443/tcp").
async function clInsAddToPool(link, pk) {
  if (!pk) return;
  const [port, proto] = pk.split('/');
  await clMemberAdd(port, proto, link);
  clInsRefresh();
}

function clInsModePick(m) {
  _clInsMode = m;
  document.querySelectorAll('#clIns .cl-mode').forEach(b => { const on = b.dataset.mode === m; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  $('clIModeHelp').textContent = tr('', CL_MODE[m] || '');
  $('clIFailbackRow').classList.toggle('hidden', m !== 'failover');
}

async function clInsPoolSave(port, proto) {
  const np = Number($('clIPort').value);
  if (!(np >= 1 && np <= 65535)) { toastErr(tr('', 'Enter a port from 1 to 65535')); return; }
  const changes = { port: np, proto: $('clIProto').value, name: $('clIName').value.trim(), mode: _clInsMode,
    check: $('clICheck').checked ? 'tcp' : '', check_every: Number($('clICheckEvery').value) || 0, no_failback: $('clINoFailback').checked };
  await clPoolPatch(port, proto, changes);
  _clSel = 'pool:' + np + '/' + changes.proto;
  clInsRefresh();
}

async function clInsMemberSave(port, proto, link) {
  const p = clPoolFind(port, proto);
  if (!p) return;
  const members = (p.members || []).map(m => m.link !== link ? m : Object.assign({}, m, {
    weight: Number($('clIWeight').value) || 1, priority: Number($('clIPrio').value) || 0, port: Number($('clIMPort').value) || 0,
    max_conn: Number($('clIMax').value) || 0, backup: $('clIBackup').checked, drain: $('clIDrain').checked,
  }));
  await clPoolPatch(port, proto, { members });
  clInsRefresh();
}

async function clInsHubSave() {
  const body = { name: $('clIHubName').value.trim(), public_ip: $('clIHubIP').value.trim(), hub_forward: $('clIHubFwd').checked,
    health: { interval_ms: Number($('clIHcInt').value), fall: Number($('clIHcFall').value), rise: Number($('clIHcRise').value) } };
  try {
    await api('/api/cluster/settings', body);
    toastOk(tr('', 'Saved'));
    _clHcFilled = false;
  } catch (e) { toastErr(tr('', 'Cannot save'), e.message || String(e)); }
  clInsRefresh();
}

async function clInsRules() {
  const box = $('clIRules');
  try {
    const r = await fetch(at('/api/cluster/rules'));
    box.textContent = (await r.text()) || tr('', 'No rules: no pool and no forwarding.');
  } catch (e) { box.textContent = String(e); }
  box.classList.remove('hidden');
}

function clInsDnsProv() {
  const hook = $('clIDnsProv').value === 'webhook', dns = (_clusterData && _clusterData.dns) || {};
  $('clIDnsURLRow').classList.toggle('hidden', !hook);
  $('clIDnsTokL').textContent = tr('', hook ? 'Secret (optional, sent as Authorization: Bearer)' : 'Cloudflare API token (Zone, DNS, Edit)');
  const saved = dns.has_token && (dns.provider === 'webhook') === hook;
  $('clIDnsTok').placeholder = tr('', saved ? 'Saved; paste a new one to replace it' : hook ? 'Optional' : 'API token');
}

async function clInsDnsSave(test) {
  const provider = $('clIDnsProv').value;
  const body = { provider, url: $('clIDnsURL').value.trim(), name: $('clIDnsName').value.trim(), ttl: Number($('clIDnsTTL').value) || 60, enabled: $('clIDnsOn').checked, test: !!test };
  const tok = $('clIDnsTok').value.trim();
  if (tok) body.token = tok;
  try {
    const r = await api('/api/cluster/dns', body);
    if (test) toastOk(tr('', provider === 'webhook' ? 'The webhook answered' : 'Cloudflare answered'), tr('', provider === 'webhook' ? 'Working hubs sent:' : 'The record points to:') + ' ' + ((r.records || []).join(', ') || '—'));
    else { toastOk(tr('', 'DNS failover saved')); _clDnsFilled = false; clInsRefresh(); }
  } catch (e) { toastErr(tr('', test ? 'The test failed' : 'Cannot save'), e.message || String(e)); }
}

// ---- events ----

function clRenderEvents(evs) {
  $('clEvents').innerHTML = evs.length ? evs.map(e => `<li class="cl-ev ${esc(e.level)}"><i></i><time class="u-mono">${esc(e.at)}</time><span>${esc(e.text)}</span></li>`).join('')
    : `<li class="ent-empty">${esc(tr('', 'No events yet. Failovers, servers going down and up, and changes show up here.'))}</li>`;
}

window.loadClusterStatus = loadClusterStatus;

// ==== review round 3: agent-server traffic + fleet counts + Iran/foreign chart ====
// Self-contained: uses its own fetch (same-origin cookies), guards every element.
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function fmtGB(n) {
    if (!isFinite(n) || n < 0) n = 0;
    var u = ['B', 'KB', 'MB', 'GB', 'TB'], i = 0;
    while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
    return (i === 0 ? n.toFixed(0) : n.toFixed(1)) + ' ' + u[i];
  }
  function fmtRate(n) {
    if (!isFinite(n) || n < 0) n = 0;
    var u = ['B/s', 'KB/s', 'MB/s', 'GB/s'], i = 0;
    while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
    return (i === 0 ? n.toFixed(0) : n.toFixed(1)) + ' ' + u[i];
  }
  async function jget(url) {
    const r = await fetch(url, { headers: { 'X-CSRF-Token': (document.cookie.match(/(?:^|;\s*)gre_csrf=([^;]+)/) || [])[1] || '' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return JSON.parse(await r.text());
  }
  // ===== Dashboard redesign — real data only ============================
  // Sources: api/status (panel host cpu/load/cores/mem/disk/uptime),
  // api/ui/overview (fleet counts, tunnels, alerts-open), api/mesh/alerts
  // (open + history), api/ui/traffic-series (chart), api/ui/agents (live
  // connection split). Sparklines record from dashboard open — the panel
  // keeps no host-metric history, so the cards say so via their titles.
  var dashCss = document.createElement('style');
  dashCss.textContent = [
    '.dash-topbar{display:flex;align-items:center;gap:10px;margin:0 0 12px}',
    '.dash-upd{display:inline-flex;align-items:center;gap:8px;color:var(--tx2);font-size:13px}',
    '.dash-dot{width:8px;height:8px;border-radius:50%;background:var(--ok);display:inline-block;flex:none}',
    '.dash-refresh svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.dash-refresh.spin svg{animation:dashSpin .8s linear infinite}',
    '@keyframes dashSpin{to{transform:rotate(360deg)}}',
    '.dkpi{grid-column:span 3;display:flex;flex-direction:column;gap:10px;min-width:0}',
    '.dsum{grid-column:span 3;display:flex;flex-direction:column;gap:6px;min-width:0;padding:11px 14px}',
    '.dsum .tc-header{margin-bottom:0}',
    '.dkpi-k{color:var(--tx2);font-size:13px}',
    '.dkpi-val{font-size:26px;font-weight:700;color:var(--tx);line-height:1.2;white-space:nowrap}',
    '.dkpi-val.big{font-size:34px}',
    '.dkpi-sub{color:var(--dim);font-size:12px;min-height:1em}',
    '#dashGrid > .dkpi,#dashGrid > .dsum{position:relative;z-index:0;overflow:hidden;background:linear-gradient(150deg,color-mix(in srgb, var(--ac) 7%, var(--s1)) 0%,color-mix(in srgb, var(--ac) 3%, var(--s1)) 48%,color-mix(in srgb, var(--ac) 5%, var(--s1)) 100%) !important;border-color:color-mix(in srgb, var(--ac) 12%, var(--ln)) !important}',
    '#dashGrid > .dkpi::before,#dashGrid > .dsum::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(70% 55% at 18% 112%, color-mix(in srgb, var(--ac) 18%, transparent) 0%, transparent 62%),radial-gradient(60% 48% at 68% 118%, color-mix(in srgb, var(--ac) 12%, transparent) 0%, transparent 58%)}',
    '#dashGrid > .dkpi::after,#dashGrid > .dsum::after{content:"";position:absolute;width:90px;height:90px;border-radius:50%;top:-28px;inset-inline-start:-28px;z-index:-1;pointer-events:none;background:radial-gradient(circle at 35% 35%, color-mix(in srgb, var(--ac) 22%, transparent) 0%, color-mix(in srgb, var(--ac) 7%, transparent) 72%)}',
    '.mc-head{display:flex;align-items:center;gap:8px}',
    '.mtb-detail-head{display:flex;align-items:center;gap:12px;margin-bottom:10px}',
    '.mtb-detail-name{font-size:19px;font-weight:700;color:var(--tx);transform:translateY(3px)}',
    '.mtb-kv-k{color:var(--tx2);font-size:12.5px;width:130px}',
    '.mtb-acts-row{display:flex;gap:6px}',
    '.mtb-act{width:30px;height:30px;border-radius:8px;border:1px solid var(--ln);background:var(--sunk);display:inline-flex;align-items:center;justify-content:center;color:var(--tx2);cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent;transition:color .2s ease,border-color .2s ease}',
    '.mtb-act svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '@media (hover: hover){.mtb-act:hover{color:var(--ac);border-color:var(--ac-b30)}}',
    '@media (hover: hover){.mtb-act-del:hover{color:var(--er);border-color:color-mix(in srgb, var(--er) 40%, transparent)}}',
    '.mtb-act-view{color:var(--tx)}',
    '@media (hover: hover){.mtb-act.mtb-act-view:hover{color:var(--tx);border-color:color-mix(in srgb, var(--tx) 40%, transparent)}}',
    '.mtb-act-edit{color:var(--ac)}',
    '@media (hover: hover){.mtb-act.mtb-act-edit:hover{color:var(--ac);background:color-mix(in srgb, var(--ac) 10%, transparent);border-color:var(--ac-b30)}}',
    '.mtb-act-upd{color:var(--ok)}',
    '@media (hover: hover){.mtb-act.mtb-act-upd:hover{color:var(--ok);background:color-mix(in srgb, var(--ok) 10%, transparent);border-color:color-mix(in srgb, var(--ok) 40%, transparent)}}',
    '.mtb-act-ref{color:var(--ac)}',
    '@media (hover: hover){.mtb-act.mtb-act-ref:hover{color:var(--ac);background:color-mix(in srgb, var(--ac) 10%, transparent);border-color:var(--ac-b30)}}',
    '.mtb-act.mtb-act-busy svg{animation:mtbSpin .8s linear infinite}',
    '@keyframes mtbSpin{to{transform:rotate(360deg)}}',
    '.mtb-backbtn{color:var(--ac);background:color-mix(in srgb, var(--ac) 10%, transparent);border:1px solid color-mix(in srgb, var(--ac) 38%, transparent);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:0 0 14px color-mix(in srgb, var(--ac) 22%, transparent)}',
    '.mtb-backbtn:hover{color:var(--ac);background:color-mix(in srgb, var(--ac) 18%, transparent);border-color:color-mix(in srgb, var(--ac) 60%, transparent);box-shadow:0 0 18px color-mix(in srgb, var(--ac) 35%, transparent)}',
    '.mtb-backbtn svg{width:15px;height:15px}',
    'html[dir="ltr"] .mtb-backbtn svg{transform:scaleX(-1)}',
    '.mtb-acts-kebab{display:none;color:var(--tx2)}',
    '.mtb-acts-kebab svg{width:16px;height:16px}',
    '.mtb-acts-pop{display:contents}',
    '@media (max-width:760px){.mtb-acts-row{position:relative}' +
      '.mtb-acts-kebab{display:inline-flex}' +
      '.mtb-acts-row.open .mtb-acts-kebab{color:var(--ac);border-color:var(--ac-b30)}' +
      '.mtb-acts-pop{display:none;position:absolute;top:calc(100% + 6px);inset-inline-end:0;z-index:8;flex-direction:column;gap:6px;padding:8px;background:var(--sunk);border:1px solid var(--ln);border-radius:12px;box-shadow:0 12px 30px rgba(0,0,0,.5)}' +
      '.mtb-acts-row.mtb-acts-up .mtb-acts-pop{top:auto;bottom:calc(100% + 6px)}' +
      '.mtb-acts-row.open .mtb-acts-pop{display:flex}}',
    '.mtb-act-del{color:var(--er);background:color-mix(in srgb, var(--er) 9%, transparent);border-color:color-mix(in srgb, var(--er) 26%, transparent)}',
    '@media (hover: hover){.mtb-act.mtb-act-del:hover{color:var(--er);background:color-mix(in srgb, var(--er) 18%, transparent);border-color:color-mix(in srgb, var(--er) 45%, transparent)}}',
    '.mtb-aglink{cursor:pointer;display:inline-flex;align-items:center;gap:5px;vertical-align:middle}', // flex: the glyph and the name center by construction
    '.mtb-aglink:hover{color:var(--ac);background:color-mix(in srgb, var(--ac) 13%, transparent);border-radius:7px}',
    '.mtb-detail-head .quantum-btn svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-dtl-head .quantum-btn svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}',
    '.mtb-upd-btn{display:inline-flex;align-items:center;gap:6px}',
    '.mtb-upd-line{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
    '.mtb-upd-k{font-weight:600;color:var(--tx);font-size:13px}',
    '.mtb-upd-err{color:var(--er);font-size:12.5px}',
    '.mtb-detail-head .mtb-act{width:36px;height:36px}',
    '.mtb-agent-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}',
    '.mtb-form .mtb-agent-card{position:relative;display:flex;align-items:center;gap:10px;padding:12px;border-radius:10px;border:1px solid var(--ln);background:var(--sunk);cursor:pointer;transition:border-color .2s ease,background .2s ease}',
    '.mtb-agent-card input{position:absolute;opacity:0;pointer-events:none}',
    '.mtb-agent-card:hover{border-color:var(--ac-b30)}',
    '.mtb-agent-card.on{border-color:var(--ac);background:color-mix(in srgb, var(--ac) 8%, var(--sunk))}',
    '.mtb-agc-ico{width:30px;height:30px;display:inline-flex;align-items:center;justify-content:center;flex:none;color:var(--tx2)}',
    '.mtb-agc-ico .mtb-glob svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-agc-tx{display:flex;flex-direction:column;gap:2px}',
    '.mtb-agc-tx b{font-size:13px;color:var(--tx)}',
    '.mtb-agc-tx i{font-style:normal;font-size:12.5px;color:var(--tx2)}',
    '.mtb-chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}',
    '.mtb-chip{padding:7px 14px;border-radius:999px;border:1px solid var(--ln);background:var(--sunk);color:var(--tx2);font-size:12.5px;cursor:pointer;transition:color .2s ease,border-color .2s ease}',
    '.mtb-chip:hover{color:var(--ac);border-color:var(--ac-b30)}',
    '.mtb-chip.on{color:var(--ac);border-color:var(--ac);background:color-mix(in srgb, var(--ac) 10%, transparent)}',
    '.mtb-token-ok{display:flex;align-items:center;gap:8px;color:var(--ac);font-weight:600;font-size:13px;margin:0 0 12px;padding:10px 12px;border-radius:10px;border:1px solid color-mix(in srgb, var(--ac) 25%, transparent);background:color-mix(in srgb, var(--ac) 10%, transparent)}',
    '.mtb-outbox{border:1px solid var(--ln);border-radius:12px;background:var(--sunk);overflow:hidden;margin-bottom:10px}',
    '.mtb-outbox-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 12px;border-bottom:1px solid var(--ln);background:color-mix(in srgb, var(--tx) 3%, transparent)}',
    '.mtb-outbox-head span{font-size:12.5px;color:var(--tx2)}',
    '.mtb-outbox-body{padding:10px 12px}',
    '.mtb-outbox-body code{display:block;direction:ltr;text-align:left;font-size:12.5px;line-height:1.7;color:var(--tx);word-break:break-word;white-space:pre-wrap}',
    '.mtb-token-ok svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-cmd-row{display:flex;gap:8px;align-items:flex-start}',
    '.mtb-cmd-row .mtb-token{flex:1}',
    '.mtb-cdd{position:relative;display:inline-block;min-width:190px}',
    '.mtb-cdd-btn{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:36px;padding:6px 12px;border-radius:10px;border:1px solid var(--ln);background:var(--sunk);color:var(--tx);font-size:13px;cursor:pointer;transition:border-color .2s ease}',
    '.mtb-cdd-btn:hover{border-color:var(--ac-b30)}',
    '.mtb-cdd-arrow svg{width:14px;height:14px;fill:none;stroke:var(--tx2);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-cdd-pop{position:absolute;top:calc(100% + 4px);inset-inline-start:0;min-width:100%;max-height:220px;overflow:auto;z-index:10;border-radius:10px;border:1px solid var(--ln);background:var(--s1);box-shadow:0 12px 40px rgba(0,0,0,.5);padding:4px}',
    '.mtb-cdd-opt{display:flex;align-items:center;gap:8px;width:100%;height:28px;padding:0 10px;border:0;border-radius:7px;background:none;color:var(--tx);font-size:13px;line-height:28px;cursor:pointer;text-align:start}',
    '.mtb-cdd-opt img{width:18px;height:13px;flex:none;margin:0 !important;border-radius:3px}', // uniform flag slot: every name starts at the same x
    '.mtb-cdd-pop .mtb-cdd-opt{justify-content:flex-start !important; text-align:start !important}', // some shell rule centers these; the country list must stay left-aligned
    '.topo-list-row .topo-cell-name{text-align:start !important}',
    '.topo-list-row .topo-cell-name .topo-name{margin-inline:0 !important; justify-content:flex-start !important}',
    '.mtb-cdd-opt img{width:20px;height:14px;object-fit:cover;display:block;flex:none;border-radius:2px}',
    '.mtb-cdd-opt .mtb-globe-slot{display:inline-flex;width:20px;height:14px;align-items:center;justify-content:center;flex:none}', // the None option's globe rides the same 20×14 slot as the flags
    '.mtb-cdd-opt .mtb-globe-slot svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-kv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px}',
    '.mtb-kv-tile{display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid var(--ln);border-radius:10px;background:var(--sunk);padding:10px 12px}',
    '.mtb-kv-k2{font-size:12.5px;color:var(--tx2)}',
    '.mtb-kv-v2{font-size:13.5px;font-weight:600;color:color-mix(in srgb, var(--tx2) 80%, var(--bg));display:flex;align-items:center}',
    '.mtb-rowlist{display:flex;flex-direction:column}',
    '.mtb-topo-row{display:flex;align-items:center;gap:12px;padding:9px 4px;border-bottom:1px solid color-mix(in srgb, var(--ln) 55%, transparent)}',
    '.mtb-topo-row:last-child{border-bottom:0}',
    '.mtb-topo-row > b{font-size:13px;color:var(--tx)}',
    '.mtb-topo-role{font-size:12.5px;color:var(--tx2)}',
    '.mtb-topo-peers{margin-inline-start:auto;font-size:12.5px;color:var(--tx2)}',
    '.mtb-eng-row{display:flex;align-items:center;gap:12px;padding:9px 4px;border-bottom:1px solid color-mix(in srgb, var(--ln) 55%, transparent)}',
    '.mtb-eng-row:last-child{border-bottom:0}',
    '.mtb-eng-row > b{font-size:13px;color:var(--tx)}',
    '.mtb-eng-ver{margin:0;font-size:12.5px;color:var(--tx2)}',
    '.mtb-body .dcard-title{display:inline-flex;align-items:center;gap:7px}',
    '.mtb-body .dcard-title svg{width:15px;height:15px;fill:none;stroke:var(--ac);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}',
    '.mtb-agstat{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}',
    '.mtb-pager{display:flex;align-items:center;gap:6px;margin-top:10px;flex-wrap:wrap}',
    '.mtb-pg-btn{min-width:28px;height:28px;padding:0 8px;border-radius:8px;border:1px solid var(--ln);background:var(--sunk);color:var(--tx2);font-size:12.5px;cursor:pointer;transition:color .2s ease,border-color .2s ease}',
    '.mtb-pg-btn:hover:not(:disabled){color:var(--ac);border-color:var(--ac-b30)}',
    '.mtb-pg-btn.on{color:var(--ac);border-color:var(--ac);background:color-mix(in srgb, var(--ac) 10%, transparent)}',
    '.mtb-pg-btn:disabled{opacity:.45;cursor:default}',
    '.mtb-pg-info{font-size:12.5px;color:var(--tx2);margin-inline-start:auto}',
    '.mtb-tcbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
    '.mtb-search{position:relative;display:flex;align-items:center;flex:1;min-width:180px;max-width:340px}',
    '.mtb-search svg{position:absolute;inset-inline-start:10px;width:15px;height:15px;fill:none;stroke:var(--tx2);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}',
    '.mtb-search .quantum-input{width:100%;padding-inline-start:32px}',
    '.mtb-agcount{margin-inline-start:4px;flex:none}',
    '.mtb-filters{display:flex;gap:6px;flex-wrap:wrap;margin-inline-start:auto;align-items:center}',
    '.mtb-fcdd{min-width:0}',
    '.mtb-fcdd .mtb-cdd-btn{min-height:32px;padding:4px 10px;gap:6px;font-size:12.5px}',
    '.mtb-fcdd .mtb-cdd-btn.on{color:var(--ac);border-color:var(--ac-b30)}',
    '.mtb-fcdd .mtb-cdd-pop{inset-inline-end:0;inset-inline-start:auto;min-width:150px;max-height:200px}',
    '.mtb-fclear{width:28px;height:28px;border-radius:8px;border:1px solid var(--ln);background:var(--sunk);color:var(--tx2);cursor:pointer;font-size:13px;padding:0;flex:none}',
    '.mtb-fclear:hover{color:var(--er);border-color:color-mix(in srgb, var(--er) 40%, transparent)}',
    '.mtb-fico{display:inline-flex;color:var(--tx2);flex:none}',
    '.mtb-bc{display:inline-flex;align-items:center;gap:8px}',
    '.mtb-bc-link{color:var(--ac);text-decoration:none;font-weight:600;cursor:pointer}',
    '.mtb-bc-link:hover{text-decoration:none;background:color-mix(in srgb, var(--ac) 13%, transparent);border-radius:7px}',
    '.mtb-bc-sep{color:var(--mu);display:inline-block}',
    'html[dir="ltr"] .mtb-bc-sep{transform:scaleX(-1)}',
    '.mtb-bc-cur{color:var(--tx)}',
    '.mtb-fico svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-fbtn.on .mtb-fico{color:var(--ac)}',
    '.mtb-optglob{display:inline-flex;color:var(--tx2)}',
    '.mtb-optglob svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;display:block}',
    '.mtb-cdd-opt .topo-flag-svg{flex:none}',
    '.mtb-optico{display:inline-flex;color:var(--tx2)}',
    '.mtb-optico svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;display:block}',
    '.mtb-optico.ok{color:var(--ok)}',
    '.mtb-optico.er{color:var(--er)}',
    '.mtb-agfilter{position:relative;z-index:5}',
    '.mtb-dtl-head{display:flex;align-items:center;gap:14px;flex-wrap:wrap}',
    '.mtb-dtl-id{display:flex;align-items:center;gap:10px}',
    '.mtb-dtl-acts{display:flex;flex-direction:column;gap:6px}',
    '.mtb-dtl-btns{display:flex;gap:8px;flex-wrap:wrap}',
    '.mtb-dtl-meta{font-size:12px;color:color-mix(in srgb, var(--tx2) 78%, var(--bg))}',
    '.mtb-dtl-idcol{display:flex;flex-direction:column;gap:3px}',
    '.mtb-copyval{cursor:pointer;transition:color .15s}',
    '.mtb-copyval:hover{color:var(--ac)}',
    '.mtb-toasts{position:fixed;top:14px;inset-inline-start:14px;z-index:400;display:flex;flex-direction:column;gap:8px;pointer-events:none}',
    '.mtb-toast{position:relative;pointer-events:auto;display:flex;align-items:center;gap:9px;min-width:250px;max-width:330px;background:var(--s1);border:1px solid color-mix(in srgb, var(--ac) 30%, transparent);border-radius:12px;padding:11px 14px 13px;box-shadow:0 14px 34px rgba(0,0,0,.5);opacity:0;transform:translateY(-8px);transition:opacity .22s ease,transform .22s ease;overflow:hidden}',
    '.mtb-toast.in{opacity:1;transform:none}',
    '.mtb-toast.out{opacity:0;transform:translateY(-6px)}',
    '.mtb-toast-ico{width:26px;height:26px;border-radius:8px;background:color-mix(in srgb, var(--ok) 14%, transparent);color:var(--ok);display:inline-flex;align-items:center;justify-content:center;flex:none}',
    '.mtb-toast.err{border-color:color-mix(in srgb, var(--er) 45%, transparent)}',
    '.mtb-toast.err .mtb-toast-ico{background:color-mix(in srgb, var(--er) 14%, transparent);color:var(--er)}',
    '.mtb-toast-ico svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-toast-tx{flex:1;font-size:12.5px;color:var(--tx);line-height:1.5;word-break:break-word;padding-inline-end:10px}',
    '.mtb-toast-x{flex:none;width:18px;height:18px;border:0;background:none;color:var(--tx2);cursor:pointer;font-size:14px;line-height:1;padding:0}',
    '.mtb-toast-x:hover{color:var(--tx)}',
    '.mtb-toast-bar{position:absolute;bottom:0;inset-inline-start:0;height:3px;width:100%;background:var(--ok);transform-origin:100% 50%;animation:mtbToastBar 3s linear forwards}',
    '@keyframes mtbToastBar{from{transform:scaleX(1)}to{transform:scaleX(0)}}',
    '.mtb-dtl-manage{display:flex;gap:6px;margin-inline-start:auto;flex-wrap:wrap}',
    '.mtb-kv-ico{width:34px;height:34px;border-radius:9px;background:color-mix(in srgb, var(--ac) 12%, transparent);color:var(--ac);display:inline-flex;align-items:center;justify-content:center;flex:none}',
    '.mtb-kv-ico svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-oslogo{display:block;width:21px;height:21px}',
    '.mtb-oslogo svg{width:21px;height:21px;display:block}',
    '.mtb-kv-tx{display:flex;flex-direction:column;gap:2px;min-width:0;align-items:flex-start}',
    '.mtb-mt8{margin-top:8px}',
    '.mtb-res-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px}',
    '.mtb-res-tile{display:flex;align-items:center;gap:10px;border:1px solid var(--ln);border-radius:10px;background:var(--sunk);padding:10px 12px}',
    '.mtb-res-ico{width:42px;height:42px;border-radius:11px;display:inline-flex;align-items:center;justify-content:center;flex:none;background:color-mix(in srgb, var(--ac) 12%, transparent);color:var(--ac)}',
    '.mtb-res-ico.tone-violet{background:color-mix(in srgb, var(--dash-fo) 14%, transparent);color:var(--dash-fo)}',
    '.mtb-res-ico.tone-ok{background:color-mix(in srgb, var(--ok) 14%, transparent);color:var(--ok)}',
    '.mtb-res-ico.tone-info{background:color-mix(in srgb, var(--dash-ram) 14%, transparent);color:var(--dash-ram)}',
    '.mtb-res-tile .mtb-res-ico svg{width:24px;height:24px;stroke-width:2}',
    '.mtb-res-ico svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-res-tx{display:flex;flex-direction:column;gap:1px;flex:1;min-width:0}',
    '.mtb-res-tx b{font-size:13px;color:var(--tx)}',
    '.mtb-res-tx i{font-style:normal;font-size:19px;font-weight:700;color:var(--tx)}',
    '.mtb-res-tx > span{font-size:12px;color:var(--tx2)}',
    '.mtb-ring{width:52px;height:52px}',
    '.mtb-ringwrap{position:relative;display:inline-flex;width:52px;height:52px;flex:none;align-items:center;justify-content:center}',
    '.mtb-res-pct{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:12.5px;font-weight:700;color:var(--tx);font-variant-numeric:tabular-nums}',
    '.mtb-ring-track{fill:none;stroke:color-mix(in srgb, var(--tx) 14%, transparent);stroke-width:3.5}',
    '.mtb-ring-seg{fill:none;stroke-width:5}',
    '.mtb-topo-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:10px}',
    '.mtb-topo-tile{border:1px solid var(--ln);border-radius:12px;background:var(--sunk);padding:12px;display:flex;flex-direction:column;gap:10px}',
    '.mtb-topo-head{display:flex;align-items:center;justify-content:space-between;gap:8px}',
    '.mtb-topo-name{display:flex;align-items:center;gap:6px;font-size:14px;font-weight:700;color:var(--tx);min-width:0}',
    '.mtb-topo-chev{display:inline-flex;color:var(--ac);flex:none}',
    '.mtb-topo-chev svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}',
    'html[dir="ltr"] .mtb-topo-chev svg{transform:scaleX(-1)}',
    '.mtb-topo-ord{font-size:12px;font-weight:600;padding:4px 12px;border-radius:999px;flex:none;white-space:nowrap}',
    '.mtb-topo-ord.o0{background:color-mix(in srgb, var(--ac) 14%, transparent);color:var(--ac)}',
    '.mtb-topo-ord.o1{background:color-mix(in srgb, var(--dash-fo) 14%, transparent);color:var(--dash-fo)}',
    '.mtb-topo-ord.o2{background:color-mix(in srgb, var(--dash-disk) 14%, transparent);color:var(--dash-disk)}',
    '.mtb-topo-count{display:inline-grid;place-items:center;min-width:24px;height:24px;padding:0 7px;margin-inline-start:8px;border-radius:999px;background:color-mix(in srgb, var(--ac) 16%, transparent);color:var(--ac);font-size:12.5px;font-weight:700;vertical-align:middle}',
    '.mtb-topo-diagram{display:flex;align-items:center;padding:4px 0}',
    '.mtb-topo-node{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:4px;border:1px solid color-mix(in srgb, var(--ac) 38%, transparent);border-radius:10px;background:color-mix(in srgb, var(--ac) 7%, transparent);padding:10px 8px}',
    '.mtb-topo-node b{font-size:13px;color:var(--tx)}',
    '.mtb-topo-nflag{display:inline-flex}',
    '.mtb-topo-nflag .topo-flag-svg{width:27px;height:19px}',
    '.mtb-topo-srv{font-size:12px;color:var(--tx2)}',
    '.mtb-topo-wire{flex:.9;display:flex;align-items:center;min-width:44px}',
    '.mtb-topo-wire>i{flex:1;height:2px;background:var(--ac);opacity:.5;border-radius:1px}',
    '.mtb-topo-chain{position:relative;width:36px;height:36px;flex:none;border-radius:999px;display:grid;place-items:center;background:var(--ac);color:var(--ac-on);box-shadow:0 0 0 4px color-mix(in srgb, var(--ac) 16%, transparent)}',
    '.mtb-topo-chain>svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-topo-okb{position:absolute;inset-inline-end:-3px;bottom:-3px;width:16px;height:16px;border-radius:999px;display:grid;place-items:center;background:var(--ok);color:var(--s1);box-shadow:0 0 0 2px var(--sunk)}',
    '.mtb-topo-okb svg{width:9px;height:9px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-topo-foot{display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--ln);padding-top:9px}',
    '.mtb-topo-mem{display:flex;align-items:center;gap:7px;font-size:12.5px;color:var(--tx2)}',
    '.mtb-topo-mem b{color:var(--tx);font-size:13.5px;font-weight:700}',
    '.mtb-topo-mem svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-topo-state{display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600}',
    '.mtb-topo-state i{width:9px;height:9px;border-radius:999px;flex:none}',
    '.mtb-topo-state.on{color:var(--ok)}',
    '.mtb-topo-state.on i{background:var(--ok)}',
    '.mtb-topo-state.off{color:var(--mu)}',
    '.mtb-topo-state.off i{background:var(--mu)}',
    '.mtb-topo-view{display:flex;align-items:center;justify-content:center;gap:8px;border:1px solid var(--ln);border-radius:9px;padding:8px 10px;font-size:12.5px;font-weight:600;color:var(--tx2);text-decoration:none;transition:border-color .2s ease,color .2s ease}',
    '.mtb-topo-view:hover{border-color:var(--ac);color:var(--ac)}',
    '.mtb-eng-filters{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px}',
    '.mtb-lat.ok{color:var(--ok);font-weight:700}',
    '.mtb-lat.warn{color:var(--wr);font-weight:700}',
    '.mtb-lat.bad{color:var(--er);font-weight:700}',
    '.mtb-lat.na{color:var(--tx2)}',
    '.mtb-eng-chip{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--ln);border-radius:999px;background:var(--sunk);padding:5px 12px;font-size:12.5px;font-weight:600;color:var(--tx2);cursor:pointer;transition:border-color .2s,color .2s}',
    '.mtb-eng-chip i{width:8px;height:8px;border-radius:999px;flex:none}',
    '.mtb-eng-chip:hover{color:var(--tx)}',
    '.mtb-eng-chip.on{border-color:color-mix(in srgb, var(--ac) 45%, transparent);color:var(--ac);background:color-mix(in srgb, var(--ac) 10%, transparent)}',
    '.mtb-eng-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px}',
    '.mtb-eng-card{border:1px solid var(--ln);border-radius:12px;background:var(--sunk);padding:12px;display:flex;flex-direction:column;gap:10px}',
    '.mtb-eng-card.run{border-color:color-mix(in srgb, var(--ok) 45%, transparent);background:color-mix(in srgb, var(--ok) 6%, var(--sunk))}',
    '.mtb-eng-top{display:flex;align-items:center;gap:10px;min-width:0;flex-wrap:wrap}', // tight cards drop the state pill to its own line instead of colliding
    // the state pill rides the top row (level with the name), not the vertical middle
    '.mtb-eng-card .mtb-eng-state{align-self:flex-start}',
    '.mtb-eng-logo{width:46px;height:46px;border-radius:999px;display:grid;place-items:center;flex:none;overflow:hidden}',
    '.mtb-eng-logo img{width:100%;height:100%;object-fit:contain;display:block;border-radius:999px}',
    '.mtb-eng-logo svg{width:34px;height:34px;display:block}',
    '.mtb-eng-id{display:flex;flex-direction:column;gap:4px;min-width:0;flex:1}',
    '.mtb-eng-id b{display:inline-flex;align-self:flex-start;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:2px 10px;border-radius:8px;background:color-mix(in srgb, var(--ac) 12%, transparent);border:1px solid color-mix(in srgb, var(--ac) 28%, transparent)}',
    // version as a compact mono chip under the engine name — no "Version:" word,
    // the value speaks for itself on a card this small
    '.mtb-eng-ver{align-self:flex-start;font-size:12px;color:var(--tx2);background:color-mix(in srgb, var(--tx) 5%, transparent);border:1px solid var(--ln);border-radius:6px;padding:1px 7px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}',
    '.mtb-eng-state{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px;flex:none;white-space:nowrap}',
    '.mtb-eng-state svg{width:11px;height:11px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-eng-state i{width:8px;height:8px;border-radius:999px;background:currentColor}',
    '.mtb-eng-state.run{background:color-mix(in srgb, var(--ok) 14%, transparent);color:var(--ok)}',
    '.mtb-eng-state.stop{background:color-mix(in srgb, var(--er) 14%, transparent);color:var(--er)}',
    '.mtb-eng-state.notinst{background:color-mix(in srgb, var(--mu) 14%, transparent);color:var(--tx2)}',
    '.mtb-eng-btn{width:100%;min-height:34px;font-size:12.5px;display:inline-flex;align-items:center;justify-content:center;gap:7px}',
    '.mtb-eng-acts{display:flex;gap:8px}',
    '.mtb-eng-acts .mtb-eng-btn{flex:1 1 auto;width:auto}',
    '.mtb-eng-acts .mtb-eng-uninst{flex:0 0 auto;padding:0 12px;color:var(--er);border-color:color-mix(in srgb, var(--er) 40%, transparent)}',
    '.mtb-eng-state.inst{background:color-mix(in srgb, var(--ac) 14%, transparent);color:var(--ac)}',
    '.mtb-eng-prog{display:flex;flex-direction:column;gap:6px}',
    '.mtb-eng-prog-bar{height:6px;border-radius:999px;background:color-mix(in srgb, var(--ac) 20%, transparent);overflow:hidden}',
    '.mtb-eng-prog-bar i{display:block;height:100%;border-radius:999px;background:var(--ac);transition:width .4s ease}',
    '.mtb-eng-prog-tx{display:flex;justify-content:space-between;gap:8px;font-size:12px;color:var(--tx2)}',
    '.mtb-eng-btn svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-eng-err{font-size:12px;color:var(--er)}',
    '.mtb-hero{min-height:420px;display:flex;align-items:center;justify-content:center;background:radial-gradient(620px 320px at 50% 0%, color-mix(in srgb, var(--ac) 7%, transparent), transparent 72%)}',
    '.mtb-hero-in{display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:40px 20px;max-width:580px}',
    '.mtb-hero-logo{width:110px;height:110px;border-radius:26px}',
    '.mtb-hero-title{font-size:21px;font-weight:700;color:var(--tx);margin:4px 0 0}',
    '.mtb-hero-desc{font-size:13px;color:var(--tx2);margin:0;line-height:1.9}',
    '.mtb-hero-cta{margin-top:6px}',
    '.mtb-hero-doc{margin-top:12px;display:flex;align-items:center;gap:10px;border:1px solid var(--ln);border-radius:12px;background:var(--sunk);padding:10px 14px;text-align:start}',
    '.mtb-hero-doc-ico{width:32px;height:32px;border-radius:8px;background:color-mix(in srgb, var(--tx) 6%, transparent);color:var(--tx2);display:inline-flex;align-items:center;justify-content:center;flex:none}',
    '.mtb-hero-doc-ico svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-hero-doc-tx{display:flex;flex-direction:column;gap:1px}',
    '.mtb-hero-doc-tx b{font-size:12.5px;color:var(--tx)}',
    '.mtb-hero-doc-tx span{font-size:12px;color:var(--tx2)}',
    '.tunnel-card.mtb-agintro{position:relative;isolation:isolate;overflow:hidden}',
    '.tunnel-card.mtb-agintro::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(70% 55% at 18% 112%, color-mix(in srgb, var(--ac) 18%, transparent) 0%, transparent 62%),radial-gradient(60% 48% at 68% 118%, color-mix(in srgb, var(--ac) 12%, transparent) 0%, transparent 58%)}',
    '.tunnel-card.mtb-agintro::after{content:"";position:absolute;width:90px;height:90px;border-radius:50%;top:-28px;inset-inline-start:-28px;z-index:-1;pointer-events:none;background:radial-gradient(circle at 35% 35%, color-mix(in srgb, var(--ac) 22%, transparent) 0%, color-mix(in srgb, var(--ac) 7%, transparent) 72%)}',
    '.mtb-agintro .tc-header{margin-bottom:8px}',
    '.mtb-agintro-row{display:flex;flex-direction:row-reverse;align-items:center;gap:14px;flex-wrap:wrap}',
    '.mtb-agintro-row .qs-hint{flex:1;min-width:220px;margin:0}',
    '.mtb-agstatbig{display:flex;gap:20px}',
    '.mtb-agstat-i{display:flex;align-items:center;gap:9px}',
    '.mtb-agico{width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;flex:none}',
    '.mtb-agico svg{width:19px;height:19px;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-agstat-i.ok .mtb-agico{background:color-mix(in srgb, var(--ok) 14%, transparent);color:var(--ok)}',
    '.mtb-agstat-i.err .mtb-agico{background:color-mix(in srgb, var(--er) 14%, transparent);color:var(--er)}',
    '.mtb-agdiv{width:1px;align-self:stretch;background:var(--ln);margin:2px 4px}',
    '.mtb-agres{display:flex;align-items:center;gap:9px}',
    '.mtb-agres .mtb-agico{width:34px;height:34px;border-radius:9px}',
    '.mtb-agres.disk .mtb-agico{background:color-mix(in srgb, var(--dash-fo) 16%, transparent);color:var(--dash-fo)}',
    '.mtb-agres.ram .mtb-agico{background:color-mix(in srgb, var(--ok) 16%, transparent);color:var(--ok)}',
    '.mtb-agres.cores .mtb-agico{background:color-mix(in srgb, var(--ac) 16%, transparent);color:var(--ac)}',
    '.mtb-agstat-i.all .mtb-agico{background:color-mix(in srgb, var(--tx) 10%, transparent);color:var(--tx2)}',
    '@media (min-width:761px){.mtb-agintro-row{justify-content:space-between}}',
    '@media (max-width:760px){.mtb-agintro-row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px 8px;align-items:center}' +
      '.mtb-agintro-row .mtb-agdiv{display:none}' +
      '.mtb-agintro-row #mtbNewAgent{grid-column:1/-1}' +
      '.mtb-agintro-row .mtb-agstatbig{display:contents}' +
      '.mtb-agintro-row .mtb-agres{min-width:0}' +
      '.mtb-agintro-row .mtb-agres .mtb-agtx{flex-direction:column;align-items:flex-start;gap:1px}' +
      '.mtb-agintro-row .mtb-agres .mtb-agtx b{font-size:16px}' +
      '.mtb-agintro-row .mtb-agstat-i{min-width:0}}',
    '.mtb-wiz{display:flex;align-items:center;gap:10px;margin:14px 0 18px}',
    '.mtb-wstep{display:flex;align-items:center;gap:9px;min-width:0;justify-content:center;padding:9px 16px;border-radius:999px;border:1px solid var(--ln);background:color-mix(in srgb, var(--tx) 5%, transparent);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:background .25s, border-color .25s, box-shadow .25s}',
    '.mtb-wstep-dot{width:26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;flex:none;font-size:13px;font-weight:700;color:var(--tx2);background:color-mix(in srgb, var(--tx) 8%, transparent);border:1px solid var(--ln);transition:background .25s, color .25s, border-color .25s, box-shadow .25s}',
    '.mtb-wstep-dot svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-wstep-lbl{font-size:12.5px;color:var(--tx2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color .25s}',
    '.mtb-wstep.on .mtb-wstep-dot{color:var(--ac-on);background:var(--ac);border-color:var(--ac);box-shadow:0 0 0 4px color-mix(in srgb, var(--ac) 22%, transparent)}',
    '.mtb-wstep.on .mtb-wstep-lbl{color:var(--tx);font-weight:700}',
    '.mtb-wstep.done .mtb-wstep-dot{color:var(--ac);background:color-mix(in srgb, var(--ac) 16%, transparent);border-color:color-mix(in srgb, var(--ac) 45%, transparent)}',
    '.mtb-wstep.on{border-color:color-mix(in srgb, var(--ac) 55%, transparent);background:color-mix(in srgb, var(--ac) 14%, transparent);box-shadow:0 0 22px color-mix(in srgb, var(--ac) 26%, transparent)}',
    '.mtb-wstep.done{border-color:color-mix(in srgb, var(--ac) 28%, transparent);background:color-mix(in srgb, var(--ac) 7%, transparent)}',
    '.mtb-wstep.done .mtb-wstep-lbl{color:var(--tx)}',
    '.mtb-wline{flex:none;width:26px;height:2px;border-radius:2px;background:var(--ln);transition:background .3s}',
    '.mtb-wline.fill{background:linear-gradient(90deg, var(--ac), color-mix(in srgb, var(--ac) 55%, transparent))}',
    '.mtb-wpage{animation:mtbWizIn .3s var(--spring)}',
    '@keyframes mtbWizIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
    '.mtb-wiz-hero{display:flex;align-items:center;gap:14px;flex:1;min-width:0}',
    '.mtb-wiz-plus{width:46px;height:46px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;flex:none;color:var(--ac);background:color-mix(in srgb, var(--ac) 12%, transparent);border:1px solid color-mix(in srgb, var(--ac) 40%, transparent);box-shadow:0 0 16px color-mix(in srgb, var(--ac) 35%, transparent)}',
    '.mtb-wiz-plus svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}',
    '.mtb-wiz-hero-tx{min-width:0}',
    '.mtb-wiz-hero-tx .tc-title{margin:0}',
    '.mtb-wiz-hero-tx .qs-hint{margin:2px 0 0;white-space:normal}',
    '.mtb-wstep{flex:none}',
    '.mtb-wline{flex:1;width:auto;min-width:12px}',
    '.mtb-wstep-dot{width:26px;height:26px;font-size:12.5px}',
    '.mtb-wstep-lbl{font-size:13px}',
    '.mtb-wstep.on .mtb-wstep-dot{box-shadow:0 0 10px color-mix(in srgb, var(--ac) 55%, transparent)}',
    '.mtb-field{position:relative;display:flex;align-items:center}',
    '.mtb-field .quantum-input{width:100%;height:52px;padding-inline-start:44px;padding-inline-end:44px;font-size:15px;border-radius:14px}',
    '.mtb-field-ico{position:absolute;inset-inline-start:14px;width:20px;height:20px;color:var(--tx2);pointer-events:none;display:inline-flex}',
    '.mtb-field-ico svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}',
    '.mtb-field-ok{position:absolute;inset-inline-end:42px;width:20px;height:20px;color:var(--ok);display:inline-flex;pointer-events:none}',
    '.mtb-field-ok svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-tip-row{margin-top:8px}',
    '.mtb-tip-i{position:relative;z-index:0;width:22px;height:22px;color:#fff;font-size:12px;font-weight:700;cursor:help;display:inline-flex;align-items:center;justify-content:center;padding:0;vertical-align:middle}',
    '.mtb-tip-i::before{content:"";position:absolute;inset:0;background:var(--ac);clip-path:polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%);filter:drop-shadow(0 0 4px color-mix(in srgb, var(--ac) 45%, transparent));z-index:-1}',
    '.mtb-tip-i::after{content:attr(data-tip);position:absolute;bottom:calc(100% + 8px);inset-inline-start:0;z-index:9;width:max-content;max-width:280px;background:var(--s1);border:1px solid color-mix(in srgb, var(--ac) 30%, var(--ln));border-radius:10px;padding:8px 10px;font-size:12px;font-weight:400;line-height:1.5;color:var(--tx);text-align:start;white-space:normal;opacity:0;pointer-events:none;transform:translateY(4px);transition:opacity .2s,transform .2s;box-shadow:0 10px 24px rgba(0,0,0,.4)}',
    '.mtb-tip-i:hover::after,.mtb-tip-i.tipopen::after{opacity:1;transform:none}',
    '.mtb-tip-infield{position:absolute;inset-inline-end:14px;top:50%;transform:translateY(-50%);width:26px;height:26px;padding:0;display:inline-flex;align-items:center;justify-content:center;cursor:help;font-size:13px}',
    '.mtb-tip-infield::before{content:"";position:absolute;inset:-2px;background:var(--ac);clip-path:polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%);filter:drop-shadow(0 0 5px color-mix(in srgb, var(--ac) 45%, transparent));z-index:-1}',
    '.mtb-field input[list]::-webkit-calendar-picker-indicator{display:none!important}', // the datalist arrow collided with the ! badge; typing still opens the suggestions
    '.mtb-hint-row{display:none}',
    '.mtb-tip-infield::after{inset-inline-start:auto;inset-inline-end:0;bottom:auto;top:calc(100% + 10px);transform:translateY(-4px)}',
    '.mtb-tip-infield:hover::after,.mtb-tip-infield.tipopen::after{transform:none}',
    '@media (max-width:760px){.mtb-wiz{gap:8px;margin:12px 0 18px}' +
      '.mtb-wstep{gap:6px;padding:7px 10px;min-width:0}' +
      '.mtb-wstep-dot{width:22px;height:22px;font-size:12px}' +
      '.mtb-wstep-dot svg{width:11px;height:11px}' +
      '.mtb-wstep.on .mtb-wstep-dot{box-shadow:0 0 10px color-mix(in srgb, var(--ac) 55%, transparent)}' +
      '.mtb-wstep-lbl{font-size:12px}' +
      '.mtb-wline{flex:1;min-width:6px}' +
      '.mtb-field .quantum-input{height:58px;font-size:16px;border-radius:18px}' +
      '.mtb-field-ico{inset-inline-start:16px}' +
      '.mtb-tip-infield{inset-inline-end:16px}' +
      '.mtb-field-ok{inset-inline-end:44px}' +

      '.mtb-acts .quantum-btn{min-height:50px;border-radius:14px;font-size:15px;padding-inline:24px}' +
      '.mtb-modal .mtb-x{width:34px;height:34px;border:1px solid color-mix(in srgb, var(--ac) 45%, transparent);border-radius:10px;display:inline-flex;align-items:center;justify-content:center;background:color-mix(in srgb, var(--ac) 8%, transparent)}}',
    '#mtbAgentModal .mtb-modal{width:min(640px,92vw)}',
    '#mtbAgentModal .mtb-x{width:34px;height:34px;border:1px solid color-mix(in srgb, var(--ac) 45%, transparent);border-radius:10px;color:var(--ac);background:color-mix(in srgb, var(--ac) 8%, transparent);display:inline-flex;align-items:center;justify-content:center;font-size:18px}',
    '#mtbAgentModal .mtb-x:hover{border-color:var(--ac);background:color-mix(in srgb, var(--ac) 16%, transparent)}',
    '#mtbAgentModal #mtbWizBack{margin-inline-end:auto}',
    '.mtb-ed-modal #mtbEdBack{margin-inline-end:auto}',
    '.mtb-del-hero{display:flex;align-items:center;gap:10px;flex:1;min-width:0}',
    // 36px (not the wizards' 44px): the delete header is a single title line, so
    // the 44px chip dwarfed it and read as off-level even though boxes centered
    '.mtb-del-badge{width:36px;height:36px;border-radius:11px;border:1px solid color-mix(in srgb, var(--er) 50%, transparent);background:color-mix(in srgb, var(--er) 12%, transparent);color:var(--er);display:inline-flex;align-items:center;justify-content:center;flex:none}',
    '.mtb-del-badge svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-del-modal .qs-hint{white-space:normal;color:var(--tx);font-size:13px;line-height:1.6}',
    // 10px top margin: the header badge and the warn badge are both red chips —
    // at 2px they read as one stuck-together blob
    '.mtb-del-warn{display:block;color:var(--tx);margin:10px 0 14px}',
    // vertical-align:middle centers on the x-height; the system-font em box sits
    // ~2.4px higher, so nudge the badge up to the line's optical middle
    // (measured 2.35px). Vazirmatn/RTL metrics are already level — opt out there.
    '.mtb-del-warn-i{display:inline-flex;vertical-align:middle;translate:0 -2.35px;width:24px;height:24px;margin-inline-end:6px;flex:none;border-radius:7px;border:1px solid color-mix(in srgb, var(--er) 35%, transparent);background:color-mix(in srgb, var(--er) 10%, transparent);color:var(--er);align-items:center;justify-content:center}',
    'html[dir="rtl"] .mtb-del-warn-i{translate:none}',
    '.mtb-del-warn-i svg{width:14px;height:14px;display:block}',
    '.mtb-del-type{display:flex;align-items:center;gap:6px;color:var(--tx)}',
    '#mtbAgDelName{height:48px;margin-top:10px;border-radius:12px;font-size:14px}',
    // 24px slot like the warn badge above: the centered glyph sits on the text's
    // optical middle and the sentence start lines up with the warn sentence
    // (the old 20px box + margin-top:1px lost half the nudge to flex centering)
    '.mtb-del-type-i{width:24px;height:24px;flex:none;color:var(--ac);display:inline-flex;align-items:center;justify-content:center}',
    '.mtb-del-type-i svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-del-panel{display:flex;align-items:center;gap:12px;border:1px solid var(--ln);border-radius:14px;background:color-mix(in srgb, var(--tx) 4%, transparent);padding:14px 16px;margin:2px 0 10px}',
    '.mtb-del-foot-hint{display:inline-flex;align-items:center;gap:9px;margin-inline-end:auto;color:var(--tx2);font-size:12.5px;min-width:0}',
    '.mtb-del-foot-hint-ico{width:22px;height:22px;border-radius:50%;border:1px solid color-mix(in srgb, var(--ac) 45%, transparent);background:color-mix(in srgb, var(--ac) 10%, transparent);color:var(--ac);display:inline-flex;align-items:center;justify-content:center;flex:none}',
    '.mtb-del-foot-hint-ico svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}',
    '@media (max-width:760px){.mtb-del-modal .mtb-del-foot-hint{display:none}}',
    '.mtb-del-idcol{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}',
    '.mtb-del-k{margin:0;font-size:12px;color:var(--tx2)}',
    '.mtb-del-nmrow{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
    '.mtb-del-name{font-size:20px;color:var(--tx);font-family:ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;letter-spacing:.02em}',
    '.mtb-del-copy{height:44px;min-width:44px;padding-inline:14px;border-radius:12px;border:1px solid color-mix(in srgb, var(--ac) 40%, transparent);background:color-mix(in srgb, var(--ac) 12%, transparent);color:var(--ac);display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;flex:none;font-size:13px;font-weight:600;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:background .15s, border-color .15s, box-shadow .15s}',
    '.mtb-del-copy.done{border-color:color-mix(in srgb, var(--ok) 55%, transparent);background:color-mix(in srgb, var(--ok) 14%, transparent);color:var(--ok)}',
    '.mtb-del-copy:hover{background:color-mix(in srgb, var(--ac) 20%, transparent);border-color:color-mix(in srgb, var(--ac) 60%, transparent);box-shadow:0 0 14px color-mix(in srgb, var(--ac) 25%, transparent)}',
    '.mtb-del-copy svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-del-modal .mtb-acts .quantum-btn,.mtb-ed-modal .mtb-acts .quantum-btn{min-height:48px;border-radius:14px;font-size:15px;padding-inline:24px;display:inline-flex;align-items:center;gap:9px}',
    // every modal footer: the dismiss button (Cancel / Back-to-list) anchors to
    // the far inline-start edge (left in EN, mirrored right in fa) — the primary
    // action stays alone at inline-end
    '.mtb-acts [data-mtb-close]{margin-inline-end:auto}',
    '.mtb-del-modal .mtb-acts .quantum-btn svg,.mtb-ed-modal .mtb-acts .quantum-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    // raise the single-line title 1px: the cap-band of 17px text sits ~1px below
    // the line-box center, so against the badge the word read a touch low
    '.mtb-del-modal .tc-title{font-size:17px;translate:0 -1px}',
    // paste-from-clipboard button inside the confirm input (inline-end: right in EN, mirrored in fa)
    '.mtb-del-inwrap{display:flex;align-items:center;gap:8px}', // flex row: the paste button centers against the input box by construction (no absolute math)
    '.mtb-del-inwrap .quantum-input{flex:1;min-width:0;}',
    '.mtb-del-paste{flex:none;width:32px;height:32px;padding:0;border-radius:9px;border:1px solid color-mix(in srgb, var(--ac) 40%, transparent);background:color-mix(in srgb, var(--ac) 10%, transparent);color:var(--ac);display:inline-flex;align-items:center;justify-content:center;cursor:pointer}',
    '.mtb-del-paste svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-del-paste:hover{border-color:var(--ac);background:color-mix(in srgb, var(--ac) 20%, transparent)}',
    '.mtb-del-badge svg{width:18px;height:18px}',
    '.mtb-ed-modal{width:min(640px,92vw)}',
    '.mtb-modal-badge{width:44px;height:44px;border-radius:12px;border:1px solid color-mix(in srgb, var(--ac) 50%, transparent);background:color-mix(in srgb, var(--ac) 12%, transparent);color:var(--ac);display:inline-flex;align-items:center;justify-content:center;flex:none;box-shadow:0 0 14px color-mix(in srgb, var(--ac) 22%, transparent)}',
    '.mtb-modal-badge svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-ed-panel{border:1px solid var(--ln);border-radius:16px;background:color-mix(in srgb, var(--tx) 4%, transparent);padding:14px 16px;display:flex;flex-direction:column;gap:14px}',
    '.mtb-ed-row{display:flex;flex-direction:column;gap:6px}',
    '.mtb-ed-k{font-size:13px;color:var(--tx);font-weight:600;display:flex;align-items:center;gap:4px;margin:0}',
    '.mtb-ed-req{color:var(--er);font-style:normal;font-weight:700}',
    '.mtb-ed-rev-r{display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px dashed var(--ln);padding-bottom:8px}',
    '.mtb-ed-rev-r span{color:var(--tx2);font-size:12.5px}',
    '.mtb-ed-rev-r b{color:var(--tx);font-size:14px}',
    '.mtb-upd-k{display:flex;align-items:center;gap:8px;color:var(--tx);font-size:13.5px;font-weight:600;margin-top:4px}',
    '.mtb-upd-k svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;color:var(--ac)}',
    '.mtb-field-end{position:absolute;inset-inline-end:16px;width:18px;height:18px;color:var(--ac);pointer-events:none;display:inline-flex}',
    '.mtb-field-end svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}',
    '.mtb-upd-info{display:flex;align-items:flex-start;gap:12px;border:1px solid color-mix(in srgb, var(--ac) 35%, transparent);background:color-mix(in srgb, var(--ac) 8%, transparent);border-radius:14px;padding:12px 14px;margin:4px 0 8px}',
    '.mtb-upd-ico{width:22px;height:22px;flex:none;color:var(--ac);display:inline-flex}',
    '.mtb-upd-ico svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}',
    '.mtb-upd-info-tx{font-size:12.5px;color:var(--tx2);line-height:1.6}',
    '.mtb-upd-modal .mtb-field .quantum-input{padding-inline-start:16px;height:50px;border-radius:14px}',
    '.tc-header .mtb-wiz-hero{flex-wrap:nowrap;align-items:center}',
    '.mtb-agtx{display:flex;flex-direction:row;align-items:baseline;gap:6px}',
    '.mtb-agtx b{font-size:20px;color:var(--tx);line-height:1.15}',
    '.mtb-agtx span{font-size:12.5px;color:var(--tx2)}',
    '.mtb-topocdd{display:inline-flex;min-width:0}',
    '.mtb-topocdd .mtb-cdd-btn{min-height:26px;padding:3px 10px;gap:5px;font-size:12.5px;border-radius:999px;background:color-mix(in srgb, var(--ac) 12%, transparent);border-color:color-mix(in srgb, var(--ac) 30%, transparent);color:var(--ac)}',
    '.mtb-topocdd .mtb-cdd-pop{inset-inline-end:0;inset-inline-start:auto;min-width:160px;max-height:180px}',
    '.mtb-topoitem{cursor:default;font-size:12.5px;color:var(--tx)}',
    '.mtb-topoitem:hover{background:none}',
    '.mtb-pager2{justify-content:space-between}',
    'html[dir="ltr"] .mtb-pg-navbtn svg{transform:scaleX(-1)}',
    '.mtb-pg-size{display:flex;align-items:center;gap:10px}',
    '.mtb-pg-size .mtb-cdd-btn{min-height:32px;padding:4px 12px;gap:6px;font-size:12.5px}',
    // the per-page dropdown sits in a card footer and its card clips overflow:
    // opening downward cut the popup off at the card's bottom edge, so it opens up
    '.mtb-pg-size .mtb-cdd-pop{inset-inline-start:0;inset-inline-end:auto;min-width:70px;top:auto;bottom:calc(100% + 6px)}',
    '.mtb-pg-szlbl{font-size:12.5px;color:var(--tx2)}',
    '.mtb-pg-nav{display:flex;align-items:center;gap:6px;flex-wrap:wrap}',
    '.mtb-pg-navbtn{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px;border-radius:8px;border:0;background:none;color:var(--tx2);font-size:12.5px;cursor:pointer}',
    '.mtb-pg-navbtn svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mtb-pg-navbtn:hover:not(:disabled){color:var(--ac)}',
    '.mtb-pg-navbtn:disabled{opacity:.45;cursor:default}',
    '.mtb-pg-dots{color:var(--tx2);font-size:12.5px;padding:0 2px}',
    '.mtb-th{display:inline-flex;align-items:center;gap:6px}',
    '.mtb-th svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;opacity:.8}',
    '.mtb-dest{display:flex;align-items:flex-start;gap:8px;min-width:0}',
    '.mtb-dest-flag svg{width:20px;height:14px}',
    '.mtb-dest-flag{margin-top:2px}',
    '.mtb-dest-dc{display:inline-flex;align-items:center;gap:4px;max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.mtb-dest-dc svg{width:11px;height:11px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;opacity:.75;flex:none}',
    '#mtbCountryRow{margin-top:14px}', // breathing room under the role cards (owner: collision)
    '#mtbDcRow{margin-top:12px}', // air under the country row (owner: collision)
    // agents-list first column: chip glyph before the agent name, server glyph before the datacenter
    '.mtb-ag-ic{display:inline-flex;color:var(--ac);flex:none}',
    '.mtb-ag-ic svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;opacity:.9;flex:none}',
    '.mtb-ag-dc{display:inline-flex;align-items:center;gap:4px;vertical-align:middle}',
    '.mtb-dc-ic{display:inline-flex;flex:none;opacity:.75}',
    '.mtb-dc-ic svg{width:11px;height:11px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}',
    '.mtb-tun-topo{display:inline-flex;align-items:center;gap:4px;font-size:.85em}',
    '.mtb-tun-topo svg{width:11px;height:11px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;opacity:.75;flex:none}',
    '.mtb-dest-tx{display:flex;flex-direction:column;gap:2px;min-width:0}',
    '.mtb-eng-badge img{width:16px;height:16px;object-fit:contain;border-radius:3px}',
    '.mtb-eng-badge svg{width:16px;height:16px}', // inline fallback art (qmark/spoof) sized like the brand imgs
    '#tab-magt .mtb-eng-badge{max-width:100%;flex-wrap:wrap;row-gap:2px;font-size:12px}',
    '#tab-magt .mtb-eng-badge img{width:13px;height:13px}',
    '#tab-magt .mtb-eng-badge svg{width:13px;height:13px}',
    '.mtb-cdd-opt:hover{background:color-mix(in srgb, var(--ac) 12%, transparent)}',
    '.mtb-cdd-opt.on{background:color-mix(in srgb, var(--ac) 16%, transparent);color:var(--ac)}',
    '.mtb-cdd-opt img{border-radius:2px}',
    '.mc-title{font-size:14px;font-weight:700;color:var(--tx)}',
    '.mc-chev{color:var(--dim);font-size:14px}',
    '.mc-chip{width:54px;height:54px;border-radius:16px;margin-inline-start:auto;box-shadow:0 0 18px color-mix(in srgb, currentColor 22%, transparent)}',
    '.mc-main{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:1;min-height:80px}',
    '.mc-right{display:grid;gap:5px;justify-items:start}',
    '.mc-val{font-size:20px;font-weight:700;color:var(--tx);line-height:1.15;white-space:nowrap}',
    '.ring-wrap.mid{width:74px;height:74px}',
    '.ring-wrap.mid .ring-val{font-size:14px}',
    '.cx-badges{display:grid;gap:6px}',
    '.cx-circ{display:flex;align-items:center;gap:6px;background:var(--sunk);border:1px solid var(--ln);border-radius:99px;padding:7px 12px;border-color:color-mix(in srgb, var(--dash-cpu) 30%, var(--ln))}',
    '.cx-circ b{font-size:13px;font-weight:700;color:var(--dash-cpu);font-variant-numeric:tabular-nums}',
    '.cx-circ i{font-style:normal;font-size:12px;color:var(--dash-cpu);opacity:.9}',
    '.ring-wrap.mid .ring-track,.ring-wrap.mid .ring-seg{stroke-width:6}',
    '.ring-wrap.mid .ring-seg{filter:drop-shadow(0 0 6px color-mix(in srgb, currentColor 40%, transparent))}',
    '.dkpi-main{display:flex;align-items:center;gap:12px;min-height:44px}',
    '.ring-wrap{position:relative;width:64px;height:64px;flex:none}',
    '.ring-wrap.small{width:46px;height:46px}',
    '.ring-wrap.small .ring-track,.ring-wrap.small .ring-seg{stroke-width:4.4}',
    '.ring-wrap svg{width:100%;height:100%;transform:rotate(-90deg)}',
    '.dkpi-val.dv-big{font-size:24px}',
    '.badge-sub{display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--tx2);background:var(--sunk);border:1px solid var(--ln);border-radius:99px;padding:2px 9px;width:fit-content;margin-top:4px}',
    '.dkpi-main{justify-content:space-between}',
    '.ring-wrap .ring-track{fill:none;stroke:color-mix(in srgb, var(--tx) 10%, transparent);stroke-width:5}',
    '.ring-wrap .ring-seg{fill:none;stroke-width:5;stroke-linecap:round;transition:stroke-dasharray .6s var(--spring),stroke-dashoffset .6s var(--spring)}',
    '.ring-val{position:absolute;inset:0;display:grid;place-content:center;font-weight:700;font-size:15px;color:var(--tx);white-space:nowrap}',
    '.dkpi-ico{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;flex:none;transition:transform .25s var(--spring),box-shadow .25s ease}',
    '.dkpi-ico svg{width:26px;height:26px}',
    '.dkpi:hover .dkpi-ico{animation:icoGlow 1.4s ease-in-out infinite}',
    '@keyframes icoGlow{0%,100%{box-shadow:0 0 0 3px color-mix(in srgb, currentColor 22%, transparent)}50%{box-shadow:0 0 0 8px color-mix(in srgb, currentColor 10%, transparent)}}',
    '.dkpi-ico.ok{background:var(--ok-soft);color:var(--ok)}',
    '.dkpi-ico.warn{background:var(--wr-soft);color:var(--wr)}',
    '.dkpi-ico.err{background:color-mix(in srgb, var(--er) 14%, transparent);color:var(--er)}',
    '.health-up{display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--dim);margin-top:3px}',
    '.hcard{--hcol:var(--ok);box-shadow:inset 0 18px 46px -22px color-mix(in srgb, var(--hcol) 42%, transparent)}',
    '.hc-top{display:flex;justify-content:flex-end}',
    '.hc-pill{display:inline-flex;align-items:center;gap:8px;background:var(--sunk);border:1px solid var(--ln);border-radius:99px;padding:6px 14px;font-size:12px;color:var(--tx2)}',
    '.hc-dot{width:8px;height:8px;border-radius:50%;background:var(--hcol);box-shadow:0 0 8px color-mix(in srgb, var(--hcol) 60%, transparent)}',
    '.hc-main{display:flex;align-items:center;justify-content:space-between;gap:12px;flex:1;min-height:74px}',
    '.hc-ico{width:72px;height:72px;border-radius:50%;display:grid;place-items:center;flex:none;color:var(--hcol);background:color-mix(in srgb, var(--hcol) 10%, transparent);border:2px solid color-mix(in srgb, var(--hcol) 50%, transparent);box-shadow:0 0 22px color-mix(in srgb, var(--hcol) 30%, transparent),inset 0 0 16px color-mix(in srgb, var(--hcol) 18%, transparent)}',
    '.hc-ico svg{width:34px;height:34px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
    '.hc-val{font-size:32px;font-weight:700;color:var(--tx);line-height:1.15}',
    '.hc-alerts{display:flex;align-items:center;gap:7px;font-size:13px;color:var(--hcol);margin-top:4px}',
    '.hc-pulse{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}',
    '.hc-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;border-top:1px solid var(--ln);padding-top:10px;margin-top:10px}',
    '.hc-up{gap:7px}',
    '.hc-up-label{font-size:13px;font-weight:600;color:var(--tx2)}',
    '.dcard-head{display:flex;align-items:center;gap:10px;background:var(--sunk);border:1px solid var(--ln);border-radius:12px;padding:8px 10px;margin-bottom:6px}',
    '.dcard-head .dkpi-k,.dcard-head .tc-title,.dcard-title{margin:0;font-size:14px;font-weight:700;color:var(--tx)}',
    '.hc-top.dcard-head{justify-content:flex-start}',
    '.dkpi:hover .hc-top .ic-hpulse path{stroke-dasharray:22 20;animation:ekgFlow 1.4s linear infinite}',
    '@keyframes ekgFlow{from{stroke-dashoffset:42}to{stroke-dashoffset:0}}',
    '.hc-top .dkpi-chip{width:36px;height:36px;border-radius:10px;margin-inline-start:auto;color:var(--hcol);border-color:color-mix(in srgb, var(--hcol) 40%, transparent);background:color-mix(in srgb, var(--hcol) 10%, transparent)}',
    '.hc-top .dkpi-chip svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.mc-head.dcard-head{margin-bottom:6px}',
    '.hc-up .hu-ic{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}',
    '.hc-link{color:var(--tx2);text-decoration:none;transition:color .2s ease,border-color .2s ease}',
    '.hc-link:hover{color:var(--ac);border-color:var(--ac-b30)}',
    '.hc-chev{color:var(--dim)}',
    '.bell-wrap{position:relative}',
    '.bell-badge{position:absolute;top:-7px;inset-inline-end:-7px;min-width:20px;height:20px;border-radius:99px;background:var(--wr);color:#fff;font-size:12px;font-weight:700;display:grid;place-items:center;padding:0 4px;line-height:1;border:1px solid var(--s1);pointer-events:none;z-index:2;box-shadow:0 2px 8px rgba(0,0,0,.35)}',
    '.bell-badge.crit{background:var(--er)}',
    '.bell-panel{position:absolute;top:46px;inset-inline-end:0;z-index:40;width:320px;background:var(--s1);border:1px solid var(--ln);border-radius:12px;padding:12px;box-shadow:0 12px 32px rgba(0,0,0,.4);display:grid;gap:8px}',
    '.bell-panel[hidden]{display:none}',
    '.bp-title{margin:0;font-size:13px;font-weight:600;color:var(--tx)}',
    '.bell-panel .ev-rows{max-height:150px;overflow:auto}',
    '.health-up .hu-ic{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}',
    '.dkpi-ico svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}',
    '.dkpi-head{display:flex;align-items:center;justify-content:space-between;gap:8px}',
    '.dkpi-chip{width:42px;height:42px;border-radius:12px;background:var(--sunk);border:1px solid var(--ln);display:grid;place-items:center;flex:none;color:var(--tx);transition:transform .25s var(--spring),border-color .2s ease,box-shadow .2s ease,color .2s ease}',
    '.dkpi:hover .dkpi-chip,.dsum:hover .dkpi-chip,.chart-card:hover .chart-chip{border-color:color-mix(in srgb, currentColor 35%, transparent);box-shadow:0 0 0 3px color-mix(in srgb, currentColor 20%, transparent)}',
    '.dkpi:hover .cx-core,.dsum:hover .cx-core,.mtb-res-tile:hover .cx-core{animation:corePulse 1s ease-in-out infinite}',
    '.dkpi:hover .cx-led,.dsum:hover .cx-led,.mtb-res-tile:hover .cx-led{animation:ledBlink 1.1s ease-in-out infinite}',
    '.dkpi:hover .cx-led:nth-of-type(2),.dsum:hover .cx-led:nth-of-type(2),.mtb-res-tile:hover .cx-led:nth-of-type(2){animation-delay:.35s}',
    '.dkpi:hover .cx-led:nth-of-type(3),.dsum:hover .cx-led:nth-of-type(3),.mtb-res-tile:hover .cx-led:nth-of-type(3){animation-delay:.7s}',
    '.dn-seg{transition:transform .3s cubic-bezier(.16,1,.3,1)}',
    '#tunSummary .li-dot.c-fo{background:var(--mu)}',
    '.cx-led{fill:currentColor;stroke:none}',
    '.dkpi:hover .cx-flow,.dsum:hover .cx-flow{stroke-dasharray:2.5 2.5;animation:dashFlow .9s linear infinite}',
    '.dkpi:hover .cx-pulse,.dsum:hover .cx-pulse{animation:glyphPulse 1.2s ease-in-out infinite}',
    '.dkpi:hover .cx-a-up,.dsum:hover .cx-a-up{animation:arrUp 1s ease-in-out infinite}',
    '.dkpi:hover .cx-a-dn,.dsum:hover .cx-a-dn{animation:arrDn 1s ease-in-out infinite}',
    '@keyframes corePulse{0%,100%{opacity:1}50%{opacity:.25}}',
    '@keyframes ledBlink{0%,100%{opacity:1}50%{opacity:.15}}',
    '@keyframes dashFlow{to{stroke-dashoffset:-5}}',
    '@keyframes glyphPulse{0%,100%{opacity:1}50%{opacity:.4}}',
    '@keyframes arrUp{0%,100%{translate:0 0}50%{translate:0 -1.5px}}',
    '@keyframes arrDn{0%,100%{translate:0 0}50%{translate:0 1.5px}}',
    '.dkpi-chip svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.dkpi-chip.ic-ok{color:var(--ok)}',
    '.dkpi-chip.ic-ac{color:var(--ac)}',
    '.dkpi-chip.ic-wr{color:var(--wr)}',
    '.dkpi-spark{height:44px;margin-top:auto;min-width:0}',
    '.dkpi-spark.wide{height:46px}',
    '.dkpi-spark svg,.mtr-chart.mini svg{width:100%;display:block}',
    '.dkpi-spark svg{height:44px}',
    '.mtr-chart.mini{flex:1;min-height:52px}',
    '.mtr-chart.mini svg{height:100%}',
    '.dsum-body{display:flex;align-items:center;gap:12px;flex:1;min-height:0}',
    '.donut-wrap{position:relative;width:74px;height:74px;flex:none}',
    '.donut-wrap svg{width:100%;height:100%;transform:rotate(-90deg)}',
    '.donut-wrap .dn-seg{fill:none;stroke-width:5;stroke-linecap:round;transition:stroke-dasharray .6s var(--spring),stroke-dashoffset .6s var(--spring)}',
    '.donut-c{position:absolute;inset:0;display:grid;place-content:center;text-align:center;pointer-events:none}',
    '.donut-c b{font-size:18px;color:var(--tx)}',
    '.donut-c span{font-size:12px;color:var(--dim)}',
    '.dsum-legend{display:grid;gap:6px;font-size:13px;color:var(--tx2)}',
    '.dsum-legend .li{display:flex;align-items:center;gap:8px}',
    '.dsum-legend .li i{width:9px;height:9px;border-radius:50%;display:inline-block;flex:none}',
    '.dsum-legend .li b{color:var(--tx)}',
    '.li-dot{width:11px;height:11px;border-radius:3px;display:inline-block;flex:none;vertical-align:-1px}',
    '.li-dot.c-ok{background:var(--ok)}',
    '.li-dot.c-err{background:var(--er)}',
    '.li-dot.c-ac{background:var(--ac)}',
    '.li-dot.c-wr{background:var(--wr)}',
    '.li-dot.c-fo{background:var(--dash-fo)}',
    '.li-dot.c-dim{background:color-mix(in srgb, var(--tx) 35%, transparent)}',
    '.ag-head{display:flex;align-items:center;gap:10px;background:var(--sunk);border:1px solid var(--ln);border-radius:12px;padding:8px 10px;text-decoration:none;margin-bottom:6px;transition:border-color .2s ease}',
    '.ag-head:hover{border-color:var(--ac-b30)}',
    '.ag-chip{width:46px;height:46px;border-radius:12px}',
    '.ag-title{margin:0;font-size:15px;font-weight:700;color:var(--tx)}',
    '.ag-chev{color:var(--dim);font-size:16px}',
    '.ag-chip{margin-inline-start:auto}',
    '.donut-wrap.big{width:150px;height:150px}',
    '.donut-wrap.big svg{filter:drop-shadow(0 0 12px color-mix(in srgb, var(--ok) 26%, transparent))}',
    '.donut-wrap.big .dn-seg{stroke-width:6.5}',
    '.donut-wrap.big .donut-c b{font-size:22px;white-space:nowrap}',
    '.donut-wrap.big .donut-c span{font-size:13px}',
    '.ag-legend{display:grid;gap:10px;flex:1}',
    '.ag-pill{display:flex;align-items:center;gap:10px;background:var(--sunk);border:1px solid var(--ln);border-radius:99px;padding:9px 14px}',
    '.ag-pill b{margin-inline-start:auto;font-size:18px;color:var(--tx)}',
    '.agcard:hover .ag-chip circle{animation:ledBlink 1.1s ease-in-out infinite}',
    '.agcard:hover .ag-chip circle:nth-of-type(2){animation-delay:.4s}',
    '.tun-box{display:grid;gap:8px;background:var(--sunk);border:1px solid var(--ln);border-radius:14px;padding:8px 10px;flex:1;align-content:center;min-width:0}',
    '.tun-box .trow{display:flex;align-items:center;gap:7px;font-size:12px;color:var(--tx2)}',
    '.tun-box .trow b{margin-inline-start:auto;font-size:16px;color:var(--tx)}',
    '.tun-count b{font-size:30px;font-weight:700;color:var(--tx);line-height:1.1}',
    '.tun-count span{font-size:12px;color:var(--dim)}',
    '.li-dot.ir{background:var(--ac)}',
    ':root{--dash-fo:#a66bfa;--dash-cpu:#34d399;--dash-ram:#38bdf8;--dash-disk:#f59e0b}',
    '.dkpi-chip.ic-cpu{color:var(--dash-cpu)}',
    '.dkpi-chip.ic-ram{color:var(--dash-ram)}',
    '.dkpi-chip.ic-disk{color:var(--dash-disk)}',
    '.trf-grid .sw{width:10px;height:10px;border-radius:3px;display:inline-block}',
    '.trf-grid .sw-ir{background:var(--ac)}',
    '#trfTotals .kpi-val{font-size:16px}',
    '#trfTotals .trf-side,#trfTotals .trf-k{font-size:12px}',
    '#trfTotals .trf-grid{grid-template-columns:1fr;gap:8px;flex:1;align-content:center}',
    '#trfTotals .trf-group{grid-template-columns:1fr auto;padding:9px 11px;row-gap:9px;column-gap:8px;align-items:center}',
    '#trfTotals .trf-col{display:contents}',
    '#trfTotals .kpi-val{justify-self:end}',
    '.trf-grid .sw-fo{background:var(--dash-fo)}',
    '.li-dot.fo{background:var(--dash-fo)}',
    '.dsum-link{color:var(--ac);font-size:13px;text-decoration:none;margin-top:auto;padding:1px 5px;margin-inline-start:-5px;border-radius:7px;transition:background-color .18s ease}',
    '.dsum-link:hover{background:color-mix(in srgb, var(--ac) 13%, transparent)}',
    '.conn-split{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
    '.conn-side{align-content:center}',
    '.conn-side{display:grid;gap:4px;padding:10px 12px;border-radius:12px;background:var(--sunk)}',
    '.conn-k{font-size:13px;color:var(--tx2)}',
    '.conn-side .dkpi-val{font-size:18px;font-weight:700;color:var(--tx);line-height:1.2;white-space:nowrap;font-variant-numeric:tabular-nums}',
    '.res-rows{display:grid;gap:12px;flex:1;align-content:center}',
    '.res-row{display:grid;grid-template-columns:44px 48px 1fr;align-items:center;gap:10px;font-size:13px}',
    '.res-k{color:var(--tx2)}',
    '.res-v{font-weight:600;color:var(--tx)}',
    '.res-bar{height:8px;border-radius:99px;background:var(--sunk);overflow:hidden}',
    '.res-bar i{display:block;height:100%;border-radius:99px;width:0;transition:width .5s ease,background .3s ease}',
    '.ev-rows{display:grid;gap:10px;max-height:190px;overflow:auto;flex:1;align-content:start}',
    '.ev-row{display:flex;gap:10px;align-items:flex-start;font-size:13px;color:var(--tx2)}',
    '.ev-dot{width:8px;height:8px;border-radius:50%;margin-top:5px;flex:none;display:inline-block}',
    '.ev-dot.ok{background:var(--ok)}.ev-dot.warn{background:var(--wr)}.ev-dot.err{background:var(--er)}.ev-dot.info{background:var(--ac)}',
    '.ev-t{margin-inline-start:auto;color:var(--dim);font-size:12px;white-space:nowrap;direction:ltr}',
    '.ev-empty{color:var(--dim);font-size:13px}',
    '.chart-card{position:relative}',
    '#chartCard{isolation:isolate;overflow:hidden}',
    '#chartCard::after{content:"";position:absolute;width:100px;height:100px;border-radius:50%;top:-32px;inset-inline-start:-32px;z-index:-1;pointer-events:none;background:radial-gradient(circle at 35% 35%, color-mix(in srgb, var(--ac) 24%, transparent) 0%, color-mix(in srgb, var(--ac) 8%, transparent) 72%)}',
    '.chart-legend .lg-item{display:inline-flex;align-items:center;gap:6px;background:none;border:0;color:var(--tx2);cursor:pointer;font:inherit;padding:2px 6px;border-radius:8px}',
    '.chart-legend .lg-item:hover{background:var(--sunk)}',
    '.chart-legend .lg-item[aria-pressed="false"]{opacity:.35;text-decoration:line-through}',
    '.sw-line{width:16px;height:0;border-top:2.5px solid var(--ac);border-radius:2px;display:inline-block}',
    '.sw-line.fo{border-top-color:var(--dash-fo)}',
    '.sw-line.dash{border-top-style:dashed}',
    '.mtr-tip[hidden]{display:none}',
    '.mtr-tip{position:absolute;z-index:5;pointer-events:none;background:var(--s1);border:1px solid var(--ln);border-radius:10px;padding:8px 12px;font-size:12px;color:var(--tx2);box-shadow:0 8px 24px rgba(0,0,0,.35);display:grid;gap:4px;min-width:170px}',
    '.mtr-tip .tt{font-weight:600;color:var(--tx);direction:ltr;text-align:right}',
    '.mtr-tip .tr2 b{color:var(--tx)}',
    '.mtr-tip .tr2{display:flex;align-items:center;gap:8px;justify-content:space-between;white-space:nowrap}',
    '.mtr-tip .tr2 b{color:var(--tx);direction:ltr}',
    '.mtr-cross{stroke:var(--tx2);stroke-width:1;stroke-dasharray:3 3;opacity:.55}',
    '@container dash (max-width:1100px){.dkpi{grid-column:span 6}.dsum{grid-column:span 6}}',
    '@container dash (max-width:700px){.dkpi,.dsum{grid-column:1/-1}}'
  ].join('\n');
  document.head.appendChild(dashCss);

  // ring gauge: percentage ring with the value inside (round cap, animated)
  function drawRing(id, pct, colorVar) {
    var host = $(id); if (!host) return;
    var p = pct != null && isFinite(pct) ? Math.min(100, Math.max(0, pct)) : null;
    var seg = '';
    if (p != null) {
      var len = Math.max(0.6, p - 1);
      seg = '<circle class="ring-seg" cx="21" cy="21" r="15.9155" stroke="' + colorVar + '" stroke-linecap="round"' +
        ' stroke-dasharray="' + len.toFixed(2) + ' ' + (100 - len).toFixed(2) + '"' +
        ' stroke-dashoffset="-1"/>';
    }
    host.innerHTML = '<circle class="ring-track" cx="21" cy="21" r="15.9155"/>' + seg;
  }
  // monotone cubic interpolation (Fritsch–Carlson): smooth curves that can
  // never overshoot — no fake dips below zero, per the data-integrity rules.
  function monoPath(vals, xf, yf) {
    var n = vals.length;
    if (n < 3) {
      var d = '';
      for (var i = 0; i < n; i++) d += (i ? 'L' : 'M') + xf(i).toFixed(1) + ' ' + yf(vals[i]).toFixed(1);
      return d;
    }
    var dx = [], m = [], t = [];
    for (var i = 0; i < n - 1; i++) {
      dx.push(xf(i + 1) - xf(i));
      m.push((yf(vals[i + 1]) - yf(vals[i])) / (dx[i] || 1e-9));
    }
    t.push(m[0]);
    for (var i = 1; i < n - 1; i++) t.push(m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2);
    t.push(m[n - 2]);
    for (var i = 0; i < n - 1; i++) {
      if (m[i] === 0) { t[i] = 0; t[i + 1] = 0; continue; }
      var a = t[i] / m[i], b = t[i + 1] / m[i], q = a * a + b * b;
      if (q > 9) { var k = 3 / Math.sqrt(q); t[i] = k * a * m[i]; t[i + 1] = k * b * m[i]; }
    }
    var d = 'M' + xf(0).toFixed(1) + ' ' + yf(vals[0]).toFixed(1);
    for (var i = 0; i < n - 1; i++) {
      d += 'C' + (xf(i) + dx[i] / 3).toFixed(1) + ' ' + (yf(vals[i]) + t[i] * dx[i] / 3).toFixed(1) +
        ' ' + (xf(i + 1) - dx[i] / 3).toFixed(1) + ' ' + (yf(vals[i + 1]) - t[i + 1] * dx[i] / 3).toFixed(1) +
        ' ' + xf(i + 1).toFixed(1) + ' ' + yf(vals[i + 1]).toFixed(1);
    }
    return d;
  }
  // compact value for the totals card (fits the label|value table columns)
  function fmtTot(b) {
    if (b == null) return '—';
    if (b >= 1099511627776) return (b / 1099511627776).toFixed(1) + ' TB';
    var gb = b / 1073741824;
    if (gb >= 100) return Math.round(gb) + ' GB';
    if (b >= 1073741824) return gb.toFixed(1) + ' GB';
    return Math.round(b / 1048576) + ' MB';
  }
  function fmtClock(t) { var d = new Date(t * 1000); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + ':' + ('0' + d.getSeconds()).slice(-2); }
  function fmtHM(t) { var d = new Date(t * 1000); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function setTxt(id, v) { var el = $(id); if (el) el.textContent = v; }
  var CHECK_SVG = '<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>';
  var WARN_SVG = '<svg viewBox="0 0 24 24"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/></svg>';
  var LIVE_NOTE = tr('', 'Live — recorded from dashboard open');

  // -- sparklines: sampled live from dashboard open (no host history API) --
  var sysHist = { cpu: [], ram: [], disk: [], tun: [] };
  var HKEY = 'quantum_dash_hist';
  try {
    var saved = JSON.parse(localStorage.getItem(HKEY) || 'null');
    if (saved && saved.cpu) sysHist = saved;
  } catch (e) { /* storage blocked: history just restarts */ }
  function saveHist() { try { localStorage.setItem(HKEY, JSON.stringify(sysHist)); } catch (e) { /* private mode */ } }
  function pushH(h, v) { h.push(v == null ? null : v); if (h.length > 90) h.shift(); }
  function drawSpark(host, h, color, fixedMax) {
    if (!host) return;
    var vals = h.filter(function (v) { return v != null; });
    if (!vals.length) { host.innerHTML = ''; return; }
    var Wc = Math.round(host.getBoundingClientRect().width) || 160, Hc = 44;
    var maxV = fixedMax || Math.max.apply(null, vals) * 1.15 || 1;
    var n = h.length, step = Wc / Math.max(1, n - 1);
    var runs = [], run = [];
    for (var i = 0; i < n; i++) {
      if (h[i] == null) { if (run.length) runs.push(run); run = []; continue; }
      run.push({ x: i * step, y: Hc - 4 - (Math.min(h[i], maxV) / maxV) * (Hc - 8) });
    }
    if (run.length) runs.push(run);
    var g = '';
    runs.forEach(function (r) {
      if (!r.length) return;
      if (r.length === 1) {
        // one sample so far: an honest flat line at the current level
        r = [{ x: 0, y: r[0].y }, { x: Wc, y: r[0].y }];
      }
      var d = monoPath(r.map(function (p) { return p.y; }), function (i) { return r[i].x; }, function (yv) { return yv; });
      var area = d + 'L' + r[r.length - 1].x.toFixed(1) + ' ' + Hc + 'L' + r[0].x.toFixed(1) + ' ' + Hc + 'Z';
      g += '<path d="' + area + '" fill="' + color + '" opacity=".14"/>' +
        '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="1.8" stroke-linejoin="round"/>';
    });
    host.innerHTML = '<svg viewBox="0 0 ' + Wc + ' ' + Hc + '" preserveAspectRatio="none">' + g + '</svg>';
  }

  // -- agents donut (real online/offline split) --
  // parts: [count, cssColor] pairs — rounded caps, soft gaps, transitions.
  function segLift(s2) {
    // translate lengths here are SVG user units (viewBox 42), not screen px:
    // ~3 units is a clean "came off the ring" slide. No scale — scaling an
    // arc reads as the whole donut growing, which the operator rejected.
    var a2 = parseFloat(s2.dataset.mid) * Math.PI / 180;
    s2.style.transform = 'translate(' + (Math.cos(a2) * 3).toFixed(2) + 'px,' + (Math.sin(a2) * 3).toFixed(2) + 'px)';
    s2.style.filter = 'drop-shadow(0 2.5px 4px rgba(0,0,0,.45)) brightness(1.08)';
  }
  function drawDonutMulti(host, parts, segW) {
    if (!host) return;
    var C = 100, r = 15.9155, w = segW || 5, total = 0;
    parts.forEach(function (p) { total += p[0]; });
    var pad = parts.length > 1 ? 2.4 : 0;
    var seg = '<circle cx="21" cy="21" r="' + r + '" fill="none" stroke="color-mix(in srgb, var(--tx) 10%, transparent)" stroke-width="' + w + '"/>';
    if (total > 0) {
      var acc = 0;
      parts.forEach(function (pt) {
        if (!pt[0]) return;
        var frac = pt[0] / total;
        var len = Math.max(0.5, C * frac - pad);
        var mid = (acc * C + pad / 2 + len / 2) / C * 360;
        seg += '<circle class="dn-seg" data-mid="' + mid.toFixed(1) + '" cx="21" cy="21" r="' + r + '" stroke="' + pt[1] + '" stroke-linecap="round"' +
          ' stroke-dasharray="' + len.toFixed(2) + ' ' + (C - len).toFixed(2) + '"' +
          ' stroke-dashoffset="' + (-(acc * C + pad / 2)).toFixed(2) + '"/>';
        acc += frac;
      });
    }
    host.innerHTML = seg;
    // hover a segment -> it lifts off the ring along its own mid-angle and
    // STAYS lifted: resetting on segment-mouseout would fight the lift itself
    // (the risen segment escapes the pointer, resets, re-enters, loops).
    if (!host.__segPop) {
      host.__segPop = true;
      host.addEventListener('mouseover', function (e) {
        var s2 = e.target.closest ? e.target.closest('.dn-seg') : null;
        if (!s2 || !s2.dataset.mid || s2 === host.__liftEl) return;
        if (host.__liftEl) { host.__liftEl.style.transform = ''; host.__liftEl.style.filter = ''; }
        segLift(s2);
        host.__liftEl = s2;
      });
      host.addEventListener('mouseleave', function () {
        if (host.__liftEl) { host.__liftEl.style.transform = ''; host.__liftEl.style.filter = ''; host.__liftEl = null; }
      });
    } else if (host.__liftEl) {
      // periodic re-render replaced the segment elements — re-apply the lift
      var s3 = host.querySelector('.dn-seg[data-mid="' + host.__liftEl.dataset.mid + '"]');
      if (s3) { segLift(s3); host.__liftEl = s3; } else host.__liftEl = null;
    }
  }
  function drawDonut(host, on, off) {
    drawDonutMulti(host, [[on, 'var(--ok)'], [off, 'var(--er)']]);
  }

  // -- alerts → notes + activity (real alert records only) --
  function alertTitle(a) {
    if (a && a.ui && a.ui.title) {
      var fa = document.body.classList.contains('is-rtl');
      return (fa ? a.ui.title.fa : a.ui.title.en) || a.text || a.rule || '';
    }
    return (a && (a.text || a.rule)) || '';
  }
  function renderBell(open, hist) {
    var badge = $('bellBadge');
    var count = open ? open.length : 0;
    if (badge) {
      var crit = count > 0 && open.some(function (a) { return a.sev === 'crit'; });
      badge.hidden = count === 0;
      badge.textContent = count > 9 ? '9+' : String(count);
      badge.classList.toggle('crit', crit);
    }
    var list = $('bellList');
    if (list) {
      if (!open) list.innerHTML = '<div class="ev-empty">' + esc(tr('', 'Could not load alerts')) + '</div>';
      else if (!count) list.innerHTML = '<div class="ev-row"><span class="ev-dot ok"></span><span>' + esc(tr('', 'No open alerts — all quiet.')) + '</span></div>';
      else list.innerHTML = open.slice(0, 4).map(function (a) {
        return '<div class="ev-row"><span class="ev-dot ' + (a.sev === 'crit' ? 'err' : 'warn') + '"></span><span>' + esc(alertTitle(a)) + '</span><span class="ev-t">' + esc(fmtHM(a.at)) + '</span></div>';
      }).join('');
    }
    var hh = $('bellHist');
    if (hh) {
      if (!open) hh.innerHTML = '';
      else if (!hist.length) hh.innerHTML = '<div class="ev-empty">' + esc(tr('', 'No events recorded yet.')) + '</div>';
      else {
        hh.innerHTML = hist.slice(0, 4).map(function (a) {
          var dot = a.recovery ? 'ok' : (a.sev === 'crit' ? 'err' : a.sev === 'warn' ? 'warn' : 'info');
          return '<div class="ev-row"><span class="ev-dot ' + dot + '"></span><span>' + esc(alertTitle(a)) + '</span><span class="ev-t">' + esc(fmtHM(a.at)) + '</span></div>';
        }).join('');
      }
    }
  }

  // -- main poll: one pass fills every card from live APIs --
  var trfPrev = null;
  async function refreshAll() {
    var btn = $('dashRefreshBtn');
    if (btn) btn.classList.add('spin');
    try {
      var ov = await jget('api/ui/overview');
      var al = await jget('api/mesh/alerts').catch(function () { return null; });
      var agc = (ov.counts && ov.counts.agents) || {};
      var tu = (ov.counts && ov.counts.tunnels) || {};
      // The API sends null for a successfully loaded, empty open list.
      var alertsKnown = !!al && (al.open === null || Array.isArray(al.open));
      var open = (alertsKnown && al.open) || [];
      // Overall health = the panel's own alert engine verdict (it is the
      // component whose job is to demand attention). Offline agents and down
      // tunnels already surface on their own cards; an operator threshold
      // for them lives in the alert rules, not in a hard-coded ratio here.
      var critN = open.filter(function (a) { return a.sev === 'crit'; }).length;
      var warnN = open.filter(function (a) { return a.sev === 'warn'; }).length;
      var offN = agc.offline || 0;
      var healthy = alertsKnown && open.length === 0;
      var hcol = !alertsKnown ? 'var(--mu)' : healthy ? 'var(--ok)' : critN ? 'var(--er)' : 'var(--wr)';
      var hcard = $('kpiHealth');
      if (hcard) hcard.style.setProperty('--hcol', hcol);
      var hi = $('healthIco');
      if (hi) hi.innerHTML = healthy ? CHECK_SVG : WARN_SVG;
      setTxt('healthVal', !alertsKnown ? tr('', 'Unknown') : healthy ? tr('', 'Healthy') : critN ? tr('', 'Critical') : tr('', 'Warning'));
      setTxt('healthSub', !alertsKnown ? tr('', 'Could not load alerts') : healthy ? tr('', 'All services are normal')
        : [critN ? critN + ' ' + tr('', 'critical alerts') : '',
           warnN ? warnN + ' ' + tr('', 'open warnings') : ''].filter(Boolean).join(' · '));
      // aggregate traffic today (billable iran side + wire remainder foreign)
      var tf = (ov.traffic && ov.traffic.today) || {};
      var irDl = tf.billable_download_bytes || 0, irUl = tf.upload_bytes || 0;
      var allDl = tf.wire_rx_bytes || 0, allUl = tf.wire_tx_bytes || 0;
      // the card reads as the instant-traffic tile: show per-second rates from
      // the counter delta between two polls instead of cumulative totals
      var now = Date.now();
      var rate = function (cur, prev) {
        if (!prev) return null;
        var dt = (now - prev.t) / 1000;
        if (dt <= 0 || cur < prev.v) return null;
        return (cur - prev.v) / dt;
      };
      var rIrDl = rate(irDl, trfPrev && trfPrev.irDl), rIrUl = rate(irUl, trfPrev && trfPrev.irUl);
      var rFoDl = rate(allDl - irDl, trfPrev && trfPrev.foDl), rFoUl = rate(allUl - irUl, trfPrev && trfPrev.foUl);
      trfPrev = { t: now, irDl: irDl, irUl: irUl, foDl: allDl - irDl, foUl: allUl - irUl };
      setTxt('trfIrDl', rIrDl == null ? NA : fmtRate(rIrDl));
      setTxt('trfIrUl', rIrUl == null ? NA : fmtRate(rIrUl));
      setTxt('trfFoDl', rFoDl == null ? NA : fmtRate(rFoDl));
      setTxt('trfFoUl', rFoUl == null ? NA : fmtRate(rFoUl));
      // fleet metrics — real aggregates over the agents that report
      // resources (a panel host is not an agent and reports none)
      // KPI cards: the CENTRAL SERVER's own stats — the panel host reads
      // /proc + statfs directly (it is not an agent, so the fleet sums do
      // not apply here).
      var host = ov.host || {};
      var cpu = host.cpu_pct != null ? parseFloat(host.cpu_pct) : null;
      var ram = host.mem_pct != null ? parseFloat(host.mem_pct) : null;
      var disk = host.disk_pct != null ? parseFloat(host.disk_pct) : null;
      setTxt('cpuVal', cpu != null ? Math.round(cpu) + '%' : '—');
      setTxt('cpuLoad', host.load != null ? String(host.load).split(' ')[0] : '—');
      setTxt('cpuLoadLbl', tr('', 'load'));
      setTxt('cpuCores', host.cores ? String(host.cores) : '—');
      setTxt('cpuCoresLbl', tr('', 'cores'));
      setTxt('cpuFreq', host.freq_ghz != null ? String(host.freq_ghz) : '—');
      setTxt('cpuFreqLbl', tr('', 'GHz'));
      setTxt('ramVal', host.mem_used_mb != null ? fmtTot(host.mem_used_mb * 1048576) + ' / ' + fmtTot((host.mem_total_mb || 0) * 1048576) : '—');
      setTxt('ramBadge', ram != null ? Math.round(ram) + '%' : '—');
      setTxt('diskVal', host.disk_used_gb != null ? fmtTot(host.disk_used_gb * 1073741824) + ' / ' + fmtTot((host.disk_total_gb || 0) * 1073741824) : '—');
      setTxt('diskBadge', disk != null ? Math.round(disk) + '%' : '—');
      pushH(sysHist.cpu, cpu); pushH(sysHist.ram, ram); pushH(sysHist.disk, disk);
      saveHist();
      drawRing('ringCpu', cpu, 'var(--dash-cpu)');
      drawSpark($('sparkCpu'), sysHist.cpu, '#34d399', 100);
      drawRing('ringRam', ram, 'var(--dash-ram)');
      drawSpark($('sparkRam'), sysHist.ram, '#38bdf8', 100);
      drawRing('ringDisk', disk, 'var(--dash-disk)');
      drawSpark($('sparkDisk'), sysHist.disk, '#f59e0b', 100);
      // agents summary
      var onN = agc.online || 0, tot = onN + offN;
      drawDonut($('agDonut'), onN, offN);
      setTxt('agOnline', tot ? (onN + ' / ' + tot) : '—');
      setTxt('agTotal', tr('', 'online'));
      var lg = $('agLegend');
      if (lg) lg.innerHTML =
        '<span class="ag-pill"><i class="li-dot c-ok"></i>' + esc(tr('', 'online')) + '<b>' + onN + '</b></span>' +
        '<span class="ag-pill"><i class="li-dot c-err"></i>' + esc(tr('', 'offline')) + '<b>' + offN + '</b></span>';
      drawDonutMulti($('agDonut'), [[onN, 'var(--ok)'], [offN, 'var(--er)']], 6.5);
      // tunnels: donut out of the TOTAL (active blue / inactive violet) —
      // exactly like the agents card; no history series exists for tunnels,
      // so there is no spark here.
      setTxt('tunBig', (tu.up != null ? tu.up : '—') + ' / ' + (tu.total || 0));
      setTxt('tunUpN', String(tu.up || 0));
      setTxt('tunDownN', String((tu.total || 0) - (tu.up || 0)));
      drawDonutMulti($('tunDonut'), [
        [tu.up || 0, 'var(--ac)'],
        [(tu.total || 0) - (tu.up || 0), 'var(--mu)']
      ], 6.5);
      var uptime = ov.resources && ov.resources.max_uptime_s;
      setTxt('healthUp', uptime != null ? fmtSecs(uptime) : '—');
      // bell: live open-alert feed (null distinguishes a failed fetch)
      renderBell(alertsKnown ? open : null, alertsKnown && Array.isArray(al.history) ? al.history : []);
    } catch (e) { /* keep last good values; the poll continues */ }
    if (btn) setTimeout(function () { btn.classList.remove('spin'); }, 600);
  }

  // -- main traffic chart: 4 series, fixed meaning — Iran blue / Foreign
  // violet, download solid / upload dashed (mockup palette) --
  var mtrRange = '24h';
  var SERIES = [
    { key: 'iran_dl', color: '#38bdf8', dash: null },
    { key: 'iran_ul', color: '#38bdf8', dash: '7 5' },
    { key: 'foreign_dl', color: '#a66bfa', dash: null },
    { key: 'foreign_ul', color: '#a66bfa', dash: '7 5' }
  ];
  var mtrHidden = {}, mtrPoints = [];
  function serLabel(key) {
    var ir = tr('', 'Iran'), fo = tr('', 'Foreign'), dl = tr('', 'DL'), ul = tr('', 'UL');
    return { iran_dl: ir + ' · ' + dl, iran_ul: ir + ' · ' + ul, foreign_dl: fo + ' · ' + dl, foreign_ul: fo + ' · ' + ul }[key] || key;
  }
  function renderMtr(host, points) {
    if (!points.length) { host.innerHTML = '<div class="ent-empty ent-empty-sm" role="status"><b>—</b></div>'; return; }
    var Wc = Math.round(host.getBoundingClientRect().width) || 900, Hc = 260, pad = { l: 46, r: 18, t: 12, b: 34 };
    var vis = SERIES.filter(function (s) { return !mtrHidden[s.key]; });
    var maxV = 1;
    points.forEach(function (p) { vis.forEach(function (s) { if (p[s.key] > maxV) maxV = p[s.key]; }); });
    function x(i) { return pad.l + (points.length === 1 ? 0 : i * (Wc - pad.l - pad.r) / (points.length - 1)); }
    // volume is never negative: clamp at the axis so a bad row can't dip below 0
    function y(v) { return Hc - pad.b - (Math.max(0, v) / maxV) * (Hc - pad.t - pad.b); }
    var g = '';
    for (var gi = 0; gi <= 3; gi++) {
      var gy = pad.t + gi * (Hc - pad.t - pad.b) / 3;
      g += '<line class="mtr-grid" x1="' + pad.l + '" y1="' + Math.round(gy) + '" x2="' + (Wc - pad.r) + '" y2="' + Math.round(gy) + '"/>';
      g += '<text class="mtr-axis" x="' + (pad.l - 8) + '" y="' + (Math.round(gy) + 5) + '" text-anchor="end">' + fmtGB(maxV * (3 - gi) / 3) + '</text>';
    }
    vis.forEach(function (s) {
      var vals = points.map(function (p) { return p[s.key]; });
      var d = monoPath(vals, x, function (v) { return y(v); });
      g += '<path d="' + d + '" fill="none" stroke="' + s.color + '" stroke-width="2"' + (s.dash ? ' stroke-dasharray="' + s.dash + '"' : '') + ' stroke-linejoin="round"/>';
    });
    var step = Math.ceil(points.length / 6);
    points.forEach(function (p, i) {
      if (i % step) return;
      var dt = new Date(p.t * 1000);
      var lx = Math.min(Math.max(x(i), pad.l + 6), Wc - pad.r - 26);
      g += '<text class="mtr-axis" x="' + Math.round(lx) + '" y="' + (Hc - 10) + '" text-anchor="middle">' +
        ('0' + dt.getHours()).slice(-2) + ':' + ('0' + dt.getMinutes()).slice(-2) + '</text>';
    });
    g += '<line id="mtrCross" class="mtr-cross" x1="0" y1="' + pad.t + '" x2="0" y2="' + (Hc - pad.b) + '" visibility="hidden"/>';
    vis.forEach(function (s) {
      g += '<circle id="mtrDot-' + s.key + '" r="3.5" fill="' + s.color + '" visibility="hidden"/>';
    });
    host.innerHTML = '<svg viewBox="0 0 ' + Wc + ' ' + Hc + '" width="' + Wc + '" height="' + Hc + '">' + g + '</svg>';
    wireMtrTip(host, Wc, Hc, pad, vis, maxV, points);
  }
  function wireMtrTip(host, Wc, Hc, pad, vis, maxV, points) {
    var card = $('chartCard'), tip = $('mtrTip');
    if (!card || !tip) return;
    var svg = host.querySelector('svg'); if (!svg) return;
    var n = Math.max(1, points.length - 1);
    host.onmousemove = function (ev) {
      var r = svg.getBoundingClientRect();
      var mx = ev.clientX - r.left;
      var i = Math.round((mx - pad.l) / ((Wc - pad.l - pad.r) / n));
      i = Math.max(0, Math.min(points.length - 1, i));
      var p = points[i], px = (pad.l + i * (Wc - pad.l - pad.r) / n);
      var cr = document.getElementById('mtrCross');
      if (cr) { cr.setAttribute('x1', px); cr.setAttribute('x2', px); cr.setAttribute('visibility', 'visible'); }
      vis.forEach(function (s) {
        var d2 = document.getElementById('mtrDot-' + s.key);
        if (d2) {
          d2.setAttribute('cx', px);
          d2.setAttribute('cy', (Hc - pad.b - (Math.min(p[s.key], maxV) / maxV) * (Hc - pad.t - pad.b)).toFixed(1));
          d2.setAttribute('visibility', 'visible');
        }
      });
      tip.innerHTML = '<div class="tt">' + esc(fmtHM(p.t)) + '</div>' + vis.map(function (s) {
        return '<div class="tr2"><span><span class="ev-dot" style="display:inline-block;margin:0 4px;background:' + s.color + '"></span>' + esc(serLabel(s.key)) + '</span><b>' + esc(fmtGB(Math.max(0, p[s.key]))) + '</b></div>';
      }).join('');
      tip.hidden = false;
      var cardR = card.getBoundingClientRect(), hostR = host.getBoundingClientRect();
      var left = (hostR.left - cardR.left) + px + 14;
      var tw = tip.offsetWidth || 170;
      if (left + tw > cardR.width - 8) left = (hostR.left - cardR.left) + px - tw - 14;
      tip.style.left = Math.max(6, left) + 'px';
      tip.style.top = (hostR.top - cardR.top) + 12 + 'px';
    };
    host.onmouseleave = function () {
      tip.hidden = true;
      var cr = document.getElementById('mtrCross');
      if (cr) cr.setAttribute('visibility', 'hidden');
      vis.forEach(function (s) {
        var d2 = document.getElementById('mtrDot-' + s.key);
        if (d2) d2.setAttribute('visibility', 'hidden');
      });
    };
  }
  function mtrSub() {
    var t = tr('', 'Download and upload volume in the last');
    var unit = mtrRange === '24h' ? tr('', '24 hours') : mtrRange === '7d' ? tr('', '7 days') : tr('', '30 days');
    return t + ' ' + unit;
  }
  var mtrRequest = 0;
  async function loadMtr() {
    var host = $('mtrChart'); if (!host) return;
    var request = ++mtrRequest;
    try {
      var d = await jget('api/ui/traffic-series?range=' + mtrRange);
      if (request !== mtrRequest) return;
      mtrPoints = d.points || [];
      renderMtr(host, mtrPoints);
    } catch (e) {
      if (request !== mtrRequest) return;
      mtrPoints = [];
      host.innerHTML = '<div class="ent-empty ent-empty-sm" role="status"><b>—</b></div>';
    }
  }
  function mtrRedraw() {
    var host = $('mtrChart');
    if (host && mtrPoints.length) renderMtr(host, mtrPoints);
  }
  window.addEventListener('resize', mtrRedraw);
  if (window.ResizeObserver) {
    var mtrRO = new ResizeObserver(function () { mtrRedraw(); });
    var mtrHost = $('mtrChart'); if (mtrHost) mtrRO.observe(mtrHost);
  }
  document.querySelectorAll('[data-mtr-range]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      mtrRange = btn.getAttribute('data-mtr-range');
      document.querySelectorAll('[data-mtr-range]').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      setTxt('chartHint', mtrSub());
      loadMtr();
    });
  });
  document.querySelectorAll('[data-mtr-series]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-mtr-series');
      mtrHidden[k] = !mtrHidden[k];
      b.setAttribute('aria-pressed', mtrHidden[k] ? 'false' : 'true');
      mtrRedraw();
    });
  });
  var rb = $('dashRefreshBtn');
  if (rb) rb.addEventListener('click', function () { refreshAll(); loadMtr(); });

  // -- live connection split (sampled; the panel keeps no per-side history) --
  var connHist = [];
  function drawConn() {
    var host = $('agtConnChart'); if (!host || !connHist.length) return;
    var rect = host.getBoundingClientRect();
    var Wc = Math.round(rect.width) || 300;
    // Draw at the host's real height (the .mini CSS stretches the svg to 100%);
    // a fixed 90px viewBox in a taller/shorter host scales the axis text 1:1
    // with the mismatch, which is what made the labels blurry. Clamped so a
    // collapsed host still gets a readable plot, like renderMtr's fixed Hc.
    var Hc = Math.max(52, Math.min(110, Math.round(rect.height) || 90));
    var pad = { l: 26, r: 8, t: 8, b: 18 };
    // bucket the live samples into ~14 groups → two rounded bars per group
    var buckets = Math.min(14, connHist.length);
    var per = Math.ceil(connHist.length / buckets);
    var ir = [], fo = [], ts = [];
    for (var i = 0; i < connHist.length; i += per) {
      var a = 0, b = 0, last = connHist[Math.min(connHist.length - 1, i + per - 1)];
      for (var j = i; j < Math.min(connHist.length, i + per); j++) {
        a = Math.max(a, connHist[j].iran); b = Math.max(b, connHist[j].foreign);
      }
      ir.push(a); fo.push(b); ts.push(last.t);
    }
    var maxV = 2;
    ir.forEach(function (v) { maxV = Math.max(maxV, v); });
    fo.forEach(function (v) { maxV = Math.max(maxV, v); });
    var plotW = Wc - pad.l - pad.r, bw = plotW / ir.length;
    var barW = Math.max(3, Math.min(9, bw * 0.26));
    function h(v) { return (v / maxV) * (Hc - pad.t - pad.b); }
    var g = '';
    for (var gi = 0; gi <= 2; gi++) {
      var gy = pad.t + gi * (Hc - pad.t - pad.b) / 2;
      g += '<line class="mtr-grid" x1="' + pad.l + '" y1="' + Math.round(gy) + '" x2="' + (Wc - pad.r) + '" y2="' + Math.round(gy) + '"/>';
      g += '<text class="mtr-axis" x="' + (pad.l - 6) + '" y="' + (Math.round(gy) + 4) + '" text-anchor="end">' + Math.round(maxV * (2 - gi) / 2) + '</text>';
    }
    for (var i = 0; i < ir.length; i++) {
      var xC = pad.l + bw * i + bw / 2, base = Hc - pad.b;
      var hI = h(ir[i]), hF = h(fo[i]);
      g += '<rect x="' + (xC - barW - 1).toFixed(1) + '" y="' + (base - hI).toFixed(1) + '" width="' + barW.toFixed(1) +
        '" height="' + Math.max(1.5, hI).toFixed(1) + '" rx="1.5" fill="#38bdf8"/>';
      g += '<rect x="' + (xC + 1).toFixed(1) + '" y="' + (base - hF).toFixed(1) + '" width="' + barW.toFixed(1) +
        '" height="' + Math.max(1.5, hF).toFixed(1) + '" rx="1.5" fill="#a66bfa" opacity=".85"/>';
    }
    var step2 = Math.ceil(ir.length / 4);
    for (var i = 0; i < ir.length; i += step2) {
      var dt = new Date(ts[i] * 1000);
      // clamp like renderMtr: the first label must not sit on the y-axis numbers
      var lx = Math.min(Math.max(pad.l + bw * i + bw / 2, pad.l + 16), Wc - pad.r - 16);
      g += '<text class="mtr-axis" x="' + Math.round(lx) + '" y="' + (Hc - 4) + '" text-anchor="middle">' +
        ('0' + dt.getHours()).slice(-2) + ':' + ('0' + dt.getMinutes()).slice(-2) + '</text>';
    }
    host.innerHTML = '<svg viewBox="0 0 ' + Wc + ' ' + Hc + '" preserveAspectRatio="none" width="' + Wc + '" height="' + Hc + '">' + g + '</svg>';
  }
  async function sampleConns() {
    try {
      var ag = await jget('api/ui/agents');
      var agents = ag.agents || [];
      var iran = agents.filter(function (x) { return x.status === 'online' && x.role !== 'foreign'; }).length;
      var foreign = agents.filter(function (x) { return x.status === 'online' && x.role === 'foreign'; }).length;
      connHist.push({ t: Math.floor(Date.now() / 1000), iran: iran, foreign: foreign });
      if (connHist.length > 360) connHist.shift();
      setTxt('connIr', String(iran));
      setTxt('connFo', String(foreign));
      drawConn();
    } catch (e) { /* silent */ }
  }
  ['sparkCpu', 'sparkRam', 'sparkDisk'].forEach(function (id) {
    var el = $(id); if (el) el.title = LIVE_NOTE;
  });
  var cs = $('connSummary'); if (cs) cs.title = LIVE_NOTE;
  // bell popover: open alerts next to the language pill
  var bellWrap = $('bellWrap'), bellBtn = $('bellBtn'), bellPanel = $('bellPanel');
  if (bellBtn && bellPanel) {
    bellBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      bellPanel.hidden = !bellPanel.hidden;
    });
    document.addEventListener('click', function (e) {
      if (!bellPanel.hidden && bellWrap && !bellWrap.contains(e.target)) bellPanel.hidden = true;
    });
  }
  setTxt('chartHint', mtrSub());
  refreshAll(); loadMtr();
  setInterval(refreshAll, 10000);
  sampleConns(); setInterval(sampleConns, 5000);
  setInterval(loadMtr, 60000);
  })();

// sidebar brand: show the running version under the panel name (from the
// asset tag this very script was served with).
(function () {
  var m = (document.querySelector('script[src*="app.js"]') || { src: '' }).src.match(/v=([^&]+)/);
  var vTxt = m ? '(v.' + m[1].replace(/^v/, '').replace(/-[0-9a-f]{8,}$/, '') + ')' : '';
  var el = document.getElementById('sbVer');
  if (el && vTxt) el.textContent = vTxt;
  var elM = document.getElementById('sbVerM');
  if (elM && vTxt) elM.textContent = vTxt;
})();

// ===== Cores: the global core catalog, managed from one page ===========
// ---- Engines page ----------------------------------------------------------
// The page lists every engine TYPE once — the union of the artifact catalog,
// what the agents report in hello, and the full engine enumeration each
// agent's page carries — and manages it globally: install on agents,
// update outdated ones. Per-agent detail lives in the Manage modal with
// explicit target selection.
let coresCache = null;
let coresFilter = 'all';
let coresSearch = '';
let coresLoading = false;
let coresError = null;
// agents whose page could not be read by the last load: their installation
// state is unknown, which is not "not installed"
let coresUnknown = {};
let coresPick = null; // { engine, disp }
const CORES_ENGINE_IMG = { aestun: 'img/engines/aestun.png', rakhsh: 'img/engines/rakhsh.png', gost: 'img/engines/gost.png', xray: 'img/engines/xray.svg', wireguard: 'img/engines/wireguard.png', rathole: 'img/engines/rathole.png', wst: 'img/engines/wstunnel.png', wstunnel: 'img/engines/wstunnel.png', tinc: 'img/engines/tinc.svg', hysteria: 'img/engines/hysteria.png', singbox: 'img/engines/singbox.png', 'sing-box': 'img/engines/singbox.png', midos: 'img/engines/midos.png', dagger: 'img/engines/dagger.png', pengo: 'img/engines/pengo.png', backhaul: 'img/engines/backhaul.png', backpack: 'img/engines/backpack.png', narnia: 'img/engines/narnia.png', waterwall: 'img/engines/waterwall.png', wattunnel: 'img/engines/wattunnel.png', udp2raw: 'img/engines/udp2raw.png', paqet: 'img/engines/paqet.png', frp: 'img/engines/frp.png', easytier: 'img/engines/easytier.png', chisel: 'img/engines/chisel.png' };
const CORES_ENGINE_NAME = { aestun: 'AESTun', rakhsh: 'Rakhsh', matrix: 'Matrix', frp: 'FRP', backhaul: 'Backhaul', bagher: 'Bagher', gost: 'Gost', xray: 'Xray', wireguard: 'WireGuard', wst: 'wstunnel', wstunnel: 'wstunnel', chisel: 'Chisel', rathole: 'Rathole', tinc: 'Tinc', backpack: 'BackPack', ctunnel: 'C-Tunnel', dagger: 'DaggerConnect', easytier: 'EasyTier', hysteria: 'Hysteria', midos: 'Midos', narnia: 'Narnia', naive: 'Naive', 'naive-http2': 'Naive (HTTP/2)', paqet: 'Paqet', pengo: 'Pengo', singbox: 'sing-box', 'sing-box': 'sing-box', spoof: 'Spoof', udp2raw: 'udp2raw', waterwall: 'WaterWall', wattunnel: 'WatTunnel', vortexl2: 'VortexL2' };
const CORES_ALIAS = { wst: 'wstunnel', singbox: 'sing-box' };
// Matrix is the default and recommended engine; everything else is experimental.
const CORES_CATS = { matrix: ['Recommended', 'Default'] };
const CORES_SEARCH_ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>';
const CORES_QMARK = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 48 C42 38 26 32 12 42 C4 48 1 56 3 62 C6 60 12 54 20 55 C32 56 42 60 50 52 C58 60 68 56 80 55 C88 54 94 60 97 62 C99 56 96 48 88 42 C74 32 58 38 50 48 Z" fill="#38bdf8"/></svg>';
// the §2.22 method count for one grid card: {n, known} — known=true only
// when the cores feed serves a non-empty methods[] for the core (the count
// is REAL manifest data); known=false with a repo row = the honest
// catalog-pending state; null = no resolvable §2.22 row (panel-internal
// engines, feed not loaded / unreachable) — the badge renders nothing
// rather than inventing a number or a premature pending
function coresMethodCount(g) {
  const repo = artRepoRow(g.engine);
  if (!repo) return null;
  return Array.isArray(repo.methods) && repo.methods.length
    ? { n: repo.methods.length, known: true }
    : { n: 0, known: false };
}
async function loadCores(force) {
  const list = $('engList');
  if (!list || coresLoading) return;
  if (!force && coresCache && !coresError) { renderCores(); ctunPendingConsume(); return; }
  coresLoading = true;
  coresError = null;
  coresUnknown = {};
  renderCores();
  try {
    const d = await api('/api/ui/engines');
    window.__coresAgents = ((d && d.agents) || []);
    window.__engKeyCfg = !!(d && d.key_configured);
    const arts = ((d && d.artifacts) || []);
    const byEngine = {};
    arts.forEach(a => {
      const engKey = CORES_ALIAS[a.engine] || a.engine;
      const g = byEngine[engKey] || (byEngine[engKey] = { engine: a.engine, latest: '', builds: [], installed: {}, detail: {} });
      if (!g.builds.some(b => b.goarch === a.goarch && b.version === a.version)) g.builds.push({ goarch: a.goarch, goos: a.goos, version: a.version, size: a.size, artifact: a.artifact });
      if (!g.latest || String(a.version).localeCompare(String(g.latest), 'en', { numeric: true }) > 0) g.latest = a.version;
    });
    window.__coresAgents.forEach(a => {
      (a.engines || []).forEach(e => {
        const engKey = CORES_ALIAS[e.id] || e.id;
        const g = byEngine[engKey] || (byEngine[engKey] = { engine: e.id, latest: '', builds: [], installed: {}, detail: {} });
      g.installed[a.id] = { name: a.name, version: e.version || '', status: a.status || '', arch: a.arch || '' };
      // the hello catalogue's version is neither an installed version nor a
      // release: it never sets the group's latest, so it never marks a core outdated
    });
    });
    // the full engine enumeration lives on the agents' pages — merge it so
    // the catalog carries every engine the panel knows, installed or not
    const details = await Promise.all(window.__coresAgents.map(a => api('/api/ui/agents/' + encodeURIComponent(a.id)).catch(() => null)));
    details.forEach((det, i) => { if (!det) coresUnknown[window.__coresAgents[i].id] = true; });
    details.filter(Boolean).forEach(det => {
      const ag = det.agent || {};
      (det.engines || []).forEach(en => {
        const engKey = CORES_ALIAS[en.engine] || en.engine;
        const g = byEngine[engKey] || (byEngine[engKey] = { engine: en.engine, latest: '', builds: [], installed: {}, detail: {} });
        g.detail = g.detail || {};
        g.detail[ag.id] = {
          name: ag.name || a_name(ag),
          role: ag.role || '',
          status: ag.status || '',
          installed: !!en.installed,
          enabled: !!en.enabled,
          instances: en.instances || 0,
          version: en.version || '',
          health: en.health || '',
          // The tested-engine gate verdict for THIS agent (the server's
          // can_enable/block_reason): carried through so the Cores grid
          // and the install picker disable honestly per agent.
          can_enable: en.can_enable !== false,
          block_reason: en.block_reason || '',
        };
        if (en.installed && en.version && (!g.latest || String(en.version).localeCompare(String(g.latest), 'en', { numeric: true }) > 0)) g.latest = en.version;
      });
    });
    coresCache = Object.keys(byEngine).sort((x, y) => (CORES_ENGINE_NAME[x] || x).localeCompare(CORES_ENGINE_NAME[y] || y)).map(k => byEngine[k]);
    coresMergeFeedGroups();
    coresLoading = false;
    renderCores();
  } catch (e) {
    coresError = e.message || String(e);
    coresLoading = false;
    renderCores();
  } finally {
    // the list paints its loading state from this flag, so it is cleared
    // before the final paint above; this only covers an unexpected exit
    coresLoading = false;
    // a deep link (#t=cores&core=…) opens its detail page once the data lands
    ctunPendingConsume();
  }
}
// opens the deep-linked core once the grid data is present (no-op when the
// hash carried no core, or the data has not landed yet — retried by the
// next load cycle; a core the panel no longer knows drops silently)
function ctunPendingConsume() {
  if (!ctunPendingCore || coresCache === null) return;
  const c = ctunPendingCore;
  ctunPendingCore = '';
  if (ctunGroup(c)) ctunPageOpen(c);
}
// the §2.22 feed knows cores no agent reports yet (waterwall, easytier,
// vortexl2, wattunnel, naive — the overnight cores before their drivers
// land): merge them into the grid as catalog-only groups so EVERY core the
// repo publishes renders. The card stays honest — the 'In repo v…' release
// line, no install without an artifact, the drill-down opens with the full
// manifest catalog (methods[], license/upstream NOTICE, version badge).
function coresMergeFeedGroups() {
  const rows = (coresAvail && Array.isArray(coresAvail.cores) && coresAvail.cores) || [];
  if (!rows.length || !Array.isArray(coresCache)) return;
  const have = {};
  coresCache.forEach(g => { have[CORES_ALIAS[g.engine] || g.engine] = true; });
  let added = false;
  rows.forEach(r => {
    if (!r || !r.core) return;
    const key = CORES_ALIAS[r.core] || r.core;
    if (have[key]) return;
    have[key] = true;
    coresCache.push({ engine: r.core, latest: r.latest_version || '', builds: [], installed: {}, detail: {}, feedOnly: true });
    added = true;
  });
  if (added) coresCache.sort((x, y) => (CORES_ENGINE_NAME[x.engine] || x.engine).localeCompare(CORES_ENGINE_NAME[y.engine] || y.engine));
}
function a_name(ag) { return ag.name || ''; }
function coresInstalled(g) {
  const det = g.detail || {};
  return Object.keys(det).filter(id => det[id].installed).length;
}
function coresStale(g) {
  const det = g.detail || {};
  return Object.keys(det).filter(id => det[id].installed && det[id].version && g.latest && det[id].version !== g.latest).length;
}
function coresUnknownCount() {
  return Object.keys(coresUnknown || {}).length;
}
// the grid's failed read: stateError's title is the page-generic one, this
// one names what is missing
function coresStateError() {
  return '<div class="ent-empty ent-error" role="alert"><span class="ent-empty-ic" aria-hidden="true">' + ST_ICO_ERR + '</span>' +
    '<b>' + esc(tr('', 'Could not load engines')) + '</b>' +
    (coresError ? '<span class="ent-err-text">' + esc(String(coresError).split('\n')[0].slice(0, 200)) + '</span>' : '') +
    '<button type="button" class="quantum-btn quantum-btn-secondary u-btn-xs" data-state-action="cores">' + esc(tr('state_retry', 'Retry')) + '</button></div>';
}
function coresUnknownNote() {
  return '<div class="ent-empty ent-error ent-empty-sm" role="alert"><b>' + esc(tr('', 'Could not load the installation status of some agents')) + '</b></div>';
}
// one agent's state for one engine: what its CURRENT report says. Desired
// enablement is a wish and an offline agent's report is history — neither is
// "Running". d is the engine's detail row; absent when no report listed it,
// or when the agent's page could not be read at all.
function coresRunState(d, agent) {
  if (!d) {
    return coresUnknown && coresUnknown[agent.id]
      ? { kind: 'dim', text: tr('', 'Unknown') }
      : { kind: 'na', text: tr('', 'Not installed') };
  }
  if (!d.installed) return { kind: 'na', text: tr('', 'Not installed') };
  const want = d.enabled ? tr('', 'Enabled') : tr('', 'Disabled');
  // an offline agent's report is history: the row names the agent, not a state
  if (String(d.status || agent.status || '') !== 'online') return { kind: 'dim', text: want + ' · ' + tr('', 'Offline') };
  const running = Number(d.instances || 0) > 0;
  const well = running && ['healthy', 'ok', 'up'].includes(String(d.health || ''));
  const live = !running ? (d.enabled ? tr('', 'Idle') : tr('', 'Stopped')) : well ? tr('', 'Running') : tr('', 'Down');
  return { kind: well ? 'ok' : running ? 'err' : 'dim', text: want + ' · ' + live };
}
function coresSkeleton() {
  const one = '<div class="eng-card eng-skel"><div class="eng-skel-logo"></div><div class="eng-skel-main"><div class="eng-skel-line w60"></div><div class="eng-skel-line w40"></div><div class="eng-skel-bar"></div></div><div class="eng-skel-btn"></div></div>';
  return '<div class="eng-grid">' + one.repeat(6) + '</div>';
}
function coresBadges(g) {
  const cats = CORES_CATS[g.engine];
  if (cats) return cats.map(c => `<span class="eng-badge eng-badge-cat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 7.7l5.4-.8z"/></svg>${esc(tr('', c))}</span>`).join('');
  return `<span class="eng-badge eng-badge-exp">${esc(tr('', 'Experimental'))}</span>`;
}
// the card's sub-line: how many tunnel methods the core publishes — the REAL
// count of the §2.22 manifest methods[] when the feed serves it, the honest
// 'pending' mark when the core exists on the feed without its catalog yet,
// and the agent-install count only for a core the §2.22 row doesn't resolve
// (panel-internal engines) — never an invented number
function coresMethodLine(g, installed, total) {
  const mc = coresMethodCount(g);
  const unknown = coresUnknownCount();
  if (mc && mc.known) {
    // one method reads as singular — three cores publish exactly one
    const count = mc.n === 1
      ? esc(tr('', '1 tunnel method'))
      : tr('', '{n} tunnel methods').replace('{n}', '<bdi dir="ltr">' + esc(String(mc.n)) + '</bdi>');
    return '<span class="eng-installed eng-installed-n" title="' + esc(tr('', 'Methods published in the core manifest')) + '">' + count + '</span>';
  }
  if (mc) {
    return '<span class="eng-installed eng-installed-pend" title="' + esc(tr('', 'The method catalog for this core has not landed on the feed yet')) + '">' +
      esc(tr('', 'Methods pending')) + '</span>';
  }
  // an agent whose page was not read is named as unknown: it is not one of the "not installed"
  return '<span class="eng-installed">' + esc(tr('', 'Installed on {n} of {m} agents').replace('{n}', String(installed)).replace('{m}', String(total))) +
    (unknown ? ' · ' + esc(tr('', '{n} unknown').replace('{n}', String(unknown))) : '') + '</span>';
}
function coresEngineCard(g) {
  const disp = CORES_ENGINE_NAME[g.engine] || g.engine || '';
  const img = CORES_ENGINE_IMG[g.engine] ? '<img src="' + CORES_ENGINE_IMG[g.engine] + '" alt="' + esc(disp) + '" draggable="false">' : CORES_QMARK;
  const total = (window.__coresAgents || []).length;
  const installed = coresInstalled(g);
  const stale = coresStale(g);
  const hasArt = (g.builds || []).length > 0;
  const pct = total ? Math.round(installed / total * 100) : 0;
  // release line + context-aware action: never offer installation without a
  // valid release artifact. When the local store has nothing but the public
  // repo carries the core, point at the repo instead of a bare "no release".
  const repoRow = artRepoRow(g.engine);
  const repoNewer = hasArt && repoRow && repoRow.latest_version && g.latest &&
    verCmp(repoRow.latest_version, g.latest) > 0 ? repoRow.latest_version : '';
  const rel = hasArt
    ? '<span class="eng-rel ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>' + esc(tr('', 'Release available')) + '</span>'
    : (repoRow && repoRow.latest_version
      ? '<span class="eng-rel repo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/></svg>' + esc(tr('', 'In repo')) + ' <bdi dir="ltr">v' + esc(repoRow.latest_version) + '</bdi></span>'
      : '<span class="eng-rel na"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 15.5h.01"/></svg>' + esc(tr('', 'No release available')) + '</span>');
  const repoChip = repoNewer
    ? '<span class="eng-repo-chip" title="' + esc(tr('', 'A newer version is available in the repo — add it from the artifact store')) + '">' + esc(tr('', 'Newer in repo')) + ' <bdi dir="ltr">v' + esc(repoNewer) + '</bdi></span>'
    : '';
  let act;
  // The tested-engine gate (owner's order 2026-12-11): only Matrix and
  // Ctunnel may be newly installed. The server's per-agent verdict rides
  // detail[].can_enable — when NO agent may install this core fresh (and
  // none has it installed/stale to manage or update), the card offers no
  // install at all and says why, localized here like every other reason.
  const det0 = g.detail || {};
  const anyInstallable = Object.keys(det0).some(id => det0[id].can_enable !== false);
  const untestedTitle = tr('', 'Not yet tested — installation disabled');
  if (!hasArt) act = '<button type="button" class="eng-act" disabled title="' + esc(tr('', 'No release available')) + '">' + esc(tr('', 'Unavailable')) + '</button>';
  else if (stale > 0) act = '<button type="button" class="eng-act pri" data-cores-pick="' + esc(g.engine) + '">' + esc(tr('', 'Update')) + '</button>';
  else if (installed > 0) act = '<button type="button" class="eng-act pri" data-cores-pick="' + esc(g.engine) + '">' + esc(tr('', 'Manage')) + '</button>';
  else if (!anyInstallable && total > 0 && Object.keys(det0).length > 0) act = '<button type="button" class="eng-act" disabled title="' + esc(untestedTitle) + '">' + esc(tr('', 'Install')) + '</button>';
  else act = '<button type="button" class="eng-act pri" data-cores-pick="' + esc(g.engine) + '">' + esc(tr('', 'Install')) + '</button>';
  const ver = g.latest ? '<span class="eng-ver"><bdi dir="ltr">v' + esc(g.latest) + '</bdi></span>' : '';
  const outdatedNote = stale > 0 ? '<span class="eng-outdated">' + esc(tr('', '{n} outdated').replace('{n}', String(stale))) + '</span>' : '';
  const openBtn = '<button type="button" class="eng-act" data-cores-open="' + esc(g.engine) + '">' + esc(tr('', 'Details')) + '</button>';
  // three zones, same order in every card: identity (logo, name, badges,
  // version, method line), the install bar once something is installed, then a
  // foot that pins to the bottom with the release state on one side and the
  // actions on the other — so neighbouring cards line up whatever they carry
  return '<div class="eng-card" data-cores-open="' + esc(g.engine) + '">' +
    '<div class="eng-card-top"><span class="eng-logo">' + img + '</span>' +
    '<div class="eng-card-id"><div class="eng-card-namerow"><b>' + esc(disp) + '</b>' + coresBadges(g) +
    (ver ? '<span class="eng-verchip"><bdi dir="ltr">v' + esc(g.latest) + '</bdi></span>' : '') + '</div>' +
    coresMethodLine(g, installed, total) + '</div></div>' +
    (installed > 0 ? '<div class="eng-progress" role="img" aria-label="' + esc(tr('', 'Installed on {n} of {m} agents').replace('{n}', String(installed)).replace('{m}', String(total))) + '"><div class="eng-progress-fill" style="width:' + pct + '%"></div></div>' : '') +
    '<div class="eng-card-foot"><div class="eng-status">' + rel + repoChip + outdatedNote + '</div>' +
    '<div class="eng-card-actions">' + openBtn + act + '</div></div>' +
    '</div>';
}
function renderCores() {
  const list = $('engList');
  if (!list) return;
  const chips = [
    ['all', tr('', 'All')],
    ['installed', tr('', 'Installed')],
    ['updated', tr('', 'Up to date')],
    ['outdated', tr('', 'Outdated')],
    ['notinstalled', tr('', 'Not installed')],
  ];
  const filters = $('engFilters');
  if (filters) filters.innerHTML = chips.map(c => '<button type="button" class="mtb-eng-chip' + (coresFilter === c[0] ? ' on' : '') + '" data-cores-filter="' + c[0] + '">' + esc(c[1]) + '</button>').join('');
  const q = coresSearch.trim().toLowerCase();
  const all = coresCache || [];
  // "up to date" and "not installed" are claims about every agent: an agent
  // whose state was not read keeps a core out of both
  const unknown = coresUnknownCount();
  const groups = all.filter(g => {
    const disp = (CORES_ENGINE_NAME[g.engine] || g.engine || '').toLowerCase();
    if (q && !disp.includes(q) && !String(g.engine || '').toLowerCase().includes(q)) return false;
    const installed = coresInstalled(g);
    const stale = coresStale(g);
    const hasArt = (g.builds || []).length > 0;
    if (coresFilter === 'installed') return installed > 0;
    if (coresFilter === 'updated') return installed > 0 && stale === 0 && hasArt && !unknown;
    if (coresFilter === 'outdated') return stale > 0;
    if (coresFilter === 'notinstalled') return installed === 0 && !unknown;
    return true;
  });
  // loading, a failed read, an empty catalog and a search miss are four
  // different states; only the last two are about engines
  const grid = groups.length ? '<div class="eng-grid">' + groups.map(coresEngineCard).join('') + '</div>' : '';
  const body = grid
    || (coresLoading && !(coresCache && coresCache.length) ? coresSkeleton() : '')
    || (coresError && !coresCache ? coresStateError() : '')
    || '<div class="eng-empty"><b>' + esc(tr('', all.length || q ? 'No engines match your search.' : 'No engines available')) + '</b></div>';
  // a refresh that failed over an older list keeps the list and says so
  list.innerHTML = (coresError && coresCache ? coresStateError() : '') +
    (unknown && grid ? coresUnknownNote() : '') + body;
  // the drill-down detail rides the same render: when a core is open the
  // grid stays fresh behind it and the detail page repaints on every load
  coresViewSync();
  if (ctunOpen) renderCtunPage();
}
function coresPickerOpen(engine) {
  const g = (coresCache || []).find(x => x.engine === engine);
  if (!g) return;
  const disp = CORES_ENGINE_NAME[g.engine] || g.engine || '';
  coresPick = { engine: g.engine, disp };
  const det = g.detail || {};
  const total = (window.__coresAgents || []).length;
  const precheck = coresFilter === 'outdated' || coresFilter === 'installed';
  const rows = (window.__coresAgents || []).map(a => {
    const d = det[a.id];
    const run = coresRunState(d, a);
    const kind = run.kind;
    const state = run.text;
    const ver = d && d.installed && d.version ? '<bdi dir="ltr">v' + esc(d.version) + '</bdi>' : '—';
    const upd = d && d.installed
      ? (g.latest && d.version && d.version !== g.latest
        ? '<span class="eng-upd avail">' + esc(tr('', 'Update available')) + '</span>'
        : '<span class="eng-upd ok">' + esc(tr('', 'Up to date')) + '</span>')
      : '<span class="eng-upd na">—</span>';
    const role = d && d.role === 'iran' ? tr('', 'Iran side') : d && d.role === 'foreign' ? tr('', 'Foreign side') : (a.role === 'iran' ? tr('', 'Iran side') : tr('', 'Foreign side'));
    // one trailing cell: the version and its update mark for an installed
    // agent, a single dash for one that is not installed (never two)
    const trail = d && d.installed
      ? '<span class="cores-pick-ver">' + ver + '</span>' + upd
      : '<span class="cores-pick-ver na">—</span>';
    // The tested-engine gate, per agent: an agent that may not install this
    // core fresh (the server's can_enable verdict) gets its checkbox
    // disabled with the reason — the enable POST would refuse anyway.
    const pickBlocked = d && !d.installed && d.can_enable === false;
    return '<label class="cores-pick-row"><input type="checkbox" value="' + esc(a.id) + '"' + (pickBlocked ? ' disabled title="' + esc(tr('', 'Not yet tested — installation disabled')) + '"' : '') + (precheck && d && d.installed && g.latest && d.version && d.version !== g.latest ? ' checked' : '') + '>' +
      '<b>' + esc(a.name) + '</b><span class="cores-pick-role">' + esc(role) + '</span>' +
      '<span class="cores-pick-state ' + kind + '">' + esc(state) + '</span>' +
      '<span class="cores-pick-trail">' + trail + '</span></label>';
  }).join('') || '<div class="ent-empty"><b>' + esc(tr('', 'No agents enrolled yet')) + '</b></div>';
  let ov = document.getElementById('coresPickModal');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'coresPickModal';
    ov.className = 'ent-modal-ov';
    ov.innerHTML = '<div class="ent-modal cores-pick-modal"><div class="ent-card cores-pick-card"><div class="cores-pick-head"><b></b><button type="button" class="mtb-toast-x" data-cores-pick-close>\u00d7</button></div><div class="cores-pick-list"></div><div class="cores-pick-foot"><span class="cores-pick-count" data-cores-pick-count></span><button type="button" class="quantum-btn quantum-btn-primary" data-cores-pick-go>' + esc(tr('', 'Install')) + '</button><button type="button" class="quantum-btn quantum-btn-secondary" data-cores-pick-close>' + esc(tr('', 'Cancel')) + '</button></div></div></div>';
    document.body.appendChild(ov);
  }
  ov.querySelector('.cores-pick-head b').textContent = disp + ' — ' + tr('', 'Manage installation');
  ov.querySelector('.cores-pick-list').innerHTML = rows;
  const cnt = ov.querySelector('[data-cores-pick-count]');
  const updCount = () => {
    const n = ov.querySelectorAll('.cores-pick-row input:checked').length;
    if (cnt) cnt.textContent = tr('', '{n} of {m} agents selected').replace('{n}', String(n)).replace('{m}', String(total));
    const go = ov.querySelector('[data-cores-pick-go]');
    if (go) { go.disabled = n === 0; go.textContent = tr('', 'Install') + (n ? ' (' + n + ')' : ''); }
  };
  ov.querySelectorAll('.cores-pick-row input').forEach(i => { i.addEventListener('change', updCount); });
  updCount();
  ov.hidden = false;
}
async function coresPickInstall() {
  const ov = document.getElementById('coresPickModal');
  if (!ov || !coresPick) return;
  const ids = Array.from(ov.querySelectorAll('.cores-pick-row input:checked')).map(i => i.value);
  if (!ids.length) return;
  const names = ids.map(id => { const a = (window.__coresAgents || []).find(x => x.id === id); return a ? a.name : id; });
  // bulk installation always confirms its targets first
  const ok = await entConfirm(
    tr('', 'Install {eng} on {n} agent(s)?').replace('{eng}', coresPick.disp).replace('{n}', String(ids.length)),
    names.join(' · '),
    tr('', 'Install'));
  if (!ok) return;
  const go = ov.querySelector('[data-cores-pick-go]');
  go.disabled = true;
  const results = await Promise.allSettled(ids.map(id =>
    api('/api/ui/agents/' + encodeURIComponent(id) + '/engines/' + encodeURIComponent(coresPick.engine) + '/enable', {}, 'POST')));
  const bad = results.filter(r => r.status === 'rejected');
  if (bad.length) toastErr(tr('', 'Cores'), bad.map(r => (r.reason && r.reason.message) || 'HTTP ' + (r.reason && r.reason.status)).join(' · '));
  else toastOk(tr('', 'Cores'), tr('', 'Install requested on {n} agent(s)').replace('{n}', String(ids.length)));
  go.disabled = false;
  ov.hidden = true;
  loadCores(true);
}
async function coresUpdateAll(engine) {
  const g = (coresCache || []).find(x => x.engine === engine);
  if (!g) return;
  const det = g.detail || {};
  const stale = Object.keys(det).filter(id => det[id].installed && det[id].version && g.latest && det[id].version !== g.latest);
  if (!stale.length) return;
  const results = await Promise.allSettled(stale.map(id =>
    api('/api/ui/agents/' + encodeURIComponent(id) + '/engines/' + encodeURIComponent(engine) + '/enable', {}, 'POST')));
  const bad = results.filter(r => r.status === 'rejected');
  if (bad.length) toastErr(tr('', 'Cores'), bad.map(r => (r.reason && r.reason.message) || 'HTTP ' + (r.reason && r.reason.status)).join(' · '));
  else toastOk(tr('', 'Cores'), tr('', 'Update requested on {n} agent(s)').replace('{n}', String(stale.length)));
  loadCores(true);
}
// ===== Core details drill-down page (§2.22 additive fields) ==============
// Clicking a core card (or its Details button) opens a dedicated page
// inside the Cores tab — like a topology opening inside the Tunnel tab:
// the §2.22 method catalog (ctunnel carries the 49-method transport
// table) plus the installed_version / outdated pair. Everything reads
// from the already loaded feed — no extra fetch; every absent field
// renders — honestly.
let ctunOpen = null;        // engine id the detail page shows (null = list view)
let ctunLayer = 'all';      // method table layer filter
let ctunPendingCore = '';   // core from #t=cores&core=…, opened once data lands
let ctunSearch = '';        // method catalog search box
let ctunF = { transport: '', ipver: '', port: '', userspace: '', mikrotik: '' };
let ctunPageNo = 1;         // 1-based catalog page
let ctunPerPage = 10;       // 10 / 25 / 50 rows per page
let ctunDetail = null;      // the method whose details panel is open
let ctunFeedRetryTimer = null; // the one-shot cold-cache catalog retry
const CTUN_LAYER_KEY = { L2: 2, L3: 3, L4: 4 };
const CTUN_ICO_EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const CTUN_ICO_INFO = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11v5"/></svg>';
const CTUN_ICO_LINK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>';
const CTUN_ICO_CUBE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>';
const CTUN_ICO_AGENT = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="11" rx="2"/><path d="M8 20h8M12 16v4"/></svg>';
const CTUN_ICO_VER = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>';
function ctunGroup(engine) {
  const key = CORES_ALIAS[engine] || engine;
  return (coresCache || []).find(x => (CORES_ALIAS[x.engine] || x.engine) === key) || null;
}
function ctunInstalledVersion(g, repo) {
  // the contract field wins; without it the newest version actually
  // installed on an agent stands in (computed, labeled as such)
  if (repo && repo.installed_version) return String(repo.installed_version);
  const det = (g && g.detail) || {};
  let best = '';
  Object.keys(det).forEach(id => {
    const v = det[id] && det[id].version;
    if (det[id] && det[id].installed && v && (!best || verCmp(v, best) > 0)) best = v;
  });
  return best;
}
// three-state: true / false / null (unknown — the field has not landed yet
// and the fallback comparison cannot decide either)
function ctunOutdated(repo, installed) {
  if (repo && repo.outdated === true) return true;
  if (repo && repo.outdated === false) return false;
  if (installed && repo && repo.latest_version) return verCmp(repo.latest_version, installed) > 0;
  return null;
}
function ctunMethods(repo) {
  return repo && Array.isArray(repo.methods) ? repo.methods : null;
}
// tri-state mapper for the yes/no filters: true→'yes', false→'no', null→''
function ctunTri(v) { return v === true ? 'yes' : v === false ? 'no' : ''; }
function ctunPill(v) {
  if (v === true) return '<span class="ctun-pill ctun-pill-yes">' + esc(tr('', 'Yes')) + '</span>';
  if (v === false) return '<span class="ctun-pill">' + esc(tr('', 'No')) + '</span>';
  return '<span class="art-dash">—</span>';
}
function ctunLayerBadge(layer) {
  const l = String(layer || '').toUpperCase();
  if (!l) return '<span class="art-dash">—</span>';
  // the canonical layers keep their colored badges; any other value the
  // manifest publishes (compound forms like L3/L4) renders a neutral badge
  // verbatim — the new cores' catalogs are passed through untouched
  if (!CTUN_LAYER_KEY[l]) return '<span class="ctun-lb ctun-lb-x"><bdi dir="ltr">' + esc(l) + '</bdi></span>';
  return '<span class="ctun-lb ctun-lb-' + l + '">' + esc(l) + '</span>';
}
// the distinct layer values one catalog actually publishes, chip order:
// 'all', the canonical L2/L3/L4 (each only when present), then the rest
// sorted — data-derived so every core's own vocabulary renders
function ctunLayersOf(methods) {
  const seen = [];
  (methods || []).forEach(m => {
    const l = String((m && m.layer) || '').toUpperCase();
    if (l && !seen.includes(l)) seen.push(l);
  });
  return ['all'].concat(['L2', 'L3', 'L4'].filter(l => seen.includes(l)), seen.filter(l => !CTUN_LAYER_KEY[l]).sort());
}
function ctunTextBadge(v) {
  if (v == null || v === '') return '<span class="art-dash">—</span>';
  return '<span class="ctun-tb"><bdi dir="ltr">' + esc(String(v)) + '</bdi></span>';
}
function ctunIpver(v) {
  const s = String(v || '').toLowerCase();
  if (s === 'v4' || s === '4') return 'IPv4';
  if (s === 'v6' || s === '6') return 'IPv6';
  if (s === 'both') return 'v4+v6';
  return v ? String(v) : '—';
}
// the manifest's title reads "name (technical description)" — the
// parenthetical becomes the method's gray second line; anything else
// renders the full title untouched (nothing invented)
function ctunNameDesc(m) {
  const name = String(m.name || '');
  const title = String(m.title || '');
  let desc = '';
  if (title && name && title.toLowerCase().startsWith(name.toLowerCase() + ' ')) {
    const rest = title.slice(name.length + 1).trim();
    const mm = /^\((.*)\)$/.exec(rest);
    desc = mm ? mm[1] : rest;
  } else if (title && title !== name) {
    desc = title;
  }
  return { name: name || title || '—', desc: desc };
}
// layer + search + the toolbar filters, composed; every method keeps its
// original catalog index (the details button and # column ride it)
function ctunFiltered(repo) {
  const methods = ctunMethods(repo) || [];
  const q = ctunSearch.trim().toLowerCase();
  return methods
    .map((m, i) => ({ m: m, i: i }))
    .filter(x => {
      const m = x.m;
      if (ctunLayer !== 'all' && String(m.layer || '').toUpperCase() !== ctunLayer) return false;
      if (ctunF.transport && String(m.transport || '') !== ctunF.transport) return false;
      if (ctunF.ipver && String(m.ipver || '') !== ctunF.ipver) return false;
      if (ctunF.port && ctunTri(m.needs_port) !== ctunF.port) return false;
      if (ctunF.userspace && ctunTri(m.userspace) !== ctunF.userspace) return false;
      if (ctunF.mikrotik && ctunTri(m.mikrotik) !== ctunF.mikrotik) return false;
      if (q) {
        const hay = [m.name, m.title, m.family, m.transport].map(v => String(v || '').toLowerCase()).join(' ');
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
}
// list/detail view sync: a core open → the grid + artifact cards hide and
// the detail page paints; closing restores the list. Safe to call anytime.
function coresViewSync() {
  const list = $('coresList'), detail = $('coresDetail');
  if (!list || !detail) return;
  const on = !!ctunOpen;
  list.hidden = on;
  detail.hidden = !on;
}
function ctunPageOpen(engine) {
  // a known core, or the list is still loading (the skeleton covers it)
  if (!ctunGroup(engine) && coresCache !== null) return;
  ctunOpen = (CORES_ALIAS[engine] || engine);
  if (ctunOpen === 'spoof') { if (!_spoof) loadSpoof(); }
  ctunLayer = 'all';
  ctunSearch = '';
  ctunF = { transport: '', ipver: '', port: '', userspace: '', mikrotik: '' };
  ctunPageNo = 1;
  // the repo feed may not have loaded yet — pull it so the version strip
  // and the method catalog fill in as soon as it answers
  if (!coresAvail && !coresAvailErr && !coresAvailBusy) loadCoresAvailable();
  renderCores(); // renders the detail through coresViewSync + renderCtunPage
  topTitleSync('cores');
  tabHashWrite('cores');
}
function ctunPageClose() {
  if (!ctunOpen) return;
  ctunOpen = null;
  ctunLayer = 'all';
  ctunSearch = '';
  ctunF = { transport: '', ipver: '', port: '', userspace: '', mikrotik: '' };
  ctunPageNo = 1;
  ctunDetailClose();
  renderCores();
  topTitleSync('cores');
  tabHashWrite('cores');
}
// the three header stat cards — real backend values only; an unknown
// count never masquerades as zero and an empty install never as a number
function ctunStatsCards(g, repo, methods) {
  const agents = window.__coresAgents || [];
  const det = (g && g.detail) || {};
  const known = agents.length > 0 && Object.keys(det).length > 0;
  const installedCount = known ? coresInstalled(g) : 0;
  const installedVer = ctunInstalledVersion(g, repo);
  const outdated = ctunOutdated(repo, installedVer);
  let instVal = '';
  let instSub = esc(tr('', 'Installed on agents'));
  if (!known) instVal = '<span class="ctun-stat-na">' + esc(tr('', 'Not available')) + '</span>';
  else if (installedCount === 0) instVal = '<span class="ctun-stat-na">' + esc(tr('', 'Not installed')) + '</span>';
  else {
    instVal = '<bdi dir="ltr">' + esc(String(installedCount)) + '</bdi>';
    instSub = esc(tr('', 'of {m} agents').replace('{m}', String(agents.length))) +
      (installedVer ? ' · <bdi dir="ltr">v' + esc(installedVer) + '</bdi>' : '');
    if (outdated === true && repo && repo.latest_version) {
      instSub += '<span class="eng-repo-chip ctun-newer" title="' + esc(tr('', 'A newer version is available — update the core from the artifact store')) + '">' +
        esc(tr('', 'Newer version available')) + ' <bdi dir="ltr">v' + esc(repo.latest_version) + '</bdi></span>';
    } else if (outdated === false) {
      instSub += '<span class="ctun-uptodate"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>' + esc(tr('', 'Up to date')) + '</span>';
    }
  }
  const stat = (ico, val, sub) => '<div class="ctun-stat"><span class="ctun-stat-ic" aria-hidden="true">' + ico + '</span>' +
    '<div class="ctun-stat-tx"><b>' + val + '</b><span>' + sub + '</span></div></div>';
  return '<div class="ctun-stats">' +
    stat(CTUN_ICO_CUBE, methods ? '<bdi dir="ltr">' + esc(String(methods.length)) + '</bdi>' : '<span class="ctun-stat-na">—</span>', esc(tr('', 'Total methods'))) +
    stat(CTUN_ICO_AGENT, instVal, instSub) +
    stat(CTUN_ICO_VER, repo && repo.latest_version ? '<bdi dir="ltr">v' + esc(repo.latest_version) + '</bdi>' : '<span class="ctun-stat-na">—</span>', esc(tr('', 'Latest repo version'))) +
    '</div>';
}
// the NOTICE strip: the license and upstream lines the core manifest
// publishes (§2.22 addendum, ui/ux-1), verbatim — absent fields render
// nothing (never guessed). The upstream URL only becomes a link over
// http(s); anything else stays inert text.
function ctunNoticeLine(repo) {
  const lic = repo && repo.license ? String(repo.license) : '';
  const up = repo && repo.upstream ? String(repo.upstream) : '';
  if (!lic && !up) return '';
  const bits = [];
  if (lic) bits.push('<span class="ctun-notice-bit">' + esc(tr('', 'License')) + ': <bdi dir="ltr">' + esc(lic) + '</bdi></span>');
  if (up) {
    if (/^https?:\/\//i.test(up)) {
      bits.push('<span class="ctun-notice-bit">' + esc(tr('', 'Upstream')) + ': <a class="ctun-uplink" href="' + esc(up) + '" target="_blank" rel="noopener noreferrer"><bdi dir="ltr">' + esc(up) + '</bdi>' + CTUN_ICO_LINK + '</a></span>');
    } else {
      bits.push('<span class="ctun-notice-bit">' + esc(tr('', 'Upstream')) + ': <bdi dir="ltr">' + esc(up) + '</bdi></span>');
    }
  }
  return '<div class="ctun-notice">' + bits.join('<span class="ctun-notice-sep" aria-hidden="true">·</span>') + '</div>';
}
function renderCtunPage() {
  const body = $('ctunPage');
  if (!body || !ctunOpen) return;
  // spoof is a core with its own logic page, not a method catalog
  if (ctunOpen === 'spoof') { renderSpoofCore(); return; }
  const g = ctunGroup(ctunOpen);
  const repo = artRepoRow(ctunOpen);
  const disp = CORES_ENGINE_NAME[ctunOpen] || ctunOpen;
  if (!g && !repo && (coresLoading || coresCache === null)) {
    body.innerHTML = '<div class="u-grid u-gap-8">' + skel(3) + '</div>';
    return;
  }
  if (!repo && !g) {
    body.innerHTML = stateError(tr('', 'This core is not known to the panel yet'), null, true);
    return;
  }
  const methods = ctunMethods(repo);
  // the repo feed answers honestly when unreachable — the page says so
  const feedErr = coresAvailErr && !methods
    ? '<div class="ctun-feederr" role="alert"><b>' + esc(tr('', 'The repo feed is unreachable')) + '</b><span>' + esc(coresAvailErr) + '</span>' +
      '<button type="button" class="eng-act" data-ctun-feed-retry>' + esc(tr('', 'Retry')) + '</button></div>'
    : '';
  const hero =
    '<div class="ctun-hero"><span class="ctun-hero-ic" aria-hidden="true">' + CTUN_ICO_LINK + '</span>' +
    '<div class="ctun-hero-tx"><h2 class="tc-title u-fs-16 u-fw-700 u-m-0">' + esc(disp) + ' — ' + esc(tr('', 'Method catalog')) + '</h2>' +
    '<span class="ctun-hero-sub">' + esc(tr('', 'Browse and manage the {core} methods').replace('{core}', disp)) + '</span></div>' +
    '<span class="u-flex-1"></span>' +
    '<button type="button" class="quantum-btn quantum-btn-primary" data-ctun-manage>' + esc(tr('', 'Manage installations')) + '</button>' +
    '<button type="button" class="quantum-btn quantum-btn-secondary" data-ctun-back>' + esc(tr('', 'Back to cores')) + '</button></div>';
  let middle = '';
  if (!methods || !methods.length) {
    // no catalog yet (or a feed failure) — the honest states, never a fake zero.
    // a panel restart empties the manifest cache and the first feed read answers
    // null while the background fetch is in flight: one delayed retry heals it
    if (!coresAvailBusy && !coresAvailErr) {
      clearTimeout(ctunFeedRetryTimer);
      ctunFeedRetryTimer = setTimeout(() => {
        if (ctunOpen && !ctunMethods(artRepoRow(ctunOpen))) loadCoresAvailable(false, true);
      }, 2000);
    }
    middle = feedErr +
      '<div class="ent-empty" role="status"><span class="ent-empty-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M8 13h8"/></svg></span>' +
      '<b>' + esc(tr('', 'No method catalog yet')) + '</b>' +
      '<span>' + esc(tr('', 'The per-method transport catalog for this core has not landed on the feed — the table appears as soon as the backend serves methods[].')) + '</span></div>';
    body.innerHTML = hero + ctunNoticeLine(repo) + ctunStatsCards(g, repo, methods) + middle;
    return;
  }
  // the layer chips derive from the LIVE catalog, not a fixed list: the
  // canonical L2/L3/L4 first (when the core publishes them), then any other
  // layer value the manifest uses (compound forms like L3/L4 ride the new
  // cores' catalogs verbatim) — a layer with no rows never renders, so no
  // dead-end filter chip
  const layers = ctunLayersOf(methods);
  const count = l => l === 'all' ? methods.length : methods.filter(m => String(m.layer || '').toUpperCase() === l).length;
  const chips = '<div class="ctun-chips" role="group" aria-label="' + esc(tr('', 'Filter by layer')) + '">' +
    layers.map(l => '<button type="button" class="ctun-chip' + (ctunLayer === l ? ' on' : '') + '" data-ctun-layer="' + esc(l) + '" aria-pressed="' + (ctunLayer === l ? 'true' : 'false') + '">' +
      esc(l === 'all' ? tr('', 'All') : l) + ' <i>' + count(l) + '</i></button>').join('') + '</div>';
  const triOpts = () => [['', tr('', 'All')], ['yes', tr('', 'Yes')], ['no', tr('', 'No')]];
  const sel = (key, lbl, opts) => '<select class="ctun-sel" data-ctun-f="' + key + '" aria-label="' + esc(lbl) + '">' +
    opts.map(o => '<option value="' + esc(o[0]) + '"' + (ctunF[key] === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select>';
  const transports = Array.from(new Set(methods.map(m => String(m.transport || '')).filter(Boolean))).sort();
  const ipvers = Array.from(new Set(methods.map(m => String(m.ipver || '')).filter(Boolean))).sort();
  const toolbar =
    '<div class="ctun-toolbar">' +
    '<div class="ctun-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>' +
    '<input type="search" data-ctun-search value="' + esc(ctunSearch) + '" placeholder="' + esc(tr('', 'Search method or family…')) + '" aria-label="' + esc(tr('', 'Search method or family…')) + '"></div>' +
    sel('transport', tr('', 'Transport'), [['', tr('', 'Transport: all')]].concat(transports.map(t => [t, t]))) +
    sel('ipver', tr('', 'IP version'), [['', tr('', 'IP: all')]].concat(ipvers.map(v => [v, ctunIpver(v)]))) +
    sel('port', tr('', 'Port required'), triOpts()) +
    sel('userspace', tr('', 'Userspace'), triOpts()) +
    sel('mikrotik', tr('', 'MikroTik'), triOpts()) +
    '<button type="button" class="eng-act" data-ctun-clear>' + esc(tr('', 'Clear filters')) + '</button>' +
    '</div>';
  body.innerHTML = hero + ctunNoticeLine(repo) + ctunStatsCards(g, repo, methods) + chips + toolbar +
    '<div id="ctunTableWrap"></div>';
  renderCtunTable();
  ctunWirePage();
}
// the catalog table + pagination — re-rendered alone on search/filter/page
// changes so the search box never loses focus mid-typing
function renderCtunTable() {
  const ohTip = tr('', 'Exactly as the quantum-cores manifest publishes it — the upstream defines no unit for this number yet');
  const wrap = $('ctunTableWrap');
  if (!wrap) return;
  const repo = artRepoRow(ctunOpen);
  const methods = ctunMethods(repo) || [];
  const filtered = ctunFiltered(repo);
  const pages = Math.max(1, Math.ceil(filtered.length / ctunPerPage));
  if (ctunPageNo > pages) ctunPageNo = pages;
  if (ctunPageNo < 1) ctunPageNo = 1;
  const a = filtered.length === 0 ? 0 : (ctunPageNo - 1) * ctunPerPage + 1;
  const b = Math.min(filtered.length, ctunPageNo * ctunPerPage);
  let rowHtml = '';
  if (!filtered.length) {
    rowHtml = '<tr><td colspan="11"><div class="ent-empty ent-empty-sm" role="status"><b>' + esc(tr('', 'No methods match your search.')) + '</b>' +
      '<button type="button" class="eng-act" data-ctun-clear>' + esc(tr('', 'Clear filters')) + '</button></div></td></tr>';
  } else {
    rowHtml = filtered.slice((ctunPageNo - 1) * ctunPerPage, ctunPageNo * ctunPerPage).map(x => {
      const m = x.m;
      const nd = ctunNameDesc(m);
      const oh = (m.overhead != null && m.overhead !== '') ? esc(String(m.overhead)) : '—';
      const fam = m.family ? '<span class="ctun-fam" data-no-i18n><bdi dir="ltr">' + esc(String(m.family)) + '</bdi></span>' : '<span class="art-dash">—</span>';
      const num = (m.id != null && m.id !== '') ? esc(String(m.id)) : esc(String(x.i + 1));
      return '<tr>' +
        '<td class="num ctun-cell-id" data-lbl="#">' + num + '</td>' +
        '<td class="ctun-cell-name" data-lbl="' + esc(tr('', 'Method')) + '"><b>' + esc(nd.name) + '</b>' +
        (nd.desc ? '<span class="ctun-desc">' + esc(nd.desc) + '</span>' : '') + '</td>' +
        '<td data-lbl="' + esc(tr('', 'Layer')) + '">' + ctunLayerBadge(m.layer) + '</td>' +
        '<td data-lbl="' + esc(tr('', 'Transport')) + '">' + ctunTextBadge(m.transport) + '</td>' +
        '<td data-lbl="' + esc(tr('', 'IP version')) + '"><bdi dir="ltr">' + esc(ctunIpver(m.ipver)) + '</bdi></td>' +
        '<td class="num" data-lbl="' + esc(tr('', 'Overhead')) + '">' + oh + '</td>' +
        '<td data-lbl="' + esc(tr('', 'Port required')) + '">' + ctunPill(m.needs_port) + '</td>' +
        '<td data-lbl="' + esc(tr('', 'Userspace')) + '">' + ctunPill(m.userspace) + '</td>' +
        '<td data-lbl="' + esc(tr('', 'MikroTik')) + '">' + ctunPill(m.mikrotik) + '</td>' +
        '<td data-lbl="' + esc(tr('', 'Family')) + '">' + fam + '</td>' +
        '<td class="ctun-cell-act"><button type="button" class="ctun-iconbtn" data-ctun-detail="' + esc(String(x.i)) + '" aria-label="' + esc(tr('', 'Details')) + '" title="' + esc(tr('', 'Details')) + '">' + CTUN_ICO_EYE + '</button></td>' +
        '</tr>';
    }).join('');
  }
  const pageBtns = [];
  for (let p = 1; p <= pages; p++) {
    pageBtns.push('<button type="button" class="ctun-pagebtn' + (p === ctunPageNo ? ' on' : '') + '" data-ctun-goto="' + p + '" aria-label="' + esc(tr('', 'Page {n}').replace('{n}', String(p))) + '">' + p + '</button>');
  }
  wrap.innerHTML =
    '<div class="ctun-tblwrap"><table class="ent-tbl ctun-tbl"><thead><tr>' +
    '<th class="num">#</th>' +
    '<th>' + esc(tr('', 'Method')) + '</th>' +
    '<th>' + esc(tr('', 'Layer')) + '</th>' +
    '<th>' + esc(tr('', 'Transport')) + '</th>' +
    '<th>' + esc(tr('', 'IP version')) + '</th>' +
    '<th class="num ctun-th-oh">' + esc(tr('', 'Overhead')) + '<span class="ctun-info" tabindex="0" role="img" aria-label="' + esc(tr('', 'Overhead')) + '" title="' + esc(ohTip) + '">' + CTUN_ICO_INFO + '</span></th>' +
    '<th>' + esc(tr('', 'Port required')) + '</th>' +
    '<th>' + esc(tr('', 'Userspace')) + '</th>' +
    '<th>' + esc(tr('', 'MikroTik')) + '</th>' +
    '<th>' + esc(tr('', 'Family')) + '</th>' +
    '<th>' + esc(tr('', 'Details')) + '</th>' +
    '</tr></thead><tbody>' + rowHtml + '</tbody></table></div>' +
    '<div class="ctun-pager">' +
    '<span class="qs-hint">' + esc(tr('', 'Showing {a}–{b} of {n} methods').replace('{a}', String(a)).replace('{b}', String(b)).replace('{n}', String(filtered.length))) + '</span>' +
    '<span class="u-flex-1"></span>' +
    '<label class="ctun-pplbl">' + esc(tr('', 'Per page')) +
    '<select class="ctun-sel" data-ctun-perpage aria-label="' + esc(tr('', 'Per page')) + '">' +
    [10, 25, 50].map(n => '<option value="' + n + '"' + (ctunPerPage === n ? ' selected' : '') + '>' + n + '</option>').join('') +
    '</select></label>' +
    '<div class="ctun-pagebtns" role="group" aria-label="' + esc(tr('', 'Page')) + '">' + pageBtns.join('') + '</div>' +
    '</div>';
}
// search/filters/pagination are page-local state: the change handlers re-render
// only the table region, so the search box keeps its focus while typing
function ctunWirePage() {
  const page = $('ctunPage');
  if (!page) return;
  const si = page.querySelector('[data-ctun-search]');
  if (si) si.addEventListener('input', function () { ctunSearch = this.value; ctunPageNo = 1; renderCtunTable(); });
  page.querySelectorAll('select[data-ctun-f]').forEach(s => s.addEventListener('change', function () {
    ctunF[this.getAttribute('data-ctun-f') || ''] = this.value;
    ctunPageNo = 1;
    renderCtunTable();
  }));
  const pp = page.querySelector('[data-ctun-perpage]');
  if (pp) pp.addEventListener('change', function () { ctunPerPage = Number(this.value) || 10; ctunPageNo = 1; renderCtunTable(); });
}
// the per-method details panel — every field rides the backend manifest
function ctunDetailBuild() {
  let ov = document.getElementById('ctunDetailModal');
  if (ov) return ov;
  ov = document.createElement('div');
  ov.id = 'ctunDetailModal';
  ov.className = 'ent-modal-ov';
  ov.innerHTML =
    '<div class="ent-modal"><div class="ent-card cores-pick-card ctun-detail-card">' +
    '<div class="art-modal-head"><b id="ctunDTitle"></b><button type="button" class="mtb-toast-x" data-ctun-dclose>×</button></div>' +
    '<div class="art-modal-body" id="ctunDetailBody"></div>' +
    '<div class="art-modal-foot"><span class="art-modal-busy"></span>' +
    '<button type="button" class="quantum-btn quantum-btn-secondary" data-ctun-dclose>' + esc(tr('', 'Close')) + '</button>' +
    '</div></div></div>';
  document.body.appendChild(ov);
  ov.addEventListener('click', e => {
    if (e.target === ov || e.target.closest('[data-ctun-dclose]')) ctunDetailClose();
  });
  return ov;
}
function ctunDetailClose() {
  ctunDetail = null;
  const ov = document.getElementById('ctunDetailModal');
  if (ov && ov.hidden !== true) modalHide(ov);
}
function ctunDetailOpen(m) {
  const ov = ctunDetailBuild();
  const body = $('ctunDetailBody');
  const title = $('ctunDTitle');
  ctunDetail = m || null;
  if (!m) {
    if (title) title.textContent = tr('', 'Method details');
    if (body) body.innerHTML = '<div class="ent-empty ent-empty-sm" role="status"><b>' + esc(tr('', 'Method details unavailable')) + '</b>' +
      '<span>' + esc(tr('', 'This method is not available in the feed yet.')) + '</span></div>';
    modalShow(ov, ctunDetailClose);
    return;
  }
  const nd = ctunNameDesc(m);
  if (title) title.textContent = tr('', 'Method details') + ' — ' + nd.name;
  const row = (k, v) => '<div class="ctun-drow"><span>' + esc(k) + '</span><b>' + v + '</b></div>';
  if (body) body.innerHTML =
    (nd.desc ? '<p class="qs-hint u-m-0">' + esc(nd.desc) + '</p>' : '') +
    row(tr('', 'Method'), esc(nd.name)) +
    row(tr('', 'Layer'), ctunLayerBadge(m.layer)) +
    row(tr('', 'Transport'), ctunTextBadge(m.transport)) +
    row(tr('', 'IP version'), '<bdi dir="ltr">' + esc(ctunIpver(m.ipver)) + '</bdi>') +
    row(tr('', 'Overhead'), (m.overhead != null && m.overhead !== '') ? '<bdi dir="ltr">' + esc(String(m.overhead)) + '</bdi>' : '—') +
    '<p class="qs-hint u-m-0 ctun-oh-note">' + esc(tr('', 'The upstream manifest defines no unit for this number yet.')) + '</p>' +
    row(tr('', 'Port required'), ctunPill(m.needs_port)) +
    row(tr('', 'Userspace'), ctunPill(m.userspace)) +
    row(tr('', 'MikroTik'), ctunPill(m.mikrotik)) +
    row(tr('', 'Family'), m.family ? '<span class="ctun-fam" data-no-i18n><bdi dir="ltr">' + esc(String(m.family)) + '</bdi></span>' : '—');
  modalShow(ov, ctunDetailClose);
}

(function coresWire() {
  const tab = $('tab-cores');
  if (!tab) return;
  tab.addEventListener('click', e => {
    const f = e.target.closest('[data-cores-filter]');
    if (f) { coresFilter = f.getAttribute('data-cores-filter') || 'all'; renderCores(); return; }
    const p = e.target.closest('[data-cores-pick]');
    if (p) { coresPickerOpen(p.getAttribute('data-cores-pick')); return; }
    const u = e.target.closest('[data-cores-update]');
    if (u) { coresUpdateAll(u.getAttribute('data-cores-update')); return; }
    const o = e.target.closest('[data-cores-open]');
    if (o) { ctunPageOpen(o.getAttribute('data-cores-open')); return; }
    if (e.target.closest('[data-cores-pick-go]')) { coresPickInstall(); return; }
    if (e.target.closest('[data-cores-pick-close]')) { const ov = document.getElementById('coresPickModal'); if (ov) ov.hidden = true; }
    if (e.target.closest('[data-ctun-back]')) { ctunPageClose(); return; }
    const chip = e.target.closest('[data-ctun-layer]');
    if (chip) { ctunLayer = chip.getAttribute('data-ctun-layer') || 'all'; ctunPageNo = 1; renderCtunPage(); return; }
    const mg = e.target.closest('[data-ctun-manage]');
    if (mg && ctunOpen) { coresPickerOpen(ctunOpen); return; }
    const det = e.target.closest('[data-ctun-detail]');
    if (det) {
      const repo = artRepoRow(ctunOpen);
      const methods = ctunMethods(repo) || [];
      const idx = Number(det.getAttribute('data-ctun-detail'));
      ctunDetailOpen(methods[idx] || null);
      return;
    }
    if (e.target.closest('[data-ctun-clear]')) {
      ctunSearch = '';
      ctunF = { transport: '', ipver: '', port: '', userspace: '', mikrotik: '' };
      ctunPageNo = 1;
      renderCtunPage();
      return;
    }
    const go = e.target.closest('[data-ctun-goto]');
    if (go) { ctunPageNo = Number(go.getAttribute('data-ctun-goto')) || 1; renderCtunTable(); return; }
    if (e.target.closest('[data-ctun-feed-retry]')) { loadCoresAvailable(true); return; }
  });
  const search = $('engSearch');
  if (search) search.addEventListener('input', function () { coresSearch = this.value; renderCores(); });
  document.querySelectorAll('[data-tab="cores"]').forEach(b => {
    const prev = b.onclick;
    b.onclick = ev => { if (prev) prev.call(b, ev); loadCores(); };
  });
  // nothing loads here: a #t=cores deep link is served by bootRestoreTab →
  // goTab('cores') once the session and the open tab are known
})();
// the topbar breadcrumb back link lives outside the tab section — a document
// handler catches it (and the in-page Back button) wherever they render
document.addEventListener('click', e => {
  const back = e.target.closest && e.target.closest('[data-ctun-back]');
  if (!back) return;
  if (back.tagName === 'A') e.preventDefault();
  ctunPageClose();
});

// ===== Cores artifact store (§2.22) =====================================
// The signed-binary store the agents install from. Sources: the PUBLIC
// quantum-cores repo (GET /api/cores/available + POST .../artifacts with
// source=repo — the panel downloads, re-verifies sha256 + ed25519, stores)
// and the unchanged manual upload (source=upload). Provenance (source) is
// operator-facing; agent behavior is untouched.
let artList = null;
let artLoading = false;
let artError = null;
let coresAvail = null;      // the last /api/cores/available payload
let coresAvailErr = null;   // feed error (payload.cores=null distinguishes unreachable)
let coresAvailBusy = false;
let coresAvailAt = 0;       // the feed's last successful check (unix)
let artEdit = null;         // row being replaced, null = fresh add
let artMode = 'repo';        // 'channel' (signed catalog, where one exists) | 'repo' | 'upload'; artModalOpen picks the first
let artPick = { core: '', version: '', arch: '' };
let artChannelFeed = null;
let artChannelPick = '';
let artBusy = false;
const ART_ICO_REPO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/></svg>';
const ART_ICO_UPL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4"/><path d="M6 10l6-6 6 6"/><path d="M4 20h16"/></svg>';
const ART_ENG_RE = /^[a-z][a-z0-9_-]{0,31}$/;
const ART_VER_RE = /^[0-9A-Za-z][0-9A-Za-z._+-]{0,63}$/;
// Same numeric-aware comparison the engine cards use; calver rows
// (udp2raw-v20230206.0) order correctly without special cases.
function verCmp(a, b) { return String(a || '').localeCompare(String(b || ''), 'en', { numeric: true }); }
function artRepoRow(engine) {
  const key = CORES_ALIAS[engine] || engine;
  const rows = (coresAvail && coresAvail.cores) || [];
  return rows.find(r => (CORES_ALIAS[r.core] || r.core) === key && r.latest_version) || null;
}
// The repo-ahead indicator: repo latest_version strictly newer than the
// stored row's version. Equal/older/unknown → '' (renders as —).
function artRepoNewer(row) {
  const repo = artRepoRow(row.engine);
  if (!repo || !repo.latest_version || !row.version) return '';
  return verCmp(repo.latest_version, row.version) > 0 ? repo.latest_version : '';
}
function artSize(n) {
  if (n == null || isNaN(n) || n <= 0) return '—';
  const mb = n / 1048576;
  return mb >= 1024 ? (Math.round(mb / 102.4) / 10) + ' GB' : mb >= 1 ? (Math.round(mb * 10) / 10) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
}
function artDate(sec) {
  if (!sec) return '—';
  try { return new Date(sec * 1000).toLocaleDateString(currentLang === 'fa' ? 'fa-IR' : undefined, { year: 'numeric', month: 'short', day: 'numeric' }); }
  catch (e) { return '—'; }
}
function artDateISO(iso) {
  if (!iso) return '—';
  const t = Date.parse(iso);
  return isNaN(t) ? '—' : artDate(Math.floor(t / 1000));
}
function artBadge(src) {
  const isRepo = src === 'repo';
  return '<span class="eng-badge ' + (isRepo ? 'eng-badge-repo' : 'eng-badge-upl') + '">' + (isRepo ? ART_ICO_REPO : ART_ICO_UPL) + esc(tr('', isRepo ? 'From repo' : 'Manual upload')) + '</span>';
}
function artRepoChip(newer) {
  if (!newer) return '<span class="art-dash">—</span>';
  return '<span class="eng-repo-chip" title="' + esc(tr('', 'A newer version is available in the repo — add it from the artifact store')) + '">' +
    esc(tr('', 'Newer in repo')) + ' <bdi dir="ltr">v' + esc(newer) + '</bdi></span>';
}
function artRow(a) {
  const disp = CORES_ENGINE_NAME[a.engine] || a.engine || '—';
  return '<tr>' +
    '<td><b>' + esc(disp || '—') + '</b><span class="art-eng-id"><bdi dir="ltr">' + esc(a.engine || '—') + '</bdi></span></td>' +
    '<td><bdi dir="ltr">' + esc(a.version || '—') + '</bdi></td>' +
    '<td><bdi dir="ltr">' + esc((a.goos || '—') + ' · ' + (a.goarch || '—')) + '</bdi></td>' +
    '<td class="num">' + esc(artSize(a.size)) + '</td>' +
    '<td>' + artBadge(a.source) + '</td>' +
    '<td>' + esc(artDate(a.uploaded_at)) + '</td>' +
    '<td>' + artRepoChip(artRepoNewer(a)) + '</td>' +
    '<td class="art-acts">' +
    '<button type="button" class="eng-act" data-art-replace="' + esc(String(a.id)) + '">' + esc(tr('', 'Replace')) + '</button>' +
    '<button type="button" class="eng-act danger" data-art-del="' + esc(String(a.id)) + '">' + esc(tr('', 'Delete')) + '</button>' +
    '</td></tr>';
}
function artSkeleton() {
  const one = '<div class="art-skel-row"><div class="eng-skel-line w40"></div><div class="eng-skel-line w60"></div><div class="eng-skel-line w40"></div></div>';
  return '<div class="art-skel">' + one.repeat(3) + '</div>';
}
function renderArtStore() {
  const list = $('engArtList');
  if (!list) return;
  // repo feed line: checked time + honest error when the feed is unreachable
  const feed = $('engArtFeed');
  if (feed) {
    if (coresAvailBusy) {
      feed.classList.remove('bad');
      feed.innerHTML = '<i class="dot"></i>' + esc(tr('', 'Checking repo…'));
    } else if (coresAvailErr) {
      feed.classList.add('bad');
      feed.innerHTML = '<i class="dot"></i><span title="' + esc(coresAvailErr) + '">' + esc(tr('', 'Repo feed error')) + '</span>';
    } else if (coresAvailAt) {
      feed.classList.remove('bad');
      feed.innerHTML = '<i class="dot"></i>' + esc(tr('', 'Repo checked {d}').replace('{d}', artDate(coresAvailAt)));
    } else {
      feed.classList.remove('bad');
      feed.innerHTML = '<i class="dot"></i>' + esc(tr('', 'Repo not checked yet'));
    }
  }
  if (artLoading) { list.innerHTML = artSkeleton(); return; }
  if (artError) {
    list.innerHTML = '<div class="eng-error"><b>' + esc(tr('', 'Artifact store error')) + '</b><details><summary>' + esc(tr('', 'Details')) + '</summary><pre>' + esc(artError) + '</pre></details>' +
      '<button type="button" class="eng-act" data-art-retry>' + esc(tr('', 'Retry')) + '</button></div>';
    return;
  }
  const rows = artList || [];
  if (!rows.length) {
    list.innerHTML = '<div class="eng-empty"><b>' + esc(tr('', 'No artifacts stored yet.')) + '</b>' +
      '<span class="art-empty-hint">' + esc(tr('', 'Add one from the repo — the panel downloads, verifies and stores the signed release asset.')) + '</span></div>';
    return;
  }
  const keyBad = window.__engKeyCfg === false;
  const keyWarn = keyBad
    ? '<div class="art-keywarn">' + esc(tr('', 'The engine-artifact signing key is not configured — saving artifacts will be refused until it is set (E-ENG-03).')) + '</div>'
    : '';
  list.innerHTML = keyWarn +
    '<div class="art-tblwrap"><table class="ent-tbl art-tbl"><thead><tr>' +
    '<th>' + esc(tr('', 'Core')) + '</th><th>' + esc(tr('', 'Version')) + '</th><th>' + esc(tr('', 'OS · Arch')) + '</th>' +
    '<th class="num">' + esc(tr('', 'Size')) + '</th><th>' + esc(tr('', 'Source')) + '</th><th>' + esc(tr('', 'Uploaded')) + '</th>' +
    '<th>' + esc(tr('', 'Repo')) + '</th><th></th>' +
    '</tr></thead><tbody>' + rows.map(artRow).join('') + '</tbody></table></div>';
}
async function loadArtStore(force) {
  if (!$('engArtList') || artLoading) return;
  if (!force && artList) { renderArtStore(); return; }
  artLoading = true;
  artError = null;
  renderArtStore();
  try {
    const d = await api('/api/ui/engines/artifacts');
    artList = (d && d.artifacts) || [];
  } catch (e) {
    artError = (e && e.message) || String(e);
    artList = null;
  } finally {
    artLoading = false;
    renderArtStore();
  }
}
// The panel reads each core's MANIFEST.json in the BACKGROUND, so the first
// feed answer after a panel start (or after an expired manifest cache) can
// carry methods:null for every core while the catalogs are still on their
// way. That answer used to stick for the whole session: every card read
// "Methods pending" and the drill-down "No method catalog yet" even though a
// read a second later carried the full catalog. A pending answer now re-reads
// itself (bounded, and WITHOUT ?refresh=1 — the backend re-joins methods[]
// from its cache on every request, so the light read is the whole fix).
let coresAvailRetryTimer = 0;
let coresAvailRetryN = 0;
function coresAvailPending() {
  const rows = (coresAvail && coresAvail.cores) || [];
  if (!rows.length) return false;
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    if (r && (!Array.isArray(r.methods) || r.methods.length === 0)) return true;
  }
  return false;
}
function scheduleCoresAvailReread() {
  clearTimeout(coresAvailRetryTimer);
  if (coresAvailRetryN >= 3) return;
  coresAvailRetryTimer = setTimeout(() => {
    if (coresAvailBusy) { scheduleCoresAvailReread(); return; }
    coresAvailRetryN++;
    loadCoresAvailable(false, true);
  }, 2500);
}
async function loadCoresAvailable(force, reread) {
  if (!$('engArtList') || coresAvailBusy) return;
  if (!force && !reread && coresAvail) return;
  coresAvailBusy = true;
  coresAvailErr = null;
  renderArtStore();
  try {
    // the feed itself never errors with the §1 envelope: unreachable comes
    // back as 200 + cores:null + error; only auth/network failures throw
    const d = await api('/api/cores/available' + (force ? '?refresh=1' : ''));
    coresAvail = d && d.cores ? d : null;
    coresAvailErr = (d && d.error) || null;
    coresAvailAt = (d && d.checked_at) || 0;
  } catch (e) {
    coresAvail = null;
    coresAvailErr = (e && e.message) || String(e);
    coresAvailAt = 0;
  } finally {
    coresAvailBusy = false;
    if (coresAvail && !coresAvailErr) {
      if (force) coresAvailRetryN = 0; // an explicit refresh restarts the budget
      if (coresAvailPending()) scheduleCoresAvailReread();
      else coresAvailRetryN = 0;
    }
    renderArtStore();
    if (artMode === 'repo') {
      const picker = document.getElementById('artStoreModal');
      if (picker && !picker.hidden) artModalRepoPane();
    }
    coresMergeFeedGroups();
    renderCores();
  }
}
// Arch auto-pick: prefer the arch the enrolled agents actually report,
// falling back to amd64, then the first listed asset arch.
function artAutoArch(archs) {
  if (!archs || !archs.length) return '';
  const want = {};
  (window.__coresAgents || []).forEach(a => { if (a && a.arch) want[a.arch] = (want[a.arch] || 0) + 1; });
  let best = '', bestN = 0;
  archs.forEach(x => { const n = want[x] || 0; if (n > bestN) { bestN = n; best = x; } });
  if (bestN > 0) return best;
  return archs.includes('amd64') ? 'amd64' : archs[0];
}
function artCoreArchs(core) {
  const repo = artRepoRow(core);
  const archs = [];
  ((repo && repo.assets) || []).forEach(a => {
    if (a && a.os === 'linux' && a.arch && !archs.includes(a.arch)) archs.push(a.arch);
  });
  return archs;
}
function artModalBuild() {
  let ov = document.getElementById('artStoreModal');
  if (ov) return ov;
  ov = document.createElement('div');
  ov.id = 'artStoreModal';
  ov.className = 'ent-modal-ov';
  ov.hidden = true;
  ov.innerHTML =
    '<div class="ent-modal"><div class="ent-card cores-pick-card art-modal">' +
    '<div class="art-modal-head"><b id="artMTitle"></b><button type="button" class="mtb-toast-x" data-art-close>\u00d7</button></div>' +
    '<div class="art-modal-modes">' +
    // The signed-catalog mode is offered only where a catalog exists; there
    // the repo pane is the exact-version legacy, elsewhere it is "From repo".
    (releaseChannels.available
      ? '<button type="button" class="art-mode-btn" data-art-mode="channel">' + ART_ICO_REPO + esc(tr('', 'From repo')) + '</button>' +
        '<button type="button" class="art-mode-btn" data-art-mode="repo">' + esc(tr('', 'Exact version (legacy repo)')) + '</button>'
      : '<button type="button" class="art-mode-btn" data-art-mode="repo">' + ART_ICO_REPO + esc(tr('', 'From repo')) + '</button>') +
    '<button type="button" class="art-mode-btn" data-art-mode="upload">' + ART_ICO_UPL + esc(tr('', 'Manual upload')) + '</button>' +
    '</div>' +
    '<div class="art-modal-body">' +
    '<div id="artPaneChannel">' +
    '<div class="art-field-row"><div class="art-field"><label for="artChannelSel">' + esc(tr('', 'Release channel')) + '</label><select id="artChannelSel">' + releaseChannels.options() + '</select></div>' +
    '<div class="art-field"><label for="artChannelArch">' + esc(tr('', 'Architecture')) + '</label><select id="artChannelArch"><option>amd64</option><option>arm64</option></select></div></div>' +
    '<div class="art-field"><label for="artChannelCore">' + esc(tr('', 'Core')) + '</label><select id="artChannelCore" disabled></select></div>' +
    '<div class="art-sum" id="artChannelTarget" dir="ltr" data-no-i18n hidden></div>' +
    '<p class="qs-hint">' + esc(tr('', 'Stage only; agents will not be updated.')) + '</p>' +
    '<p class="qs-hint" id="artChannelStatus" role="status"></p>' +
    '<button type="button" class="eng-act" id="artChannelCheck">' + esc(tr('', 'Check again')) + '</button>' +
    '</div>' +
    '<div id="artPaneRepo" hidden>' +
    '<div class="art-field"><label for="artCoreSel">' + esc(tr('', 'Core')) + '</label><select id="artCoreSel"></select></div>' +
    '<div class="art-field-row">' +
    '<div class="art-field"><label for="artVerSel">' + esc(tr('', 'Version')) + '</label><select id="artVerSel"></select></div>' +
    '<div class="art-field" id="artVerCustomWrap" hidden><label for="artVerCustom">' + esc(tr('', 'Exact version')) + '</label><input id="artVerCustom" type="text" placeholder="0.61.0" spellcheck="false" autocomplete="off"></div>' +
    '</div>' +
    '<div class="art-field"><span class="art-lbl" id="artArchLbl">' + esc(tr('', 'Architecture')) + '</span><div class="art-chips" id="artArchChips" role="group" aria-labelledby="artArchLbl"></div></div>' +
    '<div class="art-sum" id="artRepoSum"></div>' +
    '<div class="art-feedbox" id="artRepoFeedErr" hidden></div>' +
    '</div>' +
    '<div id="artPaneUpload" hidden>' +
    '<div class="art-field-row">' +
    '<div class="art-field"><label for="artUpEngine">' + esc(tr('', 'Core id')) + '</label><input id="artUpEngine" placeholder="frp" spellcheck="false" autocomplete="off"></div>' +
    '<div class="art-field"><label for="artUpVersion">' + esc(tr('', 'Version')) + '</label><input id="artUpVersion" placeholder="0.61.2" spellcheck="false" autocomplete="off"></div>' +
    '</div>' +
    '<div class="art-field-row">' +
    '<div class="art-field"><label for="artUpArch">' + esc(tr('', 'Architecture')) + '</label><select id="artUpArch"><option>amd64</option><option>arm64</option><option>arm</option><option>386</option></select></div>' +
    '<div class="art-field"><label for="artUpName">' + esc(tr('', 'Download name (optional)')) + '</label><input id="artUpName" spellcheck="false" autocomplete="off"></div>' +
    '</div>' +
    '<div class="art-field"><label for="artUpSig">' + esc(tr('', 'Signature (base64 ed25519)')) + '</label><input id="artUpSig" spellcheck="false" autocomplete="off"></div>' +
    '<div class="art-field"><label for="artUpFile">' + esc(tr('', 'File (.tar.gz)')) + '</label><input id="artUpFile" type="file" accept=".tar.gz"></div>' +
    '</div>' +
    '<div class="art-modal-err" id="artErr" hidden></div>' +
    '</div>' +
    '<div class="art-modal-foot"><span class="art-modal-busy" id="artBusy" hidden></span>' +
    '<button type="button" class="quantum-btn quantum-btn-secondary" data-art-close>' + esc(tr('', 'Cancel')) + '</button>' +
    '<button type="button" class="quantum-btn quantum-btn-primary" id="artGo"></button>' +
    '</div>' +
    '</div></div>';
  document.body.appendChild(ov);
  ov.addEventListener('click', e => {
    if (e.target === ov) { artModalClose(); return; }
    const mode = e.target.closest('[data-art-mode]');
    if (mode) { artModalMode(mode.getAttribute('data-art-mode')); return; }
    if (e.target.closest('[data-art-close]')) { artModalClose(); return; }
    const chip = e.target.closest('[data-art-arch]');
    if (chip) { artPick.arch = chip.getAttribute('data-art-arch') || ''; artModalChips(); artModalSum(); return; }
    const retry = e.target.closest('[data-art-feed-retry]');
    if (retry) { loadCoresAvailable(true); return; }
  });
  $('artChannelSel').onchange = $('artChannelArch').onchange = $('artChannelCheck').onclick = loadArtChannel;
  $('artChannelCore').onchange = function () { artChannelPick = this.value; renderArtChannel(); };
  $('artCoreSel').addEventListener('change', function () {
    artPick.core = this.value || '';
    artPick.version = '';
    artPick.arch = artAutoArch(artCoreArchs(artPick.core));
    artModalVersion();
    artModalChips();
    artModalSum();
  });
  $('artVerSel').addEventListener('change', function () {
    artPick.version = this.value === '__custom__' ? '' : (this.value || '');
    $('artVerCustomWrap').hidden = this.value !== '__custom__';
    if (this.value === '__custom__') $('artVerCustom').focus();
    artModalSum();
  });
  $('artVerCustom').addEventListener('input', function () { artPick.version = this.value.trim(); artModalSum(); });
  $('artGo').addEventListener('click', artModalSubmit);
  return ov;
}
function artModalClose() {
  if (artBusy) return; // never abandon an in-flight verify-then-store request
  artChannelFeed = null;
  modalHide(document.getElementById('artStoreModal'));
}
function artModalErr(msg) {
  const el = $('artErr');
  if (!el) return;
  if (msg) { el.textContent = msg; el.hidden = false; }
  else { el.textContent = ''; el.hidden = true; }
}
function artModalMode(mode) {
  if (artBusy) return;
  const ov = document.getElementById('artStoreModal');
  if (!ov) return;
  artMode = mode;
  artChannelFeed = null;
  ov.querySelectorAll('[data-art-mode]').forEach(b => {
    const on = b.getAttribute('data-art-mode') === artMode;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  $('artPaneChannel').hidden = artMode !== 'channel';
  $('artPaneRepo').hidden = artMode !== 'repo';
  $('artPaneUpload').hidden = artMode !== 'upload';
  $('artGo').disabled = artMode === 'channel';
  $('artGo').textContent = tr('', { channel: 'Stage signed artifact', repo: 'Fetch from repo', upload: 'Upload & verify' }[artMode]);
  $('artMTitle').textContent = artMode === 'channel' ? tr('', 'Stage signed artifact') : artEdit
    ? tr('', 'Replace artifact') + ' — ' + (CORES_ENGINE_NAME[artEdit.engine] || artEdit.engine || '—') +
      (artEdit.version ? ' v' + artEdit.version : '') + (artEdit.goarch ? ' · ' + artEdit.goarch : '')
    : tr('', 'Add artifact');
  artModalErr('');
  if (artMode === 'channel') loadArtChannel();
  if (artMode === 'repo') {
    artModalRepoPane();
    if (!coresAvail && !coresAvailErr && !coresAvailBusy) loadCoresAvailable();
  }
}
async function loadArtChannel() {
  if (artMode !== 'channel' || artBusy) return;
  const channel = $('artChannelSel').value, arch = $('artChannelArch').value;
  const feed = artChannelFeed = { data: null, arch, rows: [], loading: true, message: '', used: false };
  const select = $('artChannelCore');
  select.innerHTML = '<option value="">—</option>';
  renderArtChannel();
  try {
    feed.data = await releaseChannels.get('core', channel, arch);
    feed.rows = feed.data.cores.filter(r => r && typeof r.core === 'string' && ART_ENG_RE.test(r.core) && r.arch === arch);
  } catch (e) { feed.message = e.message; }
  if (artChannelFeed !== feed) return;
  feed.loading = false;
  select.innerHTML = '<option value="">' + esc(tr('', 'Pick a core…')) + '</option>' + feed.rows.map(r =>
    '<option value="' + esc(r.core) + '">' + esc(CORES_ENGINE_NAME[r.core] || r.core) + '</option>').join('');
  select.value = feed.rows.some(r => r.core === artChannelPick) ? artChannelPick : '';
  renderArtChannel();
}
function artStageCandidate(feed) {
  if (!feed || !feed.data || feed.data.channel !== $('artChannelSel').value || feed.arch !== $('artChannelArch').value) return null;
  const row = feed.rows.find(r => r.core === $('artChannelCore').value && r.active_status === 'unknown');
  return row ? releaseChannels.candidate(feed.data, row.candidate, 'core/' + row.core, feed.arch) : null;
}
function renderArtChannel() {
  const feed = artChannelFeed;
  const c = artStageCandidate(feed), hasRows = !!feed?.rows.length;
  const fresh = releaseChannels.fresh(feed?.data);
  const target = $('artChannelTarget');
  target.hidden = !c;
  target.textContent = c ? c.version + ' · ' + c.os + '/' + c.arch + ' · ' + c.name : '';
  $('artChannelCore').disabled = artBusy || !hasRows;
  $('artChannelSel').disabled = $('artChannelArch').disabled = $('artChannelCheck').disabled = artBusy;
  $('artGo').disabled = artBusy || !c || !fresh || !!feed?.used;
  $('artChannelStatus').textContent = feed?.message || (feed?.loading ? tr('', 'Checking…')
    : !feed?.data ? releaseChannels.unavailable() : !fresh ? releaseChannels.stale()
    : !hasRows ? tr('', 'No cores for this channel and architecture.')
    : $('artChannelCore').value && !c ? releaseChannels.missing() : '');
}
async function artStageChannel() {
  const feed = artChannelFeed, c = artStageCandidate(feed);
  if (artBusy || !c || feed.used) return;
  if (!releaseChannels.fresh(feed.data)) { renderArtChannel(); return; }
  const core = $('artChannelCore').value;
  feed.used = artBusy = true;
  feed.message = tr('', 'Downloading and verifying…');
  renderArtChannel();
  try {
    const r = await releaseChannels.post('core', feed.data, c, core);
    if (!r || r.status !== 'staged' || r.active_status !== 'unknown') throw new Error(tr('', 'The server did not confirm staging.'));
    feed.message = tr('', 'Artifact staged; the running version has not been confirmed.');
    loadArtStore(true);
  } catch (e) { feed.message = e.message; }
  finally { artBusy = false; renderArtChannel(); }
}
function artModalVersion() {
  const sel = $('artVerSel');
  if (!sel) return;
  const repo = artRepoRow(artPick.core);
  if (!repo) {
    sel.innerHTML = '<option value="">—</option>';
    sel.disabled = true;
    $('artVerCustomWrap').hidden = true;
    return;
  }
  sel.disabled = false;
  sel.innerHTML = '<option value="' + esc(repo.latest_version) + '"><bdi dir="ltr">v' + esc(repo.latest_version) + '</bdi> · ' + esc(tr('', 'Latest in repo')) + '</option>' +
    '<option value="__custom__">' + esc(tr('', 'Exact version…')) + '</option>';
  if (artPick.version === repo.latest_version || !artPick.version) sel.value = repo.latest_version;
  else { sel.value = '__custom__'; $('artVerCustomWrap').hidden = false; $('artVerCustom').value = artPick.version; }
}
function artModalChips() {
  const host = $('artArchChips');
  if (!host) return;
  const archs = artPick.core ? artCoreArchs(artPick.core) : [];
  if (!artPick.core) {
    host.innerHTML = '<span class="art-chip-none">—</span>';
    return;
  }
  if (!archs.length) {
    host.innerHTML = '<span class="art-chip-none">' + esc(tr('', 'This release lists no linux asset')) + '</span>';
    return;
  }
  host.innerHTML = archs.map(x =>
    '<button type="button" class="art-chip' + (x === artPick.arch ? ' on' : '') + '" data-art-arch="' + esc(x) + '" aria-pressed="' + (x === artPick.arch ? 'true' : 'false') + '"><bdi dir="ltr">' + esc(x) + '</bdi></button>'
  ).join('');
}
function artModalSum() {
  const host = $('artRepoSum');
  if (!host) return;
  const repo = artRepoRow(artPick.core);
  if (!repo) { host.innerHTML = ''; return; }
  const custom = artPick.version && artPick.version !== repo.latest_version;
  const tag = custom ? repo.core + '-v' + artPick.version : repo.latest_tag;
  const asset = repo.core + '-linux-' + (artPick.arch || '—') + '.tar.gz';
  const listed = custom ? null : (((repo.assets || []).find(a => a && a.name === asset)) || null);
  const row = (k, v, mono) => '<div class="art-sum-row"><span>' + esc(k) + '</span><b' + (mono ? ' class="u-mono"><bdi dir="ltr">' + esc(v) + '</bdi></b' : '>' + esc(v) + '</b') + '></div>';
  host.innerHTML =
    row(tr('', 'Release tag'), tag, true) +
    row(tr('', 'Asset'), asset, true) +
    row(tr('', 'Size'), listed ? artSize(listed.size) : '—', false) +
    row(tr('', 'Published'), custom ? '—' : artDateISO(repo.published_at), false);
}
async function artModalOpen(editRow) {
  if (artBusy) return;
  // The signed-catalog pane exists only on a server that publishes a catalog.
  const catalog = await releaseChannels.detect();
  if (artBusy) return;
  const ov = artModalBuild();
  artEdit = editRow || null;
  $('artBusy').hidden = true;
  artPick = { core: artEdit?.engine || '', version: artEdit?.version || '', arch: '' };
  artChannelPick = CORES_ALIAS[artPick.core] || artPick.core;
  $('artChannelSel').value = 'stable';
  $('artChannelArch').value = releaseChannels.arch(artEdit?.goarch) ? artEdit.goarch : artAutoArch(['amd64', 'arm64']);
  // A manual-upload row keeps its old form; a repo row enters signed staging
  // where a catalog exists and stays on the repo pane otherwise.
  const manual = artEdit && artEdit.source !== 'repo';
  if (manual) {
    $('artUpEngine').value = artEdit.engine || '';
    $('artUpVersion').value = artEdit.version || '';
    $('artUpArch').value = artEdit.goarch || 'amd64';
    $('artUpName').value = artEdit.artifact || '';
    $('artUpSig').value = artEdit.signature || '';
    $('artUpFile').value = '';
  }
  artModalMode(manual ? 'upload' : catalog ? 'channel' : 'repo');
  modalShow(ov, artModalClose);
}
// (Re)fills the repo pane from the current feed data — including the honest
// empty/error state when the feed is null or unreachable.
function artModalRepoPane() {
  const sel = $('artCoreSel');
  const feedErr = $('artRepoFeedErr');
  const rows = (coresAvail && coresAvail.cores) || [];
  if (coresAvailErr && !rows.length) {
    feedErr.hidden = false;
    feedErr.innerHTML = '<b>' + esc(tr('', 'The repo feed is unreachable')) + '</b><span>' + esc(coresAvailErr) + '</span>' +
      '<button type="button" class="eng-act" data-art-feed-retry>' + esc(tr('', 'Retry')) + '</button>';
    sel.innerHTML = '<option value="">—</option>';
    sel.disabled = true;
    artModalVersion();
    artModalChips();
    $('artRepoSum').innerHTML = '';
    return;
  }
  feedErr.hidden = true;
  feedErr.innerHTML = '';
  if (!rows.length) {
    sel.innerHTML = '<option value="">' + esc(tr('', 'No cores in the repo yet')) + '</option>';
    sel.disabled = true;
    artModalVersion();
    artModalChips();
    $('artRepoSum').innerHTML = '';
    return;
  }
  sel.disabled = false;
  const names = rows.slice().sort((x, y) => (CORES_ENGINE_NAME[x.core] || x.core).localeCompare(CORES_ENGINE_NAME[y.core] || y.core));
  sel.innerHTML = '<option value="">' + esc(tr('', 'Pick a core…')) + '</option>' +
    names.map(r => '<option value="' + esc(r.core) + '">' + esc(CORES_ENGINE_NAME[r.core] || r.core) + ' <bdi dir="ltr">v' + esc(r.latest_version || '—') + '</bdi></option>').join('');
  sel.value = artPick.core && names.some(r => r.core === artPick.core) ? artPick.core : '';
  artPick.core = sel.value;
  if (!artPick.version) artPick.version = '';
  artPick.arch = artPick.arch || artAutoArch(artCoreArchs(artPick.core));
  artModalVersion();
  artModalChips();
  artModalSum();
}
async function artModalSubmit() {
  if (artBusy) return;
  if (artMode === 'channel') return artStageChannel();
  artModalErr('');
  const fd = new FormData();
  let label = '';
  if (artMode === 'repo') {
    if (!artPick.core) return artModalErr(tr('', 'Pick a core first'));
    if (!artPick.arch) return artModalErr(tr('', 'Pick an architecture'));
    if (artPick.version && !ART_VER_RE.test(artPick.version)) return artModalErr(tr('', 'Invalid version tag'));
    fd.append('source', 'repo');
    fd.append('engine', artPick.core);
    // empty version = the core's latest release tag (the backend resolves it)
    if (artPick.version) fd.append('version', artPick.version);
    fd.append('goos', 'linux');
    fd.append('goarch', artPick.arch);
    label = tr('', 'Downloading and verifying…');
  } else {
    const engine = $('artUpEngine').value.trim();
    const version = $('artUpVersion').value.trim();
    const goarch = $('artUpArch').value;
    const name = $('artUpName').value.trim();
    const sig = $('artUpSig').value.trim();
    const file = $('artUpFile').files && $('artUpFile').files[0];
    if (!ART_ENG_RE.test(engine)) return artModalErr(tr('', 'Invalid core id (lowercase letters, digits, -, _; starts with a letter)'));
    if (!version || !ART_VER_RE.test(version)) return artModalErr(tr('', 'Invalid version tag'));
    if (!sig) return artModalErr(tr('', 'The signature is required for manual uploads'));
    if (!file) return artModalErr(tr('', 'Pick the artifact file'));
    fd.append('source', 'upload');
    fd.append('engine', engine);
    fd.append('version', version);
    fd.append('goos', 'linux');
    fd.append('goarch', goarch);
    if (name) fd.append('name', name);
    fd.append('signature', sig);
    fd.append('file', file);
    label = tr('', 'Uploading and verifying…');
  }
  artBusy = true;
  const go = $('artGo'), busy = $('artBusy');
  go.disabled = true;
  busy.hidden = false;
  busy.textContent = label + ' ' + tr('', 'sha256 + ed25519 are verified before anything is stored');
  try {
    const d = await apiForm('/api/ui/engines/artifacts', fd);
    artBusy = false;
    busy.hidden = true;
    go.disabled = false;
    modalHide(document.getElementById('artStoreModal'));
    const saved = (d && d.artifact) || String((d && d.id) || '');
    toastOk(tr('', 'Artifact store'), tr('', 'Artifact saved: {name}').replace('{name}', String(saved || '')) +
      (d && d.tag ? ' (' + d.tag + ')' : ''));
    loadArtStore(true);
    loadCores(true);
    // replacing: offer to retire the old row now — agents may still be
    // downloading it, so the removal stays an explicit operator decision
    if (artEdit) {
      const old = artEdit;
      artEdit = null;
      const okDel = await entConfirm(
        tr('', 'Remove the replaced artifact?'),
        (CORES_ENGINE_NAME[old.engine] || old.engine || '') + (old.version ? ' v' + old.version : '') +
        (old.goarch ? ' · ' + old.goarch : '') + ' — ' + (old.artifact || ''),
        tr('', 'Remove'));
      if (okDel) artDeleteRow(old);
    }
  } catch (e) {
    artBusy = false;
    busy.hidden = true;
    go.disabled = false;
    artModalErr((e && e.message) || String(e));
  }
}
async function artDeleteRow(row) {
  try {
    await api('/api/mesh/engines/artifacts/' + encodeURIComponent(String(row.id)), null, 'DELETE');
    toastOk(tr('', 'Artifact store'), tr('', 'Artifact removed: {name}').replace('{name}', String(row.artifact || row.id)));
  } catch (e) {
    toastErr(tr('', 'Artifact store'), (e && e.message) || String(e));
  }
  loadArtStore(true);
  loadCores(true);
}
async function artDeleteClick(id) {
  const row = (artList || []).find(x => String(x.id) === String(id));
  if (!row) return;
  const ok = await entConfirm(
    tr('', 'Delete artifact {name}?').replace('{name}', String(row.artifact || row.id)),
    tr('', 'Agents still downloading this artifact will fail their integrity pin.'),
    tr('', 'Delete'));
  if (ok) artDeleteRow(row);
}
async function apiForm(path, fd) {
  // multipart twin of api(): same CSRF + §1 error-envelope handling, no JSON body
  const headers = { 'X-CSRF-Token': getCSRFToken() };
  if (Date.now() - userActiveAt < 30000) headers['X-User-Active'] = '1';
  const r = await fetch(at(path), { method: 'POST', headers, body: fd });
  if (r.status === 401 && !path.endsWith('/api/login')) { showLogin(); throw new Error('session expired'); }
  if (!r.ok) {
    const txt = await r.text();
    let msg = txt || r.statusText;
    try {
      const j = JSON.parse(txt);
      if (j && j.error_code) msg = '[' + j.error_code + '] ' + (j.error || r.statusText) + (j.hint ? '\n\u21aa ' + j.hint : '');
    } catch (err) { /* raw text already carried */ }
    throw new Error(msg);
  }
  const data = await r.json();
  if (data && data.csrf_token) setCSRFToken(data.csrf_token);
  return data;
}
(function artStoreWire() {
  const add = $('engArtAdd');
  if (add) add.addEventListener('click', () => artModalOpen(null));
  const ref = $('engArtRefresh');
  if (ref) ref.addEventListener('click', () => { loadArtStore(true); loadCoresAvailable(true); });
  const card = $('engArtCard');
  if (card) card.addEventListener('click', e => {
    const rep = e.target.closest('[data-art-replace]');
    if (rep) {
      const row = (artList || []).find(x => String(x.id) === rep.getAttribute('data-art-replace'));
      if (row) artModalOpen(row);
      return;
    }
    const del = e.target.closest('[data-art-del]');
    if (del) { artDeleteClick(del.getAttribute('data-art-del')); return; }
    if (e.target.closest('[data-art-retry]')) loadArtStore(true);
  });
  document.querySelectorAll('[data-tab="cores"]').forEach(b => b.addEventListener('click', () => { loadArtStore(); loadCoresAvailable(); }));
  if ((location.hash || '').indexOf('#t=cores') === 0) { loadArtStore(); loadCoresAvailable(); }
})();

// ===== Overnight methods checker (ui/ux-1, §2.23-family) =================
// The completeness program's read surface: per SOURCE project, the tunnel
// methods the overnight runs found upstream vs the ones added to the cores
// manifests, with the missing list. Data source: GET /api/overnight/checker
// (documented shape — the backend lands it in parallel):
//   {projects:[{name, methods_found, methods_added, missing:[...], status}]}
// null counts render "—" (unknown is not zero); until the endpoint goes
// live the panel shows the honest "checker not live yet" state.
let chkData = null;           // the last checker payload {projects:[…]}
let chkBusy = false;
let chkErr = null;            // { notlive: bool, msg: string } | null
function chkNotLiveErr(e) {
  // the endpoint is not deployed yet: the mux's plain-text 404 for
  // unclaimed paths, or a §1-envelope 404/501 once it routes
  if (e && (e.status === 404 || e.status === 501)) return true;
  return /\b(not found|404|501)\b/i.test((e && e.message) || '');
}
async function loadChecker(force) {
  const body = $('chkBody');
  if (!body || chkBusy) return;
  if (!force && (chkData || chkErr)) { renderChecker(); return; }
  chkBusy = true;
  chkErr = null;
  renderChecker();
  try {
    const d = await api('/api/overnight/checker');
    if (d && Array.isArray(d.projects)) chkData = d;
    else chkErr = { notlive: false, msg: tr('', 'The checker answered no project list') };
  } catch (e) {
    chkData = null;
    chkErr = { notlive: chkNotLiveErr(e), msg: (e && e.message) || String(e) };
  } finally {
    chkBusy = false;
    renderChecker();
  }
}
function chkSum(projects) {
  // honest totals: sums run over numeric values only; an all-null column
  // never masquerades as a zero
  let found = 0, added = 0, anyF = false, anyA = false;
  projects.forEach(p => {
    if (typeof p.methods_found === 'number') { found += p.methods_found; anyF = true; }
    if (typeof p.methods_added === 'number') { added += p.methods_added; anyA = true; }
  });
  return {
    found: anyF ? String(found) : null,
    added: anyA ? String(added) : null,
  };
}
function chkMissingCell(missing) {
  if (!Array.isArray(missing)) return '<span class="art-dash">—</span>';
  if (!missing.length) return '<span class="chk-none">0</span>';
  const items = missing.map(m => '<li><bdi dir="ltr">' + esc(String(m == null ? '' : m)) + '</bdi></li>').join('');
  return '<details class="chk-missing"><summary>' + esc(tr('', '{n} missing').replace('{n}', String(missing.length))) + '</summary><ul>' + items + '</ul></details>';
}
// The §2.24 ctunnel three-way machine-check block, verbatim passthrough
// from the endpoint: upstream catalog vs cores manifest vs agent driver —
// three source counts + the match verdict + the named mismatches. Fields
// stay honest (null/absent = —, never invented).
function chkThreeWay(tc) {
  if (!tc || typeof tc !== 'object') return '';
  const src = (lbl, s) => {
    const o = (s && typeof s === 'object') ? s : null;
    const m = o && typeof o.methods === 'number' ? String(o.methods) : null;
    const sv = o && o.source ? String(o.source) : '';
    return '<span class="chk-tw-bit" data-chk-tw="' + esc(lbl) + '"><i>' + esc(lbl) + '</i>' +
      (m ? ' <b><bdi dir="ltr">' + esc(m) + '</bdi></b>' : ' <b class="art-dash">—</b>') +
      (sv ? ' <span class="chk-tw-src" title="' + esc(sv) + '"><bdi dir="ltr">' + esc(sv) + '</bdi></span>' : '') +
      '</span>';
  };
  const match = tc.three_way_match;
  const mBad = match === true
    ? '<span class="chk-tw-match ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>' + esc(tr('', 'Three-way match')) + '</span>'
    : match === false
      ? '<span class="chk-tw-match bad">' + esc(tr('', 'Mismatch')) + '</span>'
      : '<span class="art-dash">—</span>';
  const mm = Array.isArray(tc.mismatches) && tc.mismatches.length
    ? '<details class="chk-missing chk-tw-mm"><summary>' + esc(tr('', '{n} mismatches').replace('{n}', String(tc.mismatches.length))) + '</summary><ul>' +
      tc.mismatches.map(x => '<li><bdi dir="ltr">' + esc(String(x == null ? '' : x)) + '</bdi></li>').join('') + '</ul></details>'
    : '';
  return '<div class="chk-tew-way" data-chk-tew>' +
    '<span class="chk-tew-t">' + esc(tr('', 'C-Tunnel three-way check')) + '</span>' +
    src(tr('', 'Upstream catalog'), tc.upstream_catalog) +
    src(tr('', 'Cores manifest'), tc.cores_manifest) +
    src(tr('', 'Agent driver'), tc.agent_driver) +
    mBad + mm + '</div>';
}
function chkStatusBadge(status) {
  const s = status == null ? '' : String(status);
  if (!s) return '<span class="art-dash">—</span>';
  return '<span class="ctun-tb chk-status"><bdi dir="ltr">' + esc(s) + '</bdi></span>';
}
function chkNumCell(v) {
  if (typeof v !== 'number') return '<span class="art-dash">—</span>';
  return '<bdi dir="ltr">' + esc(String(v)) + '</bdi>';
}
function renderChecker() {
  const body = $('chkBody'), feed = $('chkFeed');
  if (!body) return;
  if (feed) {
    if (chkBusy) feed.innerHTML = '<i class="dot"></i>' + esc(tr('', 'Checking…'));
    else if (chkErr && chkErr.notlive) feed.innerHTML = '<i class="dot"></i>' + esc(tr('', 'Not live yet'));
    else if (chkErr) { feed.classList.add('bad'); feed.innerHTML = '<i class="dot"></i>' + esc(tr('', 'Checker error')); }
    else if (chkData) { feed.classList.remove('bad'); feed.innerHTML = '<i class="dot"></i>' + esc(tr('', '{n} source projects').replace('{n}', String(chkData.projects.length))); }
    else feed.innerHTML = '';
  }
  if (chkBusy) {
    body.innerHTML = '<div class="art-skel">' + ('<div class="art-skel-row"><div class="eng-skel-line w40"></div><div class="eng-skel-line w20"></div><div class="eng-skel-line w30"></div></div>').repeat(3) + '</div>';
    return;
  }
  if (chkErr && chkErr.notlive) {
    body.innerHTML = '<div class="ent-empty" role="status">' +
      '<span class="ent-empty-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 15.5h.01"/></svg></span>' +
      '<b>' + esc(tr('', 'Checker not live yet')) + '</b>' +
      '<span>' + esc(tr('', 'The backend has not published GET /api/overnight/checker yet — this view fills in as soon as the endpoint lands.')) + '</span>' +
      '<button type="button" class="eng-act" data-chk-retry>' + esc(tr('', 'Retry')) + '</button></div>';
    return;
  }
  if (chkErr) {
    body.innerHTML = '<div class="eng-error"><b>' + esc(tr('', 'Checker error')) + '</b><details><summary>' + esc(tr('', 'Details')) + '</summary><pre>' + esc(chkErr.msg) + '</pre></details>' +
      '<button type="button" class="eng-act" data-chk-retry>' + esc(tr('', 'Retry')) + '</button></div>';
    return;
  }
  if (!chkData) return;
  const projects = chkData.projects;
  if (!projects.length) {
    body.innerHTML = '<div class="eng-empty"><b>' + esc(tr('', 'The checker lists no projects yet.')) + '</b></div>';
    return;
  }
  const sum = chkSum(projects);
  // §2.24: generated == "" is the endpoint's own "no checker data yet"
  // marker — an empty string renders nothing, never a fake date
  const gen = chkData && typeof chkData.generated === 'string' && chkData.generated
    ? '<span class="chk-sum-bit chk-gen">' + esc(tr('', 'Generated')) + ': <b><bdi dir="ltr">' + esc(chkData.generated) + '</bdi></b></span>'
    : '';
  const tew = chkThreeWay(chkData && chkData.ctunnel_check);
  const sumLine =
    '<div class="chk-sum">' +
    '<span class="chk-sum-bit"><b>' + esc(String(projects.length)) + '</b> ' + esc(tr('', 'source projects')) + '</span>' +
    '<span class="chk-sum-bit">' + esc(tr('', 'Methods found')) + ': <b>' + (sum.found == null ? '—' : '<bdi dir="ltr">' + esc(sum.found) + '</bdi>') + '</b></span>' +
    '<span class="chk-sum-bit">' + esc(tr('', 'Methods added')) + ': <b>' + (sum.added == null ? '—' : '<bdi dir="ltr">' + esc(sum.added) + '</bdi>') + '</b></span>' +
    gen + '</div>' + tew;
  const rows = projects.map(p => {
    const name = p && p.name != null ? String(p.name) : '—';
    return '<tr>' +
      '<td class="chk-cell-name" data-lbl="' + esc(tr('', 'Project')) + '"><b><bdi dir="ltr">' + esc(name) + '</bdi></b></td>' +
      '<td class="num" data-lbl="' + esc(tr('', 'Methods found')) + '">' + chkNumCell(p && p.methods_found) + '</td>' +
      '<td class="num" data-lbl="' + esc(tr('', 'Methods added')) + '">' + chkNumCell(p && p.methods_added) + '</td>' +
      '<td data-lbl="' + esc(tr('', 'Status')) + '">' + chkStatusBadge(p && p.status) + '</td>' +
      '<td data-lbl="' + esc(tr('', 'Missing methods')) + '">' + chkMissingCell(p && p.missing) + '</td>' +
      '</tr>';
  }).join('');
  body.innerHTML = sumLine +
    '<div class="ctun-tblwrap chk-tblwrap"><table class="ent-tbl ctun-tbl chk-tbl"><thead><tr>' +
    '<th>' + esc(tr('', 'Project')) + '</th>' +
    '<th class="num">' + esc(tr('', 'Methods found')) + '</th>' +
    '<th class="num">' + esc(tr('', 'Methods added')) + '</th>' +
    '<th>' + esc(tr('', 'Status')) + '</th>' +
    '<th>' + esc(tr('', 'Missing methods')) + '</th>' +
    '</tr></thead><tbody>' + rows + '</tbody></table></div>';
}
(function chkWire() {
  const ref = $('chkRefresh');
  if (ref) ref.addEventListener('click', () => loadChecker(true));
  const card = $('chkCard');
  if (card) card.addEventListener('click', e => {
    if (e.target.closest('[data-chk-retry]')) { loadChecker(true); return; }
    // native <details> toggles the missing list — nothing to wire
  });
  document.querySelectorAll('[data-tab="cores"]').forEach(b => b.addEventListener('click', () => loadChecker()));
  if ((location.hash || '').indexOf('#t=cores') === 0) loadChecker();
})();


