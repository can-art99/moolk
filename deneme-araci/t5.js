const {ac}=require('./oyun'),{oyna}=require('./bot');(async()=>{
 for(const [ad,ops,t] of[['usta',{},3],['yavaş',{bekle:1.1,titrek:1},5],['tembel, sağmaz',{bekle:.8,tembel:1},9]]){
 const o=await ac({w:390,h:760,tohum:t,dpr:1});if(process.argv[3]==='hizli')o.G.ayar.tempo=0;o.kare();o.adim(1);const b=o.ev('girisDugme()');o.tik(b.ana[0]+100,b.ana[1]+40);o.G.ciz=()=>{};
 const r=oyna(o,+process.argv[2]||16,ops);console.log(ad);console.table(r.map(q=>({gun:q.gun,para:q.para,gelir:q.kazanc+q.bahsis+q.dagitim+q.ozel,gider:q.yem+q.malz+q.ceza,must:q.must,kac:q.kac,yok:q.yok,ozel:q.ozel,yuk:q.yuk,urun:q.urun,bas:q.bas,sn:q.sn,hava:q.hava,olay:q.olay})));console.log(o.G.s.sahip,o.G.s.gun,o.hatalar)}
})();
