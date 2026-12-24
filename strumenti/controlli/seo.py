import re,glob,os,json,collections,html
R='@PROGETTO@/pubblico/';P={}
for f in glob.glob(R+'**/*.html',recursive=True):P[f[len(R):]]=open(f,encoding='utf8').read()
g=lambda r,t:(re.search(r,t,re.S) or [0,''])[1]
ti=collections.Counter();de=collections.Counter();E=collections.defaultdict(list);ext=collections.Counter()
for f,t in P.items():
    a=html.unescape(g(r'<title>(.*?)</title>',t));d=html.unescape(g(r'<meta name="description" content="(.*?)"',t));ti[a]+=1;de[d]+=1
    if not 15<=len(a)<=65:E['titolo lungo/corto'].append((f,len(a)))
    if not 60<=len(d)<=165:E['descr'].append((f,len(d)))
    if len(re.findall('<h1',t))!=1:E['h1'].append(f)
    if 'rel="canonical"' not in t:E['no canonical'].append(f)
    if '<html lang="it"' not in t:E['lang'].append(f)
    for m in('og:title','og:description','og:image','twitter:card','viewport'):
        if m not in t:E['no '+m].append(f)
    for i in re.findall('<img[^>]*>',t):
        if 'alt=' not in i or 'width' not in i:E['img'].append((f,i[:80]))
    for j in re.findall(r'<script type="application/ld\+json">(.*?)</script>',t,re.S):
        try:json.loads(j)
        except Exception:E['jsonld'].append(f)
    if 'ld+json' not in t:E['no jsonld'].append(f)
    for h in re.findall(r'(?:src|<link[^>]*href)="(https?://[^"]+)',t):ext[h.split('/')[2]]+=1
    for h in re.findall(r'href="([^"#:]+?)(?:#[^"]*)?"',t):
        q=os.path.normpath(os.path.join(os.path.dirname(f),h.split('?')[0]))
        if not os.path.exists(R+q):E['link rotto'].append((f,h))
print('pagine',len(P));print('titoli doppi',[x for x in ti.items() if x[1]>1][:5]);print('descr doppie',[x for x in de.items() if x[1]>1][:5])
for k,v in E.items():print(k,len(v),v[:6])
print('risorse esterne',ext);print(sorted(os.listdir(R))[:40])
for x in('robots.txt','sitemap.xml'):print(open(R+x).read()[:300] if os.path.exists(R+x) else 'manca '+x)
print(g(r'<head>(.*?)</head>',P['index.html'])[:3000]);print(g(r'<head>(.*?)</head>',P['donne/marinaro.html'])[:2600])
