/* ============ SAHNELER: yerleşim ve çizim ============ */
const BALON=246;
const L={};
/* Oyun alanı kısa telefonda 714, çentikli uzun telefonda 1002 birimdir. t bu ikisinin arasındaki yerdir. */
function yerlesim(){
 C=AL-SK;const t=cl((C-714)/288),f=(a,b)=>lerp(a,b,t);L.t=t;
 L.mola=[W-66,UP+4,62,54];
 // ahır: üç bölme
 L.bh=C/3;L.is=Math.min(1,(L.bh-66)/272);L.by=i=>SK+L.bh*(i+1)-60;L.ix=lerp(176,228,cl((L.is-.6)/.4));L.gx=496;L.gs=Math.max(.74,L.is);
 // kazan
 L.T1=SK+C*f(.615,.678);L.ks=f(1,1.12);L.sy=AL-f(92,102);L.gug=[[62,L.sy-10],[530,L.sy-10],[530,L.T1-6]];L.gugs=Math.min(1,(L.sy-L.T1-30)/165);
 L.agizY=L.T1+4-248*L.ks;L.sx=[92,180,268,356];
 // tezgâh
 L.rafY=SK+f(134,240);L.rs=f(.84,1.12);
 L.ty=L.rafY+f(66,102);const kh=f(100,124),top=AL-2*kh-24;L.th=top-10-L.ty;L.kasa=[16,L.ty,130,L.th];L.tahta=[160,L.ty,418,L.th];
 // üst sıra kaplar: 0, 1, 2 ve 6 (leğen). alt sıra malzeme: 3, 4, 5
 L.kap=i=>{if(i>2&&i<6)return[16+(i-3)*190,top+kh+9,180,kh];const n=ustN(),w=(560-(n-1)*10)/n;return[16+Math.min(i,3)*(w+10),top,w,kh]};
 L.vx=358;L.vy=L.ty+L.th-f(56,86);L.vs=Math.min(2.35,(L.th-f(112,150))/72);
 L.bitti=[438,L.ty+L.th-62,128,54];L.geri=[172,L.ty+L.th-58,112,48];
 // dükkân
 L.yw=SK+C*f(.47,.481);L.ry=L.yw+f(86,114);L.po=Math.min(1,(L.yw-SK-150)/228);
 L.kt=[14,L.ry+f(62,72),394,0];L.kt[3]=AL-14-L.kt[1];L.pw=268;L.ps=L.kt[3]/160;L.px=52;L.py=L.kt[1]+L.kt[3]*.8;
 L.tx=500;L.te=Math.min(1,(L.kt[3]-62)/222);L.mod=[[420,L.kt[1],80,50],[506,L.kt[1],80,50]];L.sepet=[506,L.kt[1]+58,80,48];L.ahirS=[372,SK+26,186,50];
 L.ac=[126,AL-104,340,84];L.yolla=[16,AL-f(78,94),352,f(66,76)];L.erken=[380,AL-f(78,94),196,f(66,76)];L.kendi=[448,AL-92,130,72];L.gotur=null;L.bekle=null;L.kart=[];L.sabah=[116,H-AP-98,360,84];L.kefe=[L.tx,AL-20-152*L.te];
 L.yayik=[L.kt[0]+L.kt[2]/2,L.kt[1]+L.kt[3]-46,(L.kt[3]-66)/146];
 mutfakYer(f);
 // dağıtım kasaları
 L.kk=i=>[16+i*190,L.ry+f(54,100),180,AL-f(88,126)-L.ry-f(54,100)];
}
const ustN=()=>sah('kasar')||satinAlinir(LISTE.find(q=>q.id==='kasar'))?4:3;
const MX=m=>[166,428][m.yer];
/* ---- üst ve alt şerit ---- */
const EVRE_AD={ahir:'Ahır',mutfak:'Mutfak',sagim:'Sağım',kazan:'Kazan',tezgah:'Tezgâh',dukkan:'Dükkân'};
function ust(){
 const s=G.s,y=UP+31,o=gunOran();
 sp('ust'+UP,0,0,1,[0,0,W,SK+34],()=>{const a=SK-9;let q=`M-10,${a-8}H${W+10}V${a+9}`;for(const[x,b,k]of[[560,10,17],[516,6,12],[470,20,16],[420,7,13],[330,9,17],[286,24,15],[240,8,13],[150,7,15],[108,15,14],[58,8,14],[20,22,14]])q+=`H${x+k}C${x+k-3},${a+9} ${x+k-2},${a+9+b} ${x},${a+9+b}C${x-k+2},${a+9+b} ${x-k+3},${a+9} ${x-k},${a+9}`;q+='H-10Z';const p=P2(q);
  g.save();g.translate(0,6);g.fillStyle='rgba(42,47,58,.16)';g.fill(p);g.restore();boya(p,'#faf8f1',{d:4,w:2.3});boya(kutu(-12,-12,W+24,SK+4,0),MAVI,{d:6,k:'#1f3a55',a:.2,i:.2});
  boya(kutu(12,UP+10,196,42,14),'#faf8f1',{g:0,w:2.2});boya(kutu(W-208,UP+10,136,42,14),'#faf8f1',{g:0,w:2.2});boya(elips(W-187,y,12.5,12.5),'#d6a23a',{g:0,w:2});Y('₺',W-187,y,15,INK);
  boya(kutu(W-62,UP+8,50,46,15),'#c7d8e1',{d:4,w:2.2});for(const q of[-1,1])boya(kutu(W-37+q*8-4.5,UP+19,9,24,3),'#faf8f1',{g:0,w:2})});
 Y(s.gun+'. gün',24,y,22,INK,'left');cubuk(114,y-6,82,12,o,'#d6a23a');sp('gunInek',122+66*o,y+1,1,[-24,-24,48,48],()=>inekBas(0,2,.3,'benek'));
 Y(Math.round(s.para)+'',W-84,y,24,INK,'right');
 const ad=G.gor==='dukkan'&&s.evre==='sabah'&&sah('araba')&&!s.arabaGitti?'Dağıtım':G.gor==='ahir'&&G.ahirS?'Ağıl':EVRE_AD[G.gor],not={pazar:'pazar günü',dugun:'düğün günü',kacak:s.kacak?'inek kayıp':'',kafile:'turist günü',denetim:s.dugun?'':'denetim var',kesinti:'elektrik kesik'}[s.olay]||hv().kisa||(G.test?'deneme günü':'');Y(ad,296,y-(not?7:0),24,'#faf8f1');
 if(not)Y(not,296,y+15,16,'#e7d2ad','center',600);
}
const SEK={ahir:'Ahır',kazan:'Kazan',tezgah:'Tezgâh',mutfak:'Mutfak',dukkan:'Dükkân'};
const sekmeler=()=>Object.keys(SEK).filter(k=>k!=='mutfak'||mutfakVar()),sekmeX=k=>{const l=sekmeler();return W/l.length*(Math.max(0,l.indexOf(k))+.5)};
// Sekmedeki işaret: 2 acele, 1 bakmaya değer
function uyari(i){
 const s=G.s,k=s.kazan;
 if(i==='mutfak'){const t=Math.max(0,...s.mut.firin.map(q=>q?.t||0));return t>=1.45?2:t>=1||s.cins.keci>=AYAR.cins||s.cins.koyun>=AYAR.cins?1:0}
 if(i==='ahir'&&s.kacak)return 2;
 if(i==='ahir')return s.inek.some(q=>q.dol>=1)&&s.gugum.length<AYAR.kazan.sira?1:0;
 if(i==='kazan')return k.sut>0&&!k.hazir&&k.kopuk>.5?2:k.hazir&&k.sut>0||!k.sut&&s.gugum.length?1:0;
 if(i==='tezgah')return s.kasa>=4?1:0;
 return s.must.some(m=>!m.cik&&m.kal/m.sab<.35)?2:s.must.some(m=>!m.cik)?1:0;
}
function alt(){
 const l=sekmeler(),w=W/l.length,sec=l.indexOf(G.gor==='sagim'?'ahir':G.gor);
 sp('alt'+AP,0,AL-10,1,[0,AL-10,W,H-AL+10].map((v,i)=>i===1?0:v),()=>{R(0,3,W,9,0,'rgba(42,47,58,.18)');boya(kutu(-12,10,W+24,H-AL+30,0),MAVI,{d:6,k:'#1f3a55',a:.2,i:.2})});
 l.forEach((sk,i)=>{const ad=SEK[sk],x=w*i+w/2,on=i===sec,u=on?0:uyari(sk),y=AL+(on?-12:10)+(u===2&&!az?Math.sin(G.sn*14)*2:0),h=on?110:84;
  sp('sek'+sk+on+l.length,x-w/2,y,1,[-4,-22,w+8,h+30],()=>{boya(kutu(6,0,w-12,h,18),on?'#faf8f1':'#c7d8e1',{d:5,w:2.4});
   yer(w/2,h/2-(on?14:17),(on?1.08:.8)*(l.length>4?.92:1),()=>({ahir:()=>inekBas(0,4,.62),kazan:()=>yer(0,26,.24,()=>kazanKap(0)),tezgah:()=>{comlek(-13,28,.62);kapakSade(22,16,1)},mutfak:()=>yer(0,27,.33,()=>tencere()),dukkan:()=>sise(0,30,.52)})[sk]());Y(ad,w/2,h-17,(on?23:20)-(l.length>4?2:0),INK)});
  if(u){const X=x+w/2-20,Y0=y+8;boya(elips(X,Y0,14,14),u===2?'#a7251f':'#da9e47',{g:0,w:2.2});Y('!',X,Y0,21,'#faf8f1')}});
}
const kapakSade=(x,y,s)=>yer(x,y,s,()=>b_('M-16,-8Q0,-15 16,-8L18,8Q0,14 -18,8Z',R_.yonca,{d:3}));
/* ---- ipucu: her sahnede tek satır, hiçbiri zorunlu değil ---- */
function ipucu(m,x,y,b=21){if(!m)return;g.font=`600 ${b}px "Baloo 2",sans-serif`;const w=Math.min(W-16,g.measureText(m).width+34);x=cl(x,w/2+8,W-w/2-8);kagit(x-w/2,y-19,w,38,13,'#f0e3c2');sigdir(m,x,y,b,w-20,INK,'center',600)}
// ilk günlerde yol gösteren parmak: yol üstünde gidip gelir
function el(yol,sure=1.5){if(az)return;const t=(G.sn%(sure+.5))/sure;if(t>1)return;const e=t*t*(3-2*t),n=yol.length-1,i=Math.min(n-1,e*n|0),k=e*n-i,a=yol[i],b=yol[i+1];g.save();g.globalAlpha=cl(t*6)*cl((1-t)*6);parmak(lerp(a[0],b[0],k),lerp(a[1],b[1],k),.8);g.restore()}
const ders=k=>(G.s.ders[k]||0)<2;

/* ============ AHIR ============ */
function ahirArka(){
 const n=Math.max(9,Math.round(C/58));badana(0,SK,W,C,n);
 {const h=L.bh*.34,w=214,x=350,y=SK+20;boya(kd(x-12,y-12,w+24,h+24,8),'#faf8f1',{d:6});g.save();g.beginPath();g.rect(x,y,w,h);g.clip();cayir(x,y,w,h,y+h*.42,{k:.5,d:.78,...GOKR[G.s.hava]});if(G.s.hava==='kar')karOrtu(x,y,w,h,y+h*.42);g.restore();boya(kutu(x+w/2-5,y,10,h,0),'#faf8f1',{d:3,w:2});kontur(kutu(x,y,w,h,0),2.2)}
 for(let i=0;i<3;i++){const y=L.by(i)+4;saman(y-26,44);boya(kutu(-9,y+16,W+18,20,0),'#faf8f1',{d:6});R(0,y+28,W,4,0,R_.mavi);otlar(-10,y-20,i===2?46:64,W);if(i===2)saman(y+36,AL-y)}
 for(const x of[-4,W-14])boya(kutu(x,SK,18,C,0),R_.mavi,{d:5});
}
// kaçan inek: çan çaldıkça sağdan yaklaşır, susarsan uzaklaşır
function kacakCiz(i,y){
 const s=G.s,q=s.inek[i],k=L.is,z=s.kacak.p,a=G.sn-(G.canSn??-9),sal=az?0:Math.sin(a*22)*.45*cl(1-a*1.8);bosYer(18,y-L.bh+66,414,L.bh-56,'#faf8f1b0',22,2.8);
 gugumP(L.gx,y+6,L.gs,0);L.kz=lerp(L.kz??0,z,.12);const x=lerp(W+190*k,L.ix+40,L.kz);inekP(x,y+(az?0:-Math.abs(Math.sin(G.sn*7))*5*cl(a<1?1-a:0)),k,q.ir,0);
 const cx=96,cy=y-L.bh*.5;cizgi(`M${cx},${y-L.bh+44}V${cy-30}`,6);cizgi(`M${cx},${y-L.bh+44}V${cy-30}`,2.8,'#d8c39a');yer(cx,cy-30,Math.min(1.3,L.bh/210),()=>canCiz(),sal);
 cubuk(42,y-26,108,14,L.kz,'#d6a23a');tabela(INEK_AD[q.ir]+' kayıp',104,y+30,20,'#f0e3c2');ipucu('Çanı çal, sesine gelsin',350,y+30,20);
 if(!d&&z<.05)el([[cx+6,cy+20],[cx+6,cy+4],[cx+6,cy+20]],.8);
}
const satinYer=i=>[444,L.by(i)-Math.min(150,L.bh*.62),136,Math.min(120,L.bh*.5)];
// sağım makinesi: duvarda kutu, inekten güğüme hortum. çalışırken kadranı döner
function sagimMakine(i,y,ux,uy,on){
 const X=L.gx-4,Y0=y-L.bh*.62,iki=kademe('sagim')>1;yer(X,Y0,Math.min(1.15,L.bh/220),()=>{boya(kutu(-40,-27,80,54,12),iki?R_.yonca:R_.mavi,{d:5});boya(elips(-14,0,16,16),'#faf8f1',{g:0,w:2});const a=on&&!az?G.sn*(iki?9:6)+i:.6;cizgi(`M-14,0l${Math.cos(a)*11},${Math.sin(a)*11}`,2.8,INK);for(const q of[-10,10])boya(elips(20,q,5.5,5.5),on?(q<0?'#8fb35f':'#d6a23a'):'#c9c4ba',{g:0,w:1.7})});
}
function hortum(ux,uy,y){const X=L.gx-4,Y0=y-L.bh*.62+24,q=`M${ux},${uy}C${ux+30},${uy+34} ${X-70},${Y0+70} ${X-18},${Y0}M${X+16},${Y0}C${X+20},${Y0+20} ${L.gx+2},${y-150*L.gs} ${L.gx},${y-118*L.gs}`;cizgi(q,8);cizgi(q,4.2,'#e9e3d2');boya(kutu(ux-9,uy-12,18,20,6),R_.celik,{g:0,w:2})}
// Ahırın bölümlerindeki hayvanın listedeki sırası, yoksa -1
const ahirIr=i=>AHIR[G.ahirS][i],ahirNo=i=>G.s.inek.findIndex(q=>q.ir===ahirIr(i)),agilVar=()=>G.s.inek.some(q=>!AHIR[0].includes(q.ir))||LISTE.some(q=>q.inek&&!AHIR[0].includes(q.inek)&&satinAlinir(q));
const ahirAlim=i=>LISTE.find(z=>z.inek===ahirIr(i)&&!sah(z.id));
function ahir(){
 const s=G.s,n=G.sn,x=L.ix,k=L.is;if(G.ahirS&&!agilVar())G.ahirS=0;arka('ahir'+s.hava,ahirArka);
 if(s.hava!=='acik'){const h=L.bh*.34;havaCiz(350,SK+20,214,h,.5)}
 let ip=0;
 for(let i=0;i<3;i++){const j=ahirNo(i),q=s.inek[j],y=L.by(i),cn=q&&cinsi(q.ir);
  if(q&&kacakMi(j)){kacakCiz(j,y);continue}
  if(q){const yorgun=q.kal<=.001&&q.dol<1,goz=yorgun||(n+i*1.7)%4.6<.14,nef=az?0:Math.sin(n*1.6+i*2)*.008,mk=kademe('sagim')&&!G.ahirS;
   if(mk)sagimMakine(i,y,x+66*k,y-62*k,!yorgun&&q.dol<1&&s.olay!=='kesinti');
   inekP(x,y,k,q.ir,goz,{sy:1+nef,sx:1-nef*.5});if(mk)hortum(x+66*k,y-62*k,y);
   if(s.olay==='buzagi'&&s.buzagi===q.ir){const z=az?0:Math.abs(Math.sin(n*2.4))*-5*k;inekP(x+118*k,y+10+z,k*.42,q.ir,(n+.8)%3.1<.12)}
   if(!(d?.ne==='gonder'&&d.i===j&&d.tasindi))gugumP(L.gx,y+6,L.gs,q.dol,{a:q.dol>=1&&!az?Math.sin(n*9)*.025*cl(Math.sin(n*1.3)*3):0});
   tabela(INEK_AD[q.ir],84,y+30,21);const nr=cn?'mutfağa':'kazana';
   if(yorgun&&q.dol<.24)ipucu('Bugünlük süt bitti',300,y+30,19);
   else if(q.dol>=1)ipucu('Dolu! '+buyut(nr)+' götür',462,y+30,19);
   else if(q.dol>=.24&&yorgun)ipucu('Kalanı '+nr+' götür',452,y+30,19);
   else if(q.kal>.05&&!ip){ip=1;ipucu('Dokun, elle sağ',300,y+30,19)}
  }else{const q=ahirAlim(i),ir=ahirIr(i),ilk=q&&satinAlinir(q);
   inekP(x,y,k*.92,ir,0,{al:ilk?.36:.16});bosYer(18,y-L.bh+66,414,L.bh-56,'#faf8f1b0',22,2.8);
   if(ilk){const[a,b,w,h]=satinYer(i),yet=s.para>=q.bedel;boya(kutu(a,b,w,h,16),yet?'#d6a23a':'#e5e3da',{d:6});Y({keci:'Keçi',koyun:'Koyun',manda:'Manda'}[ir]||'Yeni inek',a+w/2,b+h*.22,21,INK);Y(q.bedel+' ₺',a+w/2,b+h*.53,30,INK);Y(yet?'Satın al':'Para birikince',a+w/2,b+h*.81,17,'#5d6470','center',600);tabela(INEK_AD[ir],84,y+30,21)}
  }}
 if(agilVar()){const o=G.ahirS,k=L.ahirS;dgm(k,(X,Y0)=>{Y(o?'Ahır':'Ağıl',X+(o?16:-14),Y0+1,25,INK);const z=o?-1:1,A=X+z*62;cizgi(`M${A-z*8},${Y0-11}L${A+z*3},${Y0}L${A-z*8},${Y0+11}`,4.6,INK);o?inekBas(X-34,Y0+1,.34,'sari'):koyunBas(X-62,Y0+1,.36)},'sari');
  if(s.inek.some((q,j)=>AHIR[1-o].includes(q.ir)&&(q.dol>=1||kacakMi(j))))isaret(k,'!')}
 if(s.gun===1&&!d){const q=s.inek[0],y=L.by(0);if(q.dol>=1&&ders('gonder'))el([[L.gx,y-50],[sekmeX('kazan'),AL+20]],1.6);else if(ders('sagim')&&q.dol<.9)el([[x+60,y-60],[x+64,y-34],[x+60,y-60]],1.1)}
}
/* ============ SAĞIM ============ */
const SAG={el:[0,0],akis:[0,0],son:-1};
function sagimArka(ir){
 const c=IR[ir],D=AL-1142;badana(0,SK,W,C,15);g.save();g.translate(0,D);
 saman(1000,150);otlar(-10,1000,110,W);otlar(-10,1060,110,W);
 b_('M440,470L452,980L560,980L590,430Z',c.t,{d:14});b_('M448,960L440,1012L570,1012L562,960Z','#4a4240',{d:6});
 b_('M-30,520L-20,960L62,960L84,470Z',mix(c.t,'#6b453e',.2),{d:12});b_('M-26,940L-34,1000L74,1000L66,940Z','#4a4240',{d:6});
 const p=P2('M-30,60L620,60L620,470C560,540 470,520 400,500C300,470 200,480 120,508C60,530 0,520 -30,500Z');b_(p,c.t,{d:18,i:.2});
 g.save();g.clip(p);if(c.l){g.fillStyle=c.l;for(const q of['M-20,120C120,120 210,220 150,320C100,400 20,380 -40,350Z','M330,100C300,190 400,250 480,220C560,190 620,240 640,120L620,60Z','M420,420C470,370 560,380 640,430L640,560L470,560C420,520 390,460 420,420Z'])g.fill(P2(q))}else{g.fillStyle=c.b;g.globalAlpha=.8;g.fill(P2('M-30,470C140,400 420,400 620,440L620,560L-30,560Z'));g.globalAlpha=1}
 g.globalAlpha=.22;g.fillStyle=doku('#faf8f1');g.fillRect(0,60,W,500);g.globalAlpha=1;g.restore();kontur(p);
 const m=(X,Y0,l)=>b_(`M${X-19},${Y0-20}C${X-20},${Y0+l*.6} ${X-13},${Y0+l} ${X},${Y0+l}C${X+13},${Y0+l} ${X+20},${Y0+l*.6} ${X+19},${Y0-20}Z`,'#a86a61',{d:5});
 m(262,640,50);m(328,640,50);
 g.restore();
}
const meme=()=>b_('M130,470C100,560 150,650 214,664C260,674 330,674 378,664C446,650 490,560 458,480C360,440 230,440 130,470Z','#ddaa9a',{d:16,k:'#994e3a',a:.18});
const kovaArka=()=>{cizgi('M150,936C140,860 452,860 442,936',7,'#8099a7');boya(elips(296,930,152,28),'#e6e4db',{g:0,w:2.8});const q=elips(296,930,136,21);g.fillStyle='#718e9e';g.fill(q)};
const kovaOn=()=>{const K=P2('M146,930C190,966 402,966 446,930L416,1104Q414,1118 396,1118L196,1118Q178,1118 176,1104Z');b_(K,R_.celik,{d:14,k:R_.koyu});isik(K,146,300);g.save();g.clip(K);R(140,1064,320,30,0,R_.mavi);R(140,1062,320,4,0,'#faf8f1');R(140,1092,320,4,0,'#faf8f1');for(let i=0;i<8;i++)papatya(186+i*32,1080,4.6,'#faf8f1','#d6a23a',0);g.restore();kontur(K);cizgi('M157,994Q296,1016 435,994',2.4)};
function yumruk(x,y,q){sp('yumruk'+q,x,y,1,q>0?[-60,-74,400,140]:[-340,-74,400,140],()=>{g.scale(q,1);
 b_('M40,-26C90,-40 180,-60 330,-66L330,56C190,46 90,38 40,30Z','#faf8f1',{d:9});g.save();g.clip(P2('M40,-26C90,-40 180,-60 330,-66L330,56C190,46 90,38 40,30Z'));for(let i=0;i<13;i++)R(50+i*24,-80,11,150,0,'#a93b3266');for(let i=0;i<6;i++)R(30,-66+i*24,310,11,0,'#a93b3266');g.restore();kontur(P2('M40,-26C90,-40 180,-60 330,-66L330,56C190,46 90,38 40,30Z'));b_('M36,-34L62,-40L66,40L36,36Z','#faf8f1',{d:4});
 b_('M-40,-34C-46,-50 30,-54 42,-36L42,34C36,50 -36,48 -42,32C-50,28 -50,12 -44,8C-52,2 -52,-12 -44,-16C-50,-22 -48,-32 -40,-34Z','#e0b394',{d:7,k:'#994e3a',a:.17});
 cizgi('M-44,-15C-30,-19 -14,-18 -4,-14M-45,9C-30,5 -14,6 -4,9M-42,30C-30,27 -14,28 -6,30',2.4);b_('M34,-30C18,-44 -16,-46 -24,-34C-28,-24 -10,-20 8,-18Z','#e8c0a3',{d:3,w:2.4})})}
function sagim(){
 const q=G.s.inek[G.inekNo]||G.s.inek[0],D=AL-1142,n=G.sn;arka('sagim-'+q.ir,()=>sagimArka(q.ir));
 g.save();g.translate(0,D);
 for(const i of[0,1]){const X=i?384:206,z=SAG.el[i],l=112+z*46;b_(`M${X-19},636C${X-20},${656+l*.6} ${X-13},${656+l} ${X},${656+l}C${X+13},${656+l} ${X+20},${656+l*.6} ${X+19},636Z`,'#a86a61',{d:5})}
 sp('meme',0,0,1,[100,430,390,260],()=>{meme();cizgi('M294,560Q290,620 294,668',2.4,'#bf816e');cizgi('M190,520q30,-16 60,-8M340,512q36,-8 62,10',2.4,'#c88f7c')},{});
 const v=q.dol;yerGolge(300,1118,150,14);sp('kovaA',0,0,1,[136,866,320,100],kovaArka);
 g.save();g.clip(elips(296,930,136,21));const sy=lerp(966,938,cl(v*1.15));if(v>.02){E(296,sy,134,20,SUT);for(const[a,b,r]of[[250,0,12],[270,6,9],[236,6,8],[322,2,10],[344,7,7]])boya(elips(a,sy+b+Math.sin(n*3+a)*.8,r,r*.6),'#faf8f1',{g:0,w:1.4,r:'#acbec7'})}g.restore();
 for(const i of[0,1]){const f=SAG.akis[i];if(f<=0)continue;const X=(i?384:206)+2,Y0=770+SAG.el[i]*40,X2=i?336:258;g.save();g.globalAlpha=cl(f*3);cizgi(`M${X},${Y0}Q${lerp(X,X2,.2)},${lerp(Y0,sy,.6)} ${X2},${sy}`,10);cizgi(`M${X},${Y0-2}Q${lerp(X,X2,.2)},${lerp(Y0,sy,.6)} ${X2},${sy+2}`,5.8,SUT);g.restore()}
 sp('kovaO',0,0,1,[136,910,320,220],kovaOn);
 // kovanın önündeki cam: ne kadar doldu
 {const c=kutu(280,1000,32,96,14);g.fillStyle='#455e74';g.fill(c);g.save();g.clip(c);R(280,1096-96*v,32,100,0,SUT);g.restore();kontur(c,2.4)}
 for(const i of[0,1])yumruk((i?376:214),lerp(702,752,SAG.el[i]),i?1:-1);
 g.restore();
 tabela(INEK_AD[q.ir],64,Math.max(SK+46,AL-900),21);
 const dolu=q.dol>=1;
 ipucu(dolu?'Güğüm doldu!':q.kal<=.001?'Bugünlük bu kadar, dinlensin':'Bir sol, bir sağ: memeyi aşağı çek',340,Math.max(SK+46,AL-900),20);
 dgm(L.kendi,(X,Y0)=>{Y('Kendi',X,Y0-12,21,INK);Y('dolsun',X,Y0+13,21,INK)},'kagit');
 if(dolu||(q.kal<=.001&&q.dol>=.24))dgm(L.gotur=[146,AL-96,290,78],cinsi(q.ir)?'Mutfağa götür':'Kazana götür','yesil',29);else L.gotur=null;
 if(!dolu&&ders('sagim')&&!SAG.basili&&q.kal>0){const a=SAG.son===0?1:0,X=a?400:196;el([[X,AL-1142+716],[X,AL-1142+800]],.9)}
}
/* ============ KAZAN ============ */
const KOPUK=[P2('M-204,0C-226,-8 -222,-40 -196,-42C-198,-70 -160,-80 -144,-64C-136,-96 -88,-102 -72,-76C-60,-108 -6,-112 8,-82C22,-110 76,-108 86,-76C102,-100 150,-92 150,-62C172,-76 204,-60 198,-36C222,-32 224,-4 204,2C174,44 124,40 104,32C64,56 34,42 4,48C-46,56 -76,40 -100,42C-146,44 -186,34 -204,0Z')];
function kazanArka(){
 lambri(0,SK,W,L.T1);kalipDesen(0,SK+110,W,L.agizY-30);
 // duvardaki askı: ölçü kabı, süzgeç, küçük kepçe
 if(L.t>.25){const ry=SK+Math.max(96,C*.1);boya(kutu(18,ry,170,13,6),'#faf8f1',{d:4});R(24,ry+8,158,3,0,R_.mavi);
 cizgi(`M46,${ry+13}v40`,7);cizgi(`M46,${ry+13}v40`,3,R_.celik);b_(`M28,${ry+52}h36l-4,34h-28Z`,R_.mavi,{d:4});R(33,ry+62,26,3,0,'#faf8f1');
 cizgi(`M100,${ry+13}v36`,7);cizgi(`M100,${ry+13}v36`,3,R_.celik);boya(elips(100,ry+68,21,21),R_.celik,{d:4});boya(elips(100,ry+68,14,14),'#f2f0e9',{g:0,w:1.6});for(const[a,b]of[[-6,-5],[2,-7],[7,0],[-7,3],[0,1],[4,7],[-3,8]])E(100+a,ry+68+b,1.6,1.6,INK);
 cizgi(`M154,${ry+13}v52`,8);cizgi(`M154,${ry+13}v52`,3.6,R_.yonca);b_(`M138,${ry+64}h32c0,24 -32,24 -32,0Z`,'#faf8f1',{d:4});}
 // alt duvar
 badana(0,L.T1,W,AL-L.T1,Math.max(4,Math.round((AL-L.T1)/44)),'#c5d6dd','#d5e0e5','#8dacbc');
 // buhar kazancığı ve yukarı giden borular
 const y1=L.sy-20,k=Math.min(1,(y1-L.T1-30)/178),bx=244*L.ks;for(const q of[-1,1]){const y=`M${296+q*bx},${L.T1+8}V${lerp(L.T1,y1,.4)}Q${296+q*bx},${lerp(L.T1,y1,.56)} ${296+q*(bx-26)},${lerp(L.T1,y1,.56)}H${296+q*150}`;cizgi(y,23);cizgi(y,17,R_.celik)}
 g.save();g.translate(0,y1);g.scale(1,k);g.translate(0,-1010);
 for(const x of[158,398])boya(kutu(x,1000,36,24,5),R_.celikK,{d:4});
 const p=kutu(104,838,384,174,80);b_(p,R_.mavi,{d:14,k:'#1f3a55'});g.save();g.clip(p);g.fillStyle=tonlama(0,838,0,174,['#faf8f166','#faf8f100','#1f3a5540']);g.fillRect(100,830,400,190);for(const x of[122,470])R(x-5,830,10,190,0,'#faf8f1');g.restore();kontur(p);
 boya(kutu(150,850,292,150,68),'#e9e7de',{d:6});for(const[x,y]of[[176,870],[416,870],[176,980],[416,980],[296,856.5],[296,993.5]])E(x,y,3.4,3.4,'#8099a7');
 const agz=AGZ();g.fillStyle='#143a59';g.fill(agz);kontur(agz,3);g.restore();
 // kazanın oturduğu çelik masa
 boya(kutu(-9,L.T1-8,W+18,26,0),'#faf8f1',{d:6});R(0,L.T1+9,W,5,0,R_.mavi);yerGolge(296,L.T1,190,14);
 // dolum bandı: şişeler bunun üstünde yürür
 boya(kutu(-9,L.sy,W+18,AL-L.sy+10,0),'#244059',{d:6});for(let i=0;i<20;i++){const x=i*31+3;boya(kutu(x,L.sy+16,20,AL-L.sy-20,9),'#bccad1',{g:0,w:1.7});R(x+4,L.sy+22,4,AL-L.sy-34,2,'#faf8f1')}boya(kutu(-9,L.sy-4,W+18,15,0),R_.yag,{d:4});
}
const AGZ=()=>kutu(164,862,264,126,58);
const KABAR=Array.from({length:16},(_,i)=>[188+(i*83)%216,(i*.37)%1,3+(i*5)%6,.5+(i%4)*.16]);
function alev(h){ // buhar kazancığının camı. h: ne kadar kızgın
 const y1=L.sy-20,k=Math.min(1,(y1-L.T1-30)/178),n=G.sn;g.save();g.translate(0,y1);g.scale(1,k);g.translate(0,-1010);const agz=AGZ();g.save();g.clip(agz);
 const su=912;R(150,su,300,90,0,mix('#5b7e9e','#a0c5d9',h));cizgi(`M150,${su}q18,${-5*h-2} 36,0t36,0t36,0t36,0t36,0t36,0t36,0t36,0`,3.4,'#faf8f1');
 // rezistans: ısındıkça pembeden sarıya parlar
 const tel='M196,966q14,-26 28,0t28,0t28,0t28,0t28,0t28,0t28,0';if(h>.02){g.save();g.globalAlpha=h*(.5+(az?0:.12*Math.sin(n*5)));cizgi(tel,24,'#ddc278');g.restore()}cizgi(tel,11);cizgi(tel,6.4,mix('#8099a7','#b0443a',h));if(h>.3)cizgi(tel,2.2,`rgba(235,223,182,${h})`);
 if(h>.02){for(const[x,f,b,v]of KABAR){const t=az?f:(n*v+f)%1;g.save();g.globalAlpha=h*(1-t*.5);boya(elips(x+Math.sin(n*3+f*9)*3,lerp(982,su+4,t),b*(.6+t*.6),b*(.6+t*.6)),'#efede4',{g:0,w:1.2,r:'#41627f'});g.restore()}
  for(let i=0;i<4;i++){const t=az?.5:(n*.4+i*.25)%1;g.globalAlpha=h*Math.sin(t*Math.PI)*.75;E(200+i*64+Math.sin(n+i)*8,su-6-t*34,26+t*10,15+t*6,'#faf8f1')}g.globalAlpha=1}
 g.restore();cizgi('M190,884q12,-10 34,-12',5,'#faf8f1c8');kontur(agz,3);g.restore();
 // boru birleşimlerinden çıkan ince buhar
 if(h>.1&&!az)for(const q of[-1,1])for(let i=0;i<2;i++){const t=(n*.8+i*.5+(q+1)*.2)%1,x=296+q*(226*L.ks+16+t*26),y=L.T1+4-150*L.ks-t*34;g.globalAlpha=h*(1-t)*.8;E(x,y,6+t*13,5+t*10,'#faf8f1')}g.globalAlpha=1;
}
function kepceCiz(x,y,a){sp('kepce',x,y,1,[-44,-240,88,280],()=>{boya(kutu(-8,-230,16,236,8),R_.celik,{d:5,k:R_.koyu});boya(kutu(-10,-232,20,74,9),R_.yonca,{d:4});b_('M-36,-4C-36,32 36,32 36,-4Z',R_.celik,{d:5,k:R_.koyu});boya(elips(0,-4,36,7),'#f2f0e9',{g:0,w:2.2})},{a})}
// Karelerden bağımsız yumuşak geçişler
let ates_=0; // buhar kazancığının sıcaklığı
function yumusak(dt){const k=G.s.kazan,e=1-Math.exp(-dt*5);ates_=lerp(ates_,k.sut>0&&!k.hazir?1:0,e);L.gkg=lerp(L.gkg??0,G.s.terazi?.kg||0,1-Math.exp(-dt*9))}
function kazan(){
 const s=G.s,k=s.kazan,n=G.sn,X=296,ks=L.ks,ay=L.agizY,yan=k.sut>0&&!k.hazir;arka('kazan',kazanArka);
 alev(ates_);
 sp('kazanKap',X,L.T1+4,ks,[-262,-300,524,316],()=>kazanKap(0,1));
 // süt ve köpük
 const dol=k.sut/kazanMax();
 if(k.sut>0)yer(X,L.T1+4,ks,()=>{const q=elips(0,-248,192,36);g.save();g.clip(q);E(0,-248+lerp(26,3,dol),190,35,SUT);if(k.isi>.5||k.hazir){const h=cl((k.isi-.5)*2);for(let i=0;i<9;i++){const t=(n*(.8+i%3*.3)+i*.37)%1;g.globalAlpha=(1-t)*h*.9;kontur(elips(Math.sin(i*2.4)*140,-240+lerp(26,3,dol)+Math.cos(i*3.1)*14,4+t*9,2+t*5),1.5,'#a7beca')}g.globalAlpha=1}g.restore();kontur(q,2.2)});
 const ko=k.kopuk,tas=G.tasma||0;
 if(ko>.03||tas>0){const v=cl(Math.max(ko,tas));yer(X,ay+2+lerp(14,0,v),ks*lerp(.86,1,v),()=>{g.save();g.scale(1,lerp(.22,1.06,v)*(1+(az?0:Math.sin(n*7)*.02)));
   if(tas>0){b_('M182,-24C224,-24 224,60 216,82C208,96 196,84 198,64C200,36 192,22 174,12Z',SUT,{d:5});b_('M-190,-14C-230,-10 -226,44 -220,60C-212,72 -202,60 -204,44C-206,24 -196,14 -180,10Z',SUT,{d:5})}
   sp('kopuk',0,0,1,[-236,-116,470,186],()=>{b_(KOPUK[0],SUT,{d:12,k:'#4d6982',a:.16});for(const[a,b,r]of[[-160,-30,13],[-110,-50,17],[-46,-58,14],[34,-54,18],[110,-44,15],[160,-26,11],[-66,-4,12],[4,2,15],[76,-2,12],[-136,2,9],[134,6,9]]){boya(elips(a,b,r,r*.82),'#faf8f1',{g:0,w:1.7,r:'#a7beca'});E(a-r*.3,b-r*.3,r*.24,r*.2,'#e2e0d7')}});g.restore()})}
 if(k.hazir&&k.kaymak>0&&k.sut>0)yer(X,L.T1+4,ks,()=>{const v=cl((k.kaymak-k.topla)/Math.max(2,Math.round(kazanMax()/4)),.12,1),q=elips(0,-248,192,36);g.save();g.clip(q);const Z=-248+lerp(26,3,dol),r=lerp(60,186,Math.sqrt(v));b_(elips(-(186-r)*.55,Z,r,34*r/186),'#f4e6c0',{d:6,k:'#8a6a4a',w:2});for(let i=0;i<7;i++){const a=-(186-r)*.55+(i-3)*r*.26;cizgi(`M${a},${Z-20*r/186}q9,${11*r/186} 0,${20*r/186}t2,${18*r/186}`,1.8,'#d2ba86')}g.restore();kontur(q,2.2)});
 // kepçe
 const kp=d?.ne==='kepce',kx=kp?cl(d.x,130,462):400,ky=kp?ay+6+cl((d.y-ay)*.12,-14,20):ay+4;
 if(k.sut>0){g.save();g.beginPath();g.rect(0,0,W,ay+30);g.clip();kepceCiz(kx,ky,kp?(kx-296)/520:.34);if(kp&&k.hazir&&k.kaymak&&k.topla>.05)b_(elips(kx-2,ky-8,10+22*k.topla,5+9*k.topla),'#fbf6e6',{d:3,w:2,k:'#8a6a4a'});g.restore()}
 if((k.isi>.6||k.hazir)&&k.sut>0&&!az)for(const[a,f]of[[-110,0],[-10,1.7],[90,3.1]]){const t=(n*.35+f*.3)%1;bugu(X+a,ay-60-ko*70-t*36,1.1,Math.sin(t*Math.PI)*.65)}
 // gösterge
 {const x=212,y=SK+16,w=366,b=y+22;sp('gosterge',x,y,1,[-6,-6,w+16,98],()=>{boya(kutu(0,0,w,84,20),'#faf8f1',{d:5});const t=kutu(18,16,w-104,24,12);g.save();g.clip(t);R(18,16,(w-104)*.5,24,0,'#a0c1d3');R(18+(w-104)*.5,16,(w-104)*.3,24,0,'#6d8e51');R(18+(w-104)*.8,16,(w-104)*.2,24,0,'#a93b32');g.restore();kontur(t,2.2);Y('Isınıyor',18+(w-104)*.25,61,19,INK,'center',600);Y('Kaynıyor',18+(w-104)*.62,61,19,INK);Y('Taşar',18+(w-104)*.92,61,19,'#931815','center',600)});
  const p=!k.sut?0:k.hazir?.55:k.isi<1?k.isi*.5:.5+k.kopuk*.5,px=x+18+(w-104)*p;b_(`M${px},${b-22}C${px+7},${b-9} ${px+15},${b} ${px+15},${b+8}C${px+15},${b+26} ${px-15},${b+26} ${px-15},${b+8}C${px-15},${b} ${px-7},${b-9} ${px},${b-22}Z`,'#faf8f1',{d:3,w:2.6});E(px-5,b+8,3,5,'#bcd2dd');
  saatci(x+w-42,y+41,27,k.hazir&&k.sut?1:k.kay,k.hazir&&k.sut>0)}
 if(kademe('cirak')&&!az&&G.sn-(G.cirakSn??-9)<1.2)ipucu('Hasan: Bende usta!',150,L.agizY-96,18);
 // güğümler
 s.gugum.forEach((v,i)=>{if(d?.ne==='gugum'&&d.i===i&&d.tasindi)return;const[x,y]=L.gug[i];gugumP(x,y,i===2?.6:L.gugs,v)});
 // şişeler
 L.sx.forEach((x,i)=>{const t=G.sis[i],y=AL-10,b=.86;yerGolge(x+4,y,28,5);
  if(!t)siseP(x,y,b,'bos');
  else if(t<.3){const f=t/.3;yer(x,y,b,()=>sise(0,0,1,{etiket:0,kapak:0,dol:f}));cizgi(`M${x},${L.sy-30}L${x},${y-lerp(6,78,f)*b}`,9);cizgi(`M${x},${L.sy-32}L${x},${y-lerp(6,78,f)*b}`,5,SUT)}
  else{const e=cl((t-.3)/.4);siseP(lerp(x,W+60,e*e),y,b,'dolu');if(t>.72)siseP(x,y,b,'bos',{al:(t-.72)/.2})}});
 tabela('Tezgâha',512,L.sy+34,20,'#f0e3c2');ok(`M470,${AL-22}L540,${AL-22}`,[556,AL-22],0);
 // ipucu
 const m=k.hazir&&k.sut>0&&k.kaymak&&s.raf.kaymak.length<rafMax('kaymak')?'Kaymak tuttu! Kepçeyi üstünde gezdir':k.hazir&&k.sut>0?(s.kasa>=kasaMax()?'Kasa dolu, önce tezgâhta kullan':'Kaynadı! Boş şişelere dokun'):yan?(k.isi<1?'Süt ısınıyor':ko>.62?'Taşacak, karıştır!':'Kepçeyle karıştır, taşmasın'):s.gugum.length?'Güğümü kazana dök':'Ahırdan süt getir';
 ipucu(m,296,L.T1-46,21);
 if(!d){if(s.gugum.length&&!k.sut&&ders('dok'))el([[L.gug[0][0],L.gug[0][1]-60],[230,ay+20]],1.5);else if(yan&&k.isi>=1&&ders('karis'))el([[200,ay+10],[390,ay+10],[200,ay+10]],1.6);else if(k.hazir&&k.sut&&k.kaymak&&ders('kaymak'))el([[180,ay+12],[410,ay+12],[180,ay+12]],1.5);else if(k.hazir&&k.sut&&ders('doldur'))el([[L.sx[0],AL-50],[L.sx[3],AL-50]],1.4)}
}
/* ============ TEZGÂH ============ */
/* Kutular: önce kaplar, altında malzemeler. Açılmamış olanın yeri düz tezgâhtır, alınabilir olanınki fiyatını gösterir. */
const KUTU=[{ne:'kapak',ad:'Kapak'},{ne:'comlek',ad:'Çömlek',is:'yogurt'},{ne:'kalip',ad:'Peynir kalıbı',is:'peynir'},{ne:'kasik',ad:'Kaşık',is:'yogurt'},{ne:'yogurtM',ad:'Yoğurt mayası',is:'yogurt'},{ne:'peynirM',ad:'Peynir mayası',is:'peynir'},{ne:'tuz',ad:'Tuz',is:'peynir'},{ne:'legen',ad:'Sıcak leğen',is:'kasar'}];
const KUTULAR=()=>{const y=sah('yogurt'),p=sah('peynir');return[KUTU[0],y?KUTU[1]:null,p?KUTU[2]:null,y?KUTU[4]:null,p?KUTU[5]:null,p?KUTU[6]:null,sah('kasar')?KUTU[7]:null]};
const yuvaUrun=(u,x,y,q=1)=>u==='yogurt'?comlekP(x,y,lerp(L.vs,L.rs,q),'ortu'):u==='kasar'?kasarKP(x,y,lerp(L.vs*.8,L.rs*.82,q)):kalipKP(x,y,lerp(L.vs*.86,L.rs*.88,q));
function tezgahArka(){
 lambri(0,SK,W,L.ty);if(L.t>.3)kalipDesen(0,SK+24,W,L.rafY-120*L.rs+20);{const u=L.rafY-122*L.rs;mayaDolabi(Math.max(SK+12,u),L.ty-24)}if(L.t>.3&&(sah('yogurt')||sah('peynir')))if(G.s.yuva.length<5)tabela('Mayalanıyor',W/2,Math.max(SK+30,L.rafY-122*L.rs-4),22);
 boya(kutu(14,L.rafY,W-28,14,6),'#faf8f1',{d:4});
 emaye(0,L.ty-16,W,AL-L.ty+16);dudak(L.ty-26,17);
 const[kx,ky,kw,kh]=L.kasa;yer(kx,ky,1,()=>kasaKutu(kw,kh,'#d6a23a'));
 tahtaP(...L.tahta);
 KUTULAR().forEach((q,i)=>{const[x,y,w,h]=L.kap(i);if(q)kap2(x,y,w,h,q.ad,kutuIc[q.ne])});
}
const yuvaX=i=>{const n=Math.max(4,G.s.yuva.length);return n>4?(n>5?54:62)+i*((n>5?484:468)/(n-1)):82+i*143};
const kasaSise=i=>{const[x,y,w,h]=L.kasa,sat=(h-52)/4;return[x+w/2+(i%2?25:-25),y+14+sat*((i/2|0)+1),Math.min(.86,(sat-3)/112)]};
function tezgah(){
 const s=G.s,t=s.tez,n=G.sn;arka('tezgah'+s.yuva.length+ustN()+KUTULAR().map(q=>q?1:0).join(''),tezgahArka);
 // mayalanma rafı
 s.yuva.forEach((q,i)=>{const x=yuvaX(i),y=L.rafY+1,yn=s.yuva.length,yw=yn>5?90:yn>4?106:124;if(!q){if(sah('yogurt')||sah('peynir'))bosYer(x-46*L.rs*Math.min(1,yw/112),y-60*L.rs,92*L.rs*Math.min(1,yw/112),56*L.rs,'#faf8f18c',14,2);return}
  yerGolge(x,y,58*L.rs,6);{const z=yn>4?Math.min(1,yw/(118*L.rs)):1;g.save();g.translate(x,y);g.scale(z,z);yuvaUrun(q.u,0,0);g.restore()}
  const hz=yuvaHazir(q),yy=y-({yogurt:100,kasar:92}[q.u]||112)*L.rs;saatci(x+(i===1?-1:i===2?1:q.u==='yogurt'?0:1)*(q.u==='yogurt'?14:30),yy,L.t>.4?20:17,q.t,hz);
  kagit(x-yw/2,y+13,yw,L.t>.4?42:36,9);const a=L.t>.4?0:3;Y({yogurt:'Yoğurt',peynir:'Peynir',kasar:'Kaşar'}[q.u],x,y+26-a,18,INK);sigdir(hz?'raf dolu':q.u==='yogurt'?(q.t>.6?'az kaldı':'mayalanıyor'):q.u==='kasar'&&q.gun===s.gun?'iki gün':'yarına',x,y+44-a*2,15.5,yw-10,'#5d6470','center',600)});
 // süt kasası
 for(let i=0;i<8;i++){const[x,y,k]=kasaSise(i);if(i<s.kasa&&!(d?.ne==='sut'&&d.tasindi&&i===s.kasa-1))siseP(x,y,k,'dolu')}
 {const[kx,ky,kw,kh]=L.kasa;kagit(kx+4,ky+kh-33,kw-8,31,9,'#faf8f1');Y(kasaMax()>8?'Süt '+s.kasa+'/'+kasaMax():'Süt',kx+kw/2,ky+kh-17,20,INK)}
 // tahta
 const[tx,ty,tw,th]=L.tahta,M=tx+tw/2;
 sigdir(tezYonerge(),M,ty+27,21,tw-34,t?INK:'#4a5160','center',800);
 if(t?.kap){const x=L.vx,y=L.vy,k=L.vs;yerGolge(x+5,y+4,60*k,6*k);
  if(t.kap==='comlek'){comlekP(x,y,k,'bos');const dl=t.sut/AYAR.yogurt.sut;if(t.sut)yer(x,y,k,()=>{const q=elips(0,-58,36,9);g.save();g.clip(q);E(0,-58+lerp(8,1.5,dl),35,8.6,SUT);if(t.maya){g.globalAlpha=lerp(1,.35,cl(t.karis));const a=t.karis*9;for(let i=0;i<3;i++)cizgi(`M${Math.cos(a+i*2.1)*22},${-57+Math.sin(a+i*2.1)*4}q8,-3 16,0t12,2`,2.2,'#d0c2a8');g.globalAlpha=1}g.restore();kontur(q,1.9)})}
  else if(t.kap==='legen'){const q=k*.86,dl=t.sut/AYAR.kasar.sut,o=cl((t.karis-.15)/.75);sp('legen'+(t.sut?t.sut:0),x,y,q,[-94,-70,190,80],()=>legen(0,0,1,{sut:dl}));
   if(t.maya&&t.sut)yer(x,y,q,()=>{const n=Math.sin(t.karis*16);g.save();g.beginPath();g.rect(-100,-140,200,98);g.clip();if(o<.12)for(let i=0;i<8;i++)boya(elips(-44+i*12.5,-45+Math.cos(i*2.3+t.karis*9)*6,7,4.4),'#f3dfa6',{g:0,w:1.6});else b_(elips(n*7,-45-10*o,lerp(50,40,o)+n*4,lerp(9,24,o)-n*2),mix('#f6ecca','#ecd08a',o),{d:7,k:'#8a4a22'});if(o>.3)cizgi(`M${n*7-20},${-52-14*o}q18,${-9*o} 38,1`,1.8,'#cf9730');g.restore();
    sd=31;for(let i=0;i<t.tuz*26;i++)R(-40+sr()*82,-60+sr()*18,1.6,1.6,.3,'#8099a7')});if(!az)bugu(x-30*q,y-78*q,.8*q,.4+.2*Math.sin(n*2))}
  else{kalipP(x,y,k*.86);const dl=t.sut/AYAR.peynir.sut;if(t.sut)yer(x,y,k*.86,()=>{const q=P2('M-66,-50L-50,-68L76,-68L66,-50Z');g.save();g.clip(q);R(-80,-68+lerp(13,3,dl),170,30,0,SUT);if(t.maya){g.globalAlpha=lerp(.9,.3,cl(t.karis));for(let i=0;i<5;i++)E(-40+i*22+Math.sin(t.karis*8+i)*5,-57+Math.cos(i*2)*2.5,4,1.8,'#cf9730');g.globalAlpha=1}
    sd=31;for(let i=0;i<t.tuz*42;i++)R(-54+sr()*118,-65+sr()*13,1.5,1.5,.3,i%2?'#9db4bf':'#8099a7');g.restore();kontur(q,2)})}
 }else if(t)t.sise.forEach((q,i)=>{const p=tahtaSise(i,t.sise.length);yerGolge(p[0]+4,p[1],26*p[2],5*p[2]);siseP(...p,q?'urun':'dolu')});
 if(t){dgm(L.geri,(X,Y0)=>{g.save();g.translate(X-32,Y0);cizgi('M8,9C17,-2 5,-12 -8,-5M-1,-13L-10,-5L-1,2',3.2,INK);g.restore();Y('Geri al',X+14,Y0,19,INK)},'kagit');
  const ok_=tezBitti();dgm(L.bitti,(X,Y0)=>{cizgi(`M${X-46},${Y0}l7,8 12,-15`,4.6,ok_?'#faf8f1':INK);Y('Bitti',X+14,Y0+1,27,ok_?'#faf8f1':INK)},'yesil',27,{soluk:!ok_})}
 // alınabilir ama alınmamış ürünün yeri
 const bek=LISTE.find(q=>['yogurt','peynir','kasar'].includes(q.id)&&satinAlinir(q));L.bekle=null;
 if(bek&&s.gun>1){const[x,y,w,h]=L.kap({yogurt:1,peynir:2,kasar:6}[bek.id]);bosYer(x+3,y+3,w-6,h-6,'#faf8f1',22,2.4);g.save();g.globalAlpha=.5;bek.id==='yogurt'?comlekP(x+w/2,y+h-40,.8,'bos'):bek.id==='kasar'?legenP(x+w/2,y+h-42,.6):kalipP(x+w/2,y+h-42,.66);g.restore();boya(kutu(x+w/2-46,y+h-37,92,30,9),'#d6a23a',{g:0,w:2});Y(bek.bedel+' ₺',x+w/2,y+h-21,20,INK);L.bekle=[[x,y,w,h],bek]}
 // seçili kutu
 if(d?.ne==='kutu'&&d.tasindi){const[x,y,w,h]=L.kap(d.i);const p=kutu(x-3,y-3,w+6,h+6,17);kontur(p,6,'#dfd179');kontur(p,2.6,R_.yonca)}
 if(d?.ne==='karis')kasikP(d.x+10,Math.min(d.y,L.vy-L.vs*54),1.15*L.vs/2.35,'',{a:-.55});
 if(!d){const b=L.kap(0),v=[L.vx,L.vy-L.vs*40];
  if(s.kasa&&!t&&ders('kapak'))el([kasaSise(s.kasa-1).slice(0,2).map((q,i)=>q-(i?30:0)),[330,ty+th*.6]],1.4);
  else if(t&&!t.kap&&t.sise.includes(0)&&ders('kapak'))el([[b[0]+90,b[1]+40],[tahtaSise(0,t.sise.length)[0],ty+th*.45],[tahtaSise(t.sise.length-1,t.sise.length)[0],ty+th*.45]],1.7);
  else if(t?.kap&&t.sut>=KAP[t.kap].sut&&!t.maya&&ders(t.kap)){const q=L.kap(t.kap==='comlek'?3:4);el([[q[0]+90,q[1]+40],v],1.4)}
  else if(t?.kap&&t.maya&&t.karis<(t.kap==='legen'?.9:.4)&&ders(t.kap))el([[v[0]-60,v[1]],[v[0]+60,v[1]-6],[v[0]-60,v[1]]],1.2)}
}
const tahtaSise=(i,n)=>{const[x,y,w,h]=L.tahta,k=Math.min(1.5,(h-118)/118),b=68*k+8;return[x+w/2+(i-(n-1)/2)*Math.min(b,96),y+h-70,k]};
function tezYonerge(){
 const s=G.s,t=s.tez;
 if(!t)return s.kasa?(sah('yogurt')?'Kabını seç ya da süt şişesini koy':'Süt şişesini tepsiye sürükle'):'Kazandan süt bekleniyor';
 if(!t.kap)return t.sise.includes(0)?'Kapağı şişelerin üstünde gezdir':'Kapaklar tamam, Bitti\'ye bas';
 const dolu=t.sut>=KAP[t.kap].sut;
 if(!t.sut)return ({comlek:'Çömleğe süt koy',kalip:'Kalıba süt koy',legen:'Leğene süt koy'})[t.kap];
 if(!t.maya)return dolu?'Mayasını kat':'Biraz daha süt alır, sonra mayası';
 if(t.kap==='legen'&&t.karis<.9)return t.karis<.15?'Hamuru sıcak suda yoğur':'Yoğurmaya devam, toplanıyor';
 if(t.kap!=='comlek'&&t.tuz<.35)return t.kap==='legen'?'Şimdi tuzunu serp':'Tuz serp, parmağınla karıştır';
 if(t.karis<.5)return 'Parmağınla hafifçe karıştır';
 if(!dolu)return 'Biraz daha süt alır';
 return t.tuz>1.5?'Tuzu fazla kaçtı, Bitti\'ye bas':'Kıvamında, Bitti\'ye bas';
}
/* ============ DÜKKÂN ============ */
function camP(x,y,w,h){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();cayir(x,y,w,h,y+h*.44,GOKR[G.s.hava]);if(G.s.hava==='kar')karOrtu(x,y,w,h,y+h*.44);const o=G.s.olay,z=y+h*.44;if(o==='kafile')otobus(x+w*.5,z+66,.9);if(o==='pazar'){pazarTezgah(x+w*.2,z+74,.86,R_.yonca,['#c5402f','#d6a23a','#6d8e51']);pazarTezgah(x+w*.52,z+58,.7,R_.mavi,['#6d8e51','#a93b32']);pazarTezgah(x+w*.84,z+78,.9,'#658649',['#d6a23a','#cf7a2c'])}if(o==='pazar'||o==='dugun')bayraklar(x,x+w,z-22,20,14);g.fillStyle='rgba(250,248,241,.12)';g.fillRect(x,y,w,h);g.restore()}
function tezgahUst(){emaye(0,L.yw,W,AL-L.yw);dudak(L.yw-10);buzTeknesi(L.ry)}
function dukkanArka(){lambri(0,SK,W,L.yw);const h=L.yw-SK;boya(kd(20,SK+14,W-40,h,8),'#faf8f1',{d:6});cizgi(`M29,${L.yw}V${SK+24}H${W-29}V${L.yw}`,3,R_.mavi);camP(38,SK+32,W-76,h-32);if(kademe('sira'))golgelik(38,SK+30,W-76,kademe('sira')>1);kontur(kutu(38,SK+32,W-76,h-32,0),2);for(let i=0;i<5;i++){const y=SK+h*(.16+i*.18);papatya(28,y,5.4,'#faf8f1',R_.yonca);papatya(W-28,y,5.4,'#faf8f1',R_.yonca)}}
// dükkânın gölgeliği. ikinci kademede ucunda çiçekler
function golgelik(x,y,w,cicek){const n=12,b=w/n;R(x,y+44,w,9,0,'rgba(42,47,58,.14)');for(let i=0;i<n;i++)b_(`M${x+i*b},${y}H${x+(i+1)*b}V${y+34}Q${x+(i+.5)*b},${y+54} ${x+i*b},${y+34}Z`,i%2?'#faf8f1':R_.yonca,{d:4,w:2});if(cicek)for(let i=0;i<n;i++)papatya(x+(i+.5)*b,y+30,6,i%2?R_.yag:'#faf8f1','#d6a23a',0)}
function dukkanOn(){tezgahUst();if(kesVar()||yayVar())tahtaP(...L.kt)}
function otobus(x,y,s){yer(x,y,s,()=>{yerGolge(4,2,96,8);boya(kutu(-94,-84,188,72,14),'#faf8f1',{d:8});R(-93,-38,186,10,0,'#d9793f');R(-93,-26,186,5,0,R_.mavi);for(let i=0;i<5;i++){boya(kutu(-84+i*32,-74,27,28,5),'#a5c5d7',{g:0,w:1.8});E(-70+i*32,-54,7,8,['#e8c2a7','#a97658','#e1b18e','#8f6144','#efc4a6'][i]);E(-70+i*32,-62,7,4,['#3d324b','#d2a24a','#2a2028','#c3633d','#8a4f32'][i])}boya(kutu(78,-72,13,30,4),'#a5c5d7',{g:0,w:1.8});for(const q of[-56,54]){boya(elips(q,-10,15,15),'#2b2f38',{g:0});boya(elips(q,-10,6.5,6.5),'#bccad1',{g:0,w:1.6})}for(let i=0;i<3;i++)boya(kutu(-60+i*38,-96,30,13,4),['#a93b32','#d6a23a','#658649'][i],{g:0,w:1.8})})}
function kepenk(){ // kapalı dükkân: iki kanatlı ahır kapısı
 const x=38,y=SK+32,w=W-76,h=L.yw-SK-32;kapiKanat(x,y,w/2,h);kapiKanat(x+w/2,y,w/2,h);boya(kutu(W/2-34,y+h*.6,68,15,7),R_.yag,{d:4});
 cizgi(`M${W/2-70},${y+8}L${W/2-56},${y+h*.24}M${W/2+70},${y+8}L${W/2+56},${y+h*.24}`,3.4);boya(kutu(W/2-108,y+h*.2,216,76,18),R_.yonca,{d:7});kontur(kutu(W/2-101,y+h*.2+7,202,62,13),2,'#faf8f1');Y('Kapalı',W/2,y+h*.2+39,38,'#faf8f1');
}
// Raftaki ürünlerin yerleri. Kasa ve sepet yok, her şey örtünün üstünde.
// Üç yeni üründen biri açılınca ya da vitrin genişleyince gözlere bölünür, her ürün kendi gözünde durur.
const ikiRaf=()=>RAFLAR[1].some(sah),rafL=()=>{if(!ikiRaf())G.rafS=0;return RAFLAR[G.rafS].filter(k=>k==='sut'||sah(k))};
const yeniMi=()=>sah('kaymak')||sah('tereyag')||sah('kasar')||kademe('raf')>0||ikiRaf();
const rafDug=()=>[W-62,L.ry-54,50,84];
const GOZ={sut:92,yogurt:82,peynir:90,kasar:82,tereyag:78,kaymak:72,ayran:62,lor:78,tulum:96,sutlac:82,dondurma:78,salep:78};
function goz(u){const l=rafL();if(!l.includes(u))return[0,0,1];const gen=ikiRaf()?506:556,q=Math.min(1.7,gen/l.reduce((a,k)=>a+GOZ[k],0));let x=18;for(const k of l){if(k===u)break;x+=GOZ[k]*q}return[x,GOZ[u]*q,Math.min(1.2,q)]}
const ESKI_YER={
 sut:(i,n)=>{const on=n>4?i>=n-4:true,k=on?i-Math.max(0,n-4):i,m=on?Math.min(4,n):n-4;return[(on?38:48)+k*36,L.ry+(on?6:-12),on?.92:.88]},
 yogurt:(i,n)=>{const on=n>2?i>=n-2:true,k=on?i-Math.max(0,n-2):i;return[(on?204:222)+k*62,L.ry+(on?6:-14),on?.88:.8]},
 peynir:(i,n)=>i===0?[386,L.ry+6,.94]:[374+i*22,L.ry-20-i*4,.72],
 ayran:(i,n)=>[(i%2?546:500)+(i>1?-10:0),L.ry+(i>1?7:-9),.86]};
// i. ürünün [x, y, ölçek] yeri. Arkada kalıp görünmeyenler için null
function rafYer(u,i,n){
 if(!yeniMi())return ESKI_YER[u](i,n);const[x,w,q]=goz(u);if(!w)return[W-37,L.ry-10,.4]; const c=x+w/2,y=L.ry;
 if(u==='sut'){const k=n-1-i;if(k>3)return null;const on=k<2;return[c+(on?-2:4)+(n===1?0:(k%2?-19:19)*q),y+(on?6:-13),(on?.78:.72)*q]}
 const k=KG[u]?i:n-1-i;if(k>1)return null;const s={lor:.62,tulum:.56,sutlac:.7,dondurma:.62,salep:.62,yogurt:.64,peynir:.52,kasar:.56,tereyag:.56,kaymak:.66,ayran:.74}[u]*q;return k?[c+9*q,y-17,s*.9]:[c-(n>1?3:0),y+6,s];
}
function raflar(gizle){
 const s=G.s,pop=(u,i,n)=>G.yeniRaf?.u===u&&i===n-1&&!az?1+.18*cl(1-(G.sn-G.yeniRaf.sn)*2.5):1;
 const r=s.raf,cz=(u,f)=>{if(!rafL().includes(u))return;const n=r[u].length-(gizle===u&&u!=='peynir'?1:0);for(let i=0;i<n;i++){const h=rafYer(u,i,n);if(!h)continue;const[x,y,k]=h;yerGolge(x+3,y+1,34*k,6*k);f(x,y,k*pop(u,i,n),i)}};
 cz('sut',(x,y,k)=>siseP(x,y,k));cz('yogurt',(x,y,k)=>comlekP(x,y,k));
 for(const u in KG)if(rafL().includes(u))for(let i=Math.min(2,r[u].length-1);i>=0;i--){const h=rafYer(u,i,r[u].length);if(!h)continue;const[x,y,k]=h;yerGolge(x,y+1,70*k,7*k);kgUrun(u,x,y,k,r[u][i].kg,'r'+i)}
 cz('kaymak',(x,y,k)=>kaymakP(x,y,k));cz('ayran',(x,y,k)=>ayranP(x,y,k));for(const u of['lor','sutlac','dondurma','salep'])cz(u,(x,y,k)=>urunP(u,x,y,k));
 // görünenden fazlası varsa kaç tane olduğu yazar
 if(yeniMi())for(const u of rafL()){const n=r[u].length;if(n<=(u==='sut'?4:2))continue;const[a,w]=goz(u),X=a+w-13,Y0=L.ry-60;boya(elips(X,Y0,13,13),'#faf8f1',{g:0,w:2});Y(n+'',X,Y0,18,INK)}
 // öteki tezgâha geçiş. orada bekleyenin istediği bir şey varsa işaretlenir
 if(ikiRaf()){const k=rafDug(),o=1-G.rafS;dgm(k,(X,Y0)=>{o?sutlacP(X,Y0+2,.42):siseP(X,Y0+10,.32);const z=o?1:-1;cizgi(`M${X-z*5},${Y0+15}l${z*9},8l${-z*9},8`,4,INK)},'sari');
  if(s.must.some(m=>!m.cik&&m.s.some(q=>!q.ok&&RAFLAR[o].includes(q.u)&&elde(q))))isaret(k,'!')}
 // boş gözde ürünün adı durur
 if(ikiRaf()&&G.rafS)for(const u of rafL())if(!r[u].length&&!(s.terazi?.u===u)){const[a,w]=goz(u);g.save();g.globalAlpha=.8;tabela(buyut(ad2(u)),a+w/2,L.ry-4,14);g.restore()}
}
// Rafta hangi ürüne dokunuldu
function rafTut(p){if(p.y<L.ry-92||p.y>L.ry+40)return null;const x=p.x,r=G.s.raf;if(ikiRaf()&&icinde(p,...rafDug()))return null;const u=yeniMi()?rafL().find(k=>{const[a,w]=goz(k);return w&&x>=a&&x<a+w}):x<176?'sut':x<306?'yogurt':x<470?'peynir':'ayran';return u&&r[u].length?u:null}
// Kiloyla satılanlar, kalan ağırlığına göre
function kgUrun(u,x,y,k,kg,ad=''){const z=Math.max(.05,Math.round(kg*20)/20);
 spT(u+ad,z,x,y,k,[-80,-84,164,94],()=>u==='peynir'?peynir(0,0,1,{w:Math.max(16,104*z/2)}):u==='kasar'?kasar(0,0,1,{kg:z}):u==='tulum'?tulum(0,0,1,{kg:z}):tereyag(0,0,1,{w:Math.max(16,88*z)}))}
const urunP=(u,x,y,k=1,kg)=>u==='sut'?siseP(x,y,k):u==='yogurt'?comlekP(x,y,k):u==='ayran'?ayranP(x,y,k):u==='kaymak'?kaymakP(x,y,k):u==='lor'?lorP(x,y,k):u==='sutlac'?sutlacP(x,y,k):u==='dondurma'?dondurmaP(x,y,k):u==='salep'?salepP(x,y,k):kgUrun(u,x,y,k,kg||(u==='tereyag'?1:2),'e'+(kg||0));
function siparisIkon(q,x,y,k=1,et=0){ // k=1 balondaki boy. et: kilosu yazılsın mı
 if(q.u==='sut')siseP(x,y+8,.44*k);else if(q.u==='yogurt')comlekP(x,y+6,.52*k);else if(q.u==='ayran')ayranP(x,y+7,.5*k);
 else if(q.u==='kaymak')kaymakP(x,y+6,.44*k);else if(!KG[q.u])urunP(q.u,x,y+7,{lor:.48,sutlac:.5,dondurma:.4,salep:.46}[q.u]*k);
 else{sp('pi'+q.u+q.kg,x,y+6,.42*k,[-80,-84,170,94],()=>q.u==='peynir'?peynir(0,0,1,{w:52+q.kg*50}):q.u==='kasar'?kasar(0,0,1,{kg:.5+q.kg*.9}):q.u==='tulum'?tulum(0,0,1,{kg:.6+q.kg*.8}):tereyag(0,0,1,{w:44+q.kg*46}));if(et)Y(q.kg===.5?'½ kg':q.kg+' kg',x,y-32*k-3,15,'#3a4152')}
}
function balonCiz(m){
 if(m.gir<.9||m.cik>1)return;const x=[44,302][m.yer],w=BALON,y=SK+(L.t>.5?42:36),l=sar(m.soz,21,w-26).slice(0,3),ic=!m.cik,cok=m.s.length>3,h=(ic?(cok?98:82):30)+l.length*24,uc=MX(m);
 const p=P2(`M${x+16},${y}H${x+w-16}q16,0 16,16V${y+h-16}q0,16 -16,16H${uc+13}l-13,15 -13,-15H${x+16}q-16,0 -16,-16V${y+16}q0,-16 16,-16Z`);
 m.balon=[x,y,w,h];g.save();g.globalAlpha=cl((m.gir-.9)*10)*cl((1-m.cik)*5);g.save();g.translate(2,5);g.fillStyle='#2a2f3a29';g.fill(p);g.restore();g.fillStyle='#faf8f1';g.fill(p);kontur(p);l.forEach((q,i)=>Y(q,x+w/2,y+25+i*24,21,INK,'center',600));
 if(ic){const a=m.s.length,ad=cok?(w-70)/(a-1):Math.min(46,150/a),ko=cok?.9:1;m.s.forEach((q,i)=>{const X=x+34+i*ad,Y0=y+h-(cok?38:22);g.save();if(q.ok)g.globalAlpha*=.45;siparisIkon(q,X,Y0,ko,1);g.restore();if(q.ok)onay(X+8,Y0-4,12)});
  const o=m.kal/m.sab;cok?cubuk(x+18,y+h-19,w-36,10,o):cubuk(x+w-74,y+h-32,58,13,o);if(yokMu(m)){const k=m.yokK=[x+w-104,y+h-6,98,34];boya(kutu(...k,11),'#f0e3c2',{d:3,w:2});Y('Kalmadı',k[0]+49,k[1]+17,18,'#7f211c')}else m.yokK=null}
 g.restore();
}
// Konuşmak isteyenin omzunda balon çıkar. Dokununca sorusunu sorar, altta iki cevap belirir.
const sohK=m=>[MX(m)+62,L.yw-100,58,52],cevapK=i=>[12+i*288,L.yw-72,280,60];
function sohbetCiz(){
 for(const m of G.s.must){if(m.soh===undefined||m.sohB||m.cik||m.gir<1||G.sohbet)continue;const[x,y]=sohK(m),z=az?0:Math.sin(G.sn*4)*2.5;yer(x+29,y+24+z,1,()=>{b_('M-24,-20H24Q30,-20 30,-14V8Q30,14 24,14H2L-14,26L-10,14H-24Q-30,14 -30,8V-14Q-30,-20 -24,-20Z','#ecd27e',{d:4,w:2.3});for(const q of[-12,0,12])E(q,-3,4,4,INK)})}
 const k=G.kalp;if(k&&G.sn-k.sn<1.5&&!az){const t=(G.sn-k.sn)/1.5;for(let i=0;i<4;i++){const u=cl(t*1.3-i*.09);if(u<=0||u>=1)continue;g.save();g.globalAlpha=Math.sin(u*Math.PI);yer(k.x+(i-1.5)*30+Math.sin(u*7+i)*7,L.yw-170-u*70,.62,()=>b_('M0,24C-34,2 -26,-26 -8,-22C-3,-21 0,-16 0,-12C0,-16 3,-21 8,-22C26,-26 34,2 0,24Z','#c5402f',{d:4}));g.restore()}}
 const m=G.sohbet;if(!m)return;SOHBET[m.soh].c.forEach((c,i)=>dgm(cevapK(i),c[0],i?'mavi':'yesil',23));
}
function dukkan(){
 const s=G.s;if(s.evre==='sabah')return sah('araba')&&!s.arabaGitti?dagitim():kapali();
 arka('dukkan'+(s.olay||'')+s.hava+kademe('sira'),dukkanArka);havaCiz(38,SK+32,W-76,L.yw-SK-32);
 for(const m of s.must)kisi({...m,px:MX(m),py:L.yw+8,po:L.po});
 const ac=G.sn-(G.acilisSn??-9);if(ac<.9&&!az){g.save();g.beginPath();g.rect(38,SK+32,W-76,L.yw-SK-32);g.clip();g.translate(0,-(L.yw-SK)*ac*ac/.81);sp('kepenk',0,0,1,[0,SK,W,L.yw-SK+4],kepenk);g.restore()}
 arka('dukkanOn'+(kesVar()||yayVar()?1:0),()=>{dukkanOn()});
 s.must.forEach(balonCiz);sohbetCiz();
 raflar(d?.ne==='raf'&&d.tasindi?d.u:null);
 if(kesVar()||yayVar()){G.mod==='yayik'?yayikTahta():kesTahta();
  if(kesVar()&&yayVar())L.mod.forEach((k,i)=>{const on=(G.mod==='yayik')===!!i;boya(kutu(...k,14),on?'#faf8f1':'#7f332b',{d:4,w:2.3});const X=k[0]+k[2]/2,Y0=k[1]+k[3]-9;g.save();if(!on)g.globalAlpha=.7;i?yayikP(X,Y0+4,.34,.6):urunP(kesU(),X-2,Y0,.4);g.restore()});if(s.ozelS)sepetDugme(L.sepet)}
 else{const bos=L.kt[1]+L.kt[3]/2;if(!s.raf.sut.length&&!s.raf.yogurt.length)ipucu('Raf boş. Kazandan tezgâha süt hazırla',W/2,bos-14);else if(s.must.some(m=>!m.cik))ipucu('Ürünü müşteriye sürükle ya da dokun',W/2,bos-14)}
 if(!d&&ders('ver')&&s.must.some(m=>m.gir>=1&&!m.cik)&&s.raf.sut.length){const m=s.must.find(m=>!m.cik);if(m.s.some(q=>q.u==='sut'&&!q.ok))el([[60,L.ry-30],[MX(m),L.yw-90]],1.5)}
}
function sepetDugme(k){dgm(k,(X,Y0)=>sepetCiz(X,Y0+13,.42),'sari');if(G.s.ozelS.l.some(q=>q.v<q.n&&ozelVar(q)))isaret(k,'!')}
const ozelVar=q=>KG[q.u]?G.s.raf[q.u].reduce((a,b)=>a+b.kg,0)>=.98:G.s.raf[q.u].length>0;
function sepetCiz(x,y,s){sp('sepet',x,y,s,[-62,-86,124,94],()=>{cizgi('M-44,-40C-44,-92 44,-92 44,-40',10);cizgi('M-44,-40C-44,-92 44,-92 44,-40',5.4,'#b98a56');b_('M-52,-42H52L42,0H-42Z','#cda06c',{d:7,k:'#5d3a20'});for(let i=0;i<3;i++)cizgi(`M${-49+i*3},${-30+i*11}H${49-i*3}`,1.8,'#8a5a30');for(let i=-4;i<5;i++)cizgi(`M${i*11},-40L${i*9},-2`,1.6,'#8a5a30');boya(kutu(-56,-48,112,11,5),'#b98a56',{g:0,w:2.2})})}
const istenenKg=()=>{const s=G.s;let q=null,o=9;for(const m of s.must)if(!m.cik)for(const z of m.s)if(z.u===kesU()&&!z.ok&&m.kal/m.sab<o){o=m.kal/m.sab;q=z.kg}return q};
const kgX=kg=>L.pw*kg/AYAR.peynir.kg;
function kesTahta(){
 const s=G.s,u=kesU(),r=BLOK_R[u],ad=ad2(u),b=s.raf[u][0],[tx,ty,tw,th]=L.kt,k=L.ps,x=L.px,y=L.py,h=66*k,ds=24*k,dy=20*k,ist=istenenKg(),te=s.terazi,eksik=ist?Math.max(0,ist-(te?.kg||0)):0;
 const hedef=b&&eksik>.03?cl(b.kg-eksik,0,b.kg):null;
 if(b){const w=kgX(b.kg),bo=d?.ne==='bicak';yerGolge(x+w/2+6,y+4,w*.56,10);
  spT('blok',u+b.kg.toFixed(3)+k.toFixed(2),x,y,1,[-8,-h-dy-8,w+ds+18,h+dy+18],()=>{b_(`M${0},${-h}L${ds},${-h-dy}L${w+ds},${-h-dy}L${w},${-h}Z`,r.ust,{g:0});b_(`M${w},${-h}L${w+ds},${-h-dy}L${w+ds},${-dy}L${w},0Z`,r.yan,{g:0});b_(`M0,${-h}L${w},${-h}L${w},0L0,0Z`,r.on,{d:9,k:u==='peynir'?undefined:'#8a4a22'});
   if(u==='tulum'){g.save();g.beginPath();g.rect(0,-h,w,h);g.clip();R(0,-h,10,h,0,'#c9a878');R(0,-9,w,9,0,'#c9a878');sd=23;for(let i=0;i<26;i++)boya(elips(18+sr()*(L.pw-24),-h*.16-sr()*h*.76,6+sr()*4,4+sr()*3),'#faf4e2',{g:0,w:1.1,r:'#d2bb86'});g.restore();kontur(kutu(0,-h,w,h,0));return}
   if(u==='tereyag'){g.save();g.beginPath();g.rect(0,-h,w,h);g.clip();kontur(kutu(9,-h+9,L.pw/2-18,h-18,9),2,'#c79c3a');for(const q of[.2,.5,.8])papatya(L.pw/2*q,-h/2,9*Math.min(1.2,k),'#faf3d2','#cf9730',0);g.restore();return}
   if(u==='kasar'){g.save();g.beginPath();g.rect(0,-h,w,h);g.clip();R(0,-h,9,h,0,'#b9833c');R(0,-7,w,7,0,'#b9833c55');g.restore();kontur(kutu(0,-h,w,h,0))}
  sd=17;for(let i=0;i<9;i++){const a=14+sr()*(L.pw-28),q=-h*.2-sr()*h*.62;if(a<w-8)E(a,q,2.6+sr()*2,2+sr()*1.4,r.delik)}});
  if(hedef!==null){const X=x+kgX(hedef),yk=bo&&Math.abs(d.kx-X)<5;g.setLineDash([8,7]);cizgi(`M${X+ds},${y-h-dy}L${X},${y-h}L${X},${y}`,3.6,yk?'#50742e':'#a7251f');g.setLineDash([])}
  if(bo){const X=d.kx,in_=d.in*h;cizgi(`M${X+ds},${y-h-dy}L${X},${y-h}L${X},${y-h+in_}`,2.2);bicak(X,y-h-34*k+in_*.9,k)}
  else bicak(x+Math.min(w+ds+40,tw-74),y-h*.78,k*.76);
 }else sigdir('Kesilecek '+ad+' yok',tx+tw/2,ty+th/2,22,tw-40,'#4a5160','center',600);
 // terazi
 const X=L.tx,o=L.te,Y0=AL-20;yer(X,Y0,o,()=>{});sp('terazi',X,Y0,o,[-86,-184,172,192],()=>{yerGolge(0,0,76,9);b_('M-62,-2L-50,-118L50,-118L62,-2Z',R_.mavi,{d:9,k:'#1f3a55'});boya(elips(0,-66,43,43),'#faf8f1',{g:0,w:2.6});boya(kutu(-9,-146,18,30,3),'#bccad1',{g:0});b_('M-76,-168Q0,-124 76,-168L64,-150Q0,-118 -64,-150Z','#e6e4db',{d:5})});
 const kg=te?.kg||0,ac_=v=>-Math.PI*.5+cl(v/1.8,0,1)*Math.PI*1.45-Math.PI*.72;
 yer(X,Y0-66*o,o,()=>{if(ist){g.save();g.lineWidth=11;g.strokeStyle='#6d8e51';g.lineCap='butt';g.beginPath();g.arc(0,0,31,ac_(ist*.88),ac_(ist*1.14));g.stroke();g.restore()}const a=ac_(L.gkg);cizgi(`M0,0L${Math.cos(a)*30},${Math.sin(a)*30}`,5,'#a7251f');boya(elips(0,0,6,6),INK,{g:0});if(ist)Y(ist===.5?'½ kg':'1 kg',0,25,17,INK)});
 if(te&&!(d?.ne==='dilim'&&d.tasindi))dilim(X,Y0-146*o,te.kg,o,te.u);
 sigdir(te&&ist?(te.kg<ist*.87?'Eksik, bir parça daha kes':'Dilimi müşteriye ver'):ist?(ist===.5?'Yarım kilo':'Bir kilo')+' '+ad+', çizgiden kes':te?'Tartıdakine dokun, vitrine dönsün':buyut(ad)+' isteyen olunca buradan kes',tx+tw/2,ty+th-25,20,tw-30,INK,'center',800);
 if(!d&&ist&&b&&!te&&ders('kes')&&hedef!==null){const q=x+kgX(hedef);el([[q,y-h-30],[q,y-h*.42]],1.3)}
}
function dilim(x,y,kg,o=1,u='peynir'){const r=BLOK_R[u];yer(x,y,o,()=>{const w=26+kg*46,a=-w/2-5;b_(`M${a},-38L${a+13},-50L${a+w+13},-50L${a+w},-38Z`,r.ust,{g:0});b_(`M${a+w},-38L${a+w+13},-50L${a+w+13},-11L${a+w},0Z`,r.yan,{g:0});b_(`M${a},-38L${a+w},-38L${a+w},0L${a},0Z`,r.on,{d:4});E(a+w*.3,-24,2,1.5,r.delik);E(a+w*.7,-14,2.2,1.6,r.delik)})}
function bicak(x,y,k){sp('bicak',x,y,Math.min(1.05,k*.6),[-34,-108,70,240],()=>{g.rotate(Math.PI/2);b_('M-8,-14L118,-14Q136,8 118,26L-8,26Z','#e6e4db',{d:5});cizgi('M-4,20L118,20',1.6,'#8ba4b2');boya(kutu(-92,-16,86,32,11),R_.mavi,{d:5});for(const q of[-74,-50,-26])E(q,0,3.6,3.6,'#faf8f1')})}
/* yayık tahtası: yayık ortada, su ve tuz sağda. Yoğurttan ayran, kaymaktan tereyağı */
const suKutu=i=>[420,L.kt[1]+60+i*((L.kt[3]-60)/2+2),166,(L.kt[3]-60)/2-6];
function yayikTahta(){
 const s=G.s,y=s.yayik,[tx,ty,tw,th]=L.kt,X=tx+tw/2,Y0=ty+th-44,k=L.yayik[2],kay=y.yog&&y.tur==='kay',iki=sah('ayran')&&sah('tereyag');
 yerGolge(X+4,Y0+2,50*k,7*k);
 if(y.kalip){const q=k*1.02,ac=(1-y.bas)*46;sp('oyma',X,Y0,q,[-78,-48,156,54],oymaKalip);if(y.bas<1)b_(elips(X,Y0-(48+4*(1-y.bas))*q,(34+16*y.bas)*q,(15-7*y.bas)*q),'#efd98a',{d:6,k:'#8a4a22'});sp('baski',X,Y0-(48+ac)*q,q,[-60,-80,120,86],oymaBaski)}
 else yayikP(X,Y0,k,d?.ne==='yay'?cl((d.y-(Y0-125*k))/(60*k)):.25,y.yog?.7+.3*(y.su||0):0);
 // konanlar: küçük resim, konunca renklenir
 (kay||!sah('ayran')?['yog','tuz']:['yog','su','tuz']).forEach((q,i,l)=>{const a=tx+46,b=ty+48+i*Math.min(58,(th-90)/3);boya(elips(a,b,22,22),y[q]?'#b4c1aa':'#faf8f1',{g:0,w:2});g.save();if(!y[q])g.globalAlpha=.55;if(!i)l.length===2?kaymakP(a,b+9,.36):comlekP(a,b+13,.32);else if(q==='su')b_(`M${a},${b-13}C${a+13},${b+3} ${a+8},${b+13} ${a},${b+13}C${a-8},${b+13} ${a-13},${b+3} ${a},${b-13}Z`,'#93bbd1',{g:0,w:2});else for(const[c,e]of[[-6,-4],[5,-6],[0,2],[-7,6],[7,5],[0,-10]])R(a+c-2,b+e-2,4.4,4.4,1,'#8099a7');g.restore();if(y[q])!i&&kay&&y.n>1?(boya(elips(a+16,b+14,11,11),'#61794f',{g:0,w:2}),Y('2',a+16,b+14,16,'#faf8f1')):onay(a+16,b+14,10)});
 if(y.yog){const h=th-96,p=kutu(tx+tw-44,ty+40,16,h,8),v=y.kalip?y.bas:y.cal,c=y.kalip?'#d6a23a':'#5b7c3f';g.fillStyle='#c7d5dc';g.fill(p);g.save();g.clip(p);R(tx+tw-44,ty+40+h*(1-cl(v)),16,h,0,c);g.restore();kontur(p,1.8)}
 [['Su',kutuIc.su],['Tuz',kutuIc.tuz]].forEach(([ad,f],i)=>{const q=suKutu(i);g.save();if(!i&&(kay||!sah('ayran')))g.globalAlpha=.4;sp('ay'+ad+Math.round(q[3]),q[0],q[1],1,[-4,-4,q[2]+14,q[3]+14],()=>kap2(0,0,q[2],q[3],ad,f));g.restore()});
 const m=y.kalip?'Baskıyı aşağı it, çiçeği çıksın':!y.yog?(iki?'Yoğurt: ayran, kaymak: tereyağı':sah('ayran')?'Vitrinden yoğurdu yayığa sürükle':'Vitrinden kaymağı yayığa sürükle'):kay?(!y.tuz?'Tuzunu at, sonra döv':y.n<2&&s.raf.kaymak.length&&y.cal<.4?'Bir kaymak daha alır, ya da döv':'Kolu çek, yağ toplansın'):!y.su||!y.tuz?(y.su?'Tuzunu at, sonra yay':y.tuz?'Suyunu koy, sonra yay':'Su ve tuz koy, sonra yay'):'Kolu yukarı aşağı çek';
 sigdir(m,tx+tw/2,ty+th-25,20,tw-30,INK,'center',800);
 if(d)return;const v=[X,Y0-60*k],kutudan=i=>{const q=suKutu(i);el([[q[0]+80,q[1]+30],v],1.3)},cek=()=>el([[X,Y0-115*k],v,[X,Y0-115*k]],1),raftan=u=>{const h=rafYer(u,s.raf[u].length-1,s.raf[u].length);el([[h[0],h[1]-24],v],1.4)};
 if(y.kalip){if(ders('tereyag'))el([[X,Y0-120*k],[X,Y0-50*k]],1)}
 else if(!y.yog){if(sah('tereyag')&&ders('tereyag')&&s.raf.kaymak.length)raftan('kaymak');else if(sah('ayran')&&ders('ayran')&&s.raf.yogurt.length)raftan('yogurt')}
 else if(kay?ders('tereyag'):ders('ayran')){if(!kay&&!y.su)kutudan(0);else if(!y.tuz)kutudan(1);else cek()}
}
/* ---- sabah, dükkân kapalı ---- */
function kapali(){
 const s=G.s;arka('kapali'+(s.olay||'')+s.hava,()=>{dukkanArka();kepenk();tezgahUst()});
 const a=G.sn-(G.arabaSn??-9);if(s.arabaGitti&&a<2.2&&!az){g.save();g.beginPath();g.rect(0,SK,W,L.yw-SK);g.clip();arka('sokak'+s.hava,sokakArka);arabaP(296+a*a*190,L.yw-22+Math.sin(a*26)*1.5,arabaO());g.restore();arka('tezgahUst',tezgahUst)}
 raflar(d?.ne==='raf'&&d.tasindi?d.u:null);
 const bos=SIRA.every(u=>!s.raf[u].length),o=(L.ry+44+L.ac[1])/2;
 ipucu(bos?'Rafta ürün yok. Önce süt şişele':s.gun>1?'Saat gelince dükkân kendiliğinden açılır':'Hazır olunca dükkânı aç',W/2,o,21);
 dgm(L.ac,'Dükkânı aç',bos?'kagit':'yesil',34);
 if(s.arabaGitti&&G.arabaPara&&a<3){const t=cl(a*3);g.save();g.globalAlpha=cl((3-a)*2)*t;tabela('Dağıtım +'+G.arabaPara+' ₺',W/2,L.yw-(L.yw-SK)*.62,32,'#f0e3c2');g.restore()}
}
/* ---- dağıtım ---- */
const arabaO=()=>Math.min(1,(L.yw-SK-190)/165);
function sokakArka(){
 const y0=L.yw-76,h=y0-SK;g.save();g.beginPath();g.rect(0,SK,W,L.yw-SK);g.clip();cayir(0,SK,W,h+12,SK+h*.52,GOKR[G.s.hava]);if(G.s.hava==='kar')karOrtu(0,SK,W,h+12,SK+h*.52);ahirEv(500,SK+h*.52+34,Math.min(.72,h/420));cit(-10,W+20,y0+6);
 // yol kıyısındaki güğüm sehpası ve posta kutusu
 yer(26,y0+20,.62,()=>{gugum(0,0,1,1)});
 R(0,y0+8,W,90,0,'#e0d1b6');for(let i=0;i<9;i++)leke(sr()*W,y0+20+sr()*50,60,10,i%2?'#faf8f1':'#ba925b',.3);cizgi(`M0,${y0+8}H${W}`,2);for(let i=0;i<44;i++){const x=sr()*W,y=y0+10;cizgi(`M${x},${y}q-2,-9 -5,-12M${x},${y}q1,-10 5,-13`,2,'#4f6f32')}for(let i=0;i<22;i++)E(sr()*W,y0+22+sr()*50,2.4+sr()*2.6,1.8,'#c5ad8a');g.restore();
 const ip=`M0,${SK+34}Q${W/2},${SK+60} ${W},${SK+34}`;cizgi(ip,4.4);cizgi(ip,2,'#faf8f1');
}
function dagitim(){
 const s=G.s;arka('sokak'+s.hava,sokakArka);havaCiz(0,SK+30,W,L.yw-SK-30);
 s.siparis.forEach((q,i)=>{const x=102+i*194,y=SK+(i===1?53:46),tam=kasaTam(q);yer(x,y,1,()=>{kagit(-84,0,168,122,8,tam?'#b4c1aa':'#faf8f1');boya(kutu(-9,-13,18,32,4),R_.yonca,{g:0,w:2});Y(q.ad,0,33,20,INK);cizgi('M-60,48L60,48',1.6,'#b5c7d0')},[-.02,.015,.02][i]);q.s.forEach((z,j)=>{const n=q.s.length,X=x+(j-(n-1)/2)*Math.min(46,132/n);g.save();if(z.ok)g.globalAlpha=.4;siparisIkon(z,X,y+104,.96);g.restore();if(z.ok)onay(X+6,y+98,10)})});
 if(kademe('araba')){const o=arabaO(),z=L.yw-22-150*o;bayraklar(296-215*o,296+215*o,z-18,10*o,kademe('araba')>1?13:9)}
 arabaP(296,L.yw-22,arabaO());if(kademe('araba')>1){const o=arabaO();for(const q of[-1.6,-.8,0,.8,1.6])papatya(296+q*46*o,L.yw-22-62*o,9*o,'#faf8f1','#d6a23a')}arka('tezgahUst',tezgahUst);raflar(d?.ne==='raf'&&d.tasindi?d.u:null);
 s.siparis.forEach((q,i)=>{const[x,y,w,h]=L.kk(i),tam=kasaTam(q),ust_=d?.ne==='raf'&&d.tasindi&&icinde(d,x,y,w,h);
  sp('kasaA'+i+Math.round(h),x,y,1,[-6,-6,w+16,h+18],()=>kasaKutu(w,h,KASA_R[i%3]));
  const n=q.s.length,ty=y+h-60,k=Math.min(1,(h-74)/112);q.s.forEach((z,j)=>{const X=x+w/2+(j-(n-1)/2)*Math.min(56,(w-46)/Math.max(1,n-.2));if(z.ok)urunP(z.u,X,ty+4,({sut:.86,ayran:.86,yogurt:.62,kaymak:.6,sutlac:.62,lor:.58,dondurma:.5}[z.u]||.5)*k,z.kg);else{const a=z.u==='sut'?[42,86]:({yogurt:[56,46],kaymak:[56,34],sutlac:[52,38],lor:[52,40]})[z.u]||[54,40];bosYer(X-a[0]*k/2,ty-8-a[1]*k,a[0]*k,a[1]*k)}});
  sp('kasaO'+i+Math.round(h)+tam,x,y,1,[-8,h-70,w+20,84],()=>{kasaOnu(w,h-60,36,KASA_R[i%3]);kagit(16,h-34,w-32,33,9,tam?'#8a9e7a':'#faf8f1')});Y(q.ad,x+w/2,y+h-17,20,INK);if(tam)onay(x+w-12,y+10,17);
  if(ust_)kontur(kutu(x-3,y-3,w+6,h+6,17),5,'#dfd179')});
 const n=s.siparis.filter(kasaTam).length;dgm(L.yolla,'Arabayı yola çıkar','yesil',29,{soluk:!n});dgm(L.erken,'Dükkânı aç','kagit',25);
 if(L.kk(0)[1]-L.ry>70&&!n)ipucu('Ürünleri kasalara koy, araba dağıtsın',W/2,L.ry+66,20);
 if(!d&&ders('kasa')&&s.raf.sut.length){const[x,y,w,h]=L.kk(0);el([[60,L.ry-30],[x+w/2,y+h/2]],1.4)}
}
/* ============ GÜN SONU: akşam ahırı ============ */
// Akşam ekranı: üstte tabela, altta kartlar, ikisinin arasında ahır ve uyuyan inekler
function aksamYer(){
 const n=aksamKart().length,sat=n>2?2:n?1:0,by=UP+lerp(46,66,L.t),bh=lerp(206,256,L.t),bas=H-AP-108,kh=sat?Math.min(182,(bas-by-bh-56-126)/sat-12):0,ky=bas-sat*(kh+12)+4;
 return{n,by,bh,kh,ky,y0:ky-56-Math.min(118,(ky-56-by-bh)*.62),s:cl((ky-56-by-bh)/330,.34,.62)};
}
function aksamArka(){
 const{y0,s}=aksamYer();gok(0,0,W,H,'#243b50','#676075');g.fillStyle='#ebe3cd';sd=23;for(let i=0;i<34;i++){const r=1+sr()*1.8;E(sr()*W,sr()*y0*.95,r,r,'#ebe3cd')}
 g.fillStyle='#395144';g.fill(P2(`M0,${y0+8}Q150,${y0-46} 320,${y0}T592,${y0-20}V${H}H0Z`));cizgi(`M0,${y0+8}Q150,${y0-46} 320,${y0}T592,${y0-20}`,2,'#263831');g.fillStyle='#30463c';g.fill(P2(`M0,${y0+60}Q220,${y0+10} 592,${y0+50}V${H}H0Z`));for(let i=0;i<60;i++){const x=sr()*W,y=y0+80+sr()*(H-y0-80);cizgi(`M${x},${y}q-2,-8 -5,-11M${x},${y}q1,-9 4,-12`,2,'#263831')}
 // ahır
 ahirEv(112,y0+46,cl(s*2,.72,1.15),1);
 const l=g.createRadialGradient(112,y0+30,10,112,y0+30,220);l.addColorStop(0,'rgba(220,186,132,.55)');l.addColorStop(1,'rgba(210,158,96,0)');g.fillStyle=l;g.fillRect(0,y0-220,360,460);
}
// Önce alınabilenler, sonra kilitliler. Dörtten fazlaysa sayfa sayfa
const aksamHepsi=()=>{const l=LISTE.filter(q=>!sah(q.id));return l.filter(satinAlinir).concat(l.filter(q=>!satinAlinir(q)))};
const aksamKart=()=>{const l=aksamHepsi(),n=Math.max(1,Math.ceil(l.length/4));if(G.kartS>=n)G.kartS=0;return l.slice(G.kartS*4,G.kartS*4+4)};
function aksam(){
 const s=G.s,o=s.ozet,t=az?9:G.sn-(G.aksamSn||0),gel=(i,f)=>{const a=cl((t-.2-i*.13)*5);if(a<=0)return;g.save();g.globalAlpha*=a;g.translate(0,(1-a)*12);f();g.restore()};
 const{y0,by,bh,kh,ky,s:kc,n:kn}=aksamYer();arka('aksam'+kn,aksamArka);
 const ns=s.inek.length;s.inek.forEach((q,i)=>{const ar=ns>3&&i<3,x=ns>3?(ar?290+i*100:(ns>5?180:236)+(i-3)*142):(ns>2?258:310)+i*(ns>2?112:150),y=y0+(ns>3?(ar?50:112):66+(i%2)*14);inekP(x,y,kc*(ns>3?.7:ns>2?.82:1),q.ir,1);if(!az){const z=(G.sn*.4+i*.33)%1;g.save();g.globalAlpha=(1-z)*.9;Y('z',x-(ns>3?110:190)*kc-z*10,y-(ns>3?150:250)*kc-z*22,18+z*8,'#ebe3cd');g.restore()}});
 // tahta tabela
 const X=30,w=W-60;
 sp('tabela'+Math.round(bh),X,by,1,[-10,-60,w+30,bh+76],()=>{for(const x of[70,w-70]){cizgi(`M${x},-60L${x},14`,7);cizgi(`M${x},-60L${x},14`,3.4,'#faf8f1')}R(6,10,w,bh,20,'rgba(17,12,17,.3)');boya(kutu(0,0,w,bh,20),R_.mavi,{d:9,k:'#1f3a55'});boya(kutu(14,14,w-28,bh-28,13),'#faf8f1',{g:0,w:2});for(const[a,b]of[[34,34],[w-34,34],[34,bh-34],[w-34,bh-34]])papatya(a,b,5.4,R_.yonca,'#d6a23a',0);for(const x of[70,w-70])boya(elips(x,8,6,6),'#d6a23a',{g:0,w:1.8})});
 const M=W/2,kaz=o.kazanc+o.bahsis+o.dagitim+(o.ozel||0)-o.yem-(o.malz||0)-(o.ceza||0);
 gel(0,()=>Y(s.gun+'. gün bitti',M,by+46,34,INK));
 gel(1,()=>{const m='+'+kaz+' ₺';Y(kaz<0?kaz+' ₺':m,M,by+lerp(86,98,L.t),lerp(46,56,L.t),'#9d2620')});
 const f=[],f_=sah('araba')?4:3;f.push([(x,y)=>siseP(x,y+26,.5),o.must,f_>3?'kişi':'müşteri']);if(sah('araba'))f.push([(x,y)=>arabaP(x-4,y+13,.13),o.dagitim+' ₺','dağıtım']);f.push([(x,y)=>{boya(elips(x,y,20,20),'#d6a23a',{d:3,w:2.2});Y('₺',x,y,24,INK)},o.bahsis+' ₺','bahşiş']);f.push([(x,y)=>otYem(x,y),'-'+(o.yem+(o.malz||0))+' ₺','gider']);
 const yy=by+bh-lerp(56,72,L.t);f.forEach(([ik,v,ad],i)=>gel(2+i,()=>{const x=M+(i-(f.length-1)/2)*(f.length>3?120:158)-(f.length>3?12:0);ik(x-30,yy);Y(v+'',x+2,yy-8,22,INK,'left');Y(ad,x+2,yy+14,16,'#5d6470','left',600)}));
 // yarın için
 if(!aksamHepsi().length)gel(5,()=>rafOzet(by+bh+18,y0-190*kc-by-bh-18));
 const k=aksamKart(),sf=Math.ceil(aksamHepsi().length/4);L.kart=[];L.kartOk=sf>1?[W-70,ky-54,54,48]:null;
 const hy=s.yarinHava&&s.yarinHava!=='acik'?HAVA[s.yarinHava].yarin:'';const not=G.ozelNot?G.ozelNot:OLAY[s.yarin]?.yarin?OLAY[s.yarin].yarin:hy?hy:o.kac?'Bekleyip giden '+o.kac+' müşteri oldu.':o.tas?'Süt taştı, kaynarken göz ucuyla bak.':s.yuva.some(q=>q&&q.u!=='yogurt'&&s.gun+1-q.gun>=(q.u==='kasar'?AYAR.kasar.gun:1))?'Raftaki peynir sabaha hazır olacak.':'Güzel gündü, eline sağlık!';
 if(k.length)gel(5,()=>{if(L.kartOk){sigdir(not,M-22,ky-28,20,470,'#ebe3cd','center',600);dgm(L.kartOk,(X,Y0)=>cizgi(`M${X-6},${Y0-10}L${X+6},${Y0}L${X-6},${Y0+10}`,4.6,INK),'sari')}else ipucu(not,M,ky-28,20)});else gel(5,()=>ipucu(OLAY[s.yarin]?.yarin||hy?not:'Her şeyi aldın. '+not,M,ky-22,20));
 k.forEach((q,i)=>gel(6+i,()=>{const x=20+(i%2)*280,y=ky+(i/2|0)*(kh+12),w2=272,ac=satinAlinir(q),yet=s.para>=q.bedel;L.kart.push([[x,y,w2,kh],q]);
  const sol=k.length===1?140:0;g.save();g.translate(sol,0);L.kart.at(-1)[0][0]+=sol;
  sp('kart'+Math.round(kh)+(ac?1:0),x,y,1,[-6,-6,w2+14,kh+18],()=>{kagit(0,0,w2,kh,18,ac?'#ebe2ba':'#e0ded5');kontur(kutu(8,8,w2-16,kh-16,12),1.6,ac?'#cfa64e':'#a5b8c0')});
  g.save();if(!ac)g.globalAlpha*=.45;const X=x+61,Y0=y+kh*.64;({yogurt:()=>comlekP(X,Y0,1),peynir:()=>peynirB(X,Y0,.68),ayran:()=>yayikP(X,Y0+8,.72,.2),araba:()=>arabaP(X+3,Y0-6,.245),kaymak:()=>kaymakP(X,Y0-2,1),tereyag:()=>urunP('tereyag',X-3,Y0,.72),kasar:()=>urunP('kasar',X,Y0,.72),lor:()=>lorP(X,Y0,.95),tulum:()=>urunP('tulum',X-2,Y0,.72),sutlac:()=>sutlacP(X,Y0,1),dondurma:()=>dondurmaP(X,Y0+14,.78),salep:()=>salepP(X-4,Y0+6,.92)}[q.id]||(()=>inekP(X+7,Y0+4,.25,q.inek)))();g.restore();
  Y(q.ad,x+120,y+kh*.24,q.ad.length>11?18.5:22,INK,'left');sar(q.alt,16,138).forEach((z,j)=>Y(z,x+120,y+kh*.24+23+j*18,16,'#5d6470','left',600));
  if(ac)dgm([x+120,y+kh-55,138,45],q.bedel+' ₺',yet?'yesil':'kagit',23,{soluk:!yet});else{kilitP(x+130,y+kh-30,.7);Y(s.gun>=q.gun?'Önce '+LISTE.find(z=>z.id===q.once).ad:q.gun+'. günün akşamı',x+147,y+kh-29,14.5,'#5d6470','left',600)}
  g.restore()}));
 boya(kutu(W-172,UP+8,136,38,13),'#faf8f1',{g:0,w:2.2});boya(elips(W-152,UP+27,12,12),'#d6a23a',{g:0,w:2});Y('₺',W-152,UP+27,15,INK);Y(Math.round(s.para)+'',W-48,UP+27,23,INK,'right');
 if(G.test)tabela('Deneme günü',s.ozelS?240:164,UP+27,16,'#f0e3c2');L.sepetA=s.ozelS?[84,UP+5,72,44]:null;if(L.sepetA)sepetDugme(L.sepetA);
 // köşede başarım defteri, altta yükseltmeler
 dgm(L.defter=[14,UP+5,62,44],(X,Y0)=>kurdele(X,Y0-3,.42),'kagit');if(odulBekler())isaret(L.defter,odulBekler());
 const yv=YUK.some(q=>kademe(q.id)||s.gun>=q.gun);L.yukB=yv?[16,H-AP-98,206,84]:null;L.sabah=yv?[234,H-AP-98,342,84]:[116,H-AP-98,360,84];
 if(s.teklif&&!G.panel&&t>1.6)G.panel='teklif';
 if(yv){dgm(L.yukB,'Yükselt','sari',31);if(yukVar())isaret(L.yukB,'!')}
 dgm(L.sabah,'Sabah olsun','kiremit',34);
}
// Her şey alınınca boş kalan yere vitrinin dökümü gelir: yarına ne kaldı, ne eksik
function rafOzet(y,h){
 if(h<150)return;const l=SIRA,n=4,kh=Math.min(74,(h-46)/3),w=532,H_=kh*3+46;kagit(30,y,w,H_,20,'#faf8f1');Y('Yarına kalanlar',W/2,y+23,20,INK);
 l.forEach((u,i)=>{const x=42+(i%n)*129,Z=y+42+(i/n|0)*kh,r=G.s.raf[u],a=KG[u]?kgVar(u):r.length,m=rafMax(u);if(!KG[u]&&!a||KG[u]&&a<.5){boya(kutu(x-2,Z,125,kh-6,11),'#f3ddd4',{g:0,c:0})}
  siparisIkon({u,kg:1},x+25,Z+kh*.5+12,.86);Y(KG[u]?a.toLocaleString('tr',{maximumFractionDigits:1})+' kg':a+'/'+m,x+55,Z+kh*.5-9,19,INK,'left');sigdir(buyut(ad2(u)),x+55,Z+kh*.5+12,15,68,'#5d6470','left',600)})}
const otYem=(x,y)=>sp('yem',x,y,1,[-30,-26,60,52],()=>{sd=5;b_('M-22,-4L22,-4L17,18L-17,18Z',R_.yonca,{d:3,w:2});otlar(-22,-12,16,34)});
/* ============ GİRİŞ ============ */
function girisArka(){
 gok(0,0,W,H,'#93bbd1','#e9eee6');bulut(120,UP+70,1.3);bulut(470,UP+118,1);bulut(300,UP+40,.7);const y0=H*.47;
 g.fillStyle='#7b9257';g.fill(P2(`M0,${y0+10}Q160,${y0-70} 330,${y0}T592,${y0-30}V${H}H0Z`));cizgi(`M0,${y0+10}Q160,${y0-70} 330,${y0}T592,${y0-30}`,2.2,'#48652e');
 degirmen(86,y0-14,1.2);agac(556,y0+16,.8);agac(180,y0-30,.6);ahirEv(470,y0+34,1.05);
 g.fillStyle='#6a8743';g.fill(P2(`M0,${y0+70}Q220,${y0+10} 592,${y0+60}V${H}H0Z`));cizgi(`M0,${y0+70}Q220,${y0+10} 592,${y0+60}`,2,'#48652e');
 sd=9;for(let i=0;i<70;i++){const x=sr()*W,y=y0+90+sr()*(H-y0-90);cizgi(`M${x},${y}q-2,-8 -5,-11M${x},${y}q1,-9 4,-12`,2,'#48652e')}for(let i=0;i<20;i++)papatya(sr()*W,y0+110+sr()*(H-y0-120),4.4,i%3?'#faf8f1':'#b1675e','#d6a23a',0)
}
function girisDugme(){const y=H-AP-lerp(292,330,L.t);return{ana:[96,y,400,96],test:[96,y+112,400,70],bastan:G.var?[176,y+194,240,54]:null,basari:[16,UP+12,68,58],ayar:[W-84,UP+12,68,58]}}
function giris(){
 arka('giris',girisArka);const y0=H*.47,n=G.sn,b=girisDugme(),iy=Math.min(y0+210,b.ana[1]-22),k=Math.min(1.02,(iy-y0+120)/300);
 inekP(238,iy,k,'sari',n%4.2<.14,{sy:1+(az?0:Math.sin(n*1.6)*.008)});gugumP(492,iy+4,k,1);siseP(418,iy+10,.8*k);
 // başlık
 const ty=UP+lerp(118,170,L.t);{const gz=!az&&(G.sn+1)%4.2<.13;sp('logo'+gz,296,ty+lerp(26,34,L.t),.42,[-550,-262,1100,560],()=>logo(gz),{a:-.025})}
 tabela('süt dükkânı',296,ty+lerp(150,164,L.t),24,'#f0e3c2');
 dgm(b.ana,G.var?'Devam et: '+G.s.gun+'. gün':'Oyna','kiremit',40);
 dgm(b.test,(X,Y0)=>{Y('Deneme: 16. gün, her şey açık',X,Y0-9,23,INK);Y('Kendi oyununa dokunmaz',X,Y0+15,16,'#5d6470','center',600)},'mavi');
 if(b.bastan)dgm(b.bastan,'Baştan başla','kagit',22);
 dgm(b.basari,(X,Y0)=>kurdele(X,Y0-4,.52),'kagit');if(G.var&&odulBekler())isaret(b.basari,odulBekler());dgm(b.ayar,(X,Y0)=>disli(X,Y0,17),'kagit');
}
/* ============ OLAY KARTI: sabah, günün haberi ============ */
function olayResim(o,ir){
 const w=404,h=196,y0=h*.46,hh=G.s.hava;g.save();g.beginPath();g.roundRect(0,0,w,h,16);g.clip();cayir(0,0,w,h,y0,{k:.6,d:.82,...GOKR[hh]});if(hh==='kar')karOrtu(0,0,w,h,y0);
 if(hh==='yagmur')for(const[a,b,s]of[[80,30,1.5],[214,22,1.8],[336,34,1.5]])yer(a,b,s,()=>{E(0,0,46,14,'#8497a4');E(-14,-9,22,14,'#8497a4');E(14,-7,18,12,'#8497a4')});
 if(hh==='sicak')sicakCiz(0,0,w,h);
 if(o==='pazar'){bayraklar(-6,w+6,14,16,13);pazarTezgah(84,h-18,1.12,R_.yonca,['#c5402f','#d6a23a','#6d8e51']);pazarTezgah(206,h-26,1,R_.mavi,['#6d8e51','#cf7a2c']);pazarTezgah(326,h-16,1.14,'#658649',['#d6a23a','#a93b32'])}
 else if(o==='kacak'){inek(262,h-16,.62,ir);for(let i=0;i<3;i++)cizgi(`M${352+i*12},${h-60+i*16}h${26-i*4}`,3,'#faf8f1');cit(-20,120,h-6,1.3);g.save();g.translate(128,h-6);g.rotate(-.5);b_('M-3,0V-66H5V0Z','#faf8f1',{d:3,w:1.8});boya(kutu(4,-58,56,9,3),'#faf8f1',{d:3,w:1.8});boya(kutu(4,-30,56,9,3),'#faf8f1',{d:3,w:1.8});g.restore()}
 else if(o==='dugun'){const q=G.s.hava;bayraklar(-6,w+6,12,16,13);ahirEv(72,h-16,.72);kisi({tip:'gelin',px:236,py:h+20,po:.72,gir:1,cik:0,ruh:1,f:0,kal:1,sab:1});kisi({tip:'davulcu',px:338,py:h+22,po:.62,gir:1,cik:0,ruh:1,f:2,kal:1,sab:1})}
 else if(o==='kafile'){otobus(130,h-22,1.25);kisi({tip:'turist',px:284,py:h+24,po:.66,gir:1,cik:0,ruh:1,f:0,kal:1,sab:1});kisi({tip:'turist2',px:360,py:h+26,po:.6,gir:1,cik:0,ruh:1,f:2,kal:1,sab:1})}
 else if(o==='denetim'){ahirEv(84,h-14,.8);kisi({tip:'zabita',px:270,py:h+22,po:.78,gir:1,cik:0,ruh:0,f:0,kal:1,sab:1})}
 else if(o==='kesinti'){g.fillStyle='rgba(30,42,60,.55)';g.fillRect(0,0,w,h);for(const x of[70,330]){cizgi(`M${x},${h}V60M${x-26},76H${x+26}`,8);cizgi(`M${x},${h}V60M${x-26},76H${x+26}`,4.4,'#b98a56')}cizgi('M48,80Q140,130 176,110M352,80Q260,130 224,112',3);b_('M212,20L176,92H200L184,156L236,76H208L226,20Z','#ecc04f',{d:6,k:'#8a5a1a'})}
 else if(o==='buzagi'){inek(236,h-14,.6,ir);inek(96,h-10,.3,ir);yer(60,56,.7,()=>b_('M0,24C-34,2 -26,-26 -8,-22C-3,-21 0,-16 0,-12C0,-16 3,-21 8,-22C26,-26 34,2 0,24Z','#c5402f',{d:4}))}
 else if(hh==='kar'){inek(280,h-14,.5,'benek');yer(120,h-10,1,()=>{boya(elips(0,-24,30,28),'#fbfcfb',{d:7});boya(elips(0,-68,21,20),'#fbfcfb',{d:5});for(const q of[-7,7])E(q,-72,2.6,3,INK);b_('M0,-67L20,-62L0,-60Z','#e08a3a',{g:0,w:1.5});b_('M-22,-54Q0,-42 22,-54L24,-46Q0,-34 -24,-46Z',R_.yonca,{d:2,w:2});b_('M-20,-84H20V-90H12V-108H-12V-90H-20Z','#3a3c44',{d:3,w:2})})}
 else if(hh==='yagmur'){inek(210,h-14,.5,'benek');yer(178,h-104,1,()=>{cizgi('M0,-34V22',5);cizgi('M0,-34V22',2,'#b98a56');b_('M-62,-8C-58,-62 58,-62 62,-8C50,-18 38,-18 30,-8C20,-18 8,-18 0,-8C-8,-18 -20,-18 -30,-8C-38,-18 -50,-18 -62,-8Z',R_.yonca,{d:5})})}
 else{inek(200,h-14,.56,'sari');cit(-20,110,h-6,1.1)}
 if(hh==='yagmur')yagmurCiz(0,0,w,h,.8);if(hh==='kar')karCiz(0,0,w,h);if(hh==='ruzgar')ruzgarCiz(0,0,w,h);
 g.restore();kontur(kutu(0,0,w,h,16));
}
// Sabahın haberi: günün olayı, hava ve çok aranan ürün
function olayKart(){
 const s=G.s,o=s.olay,q=OLAY[o],h=hv(),y=H/2-250,ir=o==='buzagi'?s.buzagi:s.inek[s.kacak?.i]?.ir||'sari';kagit(76,y,440,506,26,'#faf8f1');kontur(kutu(86,y+10,420,486,18),1.7,'#94afbd');
 sp('olay-'+(o||'')+s.hava+ir,94,y+18,1,[-4,-4,412,204],()=>olayResim(o,ir));Y(s.gun+'. gün • '+mevsim(s.gun).ad,296,y+236,18,'#5d6470','center',600);
 sigdir(q?(o==='kacak'||o==='buzagi'?INEK_AD[ir]+' '+q.ad:q.ad):h.ad,296,y+264,31,400,INK);
 const l=q?q.alt.concat(s.hava==='acik'?[]:[h.ad+'. '+h.alt]):[h.alt];l.forEach((z,i)=>sigdir(z,296,y+296+i*25,20,404,'#5d6470','center',600));
 if(s.gozde){const Z=y+296+3*25+10;boya(kutu(104,Z-16,384,36,12),'#ecd9a0',{g:0,w:1.8});siparisIkon({u:s.gozde,kg:1},134,Z+10,.72);Y('Günün gözdesi '+ad2(s.gozde)+', %'+Math.round((AYAR.gozde-1)*100)+' pahalı',164,Z+2,18.5,INK,'left')}
 dgm(panelDugme().tamam,'Haydi','yesil',30);
}
/* ============ ÖZEL SİPARİŞ ============ */
function ozelSatir(o,i,y,koy){const q=o.l[i],x=100;boya(kutu(x,y,392,62,14),q.v>=q.n?'#dfe6d2':'#f0ead8',{g:0,w:1.6,r:'#a5b8c0'});siparisIkon({u:q.u,kg:1},x+36,y+46,1);Y((KG[q.u]?q.n+' kilo ':q.n+' '+BIRIM[q.u]+' ')+ad2(q.u),x+72,y+(koy?22:32),21,INK,'left');
 if(koy){cubuk(x+72,y+38,150,12,q.v/q.n,'#d6a23a');Y(q.v+'/'+q.n,x+232,y+44,16,'#5d6470','left',600);if(q.v>=q.n)onay(x+345,y+31,17)}}
function teklifKart(){
 const o=G.s.teklif,b=panelDugme();if(!o){G.panel=null;return}const q=OZEL[o.i],n=o.l.length,h=372+n*70,y=H/2-h/2;kagit(76,y,440,h,26,'#faf8f1');kontur(kutu(86,y+10,420,h-20,18),1.7,'#94afbd');
 g.save();g.beginPath();g.roundRect(100,y+26,120,124,14);g.fillStyle='#c5d6dd';g.fill();g.clip();kisi({tip:q.tip,px:160,py:y+168,po:.62,gir:1,cik:0,ruh:0,f:0,kal:1,sab:1});g.restore();kontur(kutu(100,y+26,120,124,14));
 Y('Özel sipariş',234,y+44,26,INK,'left');sar(q.s,18,256).slice(0,4).forEach((z,i)=>Y(z,234,y+72+i*23,18,'#5d6470','left',600));
 o.l.forEach((_,i)=>ozelSatir(o,i,y+164+i*70,0));const Z=y+178+n*70;Y('En geç '+o.son+'. gün',104,Z+10,20,INK,'left');boya(elips(384,Z+10,14,14),'#d6a23a',{g:0,w:2});Y('₺',384,Z+10,17,INK);Y('+'+o.odul,404,Z+10,27,'#9d2620','left');
 sigdir('Rafta biriktir, sepetten teslim et',296,Z+42,17,390,'#5d6470','center',600);dgm(b.kabul,'Kabul','yesil',28);dgm(b.olmaz,'Olmaz','kagit',24);
}
function ozelKart(){
 const o=G.s.ozelS,b=panelDugme();if(!o){G.panel=null;return}const n=o.l.length,h=196+n*70,y=H/2-h/2;kagit(76,y,440,h,26,'#faf8f1');kontur(kutu(86,y+10,420,h-20,18),1.7,'#94afbd');sepetCiz(130,y+72,.56);
 Y('Sepet: '+OZEL[o.i].ad,176,y+42,26,INK,'left');Y('En geç '+o.son+'. gün • +'+o.odul+' ₺',176,y+70,18,'#5d6470','left',600);o.l.forEach((q,i)=>{ozelSatir(o,i,y+92+i*70,1);if(q.v<q.n)dgm(b['o_'+i],'Koy',ozelVar(q)?'yesil':'kagit',22,{soluk:!ozelVar(q)})});dgm(b.tamam,'Kapat','kagit',26);
}
/* ============ LİSTELER: yükseltmeler, başarımlar ve ayarlar ============ */
const isaret=([x,y,w],m)=>{const X=x+w-6,Y0=y+4;boya(elips(X,Y0,15,15),'#a7251f',{g:0,w:2.2});Y(m+'',X,Y0+1,19,'#faf8f1')};
function disli(x,y,r){let q='';for(let i=0;i<32;i++){const a=i/32*Math.PI*2-.1,z=(i>>1)%2?r:r*1.32;q+=(i?'L':'M')+(x+Math.cos(a)*z)+','+(y+Math.sin(a)*z)}boya(P2(q+'Z'),R_.mavi,{g:0,w:2});boya(elips(x,y,r*.46,r*.46),'#faf8f1',{g:0,w:2})}
// köy yarışmalarının kurdelesi, ortasında inek. sol: kazanılmamış
function kurdele(x,y,s=1,sol=0){sp('kurdele'+sol,x,y,s,[-52,-52,104,122],()=>{const a=sol?'#c9c8c0':R_.yonca,b=sol?'#dedcd3':R_.yag,k=sol?'#8d8f92':undefined;
 b_('M-22,14L-32,64L-15,54L-4,66L2,18Z',a,{d:4,k});b_('M22,14L32,64L15,54L4,66L-2,18Z',a,{d:4,k});let q='';for(let i=0;i<=28;i++){const t=i/28*Math.PI*2,r=i%2?47:38;q+=(i?'L':'M')+Math.cos(t)*r+','+Math.sin(t)*r}b_(q+'Z',a,{d:5,k});boya(elips(0,0,32,32),b,{g:0,w:2.2});boya(elips(0,0,26,26),'#faf8f1',{g:0,w:1.6});g.save();if(sol)g.globalAlpha=.3;inekBas(0,2,.4,'benek');g.restore()})}
const LK=n=>{const h=Math.min(H-UP-AP-28,n*92+168),y=UP+(H-UP-AP-h)/2;return{x:16,w:W-32,y,h,s:(h-168)/n,y0:y+74}};
function listeKagit(l,ad,sag){kagit(l.x,l.y,l.w,l.h,26,'#faf8f1');kontur(kutu(l.x+10,l.y+10,l.w-20,l.h-20,18),1.7,'#94afbd');Y(ad,l.x+32,l.y+44,34,INK,'left');if(sag)sag(l.x+l.w-32,l.y+44)}
const paraEtiket=(x,y)=>{const m=Math.round(G.s.para)+'';g.font='800 25px "Baloo 2",sans-serif';const w=g.measureText(m).width;boya(elips(x-w-22,y,14,14),'#d6a23a',{g:0,w:2});Y('₺',x-w-22,y,17,INK);Y(m,x,y,25,INK,'right')};
// satır zemini. parlayan satır az önce alınandır
function satir(l,i,id,soluk){const y=l.y0+i*l.s,a=G.sn-(G.parla?.id===id?G.parla.sn:-9),v=cl(1-a*1.1);boya(kutu(l.x+18,y+3,l.w-36,l.s-6,14),soluk?'#eceae2':v>0?mix('#e3ebdc','#ecd27e',v):'#e3ebdc',{g:0,w:1.5,r:'#a5b8c0'});return y+l.s/2}
const YUK_IK={sagim:(x,y)=>gugumP(x,y+29,.36,1),tezgah:(x,y)=>{comlekP(x-13,y+24,.34,'ortu');kalipKP(x+15,y+27,.3)},raf:(x,y)=>{siseP(x-15,y+27,.44,'urun');comlekP(x+13,y+27,.5)},kazan:(x,y)=>sp('kazanKap',x,y+20,.12,[-262,-300,524,316],()=>kazanKap(0,1)),sira:(x,y)=>yer(x,y,.62,()=>{for(const q of[-38,38])boya(kutu(q-3,-10,6,52,2),'#b98a56',{g:0,w:2});golgelik(-46,-36,92,0)}),dolap:(x,y)=>{comlekP(x,y+27,.66,'ortu')},yem:(x,y)=>otYem(x,y+2),yayik:(x,y)=>yayikP(x,y+32,.42,.2),araba:(x,y)=>arabaP(x-3,y+22,.15),tabela:(x,y)=>sp('yolTab',x,y+27,.9,[-34,-62,70,66],()=>{boya(kutu(-3,-40,7,42,2),'#b98a56',{g:0,w:2});b_('M-28,-56H18L30,-45L18,-34H-28Z','#d6a23a',{d:4});Y('SÜT',-5,-45,13,INK)}),ocak:(x,y)=>sp('tencere',x,y+20,.2,[-164,-184,328,192],tencere),buz:(x,y)=>sp('buzD',x,y+28,.9,[-26,-66,54,70],()=>{boya(kutu(-20,-60,40,60,7),'#c7d8e1',{d:6});cizgi('M-20,-38H20',2.2);for(const q of[-50,-28])boya(kutu(10,q,4,12,2),'#355f86',{g:0,w:1.4});papatya(-5,-18,4.6,'#faf8f1','#8099a7',0)}),cirak:(x,y)=>sp('cirak',x,y+30,.27,[-130,-262,260,310],()=>g.drawImage(kisiGovde('cocuk'),-130,-262,260,310))};
const yukL=()=>YUK.slice(G.sayfa*6,G.sayfa*6+6);
function yukKart(){
 const l=LK(6),b=panelDugme(),s=G.s;listeKagit(l,'Yükseltmeler',paraEtiket);
 yukL().forEach((q,i)=>{const k=kademe(q.id),N=q.bedel.length,ac=yukAcik(q),bit=k>=N,y=satir(l,i,q.id,!ac&&!bit),yet=s.para>=yukBedel(q);
  g.save();if(!ac&&!bit)g.globalAlpha=.5;YUK_IK[q.id](l.x+58,y);g.restore();
  Y(q.ad,l.x+104,y-14,23,INK,'left');g.font='800 23px "Baloo 2",sans-serif';const w=g.measureText(q.ad).width;for(let j=0;j<N;j++)boya(elips(l.x+122+w+j*19,y-14,7,7),j<k?'#d6a23a':'#faf8f1',{g:0,w:1.8});
  sar(bit?q.alt.at(-1):q.alt[k],17,254).slice(0,2).forEach((z,j,a)=>Y(z,l.x+104,y+(a.length>1?7:12)+j*18,17,'#5d6470','left',600));
  const X=l.x+l.w-97;if(bit)onay(X,y,17);else if(ac)dgm(b['y_'+q.id],yukBedel(q)+' ₺',yet?'yesil':'kagit',24,{soluk:!yet});
  else{kilitP(X,y-12,.7);Y(s.gun<q.gun?q.gun+'. gün':'Önce '+LISTE.find(z=>z.id===q.once).ad.split(' ').at(-1),X,y+20,16,'#5d6470','center',600)}});
 sayfaOk(b);dgm(b.tamam,'Kapat','kagit',26);
}
const sayfaOk=b=>{for(const[k,z]of[['once',-1],['sonra',1]])if(b[k])dgm(b[k],(X,Y0)=>cizgi(`M${X-z*8},${Y0-13}L${X+z*8},${Y0}L${X-z*8},${Y0+13}`,5,INK),'kagit')};
const basSayfa=()=>Math.ceil(BASARI.length/7);
const basListe=()=>BASARI.slice(G.sayfa*7,G.sayfa*7+7);
function basKart(){
 const l=LK(7),b=panelDugme(),s=G.s,n=BASARI.filter(q=>s.bas[q.id]).length;listeKagit(l,'Başarımlar',(x,y)=>Y(n+' / '+BASARI.length,x,y,25,INK,'right'));
 basListe().forEach((q,i)=>{const var_=s.bas[q.id],al=var_&&!s.odul[q.id],y=satir(l,i,q.id,!var_),v=Math.min(q.hedef,Math.floor(basDeger(q)));kurdele(l.x+60,y-5,.62,var_?0:1);
  Y(q.ad,l.x+106,y-15,23,INK,'left');Y(q.alt,l.x+106,y+9,17,'#5d6470','left',600);if(!var_)cubuk(l.x+106,y+23,250,10,v/q.hedef,'#d6a23a');
  const X=l.x+l.w-97;if(al)dgm(b['b_'+q.id],'+'+q.odul+' ₺','sari',23);else if(var_)onay(X,y,17);else{Y(v+' / '+q.hedef,X,y-8,20,INK);Y('+'+q.odul+' ₺',X,y+15,16.5,'#5d6470','center',600)}});
 sayfaOk(b);
 dgm(b.tamam,'Kapat','kagit',26);
}
const ayarSatir=()=>[['ses','Sesler','İnekler, şişeler, müşteriler'],['muzik','Müzik','Köy ezgisi'],['titre','Titreşim',Titret.var()?'Dokununca hafifçe titrer':'Bu cihazda yok'],['tempo','Rahat tempo','Kimse acele etmez, liste kısa']];
function ayarKart(){
 const b=panelDugme(),y=H/2-228;kagit(76,y,440,488,26,'#faf8f1');kontur(kutu(86,y+10,420,468,18),1.7,'#94afbd');disli(200,y+50,14);Y('Ayarlar',310,y+52,36,INK);
 for(const[k,ad,alt]of ayarSatir()){const[x,Y0,w,h]=b['a_'+k],on=G.ayar[k],m=Y0+h/2,yok=k==='titre'&&!Titret.var();boya(kutu(x,Y0,w,h,16),'#e3ebdc',{g:0,w:1.6,r:'#a5b8c0'});Y(ad,x+20,m-10,25,INK,'left');Y(alt,x+20,m+15,16.5,'#5d6470','left',600);
  g.save();if(yok)g.globalAlpha=.4;boya(kutu(x+w-88,m-19,70,38,19),on?'#61794f':'#c9c8c0',{g:0,w:2.2});boya(elips(x+w-(on?37:69),m,15,15),'#faf8f1',{d:2,w:2});g.restore()}
 dgm(b.tamam,'Tamam','yesil',30);
}
// başarım kazanılınca üstten inen şerit. oyunu durdurmaz, üst şeridin yerini kısa süre alır
function kutlaCiz(){
 const k=G.kutla[0];if(!k?.t)return;const a=az?1:cl(k.t*5)*cl((3.4-k.t)*5),e=a*a*(3-2*a),y=UP+6-(1-e)*(UP+90);kagit(46,y,500,66,20,'#ecd27e');kontur(kutu(54,y+7,484,52,14),1.6,'#a87a1f');kurdele(92,y+29,.62);Y('Başarım: '+k.q.ad,134,y+23,24,INK,'left');Y(k.q.alt+' • +'+k.q.odul+' ₺ defterde',134,y+47,17,'#5a4a1e','left',600);
}
/* ============ MOLA ve SORU ============ */
function panelDugme(){
 const x=106,w=380,y=H/2-160;if(G.panel==='olay')return{tamam:[x+60,H/2+172,w-120,64]};
 if(G.panel==='teklif'){const n=G.s.teklif?.l.length||0,z=H/2+(372+n*70)/2-82;return{olmaz:[x,z,150,62],kabul:[x+166,z,w-166,62]}}
 if(G.panel==='ozel'){const o=G.s.ozelS,n=o?.l.length||0,h=196+n*70,y=H/2-h/2,b={tamam:[x+80,y+h-78,w-160,58]};o?.l.forEach((q,i)=>{if(q.v<q.n)b['o_'+i]=[398,y+99+i*70,84,50]});return b}
 if(G.panel==='sor')return{evet:[x,y+190,182,68],hayir:[x+198,y+190,182,68]};
 if(G.panel==='ayar'){const b={};ayarSatir().forEach((q,i)=>b['a_'+q[0]]=[x,y+20+i*76,w,66]);b.tamam=[x+60,y+28+4*76,w-120,64];return b}
 if(G.panel==='yukselt'){const l=LK(6),b={tamam:[186,l.y+l.h-78,220,60]};if(G.sayfa>0)b.once=[36,l.y+l.h-78,100,60];if((G.sayfa+1)*6<YUK.length)b.sonra=[W-136,l.y+l.h-78,100,60];yukL().forEach((q,i)=>{if(yukAcik(q))b['y_'+q.id]=[l.x+l.w-164,l.y0+i*l.s+(l.s-54)/2,134,52]});return b}
 if(G.panel==='basari'){const l=LK(7),b={tamam:[186,l.y+l.h-78,220,60]},n=basSayfa();if(G.sayfa>0)b.once=[36,l.y+l.h-78,100,60];if(G.sayfa<n-1)b.sonra=[W-136,l.y+l.h-78,100,60];basListe().forEach((q,i)=>{if(G.s.bas[q.id]&&!G.s.odul[q.id])b['b_'+q.id]=[l.x+l.w-164,l.y0+i*l.s+(l.s-54)/2,134,52]});return b}
 return{devam:[x,y+76,w,76],ayar:[x,y+166,182,60],basari:[x+198,y+166,182,60],cik:[x,y+240,w,60]};
}
function panelCiz(){
 g.fillStyle='rgba(1,40,57,.55)';g.fillRect(-20,-20,W+40,H+40);const ozel={olay:olayKart,ayar:ayarKart,yukselt:yukKart,basari:basKart,teklif:teklifKart,ozel:ozelKart}[G.panel];if(ozel){ozel();return}const b=panelDugme(),y=H/2-190;
 kagit(76,y,440,G.panel==='sor'?316:360,26,'#faf8f1');kontur(kutu(86,y+10,420,(G.panel==='sor'?316:360)-20,18),1.7,'#94afbd');
 if(G.panel==='sor'){Y('Baştan başlansın mı?',296,y+60,32,INK);['Şimdiki oyunun silinir,','ilk günden başlarsın.'].forEach((s,i)=>Y(s,296,y+116+i*28,22,'#5d6470','center',600));dgm(b.evet,'Evet, sil','kiremit',26);dgm(b.hayir,'Vazgeç','yesil',26);return}
 Y('Mola',296,y+52,38,INK);dgm(b.devam,'Devam et','yesil',32);dgm(b.ayar,(X,Y0)=>{disli(X-58,Y0,13);Y('Ayarlar',X+14,Y0+1,24,INK)},'mavi');dgm(b.basari,(X,Y0)=>{kurdele(X-64,Y0-3,.36);Y('Başarımlar',X+14,Y0+1,22,INK)},'sari');if(odulBekler())isaret(b.basari,odulBekler());dgm(b.cik,G.test?'Denemeden çık':'Ana ekrana dön','kagit',24);
}
/* ---- üstte kalanlar: yazılar, uçanlar, eldeki ---- */
function eldeki(){
 if(!d||!d.tasindi)return;const{x,y}=d;
 if(d.ne==='gugum'||d.ne==='gonder'){const ic=d.ne==='gugum'&&y<L.T1-40;gugumP(x,y+60,.95,d.dol,{a:ic?.5:Math.sin(G.sn*6)*.03})}
 else if(d.ne==='sut')siseP(x,y+40,1,'dolu',{a:G.s.tez?.kap&&tahtada(d)?-.7:0});
 else if(d.ne==='kutu'){const n=d.kut,us=G.s.tez?.kap&&kapUstu(d);
  if(n==='kapak')kapakP(x,y-6,1.5);else if(n==='comlek')comlekP(x,y+36,1.2,'bos');else if(n==='kalip')kalipP(x,y+36,1.1);else if(n==='legen')legenP(x,y+36,1);
  else if(n==='peynirM')mayaP(x+(us?18:0),y+(us?-26:26),1,{a:us?-2.2:0});
  else kasikP(x-20,y-30,1,n==='tuz'?'#faf8f1':'#faf8f1',{a:us?-.5+Math.sin(G.sn*12)*.08:-.25})}
 else if(d.ne==='raf'){if(d.u==='peynir'&&G.s.evre==='satis')peynirB(x,y+20,.8);else if(d.u==='peynir')yer(x,y+16,.6,()=>peynir(0,0,1,{w:86}));else urunP(d.u,x,y+(d.u==='sut'?50:30),1)}
 else if(d.ne==='dilim')dilim(x,y+16,d.kg,1.25,d.u);
 else if(d.ne==='mKutu')kutuIc[d.kut](x,y+30,1);
 else if(d.ne==='su')b_(`M${x},${y-30}C${x+24},${y+2} ${x+16},${y+22} ${x},${y+22}C${x-16},${y+22} ${x-24},${y+2} ${x},${y-30}Z`,'#93bbd1',{d:5});
 else if(d.ne==='tuzA')kasikP(x-20,y-20,1,'#faf8f1',{a:-.3});
}
function ustKatman(){
 for(const u of G.ucan){if(u.t<0||u.gor!==G.gor&&G.ekran==='oyun')continue;const t=cl(u.t/u.sure),e=t*t*(3-2*t);u.f(lerp(u.x,u.X,e),lerp(u.y,u.Y,e)-Math.sin(t*Math.PI)*u.yay,t)}
 for(const p of G.par){g.globalAlpha=cl(p.o);E(p.x,p.y,p.b,p.b,p.r)}g.globalAlpha=1;
}
function yazilar(){
 for(const y of G.yazi){g.globalAlpha=cl(y.o*1.6);const b=29,yy=y.y-(1.7-y.o)*26;g.font=`800 ${b}px "Baloo 2",sans-serif`;const w=g.measureText(y.m).width/2+8,X=cl(y.x,w,W-w);g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=8;g.lineJoin='round';g.strokeStyle=INK;g.strokeText(y.m,X,yy+b*BUYUK);Y(y.m,X,yy,b,y.r);g.globalAlpha=1}
 const q=G.bilgi[0];if(q){const a=cl((3-q.o)*6)*cl(q.o*4);g.save();g.globalAlpha=a;const Y0=(G.ekran==='oyun'&&G.gor==='dukkan'?L.yw+2:SK+30)-(1-a)*20;g.font='800 21px "Baloo 2",sans-serif';const w=Math.min(W-24,g.measureText(q.m).width+44);boya(kutu(W/2-w/2,Y0-21,w,42,15),INK,{d:4,w:2.2});sigdir(q.m,W/2,Y0,21,w-24,'#faf8f1');g.restore()}
}
const CIZ={ahir,sagim,kazan,tezgah,mutfak,dukkan};
// Menü açıkken arkadaki sahne bir kez çizilir, sonra resmi kullanılır. Menüde bir şeye basılınca yenilenir.
let donuk=null;
function sahneCiz(){
 if(G.ekran==='yukleme'){g.fillStyle=MAVI;g.fillRect(0,0,W,H);Y(AD,W/2,H/2,70,'#faf8f1')}
 else if(G.ekran==='giris')giris();else if(G.ekran==='aksam'){aksam();ustKatman()}
 else{g.save();if(!az&&G.kayma)g.translate((G.yon||1)*G.kayma**2*46,0);CIZ[G.gor]();g.restore();ustKatman();ust();alt();eldeki();yazilar()}
}
function ciz(){
 g=g0;olc=1;if(!G.panel)donuk=null;
 // Akşam kartları belirirken ve bir iki kare boyunca sahne canlı çizilir
 const hazir=donuk&&donuk.say>2&&donuk.c.width===cv.width&&donuk.c.height===cv.height;
 g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle=G.ekran==='aksam'?'#243b50':MAVI;g.fillRect(0,0,innerWidth,innerHeight);
 g.translate(ox,oy);g.scale(S,S);g.save();g.beginPath();g.rect(0,oy?0:-40,W,H+(oy?0:80));g.clip();
 if(hazir){g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(donuk.c,0,0);g.restore()}
 else{sahneCiz();if(G.panel){donuk=donuk||{say:0,c:document.createElement('canvas')};if(++donuk.say>2&&!G.kayma){donuk.c.width=cv.width;donuk.c.height=cv.height;donuk.c.getContext('2d').drawImage(cv,0,0)}else if(donuk.say>2)donuk.say=1}}
 // Menünün kendisi de durağandır: bir kez çizilince o da resme katılır. Satır parlarken canlı kalır.
 if(G.panel&&!(hazir&&donuk.tam)){panelCiz();if(hazir&&G.sn-(G.parla?.sn??-9)>1.2){donuk.c.getContext('2d').drawImage(cv,0,0);donuk.tam=1}}
 kutlaCiz();
 g.restore();
}
