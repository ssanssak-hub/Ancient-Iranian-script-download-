#!/bin/bash
# اجرا: FS_WEB=/path/to/font-studio/web ./run_all.sh
# نیازها: python3 + playwright (chromium)، fontTools، libfreetype؛ فونت‌های سیستم (DejaVu، FreeSerif، FreeSans، unifont) مسیرهای زیر را بررسی کنید.
set -e
export FS_WEB=${FS_WEB:-./web}
DJ=/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf; FSERIF=/usr/share/fonts/truetype/freefont/FreeSerif.ttf; FSANS=/usr/share/fonts/truetype/freefont/FreeSans.ttf
echo "== Glyph Pro (Boolean/چاقو/گوشه/هم‌ترازی)";   python3 t6.py | grep -c "^OK"
echo "== FEA در برابر Chromium";                       python3 t9.py test1.fea texts2.json | grep -c "^OK"; python3 t9.py test2.fea texts3.json | grep -c "^OK"
echo "== FEA رفت‌وبرگشت (compile→decompile→compile)"; python3 rt.py test1.fea texts1.json | grep -c "^SAME"; python3 rt.py test2.fea texts3.json | grep -c "^SAME"
echo "== فارسی/عربی (پیکسل)";                          python3 t3.py $DJ '["سلام دنیا","مُحَمَّدٌ رَسُولُ اللَّهِ","می‌خواهم کتاب‌ها"]'
echo "== هندی/تایلندی/عبری (عرض)";                     python3 t2.py $FSERIF "$(cat texts_ind.json)"
echo "== سریانی";                                      python3 t3.py $FSANS '["ܐܒܓܐ","ܕܐ ܘܐ ܒܐ ܪܐ"]'
echo "== bidi تصادفی";                                  python3 fuzz.py 7 400
echo "== hinting با FreeType";                          python3 hintbuild.py $DJ h.ttf '{}' && python3 ftcheck.py h.ttf 35 && python3 ftcheck.py h.ttf 40 && python3 measure.py
echo "== رابط‌ها (همهٔ آزمایشگاه‌ها)";                  python3 t13.py

# ===== ۳٫۰٫۰ (پوشهٔ tests/ همین بسته) =====
cd "$(dirname "$0")/tests" 2>/dev/null || true
export FS_WEB=${FS_WEB:-../web}
echo "== بزیهٔ مکعبی: رفت‌وبرگشت و دقت";            node t_cubic1.js; node t_cubic2.js
echo "== OTF ← استودیو ← OTF (fontTools)";           node t_otf_roundtrip.js && python3 - <<'PY'
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import RecordingPen
a=TTFont('/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyrepagella-regular.otf'); b=TTFont('/tmp/rt.otf'); ga,gb=a.getGlyphSet(),b.getGlyphSet(); d=0
n=lambda r:[(o,tuple(tuple(round(v) for v in p) for p in g)) for o,g in r]
for x,y in zip(a.getGlyphOrder(),b.getGlyphOrder()):
    p,q=RecordingPen(),RecordingPen(); ga[x].draw(p); gb[y].draw(q); d+= n(p.value)!=n(q.value)
print('outline diffs:', d)
PY
echo "== CFF2 ایستا و متغیر";                         node t_cff2.js; node t_cff2var.js
echo "== دیباگر TrueType در برابر FreeType";          python3 t_ttdebug.py
echo "== COLR v1 (fontTools + Chromium)";             node t_colr1.js && python3 t_colr1_render.py
echo "== calt خودکار در برابر HarfBuzz";              python3 t_calt.py
echo "== پروژه، UFO، رگرسیون";                        node t_project_rt.js; python3 t_ufo_cubic.py; node t_regress.js
echo "== قلم خوشنویسی و قلم‌های تازه";                 node t_pens.js && python3 t_pens_ui.py
echo "== قلم دوسر: عبور از روی/زیر + بازگشت به گلیف";   node t_hollow_ou.js && python3 t_ui_grid_return.py
echo "== رابط ۳٫۰٫۰ (Chromium)";                       python3 t_ui_smoke.py

