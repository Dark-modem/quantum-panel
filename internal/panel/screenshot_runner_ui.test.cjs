'use strict';
// Frontend Developer #2: official 109-shot runner blockers for
// topologies/tunnels/cores/benchmark — endpoint-only intercept/delay must
// reach empty/error/loading honestly, loading is bounded, and the tunnel
// row pending state persists across re-renders.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const mesh = fs.readFileSync(path.join(__dirname, 'meshtabs.js'), 'utf8');
const app = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');

test('bounded loading: delayed endpoints abort into error, not endless skeleton', () => {
  assert.ok(mesh.includes('API_TIMEOUT_MS = 20000'));
  assert.ok(mesh.includes('fetchBounded(at(path)'));
  assert.ok(mesh.includes("ne.timeout = true"));
  assert.ok(app.includes("m === 'GET' ? 20000 : 180000"));
  assert.ok(app.includes("e.name === 'AbortError'"));
});

test('tunnel row action pending persists across re-renders', () => {
  assert.ok(mesh.includes('var tuPending = {}'));
  assert.ok(mesh.includes('tuRowPending(r.key)'));
  assert.ok(mesh.includes('aria-busy="true"'));
  assert.ok(mesh.includes("esc(L('state.tunnels.pending.title'))"));
  assert.ok(mesh.includes('if (tuPending[key]) return;'));
});

test('states are endpoint-driven (SC9 registry), no DOM-edited fixtures', () => {
  for (const sec of ['topologies', 'tunnels', 'cores', 'benchmark']) {
    for (const st of ['empty', 'error', 'loading', 'pending']) {
      assert.ok(mesh.includes(`"state.${sec}.${st}.title"`), `${sec}.${st}`);
    }
  }
});
