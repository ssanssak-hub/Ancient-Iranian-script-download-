// قلم دوسر/این‌لاین: عبور از روی/زیر هم (۳٫۰٫۲)
// دو خط مورب که یکدیگر را قطع می‌کنند: بدون «زیرگذر» همه یک تکهٔ به‌هم‌چسبیده‌اند؛ با آن، خط زیرین در محل عبور دو تکه می‌شود (۳ تکهٔ مجزا).
const fs = require('fs'), path = require('path');
const FS = require('./loadall.js');
const WEB = process.env.FS_WEB || path.join(__dirname, '..', 'web');
{ const src = fs.readFileSync(path.join(WEB, 'js/ultra2.js'), 'utf8'); (0, eval)(src.slice(0, src.indexOf('var old = A.afterTools')) + '})(globalThis);'); }
const U = globalThis.StudioUltraPlus, knock = FS.editor.GlyphEditor.prototype.knockOut;
const line = (x0, y0, x1, y1) => { const r = []; for (let i = 0; i <= 30; i++) { const t = i / 30; r.push({ x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t, t: i * 20 }); } return r; };
function inside(cs, x, y) { let w = 0; for (const c of cs) { const n = c.length; for (let i = 0; i < n; i++) { const a = c[i], b = c[(i + 1) % n]; if (a.y <= y) { if (b.y > y && (b.x - a.x) * (y - a.y) - (x - a.x) * (b.y - a.y) > 0) w++; } else if (b.y <= y && (b.x - a.x) * (y - a.y) - (x - a.x) * (b.y - a.y) < 0) w--; } } return w !== 0; }
function components(cs) { // رستر + شمارش اجزای متصل
  const S = 4, W = 260, H = 260, g = new Uint8Array(W * H);
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) g[py * W + px] = inside(cs, 100 + px * S, 100 + py * S) ? 1 : 0;
  let n = 0; const st = [];
  for (let i = 0; i < g.length; i++) if (g[i] === 1) { n++; g[i] = 2; st.push(i); while (st.length) { const k = st.pop(), x = k % W, y = (k / W) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < W && ny < H && g[ny * W + nx] === 1) { g[ny * W + nx] = 2; st.push(ny * W + nx); } } } }
  return n;
}
let fail = 0;
for (const kind of ['hollow', 'inline']) {
  const A = FS.shapes.stroke(line(150, 150, 850, 850), { kind, size: 90, smooth: 0 }), B = FS.shapes.stroke(line(150, 850, 850, 150), { kind, size: 90, smooth: 0 });
  const fused = components([].concat(A, B));                      // رفتار قدیمی: ادغام
  const g = { contours: A.map(c => c.map(p => ({ x: p.x, y: p.y, on: p.on }))) };
  const ok = knock(g, B.body); g.contours = g.contours.concat(B);
  const woven = components(g.contours);
  const pass = ok && fused === 1 && woven === 3;
  if (!pass) fail++;
  console.log(kind.padEnd(7), 'knockOut', ok, '| fused components', fused, '| over/under components', woven, pass ? 'OK' : 'FAIL');
}
// خودبرخوردی: حلقهٔ تک‌خطی هم باید زیرگذر بسازد (حلقه‌دار: x=70θ-200 sinθ)
const loop = []; for (let th = 0; th <= 4 * Math.PI + 1e-6; th += 0.06) loop.push({ x: 100 + 70 * th - 200 * Math.sin(th), y: 420 - 200 * Math.cos(th), t: th * 100 });
const a = FS.shapes.stroke(loop, { kind: 'hollow', size: 70, smooth: 2, overUnder: false }), b = FS.shapes.stroke(loop, { kind: 'hollow', size: 70, smooth: 2 });
const finite = b.every(c => c.every(p => isFinite(p.x) && isFinite(p.y))); if (!(b.length > a.length - 1 && finite && b.body && b.body.length)) fail++;
console.log('self-loop: old contours', a.length, 'new contours', b.length, 'finite', finite);
process.exit(fail ? 1 : 0);
