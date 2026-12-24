# Mette insieme le parti di t3a: titoli doppi, collegamenti a pagine che non esistono, pagine a cui non si arriva dalla home
import os,sys,json,glob,collections
P={}
for f in glob.glob('@LAVORO@/pagine-*.json'):P.update(json.load(open(f)))
attese={os.path.relpath(f,'@PROGETTO@/pubblico') for f in glob.glob('@PROGETTO@/pubblico/**/*.html',recursive=True)}-{'404.html'}
err=[('pagina non controllata',u) for u in sorted(attese-set(P))]
err+=[('titolo doppio',t) for t,n in collections.Counter(p['t'] for p in P.values()).items() if n>1]
err+=[('collegamento rotto',u,l) for u,p in P.items() for l in p['l'] if l not in P]
viste,coda={'index.html'},['index.html']
while coda:
    for l in P.get(coda.pop(),{'l':[]})['l']:
        if l in P and l not in viste:viste.add(l);coda.append(l)
err+=[('non raggiunta',u) for u in P if u not in viste]
print('pagine',len(P),'raggiunte dalla home',len(viste));print('errori',err[:20])
sys.exit(bool(err))
