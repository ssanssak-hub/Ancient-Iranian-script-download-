# قلم خوشنویسی و قلم‌های تازه با رویدادهای واقعی ماوس در ویرایشگر (Chromium)
import base64, json, math, os, http.server, threading, socketserver, functools
from playwright.sync_api import sync_playwright
WEB = os.environ.get('FS_WEB', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'web'))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=WEB)); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
ttf = base64.b64encode(open('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 'rb').read()).decode(); errs = []; res = {}
INSIDE = """(cs, x, y) => { let w = 0; for (const c of cs) { const n = c.length; for (let i = 0; i < n; i++) { const a = c[i], b = c[(i + 1) % n];
  if (a.y <= y) { if (b.y > y && (b.x - a.x) * (y - a.y) - (x - a.x) * (b.y - a.y) > 0) w++; } else if (b.y <= y && (b.x - a.x) * (y - a.y) - (x - a.x) * (b.y - a.y) < 0) w--; } } return w !== 0; }"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 420, 'height': 900})
    pg.route('**/__host/host.js', lambda r: r.fulfill(body='', content_type='application/javascript')); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:{port}/index.html'); pg.wait_for_timeout(300)
    pg.evaluate("async (b) => { const u = Uint8Array.from(atob(b), c => c.charCodeAt(0)); await StudioDebug.openBytes(u, 'dejavu.ttf'); StudioApp.closeModal(); }", ttf); pg.wait_for_timeout(700); pg.evaluate('StudioApp.closeModal()')
    pg.evaluate("(function(){ const S = StudioDebug.S; S.gi = S.font.glyphs.findIndex(g => g.name === 'space'); StudioDebug.go('edit'); })()"); pg.wait_for_timeout(400)
    pg.evaluate("(function(){ const ed = StudioDebug.S.ed; ed.setTool('calli'); ed.brush.size = 260; ed.brush.smooth = 0; ed.brush.angle = 35; ed.brush.merge = true; })()")
    box = pg.evaluate("(function(){ const c = document.getElementById('cv').getBoundingClientRect(); return {x: c.x, y: c.y, w: c.width, h: c.height}; })()")
    # شکل هشت با حرکت پیوسته روی بوم
    pts = []
    for i in range(0, 121):
        t = i / 120; pts.append((box['x'] + box['w'] * (0.5 + 0.28 * math.sin(2 * math.pi * t)), box['y'] + box['h'] * (0.5 + 0.2 * math.sin(4 * math.pi * t))))
    pg.mouse.move(*pts[0]); pg.mouse.down()
    for q in pts[1:]: pg.mouse.move(*q)
    pg.mouse.up(); pg.wait_for_timeout(200)
    res['calli'] = pg.evaluate("""(args) => { const ed = StudioDebug.S.ed, g = StudioDebug.S.font.glyphs[StudioDebug.S.gi]; const INSIDE = %s;
      const cs = FS.geom ? g.contours.map(c => FS.geom.normalized(c) || c) : g.contours; const flat = g.contours.map(c => FS.geo.flatten(c, 12));
      // نمونه‌برداری: نقطه‌های روی مسیر رسم‌شده باید داخل ناحیهٔ پر باشند (قلم خودش را نخورده باشد)
      const path = args.pts.map(p => ({ x: ed.fx(p[0] - args.box.x), y: ed.fy(p[1] - args.box.y) })); let covered = 0; path.forEach(p => { if (INSIDE(flat, p.x, p.y)) covered++; });
      return { contours: g.contours.length, points: g.contours.reduce((a, c) => a + c.length, 0), pathPointsCovered: covered, pathPoints: path.length }; }""" % INSIDE, {'pts': pts, 'box': box})
    # Undo
    pg.evaluate("StudioDebug.S.ed.host.undo && StudioDebug.S.ed.host.undo()"); 
    # قلم‌های تازه: هرکدام یک کشیدن کوتاه
    out = {}
    for tool in ['naskh', 'nastaliq', 'thuluth', 'marker', 'pointed', 'taper', 'hollow']:
        pg.evaluate("(t) => { const ed = StudioDebug.S.ed; ed.setTool(t); ed.brush.size = 200; ed.brush.smooth = 2; StudioDebug.S.font.glyphs[StudioDebug.S.gi].contours = []; ed.draw(); }", tool)
        a = (box['x'] + box['w'] * 0.25, box['y'] + box['h'] * 0.7); c = (box['x'] + box['w'] * 0.5, box['y'] + box['h'] * 0.3); d = (box['x'] + box['w'] * 0.75, box['y'] + box['h'] * 0.7)
        pg.mouse.move(*a); pg.mouse.down()
        for k in range(1, 25):
            t = k / 24; x = (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t ** 2 * d[0]; y = (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t ** 2 * d[1]; pg.mouse.move(x, y)
        pg.mouse.up(); pg.wait_for_timeout(120)
        out[tool] = pg.evaluate("(function(){ const g = StudioDebug.S.font.glyphs[StudioDebug.S.gi]; const b = FS.sfnt.bboxOf(FS.shape.outline(StudioDebug.S.font, StudioDebug.S.gi)); return { contours: g.contours.length, bbox: b ? [b.x0, b.y0, b.x1, b.y1] : null }; })()")
    res['new_pens'] = out
    # خروجی TTF با طرح قلم
    res['export_ok'] = pg.evaluate("(function(){ const f = StudioDebug.S.font; const bytes = FS.sfnt.buildFont(f); return bytes.length > 100000; })()")
    pg.screenshot(path='/tmp/ui_pens.png'); b.close()
print(json.dumps(res, ensure_ascii=False, indent=1)); print('ERRORS:', errs or 'none')
