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
### تغییرات در نسخه 2.6.5 نسبت به نسخه های 2.3.45 و 2.6.0 اپلیکیشن
### ✨ ویژگی‌های جدید
- «پخش زنده شبکه‌های تلویزیونی و رادیویی» اکنون جداگانه دانلود می‌شود و بدون نیاز به نصب دوبارهٔ برنامه به‌روز می‌شود
- 🧩 جورچین نگاره: «مدل پازل» تازه (مستطیل، جیگ‌سا، دایره با حلقه‌های چرخان، کاشی چرخان، لوزی، ذوزنقه، مثلث، شش‌ضلعی، برگ، گل، قلب، ستاره)
- 🎨 هشت تم تازه با حالت روشن و تیره: فیروزه‌ای، لاجورد و زر، زعفران، انار، پسته‌ای، تخت‌جمشید، شب یلدا، اسطوخودوس
- 🃏 بازی واژگان: «بازی حافظه» برای جفت‌کردن واژه و معنی
- 🎹 استودیوی ساز: کلیدها و سیم‌ها هنگام لمس و پخش حرکت می‌کنند؛ شدت ضربه، لرزش، پدال، تغییر و قفل ابعاد ساز و جابه‌جایی کلاویه
- 💡 نورپردازی پارتی جدا برای هر پروژه: جلوه، رنگ، شدت، سرعت، صحنهٔ شروع و پایان و فلش گوشی
- ✨ بازی ریتم، آکورد تک‌انگشتی، لوپ زنده، همراه‌نواز، درس قدم‌به‌قدم دستگاه، نواختن دو نفره و ذخیرهٔ چیدمان
- 🎬 ساخت ویدیوی نما با شعر، عنوان و قالب دلخواه و ساخت زنگ گوشی از آهنگ
- 🏪 مرور، جستجو و نصب مدل‌های گفتار از مخازن آماده یا دلخواه GitHub / Hugging Face (با کش برای حالت آفلاین)
- 🗣 پشتیبانی آفلاین از **Kokoro، Matcha، Kitten و VITS** با تشخیص خودکار خانوادهٔ مدل و دریافت یا ورود وکودر
- 🔄 تبدیل مدل خام Piper روی گوشی، انتخاب دستی فایل‌ها و دانلود پوشهٔ کامل مدل
- 🌐 مخزن‌های آمادهٔ sherpa (فارسی، انگلیسی، چندزبانه، چینی) و توکن اختیاری GitHub برای رفع محدودیت ۶۰ درخواست در ساعت (فقط روی گوشی، فقط برای api.github.com)
- 🔧 اعمال درست قاعده‌های اعداد، تاریخ و تلفن (`*.fst` و `*.far`) برای مدل‌های چینی و Kokoro چندزبانه
- 🎙 انتخاب گوینده در مدل‌های چندگوینده
- 🔄 به‌روزرسانی خودکار روزانهٔ لینک‌های شبکه ها در پس‌زمینه (گزینهٔ فقط وای‌فای)
- 🗑 کنارگذاشتن لینک‌های مرده و جایگزینی با لینک سالم؛ آزمون دوباره پس از ۷ روز و امکان بازگردانی
- 🗂 افزودن مخزن، پوشه یا فایل M3U دلخواه
- 🚩 دکمهٔ «این لینک خراب است» برای پخش فوری لینک جایگزین
- 📊 گزارش هر به‌روزرسانی، تاریخچهٔ ۱۰ گزارش و تنظیمات خودکار
- 📡 جمع‌آوری تازه‌ترین لینک کانال‌ها از مخزن‌های به‌روز (قابل خاموش‌کردن)
- 📡 منبع‌های Streamline با آدرس آینهٔ جایگزین
- 📡 آزمون خودکار و دستی علاقه‌مندی‌ها و نشان ⚠ برای کانال خراب
- ⚡ آزمون هم‌زمان لینک‌ها و پخش سریع‌ترین لینک سالم
- 📺 حالت تلویزیونی: شماره‌گیری کانال، حرکت انگشت برای نور و صدا و دوضربه برای ۱۰ ثانیه پرش
- 🔔 یادآور برنامه از راهنمای برنامه (EPG)
- 🔗 فهرست «کانال‌های سالم من» (M3U) قابل اشتراک و همگام‌سازی، بدون لینک‌های دارای رمز یا توکن
- 🎛 پیش‌تنظیم ترجمه و دوبله برای هر کانال
- 💬 ذخیرهٔ زیرنویس زنده کنار فیلم ضبط‌شده، اتصال در استودیو و هم‌ترازی زمان
- ⚡ صف یک‌کلیکی پس از ضبط: زیرنویس، ترجمه و سوزاندن روی فیلم
- 📼 ضبط HLS زنده از آخرین قطعه برای هم‌ترازی بهتر
- 📦 بازکردن خودکار فایل‌های زبان zip و gz
- 🚀 خواندن خط‌به‌خط فایل‌های متنی تا ۶۰۰ مگابایت، جفت‌کردن دو فایل و دکمهٔ لغو
- 🔎 تشخیص خودکار زبان ستون‌ها از روی خط
- 🧼 پاک‌سازی خودکار جفت‌جمله‌های نامعتبر (قابل خاموش‌کردن)
- 🎯 ترجمهٔ تقریبی وقتی جملهٔ دقیق نیست (پیش‌فرض خاموش)
- 🗂 مدیریت بسته‌ها: نام، حجم، به‌روزرسانی و جلوگیری از تکرار
- 🌐 مرورگر مخزن: جستجو، مرتب‌سازی، علاقه‌مندی، دانلود هم‌زمان ۳ فایل و ادامهٔ دانلود
- 🔗 دانلود خودکار فایل‌های Git LFS
- 🌐 مخزن‌های ترجمهٔ پیشنهادی تازه (ParsiNLU، دانشگاه سمنان، میزان) و جفت‌کردن فایل‌های «هر خط یک جمله»
- 🎬 «پخش زنده فیلم» در زیرنویس فیلم: استریم و دانلود همراه تماشا، انتخاب کیفیت، پلیر پیشرفته، زیرنویس و ذخیره در گالری
- 🎬 امکانات تازهٔ پلیر: دریافت لینک، محدودیت شبکه، هدر دلخواه، دانلود چندبخشی، فهرست پخش، تاریخچه، پیش‌نمایش، محل ذخیره و m3u8/mpd
- 🌐 «موتور ترجمه»: آفلاین، آنلاین و هوش مصنوعی، تشخیص زبان، مقایسه، اصلاح، تاریخچه و علاقه‌مندی
- 🌐 ترجمهٔ واژه‌به‌واژهٔ متن باستانی، اصطلاحات ثابت، پیام‌ها، مکالمه، عکس، PDF و پیشنهاد تصحیح با تأیید ادمین
- 🌐 آیکون ترجمه در بخش‌های مختلف برنامه، هرکدام با زبان مقصد و خاموش‌کردن جداگانه
- 🌈 پنج قلم سه‌بعدی تازه: نئون، کروم، بادکنکی، FDM و وکسل
- 🗨️ تغییرات نسخه‌های قبل
- 🕹️ دست‌خط و موتور صدا به متن در بازی واژگان
- 🔤 انتخاب فونت برنامه یا گوشی برای واژه‌های کنارگذاشته در بازی
- 🎛 «افکت صدا» برای همهٔ خواندن‌های موتور گفتار در فرهنگ واژگان
- 🔄 همگام‌سازی فهرست افکت‌ها بین تنظیم آهنگ و موتور گفتار
- ➕ ساخت، ذخیره و حذف افکت دلخواه
- ⚙️ سه گزینهٔ اعمال افکت بر صدای ضبط‌شده، تشخیص گفتار و راهنمای VR (پیش‌فرض خاموش)
- 🧹 دکمهٔ «پاک کردن کش افکت»
- 🖍️ تبدیل خط برای نوشتن فارسی با دبیرهٔ ایرانی
- 🔤 نمایش حروف لاتین دبیره با فونت پیش‌فرض برنامه
- 🎆 انیمیشن پاسخ درست و غلط و صفحهٔ نتیجه در آموزش و بازی‌ها
- 🎙️ صدا به متن: افزودن دستی فایل، دانلود tinyasr، تشخیص زبان و پوشهٔ فایل‌ها
- 🗑 حذف موارد ارسالی از طراحی آزاد با نگه‌داشتن انگشت
- 🎨 اعمال پس‌زمینهٔ آماده روی بوم، ویرایشگر یا هر دو
- ✨ ۱۴ جلوهٔ متحرک تازه برای پس‌زمینه‌ها، ذخیره‌شونده در پروژه
- 🧩 بازی پازل تصاویر تاریخی و دلخواه
- ⌨️ تغییر ابعاد و جای کیبورد و اندازه‌های آماده، جدا برای عمودی و افقی
- 🔒 قفل ابعاد کیبورد و نوار کنترل جمع‌شونده
- 📠 ارسال فایل، صدا به متن و ترجمه در تالار آفلاین
- 🎵 ترجمه و دوبلهٔ فیلم، تبدیل صدا و فیلم به متن و متن به صدا با خروجی
- 📺 ارسال فیلم به تلویزیون (Chromecast) با کنترل از گوشی و ادامهٔ پخش
- 🎬 انتخاب فیلم اصلی، نسخهٔ دوبله یا زیرنویس‌دار، یا ترجمهٔ زنده روی گوشی
- 📡 همین انتخاب هنگام ارسال کانال تلویزیونی
- 🔗 امکانات مشترک دو پخش‌کننده: ضبط، کلیپ، فقط صدا، صرفه‌جویی داده، بررسی لینک، تلاش دوباره، قفل صفحه و مینی‌پلیر
- 🎙 ارسال هدرهای لینک به موتور دوبله و ساخت زیرنویس از منوی ⋮
- ✨ پررنگ‌شدن کلمهٔ در حال گفتن در زیرنویس زنده (ترجمه، متن اصلی یا هر دو)
- ✨ منوی «هوش مصنوعی و دستیار صوتی» با چند گفت‌وگو و حافظهٔ بیشتر
- ✨ پیشنهاد مدل سبک تا سنگین بر اساس گوشی، با مدیریت دانلود
- ✨ تاریخچهٔ آزمون ۵۰ جمله و عیب‌یابی مدل
- 🧾 نمایش و کپی گزارش خطا اگر برنامه پس از باز کردن استودیوی ساز ناگهان بسته شود
- ❓ راهنمای داخلی ساز و روشن‌ماندن صفحه هنگام ساخت ویدیو
- 📇 ارتقا و همسان سازی تالار عمومی آفلاین و آنلاین و افزوده شدن ویژگی های جدید

### 🐛 رفع باگ ها
- 🎹 دکمهٔ توقف همراه‌نواز را هم متوقف می‌کند، زمان‌بندی آن پایدارتر شد و قفل ابعاد تعداد کلیدها را هم حفظ می‌کند
- 🎹 رفع احتمال هنگ هنگام وارد کردن ساز SFZ و ساخت ویدیوی شعر با عکس بزرگ
- 🐛 رفع «موتور آفلاین صدایی نساخت» در Piper: موتور روی نسخهٔ ۱٫۱۳ می‌ماند و نسخهٔ ۲ غیرفعال است
- 🐛 تلاش دوباره با خط فارسی وقتی متن لاتین صدای خالی بدهد
- 🐛 پذیرش واژه‌نامه‌های «واژه ← معنی» (مثل A.json تا Z.json)
- 🐛 جفت‌شدن خودکار چند فایل زبان بر اساس نام
- 🐛 دانلود هم‌زمان پایدارتر: تلاش دوباره، بدون تداخل نام و پیام روشن برای LFS
- 🎙 رفع نبودن پل‌های sherpa-onnx در APK (خطای ClassNotFoundException و کار نکردن DPDFNet)؛ AAR ناقص نادیده گرفته می‌شود
- 🛠 رفع شکستگی قلم‌های سه‌بعدی ثابت
- 💥 رفع کرش دست‌خط در ویرایشگر اصلی
- 🧾 رفع ترتیب، شمارش و ردیف‌های بلند در خروجی PDF مبدل خط
- 🧮 رفع جابه‌جایی ردیف‌ها و پرش مکان‌نما در مبدل
- 🖼 رفع ماندن پس‌زمینهٔ قبلی پس از حذف
- 🐛 اجرای دستورهای فهمیده‌شدهٔ دستیار (تأیید، گفت‌وگو و محاوره)

### 🔧 بهبودها
- 🔍 دکمه‌های «عیب‌یابی موتور گفتار» و «آزمایش مدل فعال» با پیام‌های خطای ساده
- 🧪 «آزمایش کامل موتور آفلاین» با گزارش و پخش نمونه
- ⚙️ بیلد: انتخاب خودکار جدیدترین ۱٫x، کش، آزمایش دود و رد نسخهٔ ۲٫x
- ⚙️ بیلد: بررسی چک‌سام، نگهبان نام کلاس‌ها و آزمایش اختیاری امولاتور
- 🩺 نوار سلامت موتور گفتار، آزمایش خودکار مدل‌ها و ذخیرهٔ آخرین نتیجه
- ✅ بهبود ساختار، تجربهٔ کاربری و فونت پیش‌فرض
- 📖 ویژگی‌های بیشتر PDF خوان کتابخانه
- 🖌️ اعمال قلم‌های طراحی آزاد روی حروف و ارسال به ویرایشگر
- 🎞 خروجی APNG و MP4 با موسیقی و تنظیمات صدای قلم در «ذخیره متحرک»
- 🔊 چهار انتخاب صدا برای خروجی GIF/WebP/APNG
- 🗣 «خوانش متن» در ویرایشگر اصلی، همراه خروجی و پیش‌نویس
- 🖼 APNG و MP4 در ویرایشگر متن روی عکس
- 🧪 منطق مشترک و تست‌شدهٔ انتخاب صدا
- ⏱ پیش‌نمایش، فریم‌ریت، تخمین حجم و دکمهٔ لغو در «ذخیره متحرک»
- 🗂 ذخیرهٔ فریم‌ها (ZIP) و خوانش کل متن با MP4
- 🎷 ارتقای موتور گفتار
- ⌨️ ارتفاع پیش‌فرض کیبورد حدود ۴۰٪ صفحه
- ⏰ بهبود در عملکرد ارسال پیام های متنی و چندرسانه ای و اضافه شدن ویژگی های پیام اضطراری ، اتاق خصوصی با رمز و پیام زمان‌بندی‌شده 

## 🇬🇧 English
Changes in version 2.6.5 compared to versions 2.3.45 and 2.6.0 of the application

✨ New Features

- 🎹 Instrument studio: keys and strings move when touched and during playback; touch strength, haptics, pedal, resizable and lockable instrument, keyboard scrolling
- 💡 Per-project party lighting: effect, colors, intensity, speed, intro and ending scenes, and phone flash
- ✨ Rhythm game, one-finger chords, live loop, accompaniment, step-by-step dastgah lessons, two-player mode and saved layouts
- 🎬 Music video with poem, title and templates, plus ringtone creation from your song
- 🏪 Browse, search and install speech models from ready or custom GitHub / Hugging Face repositories (cached for offline use)
- 🗣 Offline support for **Kokoro, Matcha, Kitten and VITS**, with automatic model-family detection and vocoder download or import
- 🔄 On-device conversion of raw Piper models, manual file selection and full model-folder download
- 🌐 Ready sherpa repositories (Persian, English, multilingual, Chinese) and an optional GitHub token to lift the 60 requests/hour limit (stored only on the phone, used only for api.github.com)
- 🔧 Number, date and phone rules (`*.fst`, `*.far`) now apply correctly to Chinese and multilingual Kokoro models
- 🎙 Speaker selection for multi-speaker models
- 🔄 Daily background refresh of channel links (Wi-Fi-only option)
- 🗑 Dead links are set aside and replaced with working ones; retested after 7 days and restorable
- 🗂 Add your own M3U repository, folder or file
- 🚩 “This link is broken” button that instantly plays a replacement
- 📊 Report for each refresh, history of the last 10 and auto-update settings
- 📡 Collects the newest channel links from up-to-date repositories (can be turned off)
- 📡 Streamline sources with mirror fallback
- 📡 Automatic and manual testing of favorites, with ⚠ on broken channels
- ⚡ Links are tested in parallel and the fastest working one plays first
- 📺 TV-style mode: channel number entry, swipe for brightness and volume, double-tap to seek 10 s
- 🔔 Program reminders from the program guide (EPG)
- 🔗 Shareable, syncable “My working channels” M3U list, excluding links with passwords or tokens
- 🎛 Translation and dubbing preset per channel
- 💬 Live subtitles saved with recordings, attachable in the studio with timing alignment
- ⚡ One-click queue after recording: subtitles, translation and burn-in
- 📼 Live HLS recording starts at the latest segment for better alignment
- 📦 zip and gz language files are extracted automatically
- 🚀 Line-by-line reading of text files up to 600 MB, two-file pairing and a cancel button
- 🔎 Column languages are detected from the script
- 🧼 Automatic cleanup of invalid sentence pairs (can be turned off)
- 🎯 Approximate translation when there is no exact match (off by default)
- 🗂 Package management: rename, size, update and no duplicates
- 🌐 Repository browser: search, sort, favorites, 3 parallel downloads and resume
- 🔗 Automatic download of Git LFS files
- 🌐 New suggested translation repositories (ParsiNLU, Semnan University, Mizan) and pairing of one-sentence-per-line files
- 🎬 “Live movie player” in movie subtitles: stream and watch while downloading, quality choice, advanced player, subtitles and save to gallery
- 🎬 More player tools: shared links, network limits, custom headers, multi-part downloads, playlist, history, thumbnails, storage choice and m3u8/mpd
- 🌐 “Translation engine”: offline, online and AI, language detection, comparison, corrections, history and favorites
- 🌐 Word-by-word ancient text, glossary, messages, voice conversation, photo and PDF translation, and admin-approved corrections
- 🌐 Translate icon across the app, each place with its own target language and off switch
- 🌈 Five new 3D pens: Neon, Chrome, Balloon, FDM and Voxel
- 🗨️ Changelog of previous versions
- 🕹️ Handwriting and speech-to-text in the word game
- 🔤 App or phone font for set-aside words in the word game
- 🎛 “Sound effect” for everything the Dictionary speech engine reads
- 🔄 Effect list synced between Audio studio and Speech engine
- ➕ Create, save and delete custom effects
- ⚙️ Three switches to apply effects to recordings, speech recognition and the VR guide (off by default)
- 🧹 “Clear effect cache” button
- 🖍️ Script converter for writing Persian in the Irani script
- 🔤 Latin script keys shown in the app's default font
- 🎆 Right/wrong answer animations and result screen in lessons and games
- 🎙️ Speech-to-text: manual files, tinyasr download, language detection and a files folder
- 🗑 Long-press to delete items sent from Free Design
- 🎨 Apply a ready background to the canvas, editor or both
- ✨ 14 new animated background effects, saved with the project
- 🧩 Puzzle game with historical and favorite pictures
- ⌨️ Keyboard size, position and presets, separate for portrait and landscape
- 🔒 Keyboard size lock with a collapsible control bar
- 📠 File sending, speech-to-text and translation in the offline forum
- 🎵 Video translation and dubbing, speech/video-to-text and text-to-speech with export
- 📺 Cast movies to TV (Chromecast) with phone controls and resume
- 🎬 Choose original, dubbed or subtitled version, or live translation on the phone
- 📡 The same choice when casting TV and radio channels
- 🔗 Shared player tools: recording, clips, audio only, data saver, link check, retry, screen lock and mini player
- 🎙 Link headers reach the dubbing engine; make subtitles from the ⋮ menu
- ✨ Current-word highlighting in live subtitles (translation, original or both)
- ✨ “AI and voice assistant” menu with multiple chats and more memory
- ✨ Light-to-heavy model suggestions for your phone, with download controls
- ✨ 50-sentence test history and model diagnostics
- 🧾 If the app closes unexpectedly after the instrument studio was opened, the error report can be viewed and copied
- ❓ In-app instrument help, and the screen stays on while making a video
- 📇 Leveled up & synced; added features to online/offline halls.

🐛 Bug Fixes

- 🎹 Stop also stops the accompaniment, its timing is steadier, and the size lock keeps the key count
- 🎹 Addressed possible freezes when importing SFZ instruments and making poem videos with large photos
- 🐛 Fixed Piper “offline engine produced no sound”: the engine stays on 1.13 and version 2 is disabled
- 🐛 Latin text that produces silence is retried in Persian script
- 🐛 “Word → meaning” dictionaries (such as A.json to Z.json) are now accepted
- 🐛 Multiple language files are paired automatically by name
- 🐛 Sturdier parallel downloads: retries, no name collisions and clear LFS messages
- 🎙 Fixed sherpa-onnx bridges missing from the APK (ClassNotFoundException, DPDFNet not working); incomplete AARs are skipped
- 🛠 Fixed breaks and unevenness in fixed 3D pens
- 💥 Fixed a handwriting crash in the main editor
- 🧾 Fixed word order, counting and tall rows in the converter's PDF export
- 🧮 Fixed misaligned rows and caret jumping in the converter
- 🖼 Fixed the old background remaining after removal
- 🐛 Understood assistant commands now run (confirm button, chat and colloquial phrases)

🔧 Improvements

- 🔍 “Diagnose the speech engine” and “Test the active model” buttons with plain error messages
- 🧪 “Full offline engine test” with a report and sample playback
- ⚙️ Build: newest 1.x picked automatically, caching, smoke test and 2.x rejected
- ⚙️ Build: checksum verification, class-name guard and optional emulator test
- 🩺 Speech engine health bar, automatic model tests and saved last result
- ✅ Improved structure, user experience and default font
- 📖 More features in the library's PDF reader
- 🖌️ Apply Free Design pens to letters and send them to the editor
- 🎞 “Save animated” offers APNG, MP4 with music and pen sound settings
- 🔊 Four sound choices for GIF/WebP/APNG exports
- 🗣 “Text narration” in the main editor, included in exports and drafts
- 🖼 APNG and MP4 in the text-on-photo editor
- 🧪 Shared, unit-tested sound-choice logic
- ⏱ Preview, frame rate, size estimate and cancel in “Save animated”
- 🗂 Save frames (ZIP) and narrate the whole text with MP4
- 🎷 Speech engine upgrades
- ⌨️ Default keyboard height is about 40% of the screen
- ⏰ Improved performance for sending text and multimedia messages; added emergency message, password-protected private room, and scheduled message features
