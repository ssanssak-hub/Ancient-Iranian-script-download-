// آزمون WOFF2 فشرده: جریان Brotli با رمزگشای استاندارد باز می‌شود و جدول‌ها بایت‌به‌بایت با TTF یکی‌اند
const fs=require('fs'),zlib=require('zlib');const {load}=require('./load.js');
const FS=load(['macnames','sfnt','cff','export','cubic']);
const fonts=[process.env.FS_TEST_FONT,'/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf','/usr/share/texmf/fonts/opentype/public/lm/lmmonolt10-oblique.otf'].filter(p=>p&&fs.existsSync(p));
let ok=0,bad=0;const t=(n,c,x)=>{if(c){ok++;console.log('OK  '+n+(x?'  '+x:''));}else{bad++;console.log('FAIL '+n+(x?'  '+x:''));}};
function rd128(b,p){let v=0;for(let i=0;i<5;i++){const x=b[p.i++];v=v*128+(x&127);if(!(x&128))return v;}throw new Error('uint128');}
(async()=>{
for(const p of fonts){
  const nm=p.split('/').pop();const f=FS.sfnt.loadFont(new Uint8Array(fs.readFileSync(p)));
  const ttf=new Uint8Array(FS.sfnt.buildFont(f)),T=FS.sfnt.readTables(ttf).tables;
  const w2=FS.io.toWoff2(ttf),w1=await FS.io.toWoff(ttf),dv=new DataView(w2.buffer,w2.byteOffset,w2.byteLength);
  t(nm+': امضا و طول',dv.getUint32(0)===0x774F4632&&dv.getUint32(8)===w2.length&&w2.length%4===0);
  const n=dv.getUint16(12),tot=dv.getUint32(20),pos={i:48},names=Object.keys(T).sort();let sum=0;const ents=[];
  const TAGS=['cmap','head','hhea','hmtx','maxp','name','OS/2','post','cvt ','fpgm','glyf','loca','prep','CFF ','VORG','EBDT','EBLC','gasp','hdmx','kern','LTSH','PCLT','VDMX','vhea','vmtx','BASE','GDEF','GPOS','GSUB','EBSC','JSTF','MATH','CBDT','CBLC','COLR','CPAL','SVG ','sbix','acnt','avar','bdat','bloc','bsln','cvar','fdsc','feat','fmtx','fvar','gvar','hsty','just','lcar','mort','morx','opbd','prop','trak','Zapf','Silf','Glat','Gloc','Feat','Sill'];
  for(let i=0;i<n;i++){const fl=w2[pos.i++];let tag=(fl&63)===63?String.fromCharCode(...w2.slice(pos.i,pos.i+=4)):TAGS[fl&63];const ol=rd128(w2,pos);
    if(((fl>>6)&3)===0&&(tag==='glyf'||tag==='loca'))rd128(w2,pos);ents.push([tag,ol]);sum+=ol;}
  const start=pos.i,raw=zlib.brotliDecompressSync(Buffer.from(w2.subarray(start,start+tot)));
  let off=0,same=true;for(const [tag,ol] of ents){const a=raw.subarray(off,off+ol);if(Buffer.compare(a,Buffer.from(T[tag]))!==0)same=false;off+=ol;}
  t(nm+': '+n+' جدول بایت‌به‌بایت برابر',same&&off===raw.length);
  t(nm+': WOFF2 کوچک‌تر از TTF',w2.length<ttf.length*0.9,`ttf ${ttf.length} woff ${w1.length} woff2 ${w2.length}`);
  t(nm+': WOFF2 ≤ WOFF×1.02',w2.length<=w1.length*1.02);
  const TMP=process.env.FS_TMP||require('os').tmpdir();fs.writeFileSync(TMP+'/'+nm+'.woff2',w2);fs.writeFileSync(TMP+'/'+nm+'.rebuilt.ttf',ttf);
}
const zipBytes=await FS.io.buildWebPackage(FS.sfnt.loadFont(new Uint8Array(fs.readFileSync(fonts[0]))),new Uint8Array(FS.sfnt.buildFont(FS.sfnt.loadFont(new Uint8Array(fs.readFileSync(fonts[0]))))),'x');
t('بستهٔ وب: WOFF2 داخل زیپ می‌آید',/\.woff2/.test(Buffer.from(zipBytes).toString('latin1')));
console.log(ok+' ok, '+bad+' fail');process.exit(bad?1:0);
})();
