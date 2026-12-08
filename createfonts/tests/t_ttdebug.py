# دیباگر TrueType در برابر FreeType (مفسر v35): مقایسهٔ مختصات نهایی هر گلیف در چند اندازه
import subprocess, sys, json, os
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here)
import ftref
FONTS = ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Italic.ttf']
PPEMS = [8, 10, 11, 14, 15, 17, 18, 22, 28, 40, 64]; GMAX = 500; tot = bad = 0
for f in FONTS:
    if not os.path.exists(f): continue
    subprocess.run(['node', os.path.join(here, 'dump_tt.js'), f, ','.join(map(str, PPEMS)), str(GMAX)], check=True)
    r = ftref.ref(f, PPEMS, GMAX); mine = json.load(open('/tmp/mine.json')); t = b = 0
    for ppem in PPEMS:
        for gi, rg in r[ppem].items():
            m = mine[str(ppem)].get(str(gi))
            if not m: continue
            t += 1
            if not (m['x'] == rg['x'] and m['y'] == rg['y']): b += 1
    print('OK' if b == 0 else 'FAIL', os.path.basename(f), t - b, '/', t, 'glyph-instances identical to FreeType'); tot += t; bad += b
sys.exit(1 if bad else 0)
