"""Controllo settimanale di privacy, leggibilità, stile dei testi e collegamenti alle fonti.
Uso, dopo aver costruito il sito: python3 strumenti/controlli/settimanale.py
Non modifica nulla: elenca solo quello che va guardato da una persona."""
import collections,concurrent.futures,datetime,glob,json,os,re,urllib.error,urllib.parse,urllib.request
P=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
L=lambda n:json.load(open(f'{P}/dati/{n}.json',encoding='utf8'));D,F=L('donne'),L('fonti')
def righe(titolo,v,n=15):
    print(f'\n{titolo}: {len(v)}')
    for x in v[:n]:print('  ',x)
# 1. Privacy: il sito non deve caricare niente da altri siti né lasciare tracce sul dispositivo.
fuori,tracce,moduli=collections.Counter(),[],[]
for f in glob.glob(P+'/pubblico/**/*',recursive=True):
    if not f.endswith(('.html','.js','.css')):continue
    t=open(f,encoding='utf8').read();r=os.path.relpath(f,P+'/pubblico')
    for u in re.findall(r'<(?:script|img|iframe|source|video|audio|embed)\b[^>]*?\bsrc="(https?://[^"]+)|<link\b(?=[^>]*rel="(?:stylesheet|preload|icon|preconnect)")[^>]*href="(https?://[^"]+)|url\(["\']?(https?://[^)"\']+)|@import\s+["\'](https?://[^"\']+)',t):
        u=next(x for x in u if x)
        if 'donnerepubblica.it' not in u:fuori[urllib.parse.urlparse(u).netloc]+=1
    if re.search(r'document\.cookie|localStorage|sessionStorage|indexedDB|gtag\(|google-analytics',t):tracce.append(r)
    if '<form' in t and r.endswith('.html'):moduli.append(r)
righe('Risorse caricate da altri siti (deve essere 0)',list(fuori.items()));righe('Pagine con cookie o memoria del browser',tracce);righe('Pagine con un modulo',moduli)
oggi=datetime.date.today().year
righe('Schede senza morte e senza indicazione di persona vivente o nota',[d['id'] for d in D if not d.get('morte') and not d.get('vivente') and not d.get('nota') and int((d.get('nascita') or '1900')[:4])>oggi-100])
# 2. Leggibilità: indice Gulpease (sotto 40 è difficile con la licenza media) e frasi lunghe.
g,lunghe=[],[]
for d in D:
    t=d['biografia'];w=re.findall(r'\w+',t);s=[x for x in re.split(r'(?<=[.!?:])\s+',t) if x]
    if len(w)<25:continue
    g.append((round(89+(300*len(s)-10*sum(map(len,w)))/len(w)),d['id']))
    lunghe+=[(len(re.findall(r'\w+',x)),d['id']) for x in s if len(re.findall(r'\w+',x))>38]
g.sort();print(f'\nLeggibilità media: {sum(x for x,_ in g)/len(g):.0f} su 100');righe('Testi sotto 40',[x for x in g if x[0]<40]);righe('Frasi oltre 38 parole',sorted(lunghe,reverse=True))
# 3. Stile: attacchi e frasi ripetute.
att=collections.Counter(' '.join(d['biografia'].split()[:4]) for d in D);righe('Attacchi uguali in più di 8 schede',[x for x in att.most_common() if x[1]>8])
fr=collections.Counter(x.strip() for d in D for x in re.split(r'(?<=\.)\s+',d['biografia']) if len(x)>45);righe('Frasi identiche in più di 5 schede',[x for x in fr.most_common() if x[1]>5])
# 4. Fonti: ogni settimana una parte diversa dei collegamenti, al massimo due per sito.
sett=datetime.date.today().isocalendar()[1];per=collections.Counter();c=[]
for i,(k,v) in enumerate(sorted(F.items())):
    h=urllib.parse.urlparse(v['url']).netloc
    if i%26==sett%26 and per[h]<2:per[h]+=1;c.append((k,v['url']))
def prova(x):
    try:
        with urllib.request.urlopen(urllib.request.Request(urllib.parse.quote(x[1],safe="%/:=&?~#+!$,;'@()*[]"),headers={'User-Agent':'archivio-storico-bot/1.0'}),timeout=12) as r:return x,r.status
    except urllib.error.HTTPError as e:return x,e.code
    except Exception as e:return x,type(e).__name__
with concurrent.futures.ThreadPoolExecutor(12) as ex:R=list(ex.map(prova,c[:150]))
print(f'\nFonti provate: {len(R)}');righe('Pagine non trovate (404 o 410)',[f'{k} {u}' for (k,u),s in R if s in(404,410)],40);righe('Senza risposta o rifiutate, da riprovare a mano',[f'{k} {s}' for (k,u),s in R if s not in(404,410) and not(isinstance(s,int) and s<400)],40)
