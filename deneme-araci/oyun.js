// Oyunun gerçek dosyalarını node içinde, sahte sayfa ve gerçek bir tuvalle çalıştırır.
const vm=require('vm'),fs=require('fs'),C=require('@napi-rs/canvas'),P=require('path').join(__dirname,'..')+'/',FOTO=process.env.FOTO||require('path').join(require('os').tmpdir(),'moolk-foto');
for(const f of['latin-ext','latin'])C.GlobalFonts.registerFromPath(P+'font/baloo-2-'+f+'-wght-normal.woff2',f==='latin'?'Baloo 2':'Baloo Ext');
exports.ac=(o={})=>{
 const w=o.w||390,h=o.h||844,dpr=o.dpr||2,depo=o.depo||new Map(),dinle={cv:{},win:{},doc:{}};
 const ana=C.createCanvas(10,10);ana.style={};ana.addEventListener=(t,f)=>(dinle.cv[t]??=[]).push(f);ana.setPointerCapture=()=>{};ana.getBoundingClientRect=()=>({left:0,top:0,width:w,height:h});
 const guv={},say={};let kareF=null;const hatalar=[];
 const sb={console:{...console,warn:(...a)=>hatalar.push(a.join(' '))},Math:Object.create(Math),Date,CanvasRenderingContext2D:ana.getContext('2d').constructor,CanvasGradient:ana.getContext('2d').createLinearGradient(0,0,1,1).constructor,Path2D:C.Path2D,DOMMatrix:C.DOMMatrix,ImageData:C.ImageData,
  document:{hidden:false,getElementById:i=>i==='c'?ana:guv,createElement:()=>C.createCanvas(1,1),addEventListener:(t,f)=>(dinle.doc[t]??=[]).push(f),fonts:{load:async()=>[]}},
  matchMedia:()=>({matches:!!o.az}),localStorage:{getItem:k=>depo.has(k)?depo.get(k):null,setItem:(k,v)=>depo.set(k,String(v)),removeItem:k=>depo.delete(k)},
  addEventListener:(t,f)=>(dinle.win[t]??=[]).push(f),setTimeout:(f,ms)=>setTimeout(f,0),clearTimeout,Promise,requestAnimationFrame:f=>{kareF=f},innerWidth:w,innerHeight:h,devicePixelRatio:dpr,getComputedStyle:()=>({paddingTop:(o.ust||0)+'px',paddingBottom:(o.alt||0)+'px'}),navigator:{},JSON,fetch:async()=>{throw 0}};
 let tohum=o.tohum||1;sb.Math.random=()=>(tohum=(tohum*16807)%2147483647)/2147483647;
 sb.window=sb;sb.globalThis=sb;vm.createContext(sb);
 const html=fs.readFileSync(P+'index.html','utf8'),js=[...html.matchAll(/src="(js\/[^"]+)"/g)].map(m=>m[1]);
 for(const f of js){let s=fs.readFileSync(P+f,'utf8').replaceAll('"Baloo 2",sans-serif','"Baloo 2","Baloo Ext",sans-serif');vm.runInContext(s,sb,{filename:f})}
 const ev=k=>vm.runInContext(k,sb),G=ev('G'),L=ev('L');
 let t=0;const at=(tur,x,y,id=1)=>{const e={clientX:x,clientY:y,pointerId:id,preventDefault(){}};for(const f of dinle.cv[tur]||[])f(e)};
 const px=(x,y)=>{const[S,ox,oy]=ev('[S,ox,oy]');return[ox+x*S,oy+y*S]};
 const o2={G,L,ev,depo,hatalar,dinle,at,
  adim(sn,ciz=0){const n=Math.round(sn*30);for(let i=0;i<n;i++){t+=1000/30;G.adim(1/30);if(ciz&&i%ciz===0)G.ciz()}if(!o2.hizli)G.ciz();return this},
  tik(x,y){const p=px(x,y);at('pointerdown',...p);this.adim(.07);at('pointerup',...p);this.adim(.1);return this},
  sur(yol,sn=.4){let p=px(...yol[0]);at('pointerdown',...p);const n=Math.max(4,Math.round(sn*30));for(let i=1;i<=n;i++){const q=i/n*(yol.length-1),k=Math.min(yol.length-2,q|0),e=q-k,a=yol[k],b=yol[k+1];p=px(a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e);at('pointermove',...p);this.adim(1/30)}at('pointerup',...p);this.adim(.1);return this},
  tut(yol){let p=px(...yol[0]);at('pointerdown',...p);for(const q of yol.slice(1)){p=px(...q);at('pointermove',...p);this.adim(1/30)}return()=>at('pointerup',...p)},
  olay(ne,k='win'){for(const f of dinle[k][ne]||[])f({})},doc:sb.document,
  kare(){const f=kareF;t+=33;f(t)},
  foto(ad){G.ciz();fs.mkdirSync(FOTO,{recursive:true});fs.writeFileSync(FOTO+'/'+ad+'.png',ana.toBuffer('image/png'))}};
 return new Promise(r=>setTimeout(()=>r(o2),30));
};
