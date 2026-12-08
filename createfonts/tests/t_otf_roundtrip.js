const FS = require('./loadall.js'); const fs = require('fs');
const src = process.argv[2] || '/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyrepagella-regular.otf';
const font = FS.sfnt.loadFont(new Uint8Array(fs.readFileSync(src)));
console.log('glyphs', font.glyphs.length, 'cub kept:', font.glyphs.filter(g => g.cub).length);
const out = FS.cff.toOTF(font, { hints: false });
fs.writeFileSync('/tmp/rt.otf', out); console.log('wrote', out.length);
