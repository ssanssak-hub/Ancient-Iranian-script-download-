// ۳٫۰٫۳: شبیه‌سازی commitStroke واقعی؛ حلقهٔ تقریباً بستهٔ قلم دوسر/این‌لاین + خط دومی که روی آن می‌نشیند باید یک تکه شوند (نسخهٔ ۳٫۰٫۲: ۴ تکه)
const fs = require('fs'), path = require('path');
const FS = require('./loadall.js');
const WEB = process.env.FS_WEB || path.join(__dirname, '..', 'web');
{ const src = fs.readFileSync(path.join(WEB, 'js/ultra2.js'), 'utf8'); (0, eval)(src.slice(0, src.indexOf('var old = A.afterTools')) + '})(globalThis);'); }
const P = FS.editor.GlyphEditor.prototype;
function inside1(c, x, y) { let w = 0; const n = c.length; for (let i = 0; i < n; i++) { const a = c[i], b = c[(i + 1) % n]; if (a.y <= y) { if (b.y > y && (b.x - a.x) * (y - a.y) - (x - a.x) * (b.y - a.y) > 0) w++; } else if (b.y <= y && (b.x - a.x) * (y - a.y) - (x - a.x) * (b.y - a.y) < 0) w--; } return w !== 0; }
function overlapPairs(cs) { // تعداد جفت کانتور که نقطه‌ای از یکی داخل دیگری باشد (بدون در نظر گرفتن حفره‌های تو در تو)
  let k = 0; for (let i = 0; i < cs.length; i++) for (let j = 0; j < cs.length; j++) if (i !== j) { const hits = cs[i].filter(p => inside1(cs[j], p.x, p.y)).length; if (hits > 0 && hits < cs[i].length) { k++; break; } } return k; }
function mk(tool) { const g = { name: 't', adv: 1000, unicodes: [], contours: [] }; const e = Object.create(P); e.glyph = () => g; e.begin = e.end = e.draw = () => {}; e.defSize = () => 70; e.font = () => ({ upm: 1000 }); e.tool = tool; e.brush = { size: 70, smooth: 0, merge: false }; e.sel = {}; return { e, g }; }
const arc = (cx, cy, r, a0, a1, n) => { const o = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; o.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a), t: i * 15 }); } return o; };
const line = (x0, y0, x1, y1, n = 30) => { const r = []; for (let i = 0; i <= n; i++) { const t = i / n; r.push({ x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t, t: i * 20 }); } return r; };
function pieces(cs) { // رستر + شمارش اجزای متصل جوهر
  const S = 5, W = 200, H = 200, gr = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let tot = 0; for (const c of cs) { const n = c.length, X = 100 + x * S, Y = 100 + y * S; let w = 0; for (let i = 0; i < n; i++) { const a = c[i], b = c[(i + 1) % n]; if (a.y <= Y) { if (b.y > Y && (b.x - a.x) * (Y - a.y) - (X - a.x) * (b.y - a.y) > 0) w++; } else if (b.y <= Y && (b.x - a.x) * (Y - a.y) - (X - a.x) * (b.y - a.y) < 0) w--; } tot += w; } gr[y * W + x] = tot !== 0 ? 1 : 0; }
  let n = 0; const st = [];
  for (let i = 0; i < gr.length; i++) if (gr[i] === 1) { n++; gr[i] = 2; st.push(i); while (st.length) { const k = st.pop(), x = k % W, y = (k / W) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < W && ny < H && gr[ny * W + nx] === 1) { gr[ny * W + nx] = 2; st.push(ny * W + nx); } } } }
  return n;
}
let fail = 0;
for (const tool of ['hollow', 'inline']) {
  const { e, g } = mk(tool);
  e.stroke = arc(500, 500, 250, 0.3, 2 * Math.PI + 0.3 - 0.1, 90); e.commitStroke();          // دایرهٔ تقریباً بسته: انتها نزدیک ابتدا
  const afterLoop = g.contours.length, ov1 = overlapPairs(g.contours);
  e.stroke = line(500, 500, 745, 500); e.commitStroke();                                  // خط دوم که روی حلقه می‌نشیند
  const ov2 = overlapPairs(g.contours);
  const ok = ov1 === 0 && ov2 === 0 && pieces(g.contours) === 1; if (!ok) fail++;
  const comps = pieces(g.contours);
  console.log(tool.padEnd(7), 'contours after loop', afterLoop, '| overlapping pairs after loop', ov1, 'after T-join', ov2, '| connected pieces', comps, ok ? 'OK' : 'FAIL');
}
process.exit(fail ? 1 : 0);
