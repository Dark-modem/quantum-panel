const test=require('node:test'); const assert=require('node:assert/strict'); const fs=require('node:fs'); const path=require('node:path');
const app=fs.readFileSync(path.join(__dirname,'app.js'),'utf8'); const css=fs.readFileSync(path.join(__dirname,'enterprise.css'),'utf8');
test('dashboard G8 slice lives in stylesheet on tokens',()=>{assert.match(css,/Dashboard G8 slice 1/); assert.match(css,/\.dkpi\{[^}]*gap:var\(--sp-3\)/); assert.match(css,/\.dkpi-sub\{[^}]*font-size:var\(--fs-small\)/);});
test('moved rules are no longer JS-injected',()=>{assert.doesNotMatch(app,/'\.dash-topbar\{/); assert.doesNotMatch(app,/'\.dkpi\{grid-column/); assert.match(css,/Dashboard G8 slice 2/); assert.doesNotMatch(app,/'\.mtb-detail-head\{/);});
