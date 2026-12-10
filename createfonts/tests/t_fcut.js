/* تست برش آزاد / جابه‌جایی قطعه / اتصال (۳.۰.۶) — اجرا از پوشهٔ بازشدهٔ font-studio:  node tests/t_fcut.js */
var vm = require('vm'), fs = require('fs'), path = require('path'), dir = path.join(__dirname, '..', 'web', 'js') + path.sep;
var ctx = { console: console, Math: Math, JSON: JSON, Object: Object, Array: Array, Date: Date, Number: Number, String: String, isFinite: isFinite, parseInt: parseInt, parseFloat: parseFloat, Uint8Array: Uint8Array, Uint16Array: Uint16Array, Uint32Array: Uint32Array, Int8Array: Int8Array, Int16Array: Int16Array, Int32Array: Int32Array, Float32Array: Float32Array, Float64Array: Float64Array, Map: Map, Set: Set, TextDecoder: TextDecoder, TextEncoder: TextEncoder, DataView: DataView, ArrayBuffer: ArrayBuffer, Symbol: Symbol, Promise: Promise, Error: Error, RegExp: RegExp };
ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
['macnames.js', 'sfnt.js', 'cff.js', 'export.js', 'fsgeom.js', 'shapes.js', 'editor.js', 'ultra2.js', 'freecut.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(dir + f, 'utf8'), ctx, { filename: f }); });
var F = ctx.FS.fcut, bad = 0, geo = ctx.FS.geo, U = ctx.StudioUltraPlus;
function chk(n, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + n + (extra ? '  ' + extra : '')); if (!ok) bad++; }
function rect(x0, y0, x1, y1) { return [{ x: x0, y: y0, on: true }, { x: x0, y: y1, on: true }, { x: x1, y: y1, on: true }, { x: x1, y: y0, on: true }]; } /* ساعتگرد */
function hole(x0, y0, x1, y1) { return rect(x0, y0, x1, y1).reverse(); }
function area(cs) { var s = 0; cs.forEach(function (c) { s += geo.area(geo.flatten(c, 6)); }); return Math.abs(s); }
function ng(cs) { return F.groups(cs).length; }
function G(cs) { return { name: 't', adv: 1000, contours: JSON.parse(JSON.stringify(cs)) }; }

/* ۱) برش موجی کامل: دو قطعهٔ مستقل */
var g = G([rect(0, 0, 400, 600)]), a0 = area(g.contours), i;
var wave = []; for (i = 0; i <= 30; i++) wave.push({ x: 200 + 40 * Math.sin(i / 3), y: -50 + i * 22 });
var r = F.cut(g, wave, { gap: 6, extend: 0 });
chk('wavy full cut -> 2 pieces', r.ok && ng(g.contours) === 2, JSON.stringify(r));
chk('area lost ≈ gap*height', Math.abs((a0 - area(g.contours)) - 6 * 600) < 6 * 600 * 0.35, 'lost ' + (a0 - area(g.contours)).toFixed(0));
var cxs = F.groups(g.contours).map(function (gr) { var b = 0, k = 0; gr.members.forEach(function (i) { geo.flatten(g.contours[i], 6).forEach(function (p) { b += p.x; k++; }); }); return b / k; }).sort(function (a, b) { return a - b; });
chk('pieces split left/right', cxs.length === 2 && cxs[0] < 200 && cxs[1] > 200, cxs.join(','));
var gg = JSON.parse(JSON.stringify(g)); U.removeOverlapGlyph(gg, {}); chk('pieces stay apart after removeOverlap', ng(gg.contours) === 2);

/* ۲) برش مستقیم عمودی */
g = G([rect(0, 0, 400, 600)]); r = F.cut(g, [{ x: 200, y: -80 }, { x: 200, y: 700 }], { gap: 6 });
chk('straight cut -> 2', r.ok && ng(g.contours) === 2);

/* ۳) حلقهٔ بسته: بریدن یک تکه از میان */
g = G([rect(0, 0, 600, 600)]); var loop = []; for (i = 0; i < 40; i++) loop.push({ x: 300 + 120 * Math.cos(i / 40 * 6.283), y: 300 + 120 * Math.sin(i / 40 * 6.283) }); loop.push({ x: 300 + 120, y: 300 + 3 });
r = F.cut(g, loop, { gap: 6, closeTol: 20, extend: 16 });
chk('closed loop -> island + outer', r.ok && r.closed && ng(g.contours) === 2, JSON.stringify(r) + ' contours ' + g.contours.length);
var isl = F.groupAt(g.contours, 300, 300, 0); chk('groupAt finds the island', !!isl && isl.members.length === 1);
var outer = F.groupAt(g.contours, 30, 30, 0); chk('groupAt finds the outer piece (with hole)', !!outer && outer.members.length === 2, outer && outer.members.length);
var n = F.moveGroups(g, [g.contours.indexOf(g.contours[isl.members[0]])], 700, 0);
chk('island moves alone', n === 1 && F.groupAt(g.contours, 1000, 300, 0) !== null);

/* ۴) شکاف ناقص (انتهای مسیر درون طرح) */
g = G([rect(0, 0, 400, 600)]); r = F.cut(g, [{ x: 200, y: -50 }, { x: 200, y: 400 }], { gap: 6, extend: 0 });
chk('slit keeps one piece', r.ok && ng(g.contours) === 1);

/* ۵) مسیر بیرون از طرح */
g = G([rect(0, 0, 400, 600)]); r = F.cut(g, [{ x: 800, y: 0 }, { x: 800, y: 500 }], { gap: 6 }); chk('outside path -> nocross', !r.ok && r.msg === 'nocross');
g = G([rect(0, 0, 400, 600)]); r = F.cut(g, [{ x: 100, y: 100 }, { x: 101, y: 100 }], { gap: 6 }); chk('tiny path -> short', !r.ok && r.msg === 'short');

/* ۶) طرح دارای حفره + فقط کانتور انتخاب‌شده */
g = G([rect(0, 0, 500, 600), hole(150, 200, 350, 400), rect(700, 0, 900, 600)]);
r = F.cut(g, [{ x: 250, y: -50 }, { x: 250, y: 700 }], { gap: 6, only: [0, 1] });
chk('cut through shape with hole (only sel)', r.ok && ng(g.contours) === 3, 'groups ' + ng(g.contours));
chk('other contour untouched', g.contours.some(function (c) { return c.length === 4 && c[0].x === 700; }));

/* ۷) اتصال: چسباندن قطعه‌های بریده */
g = G([rect(0, 0, 400, 600)]); a0 = area(g.contours); F.cut(g, [{ x: 200, y: -80 }, { x: 200, y: 700 }], { gap: 6 });
r = F.join(g, [0, 1], 'snap', {}); chk('snap rejoins cut pieces', r.ok && ng(g.contours) === 1, JSON.stringify(r));
chk('area restored (≤2%)', Math.abs(area(g.contours) - a0) / a0 < 0.02, area(g.contours) + ' vs ' + a0);

/* ۸) اتصال: دو مربع دور از هم */
g = G([rect(0, 0, 200, 200), rect(500, 40, 700, 240)]);
var gb = JSON.parse(JSON.stringify(g)); r = F.join(gb, [0, 1], 'snap', {}); chk('snap far squares -> 1', r.ok && ng(gb.contours) === 1, JSON.stringify(r));
gb = JSON.parse(JSON.stringify(g)); r = F.join(gb, [0, 1], 'bridge', { width: 60 }); chk('bridge far squares -> 1', r.ok && ng(gb.contours) === 1 && area(gb.contours) > area(g.contours), JSON.stringify(r));
gb = JSON.parse(JSON.stringify(g)); r = F.join(gb, [0, 1], 'merge', {}); chk('merge disjoint -> nooverlap', !r.ok && r.msg === 'nooverlap');
g = G([rect(0, 0, 300, 300), rect(200, 100, 500, 400)]); r = F.join(g, [0, 1], 'merge', {}); chk('merge overlapping -> 1', r.ok && ng(g.contours) === 1);
g = G([rect(0, 0, 300, 300)]); r = F.join(g, [0], 'snap', {}); chk('one piece -> need2', !r.ok && r.msg === 'need2');

/* ۹) سه قطعه پشت سر هم */
g = G([rect(0, 0, 100, 100), rect(300, 0, 400, 100), rect(700, 0, 800, 100)]); r = F.join(g, [0, 1, 2], 'snap', {}); chk('snap three pieces -> 1', r.ok && ng(g.contours) === 1);

/* ۱۰) قطعهٔ منحنی (نقطهٔ off) */
var q = [{ x: 0, y: 0, on: true }, { x: 0, y: 300, on: true }, { x: 150, y: 450, on: false }, { x: 300, y: 300, on: true }, { x: 300, y: 0, on: true }];
g = G([q]); r = F.cut(g, [{ x: 150, y: -50 }, { x: 150, y: 600 }], { gap: 6 }); chk('curved shape cut -> 2', r.ok && ng(g.contours) === 2, JSON.stringify(r));
console.log(bad ? 'FAILED ' + bad : 'ALL PASS'); process.exit(bad ? 1 : 0);
