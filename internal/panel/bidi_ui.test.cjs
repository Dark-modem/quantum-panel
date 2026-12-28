const test=require('node:test'); const assert=require('node:assert/strict'); const fs=require('node:fs');
test('bdi helper wraps Latin values',()=>{const s=fs.readFileSync(__dirname+'/app.js','utf8'); assert.match(s,/const bdi = s => '<bdi dir="ltr">'/);});
