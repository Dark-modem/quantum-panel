'use strict';
// Dashboard RTL contracts (gap review G13).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

test('dashboard values are bidi-isolated with tabular numerals', () => {
  assert.match(html, /\.kpi-val, \.dkpi-val \{ unicode-bidi:isolate; font-variant-numeric:tabular-nums; \}/);
  for (const id of ['trfIrDl', 'trfIrUl', 'trfFoDl', 'trfFoUl', 'connIr', 'connFo']) {
    assert.ok(html.includes(`id="${id}"><bdi>`), id);
  }
});

test('dashboard alignment and sidebar border are logical', () => {
  assert.match(html, /html\[dir="rtl"\] :is\(\.kpi-val, \.kpi-sub, \.det-v, td, th\) \{ text-align: start; \}/);
  assert.match(html, /\.trf-group \.kpi-val \{[^}]*text-align:start; direction:ltr; unicode-bidi:isolate; \}/);
  assert.doesNotMatch(html, /body\.is-rtl \.sidebar \{\s+border-right:/);
  assert.doesNotMatch(html, /html\[dir="rtl"\] \.sidebar \{\s+border-right:/);
});
