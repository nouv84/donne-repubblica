# copie più leggere delle foto, usate solo dal file unico di prova
import os,glob
from concurrent.futures import ProcessPoolExecutor as X
from PIL import Image
R='@PROGETTO@/'
def f(p):
    o=R+'anteprima/foto/'+os.path.basename(p)
    if os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(p):return os.path.getsize(o)
    im=Image.open(p).convert('RGB');im.thumbnail((300,375));im.save(o,'WEBP',quality=55,method=6)
    if os.path.getsize(o)>=os.path.getsize(p):open(o,'wb').write(open(p,'rb').read())
    return os.path.getsize(o)
L=glob.glob(R+'src/foto/*.webp')
with X(4) as e:t=sum(e.map(f,L))
print(len(L),t,sum(map(os.path.getsize,L)))
