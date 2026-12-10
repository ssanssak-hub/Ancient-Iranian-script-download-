/* بلوک قلم‌ها (۳.۰.۸) و انتقال دکمهٔ نقطه‌ها کنار «اتصال قطعات» — node tests/t_penblock_308.js */
var fs = require('fs'), path = require('path'), vm = require('vm'), bad = 0;
function chk(n, ok, x) { console.log((ok ? 'ok   ' : 'FAIL ') + n + (x ? '  ' + x : '')); if (!ok) bad++; }
var src = fs.readFileSync(path.join(__dirname, '..', 'web', 'js', 'app.js'), 'utf8');
var a = src.indexOf('var penLab = null;'), b = src.indexOf('function profileEditor(id)'); chk('block found in app.js', a > 0 && b > a);
var block = src.slice(a, b);
function mk(store, tool) {
  var listeners = {}, parent = { children: [], insertBefore: function (n, ref) { this.children.splice(this.children.indexOf(ref), 0, n); n.parentNode = this; } };
  function el(tag) { return { tag: tag, children: [], open: false, textContent: '', addEventListener: function (e, f) { listeners[e] = f; }, appendChild: function (c) { this.children.push(c); c.parentNode = this; parent.children = parent.children.filter(function (x) { return x !== c; }); } }; }
  var bar = { parentNode: parent, querySelectorAll: function () { return new Array(41); } }; parent.children.push(bar);
  var ctx = { $: function () { return bar; }, document: { createElement: el }, lsGet: function (k) { return store[k] == null ? null : store[k]; }, lsSet: function (k, v) { store[k] = v; }, ed: { tool: tool || 'select', isFree: function (t) { return t === 'leaf'; } }, penNames: { leaf: 'قلم برگ' }, T: function (a) { return a; } };
  vm.createContext(ctx); vm.runInContext(block + ';this.penLab=penLab;', ctx);
  var det = parent.children[0]; return { ctx: ctx, det: det, sm: det.children[0], bar: bar, fire: function () { listeners.toggle(); } };
}
var store = {}, w = mk(store);
chk('first run: block is open by default', w.det.open === true);
chk('pen bar moved inside the block', w.det.children.indexOf(w.bar) >= 0);
chk('summary shows count', /\(41\)/.test(w.sm.textContent));
w.det.open = false; w.fire(); chk('user collapses -> saved', store['fs.penBlockOpen'] === false);
var w2 = mk(store); chk('stays collapsed after reopening the editor', w2.det.open === false);
w2.det.open = true; w2.fire(); var w3 = mk(store); chk('user expands -> remembered open', w3.det.open === true && store['fs.penBlockOpen'] === true);
w3.ctx.ed.tool = 'leaf'; w3.ctx.penLab(); chk('summary names the active pen when collapsed', /قلم برگ/.test(w3.sm.textContent));
w3.ctx.ed.tool = 'select'; w3.ctx.penLab(); chk('no pen name for non-pen tools', !/active/.test(w3.sm.textContent));
/* انتقال دکمهٔ نقطه‌ها: freecut.js باید btnHidePts را پس از «اتصال قطعات» در tl1 بگذارد */
var fc = fs.readFileSync(path.join(__dirname, '..', 'web', 'js', 'freecut.js'), 'utf8'), i1 = fc.indexOf('tl1.appendChild(bJoin)'), i2 = fc.indexOf("getElementById('btnHidePts')");
chk('freecut moves the points button after the join button', i1 > 0 && i2 > i1 && /tl1\.appendChild\(hp\)/.test(fc));
console.log(bad ? 'FAILED ' + bad : 'ALL PASS'); process.exit(bad ? 1 : 0);
