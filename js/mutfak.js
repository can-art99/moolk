/* ============ MUTFAK: sütlaç, salep, dondurma ve tulum peyniri ============
   Tek ocak, her tarifte başka kap: önce süt, sonra malzemeler sırayla, en son elin işi. Sütlaç taş fırında kızarır, tulum üç gün asılı bekler. */
const TARIFLER=()=>Object.keys(TARIF).filter(sah);
const tarif=()=>{const m=G.s.mut,l=TARIFLER();if(!l.includes(m.tar)){m.tar=l[0]||'sutlac';m.pot=bosPot()}return TARIF[m.tar]};
const mSut=t=>t.sut==='inek'?G.s.kasa:G.s.cins[t.sut];
const porsiyon=()=>tarif().cik+(G.s.mut.tar==='tulum'?0:yukD('ocak'));
const potHazir=()=>{const t=tarif(),p=G.s.mut.pot;return p.sut>=t.n&&p.kat>=t.kat.length};
const MAL_AD={pirinc:'Pirinç',seker:'Şeker',salepT:'Salep',tarcin:'Tarçın',peynirM:'Peynir mayası',tuz:'Tuz'};
const KUTU_AD=t=>[{inek:'Süt',keci:'Keçi sütü',koyun:'Koyun sütü'}[t.sut],...t.kat.map(k=>MAL_AD[k])];
const mRet=m=>{bildir(m);Ses.cal('olmadi',.4);return false};
function potKoy(i){ // 0 süt, 1 ve 2 malzeme
 const s=G.s,t=tarif(),p=s.mut.pot,u=s.mut.tar;
 if(i===0){
  if(p.sut>=t.n)return mRet('Sütü tamam, sıra malzemede');
  if(!p.sut){if(u==='sutlac'&&!s.mut.firin.includes(null))return mRet('Fırın dolu, önce pişeni al');if(u==='tulum'&&!s.mut.mahzen.includes(null))return mRet('Kancalar dolu, tulumlar olgunlaşsın');
   if(u!=='sutlac'&&u!=='tulum'&&s.raf[u].length>=rafMax(u))return mRet('Vitrinde '+ad2(u)+' için yer yok')}
  if(mSut(t)<1)return mRet(t.sut==='inek'?'Kasada süt yok, kazandan doldur':CINS[t.sut]+' kalmadı, ağıldan sağ');
  if(t.sut==='inek')s.kasa--;else s.cins[t.sut]--;p.sut++;Ses.cal('dok');return true}
 if(p.sut<t.n)return mRet('Önce sütünü koy: '+p.sut+'/'+t.n);
 if(i-1!==p.kat)return i-1<p.kat?false:mRet('Önce '+MAL_AD[t.kat[p.kat]].toLocaleLowerCase('tr'));
 p.kat++;Ses.cal(t.kat[i-1]==='peynirM'?'maya':'tuz');return true;
}
function potCalis(m){
 const s=G.s,t=tarif(),p=s.mut.pot;if(!potHazir()||m<=0)return false;p.kar+=m/t.yol;if(m>3)Ses.cal(t.is==='karis'?'karis':t.is==='dov'?'buz':'yay',t.is==='karis'?.28:.26);
 if(p.kar<1)return false;const u=s.mut.tar,n=porsiyon();s.mut.pot=bosPot();
 if(u==='sutlac'){const i=s.mut.firin.indexOf(null);s.mut.firin[i]={u,n,t:0};Ses.cal('firin');bildir('Güveçler fırında, kızarınca al')}
 else if(u==='tulum'){s.mut.mahzen[s.mut.mahzen.indexOf(null)]={gun:s.gun,k:1};Ses.cal('tahta');bildir('Tulum asıldı, üç gün sonra hazır')}
 else{const k=Math.min(n,rafMax(u)-s.raf[u].length);for(let j=0;j<k;j++)s.raf[u].push(1);G.yeniRaf={u,sn:G.sn};Ses.cal('hazir');bildir(k+' '+BIRIM[u]+' '+ad2(u)+' vitrinde');if(u==='dondurma')say('dondurma',k)}
 return u;
}
function firinAdim(dt){
 for(const q of G.s.mut.firin)if(q){const o=q.t;q.t=Math.min(2,q.t+dt/(q.t<1?AYAR.firin.pisme:AYAR.firin.yanma/tempo().yanma));if(o<1&&q.t>=1){Ses.cal('hazir');bildir('Sütlaç kızardı, fırından al')}if(o<1.6&&q.t>=1.6)bildir('Sütlaç yanıyor!');if(o<2&&q.t>=2)Ses.cal('tas')}
}
function firinAl(){
 const s=G.s,i=s.mut.firin.reduce((a,q,i)=>q&&(a<0||q.t>s.mut.firin[a].t)?i:a,-1),q=s.mut.firin[i];if(!q)return bildir('Fırın boş, sütlacı önce tencerede karıştır');
 if(q.t<1){Ses.cal('tikla');return bildir('Üstü daha kızarmadı')}const yer_=rafMax('sutlac')-s.raf.sutlac.length;if(yer_<1)return mRet('Vitrinde sütlaca yer yok');
 const k=q.t<1.6?1:lerp(1,.35,(q.t-1.6)/.4),n=Math.min(q.n,yer_);for(let j=0;j<n;j++)s.raf.sutlac.push(k);q.n-=n;if(q.n<=0)s.mut.firin[i]=null;Ses.cal('firin');G.yeniRaf={u:'sutlac',sn:G.sn};say('sutlac',n);bildir(k>=1?n+' kâse sütlaç vitrinde':'Biraz yanmış, ucuza gider');
 const[x,y]=L.mFir;for(let j=0;j<n;j++)ucur(x-30+j*20,y-30,sekmeX('dukkan'),AL+40,(a,b,z)=>sutlacP(a,b,lerp(.7,.35,z)),{sure:.45,gec:j*.07});return true;
}
function mahzenAdim(){const s=G.s;s.mut.mahzen=s.mut.mahzen.map(q=>{if(!q||s.gun-q.gun<AYAR.tulum.gun||s.raf.tulum.length>=rafMax('tulum'))return q;s.raf.tulum.push({kg:AYAR.tulum.kg,k:q.k});return null})}
/* ---- çizim ---- */
function mutfakYer(f){
 const kh=f(100,124);L.mKh=kh;L.mKy=AL-kh-12;L.mTy=L.mKy-f(62,72);L.mTh=f(54,62);L.mY=L.mTy-f(20,28);L.ms=f(1.12,1.5);L.mUst=L.mY-f(66,84);
 L.mRaf=SK+f(176,232);L.mFir=[444,L.mRaf,f(.98,1.12)];L.mKan=i=>[52+i*66,SK+f(44,58)];
 L.mKutu=i=>[16+i*190,L.mKy,180,kh];
}
const mTarK=()=>{const l=TARIFLER(),w=(560-(l.length-1)*8)/Math.max(2,l.length);return l.map((u,i)=>[[16+i*(w+8),L.mTy,w,L.mTh],u])};
const mPotAgiz=()=>L.mY-({karis:149,dov:164,bas:142}[tarif().is])*L.ms;
function mutfakArka(){
 lambri(0,SK,W,L.mUst+4,'#c9d3c0','#dfe5d6','#8ea083');kalipDesen(0,SK+30,W,L.mUst-10,104);
 // tulumların askısı
 const[x0,ky]=L.mKan(0);boya(kutu(14,ky-12,196,13,6),'#b98a56',{d:4,k:'#5d3a20'});for(let i=0;i<3;i++)boya(elips(L.mKan(i)[0],ky,5,5),'#8099a7',{g:0,w:1.8});
 // fırının oturduğu taş raf
 boya(kutu(300,L.mRaf-2,W-290,20,5),'#b9a582',{d:5,k:'#7a6a52'});for(const x of[322,560])boya(kutu(x-9,L.mRaf+18,18,L.mUst-L.mRaf-18,3),'#cdbd9e',{d:4,k:'#7a6a52'});
 yer(L.mFir[0],L.mRaf,L.mFir[2],tasFirin);
 emaye(0,L.mUst,W,AL-L.mUst);dudak(L.mUst-8,18);
 // ocak demiri
 boya(elips(296,L.mY+2,158*L.ms*.86,20),'#4a4240',{d:4});boya(elips(296,L.mY,136*L.ms*.86,14),'#2e2a2c',{g:0,w:2});
}
function mAlev(x,y,s){const n=az?0:G.sn;for(let i=-3;i<4;i++){const h=20+Math.sin(n*9+i*2)*5,X=x+i*26*s;b_(`M${X-9},${y+4}C${X-11},${y-h*.4} ${X-3},${y-h*.5} ${X},${y-h}C${X+4},${y-h*.5} ${X+11},${y-h*.4} ${X+9},${y+4}Z`,'#e08a3a',{g:0,w:1.6,r:'#8a3a1c'});E(X,y-2,4,7,'#f3d27a')}}
function mutfak(){
 const s=G.s,m=s.mut,t=tarif(),p=m.pot,ks=L.ms,X=296,Y0=L.mY,n=G.sn,hz=potHazir(),u=m.tar;arka('mutfak',mutfakArka);
 // tulumlar
 for(let i=0;i<3;i++){const[x,y]=L.mKan(i),q=m.mahzen[i];if(!q)continue;const k=Math.min(.86,(L.mRaf-y-40)/112);sp('asili',x,y,k,[-50,-6,100,122],asiliTulum,{a:az?0:Math.sin(n*1.1+i*2)*.02});const kal=AYAR.tulum.gun-(s.gun-q.gun);kagit(x-31,y+118*k,62,25,8,'#f0e3c2');Y(kal>0?kal+' gün':'hazır',x,y+118*k+13,15.5,INK)}
 if(sah('tulum')&&!m.mahzen.some(Boolean)){const[x,y]=L.mKan(1);tip('Tulumlar burada bekler',x+30,y+34,16)}
 // fırın
 {const[x,y,k]=L.mFir,dolu=m.firin.filter(Boolean);g.save();g.beginPath();g.rect(x-74*k,y-90*k,148*k,88*k);g.clip();const v=dolu.length?.85:.3;const q=g.createRadialGradient(x,y-10,4,x,y-20,84*k);q.addColorStop(0,`rgba(240,150,60,${v+(az?0:Math.sin(n*6)*.06)})`);q.addColorStop(1,'rgba(240,120,40,0)');g.fillStyle=q;g.fillRect(x-90*k,y-110*k,180*k,110*k);
  if(!dolu.length)for(let i=-1;i<2;i++)b_(`M${x+i*22-12},${y-6}l24,0l-3,-9l-18,0Z`,'#7f5a2a',{g:0,w:1.6});
  dolu.forEach((q,j)=>{const N=Math.min(3,q.n),kk=q.t<1?q.t*.9:.9+(q.t-1);for(let i=0;i<N;i++){const a=x+(i-(N-1)/2)*42*k,b=y-(j?34:5)*k,c=Math.round(kk*8)/8;sp('sutlacK'+c,a,b,(j?.42:.5)*k,[-52,-56,106,66],()=>sutlac(0,0,1,{k:c}))}});g.restore();
  if(dolu.length){const q=dolu.reduce((a,b)=>b.t>a.t?b:a);saatci(x+88*k,y-128*k,22,q.t<1?q.t:1,q.t>=1&&q.t<1.6);if(q.t>=1.6){boya(elips(x+88*k,y-128*k,22,22),'#a7251f',{g:0,w:2.4});Y('!',x+88*k,y-127*k,28,'#faf8f1')}if(q.t>=1){for(let i=0;i<2;i++)bugu(x-20+i*30,y-100*k,.8,q.t>=1.6?.9:.5);ipucu(q.t>=1.6?'Yanıyor, hemen al!':'Kızardı! Fırına dokun',x-40,y+36,18)}}}
 // ocaktaki kap
 const aY=mPotAgiz(),el_=d?.ne==='mPot'?d:null;
 yerGolge(X+6,Y0+4,120*ks,12*ks);
 if(t.is==='karis'){sp('tencere',X,Y0,ks,[-164,-184,328,192],tencere);const dl=p.sut/t.n;if(p.sut)yer(X,Y0,ks,()=>{const q=elips(0,-149,113,22);g.save();g.clip(q);const c=u==='salep'?mix('#faf8f1','#f1dcb4',p.kar):mix('#faf8f1','#f7e8bf',p.kar);E(0,-149+lerp(15,2,dl),112,21,c);
   const a=p.kar*14;for(let i=0;i<4;i++)cizgi(`M${Math.cos(a+i*1.57)*70},${-147+Math.sin(a+i*1.57)*12}q${20*Math.cos(a+i)},${-6} ${36*Math.cos(a+i*1.57+1)},${4*Math.sin(a+i)}`,2.4,mix(c,'#b39a68',.4));sd=5;if(p.kat>0&&u==='sutlac')for(let i=0;i<26;i++)E(-90+sr()*180,-160+sr()*24,3.6,1.7,'#fffdf7');if(p.kat>0&&u==='salep')for(let i=0;i<22;i++)E(-90+sr()*180,-160+sr()*24,1.8,1.3,'#d9b98a');if(p.kat>1&&u==='salep')for(let i=0;i<34;i++)E(-90+sr()*180,-160+sr()*24,1.9,1.3,'#9a5a2a');if(p.kar>.3&&!az)for(let i=0;i<6;i++){const z=(n*1.3+i*.4)%1;g.globalAlpha=1-z;kontur(elips(Math.sin(i*2.4)*84,-148+Math.cos(i*3)*9,3+z*8,2+z*4),1.5,'#b39a68');g.globalAlpha=1}g.restore();kontur(q,2)});
  if(p.sut){const kx=el_?cl(el_.x,X-86*ks,X+86*ks):X+64*ks,kyy=el_?aY+cl((el_.y-aY)*.14,-12,14):aY+4;g.save();g.beginPath();g.rect(0,0,W,aY+15*ks);g.clip();sp('uKasik',kx,kyy+12,Math.min(1.1,ks*.86),[-30,-216,60,226],uzunKasik,{a:(kx-X)/480+(el_?0:.18)});g.restore()}
  if(p.kar>.15&&!az)for(const[a,f]of[[-60,0],[30,1.7]])bugu(X+a*ks,aY-40-((n*.4+f)%1)*24,1,Math.sin(((n*.4+f)%1)*Math.PI)*.6)}
 if(t.is==='karis')mAlev(X,Y0+15,ks*.95);
 if(t.is==='dov'){sp('buzFici',X,Y0,ks,[-126,-188,252,198],buzFici);const ky=el_?cl(el_.y,aY-120*ks,aY+4):aY-20*ks,dl=p.sut/t.n;
  if(p.sut)yer(X,aY,ks,()=>{const q=elips(0,0,54,11);g.save();g.clip(q);E(0,lerp(9,1,dl),53,11,'#fdf8e8');sd=7;if(p.kat>0)for(let i=0;i<16;i++)E(-44+sr()*88,-7+sr()*13,2,1.4,'#fffefa');if(p.kat>1)for(let i=0;i<18;i++)E(-44+sr()*88,-7+sr()*13,1.6,1.2,'#d9c49a');g.restore();kontur(q,1.9)});
  if(hz){const v=cl(p.kar*1.6),h=Math.max(8,(aY-ky))*v,w=lerp(22,46,p.kar)*ks;b_(`M${X-w-8},${aY+3}C${X-w},${aY-h*.3} ${X-12*ks},${aY-h*.5} ${X-13*ks},${aY-h}H${X+13*ks}C${X+12*ks},${aY-h*.5} ${X+w},${aY-h*.3} ${X+w+8},${aY+3}Q${X},${aY+13*ks} ${X-w-8},${aY+3}Z`,'#fdf8e8',{d:7,k:'#a08c74'});cizgi(`M${X-6},${aY-h*.8}q-3,${h*.4} -10,${h*.7}`,1.8,'#d5c7a6')}
  if(p.sut){sp('demirKol',X,ky+4,Math.min(1.1,ks*.8),[-26,-246,52,256],demirKol,{a:.04})}}
 if(t.is==='bas'){sp('acikTulum',X,Y0,ks,[-120,-164,240,172],acikTulum);const dl=p.sut/t.n;if(p.sut)yer(X,aY,ks,()=>{const q=elips(0,0,60,11);g.save();g.clip(q);E(0,lerp(9,0,dl),59,11,p.kat?'#f8f1dc':SUT);sd=3;if(p.kat)for(let i=0;i<20;i++)boya(elips(-50+sr()*100,-8+sr()*15,5,3.2),'#fffdf3',{g:0,w:1,r:'#cdbf9c'});g.restore();kontur(q,1.9)});
  if(hz){const ky=el_?cl(aY+(el_.y-el_.by)*.4,aY-30*ks,aY+22*ks):aY-24*ks;g.save();g.beginPath();g.rect(0,0,W,aY+9*ks);g.clip();sp('tokmak',X,ky+6,ks*.92,[-46,-170,92,176],tokmak);g.restore()}}
 // ilerleme
 if(p.sut){const x=X+168*Math.min(1.25,ks),h=150*Math.min(1.2,ks),y=Y0-h-16,q=kutu(x,y,18,h,9),v=hz?p.kar:(p.sut+p.kat)/(t.n+t.kat.length)*.999;g.fillStyle='#c7d5dc';g.fill(q);g.save();g.clip(q);R(x,y+h*(1-cl(v)),18,h,0,hz?'#5b7c3f':'#d6a23a');g.restore();kontur(q,1.9)}
 ipucu(mYonerge(),L.t>.5?200:156,lerp(L.mRaf+20,aY,.32),20);
 // tarifler
 mTarK().forEach(([k,q])=>{const on=q===u,[x,y,w,h]=k;boya(kutu(x,y,w,h,14),on?'#faf8f1':'#7f332b',{d:4,w:2.3});g.save();if(!on)g.globalAlpha=.75;urunP(q,x+25,y+h-9,{sutlac:.4,salep:.33,dondurma:.34,tulum:.26}[q],2);g.restore();sigdir(TARIF[q].ad,x+48,y+h/2+3,20,w-54,on?INK:'#f0e3c2','left');if(s.raf[q].length){boya(elips(x+w-10,y+4,12,12),'#d6a23a',{g:0,w:1.8});Y(s.raf[q].length+'',x+w-10,y+4,16,INK)}});
 // malzemeler
 const ad=KUTU_AD(t);for(let i=0;i<3;i++){const[x,y,w,h]=L.mKutu(i),ne=i?t.kat[i-1]:'sut_'+t.sut,bit=i?p.kat>=i:p.sut>=t.n,sira=i?p.sut>=t.n&&p.kat===i-1:p.sut<t.n;g.save();if(bit)g.globalAlpha=.55;sp('mk'+ne+Math.round(h),x,y,1,[-4,-22,w+12,h+34],()=>kap2(0,0,w,h,ad[i],kutuIc[ne]));g.restore();if(bit)onay(x+w-20,y+18,13);else if(sira){const q=kutu(x-1,y+1,w+2,h-4,22);kontur(q,5,'#dfd179');kontur(q,2.2,R_.yonca)}
  if(!i){const v=mSut(t);boya(elips(x+19,y+18,15,15),v?'#faf8f1':'#e8b0a4',{g:0,w:2});Y(v+'',x+19,y+18,18,INK)}}
 if(!d&&ders('mut_'+u)){const v=[X,aY+4],k=i=>{const q=L.mKutu(i);return[q[0]+90,q[1]+36]};if(p.sut<t.n){if(mSut(t))el([k(0),v],1.3)}else if(p.kat<t.kat.length)el([k(p.kat+1),v],1.3);else if(t.is==='karis')el([[X-70,v[1]],[X+70,v[1]],[X-70,v[1]]],1.3);else if(t.is==='dov')el([[X,v[1]],[X,v[1]-110],[X,v[1]]],1.1);else el([[X,v[1]-70],[X,v[1]+10]],.9)}
}
function mYonerge(){
 const t=tarif(),p=G.s.mut.pot,ad=KUTU_AD(t);if(p.sut<t.n)return !p.sut&&!mSut(t)?(t.sut==='inek'?'Kasada süt yok, kazandan doldur':CINS[t.sut]+' yok, ağıldan sağ'):ad[0]+' koy: '+p.sut+'/'+t.n;
 if(p.kat<t.kat.length)return ad[p.kat+1]+' ekle';return{karis:p.kar<.5?'Dibi tutmasın, karıştır':'Koyulaşıyor, devam',dov:p.kar<.5?'Kolu yukarı aşağı çek, döv':'Uzuyor! Biraz daha',bas:'Tokmakla aşağı bas, sıkışsın'}[t.is];
}
/* ---- dokunma ---- */
function mutfakBas(p,n){
 const m=G.s.mut;for(const[k,u]of mTarK())if(icinde(p,...k)){if(u===m.tar)return;if(m.pot.sut){mRet('Önce ocaktakini bitir');return}m.tar=u;m.pot=bosPot();Ses.cal('tikla');return}
 for(let i=0;i<3;i++)if(icinde(p,...L.mKutu(i))){n.ne='mKutu';n.i=i;n.kut=i?tarif().kat[i-1]:'sut_'+tarif().sut;return}
 if(p.x>L.mFir[0]-128*L.mFir[2]&&p.y<L.mRaf+24&&p.y>L.mRaf-160*L.mFir[2]){firinAl();return}
 if(Math.abs(p.x-296)<190*L.ms&&p.y>mPotAgiz()-130&&p.y<L.mTy-4){if(potHazir()){n.ne='mPot';return}bildir(mYonerge())}
}
function mKutuBirak(k,p,tik){if(!tik&&!(Math.abs(p.x-296)<200*L.ms&&p.y<L.mTy&&p.y>mPotAgiz()-120))return;if(potKoy(k.i))damla(296,mPotAgiz(),9,k.i?'#f0e3c2':'#faf8f1')}
function mPotTasi(p,dy,m){const t=tarif(),u=potCalis(t.is==='karis'?m:t.is==='dov'?Math.abs(dy):Math.max(0,dy));if(!u)return;ogren('mut_'+u);d=null;damla(296,mPotAgiz(),16,'#fbf3da');
 if(u==='salep'||u==='dondurma')for(let i=0;i<3;i++)ucur(296-30+i*30,mPotAgiz(),sekmeX('dukkan'),AL+40,(a,b,q)=>urunP(u,a,b,lerp(.7,.34,q)),{sure:.45,gec:i*.08});
 else if(u==='sutlac')ucur(296,mPotAgiz(),L.mFir[0],L.mRaf-10,(a,b)=>sutlacP(a,b,.6),{sure:.45});else{const i=G.s.mut.mahzen.findLastIndex?.(Boolean)??0,[x,y]=L.mKan(Math.max(0,i));ucur(296,mPotAgiz(),x,y,(a,b,q)=>sp('asili',a,b,lerp(1,.7,q),[-50,-6,100,122],asiliTulum),{sure:.5})}}
