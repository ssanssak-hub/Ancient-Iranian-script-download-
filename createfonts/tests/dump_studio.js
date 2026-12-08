const FS = require('./loadall.js'); const fs = require('fs');
const font = FS.sfnt.loadFont(new Uint8Array(fs.readFileSync('/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf')));
font.glyphs.length > 300 && (font.glyphs = font.glyphs); 
const r = FS.hint.run(font, {}); console.log('hint.run ->', JSON.stringify(r).slice(0, 200));
const out = FS.sfnt.buildFont(font); fs.writeFileSync('/tmp/hinted.ttf', out);
const info = FS.ttdbg.fromFont(font); const res = {};
for (const ppem of [9, 12, 16, 24]) {
  const m = new FS.ttdbg.Machine(info, ppem); m.prepare(); res[ppem] = { prep: m.prepError || m.fpgmError || null };
  for (let gi = 0; gi < Math.min(font.glyphs.length, 400); gi++) {
    const g = info.glyph(gi); if (!g || !g.pts.length || g.stale) continue; m.loadGlyph(gi); if (!m.done) m.run(2e6);
    const z = m.pts, n = z.nReal, pp1 = z.cx[z.n - 4]; res[ppem][gi] = { e: m.error, hint: g.instr.length, x: z.cx.slice(0, n).map(v => v - pp1), y: z.cy.slice(0, n) };
  }
}
fs.writeFileSync('/tmp/mine.json', JSON.stringify(res));
const withHint = Object.values(res[12]).filter(v => v && v.hint).length; console.log('glyphs with studio hints @12ppem:', withHint);
