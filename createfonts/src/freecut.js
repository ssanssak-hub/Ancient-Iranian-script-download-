/* Free Cut 3.0.6 — برش آزاد، جابه‌جایی قطعه‌های جداشده و اتصال قطعه‌ها
   ─ برش آزاد (✂️): با انگشت هر مسیر دلخواه (باز یا بسته) روی طرح بکشید؛ طرح در طول آن مسیر با یک شکاف باریک
     (فاصلهٔ برش) بریده می‌شود و قطعه‌ها «مستقل» می‌مانند (دوباره ادغام نمی‌شوند). مسیر بسته = بریدن یک تکه از میان طرح.
   ─ جابه‌جایی قطعه (✥): لمس داخل یا لبهٔ یک قطعه، کل قطعه (با حفره‌هایش) را برمی‌دارد و می‌کشد.
   ─ اتصال (🔗): چسباندن (نزدیک‌ترین نقطه‌ها به‌هم می‌رسند و یکی می‌شوند)، پل‌زدن (تکهٔ رابط) و ادغام هم‌پوشان.
   موتور: همان unionContours (ultra2.js) با Boolean «تفریق»؛ توابع محض قبل از بخش UI روی FS.fcut می‌روند تا بدون UI تست شوند. */
(function (root) {
'use strict';
var FS = root.FS = root.FS || {};
var U = function () { return root.StudioUltraPlus; };

/* ---------- ابزارک‌ها ---------- */
function clone(o) { return JSON.parse(JSON.stringify(o)); }
function finish(cs) { var g = { contours: cs }; FS.editor.normalizeGlyph(g); return g.contours; }
function flat(c) { return FS.geo.flatten(c, 6); }
function polyArea(p) { return FS.geo.area(p); }
function bboxOf(cs) { var b = { x0: 1e18, y0: 1e18, x1: -1e18, y1: -1e18 }; cs.forEach(function (c) { c.forEach(function (p) { if (p.x < b.x0) b.x0 = p.x; if (p.x > b.x1) b.x1 = p.x; if (p.y < b.y0) b.y0 = p.y; if (p.y > b.y1) b.y1 = p.y; }); }); return b.x0 > b.x1 ? null : b; }
function segDist(p, a, b) { var dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l)) : 0, qx = a.x + t * dx, qy = a.y + t * dy; return { d: Math.hypot(p.x - qx, p.y - qy), x: qx, y: qy }; }

/* ---------- ساده‌سازی مسیر (Ramer–Douglas–Peucker) ---------- */
function rdp(pts, tol) {
  if (pts.length < 3) return pts.slice();
  var keep = new Array(pts.length), stack = [[0, pts.length - 1]]; keep[0] = keep[pts.length - 1] = true;
  while (stack.length) {
    var s = stack.pop(), a = pts[s[0]], b = pts[s[1]], best = -1, bd = tol;
    for (var i = s[0] + 1; i < s[1]; i++) { var d = segDist(pts[i], a, b).d; if (d > bd) { bd = d; best = i; } }
    if (best >= 0) { keep[best] = true; stack.push([s[0], best], [best, s[1]]); }
  }
  return pts.filter(function (_, i) { return keep[i]; });
}

/* ---------- نوار برش: اجتماع مستطیل‌های هر پاره + هشت‌ضلعی در هر گره (همه ساعتگرد) ---------- */
function ribbon(poly, width) {
  var h = width / 2, parts = [], i, k;
  for (i = 0; i + 1 < poly.length; i++) {
    var a = poly[i], b = poly[i + 1], dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy); if (L < 1e-6) continue;
    var nx = -dy / L * h, ny = dx / L * h;
    parts.push([{ x: a.x + nx, y: a.y + ny, on: true }, { x: b.x + nx, y: b.y + ny, on: true }, { x: b.x - nx, y: b.y - ny, on: true }, { x: a.x - nx, y: a.y - ny, on: true }]);
  }
  poly.forEach(function (p) { var o = []; for (k = 0; k < 8; k++) { var ang = -k * Math.PI / 4; o.push({ x: p.x + Math.cos(ang) * h * 1.0824, y: p.y + Math.sin(ang) * h * 1.0824, on: true }); } parts.push(o); });
  var up = U(); if (up && up.unionContours && parts.length > 1) { try { var r = up.unionContours(clone(parts)); if (r && r.contours && r.contours.length) return r.contours; } catch (e) { } }
  return parts;
}

/* ---------- گروه‌بندی کانتورها به «قطعه» (بیرونی + حفره‌هایش) ---------- */
function groups(cs) {
  var polys = cs.map(flat), n = cs.length, ar = polys.map(function (p) { return Math.abs(polyArea(p)); }), parent = [], depth = [], i, j;
  for (i = 0; i < n; i++) {
    var pt = polys[i][0], best = -1, ba = Infinity, d = 0; if (!pt) { parent.push(-1); depth.push(0); continue; }
    for (j = 0; j < n; j++) { if (i === j || ar[j] <= ar[i]) continue; if (FS.geo.winding([polys[j]], pt.x, pt.y) !== 0) { d++; if (ar[j] < ba) { ba = ar[j]; best = j; } } }
    parent.push(best); depth.push(d);
  }
  var map = {}, out = [];
  for (i = 0; i < n; i++) {
    var root = (depth[i] % 2 === 0 || parent[i] < 0) ? i : parent[i];
    if (!map[root]) { map[root] = { root: root, members: [] }; out.push(map[root]); }
    map[root].members.push(i);
  }
  out.forEach(function (g) { g.area = ar[g.root]; });
  return out;
}
function groupOf(gs, ci) { for (var i = 0; i < gs.length; i++) if (gs[i].members.indexOf(ci) >= 0) return gs[i]; return null; }
/* قطعهٔ زیر یک نقطه: ابتدا داخل (کوچک‌ترین)، وگرنه نزدیک‌ترین لبه تا tol. خروجی: شیء گروه یا null */
function groupAt(cs, x, y, tol) {
  var gs = groups(cs), polys = cs.map(flat), best = null, ba = Infinity;
  gs.forEach(function (g) { var ps = g.members.map(function (i) { return polys[i]; }); if (FS.geo.winding(ps, x, y) !== 0 && g.area < ba) { ba = g.area; best = g; } });
  if (best || !tol) return best;
  var bd = tol;
  gs.forEach(function (g) { g.members.forEach(function (i) { var p = polys[i], m = p.length; for (var k = 0; k < m; k++) { var d = segDist({ x: x, y: y }, p[k], p[(k + 1) % m]).d; if (d < bd) { bd = d; best = g; } } }); });
  return best;
}

/* ---------- برش آزاد ---------- */
/* pts: [{x,y}] به واحد فونت. o: {gap, extend, closeTol, only:[اندیس کانتور]} */
function cut(g, pts, o) {
  o = o || {}; var up = U(); if (!up || !up.unionContours) return { ok: false, msg: 'engine' };
  var gap = Math.max(1.5, +o.gap || 6), p = [];
  (pts || []).forEach(function (q) { var l = p[p.length - 1]; if (!l || Math.hypot(q.x - l.x, q.y - l.y) > 0.5) p.push({ x: q.x, y: q.y }); });
  var len = 0; for (var i = 1; i < p.length; i++) len += Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y);
  if (p.length < 2 || len < gap * 2) return { ok: false, msg: 'short' };
  var closed = !!(o.closeTol && p.length >= 4 && Math.hypot(p[0].x - p[p.length - 1].x, p[0].y - p[p.length - 1].y) <= o.closeTol && len > o.closeTol * 3);
  if (closed) p.push({ x: p[0].x, y: p[0].y });
  else if (o.extend > 0) { /* ادامهٔ دو سر خط در جهت خودش تا دست‌لرزی کاربر برش را ناقص نگذارد */
    var back = function (arr) { var e = arr[arr.length - 1], k = arr.length - 2; while (k > 0 && Math.hypot(arr[k].x - e.x, arr[k].y - e.y) < o.extend * 0.6) k--; var d = { x: e.x - arr[k].x, y: e.y - arr[k].y }, L = Math.hypot(d.x, d.y); return L > 1e-6 ? { x: e.x + d.x / L * o.extend, y: e.y + d.y / L * o.extend } : null; };
    var tail = back(p), head = back(p.slice().reverse()); if (tail) p.push(tail); if (head) p.unshift(head);
  }
  p = rdp(p, Math.max(0.8, gap * 0.5));
  var cs = g.contours || [], only = o.only && o.only.length ? o.only : null, keep = [], tg = [];
  cs.forEach(function (c, i) { ((!only || only.indexOf(i) >= 0) ? tg : keep).push(clone(c)); });
  if (!tg.length) return { ok: false, msg: 'select' };
  var rb = ribbon(p, gap), bt = bboxOf(tg), br = bboxOf(rb);
  if (!bt || !br || bt.x0 > br.x1 || br.x0 > bt.x1 || bt.y0 > br.y1 || br.y0 > bt.y1) return { ok: false, msg: 'nocross' };
  var all = tg.concat(clone(rb)), n = tg.length, r;
  try { r = up.unionContours(all, { op: 'subtract', isB: function (cid) { return cid >= n; } }); } catch (e) { return { ok: false, msg: String(e && e.message || e) }; }
  if (!r || r.fail) return { ok: false, msg: r && r.fail || 'fail' };
  var out = (r.contours || []).filter(function (c) { return c.length >= 3; });
  if (!out.length) return { ok: false, msg: 'empty' };
  var aBefore = 0, aAfter = 0; tg.forEach(function (c) { aBefore += polyArea(flat(c)); }); out.forEach(function (c) { aAfter += polyArea(flat(c)); });
  if (Math.abs(Math.abs(aBefore) - Math.abs(aAfter)) < gap * 0.5) return { ok: false, msg: 'nocross' };
  var before = groups(tg).length; g.contours = finish(keep.concat(out));
  var after = groups(out).length; return { ok: true, before: before, after: after, closed: closed };
}

/* ---------- نزدیک‌ترین زوج نقطه میان دو مجموعه چندضلعی؛ و آزمون برخورد ---------- */
function nearest(PA, PB) {
  var best = { d: Infinity }, i, j, k, m;
  function scan(P, Q, swap) {
    P.forEach(function (pa) { for (i = 0; i < pa.length; i++) { var v = pa[i]; Q.forEach(function (qb) { m = qb.length; for (k = 0; k < m; k++) { var r = segDist(v, qb[k], qb[(k + 1) % m]); if (r.d < best.d) best = swap ? { d: r.d, a: { x: r.x, y: r.y }, b: { x: v.x, y: v.y } } : { d: r.d, a: { x: v.x, y: v.y }, b: { x: r.x, y: r.y } }; } }); } });
  }
  scan(PA, PB, false); scan(PB, PA, true); return best;
}
function touches(PA, PB) {
  var i, j, k, m;
  for (i = 0; i < PA.length; i++) for (j = 0; j < PB.length; j++) {
    var a = PA[i], b = PB[j]; for (k = 0; k < a.length; k++) for (m = 0; m < b.length; m++) if (FS.geo.segInt(a[k], a[(k + 1) % a.length], b[m], b[(m + 1) % b.length])) return true;
  }
  var pa = PA[0] && PA[0][0], pb = PB[0] && PB[0][0];
  return !!((pb && FS.geo.winding(PA, pb.x, pb.y) !== 0) || (pa && FS.geo.winding(PB, pa.x, pa.y) !== 0));
}
function movePts(cs, dx, dy) { cs.forEach(function (c) { c.forEach(function (p) { p.x += dx; p.y += dy; }); }); }

/* ---------- اتصال قطعه‌ها ---------- */
/* sel: اندیس کانتورهای انتخاب‌شده (هر قطعه با حفره‌هایش). mode: snap | bridge | merge. o: {overlap, width} */
function join(g, sel, mode, o) {
  o = o || {}; var up = U(); if (!up || !up.unionContours) return { ok: false, msg: 'engine' };
  var cs = g.contours, gs = groups(cs), pick = [], seen = {};
  (sel || []).forEach(function (ci) { var gr = groupOf(gs, ci); if (gr && !seen[gr.root]) { seen[gr.root] = 1; pick.push(gr); } });
  if (pick.length < 2) return { ok: false, msg: 'need2' };
  var inSel = {}; pick.forEach(function (gr) { gr.members.forEach(function (i) { inSel[i] = 1; }); });
  var keep = []; cs.forEach(function (c, i) { if (!inSel[i]) keep.push(clone(c)); });
  /* قطعهٔ بزرگ‌تر لنگر است و جابه‌جا نمی‌شود */
  pick.sort(function (a, b) { return b.area - a.area; });
  var items = pick.map(function (gr) { return gr.members.map(function (i) { return clone(cs[i]); }); });
  var cl0 = clone(items.shift()), rest = items.map(function (it) { return clone(it); }), width = Math.max(4, o.width || 40);
  /* چسباندن: نخست دقیقاً تا لمس (برای بازگرداندن بی‌کم‌وکاست برش)، اگر یکی نشد با ۲ واحد هم‌پوشانی */
  var tries = o.overlap != null ? [o.overlap] : (mode === 'snap' ? [0, 2] : [2]), res = null, t;
  for (t = 0; t < tries.length; t++) { res = joinOnce(cl0, rest, mode, tries[t], width, up); if (res.ok && (mode !== 'snap' || groups(res.merged).length === 1 || t === tries.length - 1)) break; }
  if (!res || !res.ok) return res || { ok: false, msg: 'fail' };
  var nGroups = groups(res.merged).length;
  if (mode === 'merge' && nGroups >= pick.length) return { ok: false, msg: 'nooverlap' };
  g.contours = finish(keep.concat(res.merged));
  return { ok: true, before: pick.length, after: nGroups, moved: res.joined };
}
function joinOnce(cluster0, itemsIn, mode, ovl, width, up) {
  var cluster = clone(cluster0), items = clone(itemsIn), extra = [], joined = 0;
  if (mode !== 'merge') {
    while (items.length) {
      var CP = cluster.map(flat), bi = -1, bn = null;
      items.forEach(function (it, k) { var nr = touches(CP, it.map(flat)) ? { d: 0 } : nearest(CP, it.map(flat)); if (!bn || nr.d < bn.d) { bn = nr; bi = k; } });
      var it = items.splice(bi, 1)[0];
      if (bn.d > 1e-6) {
        var vx = bn.a.x - bn.b.x, vy = bn.a.y - bn.b.y, d = bn.d;
        if (mode === 'snap') { var k2 = (d + ovl) / d; movePts(it, vx * k2, vy * k2); joined++; }
        else { /* پل: مستطیلی به عرض width میان دو نقطه، با ۲ واحد نفوذ به هر دو سو */
          var ux = vx / d, uy = vy / d, nx = -uy * width / 2, ny = ux * width / 2, ax = bn.a.x + ux * ovl, ay = bn.a.y + uy * ovl, bx = bn.b.x - ux * ovl, by = bn.b.y - uy * ovl;
          extra.push([{ x: bx + nx, y: by + ny, on: true }, { x: ax + nx, y: ay + ny, on: true }, { x: ax - nx, y: ay - ny, on: true }, { x: bx - nx, y: by - ny, on: true }]);
          joined++;
        }
      }
      cluster = cluster.concat(it);
    }
  } else { items.forEach(function (it) { cluster = cluster.concat(it); }); }
  /* جهت پل همیشه ساعتگرد (مثل کانتورهای بیرونی) */
  extra.forEach(function (c) { if (polyArea(c) > 0) c.reverse(); });
  var all = cluster.concat(extra), r;
  try { r = up.unionContours(all); } catch (e) { return { ok: false, msg: String(e && e.message || e) }; }
  if (!r || r.fail) return { ok: false, msg: r && r.fail || 'fail' };
  var merged = r.same ? all : (r.contours || []).filter(function (c) { return c.length >= 3; });
  return { ok: true, merged: merged, joined: joined };
}

function moveGroups(g, sel, dx, dy) {
  var gs = groups(g.contours), seen = {}, n = 0;
  (sel || []).forEach(function (ci) { var gr = groupOf(gs, ci); if (gr && !seen[gr.root]) { seen[gr.root] = 1; gr.members.forEach(function (i) { movePts([g.contours[i]], dx, dy); }); n++; } });
  return n;
}

FS.fcut = { cut: cut, join: join, groups: groups, groupAt: groupAt, groupOf: groupOf, ribbon: ribbon, rdp: rdp, nearest: nearest, touches: touches, moveGroups: moveGroups };
if (typeof module !== 'undefined') module.exports = FS;

/* ================= رابط ویرایشگر ================= */
var A = root.StudioApp; if (!A || !root.document) return;
var GE = FS.editor && FS.editor.GlyphEditor && FS.editor.GlyphEditor.prototype;
function T(a, b) { return A.T(a, b); }
function msg(m) {
  return { select: T('کانتوری برای برش پیدا نشد', 'No contour to cut'), short: T('مسیر برش خیلی کوتاه است', 'Cut path too short'), nocross: T('مسیر برش طرح را قطع نمی‌کند', 'The cut path does not touch the shape'), empty: T('برش همهٔ طرح را پاک می‌کرد؛ فاصلهٔ برش را کمتر کنید', 'The cut would erase the shape; reduce the cut gap'), need2: T('دست‌کم دو قطعه را با ابزار ✥ انتخاب کنید (چندقطعه روشن)', 'Select at least two pieces with ✥ (multi-piece on)'), nooverlap: T('قطعه‌های انتخاب‌شده هم‌پوشانی ندارند؛ «چسباندن» یا «پل» را بزنید', 'Selected pieces do not overlap; use Snap or Bridge'), engine: 'engine unavailable' }[m] || (T('ناموفق: ', 'Failed: ') + m);
}
function selContours(ed) { var o = {}; Object.keys(ed.sel).forEach(function (k) { o[+k.split(':')[0]] = 1; }); return Object.keys(o).map(Number); }
function opts(ed) { var d = ed.fcOpts; if (!d) { var f = ed.font(); d = ed.fcOpts = { gap: Math.max(3, Math.round((f && f.upm || 1000) * 0.006)), ext: true, onlySel: true, width: Math.round((f && f.upm || 1000) * 0.05), mode: 'snap' }; } return d; }
function allSel(ed, members) { var g = ed.glyph(); return members.every(function (ci) { return g.contours[ci].every(function (_, pi) { return ed.sel[ci + ':' + pi]; }); }); }
function addSel(ed, members, on) { var g = ed.glyph(); members.forEach(function (ci) { g.contours[ci].forEach(function (_, pi) { if (on) ed.sel[ci + ':' + pi] = 1; else delete ed.sel[ci + ':' + pi]; }); }); }
function startDrag(ed) { ed.begin(); ed.mode = 'drag'; ed.acc = { x: 0, y: 0 }; ed.dragPts = ed.selKeys().map(function (k) { var p = ed.pt(k); return { p: p, x: p.x, y: p.y }; }); ed.draw(); }
function pos(ed, e) { var r = ed.cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }

if (GE && !GE._fcut) {
  GE._fcut = true;
  var oDown = GE.down, oMove = GE.move, oUp = GE.up, oDraw = GE.draw;
  GE.down = function (e) {
    var t = this.tool, g = this.glyph();
    if (t === 'select' && g && Object.keys(this.ptrs).length === 0 && this.selKeys().length) { /* ابزار انتخاب: کشیدن داخل قطعهٔ کاملاً انتخاب‌شده، آن را جابه‌جا می‌کند */
      var q = pos(this, e);
      if (!this.hit(q.x, q.y)) {
        var gr = groupAt(g.contours, this.fx(q.x), this.fy(q.y), 0);
        if (gr && allSel(this, gr.members)) { this.cv.setPointerCapture(e.pointerId); this.ptrs[e.pointerId] = { x: q.x, y: q.y }; startDrag(this); return; }
      }
    }
    if (t !== 'fcut' && t !== 'piece') return oDown.call(this, e);
    this.tool = 'hand'; oDown.call(this, e); this.tool = t;
    if (this.mode !== 'pan' || !g) return; /* دو انگشت = زوم */
    var p = pos(this, e), multi = this.multi || this.pieceMulti;
    if (t === 'fcut') { this.mode = 'fcut'; this.fc = [{ x: this.fx(p.x), y: this.fy(p.y) }]; this.draw(); return; }
    var gp = groupAt(g.contours, this.fx(p.x), this.fy(p.y), 14 / this.v.s);
    if (!gp) { if (!multi) { this.sel = {}; this.draw(); } return; } /* لمس خالی: لغو انتخاب و پن */
    if (allSel(this, gp.members)) { if (multi) { addSel(this, gp.members, false); this.draw(); this.mode = null; return; } }
    else { if (!multi) this.sel = {}; addSel(this, gp.members, true); }
    startDrag(this); if (this.host.selChanged) this.host.selChanged();
  };
  GE.move = function (e) {
    oMove.call(this, e);
    if (this.mode !== 'fcut' || !this.fc) return;
    var p = pos(this, e), n = { x: this.fx(p.x), y: this.fy(p.y) }, l = this.fc[this.fc.length - 1];
    if (Math.hypot(n.x - l.x, n.y - l.y) * this.v.s >= 2) { this.fc.push(n); this.draw(); }
  };
  GE.up = function (e) {
    if (this.mode !== 'fcut') return oUp.call(this, e);
    delete this.ptrs[e.pointerId]; var pts = this.fc; this.fc = null; this.mode = null;
    var g = this.glyph(), o = opts(this);
    if (g && pts && pts.length > 1) {
      var only = o.onlySel ? selContours(this) : []; this.begin();
      var res = cut(g, pts, { gap: o.gap, extend: o.ext ? 16 / this.v.s : 0, closeTol: 18 / this.v.s, only: only });
      if (res.ok) { this.sel = {}; this.end(); A.toast((res.closed ? T('قطعه‌ای از طرح بریده شد ✔', 'A piece was cut out ✔') : T('برش انجام شد ✔', 'Cut done ✔')) + ' (' + res.after + ' ' + T('قطعه', 'pieces') + ')'); }
      else { this._before = null; A.toast(msg(res.msg)); }
    }
    this.draw();
  };
  GE.draw = function () {
    var g = this.glyph();
    if (this.tool === 'piece' && g && this.ctx && this.W) { /* رنگ‌آمیزی قطعه‌های انتخاب‌شده زیر نقطه‌ها */
      oDraw.apply(this, arguments);
      var ci = selContours(this).filter(function (i) { return g.contours[i]; });
      if (ci.length) { var c = this.ctx, d = this.dpr || 1, s = this.v.s; c.save(); c.setTransform(d * s, 0, 0, -d * s, d * this.v.ox, d * this.v.oy); c.fillStyle = 'rgba(239,68,68,.16)'; c.fill(new Path2D(FS.geom.pathD(ci.map(function (i) { return g.contours[i]; }), false)), 'nonzero'); c.restore(); }
    } else oDraw.apply(this, arguments);
    if (this.mode === 'fcut' && this.fc && this.fc.length && this.ctx) {
      var x = this.ctx, self = this, o = opts(this), closing = this.fc.length > 3 && Math.hypot(this.fc[0].x - this.fc[this.fc.length - 1].x, this.fc[0].y - this.fc[this.fc.length - 1].y) * this.v.s < 18;
      x.save(); x.lineCap = 'round'; x.lineJoin = 'round';
      x.strokeStyle = 'rgba(225,29,72,.28)'; x.lineWidth = Math.max(3, o.gap * this.v.s); x.beginPath(); this.fc.forEach(function (q, i) { var px = self.X(q.x), py = self.Y(q.y); if (i) x.lineTo(px, py); else x.moveTo(px, py); }); x.stroke();
      x.strokeStyle = '#e11d48'; x.lineWidth = 2; x.setLineDash([6, 4]); x.stroke(); x.setLineDash([]);
      x.fillStyle = closing ? '#16a34a' : '#e11d48'; x.beginPath(); x.arc(this.X(this.fc[0].x), this.Y(this.fc[0].y), closing ? 9 : 5, 0, 6.3); x.fill(); x.restore();
    }
  };
}

var oldAE = A.afterEdit;
A.afterEdit = function (ed) {
  if (oldAE) oldAE(ed);
  var main = document.getElementById('main'), tl1 = document.getElementById('tl1'); if (!main || !tl1 || document.getElementById('fcPanel')) return;
  var o = opts(ed), $ = function (id) { return document.getElementById(id); };
  function syncOn() { document.querySelectorAll('#tl1 button,#tl1b button[data-t]').forEach(function (x) { x.classList.toggle('on', x.dataset.t === ed.tool); }); }
  function setTool(name) { ed.setTool(name); var t3 = $('tl3'); if (t3) t3.hidden = true; syncOn(); }
  function tbtn(id, label, tool) { var b = document.createElement('button'); b.className = 'b' + (ed.tool === tool ? ' on' : ''); b.id = id; if (tool) b.dataset.t = tool; b.textContent = label; return b; }
  var bCut = tbtn('fcTbCut', '✂️ ' + T('برش آزاد', 'Free cut'), 'fcut'), bPc = tbtn('fcTbPiece', '✥ ' + T('جابه‌جایی قطعه', 'Move piece'), 'piece'), bJoin = tbtn('fcTbJoin', '🔗 ' + T('اتصال قطعات', 'Join pieces'), null);
  bCut.onclick = function () { setTool('fcut'); A.toast(T('روی طرح هر مسیری بکشید تا بریده شود؛ مسیر بسته = بریدن یک تکه', 'Draw any path across the shape to cut it; a closed loop cuts a piece out')); };
  bPc.onclick = function () { setTool('piece'); A.toast(T('روی یک قطعه بزنید و بکشید تا جابه‌جا شود', 'Tap a piece and drag to move it')); };
  tl1.appendChild(bCut); tl1.appendChild(bPc); tl1.appendChild(bJoin);

  var d = document.createElement('details'); d.id = 'fcPanel';
  function btn(id, label) { return '<button class="b" id="' + id + '">' + label + '</button>'; }
  d.innerHTML = '<summary>✂️ ' + T('برش آزاد و اتصال قطعات', 'Free cut & join pieces') + '</summary>' +
    '<div class="muted">' + T('۱) «برش آزاد» را بزنید و روی طرح خطی دلخواه بکشید. ۲) با «جابه‌جایی قطعه» هر تکه را بکشید. ۳) برای وصل‌کردن، چند قطعه را انتخاب کنید (چندقطعه روشن) و «اتصال» را بزنید.', '1) Pick Free cut and draw any line over the shape. 2) Use Move piece to drag each part. 3) To reconnect, select several pieces (multi-piece on) and press Join.') + '</div>' +
    '<div class="row">' + btn('fcCut', '✂️ ' + T('برش آزاد', 'Free cut')) + btn('fcPc', '✥ ' + T('جابه‌جایی قطعه', 'Move piece')) + btn('fcMulti', '☑️ ' + T('چندقطعه', 'Multi-piece')) + btn('fcSel', '▣ ' + T('انتخاب همهٔ قطعه‌ها', 'Select all pieces')) + '</div>' +
    '<div class="row"><label class="f">' + T('فاصلهٔ برش (واحد فونت)', 'Cut gap (units)') + '<input id="fcGap" type="number" min="2" step="1" value="' + o.gap + '"></label>' +
    '<label class="chk"><input type="checkbox" id="fcExt"' + (o.ext ? ' checked' : '') + '>' + T('ادامهٔ خودکار دو سر خط', 'Auto-extend line ends') + '</label>' +
    '<label class="chk"><input type="checkbox" id="fcOnly"' + (o.onlySel ? ' checked' : '') + '>' + T('اگر قطعه‌ای انتخاب شده فقط همان بریده شود', 'Cut only the selected piece, if any') + '</label></div>' +
    '<div class="row"><span class="muted">🔗 ' + T('اتصال', 'Join') + '</span>' + btn('fcSnap', '🧲 ' + T('چسباندن و یکی‌کردن', 'Snap & weld')) + btn('fcBridge', '🌉 ' + T('پل‌زدن', 'Bridge')) + btn('fcMerge', '⊎ ' + T('ادغام هم‌پوشان', 'Merge overlapping')) + '</div>' +
    '<div class="row"><label class="f">' + T('عرض پل', 'Bridge width') + '<input id="fcW" type="number" min="4" step="1" value="' + o.width + '"></label>' +
    '<label class="f">' + T('حالت دکمهٔ 🔗 نوار ابزار', 'Mode of the 🔗 toolbar button') + '<select id="fcMode"><option value="snap">' + T('چسباندن', 'Snap') + '</option><option value="bridge">' + T('پل', 'Bridge') + '</option><option value="merge">' + T('ادغام', 'Merge') + '</option></select></label></div>';
  main.appendChild(d);
  var q = function (id) { return d.querySelector('#' + id); };
  q('fcGap').onchange = function () { o.gap = Math.max(2, +this.value || o.gap); this.value = o.gap; };
  q('fcExt').onchange = function () { o.ext = this.checked; }; q('fcOnly').onchange = function () { o.onlySel = this.checked; };
  q('fcW').onchange = function () { o.width = Math.max(4, +this.value || o.width); this.value = o.width; };
  q('fcMode').onchange = function () { o.mode = this.value; };
  q('fcCut').onclick = bCut.onclick; q('fcPc').onclick = bPc.onclick;
  q('fcMulti').onclick = function () { ed.pieceMulti = !ed.pieceMulti; this.classList.toggle('on', ed.pieceMulti); bPc.title = ''; A.toast(ed.pieceMulti ? T('چندقطعه: روشن (هر لمس یک قطعه به انتخاب اضافه/کم می‌کند)', 'Multi-piece on (each tap adds/removes a piece)') : T('چندقطعه: خاموش', 'Multi-piece off')); };
  q('fcSel').onclick = function () { var g = ed.glyph(); if (!g) return; ed.sel = {}; g.contours.forEach(function (c, ci) { c.forEach(function (_, pi) { ed.sel[ci + ':' + pi] = 1; }); }); setTool('piece'); ed.draw(); };
  function doJoin(mode) {
    var g = ed.glyph(); if (!g) return; ed.begin(); var r;
    try { r = join(g, selContours(ed), mode, { width: o.width }); } catch (e) { r = { ok: false, msg: String(e && e.message || e) }; }
    if (!r.ok) { ed._before = null; A.toast(msg(r.msg)); return; }
    ed.sel = {}; ed.end(); ed.draw(); A.toast(T('قطعه‌ها وصل شدند ✔', 'Pieces joined ✔') + ' (' + r.after + ' ' + T('قطعه', 'pieces') + ')');
  }
  q('fcSnap').onclick = function () { doJoin('snap'); }; q('fcBridge').onclick = function () { doJoin('bridge'); }; q('fcMerge').onclick = function () { doJoin('merge'); };
  bJoin.onclick = function () { doJoin(o.mode || 'snap'); };
};
})(typeof window !== 'undefined' ? window : globalThis);
