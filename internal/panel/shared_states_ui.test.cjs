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

test('mobile drawer: closed is inert, menu button reports expanded, Tab is trapped', () => {
  const html = read('index.html');
  assert.match(html, /id="menuBtn"[^>]*aria-expanded="false" aria-controls="drawer"/);
  assert.match(html, /<aside class="drawer" id="drawer"[^>]*aria-hidden="true" inert>/);
  assert.match(app, /dr\.inert = false; dr\.removeAttribute\('aria-hidden'\);/);
  assert.match(app, /\$\('menuBtn'\)\.setAttribute\('aria-expanded', 'true'\);/);
  assert.match(app, /\$\('menuBtn'\)\.setAttribute\('aria-expanded', 'false'\);/);
  assert.match(app, /dr\.inert = true; dr\.setAttribute\('aria-hidden', 'true'\);/);
  assert.match(app, /e\.key !== 'Tab' \|\| !\$\('drawer'\)\.classList\.contains\('open'\)/);
});
