import ctypes, os, sys, json
os.environ['FREETYPE_PROPERTIES'] = 'truetype:interpreter-version=35'
ft = ctypes.CDLL('libfreetype.so.6')
class Vec(ctypes.Structure): _fields_=[('x',ctypes.c_long),('y',ctypes.c_long)]
class Outline(ctypes.Structure): _fields_=[('n_contours',ctypes.c_short),('n_points',ctypes.c_short),('points',ctypes.POINTER(Vec)),('tags',ctypes.c_char_p),('contours',ctypes.POINTER(ctypes.c_short)),('flags',ctypes.c_int)]
class Metrics(ctypes.Structure): _fields_=[(n,ctypes.c_long) for n in 'width height hbx hby hadv vbx vby vadv'.split()]
class Bitmap(ctypes.Structure): _fields_=[('rows',ctypes.c_uint),('width',ctypes.c_uint),('pitch',ctypes.c_int),('buffer',ctypes.c_void_p),('num_grays',ctypes.c_ushort),('pixel_mode',ctypes.c_ubyte),('palette_mode',ctypes.c_ubyte),('palette',ctypes.c_void_p)]
class Slot(ctypes.Structure): _fields_=[('library',ctypes.c_void_p),('face',ctypes.c_void_p),('next',ctypes.c_void_p),('glyph_index',ctypes.c_uint),('generic_data',ctypes.c_void_p),('generic_fin',ctypes.c_void_p),('metrics',Metrics),('linearHoriAdvance',ctypes.c_long),('linearVertAdvance',ctypes.c_long),('advance',Vec),('format',ctypes.c_int),('bitmap',Bitmap),('bitmap_left',ctypes.c_int),('bitmap_top',ctypes.c_int),('outline',Outline)]
class BBox(ctypes.Structure): _fields_=[(n,ctypes.c_long) for n in ('xMin','yMin','xMax','yMax')]
class Face(ctypes.Structure): _fields_=[('num_faces',ctypes.c_long),('face_index',ctypes.c_long),('face_flags',ctypes.c_long),('style_flags',ctypes.c_long),('num_glyphs',ctypes.c_long),('family_name',ctypes.c_char_p),('style_name',ctypes.c_char_p),('num_fixed_sizes',ctypes.c_int),('available_sizes',ctypes.c_void_p),('num_charmaps',ctypes.c_int),('charmaps',ctypes.c_void_p),('generic_data',ctypes.c_void_p),('generic_fin',ctypes.c_void_p),('bbox',BBox),('units_per_EM',ctypes.c_ushort),('ascender',ctypes.c_short),('descender',ctypes.c_short),('height',ctypes.c_short),('max_advance_width',ctypes.c_short),('max_advance_height',ctypes.c_short),('underline_position',ctypes.c_short),('underline_thickness',ctypes.c_short),('glyph',ctypes.POINTER(Slot))]
lib = ctypes.c_void_p(); assert ft.FT_Init_FreeType(ctypes.byref(lib))==0
def ref(path, ppems, gmax):
    face = ctypes.POINTER(Face)(); assert ft.FT_New_Face(lib, path.encode(), 0, ctypes.byref(face))==0
    out = {}
    for ppem in ppems:
        ft.FT_Set_Pixel_Sizes(face, 0, ppem); res = {}
        for gi in range(min(face.contents.num_glyphs, gmax)):
            if ft.FT_Load_Glyph(face, gi, 0x8000|0x8) != 0: continue
            o = face.contents.glyph.contents.outline
            if o.n_points == 0: continue
            res[gi] = {'x':[o.points[i].x for i in range(o.n_points)], 'y':[o.points[i].y for i in range(o.n_points)]}
        out[ppem] = res
    return out
if __name__ == '__main__':
    path, ppems, gmax = sys.argv[1], [int(v) for v in sys.argv[2].split(',')], int(sys.argv[3])
    r = ref(path, ppems, gmax); mine = json.load(open('/tmp/mine.json'))
    tot = bad = 0; errs = {}; examples = []
    for ppem in ppems:
        for gi, ref_g in r[ppem].items():
            m = mine[str(ppem)].get(str(gi)); 
            if not m: continue
            tot += 1
            if m['e']: errs[m['e']] = errs.get(m['e'],0)+1
            same = len(m['x'])==len(ref_g['x']) and m['x']==ref_g['x'] and m['y']==ref_g['y']
            if not same:
                bad += 1
                if len(examples) < 6:
                    d = max([abs(a-b) for a,b in zip(m['x']+m['y'], ref_g['x']+ref_g['y'])] or [0])
                    examples.append((ppem, gi, m['e'], d))
    print('compared', tot, 'glyph-instances; exact matches', tot-bad, 'mismatches', bad, 'interp errors', errs)
    print('examples (ppem, glyph, err, maxdiff 1/64px):', examples)
