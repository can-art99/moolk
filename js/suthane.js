/* ============ SÜTHANE: bu oyunun kendi yüzeyleri, eşyaları ve ürünleri ============
   Fırça, kontur ve doku Taş Fırın ile ortaktır (motor.js). Buradaki renk ve nesneler yalnız Möölk'e aittir. */
const R_={mavi:'#355f86',koyu:'#274a6b',gok:'#bcd2dd',cim:'#668546',cimK:'#4f6f32',yonca:'#a93b32',yoncaA:'#f0e3c2',yag:'#d6a23a',yagA:'#ebdfb5',sut:'#faf8f1',celik:'#bccad1',celikK:'#8099a7'};
const papatya=(x,y,r=6,c='#faf8f1',o='#d6a23a',ko=1)=>{for(let j=0;j<5;j++){const p=elips(x+Math.cos(j*T/5-1.57)*r,y+Math.sin(j*T/5-1.57)*r,r*.72,r*.72);if(ko)kontur(p,3.4)}for(let j=0;j<5;j++)E(x+Math.cos(j*T/5-1.57)*r,y+Math.sin(j*T/5-1.57)*r,r*.72,r*.72,c);E(x,y,r*.52,r*.52,o)};
const yonca=(x,y,r=6,c='#4f6f32')=>{for(let j=0;j<3;j++)E(x+Math.cos(j*T/3-1.57)*r*.8,y+Math.sin(j*T/3-1.57)*r*.8,r*.72,r*.72,c);cizgi(`M${x},${y}q1,${r} 4,${r*2}`,2,c)};
/* ---- yüzeyler ---- */
// boyalı dik lambri
function lambri(x0,y0,x1,y1,a='#dec987',b='#ebdfb7',k='#be9a4a',gen=46){
 R(x0,y0,x1-x0,y1-y0,0,a);let i=0;for(let x=x0-8;x<x1;x+=gen,i++){g.save();g.beginPath();g.rect(Math.max(x,x0),y0,gen,y1-y0);g.clip();R(x,y0,gen,y1-y0,0,mix(a,b,sr()));
  leke(x+sr()*gen,y0+sr()*(y1-y0),gen*.7,60+sr()*90,k,.16);leke(x+sr()*gen,y0+sr()*(y1-y0),gen*.8,50+sr()*80,'#faf8f1',.42);R(x+3,y0,3,y1-y0,0,'#faf8f170');g.restore();cizgi(`M${x},${y0}V${y1}`,1.6,k)}}
// duvara kalıpla basılmış çiçekler
function kalipDesen(x0,y0,x1,y1,s=96){let r=0;for(let y=y0+34;y<y1-14;y+=s*.8,r++)for(let x=x0+30+(r%2)*s/2;x<x1-10;x+=s)(r+Math.round(x/s))%3?papatya(x,y,5.4,'#faf8f1','#a93b32',0):yonca(x,y,6,'#6b864b')}
// benekli emaye tezgâh
function emaye(x,y,w,h,c='#9d4339',k='#6b2822'){
 R(x,y,w,h,0,c);g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let i=0;i<w*h/26000+2;i++)leke(x+sr()*w,y+sr()*h,70+sr()*90,26+sr()*30,i%2?'#faf8f1':k,i%2?.3:.17);
 for(let i=0;i<w*h/620;i++){const r=.7+sr()*sr()*2.6;E(x+sr()*w,y+sr()*h,r,r*(.7+sr()*.4),i%4?'#faf8f1cc':mix(c,k,.6))}g.restore()}
// tezgâhın önündeki kıvrık emaye kenar
const dudak=(y,h=24)=>{boya(kutu(-9,y,W+18,h,0),'#faf8f1',{d:5,k:R_.koyu});R(0,y+h-8,W,4,0,R_.mavi)};
/* ---- çayır ---- */
function agac(x,y,s,c='#61813f'){yer(x,y,s,()=>{b_('M-5,0L-4,-34L4,-34L6,0Z','#786b89',{d:3,w:1.8,r:'#5e6a55'});b_('M-34,-40C-50,-62 -30,-86 -14,-82C-6,-104 26,-98 26,-80C46,-78 48,-44 30,-38C16,-26 -20,-26 -34,-40Z',c,{d:8,w:1.8,r:'#425a2f',k:'#374b26'})})}
function degirmen(x,y,s){yer(x,y,s,()=>{b_('M-17,0L-10,-74L10,-74L17,0Z','#faf8f1',{d:5,w:1.8,r:'#577e92'});b_('M-13,-74Q0,-96 13,-74Z',R_.yonca,{g:0,w:1.8,r:'#577e92'});for(let i=0;i<4;i++){g.save();g.translate(0,-72);g.rotate(.4+i*T/4);b_('M-2,-4L-9,-46L7,-46L2,-4Z','#eceae1',{g:0,w:1.5,r:'#577e92'});g.restore()}E(0,-72,3.4,3.4,'#577e92')})}
const cit=(x0,x1,y,s=1)=>{for(const d_ of[34,16])boya(kutu(x0,y-d_*s,x1-x0,7*s,3),'#faf8f1',{d:2,w:1.6,r:'#577e92'});for(let x=x0+6;x<x1;x+=44*s)b_(`M${x},${y}V${y-44*s}l${5*s},${-7*s} ${5*s},${7*s}V${y}Z`,'#faf8f1',{d:3,w:1.6,r:'#577e92'})};
// y0 ufuk çizgisi. Uzaktaki inekler küçük birer resimdir
function cayir(x,y,w,h,y0,o={}){
 gok(x,y,w,y0-y+60,o.a||'#9fc3d6',o.b||'#e6ece4');bulut(x+w*.2,y+(y0-y)*.3,1);bulut(x+w*.78,y+(y0-y)*.46,.8);
 const t=(d0,c,k)=>{const p=P2(`M${x-10},${y0+d0}Q${x+w*.25},${y0+d0-52} ${x+w*.55},${y0+d0-8}T${x+w+10},${y0+d0-30}V${y+h+10}H${x-10}Z`);g.fillStyle=c;g.fill(p);g.save();g.clip(p);for(let i=0;i<4;i++)leke(x+sr()*w,y0+d0+20+sr()*60,90,20,i%2?'#faf8f1':k,.22);g.restore();kontur(p,1.7,k)};
 t(0,'#97ab88','#607550');{const q=o.k||1;agac(x+w*.1,y0-22*q,.62*q,'#708560');agac(x+w*.17,y0-26*q,.5*q,'#708560');agac(x+w*.9,y0-22*q,.55*q,'#708560')}t(34,'#758e4e','#4f6e35');
 degirmen(x+w*(o.d||.5),y0+34,o.k?.55:.92);inek(x+w*.33,y0+44,.15,'benek');inek(x+w*.7,y0+38,.12,'sari');t(74,'#6a8743','#48652e');
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let i=0;i<w/16;i++){const X=x+sr()*w,Z=y0+84+sr()*Math.max(10,y+h-y0-90);cizgi(`M${X},${Z}q-2,-8 -5,-11M${X},${Z}q1,-9 4,-12`,1.7,'#48652e');if(i%4===0)papatya(X+9,Z,2.8,i%8?'#faf8f1':'#b1675e','#d6a23a',0)}g.restore()}
/* ---- süt ve ürünler ---- */
function sise(x,y,s=1,o={}){// süt şişesi, tabanı y'de. dol: doluluk
 const dol=o.dol??1;yer(x,y,s,()=>{const p=P2('M-13,-100L-13,-78C-14,-66 -27,-62 -27,-46L-27,-8Q-27,0 -19,0L19,0Q27,0 27,-8L27,-46C27,-62 14,-66 13,-78L13,-100Z');
 g.fillStyle=dol>0?CAM_:'#b1c8d2';g.fill(p);g.save();g.clip(p);const yy=-lerp(2,82,dol);if(dol>0){R(-30,yy,60,120,0,SUT);E(0,yy,dol>.9?13:27,4,'#faf8f1')}g.fillStyle=tonlama(-27,0,54,0,['#55738e66','#faf8f150','#faf8f100','#55738e5c']);g.fillRect(-30,-104,60,110);R(-20,-50,5,38,2.5,'#faf8f1d0');
 if(o.etiket!==0){g.fillStyle=R_.yonca;g.fill(P2('M-30,-44Q-15,-50 0,-44T30,-44V-14Q15,-8 0,-14T-30,-14Z'))}g.restore();kontur(p,2.6);
 if(o.etiket!==0)Y('SÜT',0,-29,17,'#faf8f1');
 if(o.kapak!==0)b_('M-16,-111Q0,-118 16,-111L18,-96Q0,-90 -18,-96Z',R_.yonca,{d:3,w:2.4});else boya(elips(0,-100,13.5,4.6),'#faf8f1',{g:0,w:2.2});
 if(o.bugu)bugu(0,-112,.62)})}
function comlek(x,y,s=1,o={}){// mavi sırlı yoğurt çömleği
 yer(x,y,s,()=>{const p=P2('M-40,-58C-58,-44 -56,-8 -34,0L34,0C56,-8 58,-44 40,-58Z');b_(p,R_.mavi,{d:8,k:'#1f3a55'});g.save();g.clip(p);g.fillStyle='#faf8f1';g.fill(P2(`M-70,-40${'q7,-8 14,0t14,0'.repeat(5)}V-14${'q-7,8 -14,0t-14,0'.repeat(5)}Z`));for(const a of[-30,0,30])papatya(a,-27,4.6,'#d6a23a',R_.yonca,0);g.restore();kontur(p);
 boya(elips(0,-58,45,13),'#6a88a4',{g:0,w:2.5});const q=elips(0,-58,36,9);g.fillStyle=o.bos?'#1c4566':'#faf8f1';g.fill(q);if(!o.bos){g.save();g.clip(q);E(0,-52,34,8,'#faf8f1');cizgi('M-20,-59q10,-5 20,0t18,0',1.8,'#aec2cb');g.restore()}kontur(q,1.9);
 if(o.ortu){const z=P2('M-50,-60C-46,-82 46,-82 50,-60C54,-48 50,-40 46,-36L36,-44L24,-34L12,-43L0,-33L-12,-43L-24,-34L-36,-44L-46,-36C-50,-40 -54,-48 -50,-60Z');b_(z,'#faf8f1',{d:6});g.save();g.clip(z);for(let i=-3;i<4;i++)for(let j=0;j<4;j++)E(i*16+(j%2)*8,-76+j*12,3.2,3.2,R_.yonca);g.restore();kontur(z);cizgi('M-46,-57Q0,-44 46,-57',4.4);cizgi('M-46,-57Q0,-44 46,-57',2,'#d6a23a')}})}
function peynir(x,y,s=1,o={}){// beyaz peynir kalıbı, sarı emaye tabakta
 yer(x,y,s,()=>{b_('M-80,-15H80Q74,2 54,2H-54Q-74,2 -80,-15Z','#cf9730',{d:4,k:'#8a4a22'});const w=o.w||104,a=-w/2-6;
 b_(`M${a},-54L${a+22},-72L${a+w+22},-72L${a+w},-54Z`,'#faf8f1',{g:0});b_(`M${a+w},-54L${a+w+22},-72L${a+w+22},-28L${a+w},-12Z`,'#e9d8ae',{g:0});b_(`M${a},-54L${a+w},-54L${a+w},-12L${a},-12Z`,'#edeadf',{d:6});
 for(const[q,r,t]of[[.2,-38,2.6],[.36,-24,2],[.58,-42,2],[.74,-26,2.8],[.88,-41,1.8]])E(a+w*q,r,t,t*.75,'#d0ae5f');
 for(let i=1;i<4;i++)cizgi(`M${a+w*i/4+22},-72l-22,18`,1.4,'#d0bc82')})}
/* ---- lor, tulum, sütlaç, dondurma, salep ---- */
function lor(x,y,s=1){yer(x,y,s,()=>{b_('M-46,-30C-42,-6 -26,2 0,2C26,2 42,-6 46,-30Z','#658649',{d:6,k:'#2d401b'});for(const a of[-24,0,24])papatya(a,-13,4.4,'#faf8f1','#d6a23a',0);boya(elips(0,-30,47,11),'#7f9c66',{g:0});
 b_('M-38,-30C-40,-44 -28,-46 -24,-44C-22,-58 -6,-58 -2,-52C4,-64 22,-58 22,-48C36,-48 40,-38 37,-30C24,-23 -24,-23 -38,-30Z','#faf8f1',{d:6,k:'#9a8f78'});sd=5;for(let i=0;i<16;i++){const X=-28+sr()*58,Z=-46+sr()*17;boya(elips(X,Z,4.4,3.6),'#fffdf7',{g:0,w:1.2,r:'#cfc6b2'})}cizgi('M14,-52C20,-62 28,-62 30,-58M18,-54C24,-52 28,-50 30,-46',2,'#6d8e51')})}
function tulum(x,y,s=1,o={}){ // deri tulumun kesilmiş hali: dışı kıllı deri, içi ufalanan peynir
 const v=cl((o.kg??2)/2,.14,1),w=48+v*58,a=-w/2-6;yer(x,y,s,()=>{b_('M-70,-11H70L62,2H-62Z','#b98a56',{d:4,k:'#5d3a20'});
 b_(`M${a+10},-56C${a+w*.4},-68 ${a+w*.8},-66 ${a+w},-56C${a+w+16},-44 ${a+w+14},-18 ${a+w-2},-10H${a+8}C${a-8},-20 ${a-8},-46 ${a+10},-56Z`,'#c9a878',{d:8,k:'#5d3a20'});sd=9;for(let i=0;i<9;i++){const X=a+22+sr()*(w-26),Z=-52+sr()*34;cizgi(`M${X},${Z}l5,4`,1.4,'#8a6a40')}
 const p=elips(a+10,-33,17,23);boya(p,'#a5834f',{g:0});boya(elips(a+10,-33,12.5,18.5),'#f3ead0',{g:0,w:1.8});for(const[q,b,k]of[[6,-42,3],[14,-36,2.6],[8,-28,3],[15,-24,2.2],[5,-34,2]])E(a+q,b,k,k*.8,'#dcc99a');if(v>.8){b_(`M${a+w+3},-46l14,-10l5,9l-14,9Z`,'#c9a878',{d:3,w:2});cizgi(`M${a+w+4},-46l7,12`,3,'#a93b32')}})}
function sutlac(x,y,s=1,o={}){ // toprak güveçte, üstü kızarmış. k: ne kadar kızardı
 const k=o.k??.7;yer(x,y,s,()=>{b_('M-42,-36C-42,-8 -32,2 -20,2H20C32,2 42,-8 42,-36Z','#b5673a',{d:7,k:'#5d2a18'});cizgi('M-39,-20C-20,-13 20,-13 39,-20',2,'#8a4a22');boya(elips(0,-37,44,12),'#cf8a55',{g:0});const q=elips(0,-37,36,8.6);g.fillStyle='#fbf3da';g.fill(q);g.save();g.clip(q);
  if(k>.05){g.globalAlpha=cl(k*1.2);const c=k>1.15?mix('#8a4a22','#3a2a22',cl((k-1.15)*1.6)):'#c9813a';for(const[a,b,r]of[[-14,-38,13],[10,-35,15],[24,-40,8],[-26,-34,7]])E(a,b,r,r*.36,c);g.globalAlpha=cl(k)*.9;for(const[a,b,r]of[[-12,-38,6],[12,-35,7]])E(a,b,r,r*.34,mix(c,'#5d2a18',.5));g.globalAlpha=1}g.restore();kontur(q,1.9)})}
function dondurma(x,y,s=1){yer(x,y,s,()=>{const p=P2('M-23,-54L0,4L23,-54Z');b_(p,'#d9a45c',{d:6,k:'#8a4a22'});g.save();g.clip(p);for(let i=-4;i<6;i++){cizgi(`M${i*12-30},-60l44,70`,1.5,'#a8722f');cizgi(`M${i*12+30},-60l-44,70`,1.5,'#a8722f')}g.restore();kontur(p);
 b_('M-29,-52C-36,-66 -28,-76 -20,-78C-24,-96 -8,-104 0,-102C12,-106 24,-94 20,-78C30,-76 36,-64 29,-52C24,-44 18,-50 14,-45C8,-40 2,-48 -4,-44C-10,-40 -16,-50 -20,-46C-25,-44 -28,-48 -29,-52Z','#fdf8e8',{d:7,k:'#a08c74'});cizgi('M-17,-76C-6,-70 8,-70 17,-76',1.8,'#cfc2a4');sd=4;for(let i=0;i<13;i++)R(-18+sr()*36,-98+sr()*38,4,2.4,1,i%3?'#7f9c52':'#a9c07a');b_('M8,-100C12,-116 24,-120 30,-116L20,-92Z','#e8bd78',{d:2,w:1.8})})}
function salep(x,y,s=1){yer(x,y,s,()=>{boya(elips(0,-2,44,8),'#faf8f1',{d:3});cizgi('M27,-48C50,-52 50,-20 24,-20',9);cizgi('M27,-48C50,-52 50,-20 24,-20',4.4,'#355f86');const p=P2('M-30,-60L-25,-14Q-23,-4 -12,-4H12Q23,-4 25,-14L30,-60Z');b_(p,'#355f86',{d:7,k:'#1f3a55'});g.save();g.clip(p);R(-40,-52,80,4,0,'#faf8f1');R(-40,-16,80,4,0,'#faf8f1');for(const a of[-14,2,18])papatya(a-2,-33,4.2,'#faf8f1','#d6a23a',0);g.restore();kontur(p);boya(elips(0,-60,30,8),'#fbf3da',{g:0});sd=6;for(let i=0;i<20;i++){const a=sr()*T,q=sr();E(Math.cos(a)*22*q,-60+Math.sin(a)*5*q,1.6,1.1,'#9a5a2a')}
 g.save();g.translate(12,-62);g.rotate(.35);b_('M-4,-30H4V4H-4Z','#9a5a2a',{d:2,w:1.8});g.restore();bugu(-10,-66,.62,.9)})}
/* ---- mutfak eşyası ---- */
// bakır tencere, tabanı y=0. ağız y=-150
function tencere(){for(const q of[-1,1]){cizgi(`M${q*118},-112C${q*156},-114 ${q*156},-66 ${q*116},-70`,15);cizgi(`M${q*118},-112C${q*156},-114 ${q*156},-66 ${q*116},-70`,8.4,'#d6a23a')}
 const p=P2('M-124,-148L-114,-26Q-110,0 -84,0H84Q110,0 114,-26L124,-148Z');b_(p,'#c97f4a',{d:15,k:'#5d2a18'});g.save();g.clip(p);g.fillStyle=tonlama(-130,0,260,0,['#5d2a1866','#ffe3c099','#ffe3c011','#5d2a1855']);g.fillRect(-140,-160,280,170);cizgi('M-122,-116Q0,-98 122,-116M-116,-40Q0,-24 116,-40',2.2,'#8a4a22');sd=3;for(let i=0;i<34;i++)E(-100+sr()*200,-100+sr()*56,3.4,2.6,'#e3a877');g.restore();kontur(p);boya(elips(0,-149,127,28),'#dfa06c',{g:0,w:2.6});const q=elips(0,-149,113,22);g.fillStyle='#8a5a3a';g.fill(q);kontur(q,2)}
// dondurmacının kovası: tahta fıçı, buz, ortada bakır kazan. ağız y=-164
function buzFici(){const p=P2('M-104,-118C-116,-70 -110,-20 -98,0H98C110,-20 116,-70 104,-118Z');b_(p,'#b98a56',{d:13,k:'#5d3a20'});g.save();g.clip(p);for(let i=-5;i<6;i++)cizgi(`M${i*21},-124Q${i*23},-60 ${i*20},4`,1.8,'#7f5a2a');R(-130,-94,260,12,0,'#8099a7');R(-130,-28,260,12,0,'#8099a7');g.restore();kontur(p);boya(elips(0,-118,106,24),'#cfe0e8',{g:0,w:2.4});sd=12;g.save();g.clip(elips(0,-118,103,22));for(let i=0;i<34;i++){const a=-100+sr()*200,b=-136+sr()*36;g.save();g.translate(a,b);g.rotate(sr()*1.5);boya(kutu(-9,-7,18,14,4),i%2?'#eef3f2':'#c2d7e1',{g:0,w:1.2,r:'#7aa2b7'});g.restore()}g.restore();
 const k=P2('M-62,-164L-58,-112Q0,-96 58,-112L62,-164Z');b_(k,'#c97f4a',{d:9,k:'#5d2a18'});boya(elips(0,-164,64,15),'#dfa06c',{g:0,w:2.4});const q=elips(0,-164,54,11);g.fillStyle='#8a5a3a';g.fill(q);kontur(q,1.9)}
// ağzı açık deri tulum, bakır leğenin içinde. ağız y=-142
function acikTulum(){b_('M-112,-34H112C106,-8 84,0 62,0H-62C-84,0 -106,-8 -112,-34Z','#8099a7',{d:7,k:R_.koyu});boya(elips(0,-34,113,17),R_.celik,{g:0});b_('M-66,-138C-88,-100 -96,-58 -82,-30C-54,-18 54,-18 82,-30C96,-58 88,-100 66,-138Z','#c9a878',{d:14,k:'#5d3a20'});sd=21;for(let i=0;i<30;i++){const a=-70+sr()*140,b=-116+sr()*84;cizgi(`M${a},${b}l5,7`,1.6,'#8a6a40')}b_('M-74,-142C-60,-156 60,-156 74,-142C70,-126 -70,-126 -74,-142Z','#dcbf90',{d:5,k:'#5d3a20'});const q=elips(0,-142,60,11);g.fillStyle='#8a6a40';g.fill(q);kontur(q,2)}
const tokmak=()=>{boya(kutu(-8,-150,16,124,7),'#cda06c',{d:4,k:'#5d3a20'});boya(elips(0,-152,17,12),R_.yonca,{d:4});b_('M-38,-30H38L34,0H-34Z','#cda06c',{d:6,k:'#5d3a20'})};
const uzunKasik=()=>{boya(kutu(-7,-210,14,196,7),'#cda06c',{d:4,k:'#5d3a20'});b_('M-22,-20C-24,6 24,6 22,-20C14,-34 -14,-34 -22,-20Z','#cda06c',{d:5,k:'#5d3a20'})};
const demirKol=()=>{boya(kutu(-6,-236,12,232,6),R_.celik,{d:4,k:R_.koyu});boya(kutu(-10,-240,20,62,9),R_.yonca,{d:4});b_('M-16,-26H16L12,2H-12Z',R_.celik,{d:4,k:R_.koyu})};
// bağlanmış, kancada bekleyen tulum. kancası y=0
const asiliTulum=()=>{cizgi('M0,0V22',5);cizgi('M0,0V22',2.2,'#d8c39a');b_('M-9,18C-30,34 -44,66 -36,96C-28,116 28,116 36,96C44,66 30,34 9,18Z','#c9a878',{d:9,k:'#5d3a20'});sd=8;for(let i=0;i<12;i++){const a=-24+sr()*48,b=50+sr()*50;cizgi(`M${a},${b}l3,6`,1.4,'#8a6a40')}b_('M-12,14H12L15,28H-15Z','#a93b32',{d:2,w:2})};
// taş fırın, tabanı y=0, en 230
function tasFirin(){b_('M-122,0V-84C-122,-164 122,-164 122,-84V0Z','#d9cbb0',{d:13,k:'#7a6a52'});g.save();g.clip(P2('M-122,0V-84C-122,-164 122,-164 122,-84V0Z'));sd=17;for(let r=0;r<6;r++)for(let i=-3;i<4;i++){const x=i*42+(r%2)*21,y=-22-r*26;boya(kutu(x-19,y,38,22,7),mix('#d9cbb0','#b9a582',sr()),{g:0,w:1.3,r:'#8d7d62'})}g.restore();kontur(P2('M-122,0V-84C-122,-164 122,-164 122,-84V0Z'));
 b_('M-86,0V-58C-86,-116 86,-116 86,-58V0Z','#8a4a3a',{d:4});b_('M-74,0V-54C-74,-100 74,-100 74,-54V0Z','#2e2226',{g:0});boya(kutu(-128,-6,256,14,5),'#b9a582',{d:4})}
const pirincCuvali=()=>{b_('M-34,-40C-46,-20 -42,0 -30,0H30C42,0 46,-20 34,-40Z','#e6d6b2',{d:6,k:'#8a6a40'});b_('M-40,-46Q0,-34 40,-46L36,-32Q0,-22 -36,-32Z','#cdb98d',{d:3});b_('M-32,-44C-24,-58 -8,-62 2,-60C18,-61 28,-54 32,-44Q0,-36 -32,-44Z','#faf8f1',{g:0});sd=14;for(let i=0;i<30;i++){const a=-24+sr()*48,b=-56+sr()*13;g.save();g.translate(a,b);g.rotate(sr()*3);E(0,0,3.2,1.4,'#e6dcc2');g.restore()}Y('PİRİNÇ',0,-14,13,'#7a5a30')};
const sekerKase=()=>{b_('M-40,-34H40C38,-8 22,0 0,0C-22,0 -38,-8 -40,-34Z','#355f86',{d:6});for(const a of[-22,0,22])papatya(a,-17,4.2,'#faf8f1','#d6a23a',0);boya(elips(0,-34,41,10),'#6a88a4',{g:0});for(const[a,b,q]of[[-20,-42,.2],[2,-46,-.3],[22,-41,.4],[-8,-54,.5],[13,-56,.1]]){g.save();g.translate(a,b);g.rotate(q);boya(kutu(-9,-8,18,16,3),'#fffdf7',{d:3,w:1.9});g.restore()}};
const salepKutu=()=>{b_('M-26,-58H26V0H-26Z','#a93b32',{d:6});boya(kutu(-30,-68,60,14,5),'#d6a23a',{d:3,w:2.2});b_('M-20,-44H20V-14H-20Z','#faf8f1',{g:0,w:1.7});papatya(0,-34,5,'#b77fa0','#d6a23a',0);cizgi('M0,-29v9',1.8,'#4f6f32');Y('SALEP',0,-7,11,'#faf8f1')};
const tarcinDemet=()=>{for(const[a,q]of[[-15,-.22],[-5,-.06],[6,.1],[16,.26]]){g.save();g.translate(a,0);g.rotate(q);b_('M-6,-66H6V-2H-6Z','#a5612f',{d:3,w:2,k:'#4d2410'});cizgi('M-1,-62V-6',1.4,'#6b3a18');boya(elips(0,-66,6,3),'#7a4220',{g:0,w:1.6});g.restore()}cizgi('M-26,-28Q0,-20 26,-30',6);cizgi('M-26,-28Q0,-20 26,-30',3,'#e6d6b2')};
// cins: küçük süt testisi, üstünde kimin sütü olduğu
const testi=ir=>{cizgi('M26,-52C48,-54 46,-16 28,-14',9);cizgi('M26,-52C48,-54 46,-16 28,-14',4.4,'#faf8f1');b_('M-20,-74L-20,-62C-38,-54 -38,-8 -24,0H24C38,-8 38,-54 20,-62L20,-74Z','#faf8f1',{d:7});boya(elips(0,-74,22,6),'#ebe3d2',{g:0});const q=elips(0,-74,16,3.8);g.fillStyle=SUT;g.fill(q);kontur(q,1.5);if(ir==='keci')keciBas(-1,-28,.36);else if(ir==='koyun')koyunBas(-1,-30,.38);else inekBas(0,-31,.38,'sari')};
/* tahtada kesilenler: ön, üst, yan yüz, delik rengi */
const BLOK_R={tulum:{on:'#f1e6c8',ust:'#f8f1dc',yan:'#c9a878',delik:'#d2bb86'},peynir:{on:'#edeadf',ust:'#faf8f1',yan:'#e9d8ae',delik:'#d0b36a'},kasar:{on:'#dfb457',ust:'#ecd08a',yan:'#cf9730',delik:'#b9833c'},tereyag:{on:'#efd98a',ust:'#f7ebb8',yan:'#ddbd5c',delik:'#e2c468'}};
function kasar(x,y,s=1,o={}){// kaşar tekeri: üstü damgalı, kestikçe dilimi eksilir. kg: kalan
 const v=cl((o.kg??2)/2);yer(x,y,s,()=>{if(o.tabak!==0)b_('M-72,-12H72Q66,4 46,4H-46Q-66,4 -72,-12Z','#658649',{d:4,k:'#2d401b'});
 if(v>.97){b_('M-56,-50V-20C-56,2 56,2 56,-20V-50Z','#dfb457',{d:9,k:'#8a4a22'});cizgi('M-55,-34C-50,-14 50,-14 55,-34',1.6,'#b9833c');boya(elips(0,-50,56,19),'#ecd08a',{g:0});kontur(elips(0,-50,43,13),1.6,'#b9833c');inekBas(0,-49,.2,'benek')}
 else{const a=lerp(.35,2.75,v),c=Math.cos(a)*56,e=Math.sin(a)*19;b_(`M0,-50L56,-50V-20L0,-20Z`,'#ead9a2',{d:5,k:'#8a4a22'});b_(`M56,-50V-20C56,${-20+e*.2} ${lerp(56,c,.4)},${-18+e*.9} ${c},${-20+e}V${-50+e}C${lerp(56,c,.4)},${-48+e*.9} 56,${-50+e*.3} 56,-50Z`,'#dfb457',{d:5,k:'#8a4a22'});b_(`M0,-50L${c},${-50+e}V${-20+e}L0,-20Z`,'#f1e3b4',{d:4,k:'#8a4a22'});const p=new Path2D();p.moveTo(0,-50);p.ellipse(0,-50,56,19,0,0,a);p.closePath();boya(p,'#ecd08a',{g:0});for(const[q,r]of[[.3,-38],[.6,-30]])E(c*q,r+e*q,2.4,2,'#cf9730')}})}
function tereyag(x,y,s=1,o={}){// oyma kalıptan çıkmış çiçekli tereyağı, tahta tabakta
 const w=(o.w||88),a=-w/2-5;yer(x,y,s,()=>{b_('M-66,-10H66L58,2H-58Z','#b98a56',{d:4,k:'#5d3a20'});
 b_(`M${a},-46L${a+16},-60L${a+w+16},-60L${a+w},-46Z`,'#f7ebb8',{g:0});b_(`M${a+w},-46L${a+w+16},-60V-22L${a+w},-9Z`,'#ddbd5c',{g:0});b_(`M${a},-46H${a+w}V-9H${a}Z`,'#efd98a',{d:6,k:'#8a4a22'});
 if(w>60){kontur(kutu(a+7,-41,w-14,27,6),1.6,'#c79c3a');for(const q of w>80?[-22,0,22]:[-11,11])papatya(a+w/2+q,-27,4.6,'#faf3d2','#cf9730',0)}else cizgi(`M${a+6},-28H${a+w-6}`,1.6,'#c79c3a')})}
function kaymak(x,y,s=1){// lüle kaymak, bakır tabakta, üstünde bal
 yer(x,y,s,()=>{b_('M-50,-14H50C46,0 30,3 0,3C-30,3 -46,0 -50,-14Z','#b5673a',{d:5,k:'#5d2a18'});boya(elips(0,-14,50,10),'#cf8a55',{g:0});
 for(const[a,b,r]of[[-22,-20,17],[21,-20,17],[0,-31,18]]){b_(`M${a-r-5},${b+8}C${a-r-9},${b-14} ${a+r+4},${b-16} ${a+r+6},${b+6}C${a+r+2},${b+13} ${a-r},${b+14} ${a-r-5},${b+8}Z`,'#fbf6e6',{d:4,k:'#8a6a4a'});cizgi(`M${a+4},${b+7}c-9,1 -11,-11 -2,-11c8,0 8,9 1,8`,1.8,'#cdb98d')}
 b_('M-12,-42C-4,-50 12,-48 16,-40C22,-32 18,-22 13,-22C9,-22 11,-31 5,-31C0,-31 1,-20 -4,-20C-9,-20 -6,-32 -12,-34C-17,-36 -16,-40 -12,-42Z','#d6962c',{g:0,w:1.8});E(0,-40,5,2,'#f0c566')})}
// sıcak su leğeni: içinde yoğrulan kaşar hamuru. o.top: hamur ne kadar toplandı
function legen(x,y,s=1,o={}){yer(x,y,s,()=>{for(const q of[-1,1]){cizgi(`M${q*66},-34C${q*90},-36 ${q*88},-14 ${q*62},-16`,9);cizgi(`M${q*66},-34C${q*90},-36 ${q*88},-14 ${q*62},-16`,4.4,'#c97f4a')}
 b_('M-72,-44C-70,-12 -50,0 -34,0H34C50,0 70,-12 72,-44Z','#c97f4a',{d:9,k:'#5d2a18'});cizgi('M-66,-24C-40,-14 40,-14 66,-24',1.8,'#8a4a22');boya(elips(0,-44,73,17),'#dfa06c',{g:0});const q=elips(0,-44,63,12.5);g.fillStyle=o.sut?'#f3efe0':'#a5c5d7';g.fill(q);
 g.save();g.clip(q);if(!o.sut){E(-18,-46,24,4,'#c8dde8');E(26,-42,16,3,'#c8dde8')}else E(0,-44+lerp(12,1,o.sut),62,12,SUT);g.restore();kontur(q,1.9)})}
function ayran(x,y,s=1){// yeşil emaye bardak, köpüklü, nane yapraklı
 yer(x,y,s,()=>{const p=P2('M-29,-64L-22,-6Q-21,0 -14,0L14,0Q21,0 22,-6L29,-64Z');b_(p,'#617b4c',{d:7,k:'#20453c'});g.save();g.clip(p);R(-40,-9,80,14,0,'#faf8f1');R(-40,-50,80,4,0,'#faf8f1');for(const a of[-14,0,14])papatya(a,-28,4,'#faf8f1','#d6a23a',0);g.restore();kontur(p);
 b_('M-32,-64C-36,-76 -22,-84 -14,-78C-8,-90 10,-90 14,-79C24,-84 36,-75 32,-64C20,-57 -20,-57 -32,-64Z','#faf8f1',{d:4});E(-11,-72,3,2.6,'#c8d5dc');E(3,-68,2.6,2.2,'#c8d5dc');
 b_('M10,-78C8,-96 22,-102 30,-98C32,-88 24,-78 10,-78Z','#587b38',{g:0,w:1.9});b_('M8,-78C-4,-84 -6,-96 0,-102C10,-98 14,-88 8,-78Z','#6d8e51',{g:0,w:1.9});cizgi('M12,-80L24,-93M8,-80L3,-94',1.2,'#374b26')})}
function gugum(x,y,s=1,dol=1){// süt güğümü
 yerGolge(x+4*s,y,48*s,8*s);yer(x,y,s,()=>{for(const q of[-1,1]){cizgi(`M${q*32},-92C${q*54},-92 ${q*54},-62 ${q*40},-60`,9);cizgi(`M${q*32},-92C${q*54},-92 ${q*54},-62 ${q*40},-60`,4,R_.yonca)}
 const p=P2('M-24,-122L-24,-104C-24,-94 -42,-88 -42,-68L-40,-8Q-39,0 -30,0L30,0Q39,0 40,-8L42,-68C42,-88 24,-94 24,-104L24,-122Z');b_(p,R_.celik,{d:9,k:R_.koyu});isik(p,-42,84);g.save();g.clip(p);R(-46,-74,92,9,0,R_.mavi);R(-46,-12,92,14,0,R_.mavi);g.restore();kontur(p);
 const c=kutu(-9,-56,18,38,8);g.fillStyle='#455e74';g.fill(c);g.save();g.clip(c);R(-9,-18-38*dol,18,40,0,SUT);g.restore();kontur(c,2);
 boya(elips(0,-122,29,8),'#e9e7de',{g:0});b_('M-20,-124Q-20,-140 0,-140Q20,-140 20,-124Q0,-116 -20,-124Z',R_.yonca,{d:4})})}
/* ---- buharla ısınan çelik kazan. taban y=0, ağız y=-250, yarı en 210 ---- */
function vana(x,y,s=1,a=0){yer(x,y,s,()=>{b_(elips(0,0,17,17),R_.yonca,{d:3});E(0,0,9.5,9.5,'#f0e3c2');for(let i=0;i<4;i++){g.save();g.rotate(i*T/4);cizgi('M0,0V-13',4.6,R_.yonca);g.restore()}boya(elips(0,0,4.6,4.6),R_.yag,{g:0,w:1.8})},a)}
function kazanKap(sut=.8,bos){
 for(const q of[-1,1]){const y=`M${q*188},-138H${q*226}Q${q*244},-138 ${q*244},-118V-2`;cizgi(y,25);cizgi(y,19,R_.celik);cizgi(`M${q*190},-142H${q*224}Q${q*238},-142 ${q*238},-120V-4`,3,'#faf8f1b8');boya(kutu(q*244-17,-24,34,12,4),R_.celikK,{g:0,w:2.2})}
 const p=P2('M-198,-246L-190,-44Q-186,-4 -146,-4H146Q186,-4 190,-44L198,-246Z');b_(p,R_.celik,{d:20,k:R_.koyu,a:.2});g.save();g.clip(p);g.fillStyle=tonlama(-210,0,420,0,['#274a6b55','#faf8f188','#faf8f110','#274a6b44']);g.fillRect(-230,-260,460,280);
 R(-230,-86,460,58,0,R_.mavi);R(-230,-86,460,5,0,'#faf8f1');R(-230,-33,460,5,0,'#faf8f1');for(let i=0;i<9;i++)i%2?yonca(-160+i*40,-60,7,'#faf8f1'):papatya(-160+i*40,-57,6.5,'#faf8f1','#d6a23a',0);
 for(let i=0;i<15;i++)E(-182+i*26,-206,2.8,2.8,R_.celikK);g.restore();cizgi('M-196,-194Q0,-178 196,-194',2,R_.celikK);kontur(p);
 for(const q of[-1,1])vana(q*220,-138,1,q*.3);
 boya(elips(0,-248,212,46),'#e9e7de',{g:0,w:2.8});const q=elips(0,-248,192,36);g.fillStyle='#718e9e';g.fill(q);if(!bos){g.save();g.clip(q);E(0,-248+lerp(30,2,sut),190,35,SUT);g.restore()}kontur(q,2.2)}
/* ---- kaplar, malzemeler, aletler ---- */
const kapakCiz=(c=R_.yonca)=>{b_('M-16,-8Q0,-15 16,-8L18,8Q0,14 -18,8Z',c,{d:3});cizgi('M-11,2q11,4 22,0',1.6,'#faf8f1b0')};
const kapakP=(x,y,s,o)=>sp('kapak',x,y,s,[-24,-20,48,36],()=>kapakCiz(),o);
// delikli peynir kalıbı
const kalipBos=()=>{b_('M-66,-50L-50,-68L76,-68L66,-50Z','#3f5928',{g:0});b_('M-66,-50L66,-50L60,0L-60,0Z','#658649',{d:7,k:'#2d401b'});for(let j=0;j<3;j++)for(let i=0;i<8;i++)E(-45+i*13,-27+j*10,2.9,2.9,'#3f5928');boya(kutu(-70,-54,140,12,5),'#799561',{g:0,w:2.2})};
// bezli, demir ağırlıklı kalıp: yarını bekleyen peynir
const kalipKapali=()=>{kalipBos();b_('M-66,-54C-60,-74 60,-74 66,-54L74,-42L52,-50L30,-40L6,-50L-16,-40L-40,-50L-72,-42Z','#faf8f1',{d:5});b_('M-30,-66L-26,-92H26L30,-66Z','#5b7d90',{d:6});b_('M-9,-92V-100Q-9,-108 0,-108Q9,-108 9,-100V-92Z','#5b7d90',{g:0});Y('1 kg',0,-78,15,'#faf8f1')};
// bezli tahta rafta bekleyen kaşar tekeri
const kasarBekler=()=>{b_('M-66,-8H66V0H-66Z','#b98a56',{d:3,k:'#5d3a20'});kasar(0,-6,1,{tabak:0});b_('M-60,-54C-58,-78 58,-78 60,-54L68,-38L50,-44L30,-32L8,-42L-14,-32L-36,-44L-64,-36Z','#faf8f1',{d:5});for(let i=0;i<7;i++)cizgi(`M${-48+i*16},-66l3,14`,1.6,'#a93b3288')};
// oyma tereyağı kalıbı ve üstündeki baskı kolu
const oymaKalip=()=>{b_('M-66,-34H66L58,0H-58Z','#b98a56',{d:7,k:'#5d3a20'});boya(kutu(-72,-42,144,13,5),'#cda06c',{g:0,w:2.2});for(const q of[-36,0,36])papatya(q,-14,6,'#dcb98a','#8a5a30',0)};
const oymaBaski=()=>{boya(kutu(-7,-62,14,46,5),'#cda06c',{d:3});boya(elips(0,-64,15,10),R_.yonca,{d:4});b_('M-52,-20H52L48,0H-48Z','#cda06c',{d:6,k:'#5d3a20'});for(const q of[-28,0,28])papatya(q,-9,4.4,'#e6cda3','#8a5a30',0)};
// sarı boyalı yayık
const yayikGovde=()=>{b_('M-24,-66L-34,0L34,0L24,-66Z',R_.yag,{d:7,k:'#8a4a22'});papatya(0,-31,6.5,'#faf8f1',R_.yonca);boya(kutu(-29,-52,58,8,3),R_.mavi,{g:0,w:2});boya(kutu(-34,-13,68,8,3),R_.mavi,{g:0,w:2});boya(elips(0,-67,26,7),'#ddc583',{g:0});const q=elips(0,-67,19,4.6);g.fillStyle='#9e7837';g.fill(q);kontur(q,1.6)};
const yayikKol=()=>{boya(kutu(-4,-60,8,72,4),'#faf8f1',{d:3});boya(kutu(-15,-69,30,12,6),R_.yonca,{d:3})};
// emaye kaşık
const kasikCiz=c=>{boya(kutu(16,-6,122,12,6),R_.yonca,{d:4});boya(kutu(112,-7,28,14,7),'#faf8f1',{g:0,w:2.2});boya(elips(0,0,32,20),'#e9e7de',{d:4});if(c){const q=elips(0,-3,24,13);g.fillStyle=c;g.fill(q);kontur(q,1.7);E(-4,-6,9,4,'#faf8f1')}};
const mayaSisesi=()=>{b_('M-12,-74L-12,-58C-28,-52 -28,-44 -28,-34L-28,-6Q-28,0 -20,0L20,0Q28,0 28,-6L28,-34C28,-44 28,-52 12,-58L12,-74Z','#686394',{d:6});boya(kutu(-15,-86,30,14,4),R_.yag,{g:0});boya(kutu(-21,-40,42,28,4),'#faf8f1',{g:0,w:1.8});b_('M-13,-18L9,-31Q14,-26 14,-18Z','#ddc278',{g:0,w:1.6});E(-1,-21,1.8,1.6,'#ba8f3e')};
const surahi=()=>{cizgi('M24,-54C48,-58 48,-14 26,-14',9);cizgi('M24,-54C48,-58 48,-14 26,-14',4.4,'#d8e3e8');const p=P2('M-22,-72L-30,-6Q-30,0 -22,0H22Q30,0 30,-6L24,-72L-34,-78Z');g.fillStyle='#d8e3e8';g.fill(p);g.save();g.clip(p);R(-40,-48,90,60,0,'#93bbd1');E(0,-48,30,5,'#a5c5d7');R(-19,-40,5,30,2.5,'#faf8f1c0');g.restore();kontur(p)};
const tuzCuvali=()=>{b_('M-34,-40C-46,-20 -42,0 -30,0H30C42,0 46,-20 34,-40Z','#faf8f1',{d:6});b_('M-40,-46Q0,-34 40,-46L36,-32Q0,-22 -36,-32Z','#cddae0',{d:3});b_('M-32,-44C-24,-60 -8,-66 2,-63C18,-64 28,-56 32,-44Q0,-36 -32,-44Z','#f2f0e8',{g:0});sd=31;for(let i=0;i<26;i++)R(-24+sr()*46,-58+sr()*14,1.8,1.8,.4,'#9db4bf');Y('TUZ',0,-14,15,R_.mavi);yer(10,-56,.36,()=>kasikCiz('#faf8f1'),-.6)};
const mayaKase=()=>{b_('M-44,-38H44C42,-10 24,0 0,0C-24,0 -42,-10 -44,-38Z',R_.yonca,{d:6});for(const[a,b]of[[-24,-20],[0,-12],[24,-20]])E(a,b,4,4,'#faf8f1');boya(elips(0,-38,44,12),'#f0e3c2',{g:0});const q=elips(0,-38,35,8);g.fillStyle='#faf8f1';g.fill(q);kontur(q,1.8);yer(8,-42,.42,()=>kasikCiz(),-.6)};
/* ---- inek lekeli süt arabası ---- */
function arabaCiz(){
 yerGolge(4,4,210,13);boya(kutu(-196,-40,392,14,6),R_.koyu,{g:0});
 const p=kutu(-192,-132,238,96,44);b_(p,'#faf8f1',{d:10});g.save();g.clip(p);g.fillStyle='#34383f';for(const q of['M-200,-140C-150,-150 -130,-120 -156,-104C-180,-92 -200,-100 -200,-110Z','M10,-60C30,-76 60,-66 60,-30L0,-30C-10,-40 -4,-52 10,-60Z','M-120,-30C-130,-52 -96,-58 -84,-44L-80,-30Z','M-20,-140C-10,-118 26,-122 30,-140Z'])g.fill(P2(q));g.restore();kontur(p);boya(kutu(-150,-106,154,44,14),R_.yag,{d:4});Y('SÜTÇÜ',-73,-83,34,INK);boya(kutu(-98,-146,46,16,6),R_.celik,{d:3});
 // kabin: boynuzlu, pembe burunlu
 for(const[x,q]of[[74,-1],[112,1]])b_(`M${x},-154q${q*4},-16 ${q*14},-18q${q*-2},14 ${q*2},20Z`,'#e9dab3',{d:2,w:2});b_('M56,-142C36,-156 28,-140 34,-130C42,-122 54,-126 60,-132Z','#34383f',{d:3});
 b_('M50,-34L50,-138Q50,-156 68,-156L122,-156Q136,-156 144,-140L164,-96Q190,-92 192,-62L192,-34Z','#faf8f1',{d:10});g.save();g.clip(P2('M50,-34L50,-138Q50,-156 68,-156L122,-156Q136,-156 144,-140L164,-96Q190,-92 192,-62L192,-34Z'));g.fillStyle='#34383f';g.fill(P2('M44,-70C66,-86 92,-64 82,-30H40Z'));g.restore();
 b_('M70,-142L118,-142Q124,-142 128,-134L144,-96L70,-96Z','#bed5e0',{g:0});cizgi('M84,-106l22,-28M100,-106l18,-24',3,'#faf8f1c0');b_(elips(182,-58,24,21),'#b0746c',{d:5});E(190,-61,3.4,5,'#812c25');E(176,-61,3.4,5,'#812c25');cizgi('M172,-47q9,6 18,0',2.2);E(156,-82,5,6.4,INK);E(157.6,-84.5,1.8,2.2,'#faf8f1');cizgi('M100,-80l14,0',2.4);
 for(const x of[-122,142]){boya(elips(x,-14,28,28),'#1e4051',{d:5});boya(elips(x,-14,13,13),R_.yag,{g:0})}
}
/* ---- plastik süt kasası ---- */
const KASA_R=['#d6a23a','#658649','#aa5b51'];
const KASA_IC={'#d6a23a':'#b9833c','#658649':'#486233','#aa5b51':'#89322a'};
function kasaKutu(w,h,c){R(4,7,w,h,14,'#2a2f3a30');boya(kutu(0,0,w,h,14),c,{d:6});boya(kutu(10,10,w-20,h-20,8),KASA_IC[c],{g:0,w:2})}
function kasaOnu(w,y,h,c){const p=kutu(-2,y,w+4,h,7);boya(p,mix(c,'#faf8f1',.18),{d:5});const n=Math.round((w-24)/22);for(let i=0;i<n;i++)boya(kutu(10+i*(w-20)/n+3,y+8,(w-20)/n-6,h*.34,4),KASA_IC[c],{g:0,w:1.6})}
/* ---- malzeme gözü: emaye tezgâha oyulmuş yuva, içinde eşyanın kendisi, altında asılı etiket ---- */
function kap2(x,y,w,h,ad,ic){const p=kutu(x+2,y+2,w-4,h-8,22);g.fillStyle='#7f332b';g.fill(p);g.save();g.clip(p);R(x,y,w,9,0,'#76221c55');leke(x+w/2,y+h*.45,w*.5,h*.4,'#faf8f1',.26);g.restore();kontur(p,2,'#913930');cizgi(`M${x+20},${y+h-5}H${x+w-20}`,2.4,'#faf8f190');
 yerGolge(x+w/2+3,y+h-34,w*.27,6);ic(x+w/2,y+h-34,Math.min(1.12,(h-40)/70));let b=20;g.font=`800 ${b}px "Baloo 2",sans-serif`;while(g.measureText(ad).width>w-30)g.font=`800 ${--b}px "Baloo 2",sans-serif`;const e=g.measureText(ad).width+26;kagit(x+w/2-e/2,y+h-30,e,28,14,'#faf8f1');Y(ad,x+w/2,y+h-15.5,b,INK)}
const kutuIc={
 kapak:(x,y,k)=>yer(x,y,k,()=>{for(const[a,b,c]of[[-26,-40,R_.yonca],[24,-40,R_.mavi],[-2,-52,R_.yag],[4,-38,R_.yonca]])yer(a,b,1.15,()=>kapakCiz(c));b_('M-46,-32H46L38,0H-38Z','#faf8f1',{d:5});R(-42,-16,84,5,0,R_.mavi)}),
 comlek:(x,y,k)=>comlek(x,y,k*1.02,{bos:1}),kalip:(x,y,k)=>yer(x,y,k*.86,kalipBos),yogurtM:(x,y,k)=>yer(x,y,k*1.06,mayaKase),pirinc:(x,y,k)=>yer(x,y,k,pirincCuvali),seker:(x,y,k)=>yer(x,y,k,sekerKase),salepT:(x,y,k)=>yer(x,y,k*.95,salepKutu),tarcin:(x,y,k)=>yer(x,y,k*.95,tarcinDemet),sut_inek:(x,y,k)=>yer(x,y,k*.92,()=>testi('inek')),sut_keci:(x,y,k)=>yer(x,y,k*.92,()=>testi('keci')),sut_koyun:(x,y,k)=>yer(x,y,k*.92,()=>testi('koyun')),peynirM:(x,y,k)=>yer(x,y,k*.86,mayaSisesi),tuz:(x,y,k)=>yer(x,y,k,tuzCuvali),legen:(x,y,k)=>legen(x,y-2*k,k*.74),su:(x,y,k)=>yer(x,y,k*.92,surahi)};
// üstünde çalışılan mavi emaye tepsi
function tahtaP(x,y,w,h){R(x+4,y+7,w,h,26,'#2a2f3a30');boya(kutu(x,y,w,h,26),'#faf8f1',{d:6});const p=kutu(x+9,y+9,w-18,h-18,19);boya(p,'#9cbdcf',{d:7,k:R_.koyu,w:2});g.save();g.clip(p);leke(x+w/2,y+h/2,w*.4,h*.4,'#faf8f1',.34);g.restore()}
// mayalama dolabı: içi sıcak, camı açık
function mayaDolabi(y0,y1){boya(kutu(8,y0,W-16,y1-y0,24),R_.mavi,{d:8,k:'#1f3a55'});const p=kutu(19,y0+11,W-38,y1-y0-22,16);boya(p,'#ebe0c6',{g:0,w:2.2});g.save();g.clip(p);for(const x of[82,225,368,511]){const q=g.createRadialGradient(x,y0+18,4,x,y0+18,110);q.addColorStop(0,'rgba(221,187,111,.95)');q.addColorStop(1,'rgba(221,187,111,0)');g.fillStyle=q;g.fillRect(x-110,y0,220,y1-y0)}g.restore();for(const x of[82,225,368,511]){cizgi(`M${x-17},${y0+12}h34`,8);cizgi(`M${x-17},${y0+12}h34`,4,'#ebe2ba')}}
/* ---- soğuk vitrin: buz üstünde ürünler ---- */
function buzTeknesi(y){const u=y-52,al=y+42;R(6,al-4,W-6,16,8,'#2a2f3a2e');const p=P2(`M26,${u}L${W-26},${u}L${W-8},${al}L8,${al}Z`);boya(p,R_.celik,{d:7,k:R_.koyu});const q=P2(`M38,${u+7}L${W-38},${u+7}L${W-24},${al-12}L24,${al-12}Z`);g.fillStyle='#90b9cf';g.fill(q);g.save();g.clip(q);R(0,u,W,16,0,'#274a6b40');sd=29;
 for(let i=0;i<120;i++){const a=20+sr()*(W-40),b=u+10+sr()*(al-u-14),s=8+sr()*9;g.save();g.translate(a,b);g.rotate(sr()*1.4-.7);const k=kutu(-s,-s*.8,s*2,s*1.6,4);g.fillStyle=mix('#c2d7e1','#f0eee5',sr());g.fill(k);kontur(k,1.2,'#7aa2b7');cizgi(`M${-s*.5},${-s*.3}h${s*.6}`,1.8,'#faf8f1');g.restore()}g.restore();kontur(q,2);
 boya(kutu(4,al-10,W-8,20,9),'#faf8f1',{d:4});R(16,al+1,W-32,4,2,R_.mavi)}
/* ---- ahır, köy yolu ---- */
// badanalı yatay tahta duvar
function badana(x,y,w,h,n,a='#d1dce2',b='#efede4',k='#98b1bf'){const s=h/n;for(let i=0;i<n;i++){const Z=y+i*s;g.save();g.beginPath();g.rect(x,Z,w,s);g.clip();R(x,Z,w,s,0,mix(a,b,sr()));for(let j=0;j<3;j++)leke(x+sr()*w,Z+sr()*s,70+sr()*70,s*.4,j%2?'#faf8f1':k,j%2?.5:.16);R(x,Z+2,w,3,0,'#faf8f190');for(let j=0;j<2;j++){const X=x+sr()*w;cizgi(`M${X},${Z}V${Z+s}`,1.3,k)}g.restore();cizgi(`M${x},${Z}H${x+w}`,1.7,k)}}
const saman=(y,h)=>{R(0,y,W,h,0,'#d2b36c');leke(W*.3,y+h*.4,200,h*.5,'#faf8f1',.25);leke(W*.8,y+h*.6,180,h*.5,'#b9863f',.25)};
function ahirEv(x,y,s,gece){yer(x,y,s,()=>{b_('M-96,0L-96,-84L0,-142L96,-84L96,0Z',gece?'#8f352d':'#a93b32',{d:10});g.save();g.clip(P2('M-96,0L-96,-84L0,-142L96,-84L96,0Z'));for(let i=-4;i<5;i++)cizgi(`M${i*21},-150V0`,1.4,gece?'#67211c':'#8d251f');g.restore();b_('M-110,-78L0,-146L110,-78L100,-64L0,-126L-100,-64Z',gece?'#bdcdd5':'#faf8f1',{d:4});b_('M-34,0L-34,-62L34,-62L34,0Z',gece?'#dcbc83':'#355f86',{g:0});cizgi('M-34,-62L34,0M34,-62L-34,0M-34,-62L34,-62',4,gece?'#5a211c':'#faf8f1');boya(elips(0,-92,13,13),gece?'#dcbc83':'#faf8f1',{g:0,w:2.2});if(!gece)papatya(0,-91,4.6,'#d6a23a','#a93b32',0)})}
// kapalı dükkân: iki kanatlı mavi ahır kapısı, kalp oyuklu
function kapiKanat(x,y,w,h){boya(kutu(x,y,w,h,4),R_.mavi,{d:9,k:'#1f3a55'});g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let q=x+34;q<x+w-6;q+=34)cizgi(`M${q},${y}V${y+h}`,1.8,'#274a6b');const e=22;for(const[a,b,c,d_]of[[x,y,w,e],[x,y+h-e,w,e],[x,y,e,h],[x+w-e,y,e,h]])R(a,b,c,d_,0,'#faf8f1');g.restore();cizgi(`M${x+e},${y+e}H${x+w-e}V${y+h-e}H${x+e}Z`,2);kontur(kutu(x,y,w,h,4),2.4);
 const X=x+w/2,Z=y+h*.72,s=Math.min(1.5,h/230);yer(X,Z,s,()=>b_('M0,24C-34,2 -26,-26 -8,-22C-3,-21 0,-16 0,-12C0,-16 3,-21 8,-22C26,-26 34,2 0,24Z','#bcd2dd',{g:0,w:2.4}))}
/* ---- olay günlerinin görüntüsü ---- */
// ip boyunca üçgen bayraklar
function bayraklar(x0,x1,y,sark=26,n=12){cizgi(`M${x0},${y}Q${(x0+x1)/2},${y+sark*2} ${x1},${y}`,2);for(let i=0;i<n;i++){const t=(i+.5)/n,X=lerp(x0,x1,t),Z=y+4*sark*t*(1-t);b_(`M${X-13},${Z-2}L${X+13},${Z-1}L${X},${Z+25}Z`,[R_.yonca,'#faf8f1',R_.yag,R_.mavi][i%4],{d:3,w:1.8})}}
function pazarTezgah(x,y,s,c,mal){yer(x,y,s,()=>{for(const q of[-52,52])boya(kutu(q-3,-96,6,96,2),'#b98a56',{g:0,w:1.8});boya(kutu(-60,-36,120,36,4),'#b98a56',{d:5,k:'#5d3a20'});for(let i=-2;i<3;i++)for(const[a,b]of[[0,-40],[-7,-36],[7,-36]])boya(elips(i*22+a,b,7,7),mal[(i+2)%mal.length],{g:0,w:1.4});
 for(let i=0;i<6;i++)b_(`M${-66+i*22},-98L${-56+i*18.6},-124H${-37+i*18.6}L${-44+i*22},-98Q${-55+i*22},-86 ${-66+i*22},-98Z`,i%2?'#faf8f1':c,{d:3,w:1.8})})}
// pencereden görünen yağmur, her karede kayar
function yagmurCiz(x,y,w,h,k=1){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='rgba(58,78,98,.3)';g.fillRect(x,y,w,h);g.strokeStyle='#e4edf2b8';g.lineWidth=2.2;g.lineCap='round';g.beginPath();for(let i=0;i<46*k;i++){const a=(i*97.3)%w,v=620+(i*53)%240,b=((i*131+(az?0:G.sn*v))%(h+60))-40;g.moveTo(x+a,y+b);g.lineTo(x+a-5,y+b+22)}g.stroke();g.restore()}
const canCiz=()=>{cizgi('M0,-6V8',5);b_('M-17,6H17L29,58H-29Z',R_.yag,{d:7,k:'#8a4a22'});cizgi('M-23,34H23',2,'#8a4a22');boya(elips(0,64,8,8),'#7f5a2a',{g:0});b_('M-33,55H33V62H-33Z',R_.yag,{d:3,w:2})};

/* ---- havanın görüntüsü ---- */
function karCiz(x,y,w,h){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='rgba(214,228,236,.2)';g.fillRect(x,y,w,h);g.fillStyle='#ffffff';g.beginPath();for(let i=0;i<60;i++){const v=42+(i*37)%50,r=1.8+(i*7)%4*.8,n=az?0:G.sn,a=((i*97.3)+Math.sin(n*.8+i)*14)%w,b=((i*131+n*v)%(h+20))-10;g.moveTo(x+a+r,y+b);g.arc(x+a,y+b,r,0,T)}g.fill();g.restore()}
function ruzgarCiz(x,y,w,h){if(az)return;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let i=0;i<5;i++){const t=(G.sn*.42+i*.23)%1,X=x-120+t*(w+240),Z=y+h*(.16+i*.15);g.globalAlpha=Math.sin(t*Math.PI)*.7;cizgi(`M${X-70},${Z}q30,-12 60,0t60,-2c14,-8 6,-20 -4,-14`,3,'#faf8f1')}g.globalAlpha=1;for(let i=0;i<8;i++){const t=(G.sn*.36+i*.137)%1,X=x-20+t*(w+40),Z=y+h*(.2+(i*.31)%.7)+Math.sin(G.sn*4+i*2)*16;g.save();g.translate(X,Z);g.rotate(G.sn*5+i);b_('M-8,0C-3,-7 5,-6 9,0C5,6 -3,7 -8,0Z',i%2?'#d6a23a':'#7f9c52',{g:0,w:1.4});g.restore()}g.restore()}
function sicakCiz(x,y,w,h){const n=az?0:G.sn,X=x+w*.5,Z=y+h*.2;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let i=0;i<12;i++){const a=i/12*T+n*.12,r=40+Math.sin(n*2+i)*3;cizgi(`M${X+Math.cos(a)*34},${Z+Math.sin(a)*34}L${X+Math.cos(a)*(r+12)},${Z+Math.sin(a)*(r+12)}`,5,'#e8b84a')}boya(elips(X,Z,27,27),'#ecc04f',{d:4,r:'#a87a1f'});g.fillStyle='rgba(236,178,80,.12)';g.fillRect(x,y,w,h);g.restore()}
const havaCiz=(x,y,w,h,k)=>({yagmur:()=>yagmurCiz(x,y,w,h,k||1),kar:()=>karCiz(x,y,w,h),ruzgar:()=>ruzgarCiz(x,y,w,h),sicak:()=>sicakCiz(x,y,w,h)})[G.s.hava]?.();
// havaya göre gök rengi. karda çayır beyaza bürünür
const GOKR={acik:{},sicak:{a:'#8fc4de',b:'#f3e3b8'},ruzgar:{a:'#a9c2cc',b:'#e3e6da'},yagmur:{a:'#7d95a6',b:'#c3cdd2'},kar:{a:'#b4c3cd',b:'#e9edee'}};
function karOrtu(x,y,w,h,y0){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.globalAlpha=.8;g.fillStyle='#f2f5f5';g.fill(P2(`M${x-10},${y0+4}Q${x+w*.25},${y0-48} ${x+w*.55},${y0-6}T${x+w+10},${y0-26}V${y+h+10}H${x-10}Z`));g.globalAlpha=1;sd=19;for(let i=0;i<9;i++)leke(x+sr()*w,y0+30+sr()*(h*.5),80,14,'#b9cbd6',.4);g.restore()}
