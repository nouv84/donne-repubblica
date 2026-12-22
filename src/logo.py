import math
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
O='src/logo/'
f=TTFont('src/font/sofia-sans-extra-condensed-latin-800-normal.woff2');gs=f.getGlyphSet();cm=f.getBestCmap();U=f['head'].unitsPerEm
def testo(t,x,y,s):
  k=s/U;p=SVGPathPen(gs,ntos=lambda v:f'{v:.1f}')
  for c in t: g=cm[ord(c)];gs[g].draw(TransformPen(p,(k,0,0,-k,x,y)));x+=gs[g].width*k
  return p.getCommands(),x
BX,BY=120,150
def segno(fiore,stelo,acc,n=9,r=104,d=11.5,interni=((1,.73,10),(2,.50,8.5)),sw=3.2):
  st=[];fi=[]
  for j in range(n):
    t=math.pi*(1-j/(n-1));x=BX+r*math.cos(t);y=BY-20-r*math.sin(t)
    q=[(BX,BY+42),(BX,BY+8),(BX+(x-BX)*.30,BY-20-(BY-20-y)*.12),(x,y)]
    st.append('M%d %dC%s'%(BX,BY+42,' '.join(f'{u:.1f} {v:.1f}' for u,v in q[1:])))
    punti=[(x,y,d)]
    for m,h,dd in interni:
      if m<=j<n-m:
        # punto dello stelo alla distanza h*r dal centro
        z=min((abs(math.hypot(X-BX,Y-(BY-20))-h*r),X,Y) for k in range(300,1000) for w in [k/1000] for X,Y in [tuple((1-w)**3*q[0][i]+3*(1-w)**2*w*q[1][i]+3*(1-w)*w*w*q[2][i]+w**3*q[3][i] for i in(0,1))] if Y<BY-20)
        punti.append((z[1],z[2],dd))
    for i,(X,Y,D) in enumerate(punti): fi.append(f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="{D}" fill="{fiore[0 if j<(n+1)//3 else 2 if j>=n-(n+1)//3 else 1] if isinstance(fiore,tuple) else acc if i==0 and j==n//2 else fiore}"/>')
  return f'<path d="{"".join(st)}" fill="none" stroke="{stelo}" stroke-width="{sw}" stroke-linecap="round"/>'+''.join(fi)
def svg(n,w,h,c,t='Le Donne della Repubblica'):
  open(O+n+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h}" role="img" aria-label="{t}">{c}</svg>\n')
TRE=('#008c45','#ffffff','#cd212a') # fiori: verdi, bianchi, rossi
V,G,R,P='#2f4a1c','#f2b705','#b3123f','#fbf8e2'
pal={'colore':(G,V,R,V),'su-giallo':(V,V,R,'#1d2612'),'su-scuro':('#ffd22e','#a9bd86','#ff6b8b',P),'nero':('#000','#000','#000','#000'),'su-viola':('#ffd22e','#fff6e0','#ff8fa6','#fff6e0'),'su-lilla':(TRE,'#00733a','#cd212a','#35184a'),'bianco':('#fff','#fff','#fff','#fff')}
for k,(a,b,c,t) in pal.items():
  m=segno(a,b,c);svg('simbolo-'+k,240,204,m)
  p1,x1=testo('Le Donne',268,98,92);p2,x2=testo('della Repubblica',268,180,92)
  svg('logo-'+k,max(x1,x2)+8,204,m+f'<path d="{p1}{p2}" fill="{t}"/>')
ic2=segno(TRE,'#00733a','#cd212a',5,88,23,(),11)
svg('icona',240,240,f'<rect width="240" height="240" rx="44" fill="#dccaf2"/><g transform="translate(0 12)">{ic2}</g>')

# simbolo per la testata, con i colori del tema
open('src/logo/testata.svg','w').write('<svg class="marchio" viewBox="0 0 240 204" aria-hidden="true">'+segno(('var(--fiore1)','var(--fiore2)','var(--fiore3)'),'var(--stelo)',None)+'</svg>')
