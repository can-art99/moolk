# Möölk'un ezgisi: baglama, gitar, klarnet, akordeon, fagot, kontrbas, yayli pizzicato, darbuka, inek cani
import sys;sys.argv=['x'];exec(open('/tmp/ses/efekt.py').read().split('# ---------- sagim')[0])
import mido,subprocess
BPM=104;Q=60/BPM;N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def nn(s_):
    k=N[s_[0]]+(1 if '#' in s_ else -1 if 'b' in s_ else 0);return k+12*(int(s_[-1])+1)
def ez(m,bas=0):
    o=[];b=bas
    for p,d in m:
        if p!='r':o.append((b,nn(p),d))
        b+=d
    return o
def P(x):return [(a.split(':')[0],float(a.split(':')[1])) for a in x.split()]
A=[P('D5:1 B4:.5 C5:.5 D5:1 G4:1'),P('A4:.5 B4:.5 C5:1 A4:1 r:1'),P('E5:1 C5:.5 D5:.5 E5:.5 D5:.5 C5:1'),P('D5:1.5 B4:.5 G4:1 r:1'),
   P('D5:1 B4:.5 C5:.5 D5:1 G4:1'),P('C5:.5 D5:.5 E5:1 C5:.5 A4:.5 r:1'),P('D5:.5 C5:.5 B4:.5 A4:.5 B4:1 A4:.5 F#4:.5'),P('G4:2 r:2')]
Ak=['G','F','C','G','G','Am','D','G']
B=[P('E5:.5 G5:.5 F#5:.5 E5:.5 B4:1 E5:1'),P('E5:.5 D5:.5 C5:.5 D5:.5 E5:1 r:1'),P('D5:.5 E5:.5 D5:.5 B4:.5 G4:1 B4:1'),P('A4:1.5 B4:.5 A4:1 r:1'),
   P('E5:.5 G5:.5 F#5:.5 E5:.5 B4:1 E5:1'),P('C5:.5 D5:.5 E5:.5 G5:.5 E5:1 C5:1'),P('C5:.5 B4:.5 A4:.5 C5:.5 B4:.5 A4:.5 F#4:.5 A4:.5'),P('G4:3 r:1')]
Bk=['Em','C','G','D','Em','C','D','G']
C=[P('G5:3 E5:1'),P('D5:3 r:1'),P('C5:2 E5:2'),P('B4:3 r:1'),P('E5:3 D5:1'),P('B4:2 D5:2'),P('A4:3 r:1'),P('A4:2 C5:1 B4:1')]
Ck=['C','G','Am','Em','C','G','D','D']
AK={'G':('G2','D3',['G3','B3','D4']),'F':('F2','C3',['A3','C4','F4']),'C':('C3','G2',['G3','C4','E4']),'Am':('A2','E3',['A3','C4','E4']),'D':('D3','A2',['A3','D4','F#4']),'Em':('E2','B2',['G3','B3','E4'])}
BOL=[('A',A,Ak),('A2',A,Ak),('B',B,Bk),('A3',A,Ak),('C',C,Ck),('A4',A,Ak)]
BAR=sum(len(b[1]) for b in BOL);UZ=BAR*4 # vurus
tr={k:[] for k in['bag','git','kla','flu','ako','fag','bas','piz','pit']};vur=[]
pk=0
for ad,m,k in BOL:
    for i,(bar,c) in enumerate(zip(m,k)):
        z=(pk+i)*4;kok,bes,uc=AK[c];uc=[nn(q) for q in uc];son=i==7
        e=ez(bar,z)
        if ad in('A','A3','A4'):tr['bag']+=[(b,p,d,86) for b,p,d in e]
        if ad in('A2','A3','A4'):tr['kla']+=[(b,p,d*.94,74 if ad=='A2' else 58) for b,p,d in e]
        if ad=='A4':tr['flu']+=[(b,p+12,d*.8,44) for b,p,d in e]
        if ad=='B':tr['ako']+=[(b,p,d*.92,72) for b,p,d in e];tr['ako']+=[(b,max([q for q in uc+[u+12 for u in uc] if q<p-2] or [p-12]),d*.9,46) for b,p,d in e if d>=1]
        if ad=='C':tr['flu']+=[(b,p,d*.97,66) for b,p,d in e];
        # gitar
        if ad=='C':
            for j,q in enumerate([uc[0]-12,uc[0],uc[1],uc[2],uc[1],uc[2],uc[1],uc[0]]):tr['git'].append((z+j*.5,q,.9,58 if j else 66))
        else:
            for h in(1,3):
                for j,q in enumerate(uc):tr['git'].append((z+h+j*.018,q,.42,60))
            if i%2:
                for j,q in enumerate(uc):tr['git'].append((z+3.5+j*.014,q,.3,44))
        # bas
        if ad=='C':tr['bas']+=[(z,nn(kok),2.6,66),(z+3,nn(bes),.8,52)]
        else:tr['bas']+=[(z,nn(kok),.8,80),(z+2,nn(bes),.8,70)]+([(z+3.5,nn(bes),.35,54)] if i%4==3 else [])
        # fagot: bosluklarda komik cevap, bolum sonunda uzun möö
        if ad!='C':
            if i in(1,3,5):r=nn(kok);r=r if r>=41 else r+12;tr['fag']+=[(z+3,r,.32,76),(z+3.5,r,.3,66)]
            if son:tr['fag']+=[(z+2,43,1.7,92)]
        # pizzicato
        if ad in('A2','A4','B'):
            for j,h in enumerate((.5,1.5,2.5)):tr['piz'].append((z+h,uc[(i+j)%3]+12,.3,56 if ad!='B' else 48))
        # vurmali
        if ad!='C':
            vur+=[(z,'dum',1),(z+1,'tek',.55),(z+1.5,'tek',.3),(z+2,'dum',.7),(z+3,'tek',.6)]+([(z+2.5,'tek',.25),(z+3.5,'tek',.35)] if i%2 else [])+([(z+3.75,'tek',.25)] if son else [])
            vur+=[(z+h*.5,'sal',.5 if h%2 else .28) for h in range(8)]
        else:vur+=[(z,'dum',.45)]+([(z+2,'can',.5)] if i%2==0 else [])
        if i==0 and ad!='C':vur.append((z,'can',.6))
    pk+=8
def midi(notalar,prog,dosya,kan=0,egri=None):
    mf=mido.MidiFile(ticks_per_beat=960);tk=mido.MidiTrack();mf.tracks.append(tk);ev=[(0,0,mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(BPM))),(0,0,mido.Message('program_change',program=prog))]
    for rep in(0,1):
        for b,p,d,v in notalar:
            b=b+rep*UZ+max(0,R.normal(0,.008));v=int(np.clip(v+R.normal(0,4),20,120));ev+=[(b,2,mido.Message('note_on',note=int(p),velocity=v)),(b+d,1,mido.Message('note_off',note=int(p)))]
            if egri and d>1.5 and p==43: # möö kaymasi
                for h in np.linspace(0,1,24):ev.append((b+h*d,1,mido.Message('pitchwheel',pitch=int(np.interp(h,[0,.25,.6,1],[-3500,0,300,-6500])))))
                ev.append((b+d+.02,1,mido.Message('pitchwheel',pitch=0)))
    ev.sort(key=lambda q:(q[0],q[1]));son=0
    for b,_,m in ev:q=round(b*960);m.time=q-son;son=q;tk.append(m)
    mf.save(dosya)
L=int(round(UZ*Q*SR))
def cal(ad,prog,egri=None):
    f=f'/tmp/ses/{ad}.mid';midi(tr[ad],prog,f,egri=egri);subprocess.run(['fluidsynth','-ni','-g','.5','-R','0','-C','0','-r',str(SR),'-F',f'/tmp/ses/{ad}.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',f],check=True,capture_output=True)
    x=w.read(f'/tmp/ses/{ad}.wav')[1].astype(float).mean(1)/32768;x=np.concatenate([x,np.zeros(max(0,2*L+SR-len(x)))]);return x[L:2*L] # ikinci tur: kuyruklar sariliyor
def tel(p,d,v): # baglama: ciftli tel, Karplus-Strong
    y=0;n=int((d*Q+.9)*SR)
    for dt,g in[(1,1),(1.0035,.8),(.5,.32)]:
        f=440*2**((p-69)/12)*dt;per=SR/f-.5;N_=int(per);fr=per-N_;u=np.zeros(n);b=nz(N_/SR+.001)[:N_];b=lp(np.concatenate([b]*3),4800)[N_:2*N_];pos=int(N_*.14);b=b-np.roll(b,pos);u[:N_]=b
        g0=.5**(1/(f*.42));a=np.zeros(N_+3);a[0]=1;a[N_]=-g0*.5*(1-fr);a[N_+1]=-g0*.5;a[N_+2]=-g0*.5*fr;y=y+s.lfilter([1],a,u)*g
    y=y+bp(nz(n/SR)[:n],1800,4200)*np.exp(-np.arange(n)/SR/.006)*.25
    c=int(d*Q*SR*.98);k=np.ones(n);k[c:]=np.exp(-np.arange(n-c)/SR/.07);return y*k/abs(y).max()*v/100
def koy(y,x,at,g=1):
    i=int(at*SR)%L;n=len(x);e=min(n,L-i);y[i:i+e]+=x[:e]*g
    if n>e:y[:n-e]+=x[e:]*g
GAM=[7,9,11,0,2,4,6]
ust=lambda p:next(q for q in range(p+1,p+4) if q%12 in GAM)
bag=np.zeros(L)
for j,(b,p,d,v) in enumerate(tr['bag']):
    sus=d>=1 and j%3==0
    if sus:koy(bag,tel(ust(p),.09,v*.6),b*Q);koy(bag,tel(p,d-.09,v),(b+.09)*Q)
    else:koy(bag,tel(p,d,v),b*Q)
    if d>=1.5:koy(bag,tel(p,d-1,v*.55),(b+1)*Q)
bag=bp(np.tile(bag,3),140,5200)[L:2*L]
S_={'dum':[mix(.5,(0,tok(82,.45,.12),1),(0,tik(.03,200,900),.35)) for _ in range(2)],'tek':[mix(.2,(0,bp(nz(.1),900,3800)*np.exp(-t(.1)/.018),.6),(0,modal(.15,[520,1130],[.5,.3],[.02,.012]),.6)) for _ in range(4)],'sal':[bp(nz(.09),3500,8500)*np.sin(np.pi*t(.09)/.09)**2 for _ in range(5)],'can':[can(610,1.4)]}
V={k:np.zeros(L) for k in S_}
for b,k,v in vur:koy(V[k],S_[k][R.integers(len(S_[k]))]*v,b*Q+max(0,R.normal(0,.004)))
ses={'bag':bag,'git':cal('git',24),'kla':cal('kla',71),'flu':cal('flu',73),'ako':cal('ako',21),'fag':cal('fag',70,1),'bas':cal('bas',32),'piz':cal('piz',45),**V}
# kazanc (calarken RMS hedefi, dB) ve yer
mz={'bag':(-20,-.18),'git':(-25,.35),'kla':(-21.5,.14),'flu':(-24,.3),'ako':(-21.5,-.1),'fag':(-22,.22),'bas':(-20,0),'piz':(-26,-.4),'dum':(-25,0),'tek':(-31,-.2),'sal':(-38,.45),'can':(-31,-.5)}
st=np.zeros((L,2));gond=np.zeros(L)
for k,x in ses.items():
    h=s.fftconvolve(x**2,np.ones(4410)/4410,'same');a=h>h.max()*1e-3;r=np.sqrt(h[a].mean());x=x/r*10**(mz[k][0]/20);p=(mz[k][1]+1)*np.pi/4;st+=np.stack([x*np.cos(p),x*np.sin(p)],1)*2**.5;gond+=x*(.25 if k in('bas','dum') else 1)
def yanki(x,sur=1.1): # donguyle sarilan yumusak oda
    X=np.fft.rfft(x,L);o=[]
    for _ in(0,1):ir=np.zeros(L);n=int(sur*SR);ir[:n]=bp(nz(sur),250,3800)*np.exp(-t(sur)/.24);ir/=np.sqrt((ir**2).sum());o.append(np.fft.irfft(X*np.fft.rfft(ir),L))
    return np.stack(o,1)
st+=yanki(gond)*.2
if __name__=='__main__':
    st=np.tanh(st/abs(st).max()*1.25)/np.tanh(1.25)*.8*10**(-6.5/20)
    P_=int(.3*SR);dosya=np.concatenate([st[-P_:],st,st[:P_]]);w.write(O+'muzik.wav',SR,(dosya*32767).astype(np.int16));np.save('/tmp/ses/muzik_st.npy',st)
    print('dongu sn',L/SR,'bar',BAR);print({k:round(float(np.sqrt((v**2).mean())),4) for k,v in ses.items()});j=np.abs(np.diff(np.concatenate([st[-3:],st[:3]]),axis=0)).max();print('ek yeri sicrama',j)
