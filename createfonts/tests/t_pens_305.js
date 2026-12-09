/* تست قلم‌های ۳.۰.۵ — اجرا از پوشهٔ بازشدهٔ font-studio:  node tests/t_pens_305.js
   موارد: ساده‌سازی نقاط (خطای محدود)، زبری لبه، قلم مهر، قلم شخصی، پیش‌نمایش، و رگرسیون قلم‌های قدیمی */
var vm = require('vm'), fs = require('fs'), path = require('path'), dir = path.join(__dirname, '..', 'web', 'js') + path.sep;
var ctx = { console: console, Math: Math, JSON: JSON, Object: Object, Array: Array, Date: Date, Number: Number, String: String, isFinite: isFinite, parseInt: parseInt, parseFloat: parseFloat, Uint8Array: Uint8Array, Uint16Array: Uint16Array, Uint32Array: Uint32Array, Int8Array: Int8Array, Int16Array: Int16Array, Int32Array: Int32Array, Float32Array: Float32Array, Float64Array: Float64Array, Map: Map, Set: Set, TextDecoder: TextDecoder, TextEncoder: TextEncoder, DataView: DataView, ArrayBuffer: ArrayBuffer, Symbol: Symbol, Promise: Promise, Error: Error, RegExp: RegExp };
ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
['macnames.js', 'sfnt.js', 'cff.js', 'export.js', 'shapes.js', 'editor.js', 'ultra2.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(dir + f, 'utf8'), ctx, { filename: f }); });
var S = ctx.FS.shapes, U = ctx.StudioUltraPlus, bad = 0;
function chk(n, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + n + (extra ? '  ' + extra : '')); if (!ok) bad++; }
function path0(n, L, A) { var a = []; for (var i = 0; i <= n; i++) { var t = i / n; a.push({ x: t * L, y: A * Math.sin(t * 3.1), p: 0.5, t: i * 10 }); } return a; }
function finite(cs) { return cs.length > 0 && cs.every(function (c) { return c.length >= 3 && c.every(function (p) { return isFinite(p.x) && isFinite(p.y); }); }); }
function flat(ct) { var n = ct.length, s = -1, i, out = [], seq = []; for (i = 0; i < n; i++) if (ct[i].on) { s = i; break; } if (s < 0) { ct = [{ x: (ct[n - 1].x + ct[0].x) / 2, y: (ct[n - 1].y + ct[0].y) / 2, on: true }].concat(ct); n = ct.length; s = 0; } for (i = 0; i <= n; i++) seq.push(ct[(s + i) % n]); var cur = seq[0]; out.push(cur); for (i = 1; i < seq.length; i++) { var p = seq[i]; if (p.on) { out.push(p); cur = p; } else { var nx = seq[i + 1], e = nx.on ? nx : { x: (p.x + nx.x) / 2, y: (p.y + nx.y) / 2 }; for (var k = 1; k <= 10; k++) { var t = k / 10, u = 1 - t; out.push({ x: u * u * cur.x + 2 * t * u * p.x + t * t * e.x, y: u * u * cur.y + 2 * t * u * p.y + t * t * e.y }); } cur = e; if (nx.on) i++; } } return out; }
function hd(A, B) { var m = 0; A.forEach(function (p) { var best = 1e18; for (var i = 0; i < B.length; i++) { var a = B[i], b = B[(i + 1) % B.length], dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l)) : 0, d = Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy); if (d < best) best = d; } if (best > m) m = best; }); return m; }
function union(cs) { var g = { name: 's', contours: cs }; try { var r = U.removeOverlapGlyph(g, {}); if (r.status === 'fixed') return g.contours; } catch (e) { } return cs; }

/* ۱) ساده‌سازی: کاهش نقطه + خطای ≤ حدود tol */
['quill', 'reed', 'calli', 'blackletter', 'monoline', 'leaf', 'twig', 'root', 'inkbrush', 'pointed', 'hollow'].forEach(function (k) {
  var cs = union(S.stroke(path0(60, 600, 150), { kind: k, size: 60, smooth: 2 })), nb = cs.reduce(function (m, c) { return m + c.length; }, 0);
  [1, 2].forEach(function (tol) {
    var af = S.simplify(cs, { tol: tol, curve: true }), na = af.reduce(function (m, c) { return m + c.length; }, 0), dev = 0;
    cs.forEach(function (c, i) { var d = Math.max(hd(flat(c), flat(af[i])), hd(flat(af[i]), flat(c))); if (d > dev) dev = d; });
    chk('simplify ' + k + ' tol' + tol, finite(af) && na <= nb && dev <= tol * 1.4 + 0.6, nb + '->' + na + ' dev ' + dev.toFixed(2));
  });
});
chk('simplify tol 0 = no change', JSON.stringify(S.simplify([[{ x: 0, y: 0, on: true }, { x: 5, y: 0, on: true }, { x: 5, y: 5, on: true }]], { tol: 0 })) === JSON.stringify([[{ x: 0, y: 0, on: true }, { x: 5, y: 0, on: true }, { x: 5, y: 5, on: true }]]));
var withBody = [[{ x: 0, y: 0, on: true }, { x: 9, y: 0, on: true }, { x: 9, y: 9, on: true }]]; withBody.body = 'B'; chk('simplify keeps .body', S.simplify(withBody, { tol: 1 }).body === 'B');

/* ۲) زبری لبه: قطعی، اثرگذار، سر و ته ثابت */
['twig', 'root', 'reed', 'monoline', 'leaf', 'pointed', 'hollow'].forEach(function (k) {
  var a = S.stroke(path0(60, 600, 150), { kind: k, size: 60, smooth: 2, rough: 0 }), b = S.stroke(path0(60, 600, 150), { kind: k, size: 60, smooth: 2, rough: 1 }), b2 = S.stroke(path0(60, 600, 150), { kind: k, size: 60, smooth: 2, rough: 1 });
  chk('rough ' + k, finite(b) && JSON.stringify(b) === JSON.stringify(b2) && JSON.stringify(a) !== JSON.stringify(b));
});

/* ۳) قلم مهر */
S.STAMP_MOTIFS.forEach(function (m) {
  var cs = S.stroke(path0(60, 600, 150), { kind: 'stamp', size: 50, smooth: 2, stamp: { motif: m[0], gap: 120, scale: 100, rot: 40, jit: 10, alt: true, stem: true } });
  chk('stamp ' + m[0], cs.length > 3 && finite(cs), cs.length + ' contours');
  chk('stamp union ' + m[0], union(cs).length < cs.length);
});
chk('stamp deterministic', JSON.stringify(S.stroke(path0(60, 600, 150), { kind: 'stamp', size: 50 })) === JSON.stringify(S.stroke(path0(60, 600, 150), { kind: 'stamp', size: 50 })));
chk('stamp tap = one motif', S.stroke([{ x: 100, y: 100 }], { kind: 'stamp', size: 50 }).length === 1);

/* ۴) قلم شخصی */
var pts = S.presetProfile('leaf'); chk('preset', pts.length === 9 && pts[0][0] === 0 && pts[8][0] === 1);
S.setCustom('cp_test', { fa: 'آزمون', en: 'Test', pts: [[0, 0.1], [0.5, 1], [1, 0.2]] });
chk('custom registered', S.isPen('cp_test') && S.customList().length === 1);
chk('custom stroke', finite(S.stroke(path0(60, 600, 150), { kind: 'cp_test', size: 60, smooth: 2 })));
chk('profileW peak/ends', Math.abs(S.profileW([[0, 0.1], [0.5, 1], [1, 0.2]], 0.5) - 1) < 1e-6 && S.profileW([[0, 0.1], [1, 0.2]], 0) === 0.1);
S.removeCustom('cp_test'); chk('custom removed', !S.isPen('cp_test'));

/* ۵) پیش‌نمایش همهٔ قلم‌ها + رگرسیون */
var all = Object.keys(S.NIBS).concat(Object.keys(S.RIBBON_PENS), ['pencil', 'brush']), miss = all.filter(function (k) { var pv = S.previewPath(k); return !pv || !pv.d || !(pv.w > 0); });
chk('preview for ' + all.length + ' pens', miss.length === 0, miss.join(','));
all.forEach(function (k) { var o = { kind: k, size: 60, smooth: 2 }; if (k === 'stamp') o.stamp = { motif: 'leaf' }; if (!finite(S.stroke(path0(60, 600, 150), o))) { bad++; console.log('FAIL stroke', k); } });
console.log(bad ? 'FAILED ' + bad : 'ALL PASS');
process.exit(bad ? 1 : 0);
