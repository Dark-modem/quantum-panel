'use strict';
// Frontend Developer #2 visual pass: topologies/tunnels/cores/benchmark
// must stack instead of h-scrolling, keep state text unclipped, wrap row
// actions and isolate LTR identifiers inside RTL pages.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const css = fs.readFileSync(path.join(__dirname, 'enterprise.css'), 'utf8');
const app = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');

test('benchmark results stack with data-labels, no fixed min-width', () => {
  assert.ok(!css.includes('.ent-tbl.bench-results { min-width: 620px; }'));
  assert.ok(app.includes('ent-tbl bench-results ent-stack'));
  assert.ok(app.includes('data-label="'));
  assert.ok(css.includes('.ent-tbl.ent-stack tbody td::before'));
});

test('state blocks and row actions do not clip or overflow', () => {
  assert.ok(css.includes('#tab-benchmark .ent-empty'));
  assert.ok(css.includes('overflow-wrap: anywhere'));
  assert.ok(css.includes('#tab-tunnel .topo-actions, #tab-tunnel .topo-actions-inline { flex-wrap: wrap; }'));
});

test('mono identifiers are LTR-isolated in RTL pages', () => {
  assert.ok(css.includes('unicode-bidi: isolate'));
  assert.ok(css.includes('#tab-tunnel .mtb-tun-key'));
});
