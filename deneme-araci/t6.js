const {ac}=require('./oyun'),{oyna}=require('./bot'),assert=require('assert');
const bas=o=>{o.kare();o.adim(1);const b=o.ev('girisDugme()');o.tik(b.ana[0]+100,b.ana[1]+40)};
(async()=>{
 { // hiçbir şey yapmayan oyuncu
  const o=await ac({dpr:1});bas(o);const{G,L}=o;let gun=[];
  for(let i=0;i<4;i++){G.panel=null;o.tik(520,o.ev('AL')+50);o.adim(1);if(G.s.gun===1)o.tik(L.ac[0]+100,L.ac[1]+30);let t=0;while(G.ekran==='oyun'&&t++<600)o.adim(1);gun.push([G.s.gun,G.s.para,G.s.ozet.kac,t]);o.adim(1);o.ev('ciz()');o.tik(L.sabah[0]+90,L.sabah[1]+30);o.adim(1)}
  console.log('boş oyuncu (gün, para, kaçan, sn)',JSON.stringify(gun),G.s.gun,G.ekran)}
 { // para 0
  const o=await ac({dpr:1});bas(o);o.G.s.para=0;o.G.ciz=()=>{};const r=oyna(o,2,{cimri:1});console.log('para 0 ile başlayan',r.map(q=>q.para))}
 { // taşma: süt bitene kadar karıştırma
  const o=await ac({dpr:1});bas(o);const{G}=o;G.s.kazan={sut:1,isi:1,kopuk:.9,kay:.1,hazir:0};o.adim(3);console.log('tek şişelik süt taşınca',JSON.stringify(G.s.kazan),G.s.ozet.tas);G.s.kazan={sut:8,isi:0,kopuk:0,kay:0,hazir:0};o.adim(20);console.log('hiç karıştırılmayan 8 şişe',JSON.stringify(G.s.kazan),G.s.ozet.tas)}
 { // kapat aç
  const depo=new Map(),o=await ac({dpr:1,depo});bas(o);o.G.ciz=()=>{};oyna(o,2);
  while(!(o.G.s.evre==='satis'&&o.G.s.must.length)){if(o.G.ekran==='aksam')break;o.G.panel=null;o.adim(1)}
  o.adim(3);o.olay('pagehide');const a=JSON.stringify(o.G.s);
  const p=await ac({dpr:1,depo});p.kare();const b=p.ev('girisDugme()');p.foto('g-devam');p.tik(b.ana[0]+100,b.ana[1]+40);
  const q=p.G.s,z=JSON.parse(a);console.log('kapat aç',z.gun===q.gun,z.para===q.para,z.must.length===q.must.length,q.evre,p.G.gor,'süre farkı',(q.t-z.t).toFixed(2));p.foto('g-devam2');
  // test asıl kayda dokunmuyor
  const once=depo.get('moolk-kayit');const r=await ac({dpr:1,depo});r.kare();const c=r.ev('girisDugme()');r.tik(c.test[0]+100,c.test[1]+30);r.G.ciz=()=>{};oyna(r,1);r.olay('pagehide');console.log('deneme gününden sonra kayıt aynı',depo.get('moolk-kayit')===once,'deneme günü',r.G.s.gun);
  if(r.G.ekran==='aksam'){r.adim(1);r.tik(r.L.sabah[0]+90,r.L.sabah[1]+30);r.adim(1)}
  r.G.panel=null;r.tik(560,r.ev('UP')+31);console.log(r.G.panel);r.foto('g-mola');const d=r.ev('panelDugme()');r.tik(d.cik[0]+80,d.cik[1]+30);console.log(r.G.ekran,r.G.s.gun,'=',q.gun,r.G.test);
  const e=r.ev('girisDugme()');r.tik(e.bastan[0]+80,e.bastan[1]+20);r.foto('g-sor');const f=r.ev('panelDugme()');r.tik(f.evet[0]+50,f.evet[1]+30);console.log('baştan',r.G.s.gun,r.G.s.para,r.G.ekran)}
 { // 0.1.0 sürümünün kaydı yeni ürün, yayık ve olay alanları olmadan açılmalı
  const eski={v:1,gun:6,para:900,evre:'satis',t:20,inek:[{ir:'sari',dol:.5,kal:2}],sahip:{yogurt:1,peynir:1,ayran:1,araba:1},gugum:[1],kazan:{sut:4,isi:1,kopuk:.1,kay:.9,hazir:0},kasa:3,tez:null,yuva:[{u:'peynir',k:1,dolu:1,t:.3,gun:6},null,null,null],raf:{sut:[1],yogurt:[1],peynir:[{kg:1.2,k:1}],ayran:[]},terazi:{kg:.4,k:1},yayik:{yog:1,su:1,tuz:0,cal:.3,k:1},must:[{tip:'coban',yer:0,s:[{u:'peynir',kg:.5}],sab:70,kal:60,gir:1,cik:0,ruh:0,f:1,ucret:0,k:1,hos:0,soz:'x'}],sonraki:2,gel:1,siparis:[],arabaGitti:1,ozet:{sat:0,must:0,kac:0,kazanc:0,bahsis:0,dagitim:0,yem:0,tas:0},ders:{}};
  const depo=new Map([['moolk-kayit',JSON.stringify(eski)]]),o=await ac({dpr:1,depo});o.kare();const b=o.ev('girisDugme()');o.tik(b.ana[0]+100,b.ana[1]+40);for(const k of['ahir','kazan','tezgah','dukkan']){o.G.gor=k;o.adim(.5)}o.G.mod='yayik';o.adim(.5);const r=oyna(o,4);console.log('eski kayıt',r.map(q=>[q.gun,q.para]),o.hatalar)}
 // rastgele dokunan maymun
 let n=0;for(let t=1;t<=24;t++){const w=[320,375,390,430,820,1200][t%6],h=[568,667,664,860,1100,700][t%6],o=await ac({w,h,dpr:.5,tohum:t*991,az:t%5===0});o.kare();o.hizli=1;const{G,ev}=o,R=(a,b)=>a+Math.random()*(b-a);const b=ev('girisDugme()');o.tik(b[t%2?'ana':'test'][0]+90,b[t%2?'ana':'test'][1]+30);
  for(let i=0;i<900;i++){const H=ev('H');if(G.ekran==='giris'){const b=ev('girisDugme()');o.tik(b.ana[0]+90,b.ana[1]+30)}
   const p=()=>[R(0,592),R(40,H)];const c=Math.random();if(c<.45)o.tik(...p());else if(c<.9)o.sur([p(),p(),p()],R(.1,.8));else if(c<.93){const g=o.tut([p(),p()]);o.at('pointerdown',50,300,2);o.at('pointermove',50,400,2);o.at('pointercancel',50,400,2);g()}else if(c<.95){o.olay('visibilitychange','doc')}else if(c<.96)G.boyut();else o.adim(R(.5,5));if(i%6===0)ev('ciz()');if(i%90===0&&G.ekran==='oyun'&&!G.panel)G.gor='mutfak';if(i%130===0)G.ahirS=1;
   const s=G.s,bad=x=>!Number.isFinite(x)||x<-1e-6;assert(!bad(s.para)&&!bad(s.kasa)&&!bad(s.kazan.sut)&&!s.inek.some(q=>bad(q.dol)||bad(q.kal)||q.dol>1.0001)&&!s.raf.peynir.some(q=>bad(q.kg))&&['sut','yogurt','ayran','kaymak','lor','sutlac','dondurma','salep'].every(u=>s.raf[u].length<=ev('rafMax')(u)+1)&&!Object.values(s.cins).some(bad)&&!bad(s.mut.pot.sut)&&!bad(s.mut.pot.kar)&&!s.mut.firin.some(q=>q&&bad(q.t))&&!['kasar','tereyag','tulum'].some(u=>s.raf[u].some(q=>bad(q.kg)||q.kg>2.001))&&!bad(s.yayik.n)&&!bad(s.kazan.kaymak)&&s.kasa<=ev('kasaMax()')&&s.kazan.sut<=ev('kazanMax()'),JSON.stringify(s));n++}
  if(o.hatalar.length)console.log(o.hatalar)}
 console.log('maymun hamlesi',n)
})().catch(e=>{console.log(e.stack.slice(0,1500));process.exit(1)});
