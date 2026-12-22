# Original Afro-pop bed for the Handled promo (synthesised, no samples) + message pops and scene whooshes. Writes music.wav.
import numpy as np, wave
SR=44100; T=37.5; N=int(T*SR); L=np.zeros((N,2)); rng=np.random.default_rng(7); B=60/102
mf=lambda m:440*2**((m-69)/12); tt=lambda d:np.arange(int(d*SR))/SR
def add(s,t,pan=0,g=1):
    i=int(t*SR)
    if i>=N: return
    s=s[:N-i]*g; L[i:i+len(s),0]+=s*np.sqrt((1-pan)/2); L[i:i+len(s),1]+=s*np.sqrt((1+pan)/2)
def filt(x,lo=None,hi=None):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR)
    if hi: X*=1/np.sqrt(1+(f/hi)**4)
    if lo: X*=1/np.sqrt(1+(lo/np.maximum(f,1))**4)
    return np.fft.irfft(X,len(x))
env=lambda t,a,d: np.minimum(t/a,1)*np.exp(-t/d)
saw=lambda f,t: 2*((f*t)-np.floor(f*t+.5))
def kick(): t=tt(.35); return .75*np.sin(2*np.pi*(46+90*np.exp(-t*30))*t)*env(t,.002,.1)
def shaker(g=1): t=tt(.08); return .05*g*filt(rng.standard_normal(len(t)),4500,11000)*env(t,.003,.02)
def rim(): t=tt(.1); return .15*np.sin(2*np.pi*820*t)*env(t,.001,.02)
def pad(ms,d): t=tt(d); s=sum(saw(mf(m)*(1+e),t) for m in ms for e in (-.004,0,.004)); s=filt(s,None,1100); return .028*s*np.minimum(t/.4,1)*np.clip((d-t)/.3,0,1)
def bass(m,d): t=tt(d); return .22*np.sin(2*np.pi*mf(m)*t)*np.minimum(t/.01,1)*np.exp(-t*2.2)
def bell(m,g=1): t=tt(.8); f=mf(m); return .12*g*(np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*f*4.01*t)*np.exp(-t*20))*env(t,.002,.25)
CH=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]]; RT=[45,41,36,43]; ARP=[[69,72,76,72],[69,72,77,72],[67,72,76,72],[67,71,74,71]]
bar=4*B; t=0; k=0
while t<T:
    c=k%4; add(pad(CH[c],2*bar+.2),t)
    for b in range(8):
        s0=t+b*B
        if t>3.3: add(kick(),s0) if b%2==0 else add(rim(),s0,pan=.3)
        add(bass(RT[c],B*.9),s0+(B*.5 if b%4==3 else 0),g=1 if t>3.3 else .5)
        for h in range(2): add(shaker(1.2 if h else .7),s0+h*B/2,pan=-.4)
        if t>6.5 and b%2==0: add(bell(ARP[c][(b//2)%4]+12,.6),s0+B/2,pan=.4)
    t+=2*bar; k+=1
fo=np.clip((T-np.arange(N)/SR)/2.0,0,1); L*=fo[:,None]; L*=np.minimum(np.arange(N)/SR/0.4,1)[:,None]
L=L/np.abs(L).max()*0.55
def popf(): t=tt(.12); return np.sin(2*np.pi*(1150-500*t/.12)*t)*np.exp(-t*40)
def whoosh(d=.45): n=int(d*SR); x=filt(rng.standard_normal(n),300,5000); e=np.sin(np.pi*np.arange(n)/n)**2; return x*e/np.abs(x).max()
def hit(): t=tt(.6); return np.sin(2*np.pi*(65+60*np.exp(-t*20))*t)*np.exp(-t*6)
for tm in [7.4,8.3,9.8,13.4,14.9,16.0,17.3,24.3,25.6,26.6,27.8,19.6,20.4,21.3,30.2,30.5,30.8]: add(popf(),tm,g=.22)
for tm in [3.25,6.45,12.45,18.45,23.45,29.65,33.05]: add(whoosh(),tm,g=.18)
for tm in [3.45,21.9,33.3]: add(hit(),tm,g=.45)
L=np.clip(L,-1,1); w=wave.open('music.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((L*32767).astype(np.int16).tobytes()); w.close(); print('music.wav written')
