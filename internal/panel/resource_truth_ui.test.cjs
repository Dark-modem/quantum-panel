'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const src = fs.readFileSync(path.join(__dirname, 'meshtabs.js'), 'utf8');
const start = src.indexOf('  function agSumFill()'), end = src.indexOf('  // Embedded 40px', start);
const run = async resources => {
  const fields = Object.fromEntries(['agSumRam', 'agSumDisk', 'agSumCores'].map(id => [id, {textContent: '—'}]));
  const ctx = {document: {getElementById: id => fields[id]}, bytes: n => n + ' B', num0: String,
    fetch: async () => ({ok: true, json: async () => ({resources})})};
  assert.ok(start >= 0 && end > start);
  vm.runInNewContext(src.slice(start, end), ctx);
  await ctx.agSumFill(); await new Promise(resolve => setImmediate(resolve));
  return Object.values(fields).map(el => el.textContent);
};
test('agents with no hardware report do not contribute a fictional zero', async () => {
  assert.deepEqual(await run({agent_count: 0, cores_total: 0, mem: {sum_total_mb: 0}, disk: {sum_total_gb: 0}}), ['—', '—', '—']);
});
test('a RAM report is not a disk or CPU report', async () => {
  assert.deepEqual(await run({agent_count: 1, cores_total: 0, mem: {sum_total_mb: 1}, disk: {sum_total_gb: 0}}), ['1048576 B', '—', '—']);
});
test('reported totals remain visible', async () => {
  assert.deepEqual(await run({agent_count: 2, cores_total: 8, mem: {sum_total_mb: 2}, disk: {sum_total_gb: 1}}), ['2097152 B', '1073741824 B', '8']);
});
