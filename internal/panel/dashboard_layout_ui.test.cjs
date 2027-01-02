'use strict';
// Dashboard shell layout contracts (gap review G5/G6, phase1-acceptance §3.1).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = (name) => fs.readFileSync(path.join(__dirname, name), 'utf8');
const html = read('index.html'), app = read('app.js'), ent = read('enterprise.css');

test('shell uses token sidebar width, page width and spacing', () => {
  assert.match(html, /\.sidebar \{ width:var\(--ent-w-sidebar\);[^}]*border-inline-end:/);
  assert.match(html, /\.page \{ width:100%; max-width:var\(--ent-w-page\); margin-inline:auto; padding:var\(--sp-4\) var\(--sp-4\) var\(--sp-12\);/);
  assert.match(html, /\.dash-grid \{[^}]*gap:var\(--sp-4\);/);
  assert.match(html, /\.tunnel-card, \.qs \{[^}]*border-radius:var\(--r-md\);\s+padding:var\(--sp-4\);/);
});

test('KPI container breakpoints produce 4 / 4 / 2x2 / 1 at checklist widths', () => {
  // Sidebar 232px + page padding 32px: 1024px viewport -> 760px container
  // (4 across), 768px -> 504px (2x2), 375px sidebar hidden -> 343px (1 col).
  assert.match(ent, /@container dash \(max-width:720px\)\{\.dkpi\{grid-column:span 6\}\.dsum\{grid-column:span 6\}\}/);
  assert.match(ent, /@container dash \(max-width:420px\)\{\.dkpi,\.dsum\{grid-column:1\/-1\}\}/);
  assert.doesNotMatch(ent, /@container dash \(max-width:1100px\)/);
});

test('one KPI value size step and token summary-card padding', () => {
  assert.match(ent, /\.dkpi-val\{font-size:var\(--fs-h2\);/);
  assert.match(ent, /\.dkpi-val\.big\{font-size:var\(--fs-h2\)\}/);
  assert.match(ent, /\.dkpi-val\.dv-big\{font-size:var\(--fs-h2\)\}/);
  assert.match(ent, /\.dsum\{[^}]*padding:var\(--sp-4\)\}/);
});

test('closed mobile nav drawer is hidden from keyboard and AT (TW-FRONTEND1-25)', () => {
  assert.match(html, /\.drawer \{[^}]*visibility:hidden;/);
  assert.match(html, /\.drawer\.open \{[^}]*visibility:visible;/);
});

test('topbar wraps instead of clipping at zoom reflow widths (TW-FRONTEND1-25)', () => {
  assert.match(ent, /@media \(max-width:400px\)\{\s+\.topbar\{flex-wrap:wrap/);
  assert.match(ent, /\.topbar h1\.tb-title\{max-width:100%\}/);
});
