# calt خودکار فارسی: شکل‌دهندهٔ استودیو در برابر HarfBuzz (Chromium) روی فونت ساخته‌شده
import subprocess, base64, json, os, sys
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__)); subprocess.run(['node', os.path.join(here, 't_calt.js')], check=True, stdout=subprocess.DEVNULL)
meta = json.load(open('/tmp/calt_widths.json')); upm = meta['upm']; data = base64.b64encode(open('/tmp/calt.ttf', 'rb').read()).decode(); bad = 0
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); pg.set_content('<canvas id=c></canvas>')
    res = pg.evaluate("""async ([b64,upm,tests])=>{ const u=Uint8Array.from(atob(b64),c=>c.charCodeAt(0)); const f=new FontFace('CALT',u.buffer); await f.load(); document.fonts.add(f);
      const x=c.getContext('2d'); x.font=upm+'px CALT'; x.direction='rtl'; const out={}; for(const t of tests) out[t]=x.measureText(t).width; return out; }""", [data, upm, list(meta['widths'].keys())])
    b.close()
for t, w in meta['widths'].items():
    ok = abs(res[t] - w) < 0.5; bad += (not ok); print('OK' if ok else 'FAIL', t, w, res[t])
sys.exit(1 if bad else 0)
