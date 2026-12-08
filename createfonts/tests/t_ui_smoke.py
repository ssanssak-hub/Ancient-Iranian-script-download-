# تست دودی رابط در Chromium: بالا آمدن برنامه، ویرایش مکعبی، دیباگر TrueType، CFF2 بدون خطای JS
import base64, http.server, threading, socketserver, os, sys, functools, json
from playwright.sync_api import sync_playwright
WEB = os.environ.get('FS_WEB', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'web'))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
handler = functools.partial(Q, directory=WEB)
srv = socketserver.TCPServer(('127.0.0.1', 0), handler); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
def b64(p): return base64.b64encode(open(p,'rb').read()).decode()
OTF = '/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyrepagella-regular.otf'
TTF = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
errors = []; results = {}
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 420, 'height': 900}); page = ctx.new_page()
    page.route('**/__host/host.js', lambda r: r.fulfill(body='', content_type='application/javascript'))
    page.on('pageerror', lambda e: errors.append('pageerror: ' + str(e))); page.on('console', lambda m: errors.append('console: ' + m.text) if m.type == 'error' and '__host' not in m.text else None)
    page.goto(f'http://127.0.0.1:{port}/index.html'); page.wait_for_timeout(500)
    results['modules'] = page.evaluate("({cubic: !!FS.cubic, cff2: !!FS.cff2, ttdbg: !!FS.ttdbg, ui: typeof StudioApp.ttdebugOpen})")
    # --- مکعبی: باز کردن OTF
    page.evaluate("async (b) => { const u = Uint8Array.from(atob(b), c => c.charCodeAt(0)); await StudioDebug.openBytes(u, 'pagella.otf'); }", b64(OTF)); page.wait_for_timeout(800); page.evaluate('StudioApp.closeModal()')
    results['cubic_kept'] = page.evaluate("StudioDebug.S.font.glyphs.filter(g => g.cub).length")
    page.evaluate("StudioDebug.S.gi = StudioDebug.S.font.glyphs.findIndex(g => g.name === 'S' || g.unicodes.includes(83)); StudioDebug.go('edit')"); page.wait_for_timeout(500)
    results['cb_button'] = page.locator('#cbOn').count()
    page.click('#cbOn'); page.wait_for_timeout(300)
    results['cubic_mode'] = page.evaluate("(function(){ const ed = StudioDebug.S.ed; return {on: !!ed.cubicMode, contours: ed.glyph().contours.length, cubicPts: ed.glyph().contours[0].filter(p=>!p.on).length}; })()")
    # حرکت یک نقطه با API ویرایشگر و بررسی همگام شدن
    results['edit_roundtrip'] = page.evaluate("""(function(){ const ed = StudioDebug.S.ed, g = ed.glyph(); const real = ed.realGlyph();
      ed.begin(); const p = g.contours[0].find(q => q.on); p.x += 25; ed.end();
      return {valid: FS.cubic.valid(real), movedInQuad: real.contours[0].some(q => q.on && q.x === Math.round(p.x))}; })()""")
    # حذف و افزودن نقطه و خروجی OTF
    results['insert_delete'] = page.evaluate("""(function(){ const ed = StudioDebug.S.ed, real = ed.realGlyph(); const n0 = real.cub.c[0].filter(p=>p.on).length;
      const mid = FS.cubic.splitAt(real.cub.c[0], real.cub.c[0].findIndex(p=>p.on), 0.5); FS.cubic.commit(real); const n1 = real.cub.c[0].filter(p=>p.on).length;
      return {before: n0, afterSplit: n1, valid: FS.cubic.valid(real)}; })()""")
    # خروج از حالت مکعبی با ابزار درجه‌دو
    page.evaluate("StudioDebug.S.ed.setTool('pencil')"); results['auto_exit_cubic'] = page.evaluate("!StudioDebug.S.ed.cubicMode")
    # --- دیباگر
    page.evaluate("async (b) => { const u = Uint8Array.from(atob(b), c => c.charCodeAt(0)); await StudioDebug.openBytes(u, 'dejavu.ttf'); StudioApp.closeModal(); StudioDebug.go('tools'); }", b64(TTF)); page.wait_for_timeout(900); page.evaluate('StudioApp.closeModal()')
    results['dbg_button'] = page.locator('#ttdOpen').count()
    page.evaluate("StudioApp.ttdebugOpen()"); page.wait_for_timeout(300)
    results['dbg_open'] = page.locator('#ttdStep').count()
    # فونت DejaVu وارد استودیو بدون hint می‌شود؛ هینت خودکار را بساز و دیباگ کن
    page.evaluate("FS.hint.run(StudioDebug.S.font, {}); document.querySelector('#ttdG').value='H'; document.querySelector('#ttdG').dispatchEvent(new Event('change'))"); page.wait_for_timeout(500)
    for _ in range(12): page.click('#ttdStep')
    results['dbg_state'] = page.evaluate("document.querySelector('#ttdBack') ? document.querySelector('.fs-lab .muted[dir=ltr]').textContent.slice(0,120) : 'no'")
    page.click('#ttdBack'); page.click('#ttdRun'); page.wait_for_timeout(300)
    results['dbg_end'] = page.evaluate("document.querySelector('.fs-lab').textContent.includes('پایان برنامه') || document.querySelector('.fs-lab').textContent.includes('Program finished')")
    # --- CFF2 و calt و Color v1
    page.evaluate("StudioApp.closeModal(); StudioCff2.open()"); page.wait_for_timeout(200)
    results['cff2_lab'] = page.locator('#o2G').count()
    page.evaluate("StudioApp.closeModal(); StudioCalt.open()"); page.wait_for_timeout(300)
    page.check('#calCr'); page.click('#calGo'); page.wait_for_timeout(600)
    results['calt_out'] = page.inner_text('#calO')[:60]
    results['calt_effect'] = page.evaluate("(function(){ const f = StudioDebug.S.font; return FS.calt.names(f, 'بنب').join(' '); })()")
    page.evaluate("StudioApp.closeModal(); StudioColr1.open()"); page.wait_for_timeout(200); results['color1_lab'] = page.locator('#c1Make').count()
    page.evaluate("StudioApp.closeModal(); StudioApp.go ? 0 : 0")
    results['hub_entries'] = page.evaluate("(document.body.innerHTML.match(/ttdOpen|o2Open|c1Open|caOpen/g) || []).length > 0")
    page.screenshot(path='/tmp/ui_debugger.png')
    b.close()
print(json.dumps(results, ensure_ascii=False, indent=1)); print('ERRORS:', errors[:10] if errors else 'none')
