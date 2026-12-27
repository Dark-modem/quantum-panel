'use strict';
// Source contracts for the shared table/modal/empty components against
// docs/design/design-standard.md §5-§6 and the Phase 1 acceptance matrix.
// These are not screenshot tests.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const css = fs.readFileSync(path.join(__dirname, 'enterprise.css'), 'utf8');
const block = (selector) => {
  const m = css.match(new RegExp(selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\{([^}]*)\\}'));
  assert.ok(m, `missing rule ${selector}`);
  return m[1];
};

test('shared table header is sentence case and numeric cells align to the end', () => {
  const head = block('.ent-tbl thead th');
  assert.doesNotMatch(head, /text-transform:\s*uppercase/);
  assert.match(head, /font-weight:\s*500/);
  assert.match(head, /color:\s*var\(--mu\)/);
  assert.match(block('.ent-tbl td.num, .ent-tbl th.num'), /text-align:\s*end/);
});

test('shared table row hover uses theme surfaces, not the sunk inset', () => {
  assert.match(block('.ent-tbl tbody tr:is(:hover, :focus-within) > td'), /background:\s*var\(--s2\)/);
  assert.match(block('body[data-t="light"] .ent-tbl tbody tr:is(:hover, :focus-within) > td'), /background:\s*var\(--s3\)/);
});

test('shared modal uses spacing tokens and one wide modifier', () => {
  assert.match(block('.ent-modal-ov'), /padding:\s*var\(--sp-4\)/);
  assert.match(block('.ent-modal'), /width:\s*min\(94vw,\s*520px\)/);
  assert.match(block('.ent-modal'), /max-height:\s*calc\(100dvh - 2 \* var\(--sp-4\)\)/);
  assert.match(block('.ent-modal.ent-modal-wide'), /width:\s*min\(94vw,\s*640px\)/);
  assert.match(block('.ent-modal-b'), /padding:\s*var\(--sp-4\)/);
  assert.match(block('.ent-modal-b'), /gap:\s*var\(--sp-3\)/);
});

test('shared close icon button is 32px fine, 44px coarse, without glow', () => {
  const close = block('.ent-x, .mtb-x');
  assert.match(close, /width:\s*var\(--ctl-icon\)/);
  assert.doesNotMatch(close, /box-shadow/);
  assert.match(css, /@media \(pointer: coarse\) \{ \.ent-x, \.mtb-x \{ width: var\(--ctl-touch\); height: var\(--ctl-touch\); \} \}/);
  assert.match(block('.ent-x:focus-visible, .mtb-x:focus-visible'), /outline:\s*2px solid var\(--ent-focus\)/);
});

test('shared empty state uses spacing tokens and a 22px icon', () => {
  assert.match(block('.ent-empty'), /padding:\s*var\(--sp-6\) var\(--sp-4\)/);
  assert.match(block('.ent-empty .ent-empty-ic svg'), /width:\s*22px; height:\s*22px/);
  assert.match(block('.ent-skel'), /border-radius:\s*var\(--r-sm\)/);
});
