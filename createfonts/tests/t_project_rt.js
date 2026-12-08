// پروژه: ذخیره/بازیابی cubic و colorDefs.v1
const FS = require('./loadall.js'); const fs = require('fs');
const font = FS.sfnt.loadFont(new Uint8Array(fs.readFileSync('/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyrepagella-regular.otf')));
font.colorDefs = { palette: [[1, 2, 3, 255], [4, 5, 6, 255]], glyphs: {}, v1: { A: { t: 'glyph', glyph: 'A', paint: { t: 'solid', pal: 1 } } } };
const bytes = FS.io.saveProject(font, {}); const lp = FS.io.loadProject(bytes), f2 = lp.font || lp;
console.log('cubic restored:', f2.glyphs.filter(g => FS.cubic.valid(g)).length, '/', font.glyphs.filter(g => FS.cubic.valid(g)).length, ' colorDefs.v1 restored:', !!(f2.colorDefs && f2.colorDefs.v1 && f2.colorDefs.v1.A));
