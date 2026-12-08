# بازگشت از ویرایشگر به همان گلیفِ آخر در فهرست گلیف‌ها (۳٫۰٫۲) + قلم‌های تازه در نوار ابزار — Chromium
import base64, json, os, http.server, threading, socketserver, functools, sys
from playwright.sync_api import sync_playwright
WEB = os.environ.get('FS_WEB', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'web'))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=WEB)); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
ttf = base64.b64encode(open('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 'rb').read()).decode(); errs = []; bad = 0
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 420, 'height': 900})
    pg.route('**/__host/host.js', lambda r: r.fulfill(body='', content_type='application/javascript')); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:{port}/index.html'); pg.wait_for_timeout(300)
    pg.evaluate("async (b) => { const u = Uint8Array.from(atob(b), c => c.charCodeAt(0)); await StudioDebug.openBytes(u, 'dejavu.ttf'); StudioApp.closeModal(); }", ttf); pg.wait_for_timeout(700); pg.evaluate('StudioApp.closeModal()')
    pg.evaluate("StudioDebug.go('glyphs')"); pg.wait_for_timeout(200)
    for start, hops in [(1500, 3), (40, 0), (2300, 5)]:
        pg.evaluate("(t) => { StudioDebug.S.gi = t; StudioDebug.go('edit'); }", start); pg.wait_for_timeout(300)
        for _ in range(hops): pg.click('#btnNext'); pg.wait_for_timeout(60)
        last = pg.evaluate('StudioDebug.S.gi'); pg.evaluate("StudioDebug.go('glyphs')"); pg.wait_for_timeout(350)
        r = pg.evaluate("""(g) => { const S = StudioDebug.S, m = document.getElementById('main'), c = document.getElementById('cell' + g); let vis = false;
          if (c) { const a = c.getBoundingClientRect(), q = m.getBoundingClientRect(); vis = a.top >= q.top - 2 && a.bottom <= q.bottom + 2; } return { page: S.page, exists: !!c, visible: vis, cur: !!c && c.classList.contains('cur') }; }""", last)
        ok = r['exists'] and r['visible'] and r['cur']; bad += (not ok)
        print('glyph', last, r, 'OK' if ok else 'FAIL')
    names = pg.evaluate("(function(){ StudioDebug.go('edit'); return [...document.querySelectorAll('#tl1b button[data-t]')].map(x => x.dataset.t); })()")
    need = ['oval', 'monoline', 'blackletter', 'kufic', 'diwani', 'shekasteh', 'swell', 'flare', 'wedge', 'inline', 'hollow']
    miss = [n for n in need if n not in names]; bad += len(miss); print('toolbar missing:', miss)
    b.close()
print('page errors:', errs); sys.exit(1 if (bad or errs) else 0)
