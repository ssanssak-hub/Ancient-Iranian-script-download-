const FS = require('./loadall.js'); const fs = require('fs');
const [,, fontPath, ppemsS, gmax] = process.argv;
const info = FS.ttdbg.fromSfnt(new Uint8Array(fs.readFileSync(fontPath)));
const out = {};
for (const ppem of ppemsS.split(',').map(Number)) {
  const m = new FS.ttdbg.Machine(info, ppem); const ok = m.prepare();
  const res = {}; res.prep = ok ? 1 : (m.fpgmError || m.prepError || 'err');
  for (let gi = 0; gi < Math.min(info.numGlyphs, +gmax); gi++) {
    const g = info.glyph(gi); if (!g || !g.pts.length) continue;
    m.loadGlyph(gi); let err = null;
    if (!m.done) { m.run(2e6); err = m.error; }
    const z = m.pts, n = z.nReal, pp1 = z.cx[z.n - 4];
    res[gi] = { e: err, x: z.cx.slice(0, n).map(v => v - pp1), y: z.cy.slice(0, n) };
  }
  out[ppem] = res;
}
fs.writeFileSync('/tmp/mine.json', JSON.stringify(out));
