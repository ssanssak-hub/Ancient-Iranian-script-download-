// قلم خوشنویسی و قلم‌های تازه: بررسی درستی جاروب نوک با نمونه‌برداری (نقطه در ناحیهٔ پرشده با قاعدهٔ nonzero)
const fs0 = require('fs'); globalThis.window = undefined; (0, eval)(fs0.readFileSync('/tmp/oldweb/web/js/shapes.js', 'utf8')); const FS = globalThis.FS;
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

process.exit(0);
