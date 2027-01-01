# Release Notes — نسخهٔ 2.6.5

| مورد | مقدار |
|---|---|
| نسخه | 2.6.5 |
| تاریخ انتشار | YYYY-MM-DD |
| مقایسه با | 2.6.0 (شامل تغییرات انباشته از 2.3.45) |
| حداقل اندروید | Android 7.0 (API 24) |
| اندازهٔ APK | XX مگابایت |

> ℹ️ **راهنمای ویرایش:** لینک‌های `[#N]https://github.com/ssanssak-hub/IraniDabireApplication/issues` در بخش «رفع باگ‌ها» نمونه‌اند؛ شمارهٔ واقعی Issue/PR و آدرس مخزن را جایگزین کنید. اگر موردی Issue/PR ندارد، لینک را حذف کنید.

---

## 🇮🇷 فارسی

### ✨ ویژگی‌های جدید

#### 🎙 صدا و گفتار
- 🗣 پشتیبانی آفلاین از **Kokoro، Matcha، Kitten و VITS** با تشخیص خودکار خانوادهٔ مدل و دریافت یا ورود وکودر
- 🔄 تبدیل مدل خام Piper روی گوشی، انتخاب دستی فایل‌ها و دانلود پوشهٔ کامل مدل
- 🌐 مخزن‌های آمادهٔ sherpa (فارسی، انگلیسی، چندزبانه، چینی) و توکن اختیاری GitHub برای رفع محدودیت ۶۰ درخواست در ساعت (فقط روی گوشی، فقط برای api.github.com)
- 🏪 مرور، جستجو و نصب مدل‌های گفتار از مخازن آماده یا دلخواه GitHub / Hugging Face (با کش برای حالت آفلاین)
- 🔧 اعمال درست قاعده‌های اعداد، تاریخ و تلفن (`*.fst` و `*.far`) برای مدل‌های چینی و Kokoro چندزبانه
- 🎙 انتخاب گوینده در مدل‌های چندگوینده
- 🎙️ صدا به متن: افزودن دستی فایل، دانلود tinyasr، تشخیص زبان و پوشهٔ فایل‌ها
- 🎛 «افکت صدا» برای همهٔ خواندن‌های موتور گفتار در فرهنگ واژگان
- 🔄 همگام‌سازی فهرست افکت‌ها بین تنظیم آهنگ و موتور گفتار
- ➕ ساخت، ذخیره و حذف افکت دلخواه
- ⚙️ سه گزینهٔ اعمال افکت بر صدای ضبط‌شده، تشخیص گفتار و راهنمای VR (پیش‌فرض خاموش)
- 🧹 دکمهٔ «پاک کردن کش افکت»
- ✨ پیشنهاد مدل سبک تا سنگین بر اساس گوشی، با مدیریت دانلود
- ✨ تاریخچهٔ آزمون ۵۰ جمله و عیب‌یابی مدل

#### 🎹 ساز و موسیقی
- 🎹 استودیوی ساز: کلیدها و سیم‌ها هنگام لمس و پخش حرکت می‌کنند؛ شدت ضربه، لرزش، پدال، تغییر و قفل ابعاد ساز و جابه‌جایی کلاویه
- 💡 نورپردازی پارتی جدا برای هر پروژه: جلوه، رنگ، شدت، سرعت، صحنهٔ شروع و پایان و فلش گوشی
- ✨ بازی ریتم، آکورد تک‌انگشتی، لوپ زنده، همراه‌نواز، درس قدم‌به‌قدم دستگاه، نواختن دو نفره و ذخیرهٔ چیدمان
- 🎬 ساخت ویدیوی نما با شعر، عنوان و قالب دلخواه و ساخت زنگ گوشی از آهنگ
- ❓ راهنمای داخلی ساز و روشن‌ماندن صفحه هنگام ساخت ویدیو

#### 🎮 بازی و سرگرمی
- 🧩 جورچین نگاره: «مدل پازل» تازه (مستطیل، جیگ‌سا، دایره با حلقه‌های چرخان، کاشی چرخان، لوزی، ذوزنقه، مثلث، شش‌ضلعی، برگ، گل، قلب، ستاره)
- 🃏 بازی واژگان: «بازی حافظه» برای جفت‌کردن واژه و معنی
- 🕹️ دست‌خط و موتور صدا به متن در بازی واژگان
- 🔤 انتخاب فونت برنامه یا گوشی برای واژه‌های کنارگذاشته در بازی
- 🎆 انیمیشن پاسخ درست و غلط و صفحهٔ نتیجه در آموزش و بازی‌ها
- 🧩 بازی پازل تصاویر تاریخی و دلخواه

#### 🎬 ویدیو و پلیر
- 💬 ذخیرهٔ زیرنویس زنده کنار فیلم ضبط‌شده، اتصال در استودیو و هم‌ترازی زمان
- ⚡ صف یک‌کلیکی پس از ضبط: زیرنویس، ترجمه و سوزاندن روی فیلم
- 📼 ضبط HLS زنده از آخرین قطعه برای هم‌ترازی بهتر
- 🎬 «پخش زنده فیلم» در زیرنویس فیلم: استریم و دانلود همراه تماشا، انتخاب کیفیت، پلیر پیشرفته، زیرنویس و ذخیره در گالری
- 🎬 امکانات تازهٔ پلیر: دریافت لینک، محدودیت شبکه، هدر دلخواه، دانلود چندبخشی، فهرست پخش، تاریخچه، پیش‌نمایش، محل ذخیره و m3u8/mpd
- 📺 ارسال فیلم به تلویزیون (Chromecast) با کنترل از گوشی و ادامهٔ پخش
- 🎬 انتخاب فیلم اصلی، نسخهٔ دوبله یا زیرنویس‌دار، یا ترجمهٔ زنده روی گوشی
- 📡 همین انتخاب هنگام ارسال کانال تلویزیونی
- 🔗 امکانات مشترک دو پخش‌کننده: ضبط، کلیپ، فقط صدا، صرفه‌جویی داده، بررسی لینک، تلاش دوباره، قفل صفحه و مینی‌پلیر

#### 🌐 ترجمه
- 🎛 پیش‌تنظیم ترجمه و دوبله برای هر کانال
- 📦 بازکردن خودکار فایل‌های زبان zip و gz
- 🚀 خواندن خط‌به‌خط فایل‌های متنی تا ۶۰۰ مگابایت، جفت‌کردن دو فایل و دکمهٔ لغو
- 🔎 تشخیص خودکار زبان ستون‌ها از روی خط
- 🧼 پاک‌سازی خودکار جفت‌جمله‌های نامعتبر (قابل خاموش‌کردن)
- 🎯 ترجمهٔ تقریبی وقتی جملهٔ دقیق نیست (پیش‌فرض خاموش)
- 🗂 مدیریت بسته‌ها: نام، حجم، به‌روزرسانی و جلوگیری از تکرار
- 🌐 مرورگر مخزن: جستجو، مرتب‌سازی، علاقه‌مندی، دانلود هم‌زمان ۳ فایل و ادامهٔ دانلود
- 🔗 دانلود خودکار فایل‌های Git LFS
- 🌐 مخزن‌های ترجمهٔ پیشنهادی تازه (ParsiNLU، دانشگاه سمنان، میزان) و جفت‌کردن فایل‌های «هر خط یک جمله»
- 🌐 «موتور ترجمه»: آفلاین، آنلاین و هوش مصنوعی، تشخیص زبان، مقایسه، اصلاح، تاریخچه و علاقه‌مندی
- 🌐 ترجمهٔ واژه‌به‌واژهٔ متن باستانی، اصطلاحات ثابت، پیام‌ها، مکالمه، عکس، PDF و پیشنهاد تصحیح با تأیید ادمین
- 🌐 آیکون ترجمه در بخش‌های مختلف برنامه، هرکدام با زبان مقصد و خاموش‌کردن جداگانه
- 🎵 ترجمه و دوبلهٔ فیلم، تبدیل صدا و فیلم به متن و متن به صدا با خروجی
- 🎙 ارسال هدرهای لینک به موتور دوبله و ساخت زیرنویس از منوی ⋮
- ✨ پررنگ‌شدن کلمهٔ در حال گفتن در زیرنویس زنده (ترجمه، متن اصلی یا هر دو)

#### 💬 تالار و پیام
- 📠 ارسال فایل، صدا به متن و ترجمه در تالار آفلاین
- 📇 ارتقا و همسان‌سازی تالار عمومی آفلاین و آنلاین و افزوده شدن ویژگی‌های جدید

#### 🖌 طراحی و قلم
- 🌈 پنج قلم سه‌بعدی تازه: نئون، کروم، بادکنکی، FDM و وکسل
- 🖍️ تبدیل خط برای نوشتن فارسی با دبیرهٔ ایرانی
- 🔤 نمایش حروف لاتین دبیره با فونت پیش‌فرض برنامه
- 🗑 حذف موارد ارسالی از طراحی آزاد با نگه‌داشتن انگشت
- 🎨 اعمال پس‌زمینهٔ آماده روی بوم، ویرایشگر یا هر دو
- ✨ ۱۴ جلوهٔ متحرک تازه برای پس‌زمینه‌ها، ذخیره‌شونده در پروژه

#### 📡 شبکه و لینک
- 🔄 به‌روزرسانی خودکار روزانهٔ لینک‌های شبکه‌ها در پس‌زمینه (گزینهٔ فقط وای‌فای)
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
- 📺 «پخش زنده شبکه‌های تلویزیونی و رادیویی» اکنون جداگانه دانلود می‌شود و بدون نیاز به نصب دوبارهٔ برنامه به‌روز می‌شود

#### 🖥 رابط کاربری و عمومی
- 🎨 هشت تم تازه با حالت روشن و تیره: فیروزه‌ای، لاجورد و زر، زعفران، انار، پسته‌ای، تخت‌جمشید، شب یلدا، اسطوخودوس
- ⌨️ تغییر ابعاد و جای کیبورد و اندازه‌های آماده، جدا برای عمودی و افقی
- 🔒 قفل ابعاد کیبورد و نوار کنترل جمع‌شونده
- ✨ منوی «هوش مصنوعی و دستیار صوتی» با چند گفت‌وگو و حافظهٔ بیشتر
- 🧾 نمایش و کپی گزارش خطا اگر برنامه پس از باز کردن استودیوی ساز ناگهان بسته شود
- 🗨️ تغییرات نسخه‌های قبل

---

### 🐛 رفع باگ‌ها

#### 🎙 صدا و گفتار
- 🐛 رفع «موتور آفلاین صدایی نساخت» در Piper: موتور روی نسخهٔ ۱٫۱۳ می‌ماند و نسخهٔ ۲ غیرفعال است ([#N](https://github.com/OWNER/REPO/issues/N))
- 🐛 تلاش دوباره با خط فارسی وقتی متن لاتین صدای خالی بدهد ([#N](https://github.com/OWNER/REPO/issues/N))
- 🎙 رفع نبودن پل‌های sherpa-onnx در APK (خطای ClassNotFoundException و کار نکردن DPDFNet)؛ AAR ناقص نادیده گرفته می‌شود ([#N](https://github.com/OWNER/REPO/issues/N))

#### 🎹 ساز و موسیقی
- 🎹 دکمهٔ توقف همراه‌نواز را هم متوقف می‌کند، زمان‌بندی آن پایدارتر شد و قفل ابعاد تعداد کلیدها را هم حفظ می‌کند ([#N](https://github.com/OWNER/REPO/issues/N))
- 🎹 رفع احتمال هنگ هنگام وارد کردن ساز SFZ و ساخت ویدیوی شعر با عکس بزرگ ([#N](https://github.com/OWNER/REPO/issues/N))

#### 🌐 ترجمه
- 🐛 پذیرش واژه‌نامه‌های «واژه ← معنی» (مثل A.json تا Z.json) ([#N](https://github.com/OWNER/REPO/issues/N))
- 🐛 جفت‌شدن خودکار چند فایل زبان بر اساس نام ([#N](https://github.com/OWNER/REPO/issues/N))
- 🐛 دانلود هم‌زمان پایدارتر: تلاش دوباره، بدون تداخل نام و پیام روشن برای LFS ([#N](https://github.com/OWNER/REPO/issues/N))

#### 🖌 طراحی و قلم
- 🛠 رفع شکستگی قلم‌های سه‌بعدی ثابت ([#N](https://github.com/OWNER/REPO/issues/N))
- 💥 رفع کرش دست‌خط در ویرایشگر اصلی ([#N](https://github.com/OWNER/REPO/issues/N))
- 🧾 رفع ترتیب، شمارش و ردیف‌های بلند در خروجی PDF مبدل خط ([#N](https://github.com/OWNER/REPO/issues/N))
- 🧮 رفع جابه‌جایی ردیف‌ها و پرش مکان‌نما در مبدل ([#N](https://github.com/OWNER/REPO/issues/N))
- 🖼 رفع ماندن پس‌زمینهٔ قبلی پس از حذف ([#N](https://github.com/OWNER/REPO/issues/N))

#### 🖥 رابط کاربری و عمومی
- 🐛 اجرای دستورهای فهمیده‌شدهٔ دستیار (تأیید، گفت‌وگو و محاوره) ([#N](https://github.com/OWNER/REPO/issues/N))

---

### 🔧 بهبودها

#### 🎙 صدا و گفتار
- 🔍 دکمه‌های «عیب‌یابی موتور گفتار» و «آزمایش مدل فعال» با پیام‌های خطای ساده
- 🧪 «آزمایش کامل موتور آفلاین» با گزارش و پخش نمونه
- 🩺 نوار سلامت موتور گفتار، آزمایش خودکار مدل‌ها و ذخیرهٔ آخرین نتیجه
- 🗣 «خوانش متن» در ویرایشگر اصلی، همراه خروجی و پیش‌نویس
- 🎷 ارتقای موتور گفتار

#### 🖌 طراحی و قلم
- 🖌️ اعمال قلم‌های طراحی آزاد روی حروف و ارسال به ویرایشگر
- 🎞 خروجی APNG و MP4 با موسیقی و تنظیمات صدای قلم در «ذخیره متحرک»
- 🔊 چهار انتخاب صدا برای خروجی GIF/WebP/APNG
- 🖼 APNG و MP4 در ویرایشگر متن روی عکس
- ⏱ پیش‌نمایش، فریم‌ریت، تخمین حجم و دکمهٔ لغو در «ذخیره متحرک»
- 🗂 ذخیرهٔ فریم‌ها (ZIP) و خوانش کل متن با MP4

#### 💬 تالار و پیام
- ⏰ بهبود در عملکرد ارسال پیام‌های متنی و چندرسانه‌ای و اضافه شدن ویژگی‌های پیام اضطراری، اتاق خصوصی با رمز و پیام زمان‌بندی‌شده

#### 🖥 رابط کاربری و عمومی
- ✅ بهبود ساختار، تجربهٔ کاربری و فونت پیش‌فرض
- 📖 ویژگی‌های بیشتر PDF خوان کتابخانه
- 🧪 منطق مشترک و تست‌شدهٔ انتخاب صدا
- ⌨️ ارتفاع پیش‌فرض کیبورد حدود ۴۰٪ صفحه

#### ⚙️ ساخت و انتشار
- ⚙️ بیلد: انتخاب خودکار جدیدترین ۱٫x، کش، آزمایش دود و رد نسخهٔ ۲٫x
- ⚙️ بیلد: بررسی چک‌سام، نگهبان نام کلاس‌ها و آزمایش اختیاری امولاتور

---

## 🇬🇧 English

| Item | Value |
|---|---|
| Version | 2.6.5 |
| Release date | YYYY-MM-DD |
| Compared with | 2.6.0 (including cumulative changes since 2.3.45) |
| Minimum Android | Android 7.0 (API 24) |
| APK size | XX MB |

> ℹ️ **Editing note:** The `[#N](https://github.com/OWNER/REPO/issues/N)` links in “Bug Fixes” are placeholders; replace the issue/PR number and repo URL. If an item has no issue, remove the link.

### ✨ New Features

#### 🎙 Speech & Voice
- 🗣 Offline support for **Kokoro, Matcha, Kitten and VITS**, with automatic model-family detection and vocoder download or import
- 🔄 On-device conversion of raw Piper models, manual file selection and full model-folder download
- 🌐 Ready sherpa repositories (Persian, English, multilingual, Chinese) and an optional GitHub token to lift the 60 requests/hour limit (stored only on the phone, used only for api.github.com)
- 🏪 Browse, search and install speech models from ready or custom GitHub / Hugging Face repositories (cached for offline use)
- 🔧 Number, date and phone rules (`*.fst`, `*.far`) now apply correctly to Chinese and multilingual Kokoro models
- 🎙 Speaker selection for multi-speaker models
- 🎙️ Speech-to-text: manual files, tinyasr download, language detection and a files folder
- 🎛 “Sound effect” for everything the Dictionary speech engine reads
- 🔄 Effect list synced between Audio studio and Speech engine
- ➕ Create, save and delete custom effects
- ⚙️ Three switches to apply effects to recordings, speech recognition and the VR guide (off by default)
- 🧹 “Clear effect cache” button
- ✨ Light-to-heavy model suggestions for your phone, with download controls
- ✨ 50-sentence test history and model diagnostics

#### 🎹 Instrument & Music
- 🎹 Instrument studio: keys and strings move when touched and during playback; touch strength, haptics, pedal, resizable and lockable instrument, keyboard scrolling
- 💡 Per-project party lighting: effect, colors, intensity, speed, intro and ending scenes, and phone flash
- ✨ Rhythm game, one-finger chords, live loop, accompaniment, step-by-step dastgah lessons, two-player mode and saved layouts
- 🎬 Music video with poem, title and templates, plus ringtone creation from your song
- ❓ In-app instrument help, and the screen stays on while making a video

#### 🎮 Games & Fun
- 🧩 Picture puzzle: new “puzzle model” (rectangle, jigsaw, circle with rotating rings, rotating tile, rhombus, trapezoid, triangle, hexagon, leaf, flower, heart, star)
- 🃏 Word game: “Memory game” for matching word and meaning
- 🕹️ Handwriting and speech-to-text in the word game
- 🔤 App or phone font for set-aside words in the word game
- 🎆 Right/wrong answer animations and result screen in lessons and games
- 🧩 Puzzle game with historical and favorite pictures

#### 🎬 Video & Player
- 💬 Live subtitles saved with recordings, attachable in the studio with timing alignment
- ⚡ One-click queue after recording: subtitles, translation and burn-in
- 📼 Live HLS recording starts at the latest segment for better alignment
- 🎬 “Live movie player” in movie subtitles: stream and watch while downloading, quality choice, advanced player, subtitles and save to gallery
- 🎬 More player tools: shared links, network limits, custom headers, multi-part downloads, playlist, history, thumbnails, storage choice and m3u8/mpd
- 📺 Cast movies to TV (Chromecast) with phone controls and resume
- 🎬 Choose original, dubbed or subtitled version, or live translation on the phone
- 📡 The same choice when casting TV and radio channels
- 🔗 Shared player tools: recording, clips, audio only, data saver, link check, retry, screen lock and mini player

#### 🌐 Translation
- 🎛 Translation and dubbing preset per channel
- 📦 zip and gz language files are extracted automatically
- 🚀 Line-by-line reading of text files up to 600 MB, two-file pairing and a cancel button
- 🔎 Column languages are detected from the script
- 🧼 Automatic cleanup of invalid sentence pairs (can be turned off)
- 🎯 Approximate translation when there is no exact match (off by default)
- 🗂 Package management: rename, size, update and no duplicates
- 🌐 Repository browser: search, sort, favorites, 3 parallel downloads and resume
- 🔗 Automatic download of Git LFS files
- 🌐 New suggested translation repositories (ParsiNLU, Semnan University, Mizan) and pairing of one-sentence-per-line files
- 🌐 “Translation engine”: offline, online and AI, language detection, comparison, corrections, history and favorites
- 🌐 Word-by-word ancient text, glossary, messages, voice conversation, photo and PDF translation, and admin-approved corrections
- 🌐 Translate icon across the app, each place with its own target language and off switch
- 🎵 Video translation and dubbing, speech/video-to-text and text-to-speech with export
- 🎙 Link headers reach the dubbing engine; make subtitles from the ⋮ menu
- ✨ Current-word highlighting in live subtitles (translation, original or both)

#### 💬 Forum & Messages
- 📠 File sending, speech-to-text and translation in the offline forum
- 📇 Offline and online public halls upgraded and synced, with new features added

#### 🖌 Design & Pens
- 🌈 Five new 3D pens: Neon, Chrome, Balloon, FDM and Voxel
- 🖍️ Script converter for writing Persian in the Irani script
- 🔤 Latin script keys shown in the app's default font
- 🗑 Long-press to delete items sent from Free Design
- 🎨 Apply a ready background to the canvas, editor or both
- ✨ 14 new animated background effects, saved with the project

#### 📡 Network & Links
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
- 📺 “Live TV and radio channels” are now downloaded separately and can be updated without reinstalling the app

#### 🖥 UI & General
- 🎨 Eight new themes with light and dark modes: Turquoise, Lapis and Gold, Saffron, Pomegranate, Pistachio, Persepolis, Yalda Night, Lavender
- ⌨️ Keyboard size, position and presets, separate for portrait and landscape
- 🔒 Keyboard size lock with a collapsible control bar
- ✨ “AI and voice assistant” menu with multiple chats and more memory
- 🧾 If the app closes unexpectedly after the instrument studio was opened, the error report can be viewed and copied
- 🗨️ Changelog of previous versions

---

### 🐛 Bug Fixes

#### 🎙 Speech & Voice
- 🐛 Fixed Piper “offline engine produced no sound”: the engine stays on 1.13 and version 2 is disabled ([#N](https://github.com/OWNER/REPO/issues/N))
- 🐛 Latin text that produces silence is retried in Persian script ([#N](https://github.com/OWNER/REPO/issues/N))
- 🎙 Fixed sherpa-onnx bridges missing from the APK (ClassNotFoundException, DPDFNet not working); incomplete AARs are skipped ([#N](https://github.com/OWNER/REPO/issues/N))

#### 🎹 Instrument & Music
- 🎹 Stop also stops the accompaniment, its timing is steadier, and the size lock keeps the key count ([#N](https://github.com/OWNER/REPO/issues/N))
- 🎹 Addressed possible freezes when importing SFZ instruments and making poem videos with large photos ([#N](https://github.com/OWNER/REPO/issues/N))

#### 🌐 Translation
- 🐛 “Word → meaning” dictionaries (such as A.json to Z.json) are now accepted ([#N](https://github.com/OWNER/REPO/issues/N))
- 🐛 Multiple language files are paired automatically by name ([#N](https://github.com/OWNER/REPO/issues/N))
- 🐛 Sturdier parallel downloads: retries, no name collisions and clear LFS messages ([#N](https://github.com/OWNER/REPO/issues/N))

#### 🖌 Design & Pens
- 🛠 Fixed breaks and unevenness in fixed 3D pens ([#N](https://github.com/OWNER/REPO/issues/N))
- 💥 Fixed a handwriting crash in the main editor ([#N](https://github.com/OWNER/REPO/issues/N))
- 🧾 Fixed word order, counting and tall rows in the converter's PDF export ([#N](https://github.com/OWNER/REPO/issues/N))
- 🧮 Fixed misaligned rows and caret jumping in the converter ([#N](https://github.com/OWNER/REPO/issues/N))
- 🖼 Fixed the old background remaining after removal ([#N](https://github.com/OWNER/REPO/issues/N))

#### 🖥 UI & General
- 🐛 Understood assistant commands now run (confirm button, chat and colloquial phrases) ([#N](https://github.com/OWNER/REPO/issues/N))

---

### 🔧 Improvements

#### 🎙 Speech & Voice
- 🔍 “Diagnose the speech engine” and “Test the active model” buttons with plain error messages
- 🧪 “Full offline engine test” with a report and sample playback
- 🩺 Speech engine health bar, automatic model tests and saved last result
- 🗣 “Text narration” in the main editor, included in exports and drafts
- 🎷 Speech engine upgrades

#### 🖌 Design & Pens
- 🖌️ Apply Free Design pens to letters and send them to the editor
- 🎞 “Save animated” offers APNG, MP4 with music and pen sound settings
- 🔊 Four sound choices for GIF/WebP/APNG exports
- 🖼 APNG and MP4 in the text-on-photo editor
- ⏱ Preview, frame rate, size estimate and cancel in “Save animated”
- 🗂 Save frames (ZIP) and narrate the whole text with MP4

#### 💬 Forum & Messages
- ⏰ Improved performance for sending text and multimedia messages; added emergency message, password-protected private room, and scheduled message features

#### 🖥 UI & General
- ✅ Improved structure, user experience and default font
- 📖 More features in the library's PDF reader
- 🧪 Shared, unit-tested sound-choice logic
- ⌨️ Default keyboard height is about 40% of the screen

#### ⚙️ Build & Release
- ⚙️ Build: newest 1.x picked automatically, caching, smoke test and 2.x rejected
- ⚙️ Build: checksum verification, class-name guard and optional emulator test
