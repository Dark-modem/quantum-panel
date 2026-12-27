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
  assert.match(app, /function setBtnLoading\(btn, on\)/);
  assert.match(app, /btn\.style\.minWidth = btn\.offsetWidth \+ 'px'; btn\.setAttribute\('aria-busy', 'true'\); btn\.disabled = true;/);
  assert.match(app, /btn\.removeAttribute\('aria-busy'\); btn\.disabled = false;/);
});

test('form error wiring sets aria-invalid and aria-describedby', () => {
  assert.match(app, /function setFieldError\(input, msg\)/);
  assert.match(app, /input\.setAttribute\('aria-invalid', 'true'\);/);
  assert.match(app, /input\.setAttribute\('aria-describedby', id\);/);
  assert.match(app, /input\.removeAttribute\('aria-invalid'\); input\.removeAttribute\('aria-describedby'\);/);
  assert.match(css, /\.quantum-input\[aria-invalid="true"\][^}]*border-color:var\(--er\);/);
  assert.match(css, /\.qs-error \{[^}]*font-size:12px; color:var\(--er\);/);
});
