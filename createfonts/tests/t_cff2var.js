const FS = require('./loadall.js'); const fs = require('fs');
const src = '/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyrepagella-regular.otf';
const buf = new Uint8Array(fs.readFileSync(src));
const m1 = FS.sfnt.loadFont(buf), m2 = FS.sfnt.loadFont(buf);
m2.glyphs.forEach(g => { if (!g.cub) return; g.cub.c.forEach(c => c.forEach(p => { p.x = Math.round(p.x * 1.1) + 7; p.y = p.y + (p.y > 300 ? 12 : 0); })); g.adv = Math.round(g.adv * 1.1) + 14; FS.cubic.commit(g); });
const ds = { axes: [{ tag: 'wght', name: 'Weight', min: 400, def: 400, max: 700, map: [] }],
  masters: [{ name: 'Regular', font: m1, loc: { wght: 400 } }, { name: 'Bold', font: m2, loc: { wght: 700 } }], defIndex: 0, instances: [{ name: 'Regular', loc: { wght: 400 } }, { name: 'Bold', loc: { wght: 700 } }] };
const r = FS.cff2.buildVariable(ds, {});
fs.writeFileSync('/tmp/var_cff2.otf', r.bytes); console.log('var CFF2 bytes', r.bytes.length, 'regions', r.regions);
const f2 = FS.sfnt.loadFont(r.bytes); console.log('studio re-import ok, glyphs', f2.glyphs.length);
// expected master 2 outlines for comparison
fs.writeFileSync('/tmp/m2.otf', FS.cff.toOTF(m2, {hints:false}));
