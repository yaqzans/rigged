# The whole soundtrack is made here from sine waves and noise. Times match the shots in trailer.html
import sys, wave, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
R=48000; HOLD=1.5; L=51.4+HOLD; N=int(R*L); g=np.random.default_rng(7); dry=np.zeros((N,2)); wet=np.zeros((N,2))
def T(d): return np.arange(int(R*d))/R
def filt(x,f,kind='low',o=2): return sosfilt(butter(o,f,kind,fs=R,output='sos'),x)
def put(x,t,v=1,pan=0,send=.3):
    if t>20.9: t+=HOLD                   # the lamp shot is held for the name, all after it moves along
    i=int(t*R); x=x[:max(0,N-i)]*v; a=np.stack([x*np.sqrt((1-pan)/2),x*np.sqrt((1+pan)/2)],1)*1.41; dry[i:i+len(x)]+=a; wet[i:i+len(x)]+=a*send
hz=lambda m:440*2**((m-69)/12)
def saw(f,t,n=5,spread=.006):
    y=0
    for k in range(n):
        ph=np.cumsum(np.broadcast_to(f*(1+spread*(k-(n-1)/2)),t.shape))/R+g.random(); y=y+2*(ph%1)-1
    return y/n
def boom(d=2.2,f0=95,f1=31):
    t=T(d); f=f1+(f0-f1)*np.exp(-t*14); y=np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-t*2.6); c=filt(g.normal(size=len(t)),900)*np.exp(-t*38); return np.tanh(1.6*y+c*.7)
def taiko(f=78,d=.6):
    t=T(d); y=np.sin(2*np.pi*np.cumsum(f*(1+.7*np.exp(-t*34)))/R)*np.exp(-t*9); return np.tanh(1.5*y+filt(g.normal(size=len(t)),1700)*np.exp(-t*55)*.8)
def snap(d=.16): t=T(d); return filt(g.normal(size=len(t)),[1200,7000],'band')*np.exp(-t*30)
def braam(notes,d=3.2,bright=1500):
    t=T(d); y=sum(saw(hz(n),t,7,.005) for n in notes); e=np.minimum(1,t/.05)*np.exp(-t*1.1); lo=filt(y,260); hi=filt(y,bright); k=np.exp(-t*1.5); return np.tanh(2.4*(lo*(1-k)+hi*k)*e/len(notes)*1.6)
def piano(m,d=3):
    t=T(d); f=hz(m); return sum(np.sin(2*np.pi*f*k*(1+.0004*k*k)*t)*np.exp(-t*(1.3+.8*k))/k**1.4 for k in range(1,8))*np.minimum(1,t/.004)
def string(m,d,cut=1800):
    t=T(d); return filt(saw(hz(m),t,5,.007),cut)*np.minimum(1,t/.012)*np.minimum(1,(d-t)/.03)
def riser(d):
    t=T(d); u=t/d; return (filt(g.normal(size=len(t)),[700,6000],'band')*u**3*.8+saw(110*2**(u*2),t,5,.01)*u**2*.35)
def quack(d=.2,f=330):
    t=T(d); u=t/d; s=saw(f*(1.15-.35*u),t,1,0); y=filt(s,[900,1500],'band')*1.6+filt(s,[2300,3100],'band'); return np.tanh(3*y)*np.minimum(1,t/.008)*np.minimum(1,(d-t)/.05)
def drone(t0,t1,m,v):
    t=T(t1-t0); y=filt(saw(hz(m),t,5,.004),240)*np.minimum(1,t/.8)*np.minimum(1,(t[-1]-t+1e-4)/.4)*(1+.2*np.sin(2*np.pi*.4*t)); put(y,t0,v,0,.3)
# opening: a cinema hum, then a few sad piano notes over a drone
put(boom(1.5,70,38),.05,.35); drone(3.9,15.7,26,.42)
for t,m in ((4.2,62),(5.0,65),(5.8,69),(6.6,68),(7.4,62),(8.2,65),(9.0,70),(9.7,69),(10.2,62),(11,65),(11.8,74),(12.6,73)): put(piano(m),t,.26,(m-67)/25,.7); put(piano(m-12),t,.13,0,.6)
for t in (7.95,9.55): put(filt(snap(.25),2600),t,.5)                       # a ballot goes in
for t in np.arange(10.1,15.4,1.0): put(boom(.5,60,42),t,.34); put(boom(.5,55,40),t+.24,.24)
put(piano(38,2.4),13.1,.4,0,.5); put(boom(),15.7,.8); put(braam([26,33],1.8,700),15.7,.3)
# the lamp: two flickers, then the horn
drone(17.3,22.1+HOLD,24,.32)
for t in (18.2,18.45): put(snap(.07),t,.55); put(np.sin(2*np.pi*100*T(.09)),t,.12)
put(snap(.1),18.8,.7); put(braam([26,33,38]),18.8,.62); put(boom(2.6),18.8,.95); put(riser(2.0),21.0,.42,0,.3)
put(filt(g.normal(size=int(.26*R)),[1500,6000],'band')*np.linspace(0,1,int(.26*R))**2,19.6,.16,.5,.2); put(filt(snap(.2),3200),19.86,.75,.4,.3); put(taiko(120,.3),19.86,.3,.4)  # the file is thrown on the wall
put(taiko(66,.7),20.62,.95,.3,.35); put(snap(.08),20.62,.4,.3)  # and stamped
# the drop, 120 to the minute
cuts=[23,24,26.5,27.5,28.5,29.5,30,30.5,31,31.5,33,34,35,37,37.25,37.5,37.75,38]
roots=[26,26,22,24]*2
for b in range(32):
    t=23+b*.5; m=roots[(b//4)%8]; hot=t>=33
    put(taiko(82),t,.62,-.1); put(taiko(104,.35),t+.25,.3,.3)
    if b%2: put(snap(),t,.34,0,.4)
    if b%4==3: put(taiko(120,.3),t+.375,.36,-.4)
    if hot:
        for k in (.125,.375): put(taiko(130,.25),t+k,.26,.5-k*2)
    for k in range(4):
        n=m+24+[0,0,3,7][k] if b%4<3 else m+24+[7,8,7,3][k]
        put(string(n,.115,2600 if hot else 1700),t+k*.125,.3,.35*(-1)**k,.25)
    put(string(m+12,.48,500),t,.4)
for t in cuts:
    big=t in (23,27.5,33,35,38); put(boom(1.4 if big else .7),t,.72 if big else .42)
    if big: put(braam([roots[int((t-23)//2)%8],roots[int((t-23)//2)%8]+7],1.4,1100),t,.42)
put(riser(2.0),36.95,.5); put(snap(.3),35,.8,0,.6)
for i,t in enumerate(np.arange(38,38.95,.0625)): put(snap(.09),t,.12+.03*i)
# everything stops at 39. Somebody coughs up the truth. Then the title
def cut(a,b,n=.03):
    a+=HOLD; b+=HOLD; i,j,k=int(a*R),int(b*R),int(n*R); dry[i:i+k]*=np.linspace(1,0,k)[:,None]; dry[i+k:j]=0; wet[i:i+k]*=np.linspace(1,0,k)[:,None]; wet[i+k:j]=0
cut(39,43.39)
put(boom(3.2,110,29),43.4,1.05,0,.5); put(braam([26,33,38,41],3.8,1700),43.4,.72,0,.6); put(piano(62,3.5),45,.2,0,.9); put(piano(69,3.5),45.02,.14,0,.9)
# night, crickets, duck
def crickets(d):
    t=T(d); return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*31*t)>.2)*((t*1.7)%1<.42)*np.minimum(1,t/.3)*np.minimum(1,(d-t)/.4)
def lowair(d): t=T(d); return filt(g.normal(size=len(t)),500)*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.1)
end_=np.zeros(1)
tail_wet=wet.copy(); ir=T(2.4); ir=np.stack([filt(g.normal(size=len(ir)),5200)*np.exp(-ir*3.1) for _ in (0,1)],1); ir/=np.sqrt((ir**2).sum(0))
rv=np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in (0,1)],1)
i=int((39.35+HOLD)*R); j=int((43.39+HOLD)*R); k=int(.35*R); rv[i-k:i]*=np.linspace(1,0,k)[:,None]; rv[i:j]=0     # the room goes quiet too
x=dry+rv*.55
dry[:]=0; wet[:]=0; put(lowair(3.9),39.4,.05); put(crickets(3.3),48,.05,.4); put(quack(),48.75,.42); put(quack(.17,350),50.35,.4); put(quack(.24,310),50.62,.45); x+=dry
x=np.tanh(x*.95/np.percentile(np.abs(x),99.9)*1.0); x*=.89/np.abs(x).max(); f=int(.4*R); x[-f:]*=np.linspace(1,0,f)[:,None]
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((x*32767).astype('<i2').tobytes())
for a,b,n in ((0,4,'card'),(4,15,'quiet part'),(19,22,'lamp'),(23,33,'montage'),(33,39,'faster'),(39.4,43.3,'silence'),(43.4,47,'title'),(48,51.4,'duck')): h=HOLD*(a>22); y=x[int((a+h)*R):int((b+h)*R)]; print(f'{n}: level {20*np.log10(np.sqrt((y**2).mean())+1e-9):.0f} dB, peak {np.abs(y).max():.2f}')
