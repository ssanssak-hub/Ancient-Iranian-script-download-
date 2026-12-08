const { load } = require('./load.js');
const FS = load(['macnames','sfnt','cff','export','fsgeom','cubic']);
const fs = require('fs');
const f = process.argv[2] || '/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyrepagella-regular.otf';
const buf = new Uint8Array(fs.readFileSync(f));
const rt = FS.sfnt.readTables(buf);
const parsed = FS.cff.parse(rt.tables['CFF ']);
function polyOfCubic(c, N = 40) { const pts = []; const sg = FS.cubic.segsOf(c);
  pts.push({x: c[0].x, y: c[0].y});
  sg.forEach(s => { const p0 = c[s.i], p3 = c[s.j]; if (s.k === 2) { const cu=[p0,c[s.i+1],c[s.i+2],p3]; for (let k=1;k<=N;k++) pts.push(FS.cubic.cubicAt(cu,k/N)); } else pts.push({x:p3.x,y:p3.y}); });
  return pts; }
function distPoly(p, poly) { let m=1e18; for (let i=0;i+1<poly.length;i++){const a=poly[i],b=poly[i+1];const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy;let t=l?Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/l)):0;const x=a.x+dx*t-p.x,y=a.y+dy*t-p.y;m=Math.min(m,Math.hypot(x,y));} return m; }
let worst = 0, glyphs = 0, ptsNew = 0, ptsOld = 0;
for (let gi = 0; gi < Math.min(parsed.glyphs.length, 600); gi++) {
  const cub = FS.cubic.fromCffParsed(parsed.glyphs[gi].contours);
  if (!cub.length) continue; glyphs++;
  const quad = FS.cubic.cToQ(cub, 0.4, true);
  const old = FS.cff.toQuadratic(parsed.glyphs[gi].contours);
  quad.forEach(c => ptsNew += c.length); old.forEach(c => ptsOld += c.length);
  const polysQ = quad.map(c => FS.geo.flatten(c, 24)), polysC = cub.map(c => polyOfCubic(c));
  // for each cubic poly point, distance to the nearest quad poly; and vice versa
  polysC.forEach(pc => pc.forEach(p => { let m = 1e18; polysQ.forEach(pq => { const q2 = pq.concat([pq[0]]); m = Math.min(m, distPoly(p, q2)); }); worst = Math.max(worst, m); }));
  polysQ.forEach(pq => pq.forEach(p => { let m = 1e18; polysC.forEach(pc => { const c2 = pc.concat([pc[0]]); m = Math.min(m, distPoly(p, c2)); }); worst = Math.max(worst, m); }));
}
console.log(f.split('/').pop(), 'glyphs', glyphs, 'max deviation', worst.toFixed(3), 'units; points new/old', ptsNew, ptsOld);
