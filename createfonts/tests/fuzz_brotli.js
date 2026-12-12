// فاز تصادفی رمزگذار Brotli در برابر رمزگشای zlib (FUZZ_SECONDS، پیش‌فرض ۱۰)
const fs=require('fs'),zlib=require('zlib');
const {load}=require('./load.js');const FS=load(['macnames','sfnt','cff','export']);
let seed=+process.argv[2]||1;const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return ((seed>>>0)%1000003)/1000003;};
let bad=0,n=0;const t0=Date.now();
const LIMIT=(+process.env.FUZZ_SECONDS||10)*1000;
while(Date.now()-t0<LIMIT){
  const len=[0,1,2,3,5,17,100,1000,4096,65535,65536,70000,200000][rnd()*13|0]+(rnd()*50|0);
  const kind=rnd()*8|0,alpha=[1,2,3,4,5,17,64,256][rnd()*8|0],a=new Uint8Array(len);
  for(let i=0;i<len;i++){
    if(kind===0)a[i]=rnd()*alpha;
    else if(kind===1)a[i]=(i%(1+(alpha&15)))*3;
    else if(kind===2)a[i]=rnd()<0.97?0:rnd()*256;
    else if(kind===3)a[i]=i>300&&rnd()<0.9?a[i-1-(rnd()*300|0)]:rnd()*alpha;
    else if(kind===4)a[i]=Math.floor(Math.pow(rnd(),4)*alpha);
    else if(kind===5)a[i]=(i>>((alpha&7)+1))&255;
    else if(kind===6)a[i]=i>2000&&rnd()<0.8?a[i-2000+(rnd()*3|0)]:rnd()*256;
    else a[i]=rnd()*256;
  }
  n++;let out;try{out=FS.brotli.compress(a);const b=zlib.brotliDecompressSync(Buffer.from(out));if(Buffer.compare(b,Buffer.from(a))!==0){bad++;console.log('MISMATCH',len,kind,alpha);}}
  catch(e){bad++;console.log('FAIL',len,kind,alpha,e.code);}
}
console.log('cases',n,'bad',bad);process.exit(bad?1:0);
