'use strict';
// Chart range filter contracts (gap review G12).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

test('selected range segment uses accent fill tokens', () => {
  assert.match(html, /\.chart-card \.chart-filters button\[aria-pressed="true"\] \{ background:var\(--ac-fill\);\s+color:var\(--ac-on\);/);
  assert.doesNotMatch(html, /chart-filters button\[aria-pressed="true"\] \{ background:color-mix\(in srgb, var\(--tx\) 13%/);
});

test('range segment is 30px compact with token radius and spacing', () => {
  assert.match(html, /\.chart-filters \{ display:flex; gap:var\(--sp-1\); padding:var\(--sp-1\); border-radius:var\(--ctl-r\);/);
  assert.match(html, /\.chart-card \.chart-filters button \{[^}]*border-radius:var\(--r-sm\); min-height:30px; padding:0 var\(--sp-3\);/);
});
