# استودیو فونت — نسخهٔ ۳٫۰٫۸ (versionCode 35)

تاریخ انتشار: ۲۰۲۶-۱۲-۱۰ · فقط JS؛ `minAppVersionCode=1`، `hostApi=1`

## تازه‌ها

### 🖌 بلوک قلم‌ها (بازشو/بسته‌شو)
- همهٔ قلم‌ها و ابزارهای طراحی (شامل قلم‌های شخصی، لاسو، اشکال، پاک‌کن، «قلم شخصی» و «پاک‌کردن طراحی») داخل یک بلوک بازشو قرار گرفتند.
- **پیش‌فرض باز است** و تنها با لمس عنوان توسط خود کاربر بسته می‌شود؛ هیچ چیز به‌صورت خودکار آن را نمی‌بندد.
- انتخاب کاربر در `localStorage` (کلید `fs.penBlockOpen`) ماندگار است و در دفعات بعد هم رعایت می‌شود.
- وقتی بسته است، عنوان تعداد ابزارها و نام «قلم فعال» را نشان می‌دهد؛ ردیف «اخیراً» و بخش «قلم پیش‌فرض» همچنان بیرون از بلوک در دسترس‌اند.

### 👁 انتقال دکمهٔ «نقطه‌ها: آشکار/پنهان»
از نوار دوم به کنار دکمهٔ «🔗 اتصال قطعات» در نوار ابزارهای اصلی (همان رفتار و حافظه‌ی پیشین).

## فایل‌ها
- `web/js/app.js` (بلوک قلم‌ها، `penLab`)، `web/js/freecut.js` (انتقال دکمهٔ نقطه‌ها).
- تست: `createfonts/tests/t_penblock_308.js` (۱۰ بررسی: پیش‌فرض باز، ذخیرهٔ انتخاب کاربر، نمایش قلم فعال، محل دکمهٔ نقطه‌ها).

---

# Font Studio 3.0.8 (versionCode 35)

**Pen block:** every pen and drawing tool now lives in one collapsible block. It is open by default and collapses only when the user taps its title; the choice is remembered, and while collapsed the title shows the active pen.
**Points button:** “Points: shown/hidden” moved next to “Join pieces”. JS-only change.
