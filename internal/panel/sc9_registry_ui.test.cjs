'use strict';
// SC9 single copy registry: Frontend #2 sections (42/69) plus the 10
// shared keys they reference (shared is counted once, with Frontend #1's
// design-system share, never double-counted in the 69 denominator).
// (topologies/tunnels/cores/benchmark) state keys and tuNoVitals must
// exist in the meshtabs TXT registry with FA+EN text, and no L()/Lf()
// literal key may be missing (raw-key leak).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const src = fs.readFileSync(path.join(__dirname, 'meshtabs.js'), 'utf8');
const doc = fs.readFileSync(path.join(__dirname, '..', '..', 'docs', 'design', 'state-copy-fa-en.md'), 'utf8');

test('SC9 keys for shared + topologies/tunnels/cores/benchmark are registered verbatim', () => {
  const rows = [...doc.matchAll(/`(state\.(?:shared|topologies|tunnels|cores|benchmark)\.[^`]+)` \| ([^|]+) \| ([^|]+) \|/g)];
  const byKey = new Map(rows.map(r => [r[1], r]));
  assert.equal(byKey.size, 52);
  for (const [, key, fa, en] of byKey.values()) {
    const entry = JSON.stringify(key) + ': [' + JSON.stringify(fa.trim()) + ', ' + JSON.stringify(en.trim()) + ']';
    assert.ok(src.includes(entry), 'missing or altered SC9 entry: ' + key);
  }
});

test('tuNoVitals uses the approved #200 text', () => {
  assert.ok(src.includes("tuNoVitals: ['دادهٔ کیفیت اتصال و مصرف موتور هنوز ثبت نشده است.', 'No connection-quality or engine-usage data recorded yet.']"));
});

test('every L()/Lf() literal key exists in TXT (no raw-key leak)', () => {
  const defined = new Set([...src.matchAll(/(?:^|[\s{,])(?:'([^']+)'|([A-Za-z_$][\w$]*)):\s*\['/gm)].map(m => m[1] || m[2]));
  const used = new Set([...src.matchAll(/\bLf?\('([^']+)'\s*[,)]/g)].map(m => m[1]));
  const missing = [...used].filter(k => !defined.has(k));
  assert.deepEqual(missing, []);
});

test('SC9 surfaces wire 42 own keys + 10 shared referenced (42/69 own; dashboard/agents/shared counted with Frontend #1)', () => {
  const surfaces = ['meshtabs.js', 'app.js', 'topology.js']
    .map(f => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n');
  const rows = [...doc.matchAll(/`(state\.(?:shared|topologies|tunnels|cores|benchmark)\.[^`]+)` \|/g)];
  const own = [...new Set(rows.map(r => r[1]))];
  assert.equal(own.length, 52);
  assert.equal(own.filter(k => !k.startsWith('state.shared.')).length, 42, 'own-section keys');
  assert.equal(own.filter(k => k.startsWith('state.shared.')).length, 10, 'shared keys referenced, counted once');
  // dynamic constructions: entError/skel section+state, sc9State, stateError section
  const dynamic = new Set([
    ...['title', 'description'].flatMap(p => [
      'state.tunnels.error.' + p, 'state.tunnels.loading.' + p,
      'state.benchmark.error.' + p, 'state.benchmark.empty.' + p,
      'state.benchmark.pending.' + p, 'state.cores.empty.' + p,
    ]),
  ]);
  const missing = own.filter(k => !surfaces.includes("'" + k + "'") && !dynamic.has(k));
  assert.deepEqual(missing, []);
  assert.ok(surfaces.includes('window.sc9Text = L'), 'single registry accessor exposed');
  assert.ok(!/state\.(dashboard|agents)\./.test(surfaces.replace(/"state\.[^"]+": \[/g, '')),
    'dashboard/agents keys stay Frontend #1, not wired here');
  // QA fix (TW-FRONTEND2-10): no hardcoded substitute for registry copy
  // in Frontend #2 surfaces; the registry text is the only source.
  for (const dup of ["tr('', 'Retry')", "tr('', 'Add agent')", "tr('', 'No topologies yet')"]) {
    assert.ok(!surfaces.includes(dup), 'hardcoded SC9 substitute remains: ' + dup);
  }
  assert.ok(surfaces.includes('data-topo-clear-search'), 'topologies no-results clear-filters is a real action');
});
