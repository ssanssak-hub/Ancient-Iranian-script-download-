const { load } = require('./load.js');
const FS = load(['macnames','sfnt','cff','export','fsgeom','cubic']);
const fs = require('fs');
const buf = new Uint8Array(fs.readFileSync('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'));
const font = FS.sfnt.loadFont(buf);
let bad = 0, n = 0, maxd = 0;
for (let gi = 0; gi < Math.min(font.glyphs.length, 1500); gi++) {
  const g = font.glyphs[gi]; if (!g.contours.length) continue;
  const h0 = FS.cubic.hash(g.contours);
  const cub = FS.cubic.qToC(g.contours);
  const q = FS.cubic.cToQ(cub, 0.4, false);
  const h1 = FS.cubic.hash(q); n++;
  if (h0 !== h1) { bad++; if (bad < 4) console.log('mismatch', g.name); }
}
console.log('quad->cubic->quad exact roundtrip:', n - bad, '/', n);
