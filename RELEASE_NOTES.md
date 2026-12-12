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
- 🎬 افزوده شدن «پخش زنده فیلم» به «ایجاد زیرنویس فیلم»: پخش زنده (استریم) لینک مستقیم یا فیلم گوشی، دانلود با توقف/ادامه/لغو و نوار پیشرفت (درصد، حجم دانلودشده و باقی‌مانده، سرعت و زمان مانده)، تماشای همزمان با دانلود، انتخاب کیفیت هنگام دانلود، پلیر پیشرفته (مینی‌پلیر، سرعت پخش، تمام‌صفحه و چرخش خودکار، زیرنویس از گوشی یا لینک، کیفیت و زبان صدا، ذخیره در گالری) و نمایش فیلم‌های دانلودشده در «فیلم‌های ساخته‌شده»
- 🎬 «پخش زنده فیلم» امکانات بیشتر گرفت: دریافت لینک از برنامه‌های دیگر (اشتراک‌گذاری/باز کردن با)، فقط‌وای‌فای و محدودیت سرعت، هدرهای دلخواه (Referer/Cookie)، دانلود چندبخشی با اتصال‌های همزمان، فهرست پخش (قبلی/بعدی)، تاریخچهٔ لینک‌ها، پیش‌نمایش تصویر هنگام کشیدن نوار پیشرفت، انتخاب محل ذخیره (حافظهٔ داخلی یا کارت SD) و دانلود لینک‌های m3u8 و mpd
- 🌐 افزوده شدن «موتور ترجمه» به فرهنگ واژگان: ترجمهٔ آفلاین (دیکشنری‌های برنامه و ML Kit با بستهٔ زبان قابل دانلود)، آنلاین (MyMemory و سرور LibreTranslate شخصی) و هوش مصنوعی (هر سرویس سازگار با OpenAI یا هوش مصنوعی برنامه) با تشخیص خودکار زبان، مقایسهٔ موتورها، اصلاح و ذخیرهٔ ترجمه، تاریخچه و علاقه‌مندی‌ها
- 🌐 موتور ترجمه (ادامه): جدول واژه‌به‌واژهٔ متن باستانی با افزودن فوری واژه‌های ناشناخته به فرهنگ؛ واژه‌نامهٔ اصطلاحات ثابت؛ ترجمهٔ خودکار پیام‌های غیرهمزبان؛ مترجم مکالمهٔ صوتی دوطرفه؛ ترجمهٔ عکس و دوربین با OCR روی خود عکس؛ ترجمهٔ فایل کامل PDF و متن؛ پیشنهاد تصحیح ترجمه به همه با تأیید ادمین
- 🌐 افزوده شدن آیکون ترجمه به ویرایشگر اصلی، افزودن واژه، ارسال نظر برای واژگان، تالار گفتگو، تالار عمومی آفلاین، پیام‌های ذخیره‌شدهٔ من، ترجمه با AR، جستجو با عکس کتیبه، دیکشنری‌های من، ساخت دیکشنری جدید، کتابخانهٔ PDF (ترجمهٔ متن صفحه)، موتور گفتار و موتور تبدیل صدا به متن؛ همه از تنظیمات صفحهٔ «موتور ترجمه» می‌خوانند و هر بخش جداگانه قابل خاموش‌کردن و دارای زبان مقصد اختصاصی است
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
- 🗑 هر چیزی که از «طراحی آزاد» به ویرایشگر اصلی فرستاده می‌شود قابل حذف است: با نگه‌داشتن انگشت روی متن مستقل یا طراحی، منوی حذف باز می‌شود (حذف همان مورد، تبدیل متن مستقل به متن ساده، حذف همهٔ موارد، بی‌صدا کردن صدای قلم و حذف پس‌زمینه)
- 🎨 پس از انتخاب هر «پس‌زمینهٔ آماده»، می‌توانید انتخاب کنید روی بوم طراحی آزاد، ویرایشگر اصلی یا هر دو اعمال شود؛ جلوه، چه انتخاب شود چه نشود، روی هر جایی که تیک خورده اعمال می‌شود
- ✨ ۱۴ جلوهٔ متحرک تازه برای پس‌زمینه‌های آماده: ستاره‌های چشمک‌زن، کرم شب‌تاب، حباب، زرق‌وبرق، گلبرگ، جرقه و اخگر، مه روان، پرتوهای نور، موج شفق، کنفتی، شهاب، قلب‌های شناور، درخشش نفس‌کش و نورهای بوکه؛ همه روی بوم طراحی آزاد و ویرایشگر اصلی کار می‌کنند و جلوهٔ بوم همراه پروژه ذخیره می‌شود
- 🧩 افزوده شدن بازی پازل و تنظیمات دلخواه برای تصاویر تاریخی و دلخواه
- ⌨️ افزوده شدن «ابعاد کیبورد اپلیکیشن» به صفحهٔ اصلی: با دستگیرهٔ بالای کیبورد، عرض و ارتفاع را دلخواه تغییر دهید (چسبیدن به مقادیر گرد همراه با لرزش، و دوبار لمس برای برگشت به اندازهٔ پیش‌فرض)، کیبورد را چپ، وسط یا راست بگذارید و از اندازه‌های آماده (فشرده، متعادل، بزرگ) استفاده کنید؛ تعداد ستون‌ها و ارتفاع کلیدها هم خودکار با عرض کیبورد هماهنگ می‌شود و برای حالت عمودی و افقی جداگانه ذخیره می‌شود
- 🔒 «قفل ابعاد کیبورد»: با روشن‌کردن قفل، ابعاد کیبورد تا وقتی خودتان قفل را باز نکنید تغییر نمی‌کند؛ نوار کنترل بالای کیبورد بعد از چند ثانیه به یک خط نازک جمع می‌شود (قابل خاموش‌کردن)، و با نگه‌داشتن دکمهٔ «بستن کیبورد اپلیکیشن» هم پنجرهٔ تنظیمات ابعاد باز می‌شود
- 📠 افزوده شدن قابلیت ارسال انواع فایل و قابلیت تبدیل صدا به متن و ترجمه در تالار عمومی آفلاین
- 🎵 قابلیت ترجمه و دوبله و صدا گذاری برای فیلم + تبدیل مستقیم فیلم و صدا به متن و تبدیل متن به صدا با گرفتن خروجی 
  
### 🐛 رفع باگ ها
- 🛠 رفع شکستگی ها و ناهمواری ها در قلم های سه بعدی ثابت
- 💥 رفع باگ و کرش اپلیکشین هنگام استفاده از دستخط در ویرایشگر اصلی اپلیکیشن 
- 🧾 رفع باگ‌های خروجی PDF مبدل خط: واژه‌ها به همان ترتیبِ نوشته‌شده می‌مانند (بدون مرتب‌سازی الفبایی و عنوان‌های حرفی)، شمار واژه‌ها یک بار چاپ می‌شود و ردیف‌های خیلی بلند به‌جای بیرون‌زدن از صفحه، در همان صفحه بریده می‌شوند
- 🧮 رفع جابه‌جاشدن ردیف‌های خروجی مبدل وقتی واژهٔ فرهنگ واژگان چند بخش دارد؛ و نپریدن مکان‌نما به پایان متن پس از تبدیل خودکار
- 🖼 رفع ماندن پس‌زمینهٔ قبلی روی ویرایشگر اصلی پس از «حذف پس‌زمینه»؛ اکنون ظاهر اصلی برمی‌گردد و طرح، جلوه و غلظت هم پاک می‌شوند
  
### 🔧 بهبودها
- ✅ بهبود در ساختار اپلیکیشن و UX و فونت پیشفرض اپلیکیشن
- 📖 بهبود و افزایش ویژگی های پی دی اف خوان اپلیکیشن در کتابخانه اپلیکیشن
- 🖌️ قلم‌های طراحی آزاد (ثابت، متحرک و سه‌بعدی) را اکنون می‌توانید روی حروف متن اعمال کنید و نتیجه را با همان ظاهر به ویرایشگر اصلی بفرستید.
- 🎞 «ذخیره متحرک» ویرایشگر اصلی اکنون همان خروجی‌های طراحی آزاد را دارد: APNG متحرک (شفاف و بدون افت کیفیت)، فیلم MP4 با موسیقی پس‌زمینه و دسترسی به «تنظیمات صدای قلم‌ها (دوباره بپرس)»
- 🔊 اگر متن ویرایشگر صدا داشته باشد (صدای قلم یا خوانش)، برای GIF/WebP/APNG چهار انتخاب پرسیده می‌شود: MP4 صدادار، همان فرمت بی‌صدا، همان فرمت + فایل صدای جدا، یا MP4 بی‌صدا + فایل صدای جدا؛ انتخاب قابل یادآوری است (مشترک با طراحی آزاد)
- 🗣 «خوانش متن» (صدای من یا موتور گفتار) که برای متن مستقل طراحی آزاد بود، اکنون در پنجرهٔ «اعمال قلم روی متن» ویرایشگر اصلی هم هست؛ در پخش، فیلم MP4 و «فقط صدا» همراه می‌شود و در پیش‌نویس ذخیره می‌ماند
- 🖼 ویرایشگر متن روی عکس هم APNG متحرک و فیلم MP4 با موسیقی پس‌زمینه را در «قالب ذخیره» گرفت
- 🧪 منطق انتخاب صدای GIF/WebP/APNG در یک تابع مشترک (و تست خودکار) جمع شد تا طراحی آزاد و ویرایشگر اصلی همیشه یک‌جور رفتار کنند
- ⏱ «ذخیره متحرک» ویرایشگر اصلی: پنجرهٔ تنظیمات با پیش‌نمایش، انتخاب فریم‌ریت (سبک ۸ / معمولی ۱۲ / روان ۲۴) و تخمین حجم و زمان؛ حین ساخت شمارندهٔ فریم و دکمهٔ «لغو»
- 🗂 افزوده شدن «ذخیرهٔ فریم‌ها (ZIP از PNG)» و «خوانش کل متن + فیلم MP4»؛ وقتی فایل صدای جدا ساخته می‌شود، فایل اصلی و صدا با هم به اشتراک گذاشته می‌شوند
- 🎷 ارتقا و بهبود موتور گفتار 
- ⌨️ ارتفاع پیش‌فرض کیبورد اپلیکیشن در حالت عمودی به حدود ۴۰٪ صفحه کاهش یافت تا کادر متن جای بیشتری داشته باشد
## 🇬🇧 English
Changes in App Version 2.6.5

✨ New Features

- 🎬 Added “Live movie player” to “Add subtitles to video”: live streaming of a direct link or phone movie, downloads with pause/resume/cancel and a progress bar (percent, downloaded and remaining size, speed, time left), watching while downloading, download quality choice, an advanced player (mini player, playback speed, fullscreen and auto-rotate, subtitles from the phone or a link, quality and audio track, save to gallery) and downloaded movies shown in “Videos created”
- 🎬 “Live movie player” got more: receive links from other apps (Share/Open with), Wi-Fi-only and speed limit, custom headers (Referer/Cookie), multi-connection downloads, playlist (previous/next), link history, seek-bar thumbnail preview, storage location (phone or SD card) and m3u8/mpd downloads
- 🌐 Added “Translation engine” to the dictionary hub: offline (app dictionaries and ML Kit with downloadable language packs), online (MyMemory and a personal LibreTranslate server) and AI (any OpenAI-compatible service or the app's AI) with automatic language detection, engine comparison, saved corrections, history and favorites
- 🌐 Translation engine (more): word-by-word table for ancient text, glossary of fixed terms, auto-translation of foreign-language messages, two-way voice conversation translator, camera/photo OCR translation, whole-file (PDF/text) translation, and community correction sharing with admin approval
- 🌐 Added a translate icon to the main editor, add word, word comments, forum, offline forum, saved messages, AR translation, inscription photo search, my dictionaries, new dictionary, the PDF library, speech engine and speech-to-text; each place can be turned off and has its own target language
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
- 🗑 Everything sent from “Free Design” to the main editor can be deleted: press and hold an independent text or a design to open a menu (delete that item, turn an independent text into plain text, delete all items, mute the pen sound, and remove the background)
- 🎨 After choosing any “Ready background”, you can choose whether it is applied to the Free Design canvas, the main editor, or both; the effect, whether you choose one or not, is applied wherever the box is ticked
- ✨ 14 new animated effects for ready backgrounds: twinkling stars, fireflies, bubbles, glitter, petals, rising embers, drifting mist, light rays, aurora waves, confetti, shooting stars, floating hearts, breathing glow and bokeh lights; all work on the Free Design canvas and the main editor, and the canvas effect is saved with the project
- 🧩 Added puzzle game of historical & favorital photos 
- ⌨️ Added “App keyboard size” to the main screen: resize the keyboard's width and height with the handle above it (snaps to round values with a haptic tick, double-tap to return to the default size), place it left, center or right, and use quick sizes (Compact, Balanced, Large); the number of columns and key height adjust automatically to the keyboard width, and portrait and landscape keep separate sizes
- 🔒 “Lock keyboard size”: when the lock is on, the keyboard size won't change until you unlock it yourself; the control bar above the keyboard collapses into a thin line after a few seconds (can be turned off), and long-pressing the “Close app keyboard” button also opens the size settings
- 📠 Added support for sending file types, translation, text-to-speech, speech-to-text, music, and voice features.
- 🎵 Added video translation, dubbing, and voice-over, plus direct video/audio-to-text transcription and text-to-speech with export support.
  
🐛 Bug Fixes

- 🛠 Fixed breaks and unevenness in fixed 3D fonts
- 💥 Fixed bug a crash of handwriting in main editor
- 🧾 Fixed the converter's PDF export: words keep the order you typed (no more alphabetical re-sorting or letter headings), the word count is printed once, and very tall rows are trimmed to fit the page instead of running off it
- 🧮 Fixed the converter's export rows going out of step when a dictionary word has more than one part; the caret no longer jumps to the end after an automatic conversion
- 🖼 Fixed the old background staying on the main editor after “Remove background”; the original look now returns and the design, effect and strength are cleared too

🔧 Improvements

- ✅ Improved app structure, UX, and default app font
- 📖 improved and added new options to pdf reader in library
- 🖌️ apply Free Design pens (fixed, animated, and 3D) to the letters of your text, and send the result to the main editor with the same look.
- 🎞 The main editor's “Save animated” now offers the same outputs as Free Design: animated APNG (transparent, lossless), MP4 with background music, and a shortcut to “Pen sound settings (ask again)”
- 🔊 When the editor text has sound (pen sounds or narration), GIF/WebP/APNG exports ask four choices: MP4 with sound, the same format without sound, the same format + separate sound file, or silent MP4 + separate sound file; the choice can be remembered (shared with Free Design)
- 🗣 “Text narration” (my voice or speech engine), previously only for Free Design standalone text, is now in the main editor's “Apply a pen to the text” dialog; it plays, goes into MP4 video and “Sound only” exports, and is kept in drafts
- 🖼 The text-on-photo editor also gained animated APNG and MP4 with background music in “Save format”
- 🧪 The GIF/WebP/APNG sound-choice logic now lives in one shared function (with unit tests) so Free Design and the main editor always behave the same
- ⏱ Main editor “Save animated”: options dialog with preview, frame-rate choice (Light 8 / Normal 12 / Smooth 24) and size/time estimate; a frame counter and “Cancel” button while creating
- 🗂 Added “Save frames (ZIP of PNGs)” and “Narrate the whole text + MP4”; when a separate sound file is created, the main file and the sound are shared together
- 🎷 developed & improved speach engine 
- ⌨️ The app keyboard's default height in portrait is now about 40% of the screen, giving the text box more room
