import numpy as np, scipy.io.wavfile as w, scipy.signal as s, glob, os
SR=44100; R=np.random.default_rng(12); O='/tmp/ses/out/'; A='/tmp/ses/esc/audio/'
t=lambda d:np.arange(int(d*SR))/SR
def bp(x,a,b,n=2):return s.sosfiltfilt(s.butter(n,[a,b],'band',fs=SR,output='sos'),x)
def lp(x,f,n=2):return s.sosfiltfilt(s.butter(n,f,'low',fs=SR,output='sos'),x)
def hp(x,f,n=2):return s.sosfiltfilt(s.butter(n,f,'high',fs=SR,output='sos'),x)
def env(d,at,tau):T=t(d);return np.minimum(1,T/at)*np.exp(-np.maximum(0,T-at)/tau)
def nz(d):return R.standard_normal(int(d*SR))
def modal(d,fs,am,ta):
    T=t(d);return sum(a*np.sin(2*np.pi*f*T+R.uniform(0,.4))*np.exp(-T/q) for f,a,q in zip(fs,am,ta))
def mix(d,*p):
    y=np.zeros(int(d*SR))
    for at,x,g in p:
        i=int(at*SR);n=min(len(x),len(y)-i)
        if n>0:y[i:i+n]+=x[:n]*g
    return y
def clip(n,a,b):
    f=glob.glob(A+n+'-*.wav')[0];sr,x=w.read(f);x=x.astype(float)/32768;x=x if x.ndim==1 else x.mean(1);x=x[int(a*sr):int(b*sr)]
    return x if sr==SR else s.resample_poly(x,SR,sr)
def hiz(x,r):return np.interp(np.arange(0,len(x)-1,r),np.arange(len(x)),x) # r>1 tiz ve kisa
def fade(x,a=.005,b=.05):
    x=x.copy();n=int(a*SR);m=int(b*SR);x[:n]*=np.sin(np.linspace(0,np.pi/2,n))**2;x[-m:]*=np.cos(np.linspace(0,np.pi/2,m))**2;return x
def oda(x,mikt=.12,sur=.35,f=3200): # kucuk ahsap oda
    ir=lp(nz(sur),f)*np.exp(-t(sur)/(sur/5));ir/=np.sqrt((ir**2).sum());y=np.concatenate([x,np.zeros(int(sur*SR))]);v=s.fftconvolve(x,ir)
    y[:len(v)]+=v[:len(y)]*mikt;return y
def temiz(x,k=1.6): # sabit zemin hisirtisini kisar
    f,T,Z=s.stft(x,SR,nperseg=1024);m=abs(Z);z=np.quantile(m,.12,axis=1,keepdims=True);g=np.clip(1-(k*z/(m+1e-9))**2,.06,1);g=s.medfilt2d(g,(3,5));return s.istft(Z*g,SR)[1]
def yaz(ad,x,tepe=.7,a=.003,b=.04):
    x=hp(x,55);x=fade(x,a,b);x=x/abs(x).max()*tepe
    w.write(O+ad+'.wav',SR,(x*32767).astype(np.int16))
# ---------- modlu malzemeler ----------
def cam(f=2100,d=.5,g=1):return modal(d,[f,f*1.52,f*2.41,f*3.3],[1,.55,.3,.12],np.array([.09,.06,.035,.02])*g)
def tok(f=170,d=.2,ta=.035):T=t(d);return np.sin(2*np.pi*(f*T+f*.35*.02*(1-np.exp(-T/.02))))*np.exp(-T/ta)
def tik(d=.03,a=900,b=4000):return bp(nz(max(d,.03)),a,b)*np.exp(-t(max(d,.03))/.004)
def teneke(f=310,d=.8,g=1):
    r=[1,1.58,2.24,2.92,3.61,4.7,5.9];return modal(d,[f*q*R.uniform(.99,1.01) for q in r],[.8,1,.7,.55,.35,.22,.12],np.array([.16,.13,.1,.08,.06,.04,.03])*g)
def can(f=640,d=1.6,g=1): # inek cani: dovme sac, kisa ve bogumlu
    r=[1,1.47,2.09,2.56,3.24,4.1];x=modal(d,[f*q for q in r],[1,.75,.5,.38,.2,.1],np.array([.34,.22,.16,.1,.07,.04])*g);x+=modal(d,[f*1.006],[.5],[.3*g]);return mix(d,(0,x,1),(0,tik(.03,1200,5000),.5))
# ---------- sagim: ince sut, sac gugume ----------
def fis(dolu,var):
    d=.36;n=nz(d);T=t(d);e=np.minimum(1,T/.018)*np.where(T<.17,1,np.exp(-(T-.17)/.035))
    tit=1+.35*lp(nz(d),70)/.05*.25;x=bp(n,1500,5200)*e*tit
    r=np.zeros_like(x);bas=[380,860,1510,2300]
    for f,q,g in zip(bas,[14,18,20,18],[1.6,1.3,.9,.5]):
        f*=1+dolu*.28+var*.03;b,a=s.iirpeak(f,q,fs=SR);r+=s.lfilter(b,a,n*e)*g*(1-.75*dolu)
    su=bp(n,500,1500)*e*dolu*.9
    kab=np.zeros_like(x)
    for i in range(int(3+dolu*6)):
        p=R.uniform(.04,.24);f=R.uniform(500,1100);k=t(.05);b=np.sin(2*np.pi*(f*k+f*3*k*k))*np.exp(-k/.012);j=int(p*SR);m=min(len(b),len(kab)-j);kab[j:j+m]+=b[:m]*.12*(.3+dolu)
    return oda(x*(.5-.15*dolu)+r*1.3+su+kab,.1,.22)
for i in range(3):yaz(f'fis{i+1}',fis(0,i-1),.55)
for i in range(3):yaz(f'fisd{i+1}',fis(1,i-1),.5)
# ---------- gugum ----------
yaz('gugum1',oda(mix(.9,(0,teneke(265,.8),.6),(0,tok(120,.25,.05),1.1),(.07,teneke(520,.4,.5),.2),(.12,teneke(560,.3,.4),.1)),.14),.6,b=.2)
yaz('gugum2',oda(mix(.9,(0,teneke(285,.8,.9),.6),(0,tok(128,.25,.05),1.1),(.09,teneke(490,.4,.5),.18)),.14),.6,b=.2)
# ---------- cam sise, sise kapagi, comlek ----------
for i,f in enumerate([1850,2010,1740]):yaz(f'sise{i+1}',lp(oda(mix(.5,(0,cam(f,.45),.34),(0,tok(210+i*12,.2,.03),1),(0,tik(),.35),(.055,cam(f*1.04,.3,.6),.07)),.1,.25),6500),.55)
for i,f in enumerate([1,1.06]):yaz(f'kapak{i+1}',oda(mix(.35,(0,tik(.03,700,3000),.5),(.045,tok(520*f,.12,.016),1),(.047,cam(1900*f,.25,.7),.16)),.08,.2),.5)
for i,f in enumerate([1,.93]):yaz(f'comlek{i+1}',oda(mix(.5,(0,modal(.45,[430*f,1010*f,1720*f,2650*f],[1,.6,.3,.12],[.06,.04,.025,.015]),.7),(0,tok(150,.2,.04),.9),(0,tik(.03,600,2600),.3)),.12,.25),.55)
yaz('kasa1',lp(oda(mix(.8,(0,tok(140,.25,.05),1),(0,tik(.03,400,1800),.6),*[(R.uniform(.01,.16),cam(R.uniform(1700,2300),.35,.8),R.uniform(.08,.2)) for _ in range(6)]),.12),6000),.5,b=.15)
# ---------- sut dokme, sise doldurma ----------
su=temiz(clip('1-51436-A',.6,3.6));su2=temiz(clip('5-205589-A',.6,2.6))
x=hiz(su[int(.2*SR):],.72)[:int(1.25*SR)];e=np.interp(t(len(x)/SR),[0,.12,.85,1.25],[0,1,.8,0]);x=lp(x*e,3800)+bp(x*e,160,420)*1.4
yaz('dok1',oda(x,.2,.3),.55,.02,.2)
x=hiz(su2,.8)[:int(.95*SR)];e=np.interp(t(len(x)/SR),[0,.08,.6,.95],[0,1,.7,0]);yaz('dok2',oda(lp(x*e,3800)+bp(x*e,160,420),.2,.3),.55,.02,.2)
def dol(d,f0,f1): # sise doldukca tizlesir
    n=int(d*SR);x=np.resize(su,n);y=np.zeros(n);B=512;T=np.arange(n)/n;zi=np.zeros(2);zj=np.zeros(2)
    for i in range(0,n,B):
        f=f0*(f1/f0)**T[i];b,a=s.iirpeak(f,7,fs=SR);y[i:i+B],zi=s.lfilter(b,a,x[i:i+B],zi=zi);b,a=s.iirpeak(f*2.7,9,fs=SR);q,zj=s.lfilter(b,a,x[i:i+B],zi=zj);y[i:i+B]+=q*.4
    e=np.interp(T,[0,.08,.82,1],[0,1,.9,0]);y=y/abs(y).max()*.8+lp(x,4200)/abs(x).max()*.28
    for k in np.arange(.06,d*.9,.085):
        k+=R.uniform(-.015,.015);j=int(k*SR);f=f0*(f1/f0)**(j/n)*.8;q=t(.07);b=np.sin(2*np.pi*(f*q+f*2.2*q*q))*np.exp(-q/.018)*.3;m=min(len(b),n-j);y[j:j+m]+=b[:m]
    return y*e
yaz('doldur1',oda(dol(.78,420,1150),.08,.2),.5,.01,.1);yaz('doldur2',oda(dol(.72,450,1230),.08,.2),.5,.01,.1)
# ---------- kazan ----------
for i in range(4):
    d=.22;y=np.zeros(int(d*SR))
    for k in range(3):
        f=R.uniform(170,420);q=t(.11);b=np.sin(2*np.pi*(f*q+f*2.6*q*q))*np.exp(-q/.026);j=int(R.uniform(0,.09)*SR);y[j:j+len(b)]+=b*R.uniform(.4,1)
    yaz(f'fokur{i+1}',lp(y,1600),.5)
d=1.5;n=nz(d);T=t(d);cit=(R.random(len(T))<60/SR)*R.uniform(.3,1,len(T));cit=s.lfilter(*s.iirpeak(3100,2,fs=SR),s.lfilter([1],[1,-.985],cit*R.standard_normal(len(T))))
e=np.minimum(1,T/.05)*np.exp(-T/.4)*np.cos(np.pi/2*T/d)**1;yaz('tas1',oda(bp(n,1400,5200)*e*.35+cit*e*1.2+lp(n,420)*np.minimum(1,T/.02)*np.exp(-T/.14)*1.6,.1),.55,b=.3)
def swirl(d,a,b,ses,metal):
    T=t(d);e=np.sin(np.pi*np.clip(T/d,0,1))**1.4;x=hiz(su,.6);j=R.integers(0,len(x)-len(T));x=x[j:j+len(T)];x=bp(x,a,b)*e;x/=abs(x).max()
    return x+(mix(d,(d*.45,teneke(700,.25,.35),.05)) if metal else 0)
for i in range(3):yaz(f'karis{i+1}',swirl(.42,180,1300+i*120,1,i==1),.42,.02,.1)
# ---------- yayik, peynir, tuz, maya ----------
for i in range(3):yaz(f'yay{i+1}',oda(mix(.4,(0,tok(92+i*7,.25,.055),1),(0,tik(.03,250,1200),.4),(.03,swirl(.34,220,1500,1,0),.6)),.12,.22),.55)
for i in range(2):
    d=.24;x=bp(nz(d),900,3600)*np.sin(np.pi*t(d)/d)**1.5;yaz(f'kes{i+1}',oda(mix(.45,(0,x,.55),(0,bp(nz(d),200,600)*np.sin(np.pi*t(d)/d),.8),(.225,tok(230+i*15,.18,.028),.8),(.225,tik(.03,600,2600),.4)),.1,.2),.5)
for i in range(2):
    d=.3;T=t(d);y=np.zeros(len(T))
    for k in range(95):
        j=int(np.clip(R.normal(.12,.06),0,.27)*SR);q=t(.012);b=np.sin(2*np.pi*R.uniform(2300,5200)*q)*np.exp(-q/.0022)*R.uniform(.2,1);y[j:j+len(b)]+=b[:len(y)-j]
    yaz(f'tuz{i+1}',lp(y,5200),.35)
def plop(f):q=t(.16);return np.sin(2*np.pi*(f*q+f*1.8*q*q))*np.exp(-q/.035)
yaz('maya1',oda(mix(.5,(0,plop(330),1),(.05,plop(480),.45),(.16,teneke(1150,.3,.5),.16)),.12,.25),.5)
# ---------- can, para, kepenk ----------
yaz('kapi1',lp(oda(mix(1.5,(0,can(610),.8),(.13,can(655,1.3,.8),.5),(.29,can(610,1.2,.7),.28),(.42,can(655,1,.6),.14)),.14,.45),5200),.55,b=.5)
yaz('kapi2',lp(oda(mix(1.5,(0,can(575),.8),(.15,can(620,1.3,.8),.45),(.33,can(575,1.1,.7),.22)),.14,.45),5200),.55,b=.5)
def bozuk(f):return modal(.35,[f,f*1.37,f*1.93,f*2.61],[1,.7,.5,.3],[.07,.05,.035,.02])
yaz('para1',lp(oda(mix(.75,(0,bozuk(2350),.5),(.07,bozuk(2680),.42),(.15,bozuk(2050),.35),(.0,teneke(420,.5,.7),.3),(.07,teneke(440,.4,.6),.2),(.0,tok(190,.15,.03),.4)),.1,.25),6200),.5,b=.2)
yaz('para2',lp(oda(mix(.75,(0,bozuk(2480),.5),(.09,bozuk(2140),.42),(0,teneke(405,.5,.7),.3),(.09,teneke(430,.4,.6),.2),(.0,tok(180,.15,.03),.4)),.1,.25),6200),.5,b=.2)
g=temiz(clip('4-107120-A',0,1.9),1.2);g=lp(hiz(g,.9),2600);g=g[:int(.8*SR)]*np.interp(t(.8),[0,.1,.6,.8],[0,1,.7,0]);g/=abs(g).max()
v=lambda:mix(.3,(0,tok(125,.25,.05),1),(0,bp(nz(.06),300,1500)*np.exp(-t(.06)/.012),.6))
yaz('kepenk1',oda(mix(2.3,(0,g,.22),(.62,v(),1),(.86,v(),.6),(1.0,can(610),.32),(1.16,can(655,1.1,.8),.2)),.18,.4),.6,b=.4)
# ---------- tikla: ahsap kasik, emaye kapak ----------
for i,f in enumerate([1,1.07]):yaz(f'tikla{i+1}',oda(mix(.16,(0,tok(430*f,.12,.016),1),(0,tok(880*f,.08,.009),.35),(0,tik(.03,500,2200),.18)),.07,.14),.42)
# ---------- sut arabasi: canlanir, korna calar, uzaklasir ----------
m=clip('4-186936-A',0,4.9);r=np.interp(t(3.4),[0,.7,1.6,3.4],[.75,1.15,1.35,1.5]);p=np.cumsum(r)%(len(m)-2);y=np.interp(p,np.arange(len(m)),m);y=lp(y,1700)*np.interp(t(3.4),[0,.25,1.5,3.4],[0,1,.75,0]);y/=abs(y).max()
def korna(d):T=t(d);x=sum(s.sawtooth(2*np.pi*f*T)*a for f,a in[(392,.6),(494,.5)]);return lp(x,1900)*np.minimum(1,T/.015)*np.minimum(1,(d-T)/.04)
yaz('motor1',oda(mix(3.4,(0,y,.6),(.95,korna(.13),.2),(1.15,korna(.24),.2),*[(R.uniform(.2,2.2),cam(R.uniform(1700,2300),.3,.7),R.uniform(.02,.06)) for _ in range(16)]),.12,.3),.55,b=.4)
# ---------- hayvanlar ----------
def hay(n,a,b,r=1,f=4200,k=1.3,i=.06,o=.3):return fade(lp(hiz(hp(temiz(clip(n,a,b),k),70),r),f),i,o)
yaz('moosari',oda(hay('1-81269-A',0.02,1.95),.12),.6,.05,.3)
yaz('moobenek',oda(hay('3-163727-A',0.02,1.97,1.12),.12),.6,.05,.3)
yaz('mookara',oda(hay('1-202111-A',3.0,4.42,.86),.12),.6,.05,.3)
yaz('olmadi1',oda(mix(.75,(0,hay('1-202111-A',.62,1.25,.95,1500,1.3,.05,.28),1.4),(0,tok(120,.2,.04),.35)),.1,.25),.42,.02,.2)
yaz('olmadi2',oda(mix(.75,(0,hay('1-202111-A',.95,1.55,1.08,1500,1.3,.05,.28),1.4),(0,tok(130,.2,.04),.35)),.1,.25),.42,.02,.2)
yaz('horoz',oda(hay('4-208021-A',0,2.1,.97,4200),.25,.6),.5,.02,.3)
yaz('tavuk1',oda(hay('3-187549-A',.0,1.05,1,4200,2),.12),.4,.05,.2)
yaz('tavuk2',oda(hay('4-197103-A',1.0,2.1,1,4200,1.6),.12),.4,.05,.2)
for i,q in enumerate([1,1.09]):yaz(f'tahta{i+1}',oda(mix(.35,(0,tok(165*q,.25,.045),1),(0,tok(340*q,.15,.025),.4),(0,tik(.03,350,1500),.4)),.12,.22),.5)
