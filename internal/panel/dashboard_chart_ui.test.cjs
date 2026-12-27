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
