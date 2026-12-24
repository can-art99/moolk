/* ============ DURUM: gün, üretim, satış, kayıt ============
   G.s kaydedilen her şeydir, düz veridir. G'nin geri kalanı ekrana aittir. */
const KAYIT='moolk-kayit',KAYIT_AYAR='moolk-ayar';
const yeniOyun=()=>({v:1,gun:1,para:AYAR.basPara,evre:'sabah',t:0,
 inek:[{ir:'sari',dol:.5,kal:AYAR.gugum.gunluk-.5}],sahip:{},
 gugum:[],kazan:{sut:0,isi:0,kopuk:.0,kay:0,hazir:0},kasa:0,tez:null,yuva:[null,null,null,null],
 raf:{sut:[],yogurt:[],peynir:[],ayran:[]},terazi:null,yayik:{yog:0,su:0,tuz:0,cal:0,k:1},
 must:[],sonraki:2,gel:0,siparis:[],arabaGitti:0,ozet:yeniOzet(),ders:{}});
const yeniOzet=()=>({sat:0,must:0,kac:0,kazanc:0,bahsis:0,dagitim:0,yem:0,tas:0});
const G=window.oyun={ekran:'yukleme',gor:'ahir',s:null,test:false,var:false,sn:0,panel:null,ayar:{ses:1,muzik:1},yazi:[],par:[],ucan:[],bilgi:[],mod:'peynir',kayma:0,sis:[0,0,0,0]};
G.s=yeniOyun();
const sah=k=>!!G.s.sahip[k],oz=()=>G.s.ozet;
const peynirKg=()=>G.s.raf.peynir.reduce((a,q)=>a+q.kg,0)+(G.s.terazi?.kg||0);
// Bugün daha işlenebilecek süt, şişe olarak
const kalanSut=()=>{const s=G.s;return s.inek.reduce((a,i)=>a+(i.kal+i.dol)*AYAR.gugum.sise,0)+s.gugum.reduce((a,b)=>a+b*AYAR.gugum.sise,0)+s.kazan.sut+s.kasa+(s.tez?s.tez.sut+s.tez.sise.length:0)};
const sabahSure=()=>sah('araba')?AYAR.sabahAraba:AYAR.sabah;
// Günün neresindeyiz, 0 ile 1 arası
const gunOran=()=>G.s.evre==='sabah'?(G.s.gun===1?0:cl(G.s.t/sabahSure()))*.42:.42+.58*cl(G.s.t/AYAR.satis);

/* ---- kayıt ---- */
const oku=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const yazK=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v,(a,b)=>typeof b==='number'?Math.round(b*1000)/1000:b))}catch(e){}};
// Deneme günü (test) kendi kopyasında oynanır, asıl kayda hiç yazılmaz.
function sakla(){if(!G.test&&G.var)yazK(KAYIT,G.s)}
function gecerli(q){return q&&q.v===1&&q.gun>0&&Array.isArray(q.inek)&&q.raf&&q.kazan}
function kayitAl(q){const b=yeniOyun();G.s={...b,...q,sahip:{...q.sahip},ozet:{...b.ozet,...q.ozet},kazan:{...b.kazan,...q.kazan},raf:{...b.raf,...q.raf},yayik:{...b.yayik,...q.yayik},ders:{...q.ders}}}
Object.assign(G.ayar,oku(KAYIT_AYAR)||{});
{const q=oku(KAYIT);if(gecerli(q)){kayitAl(q);G.var=true}}
// Sayfanın yeni sürümü açılınca oyun kaldığı yerden sürer.
window.claude?.hot?.snapshot?.(()=>({s:G.s,test:G.test,var:G.var,gor:G.gor,acik:G.ekran==='oyun'||G.ekran==='aksam'}));
window.claude?.hot?.ready?.(q=>{if(q&&gecerli(q.s)){kayitAl(q.s);G.test=!!q.test;G.var=!!q.var;if(q.acik)G.devam=q.gor||'ahir'}});

function basla(){G.var=true;G.test=false;ekranAc()}
function bastan(){G.s=yeniOyun();G.var=true;G.test=false;ekranAc();sakla()}
function ekranAc(gor){Object.assign(G,{ekran:G.s.evre==='aksam'?'aksam':'oyun',gor:gor||(G.s.evre==='satis'?'dukkan':'ahir'),panel:null,yazi:[],par:[],ucan:[],bilgi:[],sis:[0,0,0,0],aksamSn:G.sn});modDuzelt()}
/* Deneme günü: her şey açık, rafta biraz ürün var. Asıl kayda dokunmaz, çıkınca silinir. */
function testGunu(){
 sakla();const s=yeniOyun();G.test=true;
 Object.assign(s,{gun:8,para:640,sahip:{yogurt:1,inek2:1,peynir:1,ayran:1,araba:1,inek3:1}});
 s.inek=['sari','benek','kara'].map(ir=>({ir,dol:.6,kal:AYAR.gugum.gunluk-.6}));
 s.raf={sut:[1,1],yogurt:[1,1],peynir:[{kg:2,k:1},{kg:2,k:1}],ayran:[]};
 G.s=s;siparisKur();ekranAc('ahir');
}
function testtenCik(){const q=oku(KAYIT);G.test=false;if(gecerli(q)){kayitAl(q);G.var=true}else{G.s=yeniOyun();G.var=false}G.ekran='giris';G.panel=null}

/* ---- küçük bildirimler ---- */
const yaz=(m,x,y,r='#ebe3d2')=>{G.yazi.push({m,x,y,r,o:1.7});if(G.yazi.length>7)G.yazi.shift()};
const bildir=m=>{if(G.bilgi.at(-1)?.m!==m)G.bilgi.push({m,o:3})};
const damla=(x,y,n=8,r='#f7f5ee',h=1)=>{if(!az)for(let i=0;i<n;i++)G.par.push({x,y,vx:rnd(-90,90)*h,vy:rnd(-170,-40)*h,b:rnd(2.5,6),r,o:1})};
// Bir şeyin bir yerden bir yere uçması. f(x,y,t) çizer, bit bitince çalışır.
const ucur=(x,y,X,Y,f,o={})=>{if(az){o.bit?.();return}G.ucan.push({x,y,X,Y,f,t:-(o.gec||0),sure:o.sure||.32,yay:o.yay??40,bit:o.bit,gor:G.gor})};
const para=(n,x,y)=>{G.s.para+=n;if(x!==undefined)yaz((n<0?'-':'+')+Math.abs(n)+' ₺',x,y,n<0?'#e3c0ad':'#ddc283')};

/* ---- ahır ---- */
function gugumGonder(i){
 const c=G.s.inek[i];if(!c||c.dol<.24)return false;
 if(G.s.gugum.length>=AYAR.kazan.sira){bildir('Kazanın başında yer yok');Ses.cal('olmadi');return false}
 const n=Math.max(1,Math.round(c.dol*AYAR.gugum.sise))/AYAR.gugum.sise;G.s.gugum.push(n);c.dol=0;Ses.cal('gugum');return true;
}
/* ---- kazan ---- */
function kazanaDok(i){
 const s=G.s,k=s.kazan,n=Math.round(s.gugum[i]*AYAR.gugum.sise);
 if(k.hazir&&k.sut>0){bildir('Önce kaynayan sütü şişelere doldur');Ses.cal('olmadi');return false}
 if(k.sut+n>AYAR.kazan.kap){bildir('Kazan dolu, önce bu kaynasın');Ses.cal('olmadi');return false}
 s.gugum.splice(i,1);if(k.hazir||!k.sut)Object.assign(k,{isi:0,kay:0,kopuk:0,hazir:0,sut:0});
 // soğuk süt kazanı soğutur
 const o=k.sut/(k.sut+n);k.isi*=o;k.kay*=o;k.kopuk*=.5;k.sut+=n;Ses.cal('dok');return true;
}
function kazanAdim(dt){
 const k=G.s.kazan;if(k.sut<=0||k.hazir)return;
 if(k.isi<1){k.isi=Math.min(1,k.isi+dt/AYAR.kazan.isinma);return}
 k.kay+=dt/AYAR.kazan.kaynama;k.kopuk+=dt/AYAR.kazan.kopuk;
 if(k.kopuk>=1){
  k.sut--;k.kopuk=.3;oz().tas++;G.tasma=1;Ses.cal('tas');bildir(k.sut?'Süt taştı, bir şişelik gitti':'Süt taştı');
  if(!k.sut)Object.assign(k,{isi:0,kay:0,kopuk:0,hazir:0});
 }
 if(k.kay>=1&&k.sut>0){k.hazir=1;k.kopuk=0;Ses.cal('hazir');if(G.gor!=='kazan')bildir('Süt kaynadı, şişelere doldur')}
}
function karistir(m){const k=G.s.kazan;if(k.sut<=0)return;if(k.isi>=1&&!k.hazir)k.kopuk=Math.max(0,k.kopuk-m/760);if(m>3)Ses.cal('karis',.24)}
function siseDoldur(i){
 const s=G.s,k=s.kazan;if(!k.hazir||k.sut<=0||G.sis[i])return false;
 if(s.kasa>=AYAR.kasa){bildir('Tezgâhtaki süt kasası dolu');Ses.cal('olmadi',.6);return false}
 k.sut--;s.kasa++;G.sis[i]=.001;Ses.cal('doldur');
 if(k.sut<=0)Object.assign(k,{sut:0,isi:0,kay:0,kopuk:0,hazir:0});return true;
}
/* ---- tezgâh ----
   tez: {kap:null|'comlek'|'kalip', sut, maya, tuz, karis, sise:[kapaklı mı]} */
const KAP={comlek:{sut:AYAR.yogurt.sut,u:'yogurt'},kalip:{sut:AYAR.peynir.sut,u:'peynir'}};
const bosTez=()=>({kap:null,sut:0,maya:0,tuz:0,karis:0,sise:[]});
function sutKoy(){ // kasadan tahtaya bir şişe
 const s=G.s;if(!s.kasa){bildir('Kasada süt yok, kazandan doldur');Ses.cal('olmadi');return null}
 const t=s.tez||bosTez();
 if(t.kap){if(t.sut>=KAP[t.kap].sut){bildir('Kap doldu');Ses.cal('olmadi');return null}t.sut++;Ses.cal('dok')}
 else{if(t.sise.length>=4){bildir('Tepsi dolu, kapakları tak');Ses.cal('olmadi');return null}t.sise.push(0);Ses.cal('sise')}
 s.kasa--;s.tez=t;return t.kap?'dok':'koy';
}
function kapKoy(ad){
 const s=G.s,t=s.tez||bosTez();
 if(t.kap===ad)return false;
 if(t.kap){bildir('Tahtada zaten bir kap var');Ses.cal('olmadi');return false}
 if(t.sise.some(Boolean)){bildir('Önce kapaklı şişeleri Bitti ile rafa kaldır');Ses.cal('olmadi');return false}
 t.kap=ad;const n=Math.min(t.sise.length,KAP[ad].sut);t.sut=n;s.kasa=Math.min(AYAR.kasa,s.kasa+t.sise.length-n);t.sise=[];s.tez=t;
 Ses.cal(ad==='comlek'?'comlek':'tahta');if(n)Ses.cal('dok');return true;
}
function kapakTak(i){const t=G.s.tez;if(!t||t.kap||t.sise[i]!==0)return false;t.sise[i]=1;Ses.cal('kapak');return true}
function mayaKat(tur){ // 'yogurtM' ya da 'peynirM'
 const t=G.s.tez;if(!t?.kap){bildir('Önce tepsiye bir kap koy');return false}
 if((tur==='yogurtM')!==(t.kap==='comlek')){bildir(t.kap==='comlek'?'Yoğurt için yoğurt mayası gerek':'Peynir için peynir mayası gerek');Ses.cal('olmadi',.8);return false}
 if(!t.sut){bildir('Önce süt koy');return false}
 if(t.maya)return false;t.maya=1;Ses.cal('maya');return true;
}
function tuzAt(m){const t=G.s.tez;if(t?.kap!=='kalip'||!t.sut)return false;t.tuz=Math.min(2.2,t.tuz+m);Ses.cal('tuz',.16);return true}
const tezBitti=()=>{const t=G.s.tez;return !!t&&(t.kap?t.sut>0:t.sise.some(Boolean))};
function kalite(t){
 if(t.kap==='comlek')return cl(.5+.25*(t.sut/AYAR.yogurt.sut)+.25*cl(t.karis/.7));
 const z=t.tuz<.35?t.tuz/.35*.6:t.tuz<=1.5?1:1-(t.tuz-1.5)*.9;return cl(.55+.25*cl(t.karis/.5)+.2*z);
}
function bitti(){
 const s=G.s,t=s.tez;if(!tezBitti())return null;
 if(!t.kap){
  let n=0;while(t.sise.some(Boolean)&&s.raf.sut.length<AYAR.raf.sut){t.sise.splice(t.sise.indexOf(1),1);s.raf.sut.push(1);n++}
  if(!n){bildir('Rafta süte yer kalmadı');Ses.cal('olmadi');return null}
  if(!t.sise.length)s.tez=null;Ses.cal(n>1?'kasa':'sise');return{ne:'sut',n};
 }
 if(!t.maya){bildir(t.kap==='comlek'?'Mayasız yoğurt tutmaz':'Mayasız peynir tutmaz');Ses.cal('olmadi');return null}
 const i=s.yuva.indexOf(null);if(i<0){bildir('Mayalanma rafı dolu');Ses.cal('olmadi');return null}
 const u=KAP[t.kap].u,k=kalite(t),dolu=t.sut/KAP[t.kap].sut;
 s.yuva[i]={u,k,dolu,t:0,gun:s.gun};s.tez=null;Ses.cal(u==='yogurt'?'comlek':'tahta');return{ne:u,i,k,dolu,tuz:t.tuz};
}
function geriAl(){const s=G.s,t=s.tez;if(!t)return;s.kasa=Math.min(AYAR.kasa,s.kasa+t.sut+t.sise.length);s.tez=null;Ses.cal('tikla')}
const yuvaHazir=q=>q.u==='yogurt'?q.t>=1:q.gun<G.s.gun;
function yuvaAdim(dt){
 const s=G.s;s.yuva.forEach((q,i)=>{if(!q)return;if(q.u==='yogurt')q.t=Math.min(1,q.t+dt/AYAR.yogurt.sure);else q.t=q.gun<s.gun?1:.08+.5*gunOran();
  if(!yuvaHazir(q))return;const r=s.raf[q.u];if(r.length>=AYAR.raf[q.u])return;
  if(q.u==='yogurt')r.push(q.k*(q.dolu<1?.65:1));else r.push({kg:Math.max(.5,Math.round(AYAR.peynir.kg*q.dolu*2)/2),k:q.k});
  s.yuva[i]=null;if(G.ekran==='oyun'){Ses.cal('hazir');G.yeniRaf={u:q.u,sn:G.sn};if(q.u==='yogurt')bildir('Yoğurt tuttu, dükkân rafında')}});
}
/* ---- dükkân: müşteri ---- */
const TIP=['coban','arici','postaci','dondurmaci','pastaci','kedici','sporcu','veteriner','ciftci','ressam'];
const ad2=u=>({sut:'süt',yogurt:'yoğurt',peynir:'peynir',ayran:'ayran'})[u];
function siparisSec(){
 const s=G.s,l=[],pot=kalanSut(),bek=k=>s.must.reduce((a,m)=>a+(m.cik?0:m.s.filter(q=>q.u===k&&!q.ok).reduce((x,q)=>x+(q.kg||1),0)),0);
 const mayada=s.yuva.filter(q=>q?.u==='yogurt'&&q.t>.35).length,yog=s.raf.yogurt.length+mayada-bek('yogurt'),pey=peynirKg()-bek('peynir'),sut=s.raf.sut.length+pot-bek('sut');
 if(sut>=1)l.push(['sut',sah('yogurt')?2.4:3]);
 if(sah('yogurt')&&yog>=1)l.push(['yogurt',2.4]);
 if(sah('peynir')&&pey>=.5)l.push(['peynir',2.6]);
 if(sah('ayran')&&(s.raf.ayran.length-bek('ayran')>=1||yog>=1||s.yayik.yog))l.push(['ayran',2.2]);
 if(!l.length)return null;
 const n=Math.min(l.length,Math.random()<(s.gun<2?0:.42)?2:1),c=[];
 const al=()=>{let t=l.reduce((a,q)=>a+q[1],0)*Math.random();const i=Math.max(0,l.findIndex(q=>(t-=q[1])<=0));return l.splice(i,1)[0][0]};
 for(let i=0;i<n;i++){const u=al();
  if(u==='peynir')c.push({u,kg:pey>=1&&Math.random()<.42?1:.5});
  else{const cok=u==='sut'?Math.min(sut,n>1?1:Math.random()<.4?2:Math.random()<.14?3:1):u==='ayran'&&n===1&&Math.random()<.35?2:1;for(let j=0;j<Math.max(1,Math.floor(cok));j++)c.push({u})}}
 return c;
}
function gelsin(){
 const s=G.s,yer=[0,1].find(i=>!s.must.some(m=>m.yer===i));if(yer===undefined)return false;
 const l=siparisSec();if(!l)return false;
 const kul=s.must.map(m=>m.tip).concat(s.sonTip||[]),tip=pick(TIP.filter(t=>!kul.includes(t))),sab=Math.max(42,(s.gun===1?95:74)-s.gun*3)+l.length*9;
 const y=siparisYaz(l),m={tip,yer,s:l,sab,kal:sab,gir:0,cik:0,ruh:0,f:rnd(9),ucret:0,k:1,hos:0,soz:''};
 m.soz=sozSec(l.length>2||(l.length>1&&Math.random()<.5)?SOZ.coklu:Math.random()<.5?SOZ.kisi[tip]:SOZ.genel,y);
 s.sonTip=tip;s.gel++;s.must.push(m);Ses.cal('kapi');return true;
}
// Ürünü kim istiyor? Dokununca ona gider.
const isteyen=u=>G.s.must.filter(m=>!m.cik&&m.gir>.5&&m.s.some(q=>q.u===u&&!q.ok)).sort((a,b)=>a.kal/a.sab-b.kal/b.sab)[0];
function ver(m,u){
 const s=G.s,q=m.s.find(z=>z.u===u&&!z.ok);
 if(!q){m.soz=sozSec(SOZ.yanlis);Ses.cal('olmadi');return false}
 let k=1,n=0;
 if(u==='peynir'){
  const t=s.terazi;if(!t){bildir('Peyniri önce tepside kes');Ses.cal('olmadi');return false}
  const f=t.kg/q.kg-1;
  if(f<-.13){m.soz=sozSec(SOZ.eksik);Ses.cal('olmadi');return false}
  n=AYAR.fiyat.peynir*q.kg;k=t.k;if(Math.abs(f)<=.07){m.hos=1;m.not='tam'}else if(f>.2)m.not='bol';s.terazi=null;
 }else{const r=s.raf[u];if(!r.length)return false;k=r.shift();n=AYAR.fiyat[u]}
 q.ok=1;n=Math.round(n*(.55+.45*k));m.k=Math.min(m.k,k);m.ucret+=n;oz().kazanc+=n;oz().sat++;para(n,MX(m)+104,L.yw-150);Ses.cal('para');
 if(m.s.every(z=>z.ok)){
  const o=m.kal/m.sab;m.cik=.01;m.ruh=m.k>.62?1:0;oz().must++;
  m.soz=sozSec(m.not==='tam'?SOZ.tam:m.not==='bol'?SOZ.bol:m.k>.88?SOZ.iyi:m.k>.62?SOZ.orta:SOZ.zayif);
  const b=m.k>.62&&(o>.5||m.hos)?Math.max(2,Math.round(m.ucret*(.08+(m.hos?.08:0)+(o>.7?.06:0)))):0;
  if(b){s.para+=b;oz().bahsis+=b;yaz('bahşiş +'+b,MX(m)+104,L.yw-108,'#85a193');Ses.cal('bahsis')}
  s.sonraki=Math.min(s.sonraki,rnd(1.5,3.2));
 }else m.soz=sozSec(SOZ.kaldi,siparisYaz(m.s));
 return true;
}
// Elde olmayan ürünü müşteriye söylemek: onu almadan gider, kızmaz.
const yokMu=m=>{const s=G.s;return !m.cik&&m.kal/m.sab<.72&&m.s.some(q=>!q.ok&&(q.u==='peynir'?peynirKg()<q.kg*.87:!s.raf[q.u].length))};
function yokDe(m){
 const s=G.s;m.s=m.s.filter(q=>q.ok||(q.u==='peynir'?peynirKg()>=q.kg*.87:s.raf[q.u].length));Ses.cal('tikla');
 if(m.s.every(q=>q.ok)){m.cik=.01;m.ruh=0;m.soz=sozSec(SOZ.yok);if(m.ucret)oz().must++;s.sonraki=Math.min(s.sonraki,2)}else m.soz=sozSec(SOZ.kaldi,siparisYaz(m.s));
}
function satisAdim(dt){
 const s=G.s;s.t+=dt;
 for(const m of s.must){
  if(m.gir<1){m.gir=Math.min(1,m.gir+dt*2);continue}
  if(m.cik){m.cik+=dt*(m.cik>.02?.75:.6);continue}
  m.kal-=dt;if(m.kal<=0){m.cik=.01;m.ruh=-1;m.soz=sozSec(SOZ.gec);oz().kac++;Ses.cal('olmadi');s.sonraki=Math.min(s.sonraki,2.5)}
 }
 s.must=s.must.filter(m=>m.cik<1.35);
 const acik=s.t<AYAR.satis;s.sonraki-=dt;
 if(acik&&s.sonraki<=0){const once=s.must.length;if(gelsin())s.sonraki=rnd(...(s.gun===1?[8,12]:[5.5,9]));else s.sonraki=1.2;if(!once&&!s.must.length)G.bosSn=(G.bosSn||0)+1;else G.bosSn=0}
 // Satacak bir şey ve sağılacak süt kalmadıysa gün erken biter, kimse boşuna beklemez.
 const tukendi=acik&&!s.must.length&&G.bosSn>=3;
 if(!s.must.length&&(!acik||tukendi)){if(!G.kapanis){G.kapanis=2;bildir(tukendi?'Hepsi satıldı, dükkânı kapatıyoruz':'Akşam oldu, dükkânı kapatıyoruz')}else if((G.kapanis-=dt)<=0){G.kapanis=0;gunuKapat()}}else G.kapanis=0;
}
/* ---- kesme ve terazi ---- */
function kes(kg){ // sağdan kesilen parça
 const s=G.s,b=s.raf.peynir[0];if(!b)return false;
 kg=Math.min(b.kg,kg);if(b.kg-kg<.1)kg=b.kg;if(kg<.04)return false;
 b.kg-=kg;if(b.kg<=.001)s.raf.peynir.shift();
 const t=s.terazi||(s.terazi={kg:0,k:b.k});t.k=(t.k*t.kg+b.k*kg)/(t.kg+kg);t.kg+=kg;Ses.cal('kes');return kg;
}
/* ---- ayran ---- */
function yayigaKoy(ne){
 const s=G.s,y=s.yayik;if(y[ne])return false;
 if(ne==='yog'){if(!s.raf.yogurt.length){bildir('Ayran için rafta yoğurt yok');Ses.cal('olmadi');return false}if(s.raf.ayran.length+AYAR.ayran.bardak>AYAR.raf.ayran){bildir('Önce hazır ayranları sat');Ses.cal('olmadi');return false}y.k=s.raf.yogurt.shift()}
 y[ne]=1;Ses.cal(ne==='tuz'?'tuz':'dok');return true;
}
function yay(m){
 const s=G.s,y=s.yayik;if(!y.yog)return false;y.cal+=m/1500;if(m>3)Ses.cal('yay',.2);
 if(y.cal<1)return false;
 const k=y.k*(y.su?1:.7)*(y.tuz?1:.8);if(!y.su||!y.tuz)bildir(!y.su?'Ayran koyu oldu, su koymadın':'Ayran tuzsuz oldu');
 for(let i=0;i<AYAR.ayran.bardak;i++)s.raf.ayran.push(k);s.yayik={yog:0,su:0,tuz:0,cal:0,k:1};Ses.cal('hazir');return true;
}
/* ---- dağıtım ---- */
function siparisKur(){
 const s=G.s;s.siparis=[];s.arabaGitti=0;if(!sah('araba'))return;
 const n=s.inek.length,pey=s.raf.peynir.reduce((a,q)=>a+q.kg,0),k=[];
 const S1=Array.from({length:Math.min(3,1+n-(pey>=1?1:0))},()=>({u:'sut'}));if(pey>=1)S1.push({u:'peynir',kg:1});k.push({ad:'Bakkal',s:S1});
 const S2=[{u:sah('yogurt')?'yogurt':'sut'}];S2.push(pey>=2.5?{u:'peynir',kg:1}:{u:'sut'});k.push({ad:'Kahvaltıcı',s:S2});
 if(n>1)k.push({ad:'5 numara',s:[{u:'sut'},{u:sah('yogurt')&&Math.random()<.6?'yogurt':'sut'}]});
 s.siparis=k;
}
const kasaTam=q=>q.s.every(z=>z.ok);
function kasayaKoy(q,u){
 const s=G.s,z=q.s.find(z=>z.u===u&&!z.ok);if(!z){bildir('Bu kasada '+ad2(u)+' istenmiyor');Ses.cal('olmadi');return false}
 if(u==='peynir'){const b=s.raf.peynir.find(p=>p.kg>=z.kg-.02);if(!b){bildir('Bir kiloluk peynir yok');Ses.cal('olmadi');return false}b.kg-=z.kg;z.k=b.k;s.raf.peynir=s.raf.peynir.filter(p=>p.kg>.02)}
 else{if(!s.raf[u].length)return false;z.k=s.raf[u].shift()}
 z.ok=1;Ses.cal({sut:'sise',yogurt:'comlek'}[u]||'tahta');if(kasaTam(q))Ses.cal('hazir');return true;
}
// Kasadan geri alınan ürün rafa döner
function kasadanAl(q){for(const z of q.s)if(z.ok){z.ok=0;if(z.u==='peynir')G.s.raf.peynir.push({kg:z.kg,k:z.k});else G.s.raf[z.u].unshift(z.k)}}
function arabaGonder(){
 const s=G.s;if(s.arabaGitti||!s.siparis.length)return 0;let n=0;
 for(const q of s.siparis){if(kasaTam(q)){for(const z of q.s)n+=AYAR.fiyat[z.u]*(z.kg||1)*(.55+.45*z.k)}else kasadanAl(q)}
 n=Math.round(n*AYAR.dagitimPrim);s.arabaGitti=1;G.arabaSn=G.sn;G.arabaPara=n;s.para+=n;oz().dagitim+=n;if(n)Ses.cal('motor');sakla();return n;
}
/* ---- günün evreleri ---- */
function dukkanAc(){
 const s=G.s;if(s.evre!=='sabah')return;
 if(sah('araba')&&!s.arabaGitti){const n=arabaGonder();bildir(n?'Araba yola çıktı, dükkân açıldı':'Dükkân açıldı, bugün dağıtım olmadı')}else if(G.gor!=='dukkan')bildir('Dükkân açıldı, müşteri geliyor');
 Object.assign(s,{evre:'satis',t:0,sonraki:sah('araba')?2.6:1.2});G.acilisSn=G.sn;G.bosSn=0;G.kapanis=0;Ses.cal('kepenk');sakla();
}
function gunuKapat(){
 const s=G.s,o=s.ozet;
 if(s.terazi){const b=s.raf.peynir[0];if(b)b.kg+=s.terazi.kg;else s.raf.peynir.push({...s.terazi});s.terazi=null}
 o.yem=Math.min(s.para,AYAR.yem*s.inek.length);s.para-=o.yem;s.raf.ayran=[];s.must=[];s.evre='aksam';
 G.ekran='aksam';G.aksamSn=G.sn;G.yazi=[];G.panel=null;Ses.cal('gunsonu');Ses.buharSesi(0);sakla();
}
const satinAlinir=q=>!sah(q.id)&&G.s.gun>=q.gun&&(!q.once||sah(q.once));
function satinAl(q){
 const s=G.s;if(!satinAlinir(q)||s.para<q.bedel){Ses.cal('olmadi');return false}
 s.para-=q.bedel;s.sahip[q.id]=1;Ses.cal('para');
 if(q.inek){s.inek.push({ir:q.inek,dol:s.evre==='aksam'?0:.1,kal:s.evre==='aksam'?0:AYAR.gugum.gunluk-.1});Ses.moo(q.inek,0,.35)}
 else Ses.cal('hediye');bg={};modDuzelt();sakla();return true;
}
function yeniGun(){
 const s=G.s;s.gun++;Object.assign(s,{evre:'sabah',t:0,must:[],gel:0,sonraki:2,ozet:yeniOzet()});
 for(const i of s.inek){i.dol=Math.max(i.dol,.5);i.kal=Math.max(0,AYAR.gugum.gunluk-i.dol)}
 for(const q of s.yuva)if(q?.u==='yogurt')q.t=1;
 G.ekran='yukleme2';yuvaAdim(0);siparisKur();ekranAc('ahir');Ses.cal('horoz');Ses.moo('',0,2.4);sakla();
}
function modDuzelt(){if(!sah('peynir')&&sah('ayran'))G.mod='ayran';else if(!sah('ayran'))G.mod='peynir'}

/* ---- her kare ---- */
let sakSure=0;
function guncel(dt){
 G.kayma=Math.max(0,G.kayma-dt*5);G.tasma=Math.max(0,(G.tasma||0)-dt*.9);
 for(const y of G.yazi)y.o-=dt;G.yazi=G.yazi.filter(y=>y.o>0);
 for(const p of G.par){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=520*dt;p.o-=dt*1.8}G.par=G.par.filter(p=>p.o>0);
 for(const u of G.ucan){u.t+=dt;if(u.t>=u.sure&&!u.son){u.son=1;u.bit?.()}}G.ucan=G.ucan.filter(u=>!u.son);
 if(G.bilgi.length){G.bilgi[0].o-=dt*(G.bilgi.length>1?2:1);if(G.bilgi[0].o<=0)G.bilgi.shift()}
 G.sis=G.sis.map(v=>v?v+dt>.95?0:v+dt:0);
 Ses.ortam();if(G.ekran!=='oyun'||G.panel)return;
 const s=G.s;if((G.gor==='ahir'||G.gor==='sagim')&&Math.random()<dt*.06)Ses.cal('tavuk',8);
 for(const i of s.inek){const v=Math.min(dt/AYAR.gugum.dolma,i.kal,1-i.dol);if(v>0){i.dol+=v;i.kal-=v}}
 kazanAdim(dt);yuvaAdim(dt);
 const k=s.kazan;Ses.buharSesi(k.sut>0&&!k.hazir?(G.gor==='kazan'?1:.35):0);if(k.sut>0&&k.isi>=1&&!k.hazir&&Math.random()<dt*(G.gor==='kazan'?9:4))Ses.cal('fokur',.07);
 if(s.evre==='sabah'){if(s.gun>1){s.t+=dt;const kal=sabahSure()-s.t;if(kal<15&&kal+dt>=15)bildir('Dükkân birazdan açılıyor');if(kal<=0)dukkanAc()}}
 else if(s.evre==='satis')satisAdim(dt);
 if((sakSure+=dt)>4){sakSure=0;sakla()}
}
