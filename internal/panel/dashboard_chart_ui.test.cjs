'use strict';
// Dashboard chart token contracts (gap review G7).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = (name) => fs.readFileSync(path.join(__dirname, name), 'utf8');
const app = read('app.js'), css = read('enterprise.css');

test('chart series use series tokens, not hex literals', () => {
  assert.match(app, /key: 'iran_dl', color: 'var\(--sc1\)'/);
  assert.match(app, /key: 'foreign_dl', color: 'var\(--sc2\)'/);
  assert.match(app, /--dash-fo:var\(--sc2\)/);
  assert.match(app, /--dash-ram:var\(--sc1\)/);
  const chart = app.slice(app.indexOf('var SERIES'), app.indexOf('var SERIES') + 4000);
  assert.doesNotMatch(chart, /#38bdf8|#a66bfa/);
});

test('chart height is 240 desktop and 180 mobile, axis is muted 12px', () => {
  assert.match(app, /Hc = \(window\.innerWidth <= 640 \? 180 : 240\)/);
  assert.match(css, /#mtrChart \.mtr-axis, #agtConnChart \.mtr-axis \{ fill:var\(--mu\); font-size:12px;/);
});

test('traffic card rate calc uses counter delta over poll interval (TW-FRONTEND1-39)', () => {
  const index = read('index.html'), fa = read('i18n-fa.js');
  // prev is a plain counter; the timestamp lives on trfPrev (prev.t/prev.v was NaN -> 0 B/s)
  assert.match(app, /if \(!trfPrev \|\| prev == null\) return null;/);
  assert.match(app, /var dt = \(now - trfPrev\.t\) \/ 1000;/);
  assert.doesNotMatch(app, /prev\.v/);
  // per-second values carry a rate title; connection card counts online agents
  assert.match(app, /dash_trf_total: "Agent traffic rate"/);
  assert.match(app, /dash_conns: "Online agents"/);
  assert.match(index, /data-i18n="dash_trf_total">Agent traffic rate</);
  assert.match(fa, /"Agent traffic rate": "نرخ ترافیک ایجنت‌ها"/);
  // stale chart/overview keep shown data with the partial (کهنه) banner + retry
  assert.match(app, /banner\.id = 'mtrStale'/);
  assert.match(app, /stateError\(e\.message, 'overview', true, ovLoaded \? 'state\.shared\.partial'/);
  assert.match(fa, /ناقص یا کهنه باشند/);
  // all-zero chart points render the empty state, not a flat chart
  assert.match(app, /points\.every\(function \(p\) \{ return SERIES\.every/);
});
