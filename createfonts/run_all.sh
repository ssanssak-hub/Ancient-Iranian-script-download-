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
