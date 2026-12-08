# تست‌های خودکار استودیو

هر تست خروجی استودیو را با یک «مرجع مستقل» مقایسه می‌کند:

| زیرسیستم | مرجع |
|---|---|
| shaping (عرض و پیکسل) | Chromium / HarfBuzz (`t2.py`, `t3.py`, `fuzz.py`, `t9.py`) |
| bidi | ترتیب DOM مرورگر (`order.py`) + ۲۰۰۰ رشتهٔ تصادفی (`fuzz.py`) |
| جدول‌های GSUB/GPOS/GDEF/COLR/FV | fontTools (خواندن فایل ساخته‌شده) |
| hinting | FreeType واقعی با ctypes: حالت PEDANTIC، مفسر v35 و v40 (`ft.py`, `ftcheck.py`, `measure.py`) |
| Boolean/چاقو | مقایسهٔ ماسک پیکسلی (`t6.py`) |
| رابط | بازکردن همهٔ آزمایشگاه‌ها و شمارش خطای کنسول (`t13.py`، `t_ui_smoke.py`) |
| بزیهٔ مکعبی / OTF | fontTools (`t_otf_roundtrip.js`)، دقت تبدیل (`t_cubic1.js`، `t_cubic2.js`)، UFO در Chromium (`t_ufo_cubic.py`) |
| CFF2 | fontTools: خواندن ایستا (`t_cff2.js`) و `varLib.instancer` برای متغیر (`t_cff2var.js`) |
| دیباگر TrueType | FreeType با ctypes، مفسر v35 (`t_ttdebug.py` با `dump_tt.js` و `ftref.py`؛ `dump_studio.js` برای hint خودکار استودیو) |
| COLR نسخهٔ ۱ | fontTools + مقایسهٔ پیکسلی با رندر Chromium (`t_colr1.js`، `t_colr1_render.py`) |
| calt خودکار | عرض متن Chromium/HarfBuzz در برابر شکل‌دهندهٔ استودیو (`t_calt.py`) |
| قلم‌ها (۳٫۰٫۱) | نمونه‌برداری ناحیهٔ جاروب‌شده (`t_pens.js`) و ماوس واقعی در ویرایشگر (`t_pens_ui.py`) |
| پروژه/رگرسیون | `t_project_rt.js`، `t_regress.js` |

اجرا: `FS_WEB=<پوشهٔ web از font-studio.zip> ./run_all.sh`
مسیر فونت‌ها را در `run_all.sh` با سیستم خود هماهنگ کنید.

تست‌های ۳٫۰٫۰ در پوشهٔ `tests/` همین بسته‌اند و با `run_all.sh` (بخش «۳٫۰٫۰») اجرا می‌شوند؛ مسیر وب با `FS_WEB` تعیین می‌شود.
