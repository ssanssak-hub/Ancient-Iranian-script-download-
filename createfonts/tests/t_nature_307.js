/* تست هشت قلم طبیعت ۳.۰.۷ (گلبرگ، پر پرنده، خار، پیچک، بامبو، سوزن کاج، رود، صدف) — node tests/t_nature_307.js */
var vm = require('vm'), fs = require('fs'), path = require('path'), dir = path.join(__dirname, '..', 'web', 'js') + path.sep;
var ctx = { console: console, Math: Math, JSON: JSON, Object: Object, Array: Array, Date: Date, Number: Number, String: String, isFinite: isFinite, parseInt: parseInt, parseFloat: parseFloat, Uint8Array: Uint8Array, Uint16Array: Uint16Array, Uint32Array: Uint32Array, Int8Array: Int8Array, Int16Array: Int16Array, Int32Array: Int32Array, Float32Array: Float32Array, Float64Array: Float64Array, Map: Map, Set: Set, TextDecoder: TextDecoder, TextEncoder: TextEncoder, DataView: DataView, ArrayBuffer: ArrayBuffer, Symbol: Symbol, Promise: Promise, Error: Error, RegExp: RegExp };
ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
['macnames.js', 'sfnt.js', 'cff.js', 'export.js', 'fsgeom.js', 'shapes.js', 'editor.js', 'ultra2.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(dir + f, 'utf8'), ctx, { filename: f }); });
var S = ctx.FS.shapes, U = ctx.StudioUltraPlus, geo = ctx.FS.geo, bad = 0;
function chk(n, ok, x) { console.log((ok ? 'ok   ' : 'FAIL ') + n + (x ? '  ' + x : '')); if (!ok) bad++; }
function path0(n, L, A) { var a = []; for (var i = 0; i <= n; i++) { var t = i / n; a.push({ x: t * L, y: A * Math.sin(t * 3.1), p: 0.5, t: i * 10 }); } return a; }
function finite(cs) { return cs.length > 0 && cs.every(function (c) { return c.length >= 3 && c.every(function (p) { return isFinite(p.x) && isFinite(p.y); }); }); }
function area(cs) { var s = 0; cs.forEach(function (c) { s += geo.area(geo.flatten(c, 6)); }); return Math.abs(s); }
function width(cs, x0) { /* عرض عمودی تقریبی نوار در x0 با پویش ساده */ var lo = 1e9, hi = -1e9; cs.forEach(function (c) { geo.flatten(c, 6).forEach(function (p) { if (Math.abs(p.x - x0) < 4) { lo = Math.min(lo, p.y); hi = Math.max(hi, p.y); } }); }); return hi - lo; }
var NEW = ['petal', 'feather', 'thorn', 'vine', 'bamboo', 'needle', 'river', 'shell'], line = path0(80, 700, 0);
NEW.forEach(function (k) {
  chk('registered ' + k, S.isPen(k) && !!S.RIBBON_PENS[k].fa && !!S.RIBBON_PENS[k].en);
  var cs = S.stroke(path0(60, 600, 150), { kind: k, size: 60, smooth: 2 }); chk('curved stroke finite ' + k, finite(cs), cs.length + ' contours');
  var a = S.stroke(line, { kind: k, size: 60, smooth: 2 }), b = S.stroke(line, { kind: k, size: 60, smooth: 2 });
  chk('deterministic ' + k, JSON.stringify(a) === JSON.stringify(b));
  chk('single outline ' + k, a.length === 1 && a[0].length >= 6, 'pts ' + a[0].length);
  var m = S.simplify(a, { tol: 1.5, curve: true }); chk('simplify ok ' + k, finite(m) && m[0].length <= a[0].length, a[0].length + '->' + m[0].length);
  var pv = S.previewPath(k); chk('preview ' + k, !!pv && !!pv.d && pv.w > 0);
  chk('rough slider works ' + k, JSON.stringify(S.stroke(line, { kind: k, size: 60, smooth: 2, rough: 0 })) !== JSON.stringify(S.stroke(line, { kind: k, size: 60, smooth: 2, rough: 1 })));
  var u = S.stroke(path0(60, 600, 150), { kind: k, size: 60, smooth: 2 }), g = { name: 's', contours: u }; var ok = true; try { U.removeOverlapGlyph(g, {}); } catch (e) { ok = false; } chk('removeOverlap no throw ' + k, ok);
  chk('tap = dot ' + k, finite(S.stroke([{ x: 100, y: 100 }], { kind: k, size: 60 })));
});
/* شکل‌های مشخصه: عرض در ابتدا/میانه/انتها */
function W(k, t) { return width(S.stroke(line, { kind: k, size: 60, smooth: 0, rough: 0 }), 700 * t); }
chk('thorn: wide base, sharp tip', W('thorn', 0.08) > W('thorn', 0.5) * 2 && W('thorn', 0.95) < 12, W('thorn', 0.08).toFixed(0) + '/' + W('thorn', 0.5).toFixed(0) + '/' + W('thorn', 0.95).toFixed(0));
chk('shell: grows toward the end', W('shell', 0.92) > W('shell', 0.5) * 2 && W('shell', 0.5) > W('shell', 0.1), W('shell', 0.1).toFixed(0) + '/' + W('shell', 0.5).toFixed(0) + '/' + W('shell', 0.92).toFixed(0));
chk('needle: thin (≤ 40% of pen size)', Math.max(W('needle', 0.3), W('needle', 0.5), W('needle', 0.7)) <= 60 * 0.4 + 2, W('needle', 0.5).toFixed(0));
chk('petal: round body, fat middle', W('petal', 0.42) > 45 && W('petal', 0.42) > W('petal', 0.95) * 2, W('petal', 0.42).toFixed(0));
var bw = []; for (var x = 20; x < 680; x += 6) bw.push(width(S.stroke(line, { kind: 'bamboo', size: 60, smooth: 0, rough: 0 }), x));
chk('bamboo: has repeated nodes (narrow necks)', Math.max.apply(null, bw) - Math.min.apply(null, bw) > 14, (Math.max.apply(null, bw) - Math.min.apply(null, bw)).toFixed(0));
var vw = []; for (x = 20; x < 600; x += 6) vw.push(width(S.stroke(line, { kind: 'vine', size: 60, smooth: 0, rough: 0 }), x));
chk('vine: nodes bulge', Math.max.apply(null, vw) > Math.min.apply(null, vw) * 1.6, Math.max.apply(null, vw).toFixed(0) + '/' + Math.min.apply(null, vw).toFixed(0));
/* همهٔ قلم‌های جدید با هم و با قلم‌های پیشین متفاوتند (امضای شکل) */
var sig = {}, all = Object.keys(S.RIBBON_PENS).filter(function (k) { return k !== 'stamp'; }); all.forEach(function (k) { sig[k] = Math.round(area(S.stroke(path0(60, 600, 100), { kind: k, size: 60, smooth: 2, rough: 0 }))); });
var dup = NEW.filter(function (k) { return all.some(function (o) { return o !== k && sig[o] === sig[k]; }); }); chk('new pens have unique outlines', dup.length === 0, dup.join(','));
chk('custom-pen presets for new shapes', ['petal', 'thorn', 'needle', 'shell'].every(function (k) { var p = S.presetProfile(k); return p.length === 9 && p.every(function (q) { return isFinite(q[1]) && q[1] > 0; }); }));
console.log(bad ? 'FAILED ' + bad : 'ALL PASS'); process.exit(bad ? 1 : 0);
