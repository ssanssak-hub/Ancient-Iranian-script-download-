#!/bin/bash
# اجرا:  FS_WEB=/path/to/font-studio/web ./run_all.sh
# نیازها: node، python3 + playwright (chromium)، fontTools، libfreetype.
# متغیرهای اختیاری:  FS_FONT_SANS (پیش‌فرض DejaVuSans)، FS_FONT_SERIF، FS_FONT_FREESANS، FS_TEST_FONT
#
# رفتار: هر مرحله‌ای که شکست بخورد ثبت می‌شود و در پایان کد خروج ≠ ۰ برمی‌گردد.
# مرحله‌هایی که فایل یا فونت لازمشان در این مخزن نیست «SKIP» می‌شوند (و شمرده می‌شوند)؛ بی‌صدا رد نمی‌شوند.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
export FS_WEB=${FS_WEB:-$HERE/web}
[ -d "$FS_WEB/js" ] || { echo "FS_WEB درست نیست: $FS_WEB (پوشهٔ web از font-studio.zip را بدهید)"; exit 2; }
TESTS="$HERE/tests"; [ -d "$TESTS" ] || TESTS="$HERE"
FAILS=(); SKIPS=(); PASSES=0
first() { for p in "$@"; do [ -f "$p" ] && { echo "$p"; return; }; done; }
DJ=${FS_FONT_SANS:-$(first /usr/share/fonts/truetype/dejavu/DejaVuSans.ttf)}
FSERIF=${FS_FONT_SERIF:-$(first /usr/share/fonts/truetype/freefont/FreeSerif.ttf)}
FSANS=${FS_FONT_FREESANS:-$(first /usr/share/fonts/truetype/freefont/FreeSans.ttf)}
export FS_TEST_FONT=${FS_TEST_FONT:-$DJ}

# run <عنوان> <فایل آزمون> <مفسر> [آرگومان‌ها...] — اگر فایل نباشد SKIP، اگر کد خروج ≠ ۰ باشد FAIL
run() {
  local title="$1" file="$2" interp="$3"; shift 3
  echo "== $title"
  if [ ! -f "$TESTS/$file" ]; then echo "   SKIP ($file در مخزن نیست)"; SKIPS+=("$file"); return; fi
  if ( cd "$TESTS" && $interp "$file" "$@" ); then PASSES=$((PASSES+1)); else echo "   FAIL ($file)"; FAILS+=("$file"); fi
}
# مثل run ولی خروجی باید دست‌کم یک خط با الگو داشته باشد (برای آزمون‌های قدیمی که OK/SAME چاپ می‌کنند)
run_count() {
  local title="$1" pat="$2" file="$3"; shift 3
  echo "== $title"
  if [ ! -f "$TESTS/$file" ]; then echo "   SKIP ($file در مخزن نیست)"; SKIPS+=("$file"); return; fi
  local out n; out=$( cd "$TESTS" && python3 "$file" "$@" 2>&1 ); n=$(printf '%s\n' "$out" | grep -c "$pat")
  echo "   $n مورد $pat"; if [ "$n" -gt 0 ] && ! printf '%s\n' "$out" | grep -q "^FAIL\|Traceback"; then PASSES=$((PASSES+1)); else printf '%s\n' "$out" | tail -5; FAILS+=("$file"); fi
}

# ===== هستهٔ قدیمی (در صورت وجود فایل‌ها) =====
[ -n "$DJ" ] && run_count "Glyph Pro (Boolean/چاقو/گوشه/هم‌ترازی)" "^OK" t6.py
[ -n "$DJ" ] && run_count "فارسی/عربی (پیکسل)" "^OK" t3.py "$DJ" '["سلام دنیا","مُحَمَّدٌ رَسُولُ اللَّهِ","می‌خواهم کتاب‌ها"]'
[ -n "$FSANS" ] && run_count "سریانی" "^OK" t3.py "$FSANS" '["ܐܒܓܐ","ܕܐ ܘܐ ܒܐ ܪܐ"]'
run_count "bidi تصادفی" "^OK" fuzz.py 7 400
run "رابط‌ها (همهٔ آزمایشگاه‌ها)" t13.py python3

# ===== ۳٫۰٫۰ =====
run "بزیهٔ مکعبی: رفت‌وبرگشت" t_cubic1.js node
run "بزیهٔ مکعبی: دقت" t_cubic2.js node
run "OTF ← استودیو ← OTF" t_otf_roundtrip.js node
run "CFF2 ایستا" t_cff2.js node
run "CFF2 متغیر" t_cff2var.js node
run "دیباگر TrueType در برابر FreeType" t_ttdebug.py python3
run "COLR v1 (fontTools)" t_colr1.js node
run "COLR v1 (رندر Chromium)" t_colr1_render.py python3
run "calt خودکار (JS)" t_calt.js node
run "calt خودکار در برابر HarfBuzz" t_calt.py python3
run "پروژه رفت‌وبرگشت" t_project_rt.js node
run "UFO مکعبی" t_ufo_cubic.py python3
run "رگرسیون" t_regress.js node

# ===== ۳٫۰٫۱ تا ۳٫۰٫۹ =====
run "قلم‌ها (قدیمی)" t_pens_old.js node
run "قلم خوشنویسی و قلم‌های تازه" t_pens.js node
run "قلم‌ها در رابط" t_pens_ui.py python3
run "قلم دوسر: عبور از روی/زیر" t_hollow_ou.js node
run "بازگشت به گلیف در فهرست" t_ui_grid_return.py python3
run "قلم‌های طبیعت ۳٫۰٫۴" t_nature_pens.js node
run "ساده‌سازی/زبری/قلم شخصی/مهر ۳٫۰٫۵" t_pens_305.js node
run "برش آزاد ۳٫۰٫۶" t_fcut.js node
run "برش آزاد (رابط)" t_fcut_ui.js node
run "اتصال قطعات (commit/join)" t_commit_join.js node
run "قلم‌های طبیعت ۳٫۰٫۷" t_nature_307.js node
run "قلم پیش‌فرض و حافظه ۳٫۰٫۷" t_defpen_307.js node
run "بلوک قلم‌ها ۳٫۰٫۸" t_penblock_308.js node
run "سازمان‌دهی قلم‌ها ۳٫۰٫۹" t_penorg_309.js node
run "مرورگر ۳٫۰٫۹" browser_309.py python3
run "رابط (smoke)" t_ui_smoke.py python3

# ===== ۳٫۰٫۱۰: رفع باگ‌ها (cmap/جدول‌های حذف‌شده/WOFF2/قطعی‌بودن) =====
run "رفع باگ‌های ۳٫۰٫۱۰" t_fixes_3010.js node

# ===== ۳٫۰٫۱۱: WOFF2 فشرده (رمزگذار Brotli) =====
export FS_TMP=${FS_TMP:-$(mktemp -d)}
run "رمزگذار Brotli در برابر رمزگشای استاندارد" t_brotli.js node
run "فاز تصادفی Brotli" fuzz_brotli.js node 5
run "WOFF2 فشرده: جدول‌ها بایت‌به‌بایت" t_woff2.js node
run "WOFF2 در Chromium (بارگذاری و رندر)" t_woff2_chromium.py python3

echo
echo "نتیجه: $PASSES موفق، ${#FAILS[@]} شکست، ${#SKIPS[@]} رد‌شده"
[ ${#SKIPS[@]} -gt 0 ] && echo "رد‌شده‌ها: ${SKIPS[*]}"
[ ${#FAILS[@]} -gt 0 ] && { echo "شکست‌ها: ${FAILS[*]}"; exit 1; }
exit 0
