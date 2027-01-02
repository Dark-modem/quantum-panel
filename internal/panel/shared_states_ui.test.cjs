'use strict';
// Shared button/form state contracts (gap review G9/G11).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = (name) => fs.readFileSync(path.join(__dirname, name), 'utf8');
const app = read('app.js'), css = read('enterprise.css');

test('button disabled state uses token opacity and not-allowed cursor', () => {
  assert.match(css, /\.quantum-btn:disabled, \.quantum-btn\[aria-disabled="true"\] \{ opacity:var\(--ctl-disabled-opacity\); cursor:not-allowed; \}/);
});

test('button loading state is a 16px spinner with aria-busy and fixed width', () => {
  assert.match(css, /\.quantum-btn\[aria-busy="true"\]::before \{[^}]*width:16px; height:16px;/);
  // P0 unification: exactly one setBtnLoading definition, and it is the
  // live one every caller uses (spinner + label, aria-busy set/removed,
  // original content restored). A second definition would silently win.
  assert.equal((app.match(/function setBtnLoading\(/g) || []).length, 1, 'single setBtnLoading definition');
  assert.match(app, /function setBtnLoading\(btn, isLoading, loadingText\)/);
  assert.match(app, /btn\.disabled = true;\s+btn\.setAttribute\('aria-busy', 'true'\);/);
  assert.match(app, /btn\.disabled = false;\s+btn\.removeAttribute\('aria-busy'\);/);
  assert.match(app, /btn\.innerHTML = btn\.dataset\.origHtml;/);
});

test('entConfirm initial focus is Cancel, never the danger button', () => {
  const view = app.slice(app.indexOf('function entConfirm('), app.indexOf('function renameLink('));
  assert.match(view, /\$\('entModalNo'\)\.focus\(\);/);
  assert.doesNotMatch(view, /\$\('entModalYes'\)\.focus\(\);/);
});

// TW-FRONTEND1-33: executable regression tests. Each test extracts the
// live-path source from app.js and runs it in a VM against a fake DOM, so a
// behaviour regression fails even if the source text still looks right.
const vm = require('node:vm');
function liveSlice(startMarker, endMarker) {
  const start = app.indexOf(startMarker);
  const end = app.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, 'live source anchors: ' + startMarker);
  return app.slice(start, end);
}
function fakeEl(id) {
  const el = { id, hidden: true, disabled: false, textContent: '', innerHTML: '',
    dataset: {}, offsetParent: {}, onclick: null, _attrs: {},
    classList: { _s: new Set(), add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); },
      contains(c) { return this._s.has(c); } },
    setAttribute(k, v) { this._attrs[k] = v; },
    removeAttribute(k) { delete this._attrs[k]; },
    focus() { fakeEl.doc.activeElement = this; } };
  return el;
}

test('entConfirm live path: Cancel focus, Escape/overlay resolve false, focus returns (TW-FRONTEND1-33)', async () => {
  const els = {};
  for (const id of ['entModal', 'entModalTitle', 'entModalBody', 'entModalYes', 'entModalNo', 'entModalX']) els[id] = fakeEl(id);
  const opener = fakeEl('opener');
  const doc = { activeElement: opener, _key: null,
    addEventListener(type, fn) { if (type === 'keydown') this._key = fn; },
    removeEventListener(type, fn) { if (type === 'keydown' && this._key === fn) this._key = null; },
    contains: () => true };
  fakeEl.doc = doc;
  els.entModal.contains = el => [els.entModalX, els.entModalNo, els.entModalYes].includes(el);
  els.entModal.querySelectorAll = () => [els.entModalX, els.entModalNo, els.entModalYes];
  const sandbox = vm.createContext({ document: doc, $: id => els[id], console });
  vm.runInContext(liveSlice('function trapModal(', '// Show/hide'), sandbox);
  vm.runInContext(liveSlice('let _entModalCleanup', '// renameLink'), sandbox);

  // Escape: initial focus is Cancel (never the danger button), resolves
  // false, modal hides and focus returns to the opener.
  let p = sandbox.entConfirm('Delete?', 'Sure?', 'Delete');
  assert.equal(els.entModal.hidden, false, 'modal shown');
  assert.equal(doc.activeElement, els.entModalNo, 'Cancel focused first');
  assert.equal(els.entModalYes.textContent, 'Delete', 'danger label set');
  doc._key({ key: 'Escape', preventDefault() {}, stopPropagation() {} });
  assert.equal(await p, false, 'Escape resolves false');
  assert.equal(els.entModal.hidden, true, 'modal hidden after Escape');
  assert.equal(doc.activeElement, opener, 'focus returns to opener');
  assert.equal(doc._key, null, 'keydown trap released');

  // Tab trap wraps both ways inside the modal.
  p = sandbox.entConfirm('Delete?', 'Sure?', 'Delete');
  els.entModalYes.focus();
  doc._key({ key: 'Tab', shiftKey: false, preventDefault() {}, stopPropagation() {} });
  assert.equal(doc.activeElement, els.entModalX, 'Tab on last wraps to first');
  doc._key({ key: 'Tab', shiftKey: true, preventDefault() {}, stopPropagation() {} });
  assert.equal(doc.activeElement, els.entModalYes, 'Shift+Tab on first wraps to last');
  // Overlay click resolves false.
  els.entModal.onclick({ target: els.entModal });
  assert.equal(await p, false, 'overlay click resolves false');

  // Yes resolves true; No resolves false.
  p = sandbox.entConfirm('Delete?', 'Sure?', 'Delete');
  els.entModalYes.onclick();
  assert.equal(await p, true, 'Yes resolves true');
  p = sandbox.entConfirm('Delete?', 'Sure?', 'Delete');
  els.entModalNo.onclick();
  assert.equal(await p, false, 'Cancel resolves false');
});

test('setBtnLoading live path: unique definition, busy state, original restored (TW-FRONTEND1-33)', () => {
  const mesh = read('meshtabs.js');
  assert.equal(((app + mesh).match(/function setBtnLoading\(/g) || []).length, 1,
    'exactly one setBtnLoading across app.js+meshtabs.js');
  const sandbox = vm.createContext({ console });
  vm.runInContext(liveSlice('function setBtnLoading(', 'function peerAct('), sandbox);
  const btn = fakeEl('btn'); btn.innerHTML = 'Save';
  sandbox.setBtnLoading(btn, true, 'Saving…');
  assert.equal(btn.disabled, true, 'disabled while loading');
  assert.equal(btn._attrs['aria-busy'], 'true', 'aria-busy set');
  assert.ok(btn.classList.contains('is-loading'), 'is-loading class');
  assert.match(btn.innerHTML, /ent-spinner/, 'spinner shown');
  assert.match(btn.innerHTML, /Saving…/, 'loading label shown');
  // A second loading call must not overwrite the saved original content.
  sandbox.setBtnLoading(btn, true, 'Still saving…');
  sandbox.setBtnLoading(btn, false);
  assert.equal(btn.disabled, false, 're-enabled after loading');
  assert.equal(btn._attrs['aria-busy'], undefined, 'aria-busy removed');
  assert.ok(!btn.classList.contains('is-loading'), 'is-loading removed');
  assert.equal(btn.innerHTML, 'Save', 'original content restored exactly');
  assert.equal(btn.dataset.origHtml, undefined, 'saved original cleared');
  sandbox.setBtnLoading(null, true); // null button is a no-op, never throws
});

test('drawer live path: open focuses close, Escape closes, focus returns to row (TW-FRONTEND1-33)', () => {
  const row = fakeEl('row'), closeBtn = fakeEl('close'), drawer = fakeEl('drawer');
  drawer.querySelector = sel => sel === '[data-drawer-close]' ? closeBtn : null;
  const doc = { activeElement: row, _key: null,
    addEventListener(type, fn) { if (type === 'keydown') this._key = fn; },
    querySelectorAll: sel => sel.includes('.ent-drawer-ov') && !drawer.hidden ? [drawer] : [] };
  fakeEl.doc = doc;
  const sandbox = vm.createContext({ document: doc, console });
  const src = liveSlice('let _drawerReturn', "document.addEventListener('keydown'");
  const escLine = app.slice(app.indexOf("document.addEventListener('keydown'", app.indexOf('let _drawerReturn')));
  vm.runInContext(src + escLine.slice(0, escLine.indexOf('\n')), sandbox);

  sandbox.openDrawer(drawer);
  assert.equal(drawer.hidden, false, 'drawer shown');
  assert.equal(doc.activeElement, closeBtn, 'focus moves to close button');
  doc._key({ key: 'Escape' });
  assert.equal(drawer.hidden, true, 'Escape closes the drawer');
  assert.equal(doc.activeElement, row, 'focus returns to the opener row');
  // Non-Escape keys and re-open/close keep the same contract.
  sandbox.openDrawer(drawer);
  doc._key({ key: 'Tab' });
  assert.equal(drawer.hidden, false, 'Tab does not close the drawer');
  sandbox.closeDrawer(drawer);
  assert.equal(drawer.hidden, true, 'closeDrawer hides');
  assert.equal(doc.activeElement, row, 'focus returns again');
});

test('form error wiring sets aria-invalid and aria-describedby', () => {
  assert.match(app, /function setFieldError\(input, msg\)/);
  assert.match(app, /input\.setAttribute\('aria-invalid', 'true'\);/);
  assert.match(app, /input\.setAttribute\('aria-describedby', id\);/);
  assert.match(app, /input\.removeAttribute\('aria-invalid'\); input\.removeAttribute\('aria-describedby'\);/);
  assert.match(css, /\.quantum-input\[aria-invalid="true"\][^}]*border-color:var\(--er\);/);
  assert.match(css, /\.qs-error \{[^}]*font-size:12px; color:var\(--er\);/);
});

test('SC9 single copy registry holds exactly 69 state keys', () => {
  const keys = [...app.matchAll(/"(state\.[a-z_.]+)": "[^"]+"/g)].map(m => m[1]);
  assert.equal(keys.length, 69, 'denominator is 69 state.* keys');
  assert.equal(new Set(keys).size, 69, 'no duplicate or synonym key');
  for (const section of ['shared', 'dashboard', 'agents', 'topologies', 'tunnels', 'cores', 'benchmark']) {
    assert.ok(keys.some(k => k.startsWith('state.' + section + '.')), section + ' keys present');
  }
  assert.match(app, /function stateCopy\(key\)/);
  assert.match(app, /'state\.dashboard\.error'/);
  assert.match(app, /copyKey: 'state\.dashboard\.empty'/);
});

test('SC9 Frontend Developer #1 share: shared+dashboard+agents 27/69 wired', () => {
  const mesh = read('meshtabs.js');
  const registry = [...app.matchAll(/"(state\.[a-z_.]+)": "[^"]+"/g)].map(m => m[1]);
  const mine = registry.filter(k => /^state\.(shared|dashboard|agents)\./.test(k));
  assert.equal(registry.length, 69, 'denominator stays 69');
  assert.equal(mine.length, 27, 'shared 10 + dashboard 8 + agents 9');
  // A bare copyKey prefix (state.dashboard.empty) wires its .title and
  // .description through stateEmpty/stateError/entError; a full key wires
  // itself. Registry definitions themselves do not count as wiring.
  const src = (app + '\n' + mesh).replace(/"state\.[a-z_.]+": "[^"]+"/g, '');
  const wired = new Set();
  for (const m of src.matchAll(/'(state\.[a-z_.]+)'/g)) {
    wired.add(m[1]);
    wired.add(m[1] + '.title');
    wired.add(m[1] + '.description');
  }
  for (const key of mine) assert.ok(wired.has(key), key + ' wired in app.js/meshtabs.js');
  const rest = registry.filter(k => !mine.includes(k));
  assert.equal(rest.length, 42, 'topologies/tunnels/cores/benchmark remain Frontend #2 share');
  // Every registry string must have its Persian in the one FA system,
  // otherwise stateCopy silently falls back to English in fa mode.
  const fa = read('i18n-fa.js');
  for (const m of app.matchAll(/"(state\.[a-z_.]+)": "([^"]+)"/g)) {
    assert.ok(fa.includes(m[2]), m[1] + ' has Persian copy in i18n-fa.js');
  }
});

test('token contract: hue 202 accent and semantic z/shadow/motion/drawer families', () => {
  const tokens = read('tokens.css');
  assert.match(tokens, /--accent-h: 202;/);
  assert.match(tokens, /--ac-fill: hsl\(202 88% 38%\)/);
  for (const name of ['--z-sticky', '--z-popover', '--z-menu', '--z-drawer', '--z-modal', '--z-toast',
    '--drawer-overlay', '--drawer-w', '--shadow-sm', '--shadow-md', '--shadow-pop',
    '--motion-fast', '--motion-base', '--motion-spring']) {
    assert.ok(tokens.includes(name + ':'), name + ' defined');
  }
  // Defined is not done: the semantic families must be consumed by the
  // real surfaces (sticky headers, popovers, menus, modal, toasts).
  for (const name of ['--z-sticky', '--z-popover', '--z-menu', '--z-modal', '--z-toast', '--shadow-pop']) {
    assert.ok(css.includes('var(' + name + ')'), name + ' consumed in enterprise.css');
  }
});
