// Yalnız dokunarak ve sürükleyerek oynayan basit bir oyuncu
exports.oyna=(o,kac,ops={})=>{
 const {G,L,ev}=o,say={};const b_=ops.bekle??.35;let gun0=G.s.gun,rapor=[],sure=0;
 const W=592,sek=i=>[ev(`sekmeX('${i}')`),ev('AL')+50];
 const dur=(n)=>{o.adim(n);sure+=n};
 const git=(g)=>{if(G.gor!==g){o.tik(...sek(g));dur(.3)}};
 const bol=j=>{git('ahir');const ir=G.s.inek[j].ir,k=ev('AHIR[1]').includes(ir)?1:0;if(G.ahirS!==k){o.tik(L.ahirS[0]+90,L.ahirS[1]+25);dur(.3)}return ev('AHIR')[k].indexOf(ir)};
 const sut=()=>G.s.kasa,p=(x,y)=>[x,y];
 const kapC=i=>{const k=L.kap(i);return[k[0]+90,k[1]+40]};
 const tezgahaKoy=()=>o.sur([[80,L.ty+50],[L.vx,L.vy-45*L.vs]],.3);
 const rx=u=>ev(`rafYer('${u}',KG['${u}']?0:Math.max(0,G.s.raf['${u}'].length-1),G.s.raf['${u}'].length)`);
 function sagKazan(){ // kazana süt taşı, kaynatmayı yönet
  const s=G.s,k=s.kazan;
  if(k.sut>0&&!k.hazir&&k.isi>=1&&k.kopuk>.35){git('kazan');o.sur([[190,L.agizY+6],[400,L.agizY+6],[190,L.agizY+6],[400,L.agizY+6]],.8);return 1}
  if(k.hazir&&k.sut>0&&k.kaymak&&s.raf.kaymak.length<ev("rafMax('kaymak')")){git('kazan');const y=L.agizY+6;o.sur([[150,y],[440,y],[150,y],[440,y]],.9);return 1}
  if(k.hazir&&k.sut>0&&s.kasa<ev('kasaMax()')){git('kazan');o.sur([[60,ev('AL')-50],[380,ev('AL')-50]],.5);dur(.6);return 1}
  if(s.gugum.length&&!k.hazir&&k.sut+Math.round(s.gugum[0]*4)<=ev('kazanMax()')&&k.isi<.9){git('kazan');o.sur([[L.gug[0][0],L.gug[0][1]-60],[250,L.agizY]],.4);return 1}
  if(s.gugum.length<2){const i=s.inek.findIndex((q,j)=>q.dol>=1&&s.kacak?.i!==j&&!ev('cinsi')(q.ir));if(i>=0){const z=bol(i);o.sur([[L.gx,L.by(z)-50],[sek('kazan')[0],L.by(z)+100],[sek('kazan')[0],ev('AL')+10]],.4);return 1}
   const j=s.inek.findIndex((q,j)=>q.kal>.1&&q.dol<1&&s.kacak?.i!==j&&!ev('cinsi')(q.ir));if(j>=0&&!ops.tembel&&s.gugum.length<1&&s.kasa<6){const z=bol(j);o.tik(L.ix+40,L.by(z)-70);dur(.2);let n=0;while(G.gor==='sagim'&&s.inek[j].dol<1&&s.inek[j].kal>.001&&n<30&&!(k.kopuk>.7)){const x=n%2?400:190;o.sur([[x,L.ty],[x,L.ty+110]],.22);n++}
    ev('ciz()');if(L.gotur)o.tik(L.gotur[0]+100,L.gotur[1]+30);else o.tik(L.kendi[0]+50,L.kendi[1]+30);return 1}
   const z=s.inek.findIndex(q=>q.kal<=.001&&q.dol>=.24&&!ev('cinsi')(q.ir));if(z>=0&&!s.gugum.length){o.tik(L.gx,L.by(bol(z))-50);return 1}}
  return 0}
 function uret(){
  const s=G.s;if(s.kasa<1&&!s.tez)return 0;const h=s.sahip;
  const yog=s.raf.yogurt.length+s.yuva.filter(q=>q?.u==='yogurt').length,pey=s.raf.peynir.length+s.yuva.filter(q=>q?.u==='peynir').length,bos=s.yuva.includes(null);
  let ne=null;if(s.tez?.kap)ne=s.tez.kap;else if(s.raf.sut.length<2)ne='sut';else if(h.yogurt&&yog<5&&bos)ne='comlek';else if(h.kasar&&s.raf.kasar.length+s.yuva.filter(q=>q?.u==='kasar').length<3&&bos&&s.kasa>=4)ne='legen';else if(h.peynir&&pey<3&&bos)ne='kalip';else if(s.raf.sut.length<6)ne='sut';
  if(!ne||s.kasa<(ne==='sut'?1:ne==='comlek'?2:ne==='legen'?4:3)&&!s.tez)return 0;git('tezgah');
  if(ne==='sut'){let n=Math.min(4,s.kasa,8-s.raf.sut.length);while(n-->0){tezgahaKoy();dur(.1)}if(s.tez){const k=kapC(0),q=ev(`tahtaSise(0,${s.tez.sise.length})`);o.sur([k,[q[0]-20,q[1]-90],[570,q[1]-90]],.7);o.tik(L.bitti[0]+60,L.bitti[1]+20);dur(.3)}return 1}
  if(!s.tez)o.sur([kapC({comlek:1,kalip:2,legen:6}[ne]),[L.vx,L.vy-30]],.3);
  const need={comlek:2,kalip:3,legen:4}[ne];while(G.ekran==='oyun'&&s.tez&&s.tez.sut<need&&s.kasa)tezgahaKoy();if(!s.tez||s.tez.sut<need)return 0;
  const v=[L.vx,L.vy-52*L.vs];o.sur([kapC(ne==='comlek'?3:4),v],.4);if(ne!=='comlek')o.sur([kapC(5),v,[v[0]+40,v[1]],[v[0]-40,v[1]]],.6);
  let n=0;while(s.tez&&s.tez.karis<(ne==='legen'?1:.7)&&n++<14)o.sur([v,[v[0]+60,v[1]],[v[0]-60,v[1]],[v[0]+60,v[1]]],.6);o.tik(L.bitti[0]+60,L.bitti[1]+20);dur(.4);return 1}
 // keçi, koyun, tencere, fırın
 function pisir(){
  const s=G.s,c=ev('cinsi');if(!ev('mutfakVar()'))return 0;
  const j=s.inek.findIndex(q=>c(q.ir)&&(q.dol>=1||q.kal<=.001&&q.dol>=.24)&&s.cins[q.ir]<6);if(j>=0){const z=bol(j);o.tik(L.gx,L.by(z)-50);dur(.2);return 1}
  const f=s.mut.firin.some(q=>q&&q.t>=1)&&s.raf.sutlac.length<ev("rafMax('sutlac')");if(f){git('mutfak');o.tik(L.mFir[0],L.mRaf-40);dur(.3);return 1}
  const p=s.mut.pot,T=ev('TARIF');if(!p.sut){const u=ev('TARIFLER()').filter(u=>{const t=T[u],v=t.sut==='inek'?s.kasa-2:s.cins[t.sut];if(v<t.n)return 0;return u==='sutlac'?s.mut.firin.includes(null)&&s.raf.sutlac.length<3:u==='tulum'?s.mut.mahzen.includes(null)&&s.raf.tulum.length+s.mut.mahzen.filter(Boolean).length<4:s.raf[u].length<2&&!(u==='salep'&&s.hava==='sicak'||u==='dondurma'&&s.hava==='kar')})[0];if(!u)return 0;git('mutfak');if(s.mut.tar!==u){const k=ev('mTarK()').find(q=>q[1]===u)[0];o.tik(k[0]+40,k[1]+20);dur(.2)}}
  git('mutfak');const t=T[s.mut.tar],kk=i=>{const q=L.mKutu(i);return[q[0]+90,q[1]+40]},v=[296,ev('mPotAgiz()')+4];
  if(p.sut<t.n){if((t.sut==='inek'?s.kasa:s.cins[t.sut])<1)return 0;o.sur([kk(0),v],.3);return 1}if(p.kat<t.kat.length){o.sur([kk(p.kat+1),v],.3);return 1}
  const a=v[1];o.sur(t.is==='karis'?[[210,a],[380,a],[210,a],[380,a]]:[[296,a-90],[296,a+10],[296,a-90],[296,a+10]],.7);return 1}
 function sohbet(){const s=G.s,m=s.must.find(m=>m.soh!==undefined&&!m.sohB&&!m.cik&&m.gir>=1&&m.kal/m.sab>.3);if(!m||ops.tembel||G.gor!=='dukkan')return 0;const k=ev('sohK')(m);o.tik(k[0]+28,k[1]+24);if(G.sohbet){const q=ev('cevapK')(0);dur(.8);o.tik(q[0]+90,q[1]+28)}return 1}
 const sayfa=u=>{const i=ev('RAFLAR').findIndex(l=>l.includes(u));if(ev('ikiRaf()')&&G.rafS!==i){const k=ev('rafDug()');o.tik(k[0]+25,k[1]+40);dur(.15)}};
 function sat(){
  const s=G.s;const m=s.must.filter(m=>!m.cik&&m.gir>=1).sort((a,b)=>a.kal-b.kal);if(!m.length)return 0;
  for(const c of m)for(const q of c.s){if(q.ok)continue;const X=[166,428][c.yer],Yy=L.yw-90;
   if(!ev('KG')[q.u]&&s.raf[q.u].length){git('dukkan');sayfa(q.u);o.sur([[rx(q.u)[0],L.ry-25],[X,Yy]],.35);say.ver=(say.ver||0)+1;return 1}
   if(q.u==='ayran'&&s.yayik.tur!=='kay'&&(s.raf.yogurt.length||s.yayik.yog)){git('dukkan');if(G.mod!=='yayik'&&ev('kesVar()'))o.tik(L.mod[1][0]+30,L.mod[1][1]+20);const y=L.yayik;sayfa('yogurt');if(!s.yayik.yog)o.sur([[rx('yogurt')[0],L.ry-25],[y[0],y[1]-60*y[2]]],.3);for(const i of[0,1]){const z=ev(`suKutu(${i})`);o.sur([[z[0]+80,z[1]+20],[y[0],y[1]-60*y[2]]],.3)}let n=0;while(!s.raf.ayran.length&&n++<14)o.sur([[y[0],y[1]-110*y[2]],[y[0],y[1]-55*y[2]],[y[0],y[1]-110*y[2]],[y[0],y[1]-55*y[2]]],.5);dur(.3);return 1}
   if(ev('KG')[q.u]&&(s.raf[q.u].length||s.terazi?.u===q.u)){git('dukkan');if(G.mod!=='kes')o.tik(L.mod[0][0]+30,L.mod[0][1]+20);if(ev('kesU()')!==q.u){if(s.terazi){o.tik(L.tx,L.kefe[1]-5);dur(.2)}if(ev('kesU()')!==q.u)continue}let n=0;
    while((s.terazi?.kg||0)<q.kg*.88&&s.raf[q.u].length&&n++<4){const b=s.raf[q.u][0].kg,x=L.px+ev('kgX')(Math.max(0,b-(q.kg-(s.terazi?.kg||0))))+(ops.titrek?(Math.random()-.5)*16:0);o.sur([[x,L.py-60],[x,L.py+60]],.5);dur(.3)}
    if(s.terazi)o.sur([[L.tx,L.kefe[1]-5],[X,Yy]],.4);return 1}
   if(ev('yokMu')(c)&&(ev('ciz()'),c.yokK)&&c.kal/c.sab<.45){git('dukkan');if(c.yokK)o.tik(c.yokK[0]+40,c.yokK[1]+15);say.yok=(say.yok||0)+1;return 1}}
  return 0}
 function dagit(){const s=G.s;if(!s.sahip.araba||s.arabaGitti)return 0;for(let i=0;i<s.siparis.length;i++)for(const q of s.siparis[i].s)if(!q.ok&&(q.kg?s.raf[q.u].some(p=>p.kg>=q.kg-.02):s.raf[q.u].length)){git('dukkan');sayfa(q.u);const k=L.kk(i);o.sur([[rx(q.u)[0],L.ry-25],[k[0]+90,k[1]+50]],.35);return 1}
  if(s.siparis.every(q=>q.s.every(z=>z.ok))){git('dukkan');o.tik(L.yolla[0]+100,L.yolla[1]+30);dur(1);return 1}return 0}
 function yag(){const s=G.s,y=s.yayik;if(!s.sahip.tereyag||s.evre!=='satis')return 0;if(!y.yog&&(s.raf.kaymak.length<3||s.raf.tereyag.length>1||s.terazi))return 0;if(y.yog&&y.tur!=='kay')return 0;git('dukkan');sayfa('kaymak');if(G.mod!=='yayik')o.tik(L.mod[1][0]+30,L.mod[1][1]+20);const k=L.yayik,v=[k[0],k[1]-60*k[2]];
  if(!y.yog){for(let i=0;i<2;i++)o.sur([[rx('kaymak')[0],L.ry-25],v],.3);const z=ev('suKutu(1)');o.sur([[z[0]+80,z[1]+20],v],.3);return 1}
  if(y.kalip)o.sur([[k[0],k[1]-120*k[2]],[k[0],k[1]]],.4);else o.sur([[k[0],k[1]-110*k[2]],[k[0],k[1]-55*k[2]],[k[0],k[1]-110*k[2]],[k[0],k[1]-55*k[2]]],.5);return 1}
 const sepet=()=>{const q=G.s.ozelS,i=q?q.l.findIndex(z=>z.v<z.n&&ev('ozelVar')(z)&&(z.kg||G.s.raf[z.u].length>1)):-1;if(i<0||G.s.must.length>1)return 0;ev('ozelKoy')(i);G.panel=null;dur(.6);return 1};
 let bos=0,hava0='';const bas=G.sn;let gunBas=G.sn;
 while(G.s.gun<gun0+kac&&G.sn-bas<kac*600){
  if(G.panel==='teklif'){const b=ev('panelDugme()').kabul;say.teklif=(say.teklif||0)+1;o.tik(b[0]+60,b[1]+30);dur(.2);continue}
  if(G.ekran==='aksam'){dur(2.4);ev('ciz()');if(G.panel==='teklif')continue;if(G.s.ozelS&&ops.aksam!==0)for(const i of G.s.ozelS.l.keys())if(G.s.ozelS&&ev('ozelVar')(G.s.ozelS.l[i]||{u:'sut'}))ev('ozelKoy')(i);G.panel=null;ev('ciz()');const r=JSON.parse(JSON.stringify(G.s.ozet));rapor.push({gun:G.s.gun,para:G.s.para,sn:Math.round(G.sn-gunBas),...r,yok:say.yok||0,olay:say.sonOlay||''});say.yok=0;ops.aksam?.(o,G.s.gun);
   if(!ops.cimri)for(let n=0;n<3;n++){const k=(L.kart||[]).find(([k,q])=>ev('satinAlinir')(q)&&G.s.para>=q.bedel);if(!k&&L.kartOk){o.tik(L.kartOk[0]+20,L.kartOk[1]+20);ev('ciz()')}if(k){o.tik(k[0][0]+100,k[0][1]+60);dur(.3);ev('ciz()')}}
   if(!ops.cimri){for(let n=0;n<6;n++){const q=ev('YUK').filter(q=>ev('yukAcik')(q)&&G.s.para>=ev('yukBedel')(q)+(ops.birik||0)).sort((a,b)=>ev('yukBedel')(a)-ev('yukBedel')(b))[0];if(!q||ev('LISTE').some(z=>ev('satinAlinir')(z)&&z.bedel<ev('yukBedel')(q)*3))break;ev('yukselt')(q)}for(const q of ev('BASARI'))ev('odulAl')(q);ev('ciz()')}
   rapor.at(-1).hava=hava0;rapor.at(-1).urun=Object.keys(G.s.sahip).length;rapor.at(-1).yuk=Object.values(G.s.yuk).reduce((a,b)=>a+b,0);rapor.at(-1).bas=Object.keys(G.s.bas).length;
   o.tik(L.sabah[0]+100,L.sabah[1]+40);dur(.6);gunBas=G.sn;continue}
  if(G.panel==='olay'){dur(.8);const t=ev('panelDugme()').tamam;o.tik(t[0]+60,t[1]+30);say['olay_'+G.s.olay]=(say['olay_'+G.s.olay]||0)+1;continue}
  if(G.s.kacak){git('ahir');let n=0;while(G.s.kacak&&n++<12){const z=bol(G.s.kacak.i);o.tik(200,L.by(z)-90);dur(.15)}continue}
  const e=G.s.evre;say.sonOlay=G.s.olay;hava0=G.s.hava;let y=0;
  const k=G.s.kazan;if(k.sut>0&&!k.hazir&&k.kopuk>.6)y=sagKazan();
  if(!y&&e==='satis')y=sat();if(!y&&e==='sabah')y=dagit();if(!y&&e==='satis')y=sohbet()||sepet();if(!y&&!(G.s.must.some(m=>m.kal/m.sab<.4)))y=pisir();if(!y&&(G.s.must.length<2||G.s.yayik.tur==='kay'))y=yag();if(!y)y=uret();if(!y)y=sagKazan();
  if(!y&&e==='sabah'&&(G.s.gun===1&&G.s.raf.sut.length>=(ops.acSut??4))){git('dukkan');o.tik(L.ac[0]+100,L.ac[1]+30);y=1}
  dur(y?b_:.5);bos=y?0:bos+1;
 }
 return rapor};
