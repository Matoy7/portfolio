"""Pulse chart entrances: builds imports/PulseSim/viz/empty-*.webp (each screen with its chart series removed,
axes/labels/grid kept; light + dark) and app/pulseVizSpec.json (chart rects, KPI figure metrics).
Needs the light screen composites (see PulseAppSim) and scripts/pulse-dark-theme.py (to_dark)."""
import numpy as np, json
from PIL import Image
S='/home/claude/work/sim/'
def load(k): return np.asarray(Image.open(S+f'prev-{k}.png').convert('RGB')).astype(np.float32)
def chroma(a): return a.max(-1)-a.min(-1)
def bbox(m):
    ys,xs=np.where(m); return (int(xs.min()),int(ys.min()),int(xs.max())+1,int(ys.max())+1) if len(xs) else None
def runs(v,gap=3):
    idx=np.where(v)[0]; out=[]
    for i in idx:
        if out and i-out[-1][1]<=gap: out[-1][1]=i
        else: out.append([i,i])
    return [(a,b+1) for a,b in out]
def find_vbars(a,win):
    x0,y0,x1,y1=win; sub=a[y0:y1,x0:x1]; m=chroma(sub)>25
    cols=runs(m.sum(0)>3,gap=6); res=[]
    for c0,c1 in cols:
        if c1-c0<30: continue
        rows=np.where(m[:,c0:c1].any(1))[0]
        res.append((x0+c0,y0+int(rows.min()),x0+c1,y0+int(rows.max())+1))
    return res
def find_hbars(a,win):
    x0,y0,x1,y1=win; sub=a[y0:y1,x0:x1]; m=chroma(sub)>25
    rr=runs(m.sum(1)>20,gap=2); res=[]
    for r0,r1 in rr:
        if r1-r0<25: continue
        cols=np.where(m[r0:r1].sum(0)>(r1-r0)*0.5)[0]
        res.append((x0+int(cols.min()),y0+r0,x0+int(cols.max())+1,y0+r1))
    return res
def chroma_bbox(a,win,th=20):
    x0,y0,x1,y1=win; b=bbox(chroma(a[y0:y1,x0:x1])>th)
    return (x0+b[0],y0+b[1],x0+b[2],y0+b[3]) if b else None
import numpy as np, json, sys
from PIL import Image, ImageFont
OUT='/home/claude/portfolio/imports/PulseSim/viz/'
import os; os.makedirs(OUT,exist_ok=True)
BOLD='/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf'
KQ=[(950,282,1330,345),(1360,282,1740,345),(950,447,1330,520),(1360,447,1740,520)]
SPEC={
 'dashboard':dict(hero=(380,270,700,350,'45.2%'),kpis=[(960,222,1320,272,'$84,200'),(1380,222,1740,272,'430'),(960,390,1320,440,'13m 42s'),(1380,390,1740,440,'14.6%')],
   sparks=[(950,282,1330,345),(1370,282,1750,345),(950,447,1330,520),(1370,447,1750,520)],vbars=(1010,670,1710,1012),hbars=(530,660,820,1040)),
 'retentions':dict(hero=(380,215,700,295,'8.6%'),kpis=[(960,222,1320,268,'45.2%'),(1370,222,1740,268,'18.9%'),(960,386,1320,432,'12.6%'),(1370,386,1740,432,'12,430')],
   sparks=KQ,lines=[(440,700,1110,980)],donut=(1195,675,1495,975)),
 'players':dict(hero=(380,215,700,295,'25,430'),kpis=[(960,222,1320,268,'3,420'),(1370,222,1740,268,'12,430'),(960,386,1320,432,'1,845'),(1370,386,1740,432,'13m 42s')],
   sparks=KQ,donut=(410,690,705,990),lines=[(1200,670,1790,905)]),
 'features':dict(hero=(380,215,700,295,'78.9%'),kpis=[(960,222,1320,268,'43.4%'),(1370,222,1740,268,'22.9%'),(960,386,1320,432,'1.2M'),(1370,386,1740,432,'4.8')],
   sparks=KQ,lines=[(480,700,1230,948)],hbars=(1420,650,1770,1020)),
 'revenue':dict(hero=(380,215,700,295,'5.2%'),kpis=[(960,220,1320,266,'7.1%'),(1370,220,1740,266,'1,845'),(960,384,1320,430,'$45.6'),(1370,384,1740,430,'$12.4'),(390,650,700,692,'$89,400')],
   sparks=[(950,280,1330,340),(1360,280,1740,340),(950,445,1330,515),(1360,445,1740,515)],stack=(390,728,830,782),lines=[(965,650,1785,925)]),
 'bugs':dict(hero=(380,215,700,295,'-1.2%'),kpis=[(920,222,1300,268,'15,432'),(1400,222,1780,268,'28'),(920,386,1300,432,'41'),(1400,386,1780,432,'2.4 Days')],
   sparks=[(910,282,1320,345),(1390,282,1800,345),(910,447,1320,520),(1390,447,1800,520)],vbars=(415,630,965,968),lines=[(1195,730,1810,975)]),
}
SB=319
def paper_at(a,x,y): return a[y,x]
CAPR=1490/2048
def counter(a,ad,win,text,hero=False):
    x0,y0,x1,y1=win; sub=a[y0:y1,x0:x1]
    m=(sub.min(-1)>235)&(chroma(sub)<30) if hero else (sub.sum(-1)<330)
    # keep only the first (tallest) block of rows: the value, not the subtitle under it
    rr_=runs(m.any(1),gap=1); rr_=max(rr_,key=lambda r:r[1]-r[0])
    m[:rr_[0]]=False; m[rr_[1]:]=False
    b=bbox(m); bx0,by0,bx1,by1=x0+b[0],y0+b[1],x0+b[2],y0+b[3]
    # cap height from the first digit's columns (skips '$' / '-' and descenders in "Days")
    import re
    lead=re.match(r'^[^0-9]*',text).group(0)
    est=(by1-by0)/CAPR
    f0=ImageFont.truetype(BOLD,100)
    off=f0.getlength(lead)*est/100 if lead else 0
    cm=m[:, int(b[0]+off):]
    cols=np.where(cm.any(0))[0]
    tops=[int(np.argmax(cm[:,c])) for c in cols]; bots=[int(cm.shape[0]-np.argmax(cm[::-1,c])) for c in cols]
    from collections import Counter
    base=int(np.percentile(bots,82)); top=int(np.percentile(tops,6))
    cap_top=y0+top; cap=base-top
    size=cap/CAPR
    f=ImageFont.truetype(BOLD,200); bb=f.getbbox(text); k=size/200
    ink_w=(bb[2]-bb[0])*k
    track=((bx1-bx0)-ink_w)/max(1,len(text)-1)
    pad=6
    patch=(bx0-pad,by0-pad,bx1-bx0+2*pad+40,by1-by0+2*pad)
    def col(img,bright):
        s_=img[by0:by1,bx0:bx1].reshape(-1,3); L=s_.sum(1)
        return [int(v) for v in (s_[L.argmax()] if bright else s_[L.argmin()])]
    def bgs(img):
        yy=(by0+by1)//2
        l=img[yy, max(0,patch[0]-2)]; r=img[yy, min(img.shape[1]-1,patch[0]+patch[2]+2)]
        return [[int(v) for v in l],[int(v) for v in r]]
    return dict(text=text,left=round(bx0-bb[0]*k,2),capTop=cap_top,size=round(size,2),track=round(track,2),
                light=dict(ink=col(a,hero),bg=bgs(a)),dark=dict(ink=col(ad,True),bg=bgs(ad)),patch=patch)
def track_right(a,y,x0,xmax):
    row=a[y,x0:xmax]; nz=np.where(np.abs(row-255).max(-1)>5)[0]
    return x0+int(nz.max())+1 if len(nz) else xmax
specs={}
for k,sp in SPEC.items():
    full=load(k)                          # light composite (sidebar+content) 1920 wide
    darkc=np.asarray(Image.open(f'/home/claude/portfolio/imports/PulseSim/sim-content-{k}-dark.webp').convert('RGB')).astype(np.float32)
    ad=np.zeros_like(full); ad[:,SB:]=darkc
    empty=full.copy(); vz=[]
    # counters
    cs=[counter(full,ad,sp['hero'][:4],sp['hero'][4],hero=True)]+[counter(full,ad,w[:4],w[4]) for w in sp['kpis']]
    # sparklines + lines: drop the colour (keeps grid lines and axes)
    def desat(win):
        # remove the series: purple-ish pixels take their row's neutral value
        # (paper, or a grid line), from the brightest max-channel value in that row
        x0,y0,x1,y1=win; sub=empty[y0:y1,x0:x1]
        c=(sub[...,0]>=sub[...,1]-2)&((sub[...,2]-sub[...,1])>2)
        rowv=sub.max(-1).max(-1)
        for r in range(sub.shape[0]):
            sub[r][c[r]]=rowv[r]
    for i,w in enumerate(sp.get('sparks',[])):
        b=chroma_bbox(full,w,20); x0,y0,x1,y1=w
        desat(w); vz.append(dict(type='line',rect=[b[0]-2,y0,b[2]-b[0]+4,y1-y0],group='spark',i=i))
    for i,w in enumerate(sp.get('lines',[])):
        b=chroma_bbox(full,w,20); x0,y0,x1,y1=w
        desat(w); vz.append(dict(type='line',rect=[b[0]-3,y0,b[2]-b[0]+6,y1-y0],group='main',i=i))
    if 'vbars' in sp:
        for i,(x0,y0,x1,y1) in enumerate(find_vbars(full,sp['vbars'])):
            x0,y0,x1,y1=int(x0)-2,int(y0)-2,int(x1)+2,int(y1)+2
            bg=full[y1+1 if y1+1<full.shape[0] else y1, x0-4]
            empty[y0:y1,x0:x1]=full[y0-1:y0,x0-4:x0-3] if False else np.array([255,255,255],np.float32)
            vz.append(dict(type='vbar',rect=[x0,y0,x1-x0,y1-y0],group='main',i=i))
    if 'hbars' in sp:
        hx0,hy0,hx1,hy1=sp['hbars']; hw=full[hy0:hy1,hx0:hx1].reshape(-1,3)
        neu=hw[(chroma(hw)<4)&(hw.min(-1)<250)&(hw.min(-1)>225)]
        TRACK=np.median(neu,axis=0)
        for i,(x0,y0,x1,y1) in enumerate(find_hbars(full,sp['hbars'])):
            x0,y0,x1,y1=int(x0),int(y0),int(x1),int(y1); ym=(y0+y1)//2
            tcol=TRACK
            sub=empty[y0:y1,x0:x1]; c=chroma(full[y0:y1,x0:x1])>8
            r=(y1-y0)//2
            inner=np.zeros(c.shape,bool); inner[:,r:]=True
            sub[(c|inner)]=tcol
            vz.append(dict(type='hbar',rect=[x0-1,y0-1,x1-x0+2,y1-y0+2],group='main',i=i))
    if 'stack' in sp:
        b=chroma_bbox(full,sp['stack'],18); x0,y0,x1,y1=b
        empty[y0-1:y1+1,x0-1:x1+1]=255
        vz.append(dict(type='hbar',rect=[x0-1,y0-1,x1-x0+2,y1-y0+2],group='main',i=0))
    if 'donut' in sp:
        x0,y0,x1,y1=sp['donut']; sub=full[y0:y1,x0:x1]; m=(chroma(sub)>15)
        import cv2
        m=cv2.dilate(m.astype(np.uint8),np.ones((5,5),np.uint8)); m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
        a_=cv2.GaussianBlur(m.astype(np.float32),(0,0),0.9)[...,None]
        b=bbox(m>0); cx=x0+(b[0]+b[2])/2; cy=y0+(b[1]+b[3])/2
        gray=np.array([236,238,243],np.float32)
        empty[y0:y1,x0:x1]=empty[y0:y1,x0:x1]*(1-a_)+gray*a_
        vz.append(dict(type='donut',rect=[x0+b[0]-2,y0+b[1]-2,b[2]-b[0]+4,b[3]-b[1]+4],cx=cx,cy=cy,group='main',i=0))
    specs[k]=dict(counters=cs,viz=vz)
    emp=empty[:,SB:]
    Image.fromarray(np.clip(emp+0.5,0,255).astype(np.uint8)).save(OUT+f'empty-{k}.webp','WEBP',quality=90,method=6)
    Image.fromarray(np.clip(to_dark(emp,(255,255,255),(17,27,42),bars=True)+0.5,0,255).astype(np.uint8)).save(OUT+f'empty-{k}-dark.webp','WEBP',quality=90,method=6)
    Image.fromarray(np.clip(empty,0,255).astype(np.uint8)).save(f'/home/claude/work/viz/emp-{k}.png')
def conv(o):
    if isinstance(o,(np.integer,)): return int(o)
    if isinstance(o,(np.floating,)): return round(float(o),2)
    raise TypeError(type(o))
json.dump(specs,open('/home/claude/portfolio/app/pulseVizSpec.json','w'),default=conv,indent=1)
for k,v in specs.items(): print(k,[c['text'] for c in v['counters']],[(z['type'],z['rect']) for z in v['viz']])
