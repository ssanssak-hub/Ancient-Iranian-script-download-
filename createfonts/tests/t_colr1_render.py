# رندر واقعی Chromium (COLRv1) در برابر پیش‌نمایش Canvas استودیو: نمونه‌برداری رنگ پیکسل‌ها
import base64, json, os, sys, http.server, threading, socketserver, functools
from playwright.sync_api import sync_playwright
WEB = os.environ.get('FS_WEB', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'web'))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=WEB)); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
ttf = base64.b64encode(open('/tmp/colr1.ttf','rb').read()).decode()
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 900, 'height': 500})
    pg.route('**/__host/host.js', lambda r: r.fulfill(body='', content_type='application/javascript'))
    pg.goto(f'http://127.0.0.1:{port}/index.html'); pg.wait_for_timeout(400)
    res = pg.evaluate("""async (b64) => {
      const u8 = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
      const face = new FontFace('CV1', u8.buffer); await face.load(); document.fonts.add(face);
      const font = FS.sfnt.loadFont(u8);
      const SZ = 200, upm = font.upm, s = SZ / upm * 0.8;
      const out = {};
      for (const ch of ['H', 'O', 'S', 'A']) {
        // 1) Chromium native
        const c1 = document.createElement('canvas'); c1.width = 240; c1.height = 260; const x1 = c1.getContext('2d'); x1.font = SZ * 0.8 + 'px CV1'; x1.textBaseline = 'alphabetic'; x1.fillStyle = '#000'; x1.fillText(ch, 20, 200);
        // 2) Studio preview renderer
        const c2 = document.createElement('canvas'); c2.width = 240; c2.height = 260; const x2 = c2.getContext('2d'); x2.setTransform(s, 0, 0, -s, 20, 200);
        FS.colr1.render(x2, font, font.colorDefs.v1[ch], { w: 240, h: 260 });
        const d1 = x1.getImageData(0, 0, 240, 260).data, d2 = x2.getImageData(0, 0, 240, 260).data;
        let n = 0, cov = 0, sum = 0, big = 0, painted1 = 0, painted2 = 0;
        for (let i = 0; i < d1.length; i += 4) {
          const a1 = d1[i + 3], a2 = d2[i + 3]; if (a1 > 200) painted1++; if (a2 > 200) painted2++;
          if (a1 > 250 && a2 > 250) { n++; const dd = Math.abs(d1[i] - d2[i]) + Math.abs(d1[i + 1] - d2[i + 1]) + Math.abs(d1[i + 2] - d2[i + 2]); sum += dd / 3; if (dd / 3 > 40) big++; }
        }
        out[ch] = { chromiumPx: painted1, studioPx: painted2, comparedPx: n, meanAbsDiff: +(sum / Math.max(n, 1)).toFixed(2), pxOver40: big, colored: (() => { const seen = new Set(); for (let i = 0; i < d1.length; i += 4) if (d1[i+3] > 250) seen.add((d1[i] >> 5) + ',' + (d1[i+1] >> 5) + ',' + (d1[i+2] >> 5)); return seen.size; })() };
      }
      return out; }""", ttf)
    b.close()
print(json.dumps(res, indent=1))
