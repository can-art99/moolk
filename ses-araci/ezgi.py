src=open('/tmp/ses/muzik.py').read().split("S_={'dum'")[0].replace("bag=np.zeros(L)\nfor j","bag=np.zeros(L)\nfor j",1)
src=src.split("bag=np.zeros(L)\nfor")[0]
exec(src)
def par(notalar,prog,sur,vib=None): # saniye cinsinden nota
    mf=mido.MidiFile(ticks_per_beat=1000);tk=mido.MidiTrack();mf.tracks.append(tk);ev=[(0,0,mido.MetaMessage('set_tempo',tempo=1000000)),(0,0,mido.Message('program_change',program=prog))]
    for b,p,d,v in notalar:ev+=[(b,2,mido.Message('note_on',note=nn(p),velocity=v)),(b+d,1,mido.Message('note_off',note=nn(p)))]
    if vib:
        b,d=vib;[ev.append((b+h*d,1,mido.Message('pitchwheel',pitch=int(np.interp(h,[0,.25,.6,1],[-3500,0,300,-6800]))))) for h in np.linspace(0,1,24)]
    ev.sort(key=lambda q:(q[0],q[1]));son=0
    for b,_,m in ev:q=round(b*1000);m.time=q-son;son=q;tk.append(m)
    mf.save('/tmp/ses/x.mid');subprocess.run(['fluidsynth','-ni','-g','.8','-R','0','-C','0','-r',str(SR),'-F','/tmp/ses/x.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2','/tmp/ses/x.mid'],check=True,capture_output=True)
    x=w.read('/tmp/ses/x.wav')[1].astype(float).mean(1)/32768;x=np.concatenate([x,np.zeros(int(sur*SR))])[:int(sur*SR)];return x/abs(x).max()
Q=1;A='/tmp/ses/esc/audio/'
T_=lambda no,sur:mix(sur,*[(b,tel(nn(p),d,v),1) for b,p,d,v in no])
def ode(x,m=.2):return lp(oda(x,m,.6,3000),6500)
yaz('hazir1',ode(mix(1.1,(0,par([(0,'D5',.3,90),(.11,'G5',.6,96)],12,1.1),.8),(.11,can(1180,.9,.6),.1))),.5,.003,.4)
yaz('hazir2',ode(mix(1.1,(0,par([(0,'B4',.3,90),(.11,'D5',.6,96)],12,1.1),.8),(.11,can(1180,.9,.6),.1))),.5,.003,.4)
yaz('bahsis1',ode(mix(1.2,(0,modal(.35,[2350,3220,4530],[1,.6,.4],[.06,.04,.03]),.18),(.05,par([(0,'G5',.2,86),(.08,'B5',.2,90),(.16,'D6',.6,96)],108,1.1),.8))),.48,.003,.4)
h=[(0,'D5',.13,80),(.13,'E5',.13,80),(.26,'F#5',.13,84),(.39,'G5',.7,96)]
yaz('hediye1',ode(mix(2,(0,T_(h,1.9),.9),(.39,par([(0,'G3',.9,70),(0,'B3',.9,70),(0,'D4',.9,70)],21,1.5),.3),(.39,can(610,1.3),.28),(.39,tok(82,.4,.12),.4)),.22),.55,.003,.5)
m_=[(0,'D5',.42,84),(.42,'C5',.21,78),(.63,'B4',.21,78),(.84,'A4',.42,80),(1.26,'B4',.21,76),(1.47,'A4',.21,76),(1.68,'G4',1.5,88)]
g_=[(0,'D3',.8,60),(.0,'A3',.8,56),(.02,'F#4',.8,56),(.84,'C3',.8,60),(.86,'G3',.8,54),(.88,'E4',.8,54),(1.68,'G2',2,66),(1.71,'D3',2,58),(1.74,'G3',2,58),(1.77,'B3',2,58),(1.8,'D4',2,58)]
yaz('gunsonu1',ode(mix(4.4,(0,T_(m_,4.2),.75),(0,par([(b,p,d*.95,v-14) for b,p,d,v in m_],71,4.2),.3),(0,par(g_,24,4.2),.5),(1.9,par([(0,'G2',1.5,100)],70,2.2,(0,1.5)),.34),(1.68,can(610,1.4),.12),(2.3,can(655,1.2),.06)),.25),.55,.003,.9)
# ---------- ortam donguleri ----------
def dongu(ad,D,parca,zemin=None,tepe=.5):
    n=int(D*SR);y=np.zeros(n) if zemin is None else zemin[:n].copy()
    for at,x,gg in parca:
        i=int(at*SR);j=(np.arange(len(x))+i)%n;np.add.at(y,j,x*gg)
    y=y/abs(y).max()*tepe;P_=int(.3*SR);w.write(O+ad+'.wav',SR,(np.concatenate([y[-P_:],y,y[:P_]])*32767).astype(np.int16));print(ad,n/SR)
def kus(n,a,b,r=1):x=temiz(hp(clip(n,a,b),1700,4),2);x=hiz(x,r);x=fade(lp(x,6000),.06,.15);x/=abs(x).max();return oda(x,.35,.7,4000)
K=[kus('3-181132-A',.35,.85),kus('3-181132-A',1.0,1.5),kus('4-187769-B',2.6,3.6,.95),kus('4-187769-B',3.6,4.95,.95),kus('4-182795-A',2.9,3.5),kus('4-223127-A',2.1,2.7,.97)]
D=26;par_=[]
for at,k,gg in[(.6,0,.5),(1.5,1,.45),(4.2,2,.4),(5.6,3,.36),(8.8,4,.4),(10.4,0,.3),(13.1,5,.4),(14.0,1,.3),(16.8,3,.4),(19.2,4,.32),(20.1,0,.35),(23.2,2,.34)]:par_.append((at,K[k],gg))
cu=[oda(lp(can(f,1.5),2600),.6,.9,2200) for f in(560,610,498)]
for at,k in[(3.1,0),(3.45,1),(7.4,2),(7.9,0),(11.9,1),(12.3,0),(12.55,1),(17.9,2),(21.6,0),(22.0,2),(25.1,1)]:par_.append((at,cu[k],.1))
def hay(n,a,b,r=1,f=4200,k=1.3,i=.06,o=.3):return fade(lp(hiz(hp(temiz(clip(n,a,b),k),70),r),f),i,o)
tv=oda(hay('3-187549-A',.0,1.05,1,3000,2),.4,.6);tv/=abs(tv).max();par_+=[(9.4,tv,.16),(18.5,tv,.12)]
z=lp(bp(np.tile(nz(D),3),200,900),900)[int(D*SR):int(2*D*SR)];z*=(1+.5*np.sin(2*np.pi*2*t(D)/D)+.3*np.sin(2*np.pi*5*t(D)/D+1));z=z/abs(z).max()*.035
dongu('gunduz',D,par_,z,.6)
c=hp(clip('4-202749-A',0,4.95),2600,4);c=lp(c,5200);C_=int(.8*SR);n=len(c)-C_;q=c[:n].copy();u=np.sin(np.linspace(0,np.pi/2,C_));q[:C_]=q[:C_]*u+c[n:]*np.cos(np.linspace(0,np.pi/2,C_));q=np.tile(q,3);DD=len(q)/SR
q*=1+.25*np.sin(2*np.pi*2*np.arange(len(q))/len(q));q/=abs(q).max()
dongu('gece',DD,[(2.2,cu[2],.09),(7.6,cu[0],.07),(8.0,cu[2],.05)],q*.35,.4)
# ---------- yagmur ve dugun ----------
c=lp(hp(clip('1-21189-A',0,4.95),120),5200)+.5*np.resize(lp(hp(clip('1-26222-A',0,4.95),120),4200),len(clip('1-21189-A',0,4.95)));C_=int(.45*SR);n=int(4.5*SR);q=c[:n].copy();u=np.sin(np.linspace(0,np.pi/2,C_));q[:C_]=q[:C_]*u+c[n:n+C_]*np.cos(np.linspace(0,np.pi/2,C_));q=np.tile(q,2);q/=abs(q).max()
plop=lambda f:(lambda q:np.sin(2*np.pi*(f*q+f*1.8*q*q))*np.exp(-q/.035))(t(.16))
R=np.random.default_rng(5);dm=[(R.uniform(0,8.8),plop(R.uniform(500,1100)),R.uniform(.05,.14)) for _ in range(26)]
dongu('yagmur',9,dm,q*.7,.42)
# davul zurna: sol karar, kisa halay cagrisi
z=[(0,'D5',.2,100),(.2,'E5',.1,92),(.3,'F5',.1,92),(.4,'E5',.2,96),(.6,'D5',.2,96),(.8,'C5',.1,90),(.9,'D5',.1,90),(1.0,'E5',.2,96),(1.2,'D5',.1,90),(1.3,'C5',.1,90),(1.4,'B4',.2,94),(1.6,'A4',.2,94),(1.8,'G4',.75,104)]
zu=lp(par(z,111,3.0),3600);dv=mix(.5,(0,tok(74,.45,.13),1),(0,tik(.03,150,700),.4));cb=mix(.12,(0,bp(nz(.09),1200,4200)*np.exp(-t(.09)/.012),1))
yaz('dugun1',ode(mix(3,(0,zu,.42),*[(b*.2,dv,.8 if b%4==0 else .5) for b in(0,2,4,6,7,9)],*[(b*.2,cb,.3) for b in(1,3,5,8)]),.22),.55,.003,.6)
