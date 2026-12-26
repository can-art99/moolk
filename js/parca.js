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
const IR={sari:{t:'#c08343',l:null,b:'#e6cda3',s:'#7f4a2a'},benek:{t:'#faf8f1',l:'#3a3c44',b:'#faf8f1',s:'#3a3c44'},kara:{t:'#875d4a',l:'#faf8f1',b:'#ebe3d7',s:'#52352f'},
 keci:{t:'#efe7d6',l:'#9a6640',b:'#faf8f1',s:'#5f4632',h:1},koyun:{t:'#f4efe2',l:null,b:'#faf8f1',s:'#4a4240',h:1},manda:{t:'#565159',l:null,b:'#77707a',s:'#2f2d33',h:1}};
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
/* ---- keçi, koyun, manda: inekle aynı yöne bakar, aynı kutuya sığar ---- */
const gozler=(x,y,r,goz,ak)=>{for(const q of[-1,1])if(goz)cizgi(`M${q*x-r},${y}q${r},${-r*1.2} ${r*2},0`,2.8);else{if(ak)E(q*x,y,r+2.4,r+3,ak);E(q*x,y,r*.8,r,INK);E(q*x+r*.3,y-r*.4,r*.3,r*.36,'#faf8f1')}};
const tasma=(x,y,g_,c='#a93b32')=>{b_(`M${x-g_},${y-8}Q${x},${y+12} ${x+g_},${y-8}L${x+g_-2},${y+6}Q${x},${y+26} ${x-g_+2},${y+6}Z`,c,{d:3});b_(`M${x},${y+12}l9,20h-24l6,-20Z`,'#d5b36b',{d:3,w:2.2});E(x-3,y+34,3.6,3.6,INK)};
function keciBas(x,y,s=1,goz=0){const c=IR.keci;yer(x,y,s,()=>{
 for(const q of[-1,1]){b_(`M${q*10},-40C${q*14},-74 ${q*30},-92 ${q*52},-90C${q*38},-80 ${q*30},-62 ${q*26},-38Z`,'#8d7355',{d:4,w:2.3});for(let i=0;i<3;i++)cizgi(`M${q*(15+i*5)},${-52-i*11}l${q*10},${3-i*2}`,1.5,'#5f4632');
  b_(`M${q*26},-26C${q*46},-30 ${q*66},-18 ${q*68},-4C${q*52},2 ${q*34},-4 ${q*26},-12Z`,c.t,{d:4,w:2.3});b_(`M${q*34},-20C${q*48},-22 ${q*56},-14 ${q*59},-6C${q*48},-4 ${q*40},-8 ${q*34},-12Z`,'#d7a592',{g:0,c:0})}
 b_('M-10,40C-16,58 -10,74 2,80C10,70 14,54 10,40Z','#c9b494',{d:4,w:2.2});cizgi('M-3,48q-2,12 3,22M4,47q2,10 0,18',1.5,'#8d7355');
 const k=P2('M-30,-30C-30,-52 30,-52 30,-30C32,-6 26,20 20,36C14,50 -14,50 -20,36C-26,20 -32,-6 -30,-30Z');b_(k,c.t,{d:6,i:.3});g.save();g.clip(k);g.fillStyle=c.l;g.fill(P2('M-34,-54L-6,-54C-8,-20 -14,6 -34,14Z'));g.fill(P2('M34,-54L6,-54C8,-20 14,6 34,14Z'));g.restore();kontur(k);
 b_(elips(0,33,18,14),'#dcb09f',{d:4,w:2.2,i:.35});for(const q of[-1,1])E(q*6.5,29,2.6,3.6,'#7b4642');cizgi('M0,36v4M-8,42Q0,47 8,42',2.2);b_('M-10,-46C-8,-60 10,-60 11,-46C6,-38 -5,-38 -10,-46Z','#c9b494',{d:3,w:2});gozler(17,-10,5.6,goz,'#e8c66a')})}
function koyunBas(x,y,s=1,goz=0){yer(x,y,s,()=>{for(const q of[-1,1])b_(`M${q*24},-20C${q*44},-30 ${q*66},-18 ${q*66},-2C${q*50},4 ${q*32},0 ${q*24},-8Z`,'#5a504d',{d:4,w:2.3});
 const k=P2('M-28,-34C-28,-54 28,-54 28,-34C32,-6 28,22 20,36C12,48 -12,48 -20,36C-28,22 -32,-6 -28,-34Z');b_(k,'#5a504d',{d:6,i:.25});for(const q of[-1,1])E(q*7,28,2.6,4,'#2b2a30');cizgi('M0,33v4M-9,40Q0,46 9,40',2.2);
 b_('M-36,-32C-48,-44 -40,-62 -26,-60C-22,-76 -2,-78 4,-66C16,-78 34,-68 32,-56C46,-54 46,-36 34,-32C28,-24 18,-26 14,-32C6,-24 -6,-24 -12,-32C-18,-24 -30,-24 -36,-32Z','#f4efe2',{d:6,k:'#8d8576'});gozler(15,-10,6,goz,'#faf8f1')})}
function mandaBas(x,y,s=1,goz=0){const c=IR.manda;yer(x,y,s,()=>{
 for(const q of[-1,1]){b_(`M${q*18},-44C${q*44},-58 ${q*80},-54 ${q*88},-86C${q*98},-52 ${q*74},-26 ${q*30},-28Z`,'#8b857f',{d:5,w:2.5});cizgi(`M${q*52},-50q${q*4},8 ${q*2},14M${q*68},-54q${q*6},6 ${q*5},14`,1.6,'#5d5853');b_(`M${q*30},-18C${q*50},-24 ${q*68},-14 ${q*70},0C${q*56},6 ${q*38},2 ${q*30},-6Z`,c.t,{d:4,w:2.4})}
 const k=P2('M-36,-28C-38,-56 38,-56 36,-28C38,-6 34,16 32,28L-32,28C-34,16 -38,-6 -36,-28Z');b_(k,c.t,{d:7,i:.22});b_('M-24,-46C-20,-62 -6,-62 0,-54C8,-62 22,-60 24,-46C12,-38 6,-44 0,-36C-6,-44 -14,-38 -24,-46Z',c.s,{d:3,w:2.1});
 b_(elips(0,27,39,24),'#8a7f86',{d:6,w:2.5,i:.3});for(const q of[-1,1])E(q*15,22,4.6,6,'#2f2d33',q*.25);cizgi('M-16,37Q0,46 16,37',2.6);gozler(20,-12,5.6,goz,'#faf8f1')})}
function agilHayvan(ir,goz){const c=IR[ir],bac=(X,Y0,k,w=11)=>{b_(`M${X-w-2},${Y0}L${X-w},-12L${X+w},-12L${X+w+3},${Y0}Z`,k,{d:4});b_(`M${X-w-1},-15L${X-w-3},0L${X+w+3},0L${X+w+1},-15Z`,'#4a4240',{d:3})},meme=(X,Y0,s)=>yer(X,Y0,s,()=>{b_('M-32,0C-36,28 -20,44 0,44C22,44 34,28 32,0Z','#dba898',{d:5});for(const q of[-13,13])b_(`M${q-5},40L${q-4},54Q${q},59 ${q+4},54L${q+5},40`,'#d79785',{g:0,w:2})});
 if(ir==='keci'){const kk=mix(c.t,'#6b453e',.24);b_('M126,-168C146,-186 158,-178 154,-160C146,-150 134,-152 124,-150Z',c.l,{d:4});bac(-54,-84,kk,10);bac(76,-84,kk,10);meme(60,-72,.78);
  const p=P2('M-104,-128C-108,-176 -78,-186 -30,-182C20,-178 66,-190 104,-180C140,-170 142,-134 134,-104C126,-70 104,-62 58,-62L-60,-62C-94,-62 -102,-90 -104,-128Z');b_(p,c.t,{d:9,i:.35});g.save();g.clip(p);g.fillStyle=c.l;for(const q of['M-10,-190C-34,-150 6,-118 44,-134C76,-150 60,-190 40,-200Z','M84,-120C80,-90 120,-74 146,-92L150,-150C116,-150 92,-140 84,-120Z'])g.fill(P2(q));g.globalAlpha=.25;g.fillStyle=doku('#faf8f1');g.fillRect(-120,-200,280,160);g.restore();kontur(p);for(let i=0;i<7;i++)cizgi(`M${-50+i*17},-64l-3,9`,2,'#c9b494');
  bac(-84,-84,c.t,10);bac(108,-84,c.t,10);b_('M-116,-168C-124,-190 -70,-196 -62,-168L-70,-112C-84,-100 -104,-104 -110,-118Z',c.t,{d:6});tasma(-108,-130,26);keciBas(-122,-190,1.12,goz)}
 else if(ir==='koyun'){for(const X of[-52,74])bac(X,-70,'#4d4442',9);meme(58,-66,.62);
  const pt=[];for(let i=0;i<17;i++){const a=i/17*T;pt.push([14+Math.cos(a)*112,-126+Math.sin(a)*58])}let q='';pt.forEach((n,i)=>{const m=pt[(i+1)%17],k=[(n[0]+m[0])/2-14,(n[1]+m[1])/2+126];q+=(i?'':`M${n[0]},${n[1]}`)+`Q${14+k[0]*1.3},${-126+k[1]*1.42} ${m[0]},${m[1]}`});const p=P2(q+'Z');b_(p,c.t,{d:13,k:'#8d8576',i:.35});g.save();g.clip(p);sd=13;for(let i=0;i<26;i++){const X=-86+sr()*200,Z=-176+sr()*100;cizgi(`M${X},${Z}c-2,-11 14,-12 14,-2c0,8 -9,8 -9,2`,1.8,'#cfc6b2')}g.restore();kontur(p);b_('M118,-150C140,-160 152,-138 138,-126C128,-120 116,-126 114,-136Z',c.t,{d:4});
  for(const X of[-80,102])bac(X,-66,'#5a504d',9);tasma(-104,-122,24,'#355f86');koyunBas(-116,-168,1.14,goz)}
 else{cizgi('M150,-182C176,-170 172,-128 168,-106',11);cizgi('M150,-182C176,-170 172,-128 168,-106',6.6,c.t);b_('M168,-114C157,-98 157,-80 168,-70C180,-80 182,-100 168,-114Z',c.s,{d:3});const kk=mix(c.t,'#1f1d22',.3);bac(-60,-84,kk,15);bac(84,-84,kk,15);b_('M30,-70C22,-40 38,-22 62,-22C88,-22 102,-40 96,-70Z','#a88a90',{d:5});for(const X of[46,62,78])b_(`M${X-5},-27L${X-4},-13Q${X},-8 ${X+4},-13L${X+5},-27`,'#96767d',{g:0,w:2});
  const p=P2('M-128,-142C-136,-206 -96,-232 -50,-224C-10,-218 60,-216 112,-206C154,-196 162,-154 154,-104C148,-62 120,-50 60,-50L-72,-50C-116,-50 -124,-92 -128,-142Z');b_(p,c.t,{d:12,i:.26});g.save();g.clip(p);g.fillStyle=c.b;g.globalAlpha=.6;g.fill(P2('M-130,-58C-60,-92 60,-86 156,-66L156,-36L-130,-36Z'));g.restore();kontur(p);for(let i=0;i<6;i++)cizgi(`M${-70+i*13},${-221+Math.abs(i-2)*1.5}l-5,-9`,2.2,c.s);bac(-96,-84,c.t,15);bac(120,-84,c.t,15);tasma(-116,-140,40,'#d6a23a');mandaBas(-126,-190,1.12,goz)}}
function inek(x,y,s,ir,o={}){const c=IR[ir];if(c.h){yerGolge(x+8*s,y+2,150*s,14*s);yer(x,y,s,()=>agilHayvan(ir,o.goz));return}yerGolge(x+8*s,y+2,175*s,15*s);yer(x,y,s,()=>{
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
const inekP=(x,y,s,ir,goz,o)=>sp('inek-'+ir+(goz?1:0),x,y,s,IR[ir].h?[-254,-312,470,334]:[-232,-286,444,306],()=>inek(0,0,1,ir,{goz}),o);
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

/* ---- mutfaktan çıkanlar ---- */
const lorP=(x,y,s,o)=>sp('lor',x,y,s,[-56,-66,114,76],()=>lor(0,0,1),o);
const sutlacP=(x,y,s,o)=>sp('sutlac',x,y,s,[-52,-56,106,66],()=>sutlac(0,0,1),o);
const dondurmaP=(x,y,s,o)=>sp('dondurma',x,y,s,[-40,-126,82,134],()=>dondurma(0,0,1),o);
const salepP=(x,y,s,o)=>sp('salep',x,y,s,[-52,-104,106,114],()=>salep(0,0,1),o);

/* ---- logo: iki ö Sarıkız'ın gözleri. ortası (0,0), en 1040 ---- */
const LOGO_R={zemin:'#b9782f',leke:'#efdcb0',harf:'#fdf8ea',kulak:'#8a5420',burun:'#e9b9ab',koyu:'#7d3a2c'};
function logoBurun(x,y,k){yer(x,y,k,()=>{boya(elips(0,0,150,82),LOGO_R.burun,{d:14,c:0,k:LOGO_R.koyu,a:.2,i:.5});for(const q of[-50,50])E(q,-18,17,23,LOGO_R.koyu);g.strokeStyle=LOGO_R.koyu;g.lineWidth=11;g.lineCap='round';g.stroke(P2('M-54,34Q0,64 54,34'))})}
function logo(goz){
 const c=P2('M142 506L166 268L250 420L334 268L358 506M868 246V506M968 246V506M1046 358L974 434L1052 506'),o=[494,706],n=[452,536,664,748];g.translate(-595,-420);
 // en altta mürekkep, üstünde inek rengi, en üstte krem harf
 for(const[e,r]of[[52,INK],[34,LOGO_R.zemin],[0,LOGO_R.harf]]){g.strokeStyle=r;g.lineWidth=68+e*2;g.lineCap=g.lineJoin='round';g.stroke(c);for(const x of o)E(x,430,110+e,110+e,r);for(const x of n)E(x,272,31+e,31+e,r);if(e)E(600,584,150+e*.8,82+e*.8,r)}
 g.save();const b=new Path2D();for(const x of o)b.ellipse(x,430,110,110,0,0,T);g.clip(b);g.globalAlpha=.14;g.fillStyle=doku('#d8c49a');g.fillRect(380,300,440,250);g.restore();
 for(const[x,z]of[[514,532],[686,704]])if(goz){g.strokeStyle=INK;g.lineWidth=16;g.stroke(P2(`M${x-48},432q48,34 96,0`))}else{E(x,436,52,52,INK);E(z,416,15,15,'#ffffff')}
 logoBurun(600,584,1)}
// uygulama ikonu, 400 birimlik kare
function logoIkon(){
 g.fillStyle=LOGO_R.zemin;g.fillRect(0,0,400,400);g.save();g.globalAlpha=.16;g.fillStyle=doku('#a0601f');g.fillRect(0,0,400,400);g.restore();
 for(const d of['M322 -10H410V136C372 146 350 108 353 72C355 38 328 28 322 -10Z','M-10 296C34 280 62 316 56 352C50 392 24 410 -10 410Z'])boya(P2(d),LOGO_R.leke,{d:7,c:0,k:LOGO_R.kulak,a:.2});
 for(const d of['M76 196C40 160 6 160 -16 178C-4 226 36 246 84 232Z','M324 196C360 160 394 160 416 178C404 226 364 246 316 232Z'])boya(P2(d),LOGO_R.kulak,{g:0,c:0});
 for(const x of[132,268])E(x,190,76,76,LOGO_R.harf);for(const x of[102,162,238,298])E(x,82,21,21,LOGO_R.harf);
 for(const[x,z]of[[146,159],[254,267]]){E(x,196,37,37,INK);E(z,182,11,11,'#ffffff')}
 logoBurun(200,304,.79)}
