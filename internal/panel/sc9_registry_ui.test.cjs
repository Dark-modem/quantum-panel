'use strict';
// SC9 single copy registry: shared + Frontend #2 sections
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
