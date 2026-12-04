<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║            📝 راهنمای یادداشت انتشار (RELEASE_NOTES)         ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->
<!--  -->
<!-- 🔹 قبل از هر انتشار، تغییرات را زیر همین تیترها با جملات ساده بنویسید. -->
<!-- 🔹 هر مورد باید با «- » شروع شود (خط تیره + فاصله). -->
<!-- 🔹 تیتری که موردی ندارد را پاک کنید تا در Release خالی دیده نشود. -->
<!-- 🔹 خطوطی که مثل همین خط داخل کامنت هستند در Release نمایش داده نمی‌شوند. -->
<!-- 🔹 هر کامنت باید فقط یک خط باشد، و از خط جداکننده (سه خط تیره) استفاده نکنید. -->
<!-- 🔹 تا وقتی موردی ننویسید یا فایل را عوض نکنید، از پیام کامیت‌ها استفاده می‌شود. -->
<!-- 🔹 با هر بیلد، یک کپی از همین یادداشت به نام RELEASED_NOTES_نسخه.md ساخته می‌شود (برای «کنترل تغییرات نسخه»)؛ برای نسخهٔ جدید فقط شمارهٔ نسخه در تیتر زیر را عوض کنید. -->
<!--  -->
<!-- ┌────────────────── پیشوندهای کامیت (وقتی این فایل خالی است) ──────────────────┐ -->
<!-- │ feat:      ✨ ویژگی جدید            ← مثال: feat: افزودن انتخاب تم            │ -->
<!-- │ fix:       🐛 رفع باگ               ← مثال: fix: رفع کرش هنگام چرخش صفحه       │ -->
<!-- │ docs:      📚 مستندات               ← مثال: docs: بروزرسانی راهنما             │ -->
<!-- │ style:     🔧 ظاهر و چیدمان          ← مثال: style: بهبود فاصله دکمه‌ها         │ -->
<!-- │ refactor:  🔧 مرتب‌سازی کد           ← مثال: refactor: ساده‌سازی کیبورد         │ -->
<!-- │ perf:      🔧 سرعت و بهینه‌سازی      ← مثال: perf: بارگذاری سریع‌تر فونت        │ -->
<!-- │ chore:     ⚙️ کار فنی (نمایش داده نمی‌شود)                                     │ -->
<!-- │ build:     ⚙️ تنظیمات بیلد (نمایش داده نمی‌شود)                                │ -->
<!-- │ ci:        ⚙️ workflow (نمایش داده نمی‌شود)                                    │ -->
<!-- │ بدون پیشوند: 📌 سایر تغییرات                                                   │ -->
<!-- └──────────────────────────────────────────────────────────────────────────────┘ -->
<!--  -->
<!-- قالب کامل: نوع(محدوده): توضیح ← مثال: fix(keyboard): رفع نمایش اشتباه حرف U -->
<!-- پیشوند باید با حروف کوچک باشد و بلافاصله بعدش «:» بیاید. -->
<!--  -->
<!-- ────────────────────────── از اینجا به پایین را پر کنید ────────────────────────── -->
### تغییرات در نسخه 2.6.5 اپلیکیشن 
### ✨ ویژگی‌های جدید
- 🌈 افزوده شدن پنج قلم ۳ بعدی ثابتِ تازه به «طراحی آزاد»: نئون تیلت‌براش، کروم آینه‌ای، بادکنکی، چاپ لایه‌ای (FDM) و ماینکرافت / وکسل؛ همه یک‌دست و بدون شکستگی کشیده می‌شوند
- 🗨️ افزوده شدن آیتم تغییرات در نسخه های قبل
- 🕹️ افزوده شدن دستخط و موتور صدا به متن به بازی واژگان 
- 🔤 افزوده شدن انتخاب فونت (فونت برنامه یا فونت پیش‌فرض گوشی) برای واژه‌های کنارگذاشته‌شده و دلیلشان در بازی واژگان؛ پیش‌فرض: فونت برنامه
- 🎛 افزوده شدن «افکت صدا» به «موتور گفتار» در فرهنگ واژگان: افکت انتخاب‌شده روی همهٔ جاهایی که موتور گفتار می‌خواند (جزئیات واژه، بازی واژه‌ها، پخش پشت‌سرهم، خواندن متن کیبورد و ساخت صدای ماشینی واژه) اعمال می‌شود
- 🔄 فهرست افکت‌ها بین «تنظیم آهنگ ← افکت صدا» و «موتور گفتار ← افکت صدا» همگام است؛ هر افکتی که در یکی اضافه یا حذف شود، خودکار در دیگری هم هست
- ➕ امکان ساختن افکت دلخواه (گام، سرعت، بیس، فضای استریو، ریورب و فیلتر FFmpeg) و ذخیرهٔ تنظیمات فعلی «تنظیم آهنگ» به‌عنوان افکت جدید؛ افکت‌های ساخته‌شده قابل حذف‌اند
- ⚙️ سه گزینهٔ انتخابی (پیش‌فرض: خاموش) در صفحهٔ «موتور گفتار» برای اعمال افکت روی صدای ضبط‌شده و لینک صوتی واژه‌ها، تلفظ ماشینیِ تشخیص گفتار و راهنمای صوتی تالار VR
- 🧹 افزوده شدن دکمهٔ «پاک کردن کش افکت» (با نمایش تعداد و حجم فایل‌ها) به صفحهٔ «موتور گفتار»
- 🖍️ افزوده شدن سیستم تبدیل خط برای نوشتن زبان فارسی با دبیره ایرانی 
- 🔤 در بخش آموزش دبیره ایرانی و مبدل خط، حرف‌های بزرگ لاتین (کلیدهای دبیره مثل Z و P و G و K) در توضیح‌ها و نکته‌ها با فونت پیش‌فرض اپلیکیشن نشان داده می‌شوند
- 🎆 انیمیشن‌های ویژهٔ پاسخ درست و غلط در آموزش دبیره ایرانی و «بازی‌های دیگر»: کارت جهنده با کاغذرنگی و شمارندهٔ درست‌های پیاپی، لرزش و بازخورد لرزشی برای پاسخ غلط، و صفحهٔ نتیجهٔ متحرک با ستاره (هماهنگ با کلیدهای «جلوه‌های تصویری» و «لرزش» بازی)
- 🎙️ موتور تبدیل صدا به متن: افزودن دستی فایل (gz، zip و …)، دانلود فایل انگلیسی–فارسی tinyasr، انتخاب یک یا چند فایل با تشخیص خودکار زبان و خط، و پوشهٔ فایل‌ها داخل خود اپلیکیشن
### 🐛 رفع باگ ها
- 🛠 رفع شکستگی ها و ناهمواری ها در قلم های سه بعدی ثابت
- 💥 رفع باگ و کرش اپلیکشین هنگام استفاده از دستخط در ویرایشگر اصلی اپلیکیشن 
- 🧾 رفع باگ‌های خروجی PDF مبدل خط: واژه‌ها به همان ترتیبِ نوشته‌شده می‌مانند (بدون مرتب‌سازی الفبایی و عنوان‌های حرفی)، شمار واژه‌ها یک بار چاپ می‌شود و ردیف‌های خیلی بلند به‌جای بیرون‌زدن از صفحه، در همان صفحه بریده می‌شوند
- 🧩 رفع جابه‌جاشدن ردیف‌های خروجی مبدل وقتی واژهٔ فرهنگ واژگان چند بخش دارد؛ و نپریدن مکان‌نما به پایان متن پس از تبدیل خودکار
### 🔧 بهبودها
- ✅ بهبود در ساختار اپلیکیشن و UX و فونت پیشفرض اپلیکیشن
- 📖 بهبود و افزایش ویژگی های پی دی اف خوان اپلیکیشن در کتابخانه اپلیکیشن
- 🖌️ قلم‌های طراحی آزاد (ثابت، متحرک و سه‌بعدی) را اکنون می‌توانید روی حروف متن اعمال کنید و نتیجه را با همان ظاهر به ویرایشگر اصلی بفرستید.
- 🎷 ارتقا و بهبود موتور گفتار 
## 🇬🇧 English
Changes in App Version 2.6.5

✨ New Features

- 🌈 Added five new fixed 3D fonts to "Free Design": Neon Tilt Brush, Mirror Chrome, Balloon, Layered Print (FDM), and Minecraft / Voxel; all render uniformly without stretching artifacts
- 🗨️ Added a changelog item for previous versions
- 🕹️ Added handwriting and sound engine to Text-to-Game Vocabulary
- 🔤 Added a font choice (app font or the phone's default font) for set-aside words and their reasons in the word game; default: app font
- 🎛 Added “Sound effect” to the Dictionary's “Speech engine”: the chosen effect applies wherever the speech engine reads (word details, word game, continuous playback, keyboard text reading, and machine-voice creation for words)
- 🔄 The effect list is synced between “Audio studio → Audio effect” and “Speech engine → Sound effect”; any effect added or deleted in one automatically appears in the other
- ➕ You can create your own effects (pitch, speed, bass, stereo space, reverb, and an FFmpeg filter) and save the current audio studio settings as a new effect; effects you made can be deleted
- ⚙️ Three optional switches (default: off) on the “Speech engine” page to also apply the effect to recorded audio and audio links of words, the machine pronunciation used by speech recognition, and the VR hall voice guide
- 🧹 Added a “Clear effect cache” button (showing file count and size) to the “Speech engine” page
- 🖍️ Added converter script system to write Farsi language with Irani script 
- 🔤 In the Iranian script lessons and the script converter, capital Latin letters (script keys such as Z, P, G and K) inside descriptions and notes are now shown in the app's default font
- 🎆 Special animations for right and wrong answers in the Iranian script lessons and in “More games”: pop-in card with confetti and a streak counter, shake with haptics on a wrong answer, and an animated result screen with stars (follows the game's “Visual effects” and “Vibration” switches)
- 🎙️ Speech-to-text engine: add files manually (gz, zip …), download the English–Persian tinyasr file, pick one or several files with automatic language and script detection, plus a files folder inside the app
🐛 Bug Fixes

- 🛠 Fixed breaks and unevenness in fixed 3D fonts
- 💥 Fixed bug a crash of handwriting in main editor
- 🧾 Fixed the converter's PDF export: words keep the order you typed (no more alphabetical re-sorting or letter headings), the word count is printed once, and very tall rows are trimmed to fit the page instead of running off it
- 🧩 Fixed the converter's export rows going out of step when a dictionary word has more than one part; the caret no longer jumps to the end after an automatic conversion

🔧 Improvements

- ✅ Improved app structure, UX, and default app font
- 📖 improved and added new options to pdf reader in library
- 🖌️ apply Free Design pens (fixed, animated, and 3D) to the letters of your text, and send the result to the main editor with the same look.
- 🎷 developed & improved speach engine 
