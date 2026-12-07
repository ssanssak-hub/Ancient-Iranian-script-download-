# تست‌های خودکار استودیو

هر تست خروجی استودیو را با یک «مرجع مستقل» مقایسه می‌کند:

| زیرسیستم | مرجع |
|---|---|
| shaping (عرض و پیکسل) | Chromium / HarfBuzz (`t2.py`, `t3.py`, `fuzz.py`, `t9.py`) |
| bidi | ترتیب DOM مرورگر (`order.py`) + ۲۰۰۰ رشتهٔ تصادفی (`fuzz.py`) |
| جدول‌های GSUB/GPOS/GDEF/COLR/FV | fontTools (خواندن فایل ساخته‌شده) |
| hinting | FreeType واقعی با ctypes: حالت PEDANTIC، مفسر v35 و v40 (`ft.py`, `ftcheck.py`, `measure.py`) |
| Boolean/چاقو | مقایسهٔ ماسک پیکسلی (`t6.py`) |
| رابط | بازکردن همهٔ آزمایشگاه‌ها و شمارش خطای کنسول (`t13.py`) |

اجرا: `FS_WEB=<پوشهٔ web از font-studio.zip> ./run_all.sh`
مسیر فونت‌ها را در `run_all.sh` با سیستم خود هماهنگ کنید.
