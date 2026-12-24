import json,re,collections
R='@PROGETTO@/dati/';D=json.load(open(R+'donne.json'))
B={d['id']:d['biografia'] for d in D}
pat=r'non solo|ma anche|non (?:era|fu|è) (?:solo|soltanto)|figura (?:chiave|centrale|di spicco)|punto di riferimento|testimonianza di|simbolo|instancabil|appassionat|pionier|straordinari|fondamental|cruciale|significativ|impegno (?:costante|profondo)|si distinse|ruolo (?:chiave|centrale|importante)|contribu[iì] a|un segno|lasciò un|—|–|inoltre|infatti|tuttavia|in particolare|dimostr|sottoline'
c=collections.defaultdict(list)
for i,b in B.items():
    for m in re.finditer(pat,b,re.I):
        if m.group()=='–' :
            if re.search(r'\d–\d',b[max(0,m.start()-1):m.end()+1]):continue
        c[m.group().lower()].append((i,b[max(0,m.start()-35):m.end()+35]))
for k,v in sorted(c.items(),key=lambda x:-len(x[1])):print(k,len(v),v[:3])
fr=collections.Counter();ini=collections.Counter();cl=collections.Counter();dup=collections.defaultdict(list)
for i,b in B.items():
    s=re.split(r'(?<=[.!?”]) (?=[A-ZÈ“])',b)
    ini[' '.join(s[0].split()[:2])]+=1;cl[' '.join(s[-1].split()[:3])]+=1
    for z in s:fr[' '.join(z.split()[:3])]+=1;len(z)>45 and dup[z].append(i)
print('\nINIZI',ini.most_common(25));print('\nCHIUSURE',cl.most_common(25));print('\nFRASI',fr.most_common(40))
print('\nUGUALI',[(k,v) for k,v in dup.items() if len(v)>1])
print('corte',sum(len(b)<250 for b in B.values()),'lunghe>1000',[i for i,b in B.items() if len(b)>1000])
sin=collections.Counter(d['sintesi'] for d in D);print('sintesi uguali',[k for k,v in sin.items() if v>1])
