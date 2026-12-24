/* ============ PARÇALAR: inek, kaplar, ürünler, mahalle ============
   Birimler Taş Fırın ile aynı: telefonun kısa kenarı 592. */
const PW=W;
const yer=(x,y,s,f,a=0)=>{const e=olc;g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);olc=e*s;f();g.restore();olc=e};
const b_=(p,c,o)=>boya(typeof p==='string'?P2(p):p,c,o);
const MAVI='#355f86',CAM_='#d6e1e6',SUT='#faf8f1';
const isik=(p,x,w)=>{g.save();g.clip(p);g.fillStyle=tonlama(x,0,w,0,['#2a2f3a28','#faf8f166','#faf8f108','#2a2f3a26']);g.fillRect(x,-900,w,1800);g.restore()};
function tip(s,x,y,b=22,c='#f0e3c2'){g.font=`600 ${b}px "Baloo 2",sans-serif`;const w=g.measureText(s).width+34;x=cl(x,w/2+10,PW-w/2-10);kagit(x-w/2,y-19,w,38,13,c);Y(s,x,y,b,INK,'center',600)}
function tabela(s,x,y,b=22,c='#faf8f1',al){g.font=`800 ${b}px "Baloo 2",sans-serif`;const w=(al||g.measureText(s).width)+26;kagit(x-w/2,y-b*.75,w,b*1.5,9,c);Y(s,x,y,b,INK);return w}
function ok(yol,uc,a,c='#a93b32'){g.save();g.setLineDash([13,11]);cizgi(yol,9);cizgi(yol,5,c);g.setLineDash([]);yer(uc[0],uc[1],1,()=>{cizgi('M-13,-13L0,0L-13,13',10);cizgi('M-13,-13L0,0L-13,13',5.5,c)},a);g.restore()}
function parmak(x,y,s=1){yer(x,y,s,()=>{g.globalAlpha=.35;E(0,0,33,33,'#faf8f1');g.globalAlpha=1;g.setLineDash([]);kontur(elips(0,0,33,33),2.6,'#faf8f1');
  const p=P2('M-10,8C-20,0 -30,6 -22,16L-2,44Q6,54 22,54L34,54Q50,52 52,34L52,16C52,6 40,6 39,14C38,4 26,4 25,12C24,3 12,3 11,10L11,-8C11,-20 -8,-20 -8,-8Z');
  b_(p,'#ecc8ae',{d:5,w:2.6});cizgi('M25,13l0,12M39,15l0,11M11,10l0,13',1.9)})}
function saatci(x,y,r,o,hazir){boya(elips(x,y,r,r),'#faf8f1',{g:0,w:2.4});const p=new Path2D();if(o<1)p.moveTo(x,y);p.arc(x,y,r-5,-Math.PI/2,-Math.PI/2+T*Math.min(.9999,o));p.closePath();g.fillStyle=hazir?'#d6a23a':'#517a9e';g.fill(p);kontur(p,1.5);if(hazir)cizgi(`M${x-r*.42},${y}l${r*.3},${r*.34} ${r*.5},${-r*.6}`,4.4,'#faf8f1'),cizgi(`M${x-r*.42},${y}l${r*.3},${r*.34} ${r*.5},${-r*.6}`,3.2,INK)}
function bugu(x,y,s=1,al=.75){g.save();g.globalAlpha=al;yer(x,y,s,()=>{for(const[a,b]of[[-14,0],[4,-8],[20,2]])cizgi(`M${a},${b}q-9,-11 0,-21t0,-21`,5,'#faf8f1')});g.restore()}
/* ---- inek ---- */
const IR={sari:{t:'#c08343',l:null,b:'#e6cda3',s:'#7f4a2a'},benek:{t:'#faf8f1',l:'#3a3c44',b:'#faf8f1',s:'#3a3c44'},kara:{t:'#875d4a',l:'#faf8f1',b:'#ebe3d7',s:'#52352f'}};
function inekBas(x,y,s=1,ir='sari',goz=0){const c=IR[ir];yer(x,y,s,()=>{
 for(const q of[-1,1]){b_(`M${q*26},-34C${q*34},-42 ${q*44},-56 ${q*36},-66C${q*30},-58 ${q*20},-52 ${q*16},-44Z`,'#e2d7c3',{d:3,w:2.2});
  b_(`M${q*30},-28C${q*48},-44 ${q*72},-38 ${q*74},-24C${q*66},-8 ${q*42},-8 ${q*30},-14Z`,c.t,{d:4,w:2.4});b_(`M${q*40},-26C${q*52},-34 ${q*62},-32 ${q*65},-24C${q*58},-16 ${q*46},-16 ${q*40},-20Z`,'#d7a592',{g:0,c:0})}
 const k=P2('M-35,-26C-38,-56 38,-56 35,-26C37,-4 36,14 34,26L-34,26C-36,14 -37,-4 -35,-26Z');b_(k,c.t,{d:6,i:.3});
 g.save();g.clip(k);if(ir==='benek'){g.fillStyle=c.l;g.fill(P2('M4,-60C50,-60 50,0 24,2C6,2 4,-22 12,-32Z'))}else{g.fillStyle=ir==='kara'?'#faf8f1':c.b;g.fill(P2('M-9,-60C-3,-30 -13,-6 -15,30L15,30C13,-6 3,-30 9,-60Z'))}g.restore();kontur(k);
 b_('M-20,-44C-22,-62 -4,-66 0,-56C6,-66 22,-62 19,-44C10,-36 6,-46 0,-36C-6,-46 -12,-36 -20,-44Z',ir==='benek'?'#3a3c44':c.s,{d:3,w:2.1});
 b_(elips(0,25,41,25),'#dcb09f',{d:6,w:2.5,i:.35});for(const q of[-1,1])E(q*15,20,4.6,6,'#7b4642',q*.25);
 cizgi('M-17,34Q0,45 17,34',2.6);
 for(const q of[-1,1]){if(goz)cizgi(`M${q*20-7},-11q7,-9 14,0`,3);else{E(q*20,-12,5.4,7,INK);E(q*20+1.8,-14.5,1.9,2.3,'#faf8f1')}}
 g.save();g.globalAlpha=.4;for(const q of[-1,1])E(q*29,3,7,5,'#d07961');g.restore();
})}
function inek(x,y,s,ir,o={}){const c=IR[ir];yerGolge(x+8*s,y+2,175*s,15*s);yer(x,y,s,()=>{
 cizgi('M150,-195C182,-190 176,-140 172,-112',12);cizgi('M150,-195C182,-190 176,-140 172,-112',7.4,c.t);b_('M172,-122C160,-104 160,-84 172,-74C184,-84 186,-106 172,-122Z',c.s,{d:3});
 const bac=(X,k)=>{b_(`M${X-16},-86L${X-13},-12L${X+13},-12L${X+17},-86Z`,k,{d:5});b_(`M${X-14},-15L${X-16},0L${X+16},0L${X+14},-15Z`,'#4a4240',{d:3})};
 const kk=mix(c.t,'#6b453e',.22);bac(-62,kk);bac(82,kk);
 b_('M30,-70C22,-40 38,-22 62,-22C88,-22 102,-40 96,-70Z','#dba898',{d:5});for(const X of[46,62,78])b_(`M${X-5},-27L${X-4},-13Q${X},-8 ${X+4},-13L${X+5},-27`,'#d79785',{g:0,w:2});
 const p=P2('M-124,-148C-130,-204 -92,-222 -30,-216C20,-212 70,-226 116,-214C152,-204 160,-160 153,-108C148,-66 120,-54 60,-54L-70,-54C-114,-54 -122,-94 -124,-148Z');b_(p,c.t,{d:10,i:.35});
 g.save();g.clip(p);if(c.l){g.fillStyle=c.l;for(const q of['M-40,-230C-60,-180 -20,-150 20,-168C56,-184 40,-230 40,-240Z','M96,-150C70,-130 86,-80 130,-84C176,-90 170,-170 140,-172C120,-172 110,-160 96,-150Z','M-96,-100C-70,-116 -36,-90 -50,-62C-66,-40 -120,-50 -120,-70Z'])g.fill(P2(q));g.globalAlpha=.25;g.fillStyle=doku('#faf8f1');g.fillRect(-140,-240,320,200);g.globalAlpha=1}
 else{g.fillStyle=c.b;g.globalAlpha=.8;g.fill(P2('M-120,-60C-60,-96 60,-92 150,-70L150,-40L-120,-40Z'));g.globalAlpha=1}g.restore();kontur(p);
 bac(-96,c.t);bac(118,c.t);
 // tasma ve çan
 b_('M-150,-150C-130,-128 -96,-132 -84,-160L-78,-146C-92,-114 -132,-112 -154,-134Z','#a93b32',{d:3});
 inekBas(-128,-190,1.18,ir,o.goz);
 b_('M-128,-134l10,22l-28,0l8,-22Z','#d5b36b',{d:3,w:2.3});E(-132,-109,4,4,INK);
 })}
/* ---- gök, bulut, ot ---- */
function gok(x,y,w,h,a,b){const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(x,y,w,h)}
function bulut(X,Y0,s=1){g.save();g.globalAlpha=.8;yer(X,Y0,s,()=>{E(0,0,46,12,'#faf8f1');E(-14,-9,22,13,'#faf8f1');E(14,-7,18,11,'#faf8f1')});g.restore()}
function otlar(x,y,n,w,c='#ddc278'){for(let i=0;i<n;i++){const a=x+sr()*w,l=12+sr()*20;cizgi(`M${a},${y+sr()*16}q${l*.4},${-4-sr()*8} ${l},${sr()*6-3}`,3.4,mix('#ba8f3e',c,.2+sr()*.3));cizgi(`M${a},${y-1+sr()*15}q${l*.4},${-4-sr()*8} ${l},${sr()*6-3}`,2.4,mix(c,'#ebe2ba',sr()))}}
/* ---- önbellek: ağır çizimler bir kez resme dönüşür, sonra yalnız basılır ----
   b: [sol, üst, en, boy], çizimin kendi biriminde. */
let SPR={};
function sp(ad,x,y,s,b,f,o={}){
 const q=Math.max(.05,Math.round(s*40)/40),k=ad+'@'+q;let c=SPR[k];
 if(!c){
  const n=S*dpr*q;c=SPR[k]=document.createElement('canvas');c.width=Math.max(1,Math.ceil(b[2]*n));c.height=Math.max(1,Math.ceil(b[3]*n));
  const e=g,eo=olc,es=sd;g=c.getContext('2d');g.scale(n,n);g.translate(-b[0],-b[1]);olc=q;sd=7;f();g=e;olc=eo;sd=es;
 }
 g.save();g.translate(x,y);if(o.a)g.rotate(o.a);if(o.al!==undefined)g.globalAlpha*=cl(o.al);g.scale(s*(o.sx||1),s*(o.sy||1));g.drawImage(c,b[0],b[1],b[2],b[3]);g.restore();
}
// Sık değişen parça: yalnız son hali saklanır, bellek dolmaz.
function spT(ad,anahtar,x,y,s,b,f,o){if(spT.a[ad]!==anahtar){for(const k in SPR)if(k.startsWith(ad+'@'))delete SPR[k];spT.a[ad]=anahtar}sp(ad,x,y,s,b,f,o)}
spT.a={};
// Arka plan: sahnenin değişmeyen bütün parçaları tek resimde durur. En çok beşi bellekte kalır.
function arka(ad,f){
 let c=bg[ad];
 if(!c){
  const l=Object.keys(bg);if(l.length>=5)delete bg[l.sort((a,b)=>bg[a].son-bg[b].son)[0]];
  c=document.createElement('canvas');c.width=Math.ceil(W*S*dpr);c.height=Math.ceil(H*S*dpr);
  const e=g;g=c.getContext('2d');g.scale(S*dpr,S*dpr);sd=7;olc=1;f();g=e;c.son=0;bg[ad]=c;
 }
 c.son=G.sn;g.drawImage(c,0,0,W,H);
}
/* ---- hazır parçalar ---- */
const SISE={dolu:{etiket:0,kapak:0},urun:{},bos:{etiket:0,kapak:0,dol:0},kapakli:{etiket:0}};
const siseP=(x,y,s,t='urun',o)=>sp('sise-'+t,x,y,s,[-34,-124,70,132],()=>sise(0,0,1,SISE[t]),o);
const comlekP=(x,y,s,t='dolu',o)=>sp('comlek-'+t,x,y,s,[-66,-92,134,102],()=>comlek(0,0,1,t==='bos'?{bos:1}:t==='ortu'?{ortu:1}:{}),o);
const ayranP=(x,y,s,o)=>sp('ayran',x,y,s,[-42,-108,92,116],()=>ayran(0,0,1),o);
const gugumP=(x,y,s,dol=1,o)=>{sp('gugum',x,y,s,[-62,-150,126,164],()=>gugum(0,0,1,0),o);
 // doluluk penceresi
 g.save();if(o?.al!==undefined)g.globalAlpha*=o.al;g.translate(x,y);if(o?.a)g.rotate(o.a);g.scale(s,s);const e=olc;olc=s;const c=kutu(-9,-56,18,38,8);g.save();g.clip(c);R(-9,-18-38*dol,18,40,0,SUT);g.restore();kontur(c,2);g.restore();olc=e};
const inekP=(x,y,s,ir,goz,o)=>sp('inek-'+ir+(goz?1:0),x,y,s,[-232,-286,444,306],()=>inek(0,0,1,ir,{goz}),o);
const peynirB=(x,y,s,o)=>sp('peynir',x,y,s,[-80,-80,164,90],()=>peynir(0,0,1),o);
const kalipP=(x,y,s,o)=>sp('kalip',x,y,s,[-78,-78,164,86],kalipBos,o);
const kalipKP=(x,y,s,o)=>sp('kalipK',x,y,s,[-82,-110,164,118],kalipKapali,o);
// yayık: gövde ve kolu ayrı, kolu yayarken iner kalkar
function yayikP(x,y,s,kol=0,sut=0){sp('yayikG',x,y,s,[-42,-80,84,88],yayikGovde);if(sut>0)yer(x,y,s,()=>{const q=elips(0,-67,19,4.6);g.save();g.clip(q);E(0,-67+lerp(5,1,sut),18,5,SUT);g.restore();kontur(q,1.6)});sp('yayikK',x,y-s*(64+(1-kol)*8-kol*14),s,[-20,-74,40,92],yayikKol)}
const kasikP=(x,y,s,c,o)=>sp('kasik'+(c||''),x,y,s,[-40,-28,186,56],()=>kasikCiz(c),o);
const mayaP=(x,y,s,o)=>sp('mayaS',x,y,s,[-36,-94,72,102],mayaSisesi,o);
/* ---- süt arabası ---- */
const arabaP=(x,y,s,o)=>sp('araba',x,y,s,[-226,-170,440,196],arabaCiz,o);
/* ---- kutular ve düğmeler ---- */
const RENKLER={yesil:['#6d8e51','#47622e'],kiremit:['#a93b32','#7f211c'],kagit:['#faf8f1','#94afbd'],sari:['#d6a23a','#b58637'],mavi:['#9dbacb','#4d6f86']};
// Düğme çizer. yazi rengi zemine göre seçilir. ic: metin yerine çizim
function dgm(k,s,ren='yesil',b=28,o={}){
 const[x,y,w,h]=k,[a,al]=RENKLER[ren],r=Math.min(20,h*.32);
 g.save();if(o.soluk&&ren!=='kagit'){dgm(k,()=>{},'kagit');g.globalAlpha*=.42}else if(o.soluk)g.globalAlpha*=.7;
 sp('dgm'+[w,h,ren].map(v=>v.toFixed?v.toFixed(0):v),x,y,1,[-4,-4,w+8,h+10],()=>{const c=kutu(0,7,w,h-7,r);g.fillStyle=al;g.fill(c);kontur(c);boya(kutu(0,0,w,h-7,r),a,{d:5,w:2.5})});
 if(o.soluk)g.globalAlpha=Math.max(g.globalAlpha,.62);const X=x+w/2+(o.dx||0),Y0=y+(h-7)/2+1;
 if(typeof s==='function')s(X,Y0);else sigdir(s,X,Y0,b,w-22-(o.dx?Math.abs(o.dx)*2:0),!o.soluk&&(ren==='kiremit'||ren==='yesil')?'#faf8f1':INK);
 g.restore();
}
function sigdir(s,x,y,b,gen,c=INK,al='center',w=800){g.font=`${w} ${b}px "Baloo 2",sans-serif`;while(b>12&&g.measureText(s).width>gen)g.font=`${w} ${--b}px "Baloo 2",sans-serif`;Y(s,x,y,b,c,al,w)}
const onay=(x,y,r=15)=>{boya(elips(x,y,r,r),'#61794f',{g:0,w:2.2});cizgi(`M${x-r*.45},${y}l${r*.33},${r*.38} ${r*.58},${-r*.7}`,r*.27,'#faf8f1')};
function kilitP(x,y,o=1){yer(x,y,o,()=>{cizgi('M-10,-2L-10,-12Q-10,-23 0,-23Q10,-23 10,-12L10,-2',8);cizgi('M-10,-2L-10,-12Q-10,-23 0,-23Q10,-23 10,-12L10,-2',4,'#bccad1');boya(kutu(-17,-5,34,27,6),'#d5b36b',{d:4,w:2.2});E(0,6,3.4,3.4,INK);R(-1.6,6,3.2,9,1.5,INK)})}
// kesik çizgili boş yer
const bosYer=(x,y,w,h,c='#faf8f1b0',r=10,k=2.6)=>{g.save();g.setLineDash([8,7]);kontur(kutu(x,y,w,h,r),k,c);g.restore()};
const kaymakP=(x,y,s,o)=>sp('kaymak',x,y,s,[-60,-62,122,74],()=>kaymak(0,0,1),o);
const kasarKP=(x,y,s,o)=>sp('kasarK',x,y,s,[-76,-84,154,92],kasarBekler,o);
const legenP=(x,y,s,o)=>sp('legen',x,y,s,[-94,-70,190,80],()=>legen(0,0,1),o);
