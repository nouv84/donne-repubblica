#!/usr/bin/env python3
"""Cerca le donne che per noi sono in vita ma risultano morte in un elenco aperto.
Dà solo segnalazioni: la data entra nella scheda dopo averla letta in due fonti, una istituzionale.
Uso: python3 strumenti/controlla-date-di-morte.py"""
from concurrent.futures import ThreadPoolExecutor
import json,re,unicodedata,urllib.request,urllib.parse,datetime,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
donne=json.load(open(os.environ.get('DONNE',R+'/dati/donne.json'),encoding='utf8'))
def norm(s):
    s=unicodedata.normalize('NFD',s.lower());return set(re.findall('[a-z]+',''.join(c for c in s if not unicodedata.combining(c)).replace('’',' ')))
def leggi(url,tipo,post=None):
    q=urllib.request.Request(url,data=post,headers={'User-Agent':'archivio-storico-bot/1.0','Accept':tipo})
    return json.load(urllib.request.urlopen(q,timeout=100))
def sparql(base,q):
    return [{k:v['value'] for k,v in r.items()} for r in leggi(base+'?'+urllib.parse.urlencode({'query':q,'format':'application/sparql-results+json'}),'application/sparql-results+json')['results']['bindings']]
morte=[]  # (nome, nascita, morte, elenco)
esiti=[]
def prova(nome,f):
    try:
        f();esiti.append(nome+': letto')
    except Exception as x: esiti.append(f'{nome}: NON RIUSCITO ({x})')
def senato():
    for r in sparql('https://dati.senato.it/sparql','PREFIX foaf:<http://xmlns.com/foaf/0.1/> PREFIX osr:<http://dati.senato.it/osr/> SELECT DISTINCT ?n ?c ?b ?d WHERE{?s a osr:Senatore; foaf:firstName ?n; foaf:lastName ?c; osr:dataNascita ?b; osr:dataMorte ?d}'):
        morte.append((r['n']+' '+r['c'],r['b'][:10],r['d'][:10],'Senato'))
def europa():
    visti=set()
    for t in range(1,11):
        for m in leggi(f'https://data.europarl.europa.eu/api/v2/meps?parliamentary-term={t}&country-of-representation=IT&gender=FEMALE&format=application%2Fld%2Bjson&limit=200','application/ld+json')['data']:visti.add(m['identifier'])
    def una(i): return leggi(f'https://data.europarl.europa.eu/api/v2/meps/{i}?format=application%2Fld%2Bjson','application/ld+json')['data'][0]
    with ThreadPoolExecutor(5) as g:
        for d in g.map(una,sorted(visti)):
            if d.get('deathDate'):morte.append((d['label'],(d.get('bday')or'')[:10],d['deathDate'][:10],'Parlamento europeo'))
def wikidata():  # solo come campanello: non è una fonte
    a=datetime.date.today().year-6
    for r in sparql('https://query.wikidata.org/sparql','SELECT ?l ?b ?d WHERE{?p wdt:P21 wd:Q6581072;wdt:P27 wd:Q38;wdt:P570 ?d;wdt:P569 ?b;wdt:P106 wd:Q82955;rdfs:label ?l.FILTER(lang(?l)="it")FILTER(?d>="%d-01-01T00:00:00Z"^^xsd:dateTime)}'%a):
        morte.append((r['l'],r['b'][:10],r['d'][:10],'Wikidata (da confermare)'))
fonti=[('Senato',senato),('Parlamento europeo',europa),('Wikidata',wikidata)]
solo=os.environ.get('SOLO')
with ThreadPoolExecutor(3) as g:list(g.map(lambda f:prova(*f),[f for f in fonti if not solo or f[0] in solo]))
vive=[x for x in donne if not x.get('morte')]
print(f'{len(vive)} schede senza data di morte');print('\n'.join(esiti))
trov={}
for n,b,d,e in morte:
    p=norm(n)
    for x in vive:
        c,k=norm(x['cognome']),norm(x['nome'])
        data=x.get('nascita') and x['nascita'][:10]==b
        # stesso cognome e nome; oppure stessa data di nascita e almeno una parola del nome o del cognome in comune
        if (c<=p and k&p and (not x.get('nascita') or x['nascita'][:4]==b[:4])) or (data and p&(c|k)):trov.setdefault(x['id'],[x,[]])[1].append((n,b,d,e))
for i,(x,l) in sorted(trov.items()):print(f"DA CONTROLLARE {i} ({x['nome']} {x['cognome']}, {x.get('nascita')}): "+'; '.join(f'{d} secondo {e} [{n}, {b}]' for n,b,d,e in l), '| nota:',(x.get('nota')or'')[:120])
print(len(trov),'da controllare')
