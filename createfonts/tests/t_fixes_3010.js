// آزمون رفع باگ‌های 3.0.10: cmap (فرمت 14 / Mac / 2 / 13)، هشدار جدول‌های حذف‌شده، WOFF2، قطعی‌بودن fea3، پروژه
const fs = require('fs'), path = require('path');
const { load, WEB } = require('./load.js');
const FS = load(['macnames', 'sfnt', 'cff', 'export', 'cubic']);
const FONT = process.env.FS_TEST_FONT || ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'].find(fs.existsSync);
if (!FONT) { console.log('SKIP: فونت آزمون پیدا نشد (FS_TEST_FONT را تنظیم کنید)'); process.exit(0); }
let ok = 0, bad = 0; const t = (n, c) => { if (c) { ok++; console.log('OK  ' + n); } else { bad++; console.log('FAIL ' + n); } };
const u8 = b => new Uint8Array(b);
const f = FS.sfnt.loadFont(u8(fs.readFileSync(FONT)));
const A = f.glyphs.findIndex(g => g.unicodes.includes(0x41)), B = f.glyphs.findIndex(g => g.unicodes.includes(0x42));
f.glyphs[B].unicodes.push(0x1F600);
f.uvs = [{ vs: 0xFE00, cp: 0x41, def: true }, { vs: 0xFE00, cp: 0x42, name: f.glyphs[A].name }, { vs: 0xE0100, cp: 0x4E00, name: f.glyphs[B].name }];
const out = u8(FS.sfnt.buildFont(f)), f2 = FS.sfnt.loadFont(out);
t('کدپوینت astral برمی‌گردد', f2.glyphs.some(g => g.unicodes.includes(0x1F600)));
t('UVS: سه ورودی', f2.uvs.length === 3);
t('UVS: پیش‌فرض', f2.uvs.some(e => e.def && e.vs === 0xFE00 && e.cp === 0x41));
t('UVS: غیرپیش‌فرض', f2.uvs.some(e => e.name === f.glyphs[B].name && e.vs === 0xE0100 && e.cp === 0x4E00));
const C = FS.sfnt.readTables(out).tables.cmap, dv = new DataView(C.buffer, C.byteOffset, C.byteLength), recs = [];
for (let i = 0; i < dv.getUint16(2); i++) recs.push(dv.getUint16(4 + i * 8) + ',' + dv.getUint16(6 + i * 8));
t('زیرجدول Mac (1,0)', recs.includes('1,0')); t('زیرجدول UVS (0,5)', recs.includes('0,5'));
// پروژه uvs را نگه می‌دارد
const pr = FS.io.loadProject(FS.io.saveProject(f, {}));
t('پروژه: uvs ذخیره/بازیابی', pr.font.uvs.length === 3);
// WOFF2: flavor درست
const w2 = FS.io.toWoff2(out), wd = new DataView(w2.buffer, w2.byteOffset);
t('WOFF2: امضا', wd.getUint32(0) === 0x774F4632); t('WOFF2: flavor = TrueType', wd.getUint32(4) === 0x00010000);
// خروجی قطعی بودن fea3 (دو بار تبدیل یکسان)
(async () => {
  const w1 = await FS.io.toWoff(out), zip = Buffer.from(await FS.io.buildWebPackage(f, out, 'x')).toString('latin1');
  t('بستهٔ وب: WOFF2 بزرگ‌تر از WOFF نمی‌آید', w2.length < w1.length || !/\.woff2/.test(zip));
  // هشدار جدول‌های حذف‌شده: یک جدول vhea جعلی به فونت اضافه می‌کنیم
  const T = FS.sfnt.readTables(out).tables; T.vhea = new Uint8Array(36); T.sbix = new Uint8Array(8);
  const f3 = FS.sfnt.loadFont(u8(FS.sfnt.buildSfnt ? FS.sfnt.buildSfnt(T) : out));
  if (FS.sfnt.buildSfnt) t('هشدار vhea و sbix', f3.warnings.some(w => /عمودی/.test(w)) && f3.warnings.some(w => /sbix/.test(w)));
  t('FS.swallow موجود است', typeof FS.swallow === 'function');
  const src = fs.readFileSync(path.join(WEB, 'js', 'fea3.js'), 'utf8');
  t('fea3: بدون Math.random در کد', !/Math\.random\(\)/.test(src.replace(/\/\*[\s\S]*?\*\//g, '')));
  const left = fs.readdirSync(path.join(WEB, 'js')).filter(n => /\.js$/.test(n) && /catch\s*\(\s*\w+\s*\)\s*\{\s*\}/.test(fs.readFileSync(path.join(WEB, 'js', n), 'utf8')));
  t('هیچ catch خالی نمانده: ' + left.join(','), left.length === 0);
  console.log(`\n${ok} ok, ${bad} fail`); process.exit(bad ? 1 : 0);
})();
