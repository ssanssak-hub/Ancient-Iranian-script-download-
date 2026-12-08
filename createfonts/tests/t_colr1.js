const FS = require('./loadall.js'); const fs = require('fs');
const font = FS.sfnt.loadFont(new Uint8Array(fs.readFileSync('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')));
const by = n => font.glyphs.findIndex(g => g.name === n);
const names = ['H', 'O', 'S', 'A'];
font.colorDefs = { palette: [[220, 38, 38, 255], [37, 99, 235, 255], [250, 204, 21, 255], [20, 20, 20, 255]], glyphs: {}, v1: {
  H: { t: 'glyph', glyph: 'H', paint: { t: 'lin', p0: [0, 0], p1: [0, 1493], p2: [1000, 0], stops: [{ o: 0, pal: 0 }, { o: 1, pal: 1 }], extend: 'pad' } },
  O: { t: 'layers', layers: [
    { t: 'translate', dx: 40, dy: -40, paint: { t: 'glyph', glyph: 'O', paint: { t: 'solid', pal: 3, alpha: 0.35 } } },
    { t: 'glyph', glyph: 'O', paint: { t: 'rad', c0: [800, 800], r0: 0, c1: [800, 800], r1: 900, stops: [{ o: 0, pal: 2 }, { o: 1, pal: 0 }], extend: 'pad' } } ] },
  S: { t: 'glyph', glyph: 'S', paint: { t: 'sweep', c: [600, 700], a0: 0, a1: 360, stops: [{ o: 0, pal: 0 }, { o: 0.5, pal: 2 }, { o: 1, pal: 1 }], extend: 'pad' } },
  A: { t: 'rotate', angle: 8, cx: 700, cy: 0, paint: { t: 'composite', mode: 'multiply', backdrop: { t: 'glyph', glyph: 'A', paint: { t: 'solid', pal: 2 } }, src: { t: 'glyph', glyph: 'A', paint: { t: 'lin', p0: [0, 0], p1: [1400, 0], stops: [{ o: 0, pal: 1 }, { o: 1, pal: 0 }], extend: 'reflect' } } } } } };
const out = FS.sfnt.buildFont(font); fs.writeFileSync('/tmp/colr1.ttf', out); console.log('built', out.length, 'COLR bytes', font.extra.COLR.length);
// round trip through the studio parser
const f2 = FS.sfnt.loadFont(out); console.log('re-parsed v1 glyphs:', Object.keys(f2.colorDefs.v1 || {}).join(','), 'palette', f2.colorDefs.palette.length);
function norm(o) { if (Array.isArray(o)) return o.map(norm); if (o && typeof o === 'object') { const r = {}; Object.keys(o).forEach(k => r[k] = norm(o[k])); if (r.t === 'solid' && r.alpha === undefined) r.alpha = 1; if (r.pal !== undefined && r.o !== undefined && r.alpha === undefined) r.alpha = 1; return r; } return o; }
function close(a, b) { a = norm(a); b = norm(b); return close2(a, b); }
function close2(a, b) { if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 0.01; if (a && typeof a === 'object' && b && typeof b === 'object') { const ka = Object.keys(a), kb = Object.keys(b); return ka.length === kb.length && ka.every(k => close2(a[k], b[k])); } return a === b; }
for (const n of ['H', 'O', 'S', 'A']) console.log('round-trip tree', n, close(f2.colorDefs.v1[n], font.colorDefs.v1[n]));
console.log(JSON.stringify(f2.colorDefs.v1.A).slice(0, 420)); console.log(JSON.stringify(font.colorDefs.v1.A).slice(0, 420));
