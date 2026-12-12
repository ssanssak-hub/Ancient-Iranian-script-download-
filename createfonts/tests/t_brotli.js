// آزمون رمزگذار Brotli (FS.brotli در export.js): خروجی باید با رمزگشای استاندارد (zlib.brotliDecompressSync) بایت‌به‌بایت برگردد
const fs=require('fs'),zlib=require('zlib');
const {load}=require('./load.js');const FS=load(['macnames','sfnt','cff','export']);
const C=FS.brotli.compress;let ok=0,bad=0;
function chk(name,u8){let out;try{out=C(u8);const back=zlib.brotliDecompressSync(Buffer.from(out));
  const same=back.length===u8.length&&Buffer.compare(back,Buffer.from(u8))===0;
  if(same){ok++;console.log('OK  ',name,u8.length,'->',out.length);}else{bad++;console.log('FAIL',name,'mismatch',back.length,u8.length);}
 }catch(e){bad++;console.log('FAIL',name,String(e.message).slice(0,80));}}
let seed=12345;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};
chk('empty',new Uint8Array(0));chk('1 byte',Uint8Array.of(65));chk('2 bytes',Uint8Array.of(1,2));
chk('zeros 1000',new Uint8Array(1000));chk('zeros 100000',new Uint8Array(100000));
chk('single byte value',new Uint8Array(77).fill(9));
chk('two symbols',Uint8Array.from({length:5000},(_,i)=>i%3?7:200));
chk('random 10',Uint8Array.from({length:10},()=>rnd()*256));
chk('random 5000',Uint8Array.from({length:5000},()=>rnd()*256));
chk('random 300000',Uint8Array.from({length:300000},()=>rnd()*256));
chk('skewed',Uint8Array.from({length:200000},()=>Math.floor(Math.pow(rnd(),6)*256)));
chk('uniform 256 symbols',Uint8Array.from({length:256*40},(_,i)=>i%256));
chk('text',Buffer.from('the quick brown fox jumps over the lazy dog. '.repeat(500)));
chk('mixed runs',Uint8Array.from({length:400000},(_,i)=>(i>>10)%2?0:(rnd()*4|0)));
chk('3 symbols',Uint8Array.from({length:3000},()=>[1,2,250][rnd()*3|0]));
chk('4 symbols',Uint8Array.from({length:3000},()=>[1,2,250,99][rnd()*4|0]));
chk('2.5MB multi-chunk',Uint8Array.from({length:2500000},(_,i)=>(i*7+(i>>9))&255));
chk('big random 2MB',Uint8Array.from({length:2100000},()=>rnd()*256));
chk('far matches',(()=>{const a=new Uint8Array(3000000);for(let i=0;i<1000;i++)a[i]=rnd()*256;for(let i=1000;i<a.length;i++)a[i]=(i<2000000)?rnd()*256:a[i-1999000];return a;})());
for(const p of ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf']){if(fs.existsSync(p)){const b=fs.readFileSync(p);chk(p.split('/').pop(),new Uint8Array(b));
  const z=zlib.deflateSync(b,{level:9}).length,br=zlib.brotliCompressSync(b).length;console.log('   ref: zlib-9',z,' real-brotli',br);}}
console.log(ok+' ok, '+bad+' fail');process.exit(bad?1:0);
