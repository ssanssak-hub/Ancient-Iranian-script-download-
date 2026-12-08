const FS = require('./loadall.js'); const fs = require('fs');
const src = '/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyrepagella-regular.otf';
const font = FS.sfnt.loadFont(new Uint8Array(fs.readFileSync(src)));
const out = FS.cff2.toOTF(font, { hints: true });
fs.writeFileSync('/tmp/static_cff2.otf', out); console.log('CFF2 OTF bytes', out.length);
// re-import through studio
const f2 = FS.sfnt.loadFont(out); console.log('reimport glyphs', f2.glyphs.length, 'cub', f2.glyphs.filter(g=>g.cub).length);
