'use strict';
// Source contracts for assets loaded by the real SPA. These are not screenshot tests.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const html = read('index.html'), tokens = read('tokens.css'), base = read('base.css');
const sheets = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => read(m[1]));
const app = read('app.js'), mesh = read('meshtabs.js');

test('the embedded UI chooses the local variable Vazirmatn before any system face in either language', () => {
  const faces = sheets.join('\n');
  const asset = faces.match(/@font-face\s*\{[^}]*font-family:\s*['"]Vazirmatn['"][^}]*src:\s*url\(['"]([^'"]+)['"]\)/)?.[1];
  assert.equal(asset, 'fonts/vazirmatn.woff2');
  assert.equal(fs.readFileSync(path.join(__dirname, asset)).subarray(0, 4).toString(), 'wOF2');
  assert.match(faces.match(/--font-sans:\s*([^;]+)/)?.[1] || '', /^["']?Vazirmatn["']?\s*,/);
  // A second local stack on login, RTL body, SVG axes or a dynamic dialog wins over body inheritance.
  for (const [i, asset] of [html, ...sheets, app, mesh].entries()) {
    const overrides = [...asset.matchAll(/font-family:\s*([^;{}\n]+)/gi)].map(m => m[1]).filter(v => /(?:Segoe UI|system-ui|-apple-system|Arial|Tahoma|Roboto)/i.test(v));
    assert.deepEqual(overrides, [], `asset ${i} bypasses --font-sans`);
  }
});

test('canvas labels use the panel typeface instead of a separate OS font list', () => {
  const assignments = [...app.matchAll(/\bctx\.font\s*=\s*([^;]+)/g)].map(m => m[1]);
  assert.ok(assignments.length > 0);
  assert.deepEqual(assignments.filter(v => /system-ui|-apple-system|Arial/.test(v)), []);
});

test('loading mesh tabs cannot restyle every field in the shell and in dialogs', () => {
  assert.ok(!/['"]\.quantum-input\s*\{/.test(mesh), 'mesh injects a global input reset after the theme has loaded');
  assert.ok(/\.quantum-input,\s*\.quantum-select\s*\{[^}]*border-radius:\s*var\(--ctl-r\)/.test(tokens));
});

test('keyboard focus is an outline, not just a shadow that disappears in forced colors', () => {
  const hiddenRing = /(?:\.quantum-(?:btn|input|select)|\.dlg [\w.]+):focus-visible[^{}]*\{[^}]*outline:\s*(?:none|0)\b/;
  assert.ok(!hiddenRing.test(sheets.join('\n')), 'a component hides its keyboard outline');
  for (const asset of [html, ...sheets]) {
    assert.ok(!/(?:#login [^{]*input|\.(?:eng-search input|ctun-search input|ctun-sel):focus|\.pal-in input)\s*\{[^}]*outline:\s*(?:none|0)\b/.test(asset), 'login, palette or engine filters suppress their keyboard outline');
  }
  assert.ok(/:focus-visible\s*\{[^}]*outline:\s*2px solid var\(--ent-focus\)/.test(base));
});

test('narrow viewports as well as coarse pointers receive the mobile control target', () => {
  const sheet = sheets.find(s => /@media\s*[^{}]*(?:pointer:\s*coarse)[^{}]*,\s*\(max-width:\s*640px\)/.test(s) || /@media\s*\(max-width:\s*640px\)\s*,\s*\(pointer:\s*coarse\)/.test(s));
  assert.ok(sheet, 'a phone-width viewport with a fine pointer misses the touch target');
  assert.ok(/--ctl-touch:\s*44px/.test(tokens));
  const targets = sheet.match(/@media\s*[^{}]*(?:pointer:\s*coarse)[^{}]*\{\s*([^{}]+)\{([^}]+)\}/);
  assert.ok(targets && ['button', 'select', 'input'].every(k => targets[1].includes(k)));
  assert.ok(/min-height:\s*var\(--ctl-touch\)/.test(targets[2]) && /min-width:\s*var\(--ctl-touch\)/.test(targets[2]));
});

test('inventory headers, data cells and topology grid rows obey the same density setting without rebuilding cards', () => {
  const rules = read('enterprise.css');
  for (const selector of ['.ent-tbl thead th', '.ent-tbl tbody td', '.topo-list-head, .topo-list-row']) {
    const start = rules.indexOf(selector + ' {');
    assert.notEqual(start, -1, selector);
    const rowRule = rules.slice(start, rules.indexOf('}', start));
    assert.ok(rowRule.includes('var(--ent-tbl-py)') && rowRule.includes('var(--ent-tbl-px)'), `${selector}: row insets must follow the shared density`);
  }
  assert.ok(/html\[data-dens="compact"\]\s*\{[^}]*--ent-tbl-py:/.test(tokens));
  assert.ok(/\.topo-list-row td::before\s*\{[^}]*attr\(data-label\)/.test(rules), 'mobile cards keep a label per cell');
});

test('disabled form fields and ARIA-disabled actions have a non-interactive state', () => {
  const rules = [...base.matchAll(/([^{}]*\[aria-disabled="true"\][^{}]*)\{([^{}]+)\}/g)];
  assert.ok(rules.some(([, selector, declarations]) => /:disabled/.test(selector) && /not-allowed/.test(declarations) && /opacity/.test(declarations)), 'shared disabled styling does not cover both forms of disabled control');
});
