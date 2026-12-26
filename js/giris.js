/* ============ GİRDİ: dokunma ve sürükleme ============ */
let d=null; // eldeki iş
const icinde=(p,x,y,w,h)=>p.x>=x&&p.x<=x+w&&p.y>=y&&p.y<=y+h;
const yerel=e=>{const r=cv.getBoundingClientRect();return{x:((e.clientX-r.left)*innerWidth/(r.width||innerWidth)-ox)/S,y:((e.clientY-r.top)*innerHeight/(r.height||innerHeight)-oy)/S}};
const tahtada=p=>icinde(p,L.tahta[0]-6,L.tahta[1]-10,L.tahta[2]+20,L.tahta[3]+16);
const kapUstu=p=>Math.abs(p.x-L.vx)<74*L.vs&&p.y>L.vy-128*L.vs&&p.y<L.vy+34;
const ogren=k=>{const o=G.s.ders;o[k]=(o[k]||0)+1};
const kayitla=()=>yazK(KAYIT_AYAR,G.ayar);
function git(gor){if(G.gor===gor)return;const l=sekmeler(),a=l.indexOf(gor==='sagim'?'ahir':gor),b=l.indexOf(G.gor==='sagim'?'ahir':G.gor);G.sohbet=null;G.yon=a>=b?1:-1;G.gor=gor;G.kayma=1;G.par=[];G.yazi=[];d=null;SAG.basili=0;SAG.el=[0,0];SAG.akis=[0,0]}

/* Sağımda iki parmak birlikte çalışabilir: her parmak kendi memesini çeker. */
const parmaklar=new Map();
function cek(i,x,y){
 const q=G.s.inek[G.inekNo];if(!q||q.dol>=1||q.kal<=0){if(q?.dol>=1)Ses.cal('tikla',.3);return}
 // Sırayla çekmek tam verir, hep aynı memeyi çekmek yarım.
 const v=Math.min((SAG.son===i?.5:1)/AYAR.gugum.cekis,q.kal,1-q.dol);SAG.son=i;SAG.akis[i]=.34;q.dol+=v;q.kal-=v;Ses.cal(q.dol>.5?'fisd':'fis',0,.94+q.dol*.16);
 const D=AL-1142;damla(i?336:258,D+936,4,'#faf8f1',.6);
 if(q.dol>=.999){q.dol=1;ogren('sagim');say('sag');Ses.cal('hazir');damla(296,D+930,16);if(Math.random()<.6)Ses.moo(q.ir,0,.25)}
}
function sagimBas(p,id){
 if(icinde(p,...L.kendi)){Ses.cal('tikla');git('ahir');return}
 if(L.gotur&&icinde(p,...L.gotur)){const cn=cinsi(G.s.inek[G.inekNo]?.ir);if(gugumGonder(G.inekNo)){ogren('gonder');git(cn?(mutfakVar()?'mutfak':'ahir'):'kazan')}return}
 const i=p.x<W/2?0:1;parmaklar.set(id,{i,y:p.y,t:0});SAG.basili=1;
}
function sagimTasi(p,id){const q=parmaklar.get(id);if(!q)return;const v=(p.y-q.y)/88;if(v<0){q.y=p.y;q.cekti=0;SAG.el[q.i]=0;return}SAG.el[q.i]=cl(v);if(v>=.62&&!q.cekti){q.cekti=1;cek(q.i)}if(v>1)q.y=p.y-88}
function sagimBirak(id,iptal){const q=parmaklar.get(id);if(!q)return;parmaklar.delete(id);if(!parmaklar.size)SAG.basili=0;if(!q.cekti&&!iptal&&SAG.el[q.i]<.62){SAG.el[q.i]=.8;cek(q.i)}SAG.geri=1}
function sagimAdim(dt){for(const i of[0,1]){SAG.akis[i]=Math.max(0,SAG.akis[i]-dt);if(![...parmaklar.values()].some(q=>q.i===i))SAG.el[i]=Math.max(0,SAG.el[i]-dt*5)}}

function bas(p,id){
 if(G.panel){const b=panelDugme();if(G.panel==='olay'&&!icinde(p,...b.tamam))return;for(const k in b)if(icinde(p,...b[k])){Ses.cal('tikla');panelIs(k);return}return}
 if(G.ekran==='giris'){const b=girisDugme();
  if(icinde(p,...b.ana)){Ses.cal('tikla');G.var?basla():bastan();Ses.moo('',0,.12)}
  else if(icinde(p,...b.test)){Ses.cal('tikla');testGunu();Ses.moo('',0,.12)}
  else if(b.bastan&&icinde(p,...b.bastan)){Ses.cal('tikla');G.panel='sor'}
  else for(const k of['ayar','basari'])if(icinde(p,...b[k])){Ses.cal('tikla');panelIs(k)}return}
 if(G.ekran==='aksam'){
  if(G.sn-(G.aksamSn||0)<.7)return;
  for(const[k,q]of L.kart||[])if(icinde(p,...k)){if(satinAl(q)){yaz(q.ad+' senin!',k[0]+k[2]/2,k[1]+k[3]/2,'#f0e3c2');damla(k[0]+k[2]/2,k[1]+k[3]/2,16,'#f0e3c2')}return}
  if(L.kartOk&&icinde(p,...L.kartOk)){Ses.cal('tikla');G.kartS++;return}
  if(L.sepetA&&icinde(p,...L.sepetA)){Ses.cal('tikla');panelIs('ozel');return}
  if(L.defter&&icinde(p,...L.defter)){Ses.cal('tikla');panelIs('basari');return}
  if(L.yukB&&icinde(p,...L.yukB)){Ses.cal('tikla');G.sayfa=0;G.panel='yukselt';return}
  if(L.sabah&&icinde(p,...L.sabah))yeniGun();return}
 if(G.ekran!=='oyun')return;
 if(icinde(p,...L.mola)){Ses.cal('tikla');G.panel='mola';d=null;sakla();return}
 if(p.y>AL-(G.gor==='sagim'?4:12)){const l=sekmeler(),k=l[cl(Math.floor(p.x/(W/l.length)),0,l.length-1)];if(G.gor!==k){Ses.cal('tikla');git(k)}return}
 if(G.gor==='sagim'){sagimBas(p,id);return}
 if(d)return;
 const n={id,bx:p.x,by:p.y,x:p.x,y:p.y,ne:null};({ahir:ahirBas,kazan:kazanBas,tezgah:tezgahBas,mutfak:mutfakBas,dukkan:dukkanBas})[G.gor](p,n);if(n.ne)d=n;
}
function panelIs(k){
 donuk=null;
 if(k==='devam'||k==='hayir'||k==='tamam'){G.panel=G.onceki;G.onceki=null}
 else if(k==='kabul'||k==='olmaz'){teklifAl(k==='kabul');G.panel=null}
 else if(k.startsWith('o_'))ozelKoy(+k.slice(2));
 else if(k==='ayar'||k==='basari'||k==='ozel'){G.onceki=G.panel;G.panel=k;if(k==='basari')G.sayfa=Math.max(0,BASARI.findIndex(q=>G.s.bas[q.id]&&!G.s.odul[q.id]))/7|0}
 else if(k==='once'||k==='sonra')G.sayfa=cl(G.sayfa+(k==='sonra'?1:-1),0,(G.panel==='yukselt'?Math.ceil(YUK.length/6):basSayfa())-1);
 else if(k.startsWith('a_')){const q=k.slice(2);if(q==='titre'&&!Titret.var())return;G.ayar[q]=G.ayar[q]?0:1;kayitla();Ses.duzey();if(q==='titre')Titret.ver('tamam')}
 else if(k.startsWith('y_')){const q=YUK.find(z=>z.id===k.slice(2));if(yukselt(q))G.parla={id:q.id,sn:G.sn}}
 else if(k.startsWith('b_')){const q=BASARI.find(z=>z.id===k.slice(2));if(odulAl(q))G.parla={id:q.id,sn:G.sn}}
 else if(k==='cik'){if(G.test)testtenCik();else{sakla();G.ekran='giris';G.panel=null}Ses.buharSesi(0)}
 else if(k==='evet')bastan();
}
function ahirBas(p,n){
 const s=G.s;if(agilVar()&&icinde(p,...L.ahirS)){G.ahirS=1-G.ahirS;Ses.cal('tikla');G.yon=G.ahirS?1:-1;G.kayma=1;if(G.ahirS&&s.inek.some(q=>cinsi(q.ir)))Ses.moo(pick(s.inek.filter(q=>!AHIR[0].includes(q.ir))).ir,1,.2);return}
 for(let i=0;i<3;i++){const y=L.by(i),j=ahirNo(i),q=s.inek[j];
  if(q&&kacakMi(j)){if(p.y>y-L.bh+30&&p.y<y+46){canCal();return}continue}
  if(q){if(Math.abs(p.x-L.gx)<66&&p.y>y-150*L.gs&&p.y<y+48){n.ne='gonder';n.i=j;n.y0=y;n.dol=q.dol;return}
   if(p.x<L.gx-70&&p.y>y-L.bh+30&&p.y<y+46){if(q.dol>=1){bildir('Güğüm dolu, önce '+(cinsi(q.ir)?'mutfağa':'kazana')+' götür');Ses.cal('olmadi',.5)}else if(q.kal<=0){bildir(INEK_AD[q.ir]+' bugünlük sütünü verdi');Ses.moo(q.ir,2)}else{Ses.cal('tikla');G.inekNo=j;SAG.son=-1;git('sagim')}return}}
  else{const z=ahirAlim(i);if(z&&satinAlinir(z)&&icinde(p,...satinYer(i))){if(satinAl(z)){bildir(INEK_AD[z.inek]+' eve geldi');damla(L.ix,y-100,18,'#f0e3c2')}else bildir('Bunun için '+z.bedel+' ₺ gerek');return}}}
}
function kazanBas(p,n){
 const s=G.s;
 for(let i=s.gugum.length-1;i>=0;i--){const[x,y]=L.gug[i];if(Math.abs(p.x-x)<62&&p.y>y-156&&p.y<y+16){n.ne='gugum';n.i=i;n.dol=s.gugum[i];return}}
 if(p.y>L.sy-14){n.ne='doldur';doldurUst(p);return}
 if(p.y>L.agizY-190&&p.y<L.T1&&s.kazan.sut>0){n.ne='kepce';n.yol=0}
}
function doldurUst(p){if(p.y<L.sy-30)return;const k=G.s.kazan;if(!k.hazir||!k.sut){if(k.sut&&!d)bildir('Önce süt kaynasın');return}L.sx.forEach((x,i)=>{if(Math.abs(p.x-x)<44&&!G.sis[i]&&siseDoldur(i)&&!G.s.kazan.sut)ogren('doldur')})}
function dokAnim(i,x,y){const v=G.s.gugum[i];if(!kazanaDok(i))return;ogren('dok');const X=170,Y0=L.agizY-34;
 G.ucan.push({x,y,X,Y:Y0,t:0,sure:.9,yay:0,gor:'kazan',f:(a,b,t)=>{const e=cl(t*3),q=lerp(x,X,e),z=lerp(y,Y0,e),r=cl((t-.25)*4)*2;if(t>.4&&t<.95){cizgi(`M${X+46},${Y0-12}Q${X+76},${Y0} ${X+80},${L.agizY+8}`,17);cizgi(`M${X+46},${Y0-12}Q${X+76},${Y0} ${X+80},${L.agizY+10}`,12,SUT)}gugumP(q,z+40,.9,v*cl((1-t)*1.8),{a:r,al:cl((1-t)*8)})}});damla(250,L.agizY,8)}
function tezgahBas(p,n){
 const s=G.s,t=s.tez;
 if(t&&icinde(p,...L.bitti)){tezBitir();return}
 if(t&&icinde(p,...L.geri)){geriAl();return}
 if(L.bekle&&icinde(p,...L.bekle[0])){const q=L.bekle[1];if(satinAl(q))bildir(q.ad+' açıldı');else bildir('Bunun için '+q.bedel+' ₺ gerek');return}
 if(icinde(p,...L.kasa)){if(!s.kasa){bildir('Kasada süt yok, kazandan doldur');return}n.ne='sut';return}
 const K=KUTULAR();for(let i=0;i<K.length;i++)if(K[i]&&icinde(p,...L.kap(i))){n.ne='kutu';n.i=i;n.kut=K[i].ne;return}
 if(t?.kap&&t.sut&&kapUstu(p))n.ne='karis';
}
function tezBitir(){
 const t=G.s.tez,yer_=t&&!t.kap?t.sise.map((q,i)=>q?tahtaSise(i,t.sise.length):null).filter(Boolean):0,r=bitti();if(!r)return;
 if(r.ne==='sut'){ogren('kapak');yer_.slice(0,r.n).forEach(([x,y,k],i)=>ucur(x,y,sekmeX('dukkan'),AL+40,(a,b,q)=>siseP(a,b,k*lerp(1,.4,q)),{sure:.42,gec:i*.06}));bildir(r.n>1?'Şişeler dükkân rafında':'Şişe dükkân rafında')}
 else{ogren({yogurt:'comlek',peynir:'kalip',kasar:'legen'}[r.ne]);const x=yuvaX(r.i);if(r.es>=0)ucur(L.vx,L.vy,yuvaX(r.es),L.rafY,(a,b,q)=>yuvaUrun(r.ne,a,b,q),{sure:.5,gec:.12});ucur(L.vx,L.vy,x,L.rafY,(a,b,q)=>yuvaUrun(r.ne,a,b,q),{sure:.4});
  bildir(r.dolu<1?'Kap tam dolmamıştı, küçük oldu':r.k>.9?({yogurt:'Kıvamında! Bugün tutar',peynir:'Kıvamında! Yarına hazır',kasar:'Kıvamında! İki güne hazır'})[r.ne]:r.tuz>1.5?'Oldu ama tuzu fazla kaçtı':r.ne!=='yogurt'&&r.tuz<.35?'Oldu ama tuzu az':'Oldu, biraz daha karıştırsan daha iyiydi')}
}
function kapKoyAnim(ad){if(kapKoy(ad))damla(L.vx,L.vy-10,6,'#faf8f1')}
function dukkanBas(p,n){
 const s=G.s;
 if(ikiRaf()&&icinde(p,...rafDug())){G.rafS=1-G.rafS;Ses.cal('tikla');return}
 if(s.evre==='sabah'){
  if(sah('araba')&&!s.arabaGitti){
   if(icinde(p,...L.yolla)){if(!s.siparis.some(kasaTam)){bildir('Önce bir kasayı tamamla');Ses.cal('olmadi')}else if(arabaGonder())damla(296,L.yw-30,14,'#d6cec4');return}
   if(icinde(p,...L.erken)){dukkanAc();return}
   for(let i=0;i<s.siparis.length;i++)if(icinde(p,...L.kk(i))&&s.siparis[i].s.some(z=>z.ok)){n.ne='kasa';n.i=i;return}
  }else if(icinde(p,...L.ac)){dukkanAc();return}
  const u=rafTut(p);if(u&&sah('araba')&&!s.arabaGitti){n.ne='raf';n.u=u}return}
 if(G.sohbet){for(const i of[0,1])if(icinde(p,...cevapK(i))){sohbetCevap(i);return}}
 else for(const m of s.must)if(m.soh!==undefined&&!m.sohB&&!m.cik&&m.gir>=1){const k=sohK(m);if(icinde(p,k[0]-6,k[1]-10,k[2]+12,k[3]+16)){sohbetAc(m);return}}
 if(s.ozelS&&icinde(p,...L.sepet)){Ses.cal('tikla');panelIs('ozel');return}
 for(const m of s.must)if(m.yokK&&yokMu(m)&&icinde(p,m.yokK[0]-8,m.yokK[1]-8,m.yokK[2]+16,m.yokK[3]+16)){yokDe(m);return}
 for(const m of s.must)if(!m.cik&&m.gir>=1&&m.balon&&icinde(p,...m.balon)){siparisTut(m);return}
 if(kesVar()&&yayVar())for(const i of[0,1])if(icinde(p,...L.mod[i])){G.mod=i?'yayik':'kes';Ses.cal('tikla');return}
 const u=rafTut(p);if(u){n.ne='raf';n.u=u;return}
 if(G.mod==='kes'&&kesVar()){
  if(s.terazi&&Math.abs(p.x-L.tx)<86&&p.y>L.kefe[1]-70&&p.y<AL-14){n.ne='dilim';n.kg=s.terazi.kg;n.u=s.terazi.u;return}
  if(s.raf[kesU()][0]&&icinde(p,...L.kt)){n.ne='bicak';n.kx=bicakX(p.x);n.in=0;Ses.cal('tikla')}
 }else if(G.mod==='yayik'&&yayVar()){
  for(const i of[0,1])if(icinde(p,...suKutu(i))){n.ne=i?'tuzA':'su';return}
  if(icinde(p,...L.kt)&&s.yayik.kalip)n.ne='kalipBas';
  else if(icinde(p,...L.kt)&&s.yayik.yog)n.ne='yay';
  else if(icinde(p,...L.kt))bildir(!sah('tereyag')?'Önce vitrinden bir yoğurt koy':!sah('ayran')?'Önce vitrinden kaymak koy':'Yoğurt koy ayran, kaymak koy tereyağı olsun');
 }
}
// Bıçak çizgiye yaklaşınca hafifçe oturur.
function bicakX(x){const b=G.s.raf[kesU()][0],i=istenenKg();if(!b)return x;let X=cl(x,L.px+4,L.px+kgX(b.kg)-2);if(i){const h=L.px+kgX(cl(b.kg-Math.max(0,i-(G.s.terazi?.kg||0)),0,b.kg));if(Math.abs(X-h)<7)X=h}return X}
const mustUst=p=>p.y<L.yw+26?G.s.must.find(m=>!m.cik&&m.gir>.5&&Math.abs(p.x-MX(m))<130):null;

function tasi(p,id){
 if(G.gor==='sagim'&&G.ekran==='oyun'&&!G.panel){sagimTasi(p,id);return}
 if(!d||d.id!==id)return;const dx=p.x-d.x,dy=p.y-d.y,m=Math.hypot(dx,dy);d.x=p.x;d.y=p.y;if(!d.tasindi&&Math.hypot(p.x-d.bx,p.y-d.by)>12)d.tasindi=1;
 if(G.panel||G.ekran!=='oyun')return;
 if(d.ne==='kepce'){if(G.s.kazan.hazir){if(G.s.kazan.kaymak){if(kaymakAl(m)){ogren('kaymak');damla(p.x,L.agizY,8,'#ebdfb5');ucur(p.x,L.agizY,sekmeX('dukkan'),AL+40,(a,b,q)=>kaymakP(a,b,lerp(.8,.36,q)),{sure:.5})}}else doldurUst(p)}karistir(m);d.yol+=m;if(d.yol>900&&!d.og){d.og=1;ogren('karis')}}
 else if(d.ne==='doldur')doldurUst(p);
 else if(d.ne==='karis'){const t=G.s.tez;if(t?.kap&&kapUstu(p)){t.karis=Math.min(1.2,t.karis+m/1100);if(m>3)Ses.cal('karis',.26)}}
 else if(d.ne==='kutu'&&d.tasindi){const t=G.s.tez;
  if(d.kut==='kapak'&&t&&!t.kap)t.sise.forEach((q,i)=>{if(q)return;const[x,y,k]=tahtaSise(i,t.sise.length);if(Math.abs(p.x-x)<34*k&&p.y>y-150*k&&p.y<y+10&&kapakTak(i))damla(x,y-104*k,5,'#8eacbc')});
  else if(d.kut==='tuz'&&t&&kapUstu(p)){if(tuzAt(m/340)&&m>1)for(let i=0;i<2;i++)G.par.push({x:p.x-26+rnd(-14,14),y:p.y-10,vx:rnd(-10,10),vy:rnd(20,60),b:2,r:'#faf8f1',o:.9})}
  else if((d.kut==='yogurtM'||d.kut==='peynirM')&&t?.kap&&kapUstu(p)&&!d.kat){d.kat=1;if(mayaKat(d.kut)){damla(L.vx,L.vy-L.vs*56,8,d.kut==='yogurtM'?'#faf8f1':'#cf9730')}}}
 else if(d.ne==='bicak'){d.in=cl((p.y-d.by)/86);if(d.in<.35)d.kx=bicakX(p.x);if(d.in>=1)kesildi()}
 else if(d.ne==='yay'){const r=yay(Math.abs(dy));if(r){damla(L.yayik[0],L.yayik[1]-70*L.yayik[2],18,r==='ayran'?'#f7f5ee':'#f0d98c');d=null}
  if(r==='ayran'){ogren('ayran');const n=G.s.raf.ayran.length;for(let i=0;i<3;i++){const h=rafYer('ayran',n-1-i,n)||rafYer('ayran',n-1,n);ucur(L.yayik[0],L.yayik[1]-60,h[0],h[1],(a,b,q)=>ayranP(a,b,lerp(.5,h[2],q)),{gec:i*.08,sure:.4})}}}
 else if(d.ne==='mPot')mPotTasi(p,dy,m);
 else if(d.ne==='kalipBas'){if(dy>0&&kalipBas(dy/170))kalipCikti()}
}
function kalipCikti(){ogren('tereyag');damla(L.yayik[0],L.yayik[1]-30,12,'#f0d98c');const h=rafYer('tereyag',0,G.s.raf.tereyag.length);ucur(L.yayik[0],L.yayik[1],h[0],h[1],(a,b,q)=>urunP('tereyag',a,b,lerp(1,h[2],q)),{sure:.45})}
function kesildi(){
 const u=kesU(),b=G.s.raf[u][0];if(!b){d=null;return}const x=d.kx,kg=kes(b.kg-(x-L.px)/L.pw*AYAR.peynir.kg);d=null;
 if(!kg){bildir('Çok ince oldu, biraz içeriden kes');return}ogren('kes');
 ucur(x+30,L.py-10,L.tx,L.kefe[1],(a,c)=>dilim(a,c,kg,L.te,u),{sure:.34,yay:60});damla(x,L.py-30,5,BLOK_R[u].on,.5);
}
function birak(p,id,iptal){
 if(parmaklar.has(id)){sagimBirak(id,iptal);return}
 if(!d||d.id!==id)return;const k=d,tik=!k.tasindi,s=G.s;d=null;if(iptal||G.panel||G.ekran!=='oyun')return;
 if(k.ne==='gonder'){const y=k.y0;if(!tik&&Math.hypot(p.x-k.bx,p.y-k.by)<70)return;
  if(k.dol<.24){bildir('Güğüm daha dolmadı');Ses.cal('olmadi');return}
  if(gugumGonder(k.i)){ogren('gonder');ucur(tik?L.gx:p.x,tik?y-10:p.y+50,sekmeX(cinsi(s.inek[k.i].ir)&&mutfakVar()?'mutfak':cinsi(s.inek[k.i].ir)?'ahir':'kazan'),AL+30,(a,b,t)=>gugumP(a,b,lerp(.95,.35,t),k.dol),{sure:.45})}}
 else if(k.ne==='gugum'){if(tik)dokAnim(k.i,...L.gug[k.i]);else if(p.y<L.T1&&p.x>40&&p.x<552)dokAnim(k.i,p.x,p.y+20)}
 else if(k.ne==='sut'){if(tik||tahtada(p)){const x=tik?k.bx:p.x,y=tik?k.by+20:p.y+40,r=sutKoy();if(r==='dok')damla(L.vx,L.vy-56*L.vs,9);else if(r&&tik){const t=s.tez,q=tahtaSise(t.sise.length-1,t.sise.length);damla(q[0],q[1],4,'#faf8f1')}}}
 else if(k.ne==='kutu'){const n=k.kut;
  if(KAP[n]){if(tik||tahtada(p))kapKoyAnim(n)}
  else if(tik){const t=s.tez;
   if(n==='kapak'){const i=t&&!t.kap?t.sise.indexOf(0):-1;if(i<0)bildir('Önce tepsiye süt şişesi koy');else{const q=tahtaSise(i,t.sise.length);kapakTak(i);damla(q[0],q[1]-104*q[2],5,'#8eacbc')}}
   else if(n==='tuz'){if(!tuzAt(.45))bildir(t?.kap&&t.kap!=='comlek'?'Önce süt koy':sah('kasar')?'Tuz peynire ve kaşara atılır':'Tuz peynir kalıbına atılır');else damla(L.vx,L.vy-60*L.vs,6,'#faf8f1')}
   else if(mayaKat(n))damla(L.vx,L.vy-L.vs*56,8,n==='yogurtM'?'#faf8f1':'#cf9730')}}
 else if(k.ne==='raf')rafBirak(k,p,tik);
 else if(k.ne==='kasa'){if(tik){kasadanAl(s.siparis[k.i]);Ses.cal('tikla')}}
 else if(k.ne==='dilim'){const u=k.u,m=tik?isteyen(u):mustUst(p);if(m){if(!m.s.some(q=>q.u===u&&!q.ok)){m.soz=sozSec(SOZ.yanlis);Ses.cal('olmadi')}else if(ver(m,u)){ogren('ver');ucur(tik?L.tx:p.x,tik?L.kefe[1]:p.y,MX(m),L.yw-70,(a,b,t)=>{g.globalAlpha=cl((1-t)*3);dilim(a,b,k.kg,1.1,u);g.globalAlpha=1})}}else if(tik){teraziGeri();bildir('İsteyen yok, parça vitrine döndü')}}
 else if(k.ne==='mKutu')mKutuBirak(k,p,tik);
 else if(k.ne==='su'||k.ne==='tuzA'){if(tik||icinde(p,...L.kt)){const n=k.ne==='su'?'su':'tuz';if(yayigaKoy(n))damla(L.yayik[0],L.yayik[1]-68*L.yayik[2],8,n==='su'?'#93b1c2':'#faf8f1')}}
 else if(k.ne==='kalipBas'&&tik){if(kalipBas(.36))kalipCikti()}
 else if(k.ne==='bicak'&&tik)bildir('Bıçağı çizgide tut, aşağı çek');
}
// Balona dokununca listedeki sıradaki ürün verilir. Kesilecek ya da yapılacak bir şeyse doğru yeri açar.
function siparisTut(m){
 const s=G.s,ac=u=>{if(ikiRaf())G.rafS=RAFLAR[1].includes(u)?1:0},t=s.terazi,l=m.s.filter(q=>!q.ok);if(!l.length)return;
 const q=l.find(q=>KG[q.u]?t?.u===q.u&&t.kg/q.kg>.87:s.raf[q.u].length);
 if(q){ac(q.u);const n=s.raf[q.u].length,y=KG[q.u]?[L.tx,L.kefe[1]]:rafYer(q.u,Math.max(0,n-1),n)||[W/2,L.ry];if(ver(m,q.u)){ogren('ver');ucur(y[0],y[1],MX(m),L.yw-40,(a,b,t)=>{g.save();g.globalAlpha=cl((1-t)*3);urunP(q.u,a,b,.95);g.restore()})}return}
 const k=l.find(q=>KG[q.u]&&s.raf[q.u].length);
 if(k){ac(k.u);G.mod='kes';if(t&&t.u!==k.u){bildir('Önce terazideki parçayı ver');return}G.blok=k.u;Ses.cal('tikla');bildir((k.kg===.5?'Yarım':'Bir')+' kilo '+ad2(k.u)+' kes, sonra balona dokun');return}
 const u=l[0].u;if(u==='ayran'&&yayVar()){ac('yogurt');G.mod='yayik';Ses.cal('tikla');bildir('Ayranı yayıkta yap');return}
 Ses.cal('tikla');bildir(buyut(ad2(u))+' vitrinde kalmadı');
}
function rafBirak(k,p,tik){
 const s=G.s,u=k.u;
 if(s.evre==='sabah'){
  const i=tik?s.siparis.findIndex(q=>q.s.some(z=>z.u===u&&!z.ok)):s.siparis.findIndex((q,i)=>icinde(p,...L.kk(i)));
  if(i<0){if(tik)bildir('Kasalarda '+ad2(u)+' eksik değil');return}if(kasayaKoy(s.siparis[i],u))ogren('kasa');return}
 if(KG[u]){if(s.terazi&&s.terazi.u!==u)bildir('Önce terazideki parçayı ver');else{G.blok=u;if(G.mod!=='kes'){G.mod='kes';Ses.cal('tikla')}else if(!tik&&mustUst(p)||s.must.some(m=>m.s.some(q=>q.u===u&&!q.ok)))bildir('Aşağıdaki tepside kes, tart, sonra ver');else Ses.cal('tikla')}return}
 // yoğurdu yayığa bırakmak
 if((u==='yogurt'&&sah('ayran')||u==='kaymak'&&sah('tereyag'))&&!tik&&p.y>L.ry+46){G.mod='yayik';if(yayigaKoy(u==='kaymak'?'kay':'yog'))damla(L.kt[0]+L.kt[2]/2,L.kt[1]+60,9);return}
 let m=tik?isteyen(u):mustUst(p);
 if(!m){if(tik){if(G.mod==='yayik'&&(u==='yogurt'&&sah('ayran')&&!s.yayik.yog||u==='kaymak'&&sah('tereyag'))){if(yayigaKoy(u==='kaymak'?'kay':'yog'))damla(L.kt[0]+L.kt[2]/2,L.kt[1]+60,9)}else bildir('Şu an '+ad2(u)+' isteyen yok')}return}
 const q=rafYer(u,Math.max(0,s.raf[u].length-1),s.raf[u].length);
 if(ver(m,u)){ogren('ver');ucur(tik?q[0]:p.x,tik?q[1]:p.y+30,MX(m),L.yw-40,(a,b,t)=>{g.save();g.globalAlpha=cl((1-t)*3);urunP(u,a,b,.95);g.restore()})}
}
cv.addEventListener('pointerdown',e=>{e.preventDefault?.();Ses.basla();try{cv.setPointerCapture(e.pointerId)}catch(_){}bas(yerel(e),e.pointerId)});
cv.addEventListener('pointermove',e=>tasi(yerel(e),e.pointerId));
cv.addEventListener('pointerup',e=>birak(yerel(e),e.pointerId));
cv.addEventListener('pointercancel',e=>birak(yerel(e),e.pointerId,1));
cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('blur',()=>{d=null;parmaklar.clear();SAG.basili=0});
