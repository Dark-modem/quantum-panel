'use strict';
// Dashboard error/empty/chart state contracts (gap review G3/G4,
// phase1-acceptance §3.2-§3.3). Source contracts, not screenshot tests.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = (name) => fs.readFileSync(path.join(__dirname, name), 'utf8');
const html = read('index.html'), app = read('app.js'), css = read('enterprise.css'), fa = read('i18n-fa.js');

test('dashboard has an error/empty banner slot above the grid', () => {
  assert.match(html, /<div id="dashError" hidden><\/div>/);
  assert.ok(html.indexOf('id="dashError"') < html.indexOf('id="dashGrid"'));
});

test('dashboard API error shows cause with a working Retry, success clears it', () => {
  assert.match(app, /dashboard: \(\) => refreshDash\(\)/);
  assert.match(app, /de\.innerHTML = stateError\(e\.message, 'dashboard', true\)/);
  assert.match(app, /de\.hidden = true; de\.innerHTML = ''/);
});

test('fresh-install empty dashboard offers the Setup CTA', () => {
  assert.match(app, /if \(unset\) \{ const de = \$\('dashError'\)/);
  assert.match(app, /actionKey: 'setup', actionLabel: tr\('onb_go', 'Open Setup'\)/);
});

test('chart empty is range-aware and chart error has cause plus Retry', () => {
  assert.doesNotMatch(app, /ent-empty ent-empty-sm" role="status"><b>—<\/b>/);
  assert.match(app, /stateEmpty\(\{ title: tr\('', 'No traffic data in this range'\), msg: mtrSub\(\), compact: true \}\)/);
  assert.match(app, /host\.innerHTML = stateError\(e\.message, 'chart', true\)/);
  assert.match(app, /chart: \(\) => \{ if \(window\.__dashChartRetry\) window\.__dashChartRetry\(\); \}/);
  assert.match(app, /window\.__dashChartRetry = function \(\) \{ loadMtr\(\); \}/);
  assert.ok(fa.includes('"No traffic data in this range"'), 'Persian chart-empty string');
});

test('chart empty/error keep final chart height', () => {
  assert.match(css, /#mtrChart \.ent-empty \{ min-height:240px;/);
  assert.match(css, /@media \(max-width:640px\) \{ #mtrChart \.ent-empty \{ min-height:180px; \} \}/);
});
