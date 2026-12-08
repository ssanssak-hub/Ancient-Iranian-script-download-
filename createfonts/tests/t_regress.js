// رگرسیون مسیرهای قدیمی پس از تغییرات ۳٫۰
const FS = require('./loadall.js'); const fs = require('fs'); let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const ttf = new Uint8Array(fs.readFileSync('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'));
const f1 = FS.sfnt.loadFont(ttf); const o1 = FS.sfnt.buildFont(f1); ok(o1.length > 100000, 'TTF load → build (' + o1.length + ' bytes)');
const otf = new Uint8Array(fs.readFileSync('/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyrepagella-regular.otf'));
const f2 = FS.sfnt.loadFont(otf); const t2 = FS.sfnt.buildFont(f2); ok(t2.length > 100000, 'OTF(CFF) → TTF build (' + t2.length + ' bytes)');
const woff = FS.io && FS.io.toWOFF ? FS.io.toWOFF(o1) : null; ok(!FS.io || !FS.io.toWOFF || (woff && woff.length > 1000), 'WOFF export available/ok');
// ویرایش درجه‌دو + OTF: cub ناهمخوان کنار گذاشته شود
const g = f2.glyphs.find(x => x.cub); const before = FS.cubic.valid(g); g.contours[0][0].x += 7; ok(before && !FS.cubic.valid(g), 'stale cubic detected after a quadratic-tool edit');
const otf2 = FS.cff.toOTF(f2, { hints: false }); ok(otf2.length > 100000, 'OTF export still works with a stale-cubic glyph');
// UFO round trip (اگر موجود)
if (FS.ufo && FS.ufo.export) { try { const z = FS.ufo.export(f1); ok(z && z.length > 1000, 'UFO export'); } catch (e) { ok(false, 'UFO export: ' + e.message); } }
process.exit(fails ? 1 : 0);
