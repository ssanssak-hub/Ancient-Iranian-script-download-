// قلم خوشنویسی و قلم‌های تازه: بررسی درستی جاروب نوک با نمونه‌برداری (نقطه در ناحیهٔ پرشده با قاعدهٔ nonzero)
const FS = require('./loadall.js');
function inside(contours, x, y) { let w = 0; for (const c of contours) { const n = c.length; for (let i = 0; i < n; i++) { const a = c[i], b = c[(i + 1) % n];
  if (a.y <= y) { if (b.y > y && (b.x - a.x) * (y - a.y) - (x - a.x) * (b.y - a.y) > 0) w++; } else if (b.y <= y && (b.x - a.x) * (y - a.y) - (x - a.x) * (b.y - a.y) < 0) w--; } } return w !== 0; }
// مسیر خودبرخوردکننده (حلقهٔ هشت) با حرکت رفت‌وبرگشتی
const raw = []; for (let t = 0; t <= 1; t += 0.01) raw.push({ x: 500 + 400 * Math.sin(2 * Math.PI * t), y: 500 + 300 * Math.sin(4 * Math.PI * t), t: t * 1000 });
const size = 120, angle = 35;
// حقیقت زمینی: x در ناحیه است اگر نقطه‌ای روی مسیر باشد که x - p داخل نوک باشد (نوک = مستطیل زاویه‌دار)
const nibIn = (dx, dy, L, T, a) => { const c = Math.cos(-a * Math.PI / 180), s = Math.sin(-a * Math.PI / 180), u = dx * c - dy * s, v = dx * s + dy * c; return Math.abs(u) <= L / 2 && Math.abs(v) <= T / 2; };
const dense = []; for (let t = 0; t <= 1; t += 0.0005) dense.push({ x: 500 + 400 * Math.sin(2 * Math.PI * t), y: 500 + 300 * Math.sin(4 * Math.PI * t) });
function truth(x, y) { for (const p of dense) if (nibIn(x - p.x, y - p.y, size, size * 0.12, angle)) return true; return false; }
function score(cs) { let miss = 0, extra = 0, n = 0; for (let x = 20; x < 1000; x += 9) for (let y = 120; y < 880; y += 9) { const g = truth(x, y), s = inside(cs, x, y); n++; if (g && !s) miss++; if (!g && s) extra++; } return { n, miss, extra }; }
const out = FS.shapes.stroke(raw, { kind: 'calli', size, angle, smooth: 0 });
const r = score(out);
console.log('calli: contours', out.length, 'sample points', r.n, 'missing (pen eaten):', r.miss, 'extra:', r.extra);
const bad = r.miss > r.n * 0.004 || r.extra > r.n * 0.004;
// ‌قلم‌های تازه: هر کدام خروجی معتبر بدهند، بدون مختصات NaN و با جهت یکسان برای مکعب‌های جاروبی
for (const k of ['naskh', 'nastaliq', 'thuluth', 'marker', 'pointed', 'taper', 'hollow', 'brush', 'pencil']) {
  const cs = FS.shapes.stroke(raw, { kind: k, size, smooth: 2 }), okNum = cs.every(c => c.every(p => isFinite(p.x) && isFinite(p.y)));
  const areas = cs.map(c => FS.shapes.area(c)); console.log(k.padEnd(9), 'contours', String(cs.length).padStart(3), 'finite', okNum, 'areas sign:', k === 'hollow' ? areas.map(a => a < 0 ? 'CW' : 'CCW').join(',') : [...new Set(areas.map(a => a < 0 ? 'CW' : 'CCW'))].join(','));
}
const dot = FS.shapes.stroke([{ x: 300, y: 300 }], { kind: 'calli', size, angle }); console.log('single tap → nib dot contours:', dot.length, 'points', dot[0].length);
process.exit(bad ? 1 : 0);
