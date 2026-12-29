"""Pulse walkthrough: dark-theme versions of the screen layers in imports/PulseSim.
Run from the repo root: python3 scripts/pulse-dark-theme.py (numpy, pillow, opencv).
Each light layer is treated as ink on paper: the paper becomes the dark surface, neutral ink
(text, borders, icons) becomes light text, and vivid colours (KPI card, bars, chart lines,
badges and whatever sits inside them) keep their design colours. Active sidebar links become
a solid purple pill with a white label, as in the dark reference (imports/PulseDevices/dashboard-dark.webp)."""
import numpy as np
from PIL import Image
TEXT=np.array([233,238,245],np.float32)
def smooth(e0,e1,x):
    t=np.clip((x-e0)/(e1-e0),0,1); return t*t*(3-2*t)
def to_dark(img, paper_light, paper_dark, protect=None, bars=False):
    """Re-composite 'ink on paper': each pixel = paper*(1-a) + ink*a. Swap the paper for a dark one,
    neutral ink for light text; vivid colours (accents, charts, KPI card) keep their colour."""
    c=img.astype(np.float32); P=np.array(paper_light,np.float32); D=np.array(paper_dark,np.float32)
    # opacity of ink over the light paper (darkest channel relative to paper)
    a=np.clip(((P-c)/np.maximum(P,1)).max(-1),0,1)[...,None]
    ink=P-(P-c)/np.maximum(a,1e-4)            # ink colour along the ray from paper through c
    ink=np.clip(ink,0,255)
    chroma=(ink.max(-1)-ink.min(-1))[...,None]
    q=smooth(80,170,chroma)                      # 0 neutral ink (text, borders), 1 coloured ink
    ink_d=TEXT*(1-q)+ink*q                       # neutral ink becomes light text
    a_d=np.where(q>0.5,np.minimum(1,a*(1+0.7*(1-a))),a)  # coloured tints read a bit stronger on dark
    swap=D*(1-a_d)+ink_d*a_d
    keep=(smooth(0.16,0.30,a)*q)[...,0]          # vivid colours stay as designed
    # whatever sits inside a vivid area (white text on the KPI card, bar labels) stays too
    import cv2
    m=(keep>0.5).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
    cnts,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
    filled=np.zeros_like(m)
    for c_ in cnts:
        ar=cv2.contourArea(c_)
        if ar<300: continue
        tmp=np.zeros_like(m); cv2.drawContours(tmp,[c_],-1,1,-1)
        if (m[tmp>0]).mean()>=0.6:     # a solid shape (card, bar, badge), not a run of text
            filled|=tmp
    if bars:
        # light bar ends (gradient tails) stay with their bar: compact, short tinted shapes
        t=((a[...,0]>0.10)&(q[...,0]>0.5)).astype(np.uint8)
        n,lab,st,_=cv2.connectedComponentsWithStats(t)
        for i in range(1,n):
            x,y,w,h,ar=st[i]
            sel=lab==i
            if 30<=h<=80 and w>=40 and ar>=0.8*w*h and filled[sel].mean()>0.3:
                filled[y:y+h,x:x+w]|=(lab[y:y+h,x:x+w]==i).astype(np.uint8)
            elif 100<=ar<=60000 and a[...,0][sel].std()<0.035 and a[...,0][sel].mean()>0.12:
                filled|=sel.astype(np.uint8)    # flat chart colours (light donut slices, legend keys)
    keep=np.maximum(keep,cv2.erode(filled,np.ones((3,3),np.uint8)).astype(np.float32))
    if protect is not None: keep=np.maximum(keep,protect)
    keep=keep[...,None]
    out=swap*(1-keep)+c*keep
    return np.clip(out,0,255)

def active_band_dark(img, paper_light, paper_dark, pill_light=(224,216,243), text_light=(98,62,196), pill_dark=(94,54,200), text_dark=(255,255,255)):
    """Active sidebar link on dark: solid purple pill with white label (as in the dark reference)."""
    c=img.astype(np.float32); P=np.array(paper_light,np.float32); L=np.array(pill_light,np.float32); T=np.array(text_light,np.float32)
    d=T-L; t=np.clip(((c-L)@d)/(d@d),0,1)[...,None]
    e=L-P; p=np.clip(((c-P)@e)/(e@e),0,1)[...,None]
    p=np.maximum(p,(t>0.05).astype(np.float32))
    base=np.array(paper_dark,np.float32)*(1-p)+np.array(pill_dark,np.float32)*p
    return np.clip(base*(1-t)+np.array(text_dark,np.float32)*t,0,255)
import numpy as np, glob, os
from PIL import Image
S='imports/PulseSim/'
SIDE_P,SIDE_D=(248,249,251),(10,16,32)
CONT_P,CONT_D=(255,255,255),(17,27,42)
def load(f): return np.asarray(Image.open(f).convert('RGB'))
def save(a,f,q):
    Image.fromarray(np.clip(a+0.5,0,255).astype(np.uint8)).save(f,'WEBP',quality=q,method=6)
side=load(S+'sim-sidebar.webp')
prot=np.zeros(side.shape[:2],np.float32)
yy,xx=np.mgrid[:side.shape[0],:side.shape[1]]
prot[((xx-65.5)**2+(yy-699.5)**2)<=36**2]=1
save(to_dark(side,SIDE_P,SIDE_D,prot),S+'sim-sidebar-dark.webp',95)
for f in sorted(glob.glob(S+'sim-active-*.webp')):
    if f.endswith('-dark.webp'): continue
    save(active_band_dark(load(f),SIDE_P,SIDE_D),f.replace('.webp','-dark.webp'),95)
for f in sorted(glob.glob(S+'sim-content-*.webp')):
    if f.endswith('-dark.webp'): continue
    save(to_dark(load(f),CONT_P,CONT_D,bars=True),f.replace('.webp','-dark.webp'),90)
print(sorted(os.path.basename(x) for x in glob.glob(S+'*-dark.webp')))
