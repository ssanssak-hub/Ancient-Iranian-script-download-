/* تست رابط ویرایشگر با بوم و رویدادهای ساختگی: برش آزاد ← جابه‌جایی قطعه ← اتصال ← Undo */
var vm = require('vm'), fs = require('fs'), path = require('path'), dir = path.join(__dirname, '..', 'web', 'js') + path.sep;
var ctx = { console: console, Math: Math, JSON: JSON, Object: Object, Array: Array, Date: Date, Number: Number, String: String, isFinite: isFinite, parseInt: parseInt, parseFloat: parseFloat, Uint8Array: Uint8Array, Uint16Array: Uint16Array, Uint32Array: Uint32Array, Int8Array: Int8Array, Int16Array: Int16Array, Int32Array: Int32Array, Float32Array: Float32Array, Float64Array: Float64Array, Map: Map, Set: Set, TextDecoder: TextDecoder, TextEncoder: TextEncoder, DataView: DataView, ArrayBuffer: ArrayBuffer, Symbol: Symbol, Promise: Promise, Error: Error, RegExp: RegExp, Path2D: function () { } };
ctx.window = ctx; ctx.globalThis = ctx; ctx.devicePixelRatio = 1; vm.createContext(ctx);
var toasts = [], els = {};
function el(id) { return els[id] || (els[id] = { id: id, dataset: {}, classList: { toggle: function () { }, add: function () { } }, appendChild: function () { }, querySelector: function () { return null; }, querySelectorAll: function () { return []; }, set innerHTML(v) { this._h = v; }, get innerHTML() { return this._h; } }); }
['macnames.js', 'sfnt.js', 'cff.js', 'export.js', 'fsgeom.js', 'shapes.js', 'editor.js', 'ultra2.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(dir + f, 'utf8'), ctx, { filename: f }); });
ctx.document = { getElementById: function () { return null; }, querySelectorAll: function () { return []; }, createElement: function () { return el('x' + Math.random()); } };
ctx.StudioApp = { T: function (a) { return a; }, toast: function (m) { toasts.push(m); } };
vm.runInContext(fs.readFileSync(dir + 'glyphpro.js', 'utf8'), ctx); vm.runInContext(fs.readFileSync(dir + 'freecut.js', 'utf8'), ctx, { filename: 'freecut.js' });
var FS = ctx.FS, bad = 0; function chk(n, ok, x) { console.log((ok ? 'ok   ' : 'FAIL ') + n + (x ? '  ' + x : '')); if (!ok) bad++; }
var hist = [], font = { upm: 1000, hhea: { asc: 800, desc: -200 }, os2: {}, glyphs: [{ name: 'a', adv: 700, contours: [[{ x: 100, y: 0, on: true }, { x: 100, y: 600, on: true }, { x: 600, y: 600, on: true }, { x: 600, y: 0, on: true }]] }] };
var cv = { style: {}, addEventListener: function () { }, setPointerCapture: function () { }, getBoundingClientRect: function () { return { left: 0, top: 0, width: 700, height: 700 }; }, getContext: function () { return new Proxy({}, { get: function (t, k) { return k === 'measureText' ? function () { return { width: 1 }; } : function () { }; }, set: function () { return true; } }); } };
var ed = new FS.editor.GlyphEditor(cv, { font: function () { return font; }, pushHistory: function (h) { hist.push(h); }, changed: function () { }, colors: function () { return { bg: '#000', grid: '#111', fill: '#fff', stroke: '#fff', on: '#00f' }; } });
ed.W = 700; ed.H = 700; ed.dpr = 1; ed.gi = 0; ed.v = { s: 1, ox: 0, oy: 650 };
var id = 1; function ev(x, y) { return { pointerId: id, clientX: x, clientY: y, pointerType: 'touch', timeStamp: 0 }; }
function drag(path) { ed.down(ev(path[0][0], path[0][1])); for (var i = 1; i < path.length; i++) ed.move(ev(path[i][0], path[i][1])); ed.up(ev(path[path.length - 1][0], path[path.length - 1][1])); }
function ng() { return FS.fcut.groups(font.glyphs[0].contours).length; }
/* screen y = 650 - fontY */
ed.setTool('fcut'); var p = []; for (var i = 0; i <= 20; i++) p.push([350 + 30 * Math.sin(i / 2), 700 - i * 35]);
drag(p); chk('free cut via pointer events -> 2 pieces', ng() === 2 && hist.length === 1, 'groups ' + ng() + ' hist ' + hist.length + ' ' + toasts.join('|'));
ed.setTool('piece'); var before = JSON.stringify(font.glyphs[0].contours);
drag([[200, 350], [150, 300], [100, 250]]); /* قطعهٔ چپ را بکش */
var after = font.glyphs[0].contours; chk('piece drag moved only one piece', hist.length === 2 && ng() === 2 && JSON.stringify(after) !== before);
var xs = FS.fcut.groups(after).map(function (g) { var m = 1e9; g.members.forEach(function (i) { after[i].forEach(function (q) { m = Math.min(m, q.x); }); }); return m; }).sort(function (a, b) { return a - b; });
chk('left piece shifted by -100', xs[0] === 0 && xs[1] > 300, xs.join(','));
/* انتخاب هر دو قطعه و اتصال */
ed.pieceMulti = true; ed.sel = {}; drag([[560, 350], [560, 350]]); drag([[60, 400], [60, 400]]);
var sc = Object.keys(ed.sel).map(function (k) { return +k.split(':')[0]; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
chk('both pieces selected via taps', sc.length === 2, sc.join(','));
ed.begin(); var r = FS.fcut.join(font.glyphs[0], sc, 'snap', {}); ed.sel = {}; ed.end(); chk('join snap through editor -> 1 piece', r.ok && ng() === 1 && hist.length === 3, JSON.stringify(r));
chk('undo snapshot restores 2 pieces', (function () { FS.editor.restore(font.glyphs[0], hist[2][0].before); return ng() === 2; })());
ed.tool = 'select'; ed.sel = {}; chk('select tool without selection does not crash', (function () { try { drag([[300, 300], [320, 320]]); return true; } catch (e) { console.log(e); return false; } })());
console.log(bad ? 'FAILED ' + bad : 'ALL PASS'); process.exit(bad ? 1 : 0);
