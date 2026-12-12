import asyncio,base64,sys,glob,os,tempfile
TMP=os.environ.get('FS_TMP') or tempfile.gettempdir()  # همان پوشه‌ای که t_woff2.js می‌نویسد
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox'])
        pg=await b.new_page()
        await pg.set_content('<canvas id=c width=600 height=120></canvas>')
        names=[n for n in ['DejaVuSans.ttf','LiberationSerif-Italic.ttf','lmmonolt10-oblique.otf'] if os.path.exists(os.path.join(TMP,n+'.woff2'))]
        if not names: print('SKIP: ابتدا t_woff2.js را اجرا کنید'); sys.exit(0)
        bad=0
        for n in names:
            w2=base64.b64encode(open(os.path.join(TMP,'%s.woff2'%n),'rb').read()).decode()
            ttf=base64.b64encode(open(os.path.join(TMP,'%s.rebuilt.ttf'%n),'rb').read()).decode()
            r=await pg.evaluate('''async ([w2,ttf])=>{
              const u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
              const out={};
              try{ const f=new FontFace('W2',u(w2)); await f.load(); document.fonts.add(f); out.w2=f.status; }catch(e){ out.w2='ERR '+e.message; }
              try{ const g=new FontFace('TT',u(ttf)); await g.load(); document.fonts.add(g); out.tt=g.status; }catch(e){ out.tt='ERR '+e.message; }
              const c=document.getElementById('c'),x=c.getContext('2d');
              const draw=fam=>{x.clearRect(0,0,600,120);x.font='48px '+fam+',monospace';x.fillStyle='#000';x.fillText('Hamburgefonstiv 0123',8,70);return {w:x.measureText('Hamburgefonstiv 0123').width,px:Array.from(x.getImageData(0,0,600,120).data).filter((v,i)=>i%4===3&&v>0).length};};
              if(out.w2==='loaded'&&out.tt==='loaded'){out.a=draw('W2');out.b=draw('TT');}
              return out;}''',[w2,ttf])
            same = r.get('a') and r['a']==r['b']
            print(n, r, 'IDENTICAL-RENDER' if same else 'DIFF')
            if r.get('w2')!='loaded' or not same: bad+=1
        await b.close(); sys.exit(1 if bad else 0)
asyncio.run(main())
