/* ============ DURUM: gün, üretim, satış, kayıt ============
   G.s kaydedilen her şeydir, düz veridir. G'nin geri kalanı ekrana aittir. */
const KAYIT='moolk-kayit',KAYIT_AYAR='moolk-ayar';
// yayık: yog içinde bir şey var mı, tur yoğurt mu kaymak mı, n kaç tabak, bas tereyağı kalıba ne kadar basıldı
const bosYayik=()=>({yog:0,tur:'yog',n:0,su:0,tuz:0,cal:0,k:1,kalip:0,bas:0});
const bosPot=()=>({sut:0,kat:0,kar:0});
const bosMut=()=>({tar:'sutlac',pot:bosPot(),firin:[null,null],mahzen:[null,null,null]});
const yeniOyun=()=>({v:1,gun:1,para:AYAR.basPara,evre:'sabah',t:0,
 inek:[{ir:'sari',dol:.5,kal:AYAR.gugum.gunluk-.5}],sahip:{},
 gugum:[],kazan:{sut:0,isi:0,kopuk:.0,kay:0,hazir:0,kaymak:0,topla:0,manda:0},kasa:0,tez:null,yuva:[null,null,null,null],
 raf:Object.fromEntries(SIRA.map(u=>[u,[]])),terazi:null,yayik:bosYayik(),olay:null,yarin:null,sonOlay:null,hava:'acik',yarinHava:null,gozde:null,ozelS:null,teklif:null,dost:{},gugumM:[],cins:{keci:0,koyun:0},mut:bosMut(),kacak:null,dugun:0,
 must:[],sonraki:2,gel:0,siparis:[],arabaGitti:0,ozet:yeniOzet(),ders:{},
 yuk:{},say:{},bas:{},odul:{}}); // yükseltme kademeleri, sayaçlar, kazanılan başarımlar, alınan ödüller
const yeniOzet=()=>({sat:0,must:0,kac:0,kazanc:0,bahsis:0,dagitim:0,yem:0,tas:0,malz:0,ozel:0,ceza:0});
const G=window.oyun={ekran:'yukleme',gor:'ahir',s:null,test:false,var:false,sn:0,panel:null,ayar:{ses:1,muzik:1,titre:1,tempo:1},onceki:null,sayfa:0,kutla:[],yazi:[],par:[],ucan:[],bilgi:[],mod:'kes',blok:'peynir',rafS:0,ahirS:0,kartS:0,sohbet:null,kayma:0,sis:[0,0,0,0]};
G.s=yeniOyun();
const sah=k=>!!G.s.sahip[k],oz=()=>G.s.ozet;
/* ---- yükseltmeler ---- */
const kademe=id=>G.s.yuk[id]||0,yukD=id=>{const q=YUK.find(z=>z.id===id);return q.deg[kademe(id)]};
const rafMax=u=>RAF[u][kademe('raf')],kazanMax=()=>yukD('kazan'),kasaMax=()=>yukD('kazan')+4,yuvaMax=()=>yukD('tezgah'),tempo=()=>AYAR.tempo[G.ayar.tempo?'rahat':'hizli'],gunluk=()=>yukD('yem');
const yukBedel=q=>q.bedel[kademe(q.id)],yukAcik=q=>kademe(q.id)<q.bedel.length&&G.s.gun>=q.gun&&(!q.once||sah(q.once));
const yukVar=()=>YUK.some(q=>yukAcik(q)&&G.s.para>=yukBedel(q));
function yukselt(q){
 const s=G.s;if(!yukAcik(q)||s.para<yukBedel(q)){Ses.cal('olmadi');return false}
 s.para-=yukBedel(q);s.yuk[q.id]=kademe(q.id)+1;Ses.cal('para');Ses.cal('hediye');bg={};
 if(q.id==='yem'&&s.evre!=='aksam')for(const i of s.inek)i.kal++;
 basariBak();sakla();return true;
}
/* ---- başarımlar ---- */
const basDeger=q=>typeof q.say==='string'?G.s.say[q.say]||0:q.say(G.s);
const odulBekler=()=>BASARI.filter(q=>G.s.bas[q.id]&&!G.s.odul[q.id]).length;
function say(k,n=1){G.s.say[k]=(G.s.say[k]||0)+n;basariBak()}
function basariBak(){const s=G.s;for(const q of BASARI)if(!s.bas[q.id]&&basDeger(q)>=q.hedef){s.bas[q.id]=1;G.kutla.push({q,t:0})}}
function odulAl(q){const s=G.s;if(!s.bas[q.id]||s.odul[q.id])return false;s.odul[q.id]=1;s.para+=q.odul;Ses.cal('para');Ses.cal('bahsis');sakla();return true}
/* ---- hayvanlar, hava, fiyat ---- */
const cinsi=ir=>CINS[ir]?ir:null,inekler=()=>G.s.inek.filter(i=>!cinsi(i.ir)),hv=()=>HAVA[G.s.hava]||HAVA.acik,mevsim=g=>MEVSIM[Math.floor((g-1)/7)%4];
const mutfakVar=()=>['sutlac','dondurma','salep','tulum'].some(sah);
const fiyat=u=>AYAR.fiyat[u]*(G.s.gozde===u?AYAR.gozde:1);
// Satılan malın malzemesi akşam hesabına yazılır
const malzeme=(u,kg)=>{oz().malz+=AYAR.malzeme[u]*(kg||1)};
const kgVar=u=>G.s.raf[u].reduce((a,q)=>a+q.kg,0)+(G.s.terazi?.u===u?G.s.terazi.kg:0);
const kesVar=()=>Object.keys(KG).some(sah),yayVar=()=>sah('ayran')||sah('tereyag');
// Bugünün olayı ve etkisi
const olayE=()=>AYAR.olay[G.s.olay]||{},satisSure=()=>(AYAR.satis+(olayE().ek||0)+yukD('tabela'))*tempo().sure,kacakMi=i=>G.s.kacak?.i===i;
// Bugün daha işlenebilecek süt, şişe olarak
const kalanSut=()=>{const s=G.s;return s.inek.reduce((a,i,j)=>a+(kacakMi(j)||cinsi(i.ir)?0:(i.kal+i.dol)*AYAR.gugum.sise),0)+s.gugum.reduce((a,b)=>a+b*AYAR.gugum.sise,0)+s.kazan.sut+s.kasa+(s.tez?s.tez.sut+s.tez.sise.length:0)};
const sabahSure=()=>sah('araba')?AYAR.sabahAraba:AYAR.sabah;
// Günün neresindeyiz, 0 ile 1 arası
const gunOran=()=>G.s.evre==='sabah'?(G.s.gun===1?0:cl(G.s.t/sabahSure()))*.42:.42+.58*cl(G.s.t/satisSure());

/* ---- kayıt ---- */
const oku=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const yazK=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v,(a,b)=>typeof b==='number'?Math.round(b*1000)/1000:b))}catch(e){}};
// Deneme günü (test) kendi kopyasında oynanır, asıl kayda hiç yazılmaz.
function sakla(){if(!G.test&&G.var)yazK(KAYIT,G.s)}
function gecerli(q){return q&&q.v===1&&q.gun>0&&Array.isArray(q.inek)&&q.raf&&q.kazan}
function kayitAl(q){const b=yeniOyun();G.s={...b,...q,sahip:{...q.sahip},ozet:{...b.ozet,...q.ozet},kazan:{...b.kazan,...q.kazan},raf:{...b.raf,...q.raf},yayik:{...b.yayik,...q.yayik},cins:{...b.cins,...q.cins},mut:{...b.mut,...q.mut},dost:{...q.dost},ders:{...q.ders}};
 // yağmur eskiden olaydı, artık hava
 if(G.s.olay==='yagmur'){G.s.olay=null;G.s.hava='yagmur'}if(G.s.yarin==='yagmur'){G.s.yarin=null;G.s.yarinHava='yagmur'}
 G.s.gugumM=G.s.gugum.map((_,i)=>G.s.gugumM?.[i]?1:0);if(G.s.terazi&&!G.s.terazi.u)G.s.terazi.u='peynir';if(!G.s.yayik.yog)G.s.yayik=bosYayik()}
Object.assign(G.ayar,oku(KAYIT_AYAR)||{});
{const q=oku(KAYIT);if(gecerli(q)){kayitAl(q);G.var=true}}
// Sayfanın yeni sürümü açılınca oyun kaldığı yerden sürer.
window.claude?.hot?.snapshot?.(()=>({s:G.s,test:G.test,var:G.var,gor:G.gor,acik:G.ekran==='oyun'||G.ekran==='aksam'}));
window.claude?.hot?.ready?.(q=>{if(q&&gecerli(q.s)){kayitAl(q.s);G.test=!!q.test;G.var=!!q.var;if(q.acik)G.devam=q.gor||'ahir'}});

function basla(){G.var=true;G.test=false;ekranAc()}
function bastan(){G.s=yeniOyun();G.var=true;G.test=false;ekranAc();sakla()}
function ekranAc(gor){Object.assign(G,{ekran:G.s.evre==='aksam'?'aksam':'oyun',gor:gor||(G.s.evre==='satis'?'dukkan':'ahir'),panel:null,onceki:null,yazi:[],par:[],ucan:[],bilgi:[],sis:[0,0,0,0],aksamSn:G.sn,sohbet:null,rafS:0,ahirS:0,kartS:0});modDuzelt()}
/* Deneme günü: her şey açık, rafta biraz ürün var. Asıl kayda dokunmaz, çıkınca silinir. */
function testGunu(){
 sakla();const s=yeniOyun();G.test=true;
 Object.assign(s,{gun:16,para:16000,say:{sag:24,must:49,s_sut:96,s_yogurt:47,tam:18,ayran:27,kaymak:23,guler:2,tasmaz:4,yol:3,sutlac:28,dondurma:37,sohbet:13,ozel:2},sahip:Object.fromEntries(LISTE.map(q=>[q.id,1]))});
 s.inek=Object.keys(IR).map(ir=>({ir,dol:.6,kal:AYAR.gugum.gunluk-.6}));s.cins={keci:6,koyun:6};
 s.yuk={sagim:1,raf:1,kazan:1,tezgah:1,sira:1,dolap:1,yem:1,yayik:1,cirak:1,ocak:1,araba:1};s.kasa=6;
 Object.assign(s.raf,{sut:[1,1,1,1,1],yogurt:[1,1,1],peynir:[{kg:2,k:1},{kg:2,k:1}],kasar:[{kg:2,k:1},{kg:2,k:1}],tereyag:[{kg:1,k:1},{kg:1,k:1}],kaymak:[1,1,1],lor:[1,1,1],tulum:[{kg:2,k:1},{kg:2,k:1}],sutlac:[1,1,1],dondurma:[1,1,1],salep:[1,1]});
 G.s=s;for(const q of BASARI)if(basDeger(q)>=q.hedef)s.bas[q.id]=1;
 s.hava='sicak';s.gozde='dondurma';siparisKur();ekranAc('ahir');olayGoster();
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
 const cn=cinsi(c.ir),n=Math.max(1,Math.round(c.dol*AYAR.gugum.sise))/AYAR.gugum.sise;
 if(cn){const v=G.s.cins;if(v[cn]>=AYAR.cins){bildir(CINS[cn]+' mutfakta yeterince var');Ses.cal('olmadi');return false}
  v[cn]=Math.min(AYAR.cins,v[cn]+Math.round(n*AYAR.gugum.sise));c.dol=0;Ses.cal('gugum');bildir(mutfakVar()?CINS[cn]+' mutfağa gitti':CINS[cn]+' saklandı, tarifini alınca kullanırsın');return true}
 if(G.s.gugum.length>=AYAR.kazan.sira){bildir('Kazanın başında yer yok');Ses.cal('olmadi');return false}
 G.s.gugum.push(n);G.s.gugumM.push(c.ir==='manda'?1:0);c.dol=0;Ses.cal('gugum');return true;
}
/* ---- kazan ---- */
function kazanaDok(i){
 const s=G.s,k=s.kazan,n=Math.round(s.gugum[i]*AYAR.gugum.sise);
 if(k.hazir&&k.sut>0){bildir('Önce kaynayan sütü şişelere doldur');Ses.cal('olmadi');return false}
 if(k.sut+n>kazanMax()){bildir('Kazan dolu, önce bu kaynasın');Ses.cal('olmadi');return false}
 s.gugum.splice(i,1);const mn=s.gugumM.splice(i,1)[0];if(k.hazir||!k.sut)Object.assign(k,{isi:0,kay:0,kopuk:0,hazir:0,sut:0,kaymak:0,topla:0,manda:0});if(mn)k.manda+=n;
 // soğuk süt kazanı soğutur
 const o=k.sut/(k.sut+n);k.isi*=o;k.kay*=o;k.kopuk*=.5;k.sut+=n;Ses.cal('dok');return true;
}
function kazanAdim(dt){
 const k=G.s.kazan;if(k.sut<=0||k.hazir)return;
 if(k.isi<1){k.isi=Math.min(1,k.isi+dt/AYAR.kazan.isinma);return}
 k.kay+=dt/AYAR.kazan.kaynama;k.kopuk+=dt/AYAR.kazan.kopuk*tempo().kopuk;if(kademe('cirak')&&k.kopuk>.55){k.kopuk=.15;G.cirakSn=G.sn}
 if(k.kopuk>=1){
  k.sut--;k.kopuk=.3;oz().tas++;G.tasma=1;Ses.cal('tas');bildir(k.sut?'Süt taştı, bir şişelik gitti':'Süt taştı');
  if(!k.sut)Object.assign(k,{isi:0,kay:0,kopuk:0,hazir:0,manda:0});
 }
 if(k.kay>=1&&k.sut>0){k.hazir=1;k.kopuk=0;k.topla=0;k.kaymak=sah('kaymak')?Math.round((k.sut+(k.manda||0))/AYAR.kaymak.sise):0;Ses.cal('hazir');if(G.gor!=='kazan')bildir(k.kaymak?'Süt kaynadı, kaymağı topla':'Süt kaynadı, şişelere doldur')}
}
// Çırak: kaynamış sütü şişeler, kasada birikince kapaklayıp rafa dizer
let cirakSn=0;
function cirakAdim(dt){
 if(kademe('cirak')<2||(cirakSn+=dt)<1.4)return;cirakSn=0;const s=G.s,k=s.kazan;
 // kaymağı oyuncuya bırakır. oyuncu başka yerdeyse kendisi toplar, vitrin doluysa beklemez
 if(k.hazir&&k.kaymak&&G.gor!=='kazan'){if(s.raf.kaymak.length<rafMax('kaymak')){s.raf.kaymak.push(1);say('kaymak')}k.kaymak--;k.topla=0;G.cirakSn=G.sn;return}
 if(kademe('cirak')>2&&!(k.hazir&&k.sut)){
  if(s.gugum.length&&!k.isi&&k.sut+Math.round(s.gugum[0]*AYAR.gugum.sise)<=kazanMax()&&G.gor!=='kazan'){kazanaDok(0);G.cirakSn=G.sn;return}
  const j=s.inek.findIndex((q,i)=>q.dol>=1&&!cinsi(q.ir)&&!kacakMi(i));if(j>=0&&s.gugum.length<AYAR.kazan.sira&&!(G.gor==='ahir'||G.gor==='sagim')){gugumGonder(j);G.cirakSn=G.sn;return}
 }
 if(k.hazir&&k.sut>0&&(!k.kaymak||s.raf.kaymak.length>=rafMax('kaymak'))&&s.kasa<kasaMax()){k.sut--;s.kasa++;G.cirakSn=G.sn;if(G.gor==='kazan')Ses.cal('doldur',.5);if(k.sut<=0)Object.assign(k,{sut:0,isi:0,kay:0,kopuk:0,hazir:0,kaymak:0,topla:0,manda:0});return}
 if(s.kasa>4&&s.raf.sut.length<Math.ceil(rafMax('sut')*.6)){s.kasa--;s.raf.sut.push(1);if(G.gor==='dukkan')Ses.cal('sise',.5)}
}
function karistir(m){const k=G.s.kazan;if(k.sut<=0)return;if(k.isi>=1&&!k.hazir)k.kopuk=Math.max(0,k.kopuk-m/760);if(m>3)Ses.cal('karis',.24)}
// Kepçe kaynamış sütün üstünde gezdikçe kaymak toplanır. Tabak dolunca 1 döner.
function kaymakAl(m){
 const s=G.s,k=s.kazan;if(!k.hazir||!k.kaymak||!k.sut)return 0;
 if(s.raf.kaymak.length>=rafMax('kaymak')){bildir('Vitrinde kaymağa yer yok');return 0}
 k.topla+=m/AYAR.kaymak.yol;if(m>3)Ses.cal('karis',.3);if(k.topla<1)return 0;
 k.topla=0;k.kaymak--;s.raf.kaymak.push(1);Ses.cal('comlek');Ses.cal('hazir');G.yeniRaf={u:'kaymak',sn:G.sn};say('kaymak');return 1;
}
function siseDoldur(i){
 const s=G.s,k=s.kazan;if(!k.hazir||k.sut<=0||G.sis[i])return false;
 if(s.kasa>=kasaMax()){bildir('Tezgâhtaki süt kasası dolu');Ses.cal('olmadi',.6);return false}
 k.sut--;s.kasa++;G.sis[i]=.001;Ses.cal('doldur');
 if(k.sut<=0)Object.assign(k,{sut:0,isi:0,kay:0,kopuk:0,hazir:0,kaymak:0,topla:0});return true;
}
/* ---- tezgâh ----
   tez: {kap:null|'comlek'|'kalip', sut, maya, tuz, karis, sise:[kapaklı mı]} */
const KAP={comlek:{sut:AYAR.yogurt.sut,u:'yogurt'},kalip:{sut:AYAR.peynir.sut,u:'peynir'},legen:{sut:AYAR.kasar.sut,u:'kasar'}};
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
 t.kap=ad;const n=Math.min(t.sise.length,KAP[ad].sut);t.sut=n;s.kasa=Math.min(kasaMax(),s.kasa+t.sise.length-n);t.sise=[];s.tez=t;
 Ses.cal(ad==='comlek'?'comlek':'tahta');if(n)Ses.cal('dok');return true;
}
function kapakTak(i){const t=G.s.tez;if(!t||t.kap||t.sise[i]!==0)return false;t.sise[i]=1;Ses.cal('kapak');return true}
function mayaKat(tur){ // 'yogurtM' ya da 'peynirM'
 const t=G.s.tez;if(!t?.kap){bildir('Önce tepsiye bir kap koy');return false}
 if((tur==='yogurtM')!==(t.kap==='comlek')){bildir(t.kap==='comlek'?'Yoğurt için yoğurt mayası gerek':'Peynir için peynir mayası gerek');Ses.cal('olmadi',.8);return false}
 if(!t.sut){bildir('Önce süt koy');return false}
 if(t.maya)return false;t.maya=1;Ses.cal('maya');return true;
}
function tuzAt(m){const t=G.s.tez;if(!t?.kap||t.kap==='comlek'||!t.sut)return false;t.tuz=Math.min(2.2,t.tuz+m);Ses.cal('tuz',.16);return true}
const tezBitti=()=>{const t=G.s.tez;return !!t&&(t.kap?t.sut>0:t.sise.some(Boolean))};
function kalite(t){
 if(t.kap==='comlek')return cl(.5+.25*(t.sut/AYAR.yogurt.sut)+.25*cl(t.karis/.7));
 const z=t.tuz<.35?t.tuz/.35*.6:t.tuz<=1.5?1:1-(t.tuz-1.5)*.9;return cl(.55+.25*cl(t.karis/(t.kap==='legen'?1:.5))+.2*z);
}
function bitti(){
 const s=G.s,t=s.tez;if(!tezBitti())return null;
 if(!t.kap){
  let n=0;while(t.sise.some(Boolean)&&s.raf.sut.length<rafMax('sut')){t.sise.splice(t.sise.indexOf(1),1);s.raf.sut.push(1);n++}
  if(!n){bildir('Rafta süte yer kalmadı');Ses.cal('olmadi');return null}
  if(!t.sise.length)s.tez=null;Ses.cal(n>1?'kasa':'sise');return{ne:'sut',n};
 }
 if(!t.maya){bildir(t.kap==='comlek'?'Mayasız yoğurt tutmaz':t.kap==='legen'?'Mayasız kaşar olmaz':'Mayasız peynir tutmaz');Ses.cal('olmadi');return null}
 const i=s.yuva.indexOf(null);if(i<0){bildir('Mayalanma rafı dolu');Ses.cal('olmadi');return null}
 const u=KAP[t.kap].u,k=kalite(t),dolu=t.sut/KAP[t.kap].sut;
 s.yuva[i]={u,k,dolu,t:0,gun:s.gun};s.tez=null;
 // uzun tezgâhın son kademesi: kasadaki sütle eşi de kurulur
 let es=-1;if(kademe('tezgah')>2&&s.kasa>=KAP[t.kap].sut&&(es=s.yuva.indexOf(null))>=0){s.kasa-=KAP[t.kap].sut;s.yuva[es]={u,k,dolu:1,t:0,gun:s.gun};if(u==='kasar')say('kasar')}
 Ses.cal(u==='yogurt'?'comlek':'tahta');if(u==='kasar')say('kasar');return{es,ne:u,i,k,dolu,tuz:t.tuz};
}
function geriAl(){const s=G.s,t=s.tez;if(!t)return;s.kasa=Math.min(kasaMax(),s.kasa+t.sut+t.sise.length);s.tez=null;Ses.cal('tikla')}
const yuvaHazir=q=>q.u==='yogurt'?q.t>=1:G.s.gun-q.gun>=(q.u==='kasar'?AYAR.kasar.gun:1);
function yuvaAdim(dt){
 const s=G.s;while(s.yuva.length<yuvaMax())s.yuva.push(null);s.yuva.forEach((q,i)=>{if(!q)return;if(q.u==='yogurt')q.t=Math.min(1,q.t+dt/yukD('dolap')*(s.olay==='kesinti'?olayE().dolap:1));else{const n=q.u==='kasar'?AYAR.kasar.gun:1;q.t=yuvaHazir(q)?1:Math.min(.95,(s.gun-q.gun+.08+.5*gunOran())/n)}
  if(!yuvaHazir(q))return;const r=s.raf[q.u];if(r.length>=rafMax(q.u))return;
  if(q.u==='yogurt')r.push(q.k*(q.dolu<1?.65:1));else r.push({kg:Math.max(.5,Math.round(AYAR[q.u].kg*q.dolu*2)/2),k:q.k});
  if(q.u==='peynir'&&sah('lor'))for(let j=0;j<AYAR.lor&&s.raf.lor.length<rafMax('lor');j++)s.raf.lor.push(1);
  s.yuva[i]=null;if(G.ekran==='oyun'){Ses.cal('hazir');G.yeniRaf={u:q.u,sn:G.sn};if(q.u==='yogurt')bildir('Yoğurt tuttu, dükkân rafında')}});
}
/* ---- dükkân: müşteri ---- */
const TIP=['coban','arici','postaci','dondurmaci','pastaci','kedici','sporcu','veteriner','ciftci','ressam'];
// Köylüler gün geçtikçe dükkânı duyar: [tip, geldiği ilk gün]
const KOYLU=[['muhtar',2],['cocuk',2],['yazmali',3],['ogretmen',4],['turist',4],['degirmenci',5],['genc',5],['davulcu',6],['sofor',6],['balikci',8],['asci',9]];
const tipler=()=>G.s.olay==='kafile'&&Math.random()<.65?['turist','turist2']:TIP.concat(KOYLU.filter(q=>G.s.gun>=q[1]).map(q=>q[0]));
// Herkesin gönlünde bir şey yatar: sevdiğini daha sık ister
const SEV={turist:'dondurma',turist2:'sutlac',genc:'dondurma',sofor:'salep',balikci:'tulum',asci:'lor',muhtar:'kaymak',cocuk:'ayran',yazmali:'yogurt',ogretmen:'sut',degirmenci:'kasar',davulcu:'ayran',coban:'peynir',pastaci:'tereyag',arici:'kaymak',ciftci:'yogurt',kedici:'sut',sporcu:'ayran',dondurmaci:'sut',veteriner:'kasar',ressam:'peynir',postaci:'tereyag'};
const ad2=u=>({sut:'süt',yogurt:'yoğurt',peynir:'peynir',ayran:'ayran',kaymak:'kaymak',tereyag:'tereyağı',kasar:'kaşar',lor:'lor',tulum:'tulum',sutlac:'sütlaç',dondurma:'dondurma',salep:'salep'})[u];
function siparisSec(tip){
 const s=G.s,l=[],pot=kalanSut(),bek=k=>s.must.reduce((a,m)=>a+(m.cik?0:m.s.filter(q=>q.u===k&&!q.ok).reduce((x,q)=>x+(q.kg||1),0)),0);
 const mayada=s.yuva.filter(q=>q?.u==='yogurt'&&q.t>.35).length,yog=s.raf.yogurt.length+mayada-bek('yogurt'),kg=u=>kgVar(u)-bek(u),sut=s.raf.sut.length+pot-bek('sut');
 if(sut>=1)l.push(['sut',sah('yogurt')?2.4:3]);
 if(sah('yogurt')&&yog>=1)l.push(['yogurt',2.4]);
 if(sah('peynir')&&kg('peynir')>=.5)l.push(['peynir',2.4]);
 if(sah('kasar')&&kg('kasar')>=.5)l.push(['kasar',2.2]);
 if(sah('tereyag')&&kg('tereyag')>=.5)l.push(['tereyag',2.2]);
 if(sah('tulum')&&kg('tulum')>=.5)l.push(['tulum',2.2]);
 for(const u of['kaymak','lor','sutlac','dondurma','salep'])if(sah(u)&&s.raf[u].length-bek(u)>=1)l.push([u,2]);
 if(sah('ayran')&&(s.raf.ayran.length-bek('ayran')>=1||(s.yayik.yog?s.yayik.tur==='yog':yog>=1)))l.push(['ayran',2.2]);
 if(!l.length)return null;for(const q of l){if(q[0]===SEV[tip])q[1]*=2.4;q[1]*=(hv().ist[q[0]]||1)*(q[0]===s.gozde?1.8:1)}
 const z=Math.random(),n=Math.min(l.length,tempo().liste,tip==='cocuk'?1:tip==='asci'?3:s.gun>7&&z<.14?3:z<(s.gun<2?0:.46)?2:1),c=[];
 const al=()=>{let t=l.reduce((a,q)=>a+q[1],0)*Math.random();const i=Math.max(0,l.findIndex(q=>(t-=q[1])<=0));return l.splice(i,1)[0][0]};
 // kesmek ve yayık emek ister, bir listede yalnız biri olur
 const emek=u=>KG[u]||u==='ayran'&&s.raf.ayran.length-bek('ayran')<1;
 for(let i=0;i<n&&l.length;i++){const u=al();if(emek(u))for(let j=l.length;j--;)if(emek(l[j][0]))l.splice(j,1);
  if(KG[u])c.push({u,kg:kg(u)>=1&&Math.random()<(u==='tereyag'?.2:.42)?1:.5});
  else{const cok=u==='sut'?Math.min(sut,n>1?1:Math.random()<.4?2:Math.random()<.14?3:1):['kaymak','lor'].includes(u)?1:['sutlac','dondurma','salep'].includes(u)?(n===1&&s.raf[u].length-bek(u)>=2&&Math.random()<.45?2:1):u==='ayran'&&n===1&&Math.random()<.35?2:1;for(let j=0;j<Math.max(1,Math.floor(cok));j++)c.push({u})}}
 return c;
}
// Düğün evinin uzun listesi: elde olandan ve bugün yapılabilecekten seçilir, en çok beş kalem
function dugunListe(){
 const s=G.s,l=[{u:'sut'},{u:'sut'}];
 if(sah('yogurt'))l.push({u:'yogurt'});
 for(const u of['kasar','peynir','tereyag'])if(l.length<5&&sah(u)&&kgVar(u)>=1){l.push({u,kg:1});break}
 if(s.raf.kaymak.length)l.push({u:'kaymak'});if(l.length<5&&sah('ayran'))l.push({u:'ayran'});if(l.length<4)l.push({u:'sut'});return l.slice(0,5);
}
function gelsin(){
 const s=G.s,yer=[0,1].find(i=>!s.must.some(m=>m.yer===i));if(yer===undefined)return false;
 if(s.olay==='dugun'&&!s.dugun){
  s.dugun=1;s.gel++;const sab=AYAR.olay.dugun.sabir;s.must.push({tip:'gelin',yer,s:dugunListe(),sab,kal:sab,gir:0,cik:0,ruh:0,f:rnd(9),ucret:0,k:1,hos:0,kat:AYAR.olay.dugun.kat,soz:pick(SOZ.dugun)});Ses.cal('dugun');return true}
 if(s.olay==='denetim'&&!s.dugun){ // zabıta: tam tartı ve temiz dükkân ister
  s.dugun=1;s.gel++;const u=Object.keys(KG).find(u=>kgVar(u)>=1),sab=AYAR.olay.denetim.sabir;s.must.push({tip:'zabita',yer,s:u?[{u,kg:.5}]:[{u:'sut'}],sab,kal:sab,gir:0,cik:0,ruh:0,f:rnd(9),ucret:0,k:1,hos:0,soz:pick(SOZ.denetim)});Ses.cal('kapi');return true}
 const kul=s.must.map(m=>m.tip).concat(s.sonTip||[]),aday=tipler().filter(t=>!kul.includes(t)),tip=pick(aday.length?aday:TIP.filter(t=>!kul.includes(t))),l=siparisSec(tip);if(!l)return false;
 const sab=(Math.max(56,(s.gun===1?95:76)-s.gun*2)+l.length*9)*(olayE().sabir&&!['dugun','denetim'].includes(s.olay)?olayE().sabir:1)*hv().sabir*yukD('sira')*({genc:.8,kedici:1.25,turist:1.1}[tip]||1);
 const y=siparisYaz(l),m={tip,yer,s:l,sab,kal:sab,gir:0,cik:0,ruh:0,f:rnd(9),ucret:0,k:1,hos:0,soz:''};
 m.soz=sozSec(l.length>2||(l.length>1&&Math.random()<.5)?SOZ.coklu:SOZ[s.olay+'M']&&Math.random()<.3?SOZ[s.olay+'M']:SOZ[s.hava+'M']&&Math.random()<.34?SOZ[s.hava+'M']:(s.dost[tip]||0)>=AYAR.dost[0]&&Math.random()<.4?SOZ.dost:Math.random()<.55?SOZ.kisi[tip]:SOZ.genel,y);
 if(s.gun>1&&!s.must.some(q=>q.soh!==undefined&&!q.sohB)&&Math.random()<.42){const i=sohbetSec(tip);if(i>=0)m.soh=i}
 s.sonTip=tip;s.gel++;s.must.push(m);Ses.cal('kapi');Ses.cal(s.hava==='kar'?'karda':'adim');Ses.cal(s.hava==='kar'?'karda':'adim',0,1.05,.28);return true;
}
// Ürünü kim istiyor? Dokununca ona gider.
const isteyen=u=>G.s.must.filter(m=>!m.cik&&m.gir>.5&&m.s.some(q=>q.u===u&&!q.ok)).sort((a,b)=>a.kal/a.sab-b.kal/b.sab)[0];
function ver(m,u){
 const s=G.s,q=m.s.find(z=>z.u===u&&!z.ok);
 if(!q){m.soz=sozSec(SOZ.yanlis);Ses.cal('olmadi');return false}
 let k=1,n=0;
 if(KG[u]){
  const t=s.terazi;if(!t||t.u!==u){bildir('Önce tepside kes, sonra tart');Ses.cal('olmadi');return false}
  const f=t.kg/q.kg-1;
  if(f<-.13){m.soz=sozSec(SOZ.eksik);Ses.cal('olmadi');return false}
  n=fiyat(u)*q.kg;k=t.k;if(Math.abs(f)<=.07){m.hos=1;m.not='tam';say('tam')}else if(f>.2)m.not='bol';s.terazi=null;
 }else{const r=s.raf[u];if(!r.length)return false;k=r.shift();n=fiyat(u)}
 q.ok=1;malzeme(u,q.kg);n=Math.round(n*(.55+.45*k)*(m.kat||1));m.k=Math.min(m.k,k);m.ucret+=n;oz().kazanc+=n;oz().sat++;say('s_'+u);para(n,MX(m)+104,L.yw-150);Ses.cal('para');
 if(m.s.every(z=>z.ok)){
  const o=m.kal/m.sab;m.cik=.01;m.ruh=m.k>.62?1:0;oz().must++;say('must');if(m.tip==='gelin'&&!m.eksik)say('dugun');if(m.tip==='zabita')denetimBitti(m);else if(m.ruh>0)dostluk(m);
  m.soz=sozSec(m.not==='tam'?SOZ.tam:m.not==='bol'?SOZ.bol:m.k>.88?SOZ.iyi:m.k>.62?SOZ.orta:SOZ.zayif);
  const b=m.k>.62&&(o>.5||m.hos)?Math.max(2,Math.round(m.ucret*(.08+(m.hos?.08:0)+(o>.7?.06:0)+(m.tatli?.05:0))*(olayE().bahsis||1)*hv().bahsis*(m.tatli?1.6:1)*(m.tip.startsWith('turist')?1.5:1))):0;
  if(b){s.para+=b;oz().bahsis+=b;yaz('bahşiş +'+b,MX(m)+104,L.yw-108,'#85a193');Ses.cal('bahsis')}
  s.sonraki=Math.min(s.sonraki,rnd(1.5,3.2));
 }else m.soz=kaldiSoz(m);
 return true;
}
// Memnun giden müşteri zamanla dost olur, arada bir hediye getirir
function dostluk(m){
 const s=G.s,t=m.tip==='turist2'?'turist':m.tip,n=s.dost[t]=(s.dost[t]||0)+1,i=AYAR.dost.indexOf(n);if(i<0||t==='gelin')return;
 const h=AYAR.hediye[i];s.para+=h;oz().bahsis+=h;m.soz=pick(SOZ.hediye[i]);G.kalp={sn:G.sn,x:MX(m)};yaz('hediye +'+h,MX(m)+60,L.yw-190,'#e8a9a0');Ses.cal('hediye');if(!i)say('dost')}
function denetimBitti(m,gec){
 const s=G.s,q=AYAR.olay.denetim,ol=!gec&&!oz().tas&&m.k>.62&&!m.eksik&&(m.not==='tam'||!m.s.some(z=>z.kg));
 if(ol){s.para+=q.odul;oz().bahsis+=q.odul;say('denetim');bildir('Denetim tamam: +'+q.odul+' ₺ temizlik ödülü');Ses.cal('hediye')}
 else{const c=Math.min(s.para,q.ceza);s.para-=c;oz().ceza+=c;bildir((gec?'Zabıta bekletildi':oz().tas?'Kazan taşmış, tezgâh kirli':m.eksik?'Ürün eksikti':'Tartı tam değildi')+': -'+c+' ₺');Ses.cal('olmadi')}
}
// Müşterinin sorusu. c: [cevap, karşılığı, ne kazandırır]
function sohbetSec(tip){const s=G.s,l=SOHBET.map((q,i)=>[q,i]).filter(([q,i])=>i!==s.sonSoh&&(!q.t||q.t.includes(tip))&&(!q.h||q.h===s.hava)&&(!q.u||sah(q.u)));if(!l.length)return -1;const o=l.filter(([q])=>q.t);return pick(o.length&&Math.random()<.65?o:l)[1]}
function sohbetAc(m){if(!m||m.cik||m.soh===undefined||m.sohB)return;G.sohbet=m;m.onSoz=m.soz;m.soz=SOHBET[m.soh].s;Ses.cal('tikla')}
function sohbetCevap(i){
 const m=G.sohbet,s=G.s;if(!m)return;const c=SOHBET[m.soh].c[i];if(!c)return;m.sohB=1;s.sonSoh=m.soh;G.sohbet=null;G.kalp={sn:G.sn,x:MX(m)};let y=c[1];
 if(c[2]==='yanlis'){G.kalp=null;Ses.cal('tikla')}else{m.kal=Math.min(m.sab,m.kal+m.sab*.3);m.tatli=1;Ses.cal('hazir');say('sohbet')}
 if(c[2]==='haber')y=HAVA[s.yarinHava??=havaSec(s.gun+1)].yarin;m.soz=y;m.sozSn=G.sn;
}
// Uzun listede kalanlar tek tek sayılmaz, resimlerden okunur
const kaldiSoz=m=>m.s.filter(q=>!q.ok).length>2?pick(SOZ.liste):sozSec(SOZ.kaldi,siparisYaz(m.s));
const elde=q=>KG[q.u]?kgVar(q.u)>=q.kg*.87:G.s.raf[q.u].length>0;
// Elde olmayan ürünü müşteriye söylemek: onu almadan gider, kızmaz.
const yokMu=m=>!m.cik&&m.kal/m.sab<.72&&m.s.some(q=>!q.ok&&!elde(q));
function yokDe(m){
 const s=G.s;m.eksik=1;m.s=m.s.filter(q=>q.ok||elde(q));Ses.cal('tikla');
 if(m.s.every(q=>q.ok)){m.cik=.01;m.ruh=0;m.soz=sozSec(SOZ.yok);if(m.ucret)oz().must++;s.sonraki=Math.min(s.sonraki,2)}else m.soz=kaldiSoz(m);
}
function satisAdim(dt){
 const s=G.s;s.t+=dt;
 for(const m of s.must){
  if(m.gir<1){m.gir=Math.min(1,m.gir+dt*2);continue}
  if(m.cik){m.cik+=dt*(m.cik>.02?.75:.6);continue}
  if(G.sohbet!==m)m.kal-=dt*tempo().sabir;if(m.kal<=0){m.cik=.01;if(m.tip==='zabita')denetimBitti(m,1);m.ruh=-1;m.soz=sozSec(SOZ.gec);oz().kac++;Ses.cal('olmadi');s.sonraki=Math.min(s.sonraki,2.5)}
 }
 s.must=s.must.filter(m=>m.cik<1.35);if(G.sohbet&&(!s.must.includes(G.sohbet)||G.sohbet.cik))G.sohbet=null;
 const acik=s.t<satisSure(),sik=(olayE().sik||1)*hv().sik*tempo().sik;s.sonraki-=dt;
 if(acik&&s.sonraki<=0){const once=s.must.length;if(gelsin())s.sonraki=rnd(...(s.gun===1?[8,12]:[5.5,9]))*sik;else s.sonraki=1.2;if(!once&&!s.must.length)G.bosSn=(G.bosSn||0)+1;else G.bosSn=0}
 // Satacak bir şey ve sağılacak süt kalmadıysa gün erken biter, kimse boşuna beklemez.
 const tukendi=acik&&!s.must.length&&G.bosSn>=3;
 if(!s.must.length&&(!acik||tukendi)){if(!G.kapanis){G.kapanis=2;bildir(tukendi?'Hepsi satıldı, dükkânı kapatıyoruz':'Akşam oldu, dükkânı kapatıyoruz')}else if((G.kapanis-=dt)<=0){G.kapanis=0;gunuKapat()}}else G.kapanis=0;
}
/* ---- kesme ve terazi ---- */
// Tahtadaki kalıp: terazideki neyse o, yoksa en acele isteneni, yoksa son seçilen
function kesU(){
 const s=G.s;if(s.terazi)return s.terazi.u;let u=null,o=9;
 for(const m of s.must)if(!m.cik)for(const q of m.s)if(KG[q.u]&&!q.ok&&s.raf[q.u].length&&m.kal/m.sab<o){o=m.kal/m.sab;u=q.u}
 return u||(s.raf[G.blok].length?G.blok:Object.keys(KG).find(k=>s.raf[k].length)||G.blok);
}
// Terazideki parça vitrine döner
function teraziGeri(){const s=G.s,t=s.terazi;if(!t)return;s.terazi=null;const b=s.raf[t.u][0];if(b&&b.kg+t.kg<=AYAR.peynir.kg+.001)b.kg+=t.kg;else s.raf[t.u].unshift({kg:t.kg,k:t.k});Ses.cal('tahta')}
function kes(kg){ // sağdan kesilen parça
 const s=G.s,u=kesU(),b=s.raf[u][0];if(!b)return false;
 kg=Math.min(b.kg,kg);if(b.kg-kg<.1)kg=b.kg;if(kg<.04)return false;
 b.kg-=kg;if(b.kg<=.001)s.raf[u].shift();
 const t=s.terazi||(s.terazi={u,kg:0,k:b.k});t.k=(t.k*t.kg+b.k*kg)/(t.kg+kg);t.kg+=kg;Ses.cal('kes');return kg;
}
/* ---- yayık: yoğurttan ayran, kaymaktan tereyağı ---- */
function yayigaKoy(ne){
 const s=G.s,y=s.yayik,ret=m=>{bildir(m);Ses.cal('olmadi');return false};
 if(y.kalip)return ret('Önce tereyağını kalıba bas');
 if(ne==='kay'){
  if(!sah('tereyag'))return ret('Tereyağı yapmayı daha öğrenmedin');
  if(y.yog&&y.tur!=='kay')return ret('Yayıkta ayran var, önce onu bitir');
  if(y.yog&&(y.n>=AYAR.tereyag.kaymak||y.cal>.4))return ret('Yayık dolu, kolu çek');
  if(!s.raf.kaymak.length)return ret('Vitrinde kaymak yok');
  if(s.raf.tereyag.length>=rafMax('tereyag'))return ret('Vitrinde tereyağına yer yok');
  s.raf.kaymak.shift();Object.assign(y,{yog:1,tur:'kay',n:y.yog?y.n+1:1,k:1});Ses.cal('maya');return true;
 }
 if(ne==='yog'){
  if(!sah('ayran'))return ret('Ayran yapmayı daha öğrenmedin');
  if(y.yog)return ret(y.tur==='kay'?'Yayıkta tereyağı var, önce onu bitir':'Yayıkta zaten yoğurt var');
  if(!s.raf.yogurt.length)return ret('Ayran için vitrinde yoğurt yok');
  if(s.raf.ayran.length+AYAR.ayran.bardak>rafMax('ayran'))return ret('Önce hazır ayranları sat');
  Object.assign(y,bosYayik(),{k:s.raf.yogurt.shift(),yog:1});Ses.cal('dok');return true;
 }
 if(ne==='su'&&y.tur==='kay'&&y.yog)return ret('Tereyağına su gerekmez');
 if(y[ne])return false;y[ne]=1;Ses.cal(ne==='tuz'?'tuz':'dok');return true;
}
// Kol çekildikçe. Ayran olunca 'ayran', yağ toplanınca 'kalip' döner.
function yay(m){
 const s=G.s,y=s.yayik;if(!y.yog||y.kalip)return false;y.cal+=m/((y.tur==='kay'?2100:1500)*yukD('yayik'));if(m>3)Ses.cal('yay',.2);
 if(y.cal<1)return false;
 if(y.tur==='kay'){y.kalip=1;y.cal=1;Ses.cal('hazir');return 'kalip'}
 const k=y.k*(y.su?1:.7)*(y.tuz?1:.8);if(!y.su||!y.tuz)bildir(!y.su?'Ayran koyu oldu, su koymadın':'Ayran tuzsuz oldu');
 for(let i=0;i<AYAR.ayran.bardak;i++)s.raf.ayran.push(k);s.yayik=bosYayik();Ses.cal('hazir');say('ayran',AYAR.ayran.bardak);return 'ayran';
}
// Tereyağını oyma kalıba basmak
function kalipBas(m){
 const s=G.s,y=s.yayik;if(!y.kalip)return false;y.bas=Math.min(1,y.bas+m);if(y.bas<1)return false;
 s.raf.tereyag.push({kg:AYAR.tereyag.kg*y.n,k:y.tuz?1:.85});if(!y.tuz)bildir('Tereyağı hazır, tuzsuz oldu');s.yayik=bosYayik();G.yeniRaf={u:'tereyag',sn:G.sn};G.blok='tereyag';Ses.cal('tahta');Ses.cal('hazir');say('tereyag');return true;
}
/* ---- dağıtım ---- */
function siparisKur(){
 const s=G.s;s.siparis=[];s.arabaGitti=0;if(!sah('araba'))return;
 const n=inekler().length,pey=kgVar('peynir'),kas=kgVar('kasar'),tel=[],k=[];
 // Bakkal kalıp peynir alır, kahvaltıcı kaymaksız, tereyağsız kapı açmaz
 const kalip=kas>=1&&(pey<1||Math.random()<.6)?{u:'kasar',kg:1}:pey>=1?{u:'peynir',kg:1}:null;
 const S1=Array.from({length:Math.min(3,1+n-(kalip?1:0))},()=>({u:'sut'}));if(kalip)S1.push(kalip);k.push({ad:'Bakkal',s:S1});
 const S2=[{u:sah('yogurt')?'yogurt':'sut'}];S2.push(s.raf.kaymak.length?{u:'kaymak'}:pey>=2.5?{u:'peynir',kg:1}:{u:'sut'});if(kgVar('tereyag')>=.5)S2.push({u:'tereyag',kg:.5});k.push({ad:'Kahvaltıcı',s:S2});
 if(s.raf.sutlac.length>1&&Math.random()<.6)k.push({ad:'Lokanta',s:[{u:'sutlac'},{u:'sutlac'},{u:s.raf.lor.length?'lor':'sut'}]});
 else if(n>1)k.push({ad:'5 numara',s:[{u:'sut'},{u:sah('yogurt')&&Math.random()<.6?'yogurt':'sut'}]});
 s.siparis=k;
}
const kasaTam=q=>q.s.every(z=>z.ok);
function kasayaKoy(q,u){
 const s=G.s,z=q.s.find(z=>z.u===u&&!z.ok);if(!z){bildir('Bu kasada '+ad2(u)+' istenmiyor');Ses.cal('olmadi');return false}
 if(KG[u]){const b=s.raf[u].find(p=>p.kg>=z.kg-.02);if(!b){bildir((z.kg===1?'Bir kiloluk ':'Yarım kiloluk ')+ad2(u)+' yok');Ses.cal('olmadi');return false}b.kg-=z.kg;z.k=b.k;s.raf[u]=s.raf[u].filter(p=>p.kg>.02)}
 else{if(!s.raf[u].length)return false;z.k=s.raf[u].shift()}
 z.ok=1;Ses.cal({sut:'sise',yogurt:'comlek',kaymak:'comlek',sutlac:'comlek',lor:'comlek'}[u]||'tahta');if(kasaTam(q))Ses.cal('hazir');return true;
}
// Kasadan geri alınan ürün rafa döner
function kasadanAl(q){for(const z of q.s)if(z.ok){z.ok=0;if(KG[z.u])G.s.raf[z.u].push({kg:z.kg,k:z.k});else G.s.raf[z.u].unshift(z.k)}}
function arabaGonder(){
 const s=G.s;if(s.arabaGitti||!s.siparis.length)return 0;let n=0;
 for(const q of s.siparis){if(kasaTam(q)){for(const z of q.s){n+=fiyat(z.u)*(z.kg||1)*(.55+.45*z.k);malzeme(z.u,z.kg)}}else kasadanAl(q)}
 if(s.siparis.every(kasaTam))say('yol');
 n=Math.round(n*yukD('araba'));s.arabaGitti=1;G.arabaSn=G.sn;G.arabaPara=n;s.para+=n;oz().dagitim+=n;if(n)Ses.cal('motor');sakla();return n;
}
/* ---- günün evreleri ---- */
function dukkanAc(){
 const s=G.s;if(s.evre!=='sabah')return;
 if(sah('araba')&&!s.arabaGitti){const n=arabaGonder();bildir(n?'Araba yola çıktı, dükkân açıldı':'Dükkân açıldı, bugün dağıtım olmadı')}else if(G.gor!=='dukkan')bildir('Dükkân açıldı, müşteri geliyor');
 Object.assign(s,{evre:'satis',t:0,sonraki:sah('araba')?2.6:1.2});G.acilisSn=G.sn;G.bosSn=0;G.kapanis=0;Ses.cal('kepenk');sakla();
}
function gunuKapat(){
 const s=G.s,o=s.ozet;
 teraziGeri();s.kacak=null;s.olay=null;s.yarin=olaySec();s.yarinHava??=havaSec(s.gun+1);
 if(!o.kac&&o.must>=6)say('guler');if(!o.tas&&o.must>=4)say('tasmaz');
 o.yem=Math.min(s.para,s.inek.reduce((a,i)=>a+AYAR.yem[i.ir],0));s.para-=o.yem;o.malz=Math.min(s.para,Math.round(o.malz));s.para-=o.malz;if(!kademe('buz')){s.raf.ayran=[];s.raf.salep=[]}s.must=[];s.evre='aksam';G.sohbet=null;G.kartS=0;ozelAksam();
 G.ekran='aksam';G.aksamSn=G.sn;G.yazi=[];G.panel=null;Ses.cal('gunsonu');Ses.buharSesi(0);sakla();
}
const satinAlinir=q=>!sah(q.id)&&G.s.gun>=q.gun&&(!q.once||sah(q.once));
function satinAl(q){
 const s=G.s;if(!satinAlinir(q)||s.para<q.bedel){Ses.cal('olmadi');return false}
 s.para-=q.bedel;s.sahip[q.id]=1;Ses.cal('para');
 if(q.inek){s.inek.push({ir:q.inek,dol:s.evre==='aksam'?0:.1,kal:s.evre==='aksam'?0:gunluk()-.1});Ses.moo(q.inek,0,.35)}
 else Ses.cal('hediye');bg={};modDuzelt();basariBak();sakla();return true;
}
function yeniGun(){
 const s=G.s;s.gun++;Object.assign(s,{evre:'sabah',t:0,must:[],gel:0,sonraki:2,dugun:0,ozet:yeniOzet(),hava:s.yarinHava||'acik',yarinHava:null,teklif:null});gozdeSec();
 for(const i of s.inek){i.dol=Math.max(i.dol,.5);i.kal=Math.max(0,gunluk()-i.dol)}
 for(const q of s.yuva)if(q?.u==='yogurt')q.t=1;
 G.ekran='yukleme2';yuvaAdim(0);mahzenAdim();for(const q of s.mut.firin)if(q)q.t=Math.min(q.t,1);olayBasla(s.yarin);s.yarin=null;siparisKur();ekranAc('ahir');ozelSabah();Ses.cal('horoz');if(s.hava==='yagmur')Ses.cal('gok',0,1,3.2);if(s.kacak)Ses.cal('kapi',0,1,1.8);else Ses.moo('',0,2.4);olayGoster();basariBak();sakla();
}
const gozdeSec=()=>{const s=G.s,l=SIRA.filter(u=>u!=='sut'&&u!==s.gozde&&sah(u));s.gozde=s.gun>2&&l.length>1?pick(l):null};
function havaSec(g){if(g<3)return'acik';if(G.test)return({sicak:'yagmur',yagmur:'kar',kar:'ruzgar',ruzgar:'acik'})[G.s.hava]||'sicak';const h=mevsim(g).hava;let t=Object.values(h).reduce((a,b)=>a+b,0)*Math.random();for(const k in h)if((t-=h[k])<=0)return k;return'acik'}
/* ---- özel sipariş: akşam gelir, birkaç gün içinde sepet dolarsa iyi öder ---- */
// Süresi geçen sepet boşalır, konanlar rafa döner
function ozelSabah(){const s=G.s;if(!s.ozelS||s.gun<=s.ozelS.son)return;for(const q of s.ozelS.l)for(let j=0;j<q.v;j++)if(s.raf[q.u].length<rafMax(q.u))s.raf[q.u].push(KG[q.u]?{kg:1,k:1}:1);bildir('Sepet yetişmedi, '+OZEL[s.ozelS.i].ad+' üzüldü');s.ozelS=null}
function ozelAksam(){
 const s=G.s;G.ozelNot=s.ozelS&&s.gun>=s.ozelS.son?'Sepet için son akşam, sabaha kadar tamamla!':'';
 if(s.ozelS||s.gun<AYAR.ozel.gun||Math.random()>AYAR.ozel.sans)return;
 const l=OZEL.map((q,i)=>[q,i]).filter(([q,i])=>i!==s.sonOzel),[o,i]=pick(l),u=SIRA.filter(k=>k!=='ayran'&&k!=='salep'&&(k==='sut'||sah(k)));u.sort(()=>Math.random()-.5);
 const bu=Math.min(4,1+Math.floor(s.gun/8)),t=u.slice(0,s.gun>14?3:2).map(u=>({u,v:0,n:KG[u]?(u==='tereyag'?1:Math.min(3,1+Math.floor(bu/2))):2+bu+(Math.random()*2|0)}));
 const d_=t.reduce((a,q)=>a+q.n*AYAR.fiyat[q.u],0);s.teklif={i,l:t,son:s.gun+3,odul:Math.round(d_*AYAR.ozel.kat/10)*10};
}
function teklifAl(ol){const s=G.s;if(ol&&s.teklif){s.ozelS=s.teklif;s.sonOzel=s.teklif.i;Ses.cal('hazir')}s.teklif=null;sakla()}
// Sepete raftan koymak
function ozelKoy(i){
 const s=G.s,o=s.ozelS,q=o?.l[i];if(!q||q.v>=q.n)return false;let n=0;
 if(KG[q.u])while(q.v<q.n){let k=1;const top=s.raf[q.u].reduce((a,b)=>a+b.kg,0);if(top<.98)break;for(const b of s.raf[q.u]){const a=Math.min(k,b.kg);b.kg-=a;k-=a;if(k<.01)break}s.raf[q.u]=s.raf[q.u].filter(b=>b.kg>.02);q.v++;n++}
 else while(q.v<q.n&&s.raf[q.u].length){s.raf[q.u].shift();q.v++;n++}
 if(!n){bildir('Rafta '+ad2(q.u)+' yok');Ses.cal('olmadi');return false}malzeme(q.u,n);Ses.cal('kasa');
 if(o.l.every(q=>q.v>=q.n)){s.para+=o.odul;oz().ozel+=o.odul;const t=OZEL[o.i].tip;s.dost[t]=(s.dost[t]||0)+1;say('ozel');bildir('Özel sipariş tamam: +'+o.odul+' ₺');Ses.cal('para');Ses.cal('hediye');s.ozelS=null;G.panel=G.onceki;G.onceki=null}
 sakla();return true;
}
function modDuzelt(){if(!kesVar()&&yayVar())G.mod='yayik';else if(!yayVar())G.mod='kes'}
/* ---- günlük olaylar ----
   Akşamdan seçilir ki oyuncu hazırlanabilsin. Kaçan inek sürprizdir, akşam söylenmez. */
const OLAY={
 pazar:{ad:'Bugün pazar kuruluyor',alt:['Köy meydanı kalabalık.','Müşteri bol, vitrini dolu tut!'],yarin:'Yarın köyde pazar var, vitrini doldur.'},
 kacak:{ad:'kaçmış!',alt:['Ahır kapısı açık kalmış.','Çanını çal, sesine gelsin.']},
 dugun:{ad:'Köyde düğün var',alt:['Gelin uzun bir listeyle gelecek.','Yetiştirirsen bir buçuk katını öder.'],yarin:'Yarın düğün var, gelin alışverişe gelecek.'},
 kafile:{ad:'Turist otobüsü geldi',alt:['Köyü gezmeye gelmişler.','Bahşişi bol bırakırlar.'],yarin:'Yarın köye turist otobüsü gelecek.'},
 denetim:{ad:'Bugün denetim var',alt:['Zabıta ilk gelen olacak.','Sütü taşırma, tartıyı tam tut.'],yarin:'Yarın denetim var, tartıyı tam tut.'},
 kesinti:{ad:'Elektrik kesik',alt:['Makineler ağır çalışıyor.','Bugün elle sağmak daha hızlı.']},
 buzagi:{ad:'buzağıladı!',alt:['Ahırda minik bir misafir var.','Annesinin sütü bugün çok bol.']}};
function olaySec(){
 const s=G.s,d_=s.gun+1;if(G.test)return{pazar:'kafile',kafile:'kacak',kacak:'dugun',dugun:'denetim',denetim:'kesinti',kesinti:'buzagi'}[s.sonOlay]||'pazar';
 if(d_<AYAR.olay.gun||Math.random()>AYAR.olay.sans)return null;
 const l=Object.keys(OLAY).filter(k=>k!==s.sonOlay&&(k!=='dugun'||sah('yogurt'))&&(k!=='denetim'||kesVar()&&d_>6)&&(k!=='kafile'||d_>5)&&(k!=='buzagi'||s.inek.length>1));return pick(l);
}
function olayBasla(k){
 const s=G.s;s.olay=k||null;s.kacak=null;s.dugun=0;if(!k)return;s.sonOlay=k;
 if(k==='kacak'){const i=Math.floor(Math.random()*Math.min(3,s.inek.length));s.kacak={i,p:0};s.inek[i].dol=0;s.inek[i].kal=gunluk()}
 if(k==='buzagi'){const l=inekler(),q=pick(l);s.buzagi=q.ir;q.kal+=2}
}
const olayGoster=()=>{if(G.s.olay||G.s.gun>2)G.panel='olay'};
// Çan çaldıkça kaçak inek yaklaşır
function canCal(){
 const s=G.s,k=s.kacak;if(!k)return false;k.p=Math.min(1,k.p+1/AYAR.olay.can);G.canSn=G.sn;Ses.cal('kapi',.12,1+k.p*.12);
 if(k.p<1)return false;const q=s.inek[k.i];s.kacak=null;G.dondu={i:k.i,sn:G.sn};q.dol=.35;q.kal=Math.max(0,gunluk()-.35);Ses.moo(q.ir,0,.3);Ses.cal('hazir');bildir(INEK_AD[q.ir]+' eve döndü!');say('kacak');sakla();return true;
}

/* ---- her kare ---- */
let sakSure=0;
function guncel(dt){
 G.kayma=Math.max(0,G.kayma-dt*5);G.tasma=Math.max(0,(G.tasma||0)-dt*.9);
 for(const y of G.yazi)y.o-=dt;G.yazi=G.yazi.filter(y=>y.o>0);
 for(const p of G.par){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=520*dt;p.o-=dt*1.8}G.par=G.par.filter(p=>p.o>0);
 for(const u of G.ucan){u.t+=dt;if(u.t>=u.sure&&!u.son){u.son=1;u.bit?.()}}G.ucan=G.ucan.filter(u=>!u.son);
 if(G.bilgi.length){G.bilgi[0].o-=dt*(G.bilgi.length>1?2:1);if(G.bilgi[0].o<=0)G.bilgi.shift()}
 if(G.kutla.length){const k=G.kutla[0];if(!k.t){Ses.cal('hediye');k.t=.001}k.t+=dt;if(k.t>3.4)G.kutla.shift()}
 G.sis=G.sis.map(v=>v?v+dt>.95?0:v+dt:0);
 Ses.ortam();if(G.ekran!=='oyun'||G.panel)return;
 const s=G.s;if((G.gor==='ahir'||G.gor==='sagim')&&Math.random()<dt*.06)Ses.cal('tavuk',8);
 if(s.kacak)s.kacak.p=Math.max(0,s.kacak.p-dt*.05);
 for(const[j,i]of s.inek.entries()){if(kacakMi(j))continue;const v=Math.min(dt/yukD('sagim')*(s.olay==='kesinti'?olayE().sagim:1),i.kal,1-i.dol);if(v>0){i.dol+=v;i.kal-=v}}
 kazanAdim(dt);yuvaAdim(dt);firinAdim(dt);cirakAdim(dt);if(s.hava==='yagmur'&&Math.random()<dt*.02)Ses.cal('gok',14);Ses.surekli('ates',mutfakVar()?(G.gor==='mutfak'?1:0)*(s.mut.firin.some(Boolean)?1:.55):0);
 const k=s.kazan;Ses.buharSesi(k.sut>0&&!k.hazir?(G.gor==='kazan'?1:.35):0);if(k.sut>0&&k.isi>=1&&!k.hazir&&Math.random()<dt*(G.gor==='kazan'?9:4))Ses.cal('fokur',.07);
 if(s.evre==='sabah'){if(s.gun>1){s.t+=dt;const kal=sabahSure()-s.t;if(kal<15&&kal+dt>=15)bildir('Dükkân birazdan açılıyor');if(kal<=0)dukkanAc()}}
 else if(s.evre==='satis')satisAdim(dt);
 if((sakSure+=dt)>4){sakSure=0;sakla()}
}
