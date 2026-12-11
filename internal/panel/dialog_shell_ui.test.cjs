'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const assert = require('node:assert/strict');
const src = fs.readFileSync(path.join(__dirname, 'meshtabs.js'), 'utf8');
test('the file picker exposes its visible title and a named close button', () => {
  const js = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  const view = js.slice(js.indexOf('function artModalBuild()'),js.indexOf('function artModalClose()'));
  assert.match(view, /role="dialog"[^>]+aria-modal="true"[^>]+aria-labelledby="artMTitle"/);
  assert.match(view, /data-art-close aria-label=/);
});
test('the tunnel form is a named dialog and Escape returns to its opener without saving', () => {
  const keys = {}, focused = []; let removed = false;
  const dialog = {focus() { focused.push('dialog'); }};
  const opener = {isConnected: true, focus() { focused.push('opener'); }};
  const ov = {innerHTML: '',querySelectorAll: () => [],querySelector: () => dialog,
    addEventListener(k, f) { keys[k] = f; },remove() { removed = true; }};
  const ctx = {esc: String, document: {activeElement: opener, createElement: () => ov, body: {appendChild() {}}}};
  vm.runInNewContext(src.slice(src.indexOf('  function tuModal('),src.indexOf('  function tuFail(')),ctx);
  ctx.tuModal('<p>Test form</p>', 'New tunnel');
  assert.match(ov.innerHTML, /role="dialog"[^>]+aria-modal="true"[^>]+aria-label="New tunnel"/);
  keys.keydown({key: 'Escape', preventDefault() {}, stopPropagation() {}});
  assert.equal(removed,true); assert.deepEqual(focused,['dialog','opener']);
});
