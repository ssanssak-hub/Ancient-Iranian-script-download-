import base64, os, json, http.server, threading, socketserver, functools
from playwright.sync_api import sync_playwright
WEB = os.environ.get('FS_WEB', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'web'))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=WEB)); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
otf = base64.b64encode(open('/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyrepagella-regular.otf','rb').read()).decode()
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); errs = []
    pg.route('**/__host/host.js', lambda r: r.fulfill(body='', content_type='application/javascript')); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:{port}/index.html'); pg.wait_for_timeout(300)
    r = pg.evaluate("""async (b64) => {
      const u = Uint8Array.from(atob(b64), c => c.charCodeAt(0)); const f = FS.sfnt.loadFont(u);
      f.glyphs = f.glyphs.slice(0, 120); f.origGlyphCount = 120;
      const out = await FS.ufo.toUfo(f); const bytes = out.bytes || out.data || out;
      const back = await FS.ufo.fromUfo(bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes), 'x');
      const f2 = back.font || back; let same = 0, withCub = 0, total = 0;
      f.glyphs.forEach((g, i) => { const h = f2.glyphs.find(x => x.name === g.name); if (!g.cub || !h) return; total++; if (h.cub && FS.cubic.valid(h)) { withCub++; if (JSON.stringify(h.cub.c.map(c => c.map(p => [p.x, p.y, p.on]))) === JSON.stringify(g.cub.c.map(c => c.map(p => [p.x, p.y, p.on])))) same++; } });
      return { total, withCub, identicalCubic: same }; }""", otf)
    print(json.dumps(r), 'errors:', errs or 'none'); b.close()
