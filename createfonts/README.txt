استودیو ساخت و ویرایش فونت — نسخه 2.0.0 (کد نسخه 14)

این پوشه (createfonts) را اپلیکیشن برای دانلود استودیو می‌خواند:
- font-studio.zip       : بستهٔ استودیو (manifest.json + web/)
- fontstudio.meta.json  : اطلاعات نسخه (version = عدد صحیح = versionCode مانیفست)

امکانات نسخه‌های قبلی حفظ شده‌اند. در 2.0.0 دوازده ابزار پیشرفتهٔ Ultra 5/6/7 اضافه شد: Variable Font Lab + Master/Designspace، ماتریس کرنینگ کلاس‌دار، Font Doctor با رفع خودکار، موتور ساخت حروف فارسی، Subsetter کامل OpenType، موتور Composite، Font Diff، کرنینگ نوری، یابندهٔ شباهت گلیف، Auto Hinting، Feature Compiler. جزئیات و محدودیت‌ها: STUDIO-ARCHITECTURE.md بخش ۱۱.

نکته برای انتشار: فایل‌های زیپ و meta را دستی ویرایش نکنید (هش‌ها نامعتبر می‌شود). همیشه با
PersianFontKeyboard/tools/FontStudioPackager.java بسازید و هر دو فایل را با هم در این پوشه بگذارید.
در اسکریپت‌ها و HTML بسته، از event handler درون‌خطی (onclick="…") استفاده نکنید؛ CSP اپ آن را مسدود می‌کند.
بررسی سلامت، ابزار تشخیصی است و جایگزین تست نهایی فونت روی سیستم‌عامل‌ها و مرورگرهای هدف نیست.
