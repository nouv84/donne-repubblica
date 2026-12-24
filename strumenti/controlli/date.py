import json,re,collections
R='@PROGETTO@/dati/';L=lambda n:json.load(open(R+n+'.json'));D,F,T,E,P=map(L,('donne','fonti','temi','eventi','percorsi'));X={d['id']:d for d in D}
Y=lambda s:[int(y) for y in re.findall(r'(?<!\d)(1[89]\d\d|20\d\d)(?!\d)',str(s))]
LEG={'Assemblea':(1946,1948),'Prima leg':(1948,1953)}
c=collections.Counter()
for d in D:
    i=d['id'];n=(Y(d.get('nascita')) or [None])[0];m=(Y(d.get('morte')) or [None])[0]
    if not n:c['senza nascita']+=1
    if d.get('vivente') and m:print('VIVA E MORTA',i)
    if not d.get('vivente') and not m:c['né viva né morte']+=1
    if n and m and not 18<m-n<112:print('ETA',i,n,m)
    if d.get('vivente') and n and n<1928:print('VIVENTE ANZIANA',i,n)
    tx=d['sintesi']+' '+d['biografia'];
    for y in Y(tx):
        if n and y<n:print('PRIMA NASCITA',i,n,y)
        if m and y>m:print('DOPO MORTE',i,m,y)
        if y>2026:print('FUTURO',i,y)
    ma=str(d.get('mandati') or '')+' '+str(d.get('mandato') or '')
    for y in Y(ma):
        if n and y-n<21:print('TROPPO GIOVANE',i,n,y,ma)
        if m and y>m:print('MANDATO DOPO MORTE',i,m,ma)
    for r in d['ruoli']:
        z=Y(r)
        if len(z)==2 and Y(ma) and 'legislatura' in r and (z[1]<min(Y(ma)) or (z[0]>max(Y(ma)) and 'oggi' not in ma and 'dal' not in ma)):print('RUOLO/MANDATO',i,r,'|',ma)
    for a,b in re.findall(r'[Dd]al (\d{4}) al (\d{4})',tx+' '+ma):
        if int(a)>int(b):print('INVERTITE',i,a,b)
    e=re.search(r'\ba (\w+) anni\b',tx)
    if len(d['fonti'])!=len(set(d['fonti'])):print('FONTI DOPPIE',i)
    for k in d['fonti']:
        if k not in F:print('FONTE?',i,k)
print(c)
v=0
for e in E:
    if e['anno']<v:print('ORDINE',e['titolo'])
    v=e['anno']
    for w in e['donne']:
        if w not in X:print('EVENTO?',w);continue
        n=(Y(X[w]['nascita']) or [0])[0];m=(Y(X[w].get('morte')) or [9999])[0]
        if not n<e['anno']<=m:print('EVENTO fuori vita',e['anno'],e['titolo'],w,n,m)
u=set(k for d in D for k in d['fonti'])|set(k for e in E for k in e['fonti']);print('fonti mai usate',len([k for k in F if k not in u]))
print('schede con <2 fonti',[d['id'] for d in D if len(d['fonti'])+bool(d.get('camera'))<2][:20])
