const {ac}=require('./oyun');(async()=>{
 const p=await ac({w:430,h:932,ust:59,alt:34,dpr:3});p.kare();const c=p.ev('girisDugme()');p.tik(c.test[0]+90,c.test[1]+30);p.G.gor='dukkan';p.G.ciz();
 const inst=p.ev("Object.keys(SPR).length");const say={};
 p.ev("globalThis.__say={};{const _c=document.createElement;document.createElement=t=>{const e=new Error().stack.split('\\n').slice(2,5).join('|');__say[e]=(__say[e]||0)+1;return _c(t)}}");
 for(let i=0;i<20;i++){const t=process.hrtime.bigint();p.G.ciz();if(i%5==0)console.log(Number(process.hrtime.bigint()-t)/1e6)}
 console.log(inst,p.ev("Object.keys(SPR).length"),p.ev('__say'));
 p.adim(1);p.tik(560,p.ev('UP')+31);p.foto('g-mola');p.G.panel='sor';p.foto('g-sor');p.G.panel=null;p.ev("G.s.ozet={must:14,kazanc:640,bahsis:58,dagitim:210};gunuKapat()");p.adim(3);p.foto('g-aksam');
 // sıcak yenileme
})();
