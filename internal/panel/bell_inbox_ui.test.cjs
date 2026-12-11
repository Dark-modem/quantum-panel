'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const assert = require('node:assert/strict');
const app = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
function fixture(get, confirm = async () => true, mutate = async () => ({})) {
  const fields = new Map();
  const $ = id => {
    if (!fields.has(id)) fields.set(id, {innerHTML: '', textContent: '', classList: {toggle() {}}, setAttribute() {}});
    return fields.get(id);
  };
  const ctx = {$, tr: (_, en) => en, esc: s => String(s).replace(/</g, '&lt;'), fmtHM: () => '12:00',
    alertTitle: a => a.text, jget: get, entConfirm: confirm, api: mutate};
  vm.runInNewContext(app.slice(app.indexOf('  function renderBell('), app.indexOf('  // -- main poll:')), ctx);
  assert.equal(typeof ctx.loadBellInbox, 'function', 'bell must read from its durable inbox');
  return {ctx, $};
}
const event = {id: 17, event: {key: 'demo', text: 'Installation <done>', sev: 'info'}};
test('polling presents unread messages without marking them read or reviving alert history', async () => {
  const writes = [], reads = [];
  const {ctx, $} = fixture(async url => { reads.push(url); return {items: [event], unread: 1}; }, undefined,
    async (...args) => writes.push(args));
  await ctx.loadBellInbox(0);
  ctx.renderBell([], [{text: 'An old log entry'}]);
  assert.deepEqual(reads, ['api/mesh/alerts/inbox']);
  assert.deepEqual(writes, []);
  assert.match($('bellHist').innerHTML, /Installation &lt;done>/);
  assert.match($('bellHist').innerHTML, /Mark as read/);
  assert.doesNotMatch($('bellHist').innerHTML, /An old log entry/);
  assert.equal($('bellBadge').textContent, '1');
});
test('refusing deletion sends nothing; duplicate read clicks make only one mutation', async () => {
  const writes = [];
  let finish;
  const {ctx} = fixture(async () => ({items: [event], unread: 1}), async () => false,
    async (...args) => { writes.push(args); await new Promise(resolve => { finish = resolve; }); });
  await ctx.loadBellInbox(0);
  await ctx.bellMessageAction('delete', 17);
  assert.equal(writes.length, 0);
  const first = ctx.bellMessageAction('read', 17);
  await ctx.bellMessageAction('read', 17);
  assert.equal(writes.length, 1);
  assert.equal(writes[0][0], '/api/mesh/alerts/inbox/17/read');
  finish(); await first;
});
test('a late page or an unreadable inbox cannot report that all messages were read', async () => {
  let release, n = 0;
  const {ctx, $} = fixture(async () => ++n === 1 ? new Promise(r => { release = r; }) : {items: [], unread: 0});
  const old = ctx.loadBellInbox(0); await ctx.loadBellInbox(0);
  release({items: [event], unread: 1}); await old;
  assert.doesNotMatch($('bellHist').innerHTML, /Installation/);
  ctx.jget = async () => { throw new Error('offline'); };
  await ctx.loadBellInbox(0);
  assert.match($('bellHist').innerHTML, /Could not load notifications/);
  assert.doesNotMatch($('bellHist').innerHTML, /No notifications yet/);
});
