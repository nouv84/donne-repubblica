# Disegna l'immagine che compare quando si condivide una scheda. Uso: node costruisci.mjs && python3 strumenti/anteprime.py [id…]
# Servono: pip install pillow fonttools brotli
import io,json,os,sys
from concurrent.futures import ProcessPoolExecutor
from fontTools.ttLib import TTFont
from PIL import Image,ImageDraw,ImageFont
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
FUORI='pubblico/anteprime/';W,H=1200,630;FONDO='#dccaf2';INK='#35184a';BORDO='#5b2a86';M=64
dati={}
def carattere(nome):
    f=TTFont(f'src/font/{nome}.woff2');f.flavor=None;b=io.BytesIO();f.save(b);return b.getvalue()
def prepara():
    dati['titolo']=carattere('sofia-sans-extra-condensed-latin-800-normal');dati['testo']=carattere('sofia-sans-latin-400-normal');dati['forte']=carattere('sofia-sans-latin-700-normal');dati['logo']=Image.open('src/logo/icona-512.png').convert('RGBA').resize((76,76),Image.LANCZOS)
F=lambda k,s:ImageFont.truetype(io.BytesIO(dati[k]),s)
def righe(d,t,f,largo):
    r=['']
    for p in t.split(' '):
        q=(r[-1]+' '+p).strip()
        if d.textlength(q,font=f)<=largo or not r[-1]:r[-1]=q
        else:r.append(p)
    return r
def ritaglia(im,w,h,taglio):
    # come object-fit:cover con object-position (di solito 50% 20%)
    if taglio=='intera':
        t=Image.new('RGB',(w,h),FONDO);k=min(w/im.width,h/im.height);im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS);t.paste(im,((w-im.width)//2,(h-im.height)//2));return t
    px,py=([float(v.strip('%'))/100 for v in taglio.split()] if taglio else (.5,.2))
    k=max(w/im.width,h/im.height);im=im.resize((max(w,round(im.width*k)),max(h,round(im.height*k))),Image.LANCZOS)
    x=round((im.width-w)*px);y=round((im.height-h)*py);return im.crop((x,y,x+w,y+h))
def disegna(x):
    im=Image.new('RGB',(W,H),FONDO);d=ImageDraw.Draw(im)
    for i,c in enumerate(('#008c45','#f4f5f0','#cd212a')):d.rectangle((i*400,0,i*400+399,17),fill=c)
    sx=M;q=x['foto']
    if q:
        # i ritratti piccoli restano piccoli: ingranditi si vedrebbero sfocati
        w,h=(376,470) if q['l']>=200 else (256,320)
        y=62 if h==470 else 112
        im.paste(ritaglia(Image.open(f"src/foto/{x['id']}.webp").convert('RGB'),w,h,q['taglio']),(M,y));sx=M+w+52
        f=F('testo',19);t=q['credito'];largo=W-2*M-410
        while d.textlength(t,font=f)>largo:t=t[:-2].rstrip(' ,')+'…'
        d.text((M,H-54),t,font=f,fill=INK)
    largo=W-M-sx;s=118
    while True:
        f=F('titolo',s);r=righe(d,x['nome'],f,largo)
        if len(r)<=3 and all(d.textlength(z,font=f)<=largo for z in r) or s<=56:break
        s-=4
    f2=F('testo',34);r2=[z for v in x['riga'].split(' · ') for z in righe(d,v,f2,largo)][:4];a=round(s*.92);alto=len(r)*a+22+len(r2)*44;y=max(60,(530-alto)//2+22)
    for z in r:d.text((sx,y),z,font=f,fill=INK);y+=a
    y+=22
    for z in r2:d.text((sx,y),z,font=f2,fill=BORDO);y+=44
    im.paste(dati['logo'],(W-M-76,H-100),dati['logo']);f=F('forte',25);t='donnerepubblica.it';d.text((W-M-92-d.textlength(t,font=f),H-76),t,font=f,fill=INK)
    im.save(FUORI+x['id']+'.jpg',quality=82,optimize=True,progressive=True)
if __name__=='__main__':
    L=json.load(open('anteprima/condivisione.json'));os.makedirs(FUORI,exist_ok=True)
    scelte=[x for x in L if x['id'] in sys.argv[1:]] if sys.argv[1:] else L
    with ProcessPoolExecutor(initializer=prepara) as e:list(e.map(disegna,scelte,chunksize=20))
    manca=[x['id'] for x in scelte if not os.path.exists(FUORI+x['id']+'.jpg')]
    if manca:sys.exit('Immagini mancanti: '+', '.join(manca))
    print(len(scelte),'immagini,',sum(os.path.getsize(FUORI+x['id']+'.jpg') for x in scelte)//1048576,'MB')
