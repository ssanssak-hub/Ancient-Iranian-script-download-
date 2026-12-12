# تست‌های خودکار استودیو

هر تست خروجی استودیو را با یک «مرجع مستقل» مقایسه می‌کند:

| زیرسیستم | مرجع |
|---|---|
| shaping (عرض و پیکسل) | Chromium / HarfBuzz (`t3.py`, `fuzz.py`) |
| bidi | ۲۰۰۰ رشتهٔ تصادفی (`fuzz.py`) |
| جدول‌های GSUB/GPOS/GDEF/COLR/FV | fontTools (خواندن فایل ساخته‌شده) |
| hinting / دیباگر TrueType | FreeType با ctypes (`t_ttdebug.py`، `ftref.py`) |
| Boolean/چاقو | مقایسهٔ ماسک پیکسلی (`t6.py`) |
| رابط | `t13.py`، `t_ui_smoke.py`، `browser_309.py` |
| بزیهٔ مکعبی / OTF / CFF2 | fontTools (`t_otf_roundtrip.js`، `t_cff2*.js`) |
| COLR v1 / calt | fontTools + Chromium (`t_colr1*.js/py`)، `t_calt.py` |
| قلم‌ها ۳٫۰٫۱–۳٫۰٫۹ | `t_pens*.js`، `t_nature_*.js`، `t_fcut*.js`، `t_commit_join.js`، `t_defpen_307.js`، `t_penblock_308.js`، `t_penorg_309.js` |
| پروژه/رگرسیون | `t_project_rt.js`، `t_regress.js` |
| **cmap، WOFF2، جدول‌های حذف‌شده، catch خالی (۳٫۰٫۱۰)** | `t_fixes_3010.js` |

## اجرا
```
FS_WEB=<پوشهٔ web از font-studio.zip> ./run_all.sh
```
- فونت آزمون را با `FS_TEST_FONT`، `FS_FONT_SANS`، `FS_FONT_SERIF`، `FS_FONT_FREESANS` تعیین کنید؛ پیش‌فرض‌ها مسیرهای Linux هستند.
- کد خروج ≠ ۰ یعنی دست‌کم یک مرحله شکست خورده. مرحله‌ای که فایلش در `tests/` نیست `SKIP` می‌شود و در خلاصهٔ پایانی فهرست می‌شود.

## هنوز بدون آزمون خودکار
خروجی‌های WOFF، EOT و SVG با رمزگشای مستقل؛ WOFF2 (نیاز به رمزگشای Brotli)؛ جدول name و TTC.

## فایل‌های قدیمیِ مورد ارجاع که در این مخزن نیستند
`t2.py`، `t9.py`، `rt.py`، `hintbuild.py`، `ftcheck.py`، `measure.py`، `test1.fea`، `test2.fea` و `texts*.json` در `tests/` نیستند و از `run_all.sh` حذف شده‌اند. اگر نسخه‌شان را دارید، دوباره اضافه کنید.
