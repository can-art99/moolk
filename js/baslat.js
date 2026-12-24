/* ============ DÖNGÜ ============ */
// Çentik ve alt çizgi payı. Tarayıcıda sıfırdır, sayfa zaten güvenli alanda durur; uygulamada buradan okunur.
const pay=()=>{const p=getComputedStyle(document.getElementById('guvenli'));return[parseFloat(p.paddingTop)||0,parseFloat(p.paddingBottom)||0]};
let paySon='';
function boyut(){
 const iw=innerWidth||390,ih=innerHeight||844,[u,a]=pay();paySon=u+'/'+a+'/'+iw+'/'+ih;
 dpr=Math.min(3,devicePixelRatio||1);cv.width=Math.round(iw*dpr);cv.height=Math.round(ih*dpr);
 S=Math.min(iw/W,ih/880);H=cl(ih/S,880,1330);ox=(iw-W*S)/2;oy=Math.max(0,(ih-H*S)/2);if(oy<1)oy=0;
 UP=oy?0:u/S;AP=oy?0:a/S*.6;SK=Math.round(UP+62);AL=Math.round(H-AP-104);yerlesim();
 bg={};SPR={};kisiBuf={};for(const k in DOKU)delete DOKU[k];ciz();
}
let son=0,bak=0;G.adim=dt=>{G.sn+=dt;guncel(dt);sagimAdim(dt);yumusak(dt)};G.ciz=ciz;G.boyut=boyut;
function kare(t){
 if(++bak%30===0&&pay().concat(innerWidth,innerHeight).join('/')!==paySon)boyut();
 const dt=Math.min(.05,(t-son)/1000||0);son=t;G.adim(dt);ciz();requestAnimationFrame(kare);
}
let bz;addEventListener('resize',()=>{clearTimeout(bz);bz=setTimeout(boyut,80)});
addEventListener('pagehide',sakla);
document.addEventListener('visibilitychange',()=>{d=null;parmaklar.clear();
 if(document.hidden){if(G.ekran==='oyun'&&!G.panel)G.panel='mola';sakla();try{Ses.ac?.suspend()?.catch(()=>{})}catch(_){}}else if(Ses.acik)Ses.devam()});
Promise.race([Promise.all(['600','800'].map(w=>document.fonts.load(w+' 30px "Baloo 2"','Möölk süt dükkânı ğışçİ₺'))),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}).then(()=>{
 G.ekran='giris';if(G.devam)ekranAc(G.devam);boyut();requestAnimationFrame(kare);
});
