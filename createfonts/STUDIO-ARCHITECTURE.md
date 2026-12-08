# معماری «استودیو ساخت و ویرایش فونت» — مرجع برای ادامهٔ توسعه
(نسخهٔ ۲.۲.۰، versionCode=16. این فایل برای این است که بعداً بدون فرستادن فایل‌های اپ بشود کار را ادامه داد. اگر ساختار عوض شد، این فایل را هم به‌روز کنید.)

## ۱) تصویر کلی
- استودیو یک وب‌اپ HTML/JS خالص است که داخل WebView اپ (applicationId: `irani.script.keyboards`) از آدرس `https://appassets.androidplatform.net/studio/web/index.html` اجرا می‌شود.
- اپ فقط «پل» (`FontStudioBridge` ← `window.FontStudioHost` از `/__host/host.js`) می‌دهد: انتخاب فایل، ذخیره، اشتراک، فونت‌های اپ، فضای کار، کلیپ‌بورد، دکمهٔ برگشت و … . همهٔ موتور فونت JS است.
- کاربر بستهٔ استودیو را از پوشهٔ `createfonts` مخزن دانلود می‌کند: `font-studio.zip` + `fontstudio.meta.json` (+ README.txt و همین فایل که اپ نمی‌خواند).
- **قانون طلایی:** `minAppVersionCode=1` و `hostApi=1` بماند و فقط JS/WASM اضافه شود؛ آن‌وقت هر ارتقا فقط عوض‌کردن دو فایل است (`tools/fontstudio-test/policy.json` همین را اجبار می‌کند).

## ۲) محتویات بسته (`font-studio.zip`)
`manifest.json` + `web/` شامل: `index.html`، `style.css` و `js/` با این ترتیب بارگذاری (ترتیب مهم است):
`/__host/host.js` ← macnames ← sfnt ← cff ← export ← **shapes** ← editor ← preview ← svgimport ← layout ← **otl ← fsgeom ← subset ← varfont ← hint ← engines ← fea** ← trace ← app ← app2 ← advanced ← pro ← ultra ← ultra2 ← ultra3 ← ultra4 ← **ultrakit ← ultra5 ← ultra6 ← ultra7**.

| فایل | نقش |
|---|---|
| `macnames.js` | نام‌های استاندارد Mac گلیف (`FS.MAC_NAMES`) |
| `sfnt.js` | خواندن/نوشتن TTF/OTF/WOFF1/TTC: `FS.sfnt.loadFont(buf)` ← مدل فونت، `buildFont(font)` ← بایت‌ها |
| `cff.js` | خواندن CFF و تبدیل به درجه‌دو (`FS.cff`) |
| `export.js` | WOFF/WOFF2/EOT/SVG/ZIP، بستهٔ وب و اندروید، پروژه (`FS.io`) و هندسهٔ پایه (`FS.geom.explicit/normalized/pathD`) |
| `shapes.js` (۲.۲.۰) | هندسهٔ خالص اشکال هندسی (`FS.shapes.build`) و قلم‌های آزاد (`FS.shapes.stroke`: pencil/brush/calli/lasso) و خط ضخیم؛ خروجی کانتور درجه‌دو ساعت‌گرد |
| `preview.js` (۲.۱–۲.۲) | پیش‌نمایش با فونت مرجع: `draw` (ویرایشگر، پشت طرح)، `drawThumb` (فهرست گلیف‌ها)؛ فونت پیش‌فرض = فونت ★ اپ با fallback به فونت UI |
| `editor.js` | ویرایشگر بوم گلیف، `FS.editor` (ابزارها: select/hand/pen/insert/delete + pencil/brush/calli/lasso/shape/eraser، `clearAll`) (`snap/restore/normalizeGlyph/addExtrema/signedArea`) |
| `svgimport.js` / `trace.js` | ورود SVG / ردیابی تصویر |
| `layout.js` | GSUB/GPOS: `FS.layout.open(font)`، `addLookup`، `addFeature`، `commit`، kerning، `suggestJoining` |
| `app.js` | هستهٔ UI: وضعیت `S`، تب‌ها، تاریخچه، نام‌ها، متریک، اعتبارسنجی، `window.StudioApp` |
| `app2.js` | کرنینگ، ویژگی‌های OpenType، ردیابی تصویر (UI) |
| `advanced.js` | Font Pro Lab: Preflight، پیش‌نمایش زنده، نقشهٔ پوشش |
| `pro.js` | Auto joining، Smart Kerning، Component، Batch، Mark، Variable Lab (قدیمی) |
| `ultra.js` (۱.۶.۰) | وزن/Offset، پاک‌سازی نقاط، فاصله‌گذاری، متریک عمودی، نگاشت فارسی/عربی، Mark-to-Base/Mark، نام‌گذاری |
| `ultra2.js` (۱.۷.۰) | حذف همپوشانی، ناحیه‌های هم‌ترازی/اُورشوت |
| `ultra3.js` / `ultra4.js` (۱.۸–۱.۹) | ایتالیک/اُبلیق، مرکزدهی نوری، درون‌یابی هندسی، extrema، متریک و اسکن کیفیت هندسه |
| `otl.js` (۲.۰.۰) | موتور کامل OpenType Layout: خواندن/نوشتن همهٔ نوع‌های GSUB/GPOS، GDEF، kern؛ closure، بازنویسی اندیس گلیف (`FS.otl`) |
| `fsgeom.js` | هندسهٔ مشترک: مسطح‌سازی درجه‌دو، مساحت، winding، خودبرخوردی، پروفایل جوهر (`FS.geo`) |
| `subset.js` | Subsetter واقعی (`FS.subset.run`) |
| `varfont.js` | Variable Font: مدل تغییر (معادل fontTools.varLib.models)، fvar/gvar/avar/HVAR/MVAR/STAT، درون‌یابی (`FS.vf`) |
| `hint.js` | Auto Hinting عمودی: blue zone، cvt/prep/gasp، برنامهٔ هر گلیف (`FS.hint`) |
| `engines.js` | Font Doctor، شباهت گلیف، Diff، کرنینگ نوری، Composite (`FS.eng`) |
| `fea.js` | کامپایلر ویژگی‌ها (زیرمجموعهٔ FEA)، تولید خودکار اتصال حروف، موتور ساخت حروف فارسی (`FS.fea`) |
| `ultrakit.js` | کمک‌کنندهٔ مشترک UI (`FS.kit`) |
| `ultra5.js` | Variable Font Lab + Master/Designspace، ماتریس کرنینگ کلاس‌دار، Font Doctor، حروف فارسی |
| `ultra6.js` | Subsetter، Composite، Font Diff، کرنینگ نوری، شباهت گلیف |
| `ultra7.js` | Auto Hinting، Feature Compiler، دسترسی به مدیر Designspace |

## ۳) مدل داده
- `S` (در `StudioApp.S` و `StudioDebug.S`): `font, name, meta, hist, redo, tab, dirty, ttf, origBytes, page, q, filter, ed, testGen`؛ `S.gi` اندیس گلیف فعلی.
- فونت: `font.upm`، `font.glyphs[]`، `font.hhea{asc,desc,gap}`، `font.os2{typoAsc,typoDesc,typoGap,winAsc,winDesc,useTypo,xHeight,capHeight,weight…}`، `font.post{italicAngle…}`، `font.names[]`، `font.extra` (جدول‌های نگه‌داشته‌شده مثل fvar).
- گلیف: `{name, adv, unicodes:[], contours:[[{x,y,on}]]}`. **همهٔ طرح‌ها درجه‌دو (TrueType-style)**: نقطهٔ `on:false` نقطهٔ کنترل است و بین دو off-curve پشت‌سرهم یک on-curve ضمنی هست (`FS.geom.normalized` آن را صریح می‌کند). CFF هنگام خواندن به درجه‌دو تبدیل می‌شود. جهت: بیرونی ساعت‌گرد، حفره پادساعت‌گرد؛ قاعدهٔ پر شدن nonzero.
- GSUB/GPOS به‌صورت بایت خام نگه‌داری می‌شوند و فقط lookup‌های ویرایش‌شده/تازه بازنویسی می‌شوند؛ ارجاع‌ها **با اندیس گلیف** است. پس حذف/جابه‌جایی گلیف‌ها (مثل subset) بدون بازنویسی lookupها ممکن نیست؛ نام گلیف عوض‌کردن بی‌خطر است.

## ۴) `window.StudioApp` (API ابزارها)
`S, T(fa,en), $, toast, busy(msg)→Promise, modal(html,bind), closeModal, ask, fail(e), esc, hex, go(tab), pushHistory(items), changed(gi,structural), Host, caps, fam(), fixDirections(g), flushLayout, fa`.
- **الگوی تغییر گلیف با Undo:** `before=FS.editor.snap(g)` ← تغییر ← `after=snap(g)` ← `A.pushHistory([{gi,before,after}])` ← `S.ttf=null; S.dirty=true; Host.setUnsaved(true); A.changed(gi,true)`. نمونهٔ کامل: `runOn/touch` در `ultra.js` و `runBatch/touch` در `ultra2.js`.
- حتماً بعد از `FS.editor.normalizeGlyph(g)` مختصات صحیح می‌شوند.
- افزودن پنل به تب «ابزارها»: `var old=A.afterTools; A.afterTools=function(m){ if(old) old(m); /* افزودن <details> به m */ };`
- متن‌ها دوزبانه با `T('فارسی','English')`. رابط تمام‌صفحه مثل `fs-lab ul-lab` و کارت‌ها `card ul-card` (CSS در `style.css`).

## ۵) افزودن یک ابزار تازه (روال)
1. فایل `web/js/xxx.js` بنویسید (IIFE، `var A=window.StudioApp`)؛ توابع محض را قبل از `if(!A) return` روی `root.StudioXxx` بگذارید تا بیرون از UI تست‌پذیر باشند.
2. `<script src="js/xxx.js">` را در انتهای `index.html` (بعد از `ultra2.js`) اضافه کنید.
3. هیچ‌چیز بیرونی نخواهید: بدون `eval`، بدون `onclick="…"` درون‌خطی، بدون اسکریپت inline، بدون درخواست اینترنتی/CDN. WASM مجاز است. فایل‌های بزرگ‌تر از ۱۲۰MB در نصب‌کننده رد می‌شوند.
4. فقط «اضافه کردن» به پل مجاز است؛ هر `Host.xxx` که استفاده می‌کنید باید در `host.js` اپ باشد (تست ۳۸ بررسی می‌کند).
5. نسخه را بالا ببرید و بسازید (بخش ۶)، تست کنید (بخش ۷).

## ۶) ساخت بسته
```
java tools/FontStudioPackager.java pack <پوشهٔ web> createfonts/font-studio.zip \
  --version-code N --version-name X.Y.Z --min-app 1 --host-api 1 \
  --notes-file notes-fa.txt --notes-en-file notes-en.txt --released YYYY-MM-DD
```
zip و meta را **با هم** در `createfonts` بگذارید؛ دستی ویرایششان نکنید (SHA-256 فایل‌ها داخل manifest است). `meta.version == manifest.versionCode` باید باشد. بسته بدون امضاست (`font_studio_pubkey` خالی)؛ با کلید: `--key`.
قبل از انتشار `README.txt` و `CHANGES.md` را هم به‌روز کنید.

## ۷) تست
- شبیه‌ساز نصب اپ: `python tools/fontstudio-test/app_sim.py createfonts/fontstudio.meta.json createfonts/font-studio.zip`.
- کامل: `python tools/fontstudio-test/preflight.py createfonts --previous-version <کد قبلی>` (نیاز: playwright+chromium، fonttools، فایل‌های Kotlin پوشهٔ fontstudio در زیپ توسعه، و فونت `app/src/main/assets/fonts/irani_dAbirI.ttf` که در زیپ نیست). با فونت جایگزین، مراحل ۲۷ و ۲۹ و دو بررسی «bounds/advance» اعتبارسنجی خروجی به‌خاطر ویژگی‌های آن فونت رد می‌شوند و ربطی به استودیو ندارند.
- تست رابط: `node tools/fontstudio-test/e2e.js --pkg <پوشهٔ باز‌شدهٔ zip> --out out --bigfont <ttf> --csp <فایل CSP، بدون خط‌جدید انتهایی> --shim <host.js استخراج‌شده از FontStudioShim.kt> --features <فهرست FEATURES>`. مراحل ۲۷ و ۲۹ تعداد ثابت ۱۱۰۳۷ گلیف فونت `irani_dAbirI.ttf` را انتظار دارند؛ با فونت دیگر عمداً رد می‌شوند.
- تست الگوریتم‌ها بدون اپ: صفحهٔ خالی Chromium با `macnames,sfnt,cff,export,editor,<ابزار>` + `Path2D.fill('nonzero')` برای مقایسهٔ پیکسلی (روش تست حذف همپوشانی). `FS.sfnt.loadFont` روی فونت‌های سیستم کار می‌کند.

## ۸) اپ (Kotlin) — فقط وقتی لازم است
مسیر: `app/PersianFontKeyboard/app/src/main/java/com/example/persianfontkeyboard/fontstudio/`
`FontStudioBridge.kt` (پل؛ `API_VERSION`، `FEATURES` که فقط زیاد می‌شود)، `FontStudioShim.kt` (host.js)، `FontStudioStore.kt` (نگه‌داری نسخه + نسخهٔ قبلی)، `FontStudioInstaller.kt` (نصب/راستی‌آزمایی SHA)، `FontStudioRemote.kt` (بررسی meta)، `FontStudioHubActivity.kt` (صفحهٔ مدیریت و بازگشت)، `FontStudioPathHandler.kt` (سرو فایل و CSP). مستند پل: `docs/FONT_STUDIO_HOST_API.md`، معماری: `GUIDE-fa.md`.
Kotlin در محیط من هرگز کامپایل نشده؛ بعد از تغییر اپ یک بیلد بگیرید.

### CSP واقعی اپ (از `FontStudioPathHandler.kt`، فقط روی html اعمال می‌شود)
`default-src 'self'; script-src 'self' 'wasm-unsafe-eval' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data: blob:; connect-src 'self' data: blob:; worker-src 'self' blob:; media-src 'self' blob:; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`
مسیرهای مجازی: `/studio/…` بستهٔ نصب‌شده، `/__io/…` فایل‌های رد و بدل‌شده، `/__ws/…` فضای کار، `/__host/host.js` شیم. فقط داخل ریشه خوانده می‌شود (`..` و لینک نمادین رد می‌شوند).
### API میزبان (`FontStudioHost`، از `FontStudioShim.kt`)
`info, capabilities(), has(name), on/off (pause|resume), pickFiles({accept,multiple}), fetchBytes(url), stage, saveFile(data,name,mime), shareFile, appFonts.{list,exportToStudio,install}, ws.{list,stat,usage,remove,move,putText,getText,put,read}, toast, copyText, pasteText, openExternal, keepScreenOn, setOrientation, haptic, setUnsaved, close, openManager, log, setBackHandler`. داده در تکه‌های ۳۸۴KB با Base64 منتقل می‌شود (برای داده‌های سنگین مناسب نیست). رشتهٔ شیم نباید `$` داشته باشد. قابلیت‌های اپ فعلی (`FEATURES`): pickFiles, saveFile, shareFile, appFonts.list/export/install, workspace, clipboard, openExternal, haptic, orientation, keepScreenOn, unsavedGuard, backHandler, manager.

## ۹) نکته‌های تجربه‌شده
- در `index.html` ترتیب اسکریپت‌ها مهم است؛ ابزار جدید آخر بیاید.
- هدر CSP نباید خط‌جدید داشته باشد (وگرنه ناوبری ERR_ABORTED می‌شود).
- پس از `snap/restore` Undo فقط `contours/adv/unicodes/name` را برمی‌گرداند؛ تغییر جداول دیگر (hhea/os2/GPOS) با Undo برنمی‌گردد.
- حذف همپوشانی با تلورانس‌های `VTOL/ETOL=0.3` و `DELTA=0.03` تنظیم شده و برای برخوردهای تقریباً مماس پل‌زدن شکاف دارد؛ نتیجه همیشه راستی‌آزمایی می‌شود. تغییر این اعداد را حتماً با تست تصادفی دوباره بسنجید.
- (۲.۰.۰) Kerning کلاس‌دار (GPOS 2 قالب 2) اکنون خوانده و نوشته می‌شود (`rules.classKern`). `buildGlyf` می‌تواند composite واقعی (`g.comp`) و دستورهای hint (`g.hint`) بنویسد؛ هر دو فقط وقتی نوشته می‌شوند که با طرح فعلی گلیف هم‌خوان باشند (هش). برای Variable Font حالت `FS.sfnt.setNoCompact(true)` فشرده‌سازی نقطه‌ها را خاموش می‌کند.

## ۱۰) ایده‌های بعدی (هنوز ساخته نشده)
hinting افقی (محور x) و دستورهای TrueType کامل‌تر (stem عمودی، diagonal)، GPOS single/cursive/mark در Feature Compiler، FeatureVariations، instancer (استخراج یک instance ثابت از VF)، shaping واقعی در پیش‌نمایش VF، پشتیبانی CFF2.


## ۱۱) Ultra 5–7 (۲.۰.۰) — ابزارهای تازه و روش تست
**ابزارها:** Variable Font Lab + Master/Designspace · ماتریس کرنینگ کلاس‌دار (تبدیل خودکار جفت‌ها به کلاس، حذف جفت‌های زائد) · Font Doctor با Fix All Safe · موتور ساخت حروف فارسی از اسکلت+نقطه (composite واقعی) · Subsetter با بازنویسی GSUB/GPOS/GDEF/kern · موتور Composite (accent دسته‌ای، همگام‌سازی) · Font Diff · کرنینگ نوری · یابندهٔ شباهت · Auto Hinting · Feature Compiler.

**روش تست انجام‌شده (همه با ابزار مستقل):**
- OTL: رفت‌وبرگشت GSUB/GPOS/GDEF/kern روی DejaVu Sans، FreeSerif، FreeSans و Cardo؛ مقایسهٔ معنایی با fontTools (۰ اختلاف). Subset مقایسه با `fontTools.subset`.
- Variable Font: ساخته‌شده با `varfont.js` و درون‌یابی‌شده توسط `fontTools.varLib.instancer`؛ روی مسترها اختلاف ۰ و روی نقاط میانی ≤ ۰٫۰۱ واحد.
- Hinting: رندر FreeType 2.14 (Pillow) — لبه‌های بالا/پایین E/H/x/o در ppem 9–17 دقیقاً روی پیکسل می‌نشینند.
- Composite: خروجی با fontTools باز شد (`isComposite`, ترانسفورم، maxp).
- UI: همهٔ پنل‌ها در Chromium بدون‌سر (Playwright) از ابتدا تا انتها اجرا شدند.

**محدودیت‌های شناخته‌شده (صادقانه):**
- hinting فقط محور y؛ بدون stem عمودی/diagonal. پس از ویرایش طرح یک گلیف، hint همان گلیف به‌صورت خودکار کنار گذاشته می‌شود.
- Feature Compiler: sub/pos زوجی و کلاسی، lookup contextual با ورودی نشان‌دار؛ بدون GPOS single/cursive/mark (برای این‌ها ابزار Mark موجود را بزنید) و بدون `lookupflag`/`subtable`/lookup نام‌دار (نادیده گرفته می‌شود).
- Variable Font: masterها باید توپولوژی کاملاً یکسان داشته باشند (ابزار فقط گزارش می‌دهد، تطبیق خودکار نقاط ندارد). پیش‌نمایش بدون shaping است. FeatureVariations ساخته نمی‌شود.
- Subset: FeatureVariations، MATH، BASE، JSTF حذف می‌شوند؛ closure برای قواعد contextual محافظه‌کارانه (ممکن است چند گلیف اضافه نگه دارد، هیچ‌وقت کم نمی‌کند).
- موتور فارسی: اسکلت‌ها باید با نام `uniXXXX.form` یا فرم‌های ارائهٔ عربی FE70–FEFC پیدا شوند؛ جای نقطه‌ها با «مرکز جرم» تخمین زده می‌شود و در فرم‌های دم‌دار (مثل fina) ممکن است نیاز به تنظیم dx داشته باشد (فیلدهای dx/dy هر فرم).

## ۱۲) نسخه ۲.۱.۰ — پیش‌نمایش گلیف و انتخاب گسترده Unicode
- `web/js/preview.js` موتور پیش‌نمایش را فراهم می‌کند. اگر گلیف `unicodes[]` داشته باشد و `contours[]` خالی باشد، اولین کدپوینت با فونت مرجع رسم می‌شود؛ با ایجاد هر طرح واقعی، پیش‌نمایش دیگر رسم نمی‌شود.
- فونت مرجع می‌تواند از فونت پیش‌فرض رابط استودیو (بر اساس `getComputedStyle`)، فونت‌های اپلیکیشن با `appFonts.exportToStudio`، یا فونت دستگاه با نام خانوادهٔ واردشده استفاده کند. برای فونت دستگاه، WebView فقط امکان استفاده از نام خانوادهٔ فونت را دارد و API موجود `hostApi=1` فهرست فونت‌های سیستم را ارائه نمی‌کند.
- `newFontDialog` اکنون گروه‌های Unicode/Script/Block متعدد و محدودهٔ سفارشی را می‌پذیرد و قبل از ساخت تعداد کدپوینت‌ها را محاسبه می‌کند.
- پیش‌نمایش صرفاً UI است و هیچ کانتور یا داده‌ای را به گلیف وارد نمی‌کند.

## ۱۳) نسخه ۲.۴.۰ — مرکز ابزارها (`hub.js`)
- آخرین ماژول بارگذاری‌شده؛ `A.afterTools` را دور می‌زند و بعد از ساخته‌شدن همهٔ پنل‌های قدیمی، آن‌ها را در دسته‌ها بازچینی می‌کند (`CATS`). لانچرهای قدیمی (Pro/Ultra/Pro Lab) در یک `div[hidden]` نگه داشته می‌شوند تا handlerها سالم بمانند و میان‌بر جدید `click()` همان دکمه را می‌زند.
- ابزار جدید: افزودن یک آیتم به آرایهٔ `SHORT` (شناسهٔ دکمه، دسته، عنوان فا/en، توضیح، برچسب جستجو). پنل `<details>` تازه با افزودن regex به `PANELS` دسته‌بندی می‌شود.
- بازرس جدول‌ها: `StudioHub.inspect()` فونت را می‌سازد و دایرکتوری sfnt را می‌خواند.

## ۱۴) نسخه ۲.۵.۰ — موتور shaping و Font Test Lab (`shaper.js`)
- `FS.shape.run(font, text, {dir:'auto|rtl|ltr', features:{tag:bool}, lang})` ← `{glyphs:[{gi,name,u,cluster,x,y,adv,form,mark,lig,miss}], width, rtl, stat}`؛ `FS.shape.report(font,text,res)` فهرست بررسی‌ها. بدون وابستگی به UI و بدون شبکه؛ روی خروجی `FS.otl.parse` کار می‌کند و کش آن روی `font._shp` است (با تغییر GSUB/GPOS/GDEF/تعداد گلیف‌ها باطل می‌شود). قبل از اجرا `A.flushLayout()` را بزنید تا ویرایش‌های layout در `font.extra` بنشینند.
- GSUB: نوع‌های 1–6 و 8 (reverse chain)، lookupFlag (ignore base/lig/mark، mark attachment type، mark filtering set). GPOS: 1، 2 (فرمت 1 و 2)، 3 (cursive)، 4، 5، 6، 7، 8. اتصال عربی/فارسی: isol/init/medi/fina از جدول نوع اتصال یونیکد (D/R/T/U/C)، بازچینی اعراب مطابق UAX #53 (شدّه نزدیک‌تر به حرف)، bidi ساده (دو جهت، آینه‌کردن پرانتزها). ترتیب مرحله‌ها مثل HarfBuzz: ccmp/locl ← isol/fina/medi/init ← rlig/rclt/calt/liga/clig/mset ← kern/curs/mark/mkmk.
- اعتبارسنجی انجام‌شده (Chromium = HarfBuzz): عرض خروجی روی DejaVu Sans و FreeSerif برای ۱۸ رشتهٔ فارسی/عربی/اعراب‌دار/لاتین/مخلوط دقیقاً برابر (Δ<0٫1px)؛ اختلاف پیکسلی ≤۳٪ روی DejaVu و ≤۴٪ روی FreeSerif (اعراب انباشته).
- محدودیت‌های شناخته‌شده: فقط نوشتار افقی؛ فقط shaper عربی و لاتین (بدون هندی/برمه/خمر و بدون syriac fin2/fin3 و justification)؛ anchor با device table/VariationIndex نادیده؛ FeatureVariations و AAT (morx) نادیده؛ kern جدول قدیمی (نه GPOS) اعمال نمی‌شود؛ bidi کامل UAX #9 (embedding/isolate) نیست.

## ۱۵) نسخه ۲.۶.۰
- `glyphpro.js` (FS.gpro): `booleanOp(g, selContours, op)` روی موتور `ultra2.unionContours(contours,{op,isB})` (قاعدهٔ داخل/بیرون پارامتری)؛ `knifeCut` = (A∩نیم‌صفحه) ∪ (A−نیم‌صفحه)؛ alignContours، roundCorners، smoothPoints، curveToLine/lineToCurve. ابزار «knife» با پوشش‌دادن down/move/up/draw در GlyphEditor. تست: ۲۴ حالت Boolean/چاقو/گوشه/هم‌ترازی با مقایسهٔ ماسک پیکسلی (اختلاف ≤۰٫۰۵٪).
- shaper: `FS.shape.bidi` (UAX #9 به‌جز N0 جفت‌کردن براکت‌ها)، `scriptOf`، shaper هندی (خوشه‌بندی هجا، base، reph، ماترای پیش‌پایه، half/blwf/pstf/cjct، تجزیهٔ ماترای دوقسمتی)، تایلندی/لائو (سارا‌ام)، عمودی (`vertical:true`، vert/vrt2/vkrn)، kern قدیمی، پنهان‌کردن default-ignorable.
- اعتبارسنجی (FreeSerif در برابر Chromium/HarfBuzz): دواناگری، گجراتی، گورمکھی، تایلندی، عبری، تامیلی تمام نمونه‌ها دقیقاً هم‌عرض؛ بنگالی ≤۱٪ اختلاف؛ عمودی هم‌ارتفاع.
- هنوز نیست: خمر، میانمار، مغولی، تبتی، سینهالا، هانگول جامو، سریانی (اتصال)؛ FeatureVariations؛ N0 براکت‌ها؛ device/VariationIndex (در موقعیت پیش‌فرض بی‌اثر است).

## ۱۶) نسخه ۲.۷.۰
- `fea3.js`: جایگزین `FS.fea.compile` (نسخهٔ قدیمی در `FS.fea.compile2`). توکن‌ساز ← parse ← compile. lookupهای جدید با `FS.layout.addLookup` ساخته می‌شوند و `layout.js` سریالایزرهای تازه دارد: GSUB 8، GPOS 1، 2 با ValueRecord کامل، 3، 5، 8 (`serSinglePos/serPairsV/serCursive/serMarkLig/serRev`). lookupflag و markSet در GDEF ثبت می‌شود. ویژگی با script/language از `attachLang` وصل می‌شود. اعتبارسنجی: فونت ساخته‌شده با fontTools خوانده شد و shaping آن با Chromium/HarfBuzz روی ۱۳ رشتهٔ آزمایشی (pixel ≤۳٪، عرض یکسان) یکی بود. محدودیت: include، device table، aalt/featureNames/size، و decompile (describe) فقط انواع قدیمی را بازمی‌گرداند.
- `hint.js` v3: `hintX` — لبه‌های عمودی (تخت و گرد)، جفت‌کردن چپ/راست با winding، cvt ضخامت ساقهٔ X، قفل ساقه‌های هم‌راستا با SRP0+MDRP، گزینهٔ `advance` (پیش‌فرض خاموش). قاعدهٔ لبهٔ بالا/چپ = «حرکت به راست/بالا» (پر سمت راست) برای همهٔ کانتورها (خارجی و حفره). اعتبارسنجی با FreeType واقعی (ctypes، حالت PEDANTIC، v35 و v40): ۰ خطا روی DejaVu Sans و FreeSerif؛ ۸۲٪ لبه‌های عمودی روی شبکهٔ پیکسل (در برابر ۰٪)؛ بیشترین جابه‌جایی ≤۱٫۷۵px.
- `shaper.js`: نرمال‌سازی کانونی (`normalizeCps`: تجزیهٔ نویسه‌های بدون گلیف، مرتب‌سازی ccc، ترکیب فقط در صورت وجود گلیف)؛ رفع باگ: گلیف‌های حاصل از جایگزینی چندگانه فیلد موقعیت نداشتند؛ ریشهٔ انتقال عمودی cursive.

## ۱۷) نسخه ۲.۸.۰ — رفع محدودیت‌ها
**shaper.js**
- bidi: `bidiLevels` با N0 (BD16 براکت‌ها)، sos/eos از سطح صریح (نه سطح حل‌شده). فاز ۲۰۰۰ رشتهٔ تصادفی (شامل LRE/RLE/PDF/LRI/RLI): ≈۹۹٫۵٪ هم‌ترتیب با Chromium.
- نرمال‌سازی: `normalizeCps` (تجزیهٔ نویسه‌های بدون گلیف، ccc، ترکیب فقط با وجود گلیف) + هانگول الگوریتمی.
- خط‌ها: `scriptOf` → kind: arab (عربی، سریانی، مغولی، N'Ko با جدول اتصال و شکل‌های آلاف fin2/fin3)، indic (+ سینهالا، فقط اگر فونت جدول خط را دارد، مثل HarfBuzz)، khmer (`khmerReorder`: coeng+ro و ماترای پیش‌پایه)، myanmar (فقط با mym2؛ **با فونت واقعی تأیید نشده**)، hangul (ljmo/vjmo/tjmo)، thai.
- FeatureVariations: `FS.shape.fv.{parse,select,normalize}` و stage `rvrn`؛ `run(font,text,{axes,avar,location|coords})`. استودیو fvar/avar را هنگام import نگه نمی‌دارد، پس axes باید داده شود.
- فاصله (U+0020) مثل Blink با `latn` شکل می‌گیرد (`opts.spaceScript:'inherit'` برای رفتار HarfBuzz خالص).
- `FS.shape.outline(font, gi)` کانتورهای composite را باز می‌کند (آزمایشگاه قبلاً آن‌ها را خالی می‌کشید).
**fea3.js / layout.js / otl.js**
- `include(...)` با فایل مجازی «### file: name»؛ device table در `<anchor …>` و ValueRecord (سریالایز: `devTable`, format 3 anchor، بیت‌های 0x10–0x80)؛ aalt خودکار (آخرین مرحله)؛ `featureNames` ← name table + FeatureParams؛ `parameters`/`sizemenuname` برای `size`. FeatureParams (`pbytes`) اکنون هنگام بازسازی جدول حفظ می‌شود (باگ قدیمی: ssXX/size/cvXX حذف می‌شد).
- `describe3`: decompile همهٔ انواع (GSUB 1–6,8 و GPOS 1–8 با کلاس‌ها، markClass، زمینه‌ای، GDEF). رفت‌وبرگشت compile→decompile→compile روی ۱۷ رشته: ۱۷ مورد یکسان. محدودیت: deviceها در decompile حفظ نمی‌شوند؛ cvParameters فقط پارس/حفظ خام (کامپایل نمی‌شود).
**hint.js**
- `diagStems` + بخش مورب در `hintX`: SPVTL[1] عمود بر لبه، freedom vector=x، MDAP[0]/MDRP روی لبهٔ مرجع، MIRP با cvt ضخامت مورب روی لبهٔ دیگر. FreeType v35: ضخامت نزدیک عدد صحیح ۲۳٪ → ۷۰٪؛ بدون خطای pedantic در v35 و v40.

## ۱۸) نسخه ۲.۹.۰
ماژول‌های تازه (همه در `web/js`، ثبت‌شده در `index.html` و `hub.js`):
`rules.js` (FS.rules، FS.inspect) · `unidata.js`+`uniman.js` (FS.uni) · `persian.js` (FS.persian) · `latinfeat.js` (FS.latfeat) · `kernlab.js` (FS.kernlab) · `ufo.js` (FS.ufo) · `cffw.js` (FS.cff.build/toOTF؛ با `FS.cff.parse` ادغام می‌شود نه جایگزین) · `tools2.js` (FS.tt، FS.color، FS.snap، رابط Hint Inspector/Color/Macro/Snapshots/FeatureVariations).
- `layout.js`: سریالایزر device table، `setFV`/`withFV`/`attachFV` (GSUB 1.1 FeatureVariations؛ پس از commit حفظ می‌شود)، حفظ FeatureParams.
- `sfnt.js`: `buildFont` پیش از ساخت، `FS.color.sync(font)` را برای COLR/CPAL از `font.colorDefs` (نام‌محور) اجرا می‌کند.
- `shaper.js`: نمای مقایسه با فونت مرجع/آبشاری/پاراگراف در آزمایشگاه.
اعتبارسنجی: UFO را `fontTools.ufoLib.UFOReader(validate=True)` پذیرفت (۶۲۵۳ گلیف، ۰ خطا) و رفت‌وبرگشت UFO پیکسل‌به‌پیکسل یکسان بود؛ OTF: ۶۱۹۰ گلیف با TTF حداکثر ۰٫۴۶ واحد اختلاف، FreeType (موتور CFF با hint) ۴۴۷۰ بارگذاری بدون خطا، Chromium ۱–۲٪؛ COLR/CPAL را fontTools و Chromium درست خواندند؛ FeatureVariations را fontTools و shaper خواندند.
محدودیت‌های شناخته‌شدهٔ ۲٫۹٫۰ (چهار مورد اول در ۳٫۰٫۰ رفع شد، بخش ۱۹): CFF2 و ویرایش بزیهٔ مکعبی در ویرایشگر؛ دیباگر گام‌به‌گام TrueType (فقط دیس‌اسمبلر)؛ COLR نسخهٔ ۱ (گرادیان)؛ `calt` خودکار دندانه‌های فارسی؛ کشیده‌سازی بر پایهٔ ساقهٔ نازک (ابتکاری و برای فونت‌های تزئینی نیاز به بازبینی دستی دارد)؛ نام یونیکد فقط برای بلوک‌های رایج (لاتین، یونانی، سیریلیک، عبری، عربی، علائم)؛ میانمار (mym2) بدون فونت مرجع تأیید نشده.

## ۱۹) نسخه ۳.۰.۰ — پنج مورد فنی باقی‌مانده
ماژول‌های تازه: `cubic.js` (FS.cubic) · `cff2.js` (FS.cff2) · `ttdebug.js` (FS.ttdbg) · `colr1.js` (FS.colr1) · `calt.js` (FS.calt). ترتیب در `index.html`: `cubic.js` بعد از `editor.js`؛ `cff2.js` بعد از `cffw.js`؛ `ttdebug.js` و `colr1.js` بعد از `tools2.js`؛ `calt.js` بعد از `persian.js`. هر پنج در `hub.js` ثبت شده‌اند (`ttdOpen`، `o2Open`، `c1Open`، `caOpen`) و دکمهٔ CFF2 در Variable Font Lab هست (`vfBuild2`).

### ۱۹٫۱ بزیهٔ مکعبی (`cubic.js`)
- مدل: `g.contours` همچنان درجه‌دو است (همهٔ ابزارهای قدیمی همان را می‌بینند). `g.cub = {c:[کانتور], h}` منبع حقیقت ویرایش مکعبی است. نقطه: `{x,y,on,cu:1,sm?}`؛ ترتیب `on [c1 c2] on …` و دستگیره‌های بعد از آخرین on قطعهٔ بسته‌شونده‌اند؛ اندیس ۰ همیشه on است.
- اعتبار: `h` = هش `g.contours` پس از `normalized` (مثل `normalizeGlyph`). اگر ابزار دیگری (Boolean، آفست، …) طرح درجه‌دو را عوض کند، هش نمی‌خواند و `cub` کنار گذاشته و از روی درجه‌دو با ارتقای دقیق درجه ساخته می‌شود (`FS.cubic.ensure`). `FS.cubic.valid(g)` این را می‌سنجد.
- تبدیل: درجه‌دو←مکعبی دقیق است (رفت‌وبرگشت بدون تغییر، به‌جز حذف نقطهٔ تکراریِ هم‌مکان). مکعبی←درجه‌دو (`cToQ`) با تقسیم در نقاط حدی و زیربخش‌کردن تطبیقی تا خطای `FS.cubic.tol` (پیش‌فرض ۰٫۴ واحد)؛ گرد شدن به شبکهٔ صحیح تا ۰٫۷ واحد.
- ویرایشگر: `ed.setCubicMode(on)`؛ در این حالت `ed.glyph()` یک «نما» با `__real` برمی‌گرداند که `contours` آن `g.cub.c` است، پس انتخاب/جابه‌جایی/جعبه‌انتخاب/تبدیل‌ها بدون تغییر کار می‌کنند. بازنویسی‌ها: قلم مکعبی (کلیک=گوشه، کشیدن=نقطهٔ نرم)، افزودن نقطه (de Casteljau)، حذف گره، نرم↔گوشه، خط↔منحنی، نقاط حدی؛ کشیدن گره دستگیره‌هایش را می‌برد و دستگیرهٔ گرهٔ نرم همتایش را هم‌راستا نگه می‌دارد. `end()` پس از هر ویرایش `commit` می‌کند (درجه‌دو همگام می‌شود). ابزارهای فقط‌درجه‌دو (مداد، قلم‌مو، خوشنویسی، کمند، شکل، پاک‌کن) حالت مکعبی را خودکار خاموش می‌کنند.
- `editor.js` فقط سه جا تغییر کرد: `snap`/`restore` (cub همراه Undo/Redo) و `normalizeGlyph` (برای نما).
- ورودی/خروجی: `sfnt.loadFont` برای OTF/CFF/CFF2 بزیهٔ اصلی را در `g.cub` نگه می‌دارد؛ `cffw.charstring` اگر `cub` معتبر و بدون comp باشد مستقیم می‌نویسد (بدون تبدیل رفت‌وبرگشتی)؛ UFO هم `curve` می‌نویسد/می‌خواند؛ پروژه (`cb` در هر گلیف) و `ultrakit.cloneFont` هم cub را نگه می‌دارند.

### ۱۹٫۲ CFF2 (`cff2.js`)
- خواندن: INDEX32، Top/Font/Private DICT، FDSelect فرمت ۰/۳/۴، subr، `vsindex`/`blend` (فونت متغیر: نمونهٔ پیش‌فرض). `sfnt.loadFont` جدول `CFF2` را مثل `CFF ` می‌پذیرد.
- نوشتن ایستا: `FS.cff2.toOTF(font,{hints})` (charstring بدون عرض و بدون endchar؛ `cffw.charstring(...,{cff2:true})`).
- نوشتن متغیر: `FS.cff2.buildVariable(ds)` با همان مدل تغییر `varfont.js`: VarStore (یک ItemVariationData) + `blend` با دلتاهای ثابت 16.16 + fvar/avar/HVAR/MVAR/STAT (سازنده‌های `FS.vf.build*` اکنون export می‌شوند). پیش از ساخت، توپولوژی مکعبی masterها (تعداد و نوع قطعه‌ها) بررسی و مشکل‌ها گزارش می‌شود.

### ۱۹٫۳ دیباگر TrueType (`ttdebug.js`)
- `FS.ttdbg.Machine(ctx, ppem)`: مفسر کامل (همهٔ دستورها از جمله IDEF/FDEF، DELTAP/C، IUP، ISECT، SDPVTL، SROUND/S45ROUND)، حساب ثابت‌ممیز FreeType (`FT_MulFix`، `FT_MulDiv`، `FT_Vector_NormLen`، `TT_MulFix14`)، منطق مفسر نسخهٔ ۳۵. `step()`، `stepOver()`، `stepOut()`، `run(max, breakpoints)`؛ برگشت به عقب با اجرای دوبارهٔ قطعی از ابتدا تا گام n.
- ورودی: `fromFont(font)` (hint گلیف‌های استودیو با بررسی هش) یا `fromSfnt(bytes)` (TTF هینت‌دار مرجع: fpgm/prep/cvt/دستور هر گلیف).
- رابط: ۳ برنامه (glyph/prep/fpgm)، breakpoint با لمس خط، پشته، call stack، graphics state، storage، CVT (تغییرکرده‌ها رنگی)، جدول نقاط org→cur و رسم زنده با rp0/rp1/rp2 و نقطهٔ جابه‌جاشده در همین گام.

### ۱۹٫۴ COLR نسخهٔ ۱ (`colr1.js`)
- `font.colorDefs.v1 = {گلیف: گره}`؛ گره‌ها: solid، lin، rad، sweep، glyph، layers، colrglyph، translate، scale، rotate، skew، transform، composite. `FS.colr1.build` همزمان COLR نسخهٔ ۱ + رکوردهای نسخهٔ ۰ + ClipList + CPAL می‌نویسد؛ `sfnt.buildFont` اکنون `FS.colr1.sync` را صدا می‌زند (جایگزین `FS.color.sync`؛ نسخهٔ ۰ را هم می‌نویسد). زاویه‌های sweep با بایاس ۱٫۰ ذخیره می‌شوند (برای ۳۶۰°).
- `sfnt.loadFont` اکنون COLR/CPAL را به `colorDefs` تبدیل می‌کند (پیش از این هنگام ورود حذف می‌شد). `saveProject` هم `colorDefs` و `autoCalt` را نگه می‌دارد.
- رابط «Color v1»: ساخت سریع (خطی/شعاعی/جاروبی/سایه)، اعمال روی چند حرف، ویرایش مستقیم JSON با اعتبارسنجی، پیش‌نمایش Canvas (`FS.colr1.render`).

### ۱۹٫۵ calt خودکار فارسی (`calt.js`)
- فرم‌های واقعی هر حرف با شکل‌دهنده کشف می‌شوند (حرف همراه متفاوت با خود حرف تا شناسایی دوپهلو نشود)، نسخه‌های جایگزین `نام.پسوند` خودکار پیدا می‌شوند. قوانین بر پایهٔ دستهٔ حرف همسایه (دندانه‌دار، سین‌دار، جیمی، بلند، کاسه‌ای، دال/رای) و قالب‌های آماده (دندانه‌های پیاپی، پیش از بلند، پیش از کاسه‌ای، پس از جیمی، حرف تکراری، فرم پایانی پس از دندانه) به FEA تبدیل و با `FS.fea.compile` به GSUB افزوده می‌شوند. ترتیب قانون‌ها = ترتیب اولویت.
- نسخهٔ جایگزین ناموجود را می‌توان به‌صورت کپی از فرم پایه ساخت (برای ویرایش دستی). `font.autoCalt` فهرست lookupهای ساخته‌شده را نگه می‌دارد تا اعمال دوباره جایگزین شود؛ اگر پس از آن lookup دیگری اضافه شده باشد، قوانین تازه افزوده و هشدار داده می‌شود. lookupهای جداشده در جدول می‌مانند (بی‌اثر).

### ۱۹٫۶ اعتبارسنجی (پوشهٔ `tests/`)
- بزیهٔ مکعبی: ارتقا/کاهش درجه رفت‌وبرگشتی دقیق (۱۴۹۰ از ۱۴۹۵ گلیف DejaVu؛ ۵ مورد فقط نقطهٔ تکراری حذف شد)؛ OTF(Pagella) ← استودیو ← OTF: ۱۵۴۹ گلیف، ۰ اختلاف در fontTools؛ UFO: ۱۱۰ از ۱۱۹ گلیف مکعبی بدون تغییر برگشت.
- CFF2: ایستا ← fontTools، ۰ اختلاف از ۱۵۴۹؛ متغیر ← `fontTools.varLib.instancer` در موقعیت دو master: bbox و مساحت دقیقاً برابر، HVAR درست.
- دیباگر: ~۲۱٬۰۰۰ نمونهٔ گلیف×ppem از ۵ فونت هینت‌دار + ۱۵۷۶ نمونه از hint خودکار استودیو، همگی بیت‌به‌بیت برابر FreeType (v35).
- COLRv1: fontTools ساختار را خواند؛ رندر Chromium در برابر پیش‌نمایش (خطی، شعاعی+لایه+سایه، sweep، rotate+composite multiply+reflect): اختلاف میانگین ≤ ۰٫۲۵ از ۲۵۵. (باگ ترتیب فیلد و بایاس زاویهٔ sweep با همین تست پیدا شد.)
- calt: عرض متن در Chromium (HarfBuzz) با شکل‌دهندهٔ استودیو روی فونت ساخته‌شده برای ۸ رشته یکسان؛ رابط کامل در Chromium بدون خطای کنسول.

### ۱۹٫۷ محدودیت‌های شناخته‌شدهٔ ۳٫۰٫۰ (صادقانه)
- مکعبی: ابزارهای قدیمی (Boolean، آفست، …) روی تقریب درجه‌دو کار می‌کنند؛ پس از آن‌ها بزیهٔ مکعبی دقیق آن گلیف کنار گذاشته می‌شود (برای حفظ، ویرایش مکعبی را آخر انجام دهید). گلیف مرکب `cub` ندارد. stem hint خروجی CFF از طرح درجه‌دو محاسبه می‌شود.
- CFF2: نسخهٔ متغیر بدون hint و بدون subroutinize؛ یک ItemVariationData و یک FD؛ ورود فونت متغیر فقط نمونهٔ پیش‌فرض را می‌آورد. بدون Designspace با بزیهٔ مکعبی همسان، ساخت متغیر ممکن نیست (گزارش می‌شود).
- دیباگر: فقط مفسر v35 (حالت سازگاری ClearType/v40 نیست)؛ گلیف مرکب پشتیبانی نمی‌شود؛ نقاط فانتوم عمودی تقریبی‌اند؛ `cvar` ندارد.
- COLRv1: یک پالت؛ paintهای متغیر (PaintVar*) ایستا خوانده و نوشته می‌شوند؛ ClipBox از bbox گلیف‌ها (با ترنسفورم) محاسبه می‌شود؛ بعضی حالت‌های composite در پیش‌نمایش تقریبی‌اند (خروجی فایل دقیق است). پشتیبانی هر مرورگر/سیستم را جداگانه بسنجید.
- calt: قانون‌ها طراحی‌محورند (برای هر فونت باید نسخه‌های جایگزین واقعاً طراحی شوند)؛ ابزار کپی می‌سازد نه طرح تازه؛ دسته‌بندی حروف زبانی و ثابت است (دلخواه‌سازی از راه قالب «سفارشی» یا ویرایش پسوند).

## ۲۰) نسخه ۳٫۰٫۱ — قلم خوشنویسی و قلم‌های تازه (`shapes.js`، `editor.js`، `app.js`)
- باگ: `FS.shapes.stroke` برای `calli` یک چندضلعی واحد می‌ساخت (لبهٔ چپ رفت، لبهٔ راست برگشت، هر دو با همان بردار نوک). علامت cross(مماس، نوک) در طول مسیر عوض می‌شد و بخش‌های وارونه در پرکردن nonzero یا `removeOverlapGlyph` طرح قبلی/خود مسیر را خنثی می‌کردند. روی یک مسیر هشت‌مانند با ۹۲۶۵ نمونه: ۳۹۷ نقطهٔ «خورده‌شده» در نسخهٔ قدیم در برابر ۱۴ (نویز مرز) در نسخهٔ جدید.
- راه‌حل: `NIBS` (نوک = چندضلعی محدب با زاویه/نسبت ضخامت/اندازه) و `sweepNib`: برای هر قطعهٔ مسیر پوستهٔ محدب نوک در دو سر قطعه، همه ساعتگرد؛ پس هیچ‌وقت همدیگر را خنثی نمی‌کنند. `commitStroke` پیش از افزودن به گلیف، پوسته‌ها را با `StudioUltraPlus.removeOverlapGlyph` یک‌پارچه می‌کند (و بعد در صورت فعال‌بودن «ادغام»، با طرح‌های قبلی).
- قلم‌های نوک‌پهن (`NIBS`): `calli`، `naskh` (نوک سرگرد)، `nastaliq` (زاویهٔ ۶۲°)، `thuluth` (۱٫۴۵× اندازه)، `marker` (لبهٔ ضخیم، زاویهٔ ۰°). قلم‌های نواری (`RIBBON_PENS`): `pointed`، `taper`، `hollow` (دو کانتور: بیرونی ساعتگرد و حفرهٔ پادساعتگرد). زاویه و ضخامت لبه به‌ازای هر قلم در `ed.brush.angles/ratios` نگه داشته می‌شود (`strokeOpts`). افزودن قلم تازه: یک ورودی در `NIBS` یا `RIBBON_PENS` + یک آیتم در `drawTools` (`app.js`)؛ `editor.js` و حالت مکعبی خودکار آن را «ابزار آزاد» می‌شناسند.
- تست: `tests/t_pens.js` (درستی جاروب با نمونه‌برداری)، `tests/t_pens_ui.py` (رویدادهای واقعی ماوس در ویرایشگر؛ ۱۲۱ از ۱۲۱ نقطهٔ مسیر در طرح نهایی)، `tests/t_pens_old.js` (اندازه‌گیری نسخهٔ قدیم برای مقایسه؛ به فایل اصلی `shapes.js` در `/tmp/oldweb` نیاز دارد).
