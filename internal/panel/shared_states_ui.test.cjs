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
