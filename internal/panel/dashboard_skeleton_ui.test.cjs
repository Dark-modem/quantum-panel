'use strict';
// Dashboard first-load skeleton contracts (phase1-acceptance §3.3):
// skeletons at final layout size, no "—" placeholders, aria-busy cleared
// on success and on error. Source contracts, not screenshot tests.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = (name) => fs.readFileSync(path.join(__dirname, name), 'utf8');
const html = read('index.html'), app = read('app.js'), css = read('enterprise.css');

test('dashboard grid starts in the loading skeleton state', () => {
  assert.match(html, /id="dashGrid"[^>]*aria-busy="true"/);
  assert.match(html, /class="[^"]*\bdash-loading\b[^"]*"[^>]*id="dashGrid"/);
});

test('every dashboard load path clears the skeleton and aria-busy', () => {
  const clears = app.match(/classList\.remove\('dash-loading'\); g0\.setAttribute\('aria-busy', 'false'\)/g) || [];
  assert.equal(clears.length, 3, 'status error, dashboard success and dashboard error paths');
});

test('skeleton covers KPI values, sparklines and the chart area', () => {
  for (const sel of ['.kpi-val', '.dkpi-val', '.mc-val', '.hc-val', '.donut-c', '.ring-val']) {
    assert.ok(css.includes(sel), `skeleton selector ${sel}`);
  }
  assert.match(css, /\.dash-loading \.dkpi-spark, \.dash-loading \.mtr-chart/);
  assert.match(css, /\.dash-loading #mtrChart \{ min-height:240px; \}/);
  assert.match(css, /@media \(max-width:640px\) \{ \.dash-loading #mtrChart \{ min-height:180px; \} \}/);
});

test('skeleton shimmer stops under reduced motion', () => {
  assert.match(css, /@media \(prefers-reduced-motion:reduce\) \{\s*\.dash-loading :is\([^)]*\)::after \{ animation:none; \}/);
});
