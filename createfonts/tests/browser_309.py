# تست یکپارچهٔ واقعی در Chromium بی‌سر (Playwright): از پوشهٔ بازشدهٔ font-studio اجرا کنید:  python3 tests/browser_309.py
# نیازمند: pip install playwright  و یک Chromium (مسیر را در EXE یا متغیر محیطی CHROMIUM بگذارید). تست‌ها: دسته‌بندی/جستجو/علاقه‌مندی/لمس طولانی/حافظهٔ قلم/بلوک‌ها/برش آزاد/جابه‌جایی قطعه/اتصال.
import asyncio, os, sys, json
from playwright.async_api import async_playwright
EXE = os.environ.get('CHROMIUM', '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell')
URL = 'file://' + os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'web', 'index.html'))
bad = 0
def chk(n, ok, x=''):
    global bad
    print(('ok   ' if ok else 'FAIL ') + n + ('  ' + str(x) if x != '' else ''))
    if not ok: bad += 1
async def boot(p, ctx_state=None):
    b = await p.chromium.launch(executable_path=EXE, args=['--allow-file-access-from-files', '--no-sandbox'])
    ctx = await b.new_context(viewport={'width': 420, 'height': 900})
    pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(500)
    await pg.click('#sNew'); await pg.wait_for_timeout(250); await pg.click('#nfOk'); await pg.wait_for_timeout(1000)
    return b, ctx, pg, errs
async def edit_tab(pg):
    await pg.click('text=ویرایش'); await pg.wait_for_timeout(700)
async def glyph_tab(pg):
    await pg.click('text=گلیف‌ها'); await pg.wait_for_timeout(500)
async def set_range(pg, id_, v):
    await pg.evaluate("([i,v])=>{var e=document.getElementById(i);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}", [id_, v])
async def cur_tool_label(pg):
    return await pg.evaluate("(document.querySelector('#tl1b button.on[data-t],#tl1 button.on[data-t]')||{}).dataset?.t||''")
async def contours(pg):
    return await pg.evaluate("(()=>{var S=StudioApp.S, f=S.font, g=f.glyphs[S.gi]; return JSON.parse(JSON.stringify(g.contours));})()")
def groups_count(cs):
    # شمارش ساده: کانتورهای بیرونی (مساحت علامت‌دار منفی = ساعتگرد)
    def area(c): return sum(c[i]['x']*c[(i+1)%len(c)]['y']-c[(i+1)%len(c)]['x']*c[i]['y'] for i in range(len(c)))/2
    return sum(1 for c in cs if area(c) < 0)
def bbox(c):
    xs=[p['x'] for p in c]; ys=[p['y'] for p in c]; return (min(xs),min(ys),max(xs),max(ys))
async def main():
    async with async_playwright() as p:
        b, ctx, pg, errs = await boot(p)
        await pg.evaluate("(()=>{var o=StudioApp.afterEdit;StudioApp.afterEdit=function(e){window.__ed=e;return o(e);};})()")
        await edit_tab(pg)
        # ۱) دسته‌بندی
        cnt = await pg.evaluate("Array.from(document.querySelectorAll('#penOrg details')).map(d=>d.dataset.cat+':'+d.querySelectorAll('button[data-t]').length+(d.hidden?'h':'')).join(' ')")
        chk('categories built (40 tools, custom hidden)', cnt == 'basic:5 calli:12 deco:7 nature:13 custom:0h tools:3', cnt)
        chk('points button sits next to join pieces', await pg.evaluate("(()=>{var j=document.getElementById('fcTbJoin');return !!j&&j.nextElementSibling&&j.nextElementSibling.id==='btnHidePts';})()"))
        # ۲) جستجو
        await pg.fill('#penSearch', 'leaf'); await pg.wait_for_timeout(100)
        vis = await pg.evaluate("Array.from(document.querySelectorAll('#penOrg button[data-t]')).filter(b=>!b.hidden&&b.offsetParent).map(b=>b.dataset.t).join(',')")
        chk('search "leaf" finds only the leaf pen', vis == 'leaf', vis)
        await pg.fill('#penSearch', 'گلبرگ'); await pg.wait_for_timeout(100)
        vis = await pg.evaluate("Array.from(document.querySelectorAll('#penOrg button[data-t]')).filter(b=>!b.hidden).map(b=>b.dataset.t).join(',')")
        chk('Persian search finds petal', vis == 'petal', vis)
        await pg.fill('#penSearch', 'zzz'); await pg.wait_for_timeout(100)
        chk('no result message', await pg.evaluate("!document.getElementById('penNoRes').hidden"))
        await pg.fill('#penSearch', ''); await pg.wait_for_timeout(100)
        # ۳) انتخاب قلم و تنظیمات اختصاصی هر قلم
        await pg.click('#tl1b button[data-t=calli]'); await pg.wait_for_timeout(200)
        await set_range(pg, 'boSize', 77); await set_range(pg, 'boSm', 4)
        await pg.click('#tl1b button[data-t=leaf]'); await pg.wait_for_timeout(200)
        await set_range(pg, 'boSize', 33); await set_range(pg, 'boSm', 1)
        await pg.click('#tl1b button[data-t=calli]'); await pg.wait_for_timeout(200)
        v = await pg.evaluate("[document.getElementById('boSize').value, document.getElementById('boSm').value].join('/')")
        chk('per-pen settings restored for calligraphy', v == '77/4', v)
        await pg.click('#tl1b button[data-t=leaf]'); await pg.wait_for_timeout(200)
        v = await pg.evaluate("[document.getElementById('boSize').value, document.getElementById('boSm').value].join('/')")
        chk('per-pen settings restored for leaf', v == '33/1', v)
        # ۴) لمس طولانی → کارت، افزودن به علاقه‌مندی‌ها، بدون انتخاب قلم
        before = await cur_tool_label(pg)
        box = await (await pg.query_selector('#tl1b button[data-t=petal]')).bounding_box()
        await pg.mouse.move(box['x'] + 8, box['y'] + 8); await pg.mouse.down(); await pg.wait_for_timeout(700); await pg.mouse.up(); await pg.wait_for_timeout(150)
        chk('long press opens the pen card', await pg.evaluate("!!document.querySelector('#pcBtns')"))
        chk('long press does not select the pen', await cur_tool_label(pg) == before, await cur_tool_label(pg))
        await pg.click('#pcBtns button:first-child'); await pg.wait_for_timeout(200)
        favs = await pg.evaluate("Array.from(document.querySelectorAll('#penFavRow button[data-fav]')).map(b=>b.dataset.fav).join(',')")
        chk('favorite added', favs == 'petal', favs)
        await pg.click('#penFavRow button[data-fav=petal]'); await pg.wait_for_timeout(200)
        chk('favorite button selects the pen', await cur_tool_label(pg) == 'petal')
        chk('card closed', await pg.evaluate("!document.querySelector('#pcBtns')"))
        # ۵) قلم پیش‌فرض: بازگشت به ویرایشگر قلم آخر را انتخاب می‌کند
        await glyph_tab(pg); await edit_tab(pg); await pg.wait_for_timeout(300)
        chk('last used pen auto-selected on reopening the editor', await cur_tool_label(pg) == 'petal', await cur_tool_label(pg))
        await pg.click('#penDefBox summary'); await pg.select_option('#pdMode', 'off'); await pg.wait_for_timeout(100)
        await glyph_tab(pg); await edit_tab(pg); await pg.wait_for_timeout(300)
        chk('default pen disabled -> Select tool', await cur_tool_label(pg) == 'select', await cur_tool_label(pg))
        await pg.click('#penDefBox summary'); await pg.select_option('#pdMode', 'last'); await pg.wait_for_timeout(100)
        # ۶) بلوک قلم‌ها: بسته‌شدن توسط کاربر ماندگار است، و پیش‌فرض باز
        chk('pen block open by default', await pg.evaluate("document.getElementById('penBlock').open"))
        await pg.click('#penBlock > summary'); await pg.wait_for_timeout(150)
        chk('user collapses pen block', await pg.evaluate("!document.getElementById('penBlock').open"))
        await glyph_tab(pg); await edit_tab(pg)
        chk('collapsed state remembered', await pg.evaluate("!document.getElementById('penBlock').open && localStorage.getItem('fs.penBlockOpen')==='false'"))
        await pg.evaluate("document.querySelector('#tl1b button[data-t=petal]').click()")
        chk('summary shows the active pen while collapsed', await pg.evaluate("document.querySelector('#penBlock > summary').textContent.includes('گلبرگ')"))
        await pg.click('#penBlock > summary'); await pg.wait_for_timeout(100)
        await pg.click('#optBlock > summary'); await pg.wait_for_timeout(100)
        chk('options block collapsible and remembered', await pg.evaluate("!document.getElementById('optBlock').open && localStorage.getItem('fs.optBlockOpen')==='false'"))
        await pg.click('#optBlock > summary')
        # ۷) برش آزاد روی بوم واقعی (مختصات فونت → صفحه با X/Y خود ویرایشگر)
        async def scr(x, y): return await pg.evaluate("([x,y])=>{__ed.cv.scrollIntoView({block:'center'});var r=__ed.cv.getBoundingClientRect();return [r.left+__ed.X(x), r.top+__ed.Y(y)];}", [x, y])
        await pg.evaluate("__ed.sel={}")
        await pg.click('#fcTbCut'); await pg.wait_for_timeout(100)
        c0 = await contours(pg); gb = groups_count(c0)
        allb = [bbox(c) for c in c0]; x0 = min(b[0] for b in allb); x1 = max(b[2] for b in allb); y0 = min(b[1] for b in allb); y1 = max(b[3] for b in allb); ym = (y0 + y1) / 2
        sx, sy = await scr(x0 - 60, ym); ex, ey = await scr(x1 + 60, ym)
        await pg.mouse.move(sx, sy); await pg.mouse.down()
        for i in range(1, 31): await pg.mouse.move(sx + (ex - sx) * i / 30, sy + (ey - sy) * i / 30 + (5 if i % 2 else -5))
        await pg.mouse.up(); await pg.wait_for_timeout(300)
        c1 = await contours(pg); ga = groups_count(c1)
        chk('free cut splits the glyph into independent pieces', ga == gb + 1, f'{gb}->{ga} | {await pg.inner_text("#toast")}')
        # ۸) جابه‌جایی قطعه با ابزار ✥: قطعهٔ بالایی را به راست بکش؛ پایینی ثابت می‌ماند
        outers = [c for c in c1 if sum(c[i]['x']*c[(i+1)%len(c)]['y']-c[(i+1)%len(c)]['x']*c[i]['y'] for i in range(len(c)))/2 < 0]
        top = max(outers, key=lambda c: bbox(c)[3]); bot = min(outers, key=lambda c: bbox(c)[3]); tb, bb = bbox(top), bbox(bot)
        await pg.click('#fcTbPiece'); await pg.wait_for_timeout(100)
        px, py = await scr(tb[0] + 12, (tb[1] + tb[3]) / 2 + 40)
        await pg.mouse.move(px, py); await pg.mouse.down()
        for i in range(1, 11): await pg.mouse.move(px + i * 6, py - i * 2)
        await pg.mouse.up(); await pg.wait_for_timeout(300)
        c2 = await contours(pg); outers2 = [c for c in c2 if sum(c[i]['x']*c[(i+1)%len(c)]['y']-c[(i+1)%len(c)]['x']*c[i]['y'] for i in range(len(c)))/2 < 0]
        top2 = max(outers2, key=lambda c: bbox(c)[3]); bot2 = min(outers2, key=lambda c: bbox(c)[3])
        moved = bbox(top2)[0] - tb[0]
        chk('piece tool drags one whole piece', moved > 20 and bbox(bot2) == bb and ga == groups_count(c2), f'dx={moved} bottom_unchanged={bbox(bot2)==bb}')
        # ۹) اتصال: هر دو قطعه را انتخاب و «اتصال قطعات» (چسباندن)
        await pg.evaluate("__ed.pieceMulti = true")
        qx, qy = await scr(bbox(bot2)[0] + 12, (bbox(bot2)[1] + bbox(bot2)[3]) / 2 - 40)
        await pg.mouse.click(qx, qy); await pg.wait_for_timeout(200)
        nsel = await pg.evaluate("new Set(Object.keys(__ed.sel).map(k=>k.split(':')[0])).size")
        chk('two pieces selected in multi mode', nsel >= 2, nsel)
        await pg.click('#fcTbJoin'); await pg.wait_for_timeout(400)
        c3 = await contours(pg)
        chk('join pieces welds them back into one piece', groups_count(c3) == gb, f'{groups_count(c3)} vs {gb} | {await pg.inner_text("#toast")}')
        chk('no JavaScript errors during the whole session', errs == [], errs)
        await b.close()
    print('FAILED %d' % bad if bad else 'ALL PASS'); sys.exit(1 if bad else 0)
asyncio.run(main())
