/* ============ ÇİZİM MOTORU: Taş Fırın ile ortak fırça, kontur ve doku ============
   Kaynak: can-art99/tasfirin (cizim.js, pastel.js, arkaplan.js). Dikey oyuna uyarlanmış tuval ayarı durum.js ve baslat.js içinde. */
const W=592,T=Math.PI*2;
// H ekranın boyuna göre 880 ile 1330 arasında değişir. SK üst şeridin altı, AL alt sekmelerin üstü, C aradaki oyun alanı.
let H=1281,SK=140,AL=1142,C=1002,UP=78,AP=45;
const cv=document.getElementById('c'),g0=cv.getContext('2d');
let g=g0,S=1,ox=0,oy=0,ex=0,ey=0,dpr=1,bg={};
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
let sd=7;const sr=()=>(sd=(sd*16807)%2147483647)/2147483647;
function mix(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(lerp(v,y[i],cl(t))).toString(16).padStart(2,'0')).join('')}
function ramp(st,v){for(let i=1;i<st.length;i++)if(v<=st[i][0])return mix(st[i-1][1],st[i][1],(v-st[i-1][0])/(st[i][0]-st[i-1][0]));return st[st.length-1][1]}
const INK='#2f3a72',LW=2.5;let olc=1; // olc: o an çizilen nesnenin ölçeği, kontur hep aynı incelikte kalsın diye
const R=(x,y,w,h,r,c)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(c){g.fillStyle=c;g.fill()}};
const E=(x,y,a,b,c,q=0)=>{g.beginPath();g.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),q,0,T);if(c){g.fillStyle=c;g.fill()}};
// Safari ve Chrome yazının 'orta'sını farklı hesaplıyor. Büyük harf yüksekliğinin yarısı ikisinde de aynı yeri verir.
const BUYUK=.312;
const Y=(s,x,y,b,c,al='center',w=800)=>{g.font=w+' '+b+'px "Baloo 2",sans-serif';g.textAlign=al;g.textBaseline='alphabetic';g.fillStyle=c;g.fillText(s,x,y+b*BUYUK)};
function sar(s,b,gen){g.font='600 '+b+'px "Baloo 2",sans-serif';const o=[];let l='';for(const k of s.split(' ')){if(l&&g.measureText(l+' '+k).width>gen){o.push(l);l=k}else l=l?l+' '+k:k}o.push(l);return o}
const P2=s=>new Path2D(s);
const elips=(x,y,a,b,q=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,q,0,T);return p};
const kutu=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
// elle çizilmiş gibi hafif eğri kutu
function kd(x,y,w,h,r=8,j=1.3){const n=()=>(sr()-.5)*2*j,p=new Path2D(),a=[x+n(),y+n()],b=[x+w+n(),y+n()],c=[x+w+n(),y+h+n()],e=[x+n(),y+h+n()];r=Math.min(r,w/2,h/2);
 p.moveTo(a[0]+r,a[1]);p.quadraticCurveTo(x+w/2,y+n()*1.4,b[0]-r,b[1]);p.quadraticCurveTo(b[0],b[1],b[0],b[1]+r);p.quadraticCurveTo(x+w+n()*1.4,y+h/2,c[0],c[1]-r);p.quadraticCurveTo(c[0],c[1],c[0]-r,c[1]);p.quadraticCurveTo(x+w/2,y+h+n()*1.4,e[0]+r,e[1]);p.quadraticCurveTo(e[0],e[1],e[0],e[1]-r);p.quadraticCurveTo(x+n()*1.4,y+h/2,a[0],a[1]+r);p.quadraticCurveTo(a[0],a[1],a[0]+r,a[1]);p.closePath();return p}
// kuru fırça dokusu: renk başına bir kez üretilen, döşenebilir noktalı desen
const DOKU={};
function doku(c){
 // Pişme sırasında her renk için ayrı doku saklama.
 if(/^#[a-f0-9]{6}$/i.test(c))c=c.replace(/[a-f0-9]{2}/gi,h=>Math.min(255,Math.round(parseInt(h,16)/32)*32).toString(16).padStart(2,'0'));
 if(DOKU[c])return DOKU[c];const N=192,k=document.createElement('canvas');k.width=k.height=N;const q=k.getContext('2d'),im=q.createImageData(N,N),cc=CANLI(c),[r,gg,b]=[1,3,5].map(i=>parseInt(cc.slice(i,i+2),16)),w=T/N;let s=11;const u=()=>(s=(s*16807)%2147483647)/2147483647;
 const çiz=[];for(let i=0;i<N;i++){çiz[i]=[];let v=0;for(let x=0;x<N;x++){if(x%5===0)v=u();çiz[i][x]=v}}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const l=.5+.2*Math.sin(x*w*2+Math.sin(y*w*3)*1.6)+.2*Math.sin(y*w*4+Math.sin(x*w*3)*1.3)+.1*Math.sin((x+y)*w*7),d=çiz[y>>1][x]*.55+u()*.45;const i=(y*N+x)*4;im.data[i]=r;im.data[i+1]=gg;im.data[i+2]=b;im.data[i+3]=d<l*.82?cl((l*.82-d)*5)*255:0}
 q.putImageData(im,0,0);const p=g0.createPattern(k,'repeat');p.setTransform(new DOMMatrix().scale(.42));return DOKU[c]=p}
const kontur=(p,w=LW,c=INK)=>{g.strokeStyle=c;g.lineJoin=g.lineCap='round';g.lineWidth=w/olc;g.stroke(p);g.save();g.translate(.45/olc,.35/olc);g.lineWidth=w*.6/olc;g.stroke(p);g.restore()};
/* düz renk + yumuşak gölge + kuru fırça + ince kontur.  o: d gölge kalınlığı, k gölge rengi, g:0 gölgesiz, c:0 kontursuz, w kontur, i ışık */
function boya(p,c,o={}){g.fillStyle=c;g.fill(p);
 if(o.g!==0){const d=(o.d||7),k=o.k||'#3b4bb0',q=new Path2D(),A=g.globalAlpha;q.rect(-3000,-3000,6000,6000);q.addPath(p);g.save();g.clip(p);
  g.save();g.translate(-d,-d*.75);g.globalAlpha=A*(o.a||.15);g.fillStyle=k;g.fill(q,'evenodd');g.restore();
  g.save();g.translate(-d*2.1,-d*1.6);g.globalAlpha=A*(o.a||.15)*.95;g.fillStyle=doku(k);g.fill(q,'evenodd');g.restore();
  if(o.i!==0){
  g.save();g.translate(d*.42,d*.43);g.globalAlpha=A*(o.i||.4)*.58;g.fillStyle='#ffffff';g.fill(q,'evenodd');g.restore();g.save();g.translate(d*1.1,d*.9);g.globalAlpha=A*(o.i||.4);g.fillStyle=doku('#ffffff');g.fill(q,'evenodd');g.restore()}
  g.restore()}
 if(o.c!==0)kontur(p,o.w||LW,o.r||INK)}
const cizgi=(d,w=1.7,c=INK)=>{g.strokeStyle=c;g.lineCap=g.lineJoin='round';g.lineWidth=w/olc;g.stroke(typeof d==='string'?P2(d):d)};
const yerGolge=(x,y,a,b)=>{const A=g.globalAlpha;g.globalAlpha=A*.2;E(x,y,a,b,'#24306b');g.globalAlpha=A};
function kagit(x,y,w,h,r,c='#ffffff'){g.globalAlpha=.16;R(x+3,y+5,w,h,r,'#24306b');g.globalAlpha=1;const p=kutu(x,y,w,h,r);g.fillStyle=c;g.fill(p);kontur(p)}
function cubuk(x,y,w,h,o,c){const p=kutu(x,y,w,h,h/2);g.fillStyle='#d5e2f8';g.fill(p);g.save();g.clip(p);g.fillStyle=c||(o>.5?'#5fc46a':o>.25?'#ffc62e':'#f0507f');g.fillRect(x,y,w*cl(o),h);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(x,y+1,w*cl(o),h*.3);g.restore();kontur(p,1.8)}
function tonlama(x,y,w,h,renkler){
  const q=g.createLinearGradient(x,y,x+w,y+h);
  renkler.forEach((r,i)=>q.addColorStop(i/(renkler.length-1),r));return q;
}
const leke=(x,y,a,b,c,al)=>{g.save();g.globalAlpha=al;g.fillStyle=doku(c);g.beginPath();g.ellipse(x,y,a,b,0,0,T);g.fill();g.restore()};
