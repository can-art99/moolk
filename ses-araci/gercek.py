# Gercek kayitlardan oyun sesleri. Kaynaklar ses/KAYNAK.txt icinde, hepsi CC0.
# kullanim: python3 gercek.py KAYIT_KLASORU CIKTI_KLASORU   (ESC-50/audio ve free-sfx-library/sounds/lavender-cc0-sounds)
import numpy as np,soundfile as sf,scipy.signal as s,glob,os,sys,subprocess
K,O=sys.argv[1],sys.argv[2];SR=44100;R=np.random.default_rng(5);os.makedirs(O,exist_ok=True)
A=K+'/ESC-50/audio/';L=K+'/free-sfx-library/sounds/lavender-cc0-sounds/'
S1,S2,RP=L+'100-CC0-SFX/',L+'100-cc0-sfx-2/sfx100v2_',L+'80-CC0-RPG-SFX/'
KR,RT,KN,PB,BP,WM,IM=L+'kenney_rpgaudio/Audio/',L+'BB_Retail Therapy Sample Pack/',L+'Micro Pack - Kitchen Knives/',L+'bb - Pill Bottles (Jun 2021)/',L+'bb - Bottle Plops (Apr 2021)/',L+'100-CC0-wood-metal-SFX/',L+'kenney_impactsounds/Audio/'
t=lambda d:np.arange(int(d*SR))/SR
def f(x,a=None,b=None,n=2):
    if a:x=s.sosfiltfilt(s.butter(n,a,'high',fs=SR,output='sos'),x)
    if b:x=s.sosfiltfilt(s.butter(n,b,'low',fs=SR,output='sos'),x)
    return x
def al(p,a=0,b=None,hiz=1):
    p=glob.glob(glob.escape(p)+('-*.wav' if p.startswith(A) else ''))[0];x,r=sf.read(p);x=x if x.ndim==1 else x.mean(1)
    if r!=SR:x=s.resample_poly(x,SR,r)
    x=x[int(a*SR):int(b*SR) if b else None];x=x/(abs(x).max()+1e-9)
    return np.interp(np.arange(0,len(x)-1,hiz),np.arange(len(x)),x) if hiz!=1 else x
def fade(x,a=.004,b=.05):
    x=x.copy();n,m=int(a*SR),min(int(b*SR),len(x));x[:n]*=np.sin(np.linspace(0,np.pi/2,n))**2;x[-m:]*=np.cos(np.linspace(0,np.pi/2,m))**2;return x
def mix(d,*p):
    y=np.zeros(int(d*SR))
    for at,x,g in p:
        i=int(at*SR);n=min(len(x),len(y)-i)
        if n>0:y[i:i+n]+=x[:n]*g
    return y
def kirp(x,e=.02): # basindaki sessizligi atar, dokununca hemen duyulsun
    i=np.argmax(abs(x)>e*abs(x).max());return x[max(0,i-80):]
def temiz(x,k=1.2): # sabit zemin hisirtisini az bastirir, sesi bozmaz
    q,T,Z=s.stft(x,SR,nperseg=2048);m=abs(Z);z=np.quantile(m,.1,axis=1,keepdims=True);g=np.clip(1-(k*z/(m+1e-9))**2,.18,1);return s.istft(Z*s.medfilt2d(g,(3,5)),SR)[1]
def guc(x):q=np.convolve(x*x,np.ones(2205)/2205,'same');return np.sqrt(q.max())
def yaz(ad,x,hed=.16,a=.003,b=.05,k='80k'): # hed: en guclu 50 ms'nin gucu
    x=fade(f(x,45),a,b);x=x*hed/guc(x);p=abs(x).max()
    if p>.89:x=np.tanh(x/.89*1.0)*.89 if p<1.8 else x*.89/p*1.5;x=np.clip(x,-.95,.95)
    sf.write('/tmp/_y.wav',x,SR);subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/_y.wav','-ac','1','-b:a',k,f'{O}/{ad}.mp3'],check=True)
def dongu(ad,x,d,xf=.6,hed=.12): # ucu basina gecen dongu. dosya .1 sn once baslar, .2 sn sonra biter
    n,m=int(d*SR),int(xf*SR);y=x[:n+m].copy();w=np.sin(np.linspace(0,np.pi/2,m));z=y[:n].copy();z[:m]=y[:m]*w+y[n:n+m]*np.cos(np.linspace(0,np.pi/2,m))
    z=np.concatenate([z[-int(.1*SR):],z,z[:int(.2*SR)]]);z=z*hed/np.sqrt((z**2).mean());z=np.clip(z,-.95,.95);sf.write('/tmp/_y.wav',z,SR);subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/_y.wav','-ac','1','-b:a','80k',f'{O}/{ad}.mp3'],check=True)
def ic(x,ir,g): # sesi baska bir kabin icinde calar: gercek bir vurusun cinlamasiyla
    ir=ir*np.exp(-np.arange(len(ir))/(.09*SR));ir/=np.sqrt((ir**2).sum());v=s.fftconvolve(x,ir)[:len(x)+int(.2*SR)];y=np.zeros(len(v));y[:len(x)]=x;return y*(1-g)+v*g*np.sqrt((x**2).mean()/(v**2).mean())
# ---- hayvanlar ----
yaz('moosari',kirp(al(A+'5-194899-C',.62,2.55)),.17,.02,.12);yaz('moobenek',temiz(al(A+'3-163727-A',0,1.97)),.17,.03,.12);yaz('mookara',kirp(al(A+'5-194899-B',.05,2.55)),.17,.02,.12)
yaz('moomanda',temiz(al(A+'1-81269-A',.02,1.95,.74)),.18,.05,.25);yaz('mookoyun',kirp(al(A+'5-200329-A',1.95,3.2)),.15,.02,.1);yaz('mookeci',kirp(al(A+'1-121951-A',.68,1.75,1.12)),.15,.02,.08)
yaz('horoz',kirp(al(A+'4-183487-A',.7,2.3)),.16,.01,.1);yaz('tavuk1',temiz(al(A+'3-187549-A',.25,1.7)),.13,.03,.2);yaz('tavuk2',temiz(f(al(A+'4-197103-A',.65,1.6),200)),.13,.03,.2)
# ---- sut: dar agizdan gelen gercek su akisi, kova gercek tencerenin cinlamasiyla ----
kova=[al(KR+'metalPot3.ogg',.06,.5),al(S1+'pot_02.ogg',.05,.34),al(S1+'pot_01.ogg',.12,.4)]
ak=f(al(A+'3-108451-A',1.1,4.9),700);su=al(A+'5-205589-A',.6,4.9)
for i in range(3):
    d=.27;e=np.interp(t(d),[0,.015,.1,.2,d],[0,1,.75,.35,0]);b=ak[int((.3+i*.9)*SR):][:int(d*SR)]*e;yaz(f'fis{i+1}',ic(f(b,900),kova[i],.62),.12,.002,.06)
    b=su[int((.4+i*1.1)*SR):][:int(d*SR)]*e;yaz(f'fisd{i+1}',ic(b,kova[i],.25),.12,.002,.06)
for i,(a,b)in enumerate([(.9,2.0),(2.2,3.2)]):x=al(A+'4-182839-A',a,b);yaz(f'dok{i+1}',x*np.interp(t(len(x)/SR),[0,.08,len(x)/SR*.7,len(x)/SR],[0,1,.8,0]),.15,.02,.2)
for i,p in enumerate(['4-180453-A','5-215634-A']):x=al(A+p,.45+i*-.2,1.4+i*-.2);yaz(f'doldur{i+1}',x*np.interp(t(len(x)/SR),[0,.05,.75,len(x)/SR],[0,1,.85,0]),.14,.01,.12)
# ---- kaplar ----
yaz('gugum1',kirp(al(KR+'metalPot1.ogg',.09,.9)),.17);yaz('gugum2',kirp(al(RT+'Metal Clank 1.wav',0,.5)),.17)
yaz('sise1',kirp(al(S2+'glass_01.ogg')),.14);yaz('sise2',kirp(al(S1+'glass_02.ogg')),.14);yaz('sise3',kirp(al(S2+'glass_02.ogg',0,.18)),.14)
yaz('kapak1',kirp(al(PB+'Cap Click 1.wav')),.13);yaz('kapak2',kirp(al(PB+'Cap Click 2.wav')),.13)
yaz('comlek1',kirp(al(RT+'Ceramic Bowl 1.wav',0,.6)),.15);yaz('comlek2',kirp(al(RT+'Ceramic Bowl 2.wav',0,.27)),.14)
yaz('tahta1',kirp(al(S1+'wooden_01.ogg')),.15);yaz('tahta2',kirp(al(S2+'wood_hit_03.ogg')),.15)
yaz('kasa1',mix(.9,(0,kirp(al(WM+'wood_hit_01.ogg')),.7),(.03,al(S2+'glass_05.ogg'),.45),(.16,al(S1+'dishes_02.ogg'),.2),(.0,al(RT+'Plastic Case 1.wav'),.5)),.16)
# ---- kazan ----
kay=al(L+'30-cc0-sfx-loops/water_boiling.ogg');dongu('kaynar',np.concatenate([kay,kay]),3.8,.6,.12)
for i in range(4):a=[.05,.53,1.6,2.7][i];yaz(f'fokur{i+1}',kay[int(a*SR):int((a+.3)*SR)],.12,.02,.12)
cis=f(al(A+'4-182368-A',1.0,2.4),1500);yaz('tas1',mix(1.3,(0,al(S1+'splash_01.ogg'),.9),(.08,cis*np.exp(-np.arange(len(cis))/(.45*SR)),.35),(.05,ak[:int(1.1*SR)]*np.exp(-t(1.1)/.3),.5)),.16,.003,.3)
w=al(S2+'loop_water_02.ogg');met=al(RT+'Silverware 4.wav')
for i in range(3):x=w[int((1+i*2.3)*SR):][:int(.42*SR)]*np.sin(np.pi*t(.42)/.42)**.8;yaz(f'karis{i+1}',mix(.45,(0,x/abs(x).max(),1),(.12+i*.05,f(met,None,6000),.05 if i!=1 else .12)),.12,.02,.1)
for i,p in enumerate(['Plop - Sputter 1.wav','Plop - Sputter 2.wav','Plop - Sputter 4.wav']):yaz(f'yay{i+1}',mix(.5,(0,f(kirp(al(BP+p,0,.32)),90,5000),.8),(0,al(S2+f'wood_hit_0{i%2+1}.ogg'),.5)),.14,.003,.1)
# ---- kesme, tuz, maya ----
for i,(p,q)in enumerate([('Big Knife - Scrape 7.wav','chop.ogg'),('Big Knife - Scrape 6.wav','chop.ogg')]):yaz(f'kes{i+1}',mix(.55,(0,f(al(KN+p,.12,.36),None,8000)*np.linspace(.3,1,int(.24*SR)),.35),(.2,kirp(al(KR+q)),1)),.15)
tz=al(RT+'Shaking Box of Screws 1.wav') if 0 else f(al(IM+'footstep_snow_001.ogg'),2500)
yaz('tuz1',tz[:int(.3*SR)],.07,.01,.1);yaz('tuz2',f(al(IM+'footstep_snow_003.ogg'),2500)[:int(.3*SR)],.07,.01,.1)
yaz('maya1',mix(.6,(0,kirp(al(S1+'plop_02.ogg')),1),(.18,f(al(RT+'Silverware Ting 2.wav'),None,7000),.18)),.14)
# ---- dukkan ----
yaz('kapi1',f(al(S1+'bell_01.ogg',0,1.1),None,11000),.13,.003,.4);yaz('kapi2',f(al(S1+'bell_03.ogg',.05,1.2),None,11000),.13,.003,.4)
yaz('para1',kirp(al(RP+'item_coins_01.ogg')),.14);yaz('para2',kirp(al(RP+'item_coins_02.ogg')),.14)
yaz('kepenk1',mix(2.4,(0,al(L+'100-CC0-SFX/door_01.ogg',.2,1.1),.3),(.75,al(S1+'door_close_03.ogg'),1),(1.0,al(S1+'door_close_04.ogg'),.7),(1.15,f(al(S1+'bell_01.ogg'),None,11000),.35)),.17,.02,.3)
yaz('tikla1',kirp(al(S1+'wooden_03.ogg')),.1);yaz('tikla2',kirp(al(S2+'wood_04.ogg')),.1)
m=al(A+'4-186938-A',0,2.8);m=np.concatenate([m,m[::-1]]);r=np.interp(t(3.4),[0,.8,1.8,3.4],[.8,1.1,1.3,1.45]);y=np.interp(np.cumsum(r)%(len(m)-2),np.arange(len(m)),m)*np.interp(t(3.4),[0,.25,1.5,3.4],[0,1,.7,0])
kr=al(A+'1-17124-A',.07,.36);yaz('motor1',mix(3.4,(0,f(y,None,5000),.8),(.95,kr,.22),(1.32,kr,.2),(.2,al(S2+'glass_05.ogg'),.05),(1.1,al(S2+'glass_02.ogg'),.05)),.17,.05,.5)
yaz('olmadi1',al(A+'5-194899-D',3.62,4.4,.95),.12,.02,.15);yaz('olmadi2',al(A+'5-194899-A',3.35,4.05,.9),.12,.02,.15)
yaz('hazir1',f(al(S1+'bell_02.ogg'),None,10000),.11,.002,.15);yaz('hazir2',f(al(IM+'impactBell_heavy_003.ogg'),None,9000),.1,.002,.25)
# ---- yeni: adim, icim, firin, ruzgar, gok gurultusu ----
for i in range(3):yaz(f'adim{i+1}',kirp(al(IM+f'footstep_wood_00{i}.ogg')),.1)
for i in range(2):yaz(f'karda{i+1}',kirp(al(IM+f'footstep_snow_00{i*2}.ogg')),.1)
yaz('firin1',mix(.9,(0,al(RT+'Metal Lid 6.wav',0,.5),.7),(.06,al(S1+'microwave_door_open.ogg',.18),.5)),.15);yaz('buz1',mix(.5,(0,al(IM+'impactGlass_light_002.ogg'),.5),(.05,f(al(IM+'footstep_snow_002.ogg'),900),1)),.13)
yaz('gok1',f(al(A+'4-161519-A',.85,4.9),30,3000),.2,.1,1.2)
rz=f(temiz(al(A+'5-179496-A'),.4),70,4500);dongu('ruzgar',rz,4.2,.7,.12);dongu('ates',f(al(A+'3-158476-A'),60),4.2,.7,.07)
