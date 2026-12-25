// Yeni içerik ekranları: ağıl, mutfak, hava, sohbet, özel sipariş
const {ac}=require('./oyun');(async()=>{
 const [w,h,u,a,pre]=[+(process.argv[2]||390),+(process.argv[3]||844),+(process.argv[4]||47),+(process.argv[5]||34),process.argv[6]||'y'];
 const o=await ac({w,h,ust:u,alt:a,tohum:77});const {G,L,ev}=o;o.kare();o.adim(1);const b=ev('girisDugme()');o.tik(b.test[0]+100,b.test[1]+40);o.adim(.6);o.foto(pre+'-olay');G.panel=null;
 G.ahirS=1;o.adim(.2);o.foto(pre+'-agil');G.ahirS=0;ev("G.s.olay='buzagi';G.s.buzagi='benek';G.s.hava='kar'");o.adim(.2);o.foto(pre+'-ahir');
 G.gor='mutfak';G.s.kasa=8;ev("G.s.hava='acik';G.s.mut.firin=[{u:'sutlac',n:3,t:1.1},null];G.s.mut.mahzen=[{gun:15,k:1},null,null]");o.adim(.2);o.foto(pre+'-mut0');
 ev("G.s.mut.pot={sut:2,kat:2,kar:.5}");o.adim(.2);o.foto(pre+'-mut1');ev("G.s.mut.tar='dondurma'");const s=o.tut([[296,ev('mPotAgiz()')],[296,ev('mPotAgiz()')-90]]);o.foto(pre+'-mut2');s();ev("G.s.mut.tar='tulum';G.s.mut.pot={sut:4,kat:2,kar:.3}");o.adim(.2);o.foto(pre+'-mut3');
 ev("G.s.mut.pot={sut:0,kat:0,kar:0};G.s.olay=null;dukkanAc()");G.gor='dukkan';G.acilisSn=-9;ev(`G.s.ozelS={i:0,l:[{u:'yogurt',v:1,n:4},{u:'peynir',v:0,n:2},{u:'sutlac',v:3,n:3}],son:18,odul:640}`);
 const M=(t,y,s,z)=>`{tip:'${t}',yer:${y},s:${JSON.stringify(s)},sab:80,kal:60,gir:1,cik:0,ruh:0,f:1,ucret:0,k:1,hos:0,soz:'${z}',soh:${y?28:undefined}}`;
 const cift=[['turist','genc','sicak'],['sofor','balikci','ruzgar'],['asci','turist2','kar'],['zabita','muhtar','yagmur']];
 for(const[i,[p,q,hv]]of cift.entries()){ev(`G.s.hava='${hv}';G.rafS=${i%2};G.s.must=[${M(p,0,[{u:'dondurma'},{u:'tulum',kg:.5}],'Merhaba! Bir külah dondurma ve yarım kilo tulum lütfen.')},${M(q,1,[{u:'salep'},{u:'sutlac'},{u:'lor'}],'Bir fincan salep, bir kâse sütlaç ve bir kâse lor.')}]`);if(i===1)ev('sohbetAc(G.s.must[1])');o.adim(.1);G.bilgi=[];o.adim(.03);o.foto(pre+'-m'+i)}
 G.panel='ozel';o.adim(.1);o.foto(pre+'-ozel');G.panel=null;
 ev("Object.assign(G.s.ozet,{must:14,kazanc:1640,bahsis:158,dagitim:410,malz:210});for(const k of['manda','tulum','koyun','salep','dondurma'])delete G.s.sahip[k];G.s.inek=G.s.inek.slice(0,4);G.s.ozelS=null;gunuKapat();G.s.teklif=null");o.adim(3);o.foto(pre+'-aksam');
 ev(`G.s.teklif={i:3,l:[{u:'yogurt',v:0,n:4},{u:'kasar',v:0,n:2},{u:'sutlac',v:0,n:3}],son:19,odul:840}`);o.adim(.3);o.foto(pre+'-teklif');G.s.teklif=null;G.panel='yukselt';G.sayfa=0;o.adim(.1);o.foto(pre+'-yuk0');G.sayfa=1;ev('donuk=null');o.adim(.1);o.foto(pre+'-yuk1');console.log(o.hatalar)
})().catch(e=>{console.log(e.stack.slice(0,900));process.exit(1)});
