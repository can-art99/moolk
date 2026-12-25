/* ============ SES ============
   Bütün sesler Möölk'e özel, ses/ klasöründe. Kaynakları ses/KAYNAK.txt içinde. Yalnız kazanın buharı kodla üretilir. */
/* Titreşim: her işin sesiyle birlikte gelir, ses kapalıyken de çalışır. iPhone'da uygulamanın dokunuş motoru,
   Android tarayıcısında navigator.vibrate kullanılır. */
const TITRE={tikla:'secim',fis:'hafif',fisd:'hafif',gugum:'orta',sise:'hafif',kapak:'orta',comlek:'orta',tahta:'orta',kasa:'orta',dok:'hafif',doldur:'hafif',maya:'hafif',yay:'hafif',kes:'sert',para:'hafif',kapi:'hafif',kepenk:'sert',motor:'orta',
 tas:'uyari',olmadi:'hata',hazir:'tamam',bahsis:'tamam',hediye:'tamam',gunsonu:'tamam',dugun:'tamam'};
const Titret={son:-1,buyuk:-1,sn:{hafif:8,secim:6,orta:14,sert:24,tamam:[12,50,18],uyari:[20,60,20],hata:[16,40,16]},
 kopru:()=>window.webkit?.messageHandlers?.titret,
 var(){return !!this.kopru()||typeof navigator!=='undefined'&&!!navigator.vibrate&&window.matchMedia?.('(pointer:coarse)')?.matches},
 ses(k,gec){const t=TITRE[k];if(t&&!gec)this.ver(t)},
 // Aynı anda gelen küçükler büyüğün arkasında kalır, motor boğulmaz.
 ver(t){if(!G.ayar.titre)return;const n=Date.now(),b=Array.isArray(this.sn[t]);if(b?n-this.buyuk<180:n-this.son<70||n-this.buyuk<120)return;if(b)this.buyuk=n;this.son=n;try{const p=this.kopru();if(p)p.postMessage(t);else if(this.var())navigator.vibrate(this.sn[t])}catch(h){}}};
const Ses={ac:null,acik:true,buf:{},son:{},hal:{},kat:null,
 // Ses açılamasa da oyun ve dokunma devam etmeli.
 devreDisi(h){const e=this.ac;this.ac=null;this.m=null;this.kat=null;this.acik=false;try{e?.close?.()?.catch(()=>{})}catch(_){}console.warn('Ses devre dışı kaldı',h)},
 devam(){const a=this.ac;if(!a||a.state==='running')return;
  try{a.resume()?.catch(()=>{});const b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0)}catch(h){this.devreDisi(h)}},
 basla(){if(!this.acik)return;if(this.ac){this.devam();return}try{this.kur()}catch(h){this.devreDisi(h)}},
 kur(){
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  const a=this.ac=new A();this.devam();if(!this.ac)return;
  this.m=a.createGain();this.m.gain.value=G.ayar.ses?.9:0;this.mz=a.createGain();this.mz.gain.value=G.ayar.muzik?AYAR.ses.muzik:0;
  const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=7500;lp.Q.value=.3;
  const co=a.createDynamicsCompressor();this.m.connect(lp);this.mz.connect(lp);lp.connect(co);co.connect(a.destination);
  const nb=this.nb=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  // buhar: süzülmüş ince hışırtı, kazan ısınırken duyulur
  this.buhar=a.createGain();this.buhar.gain.value=0;this.buhar.connect(this.m);{const s=a.createBufferSource(),f=a.createBiquadFilter(),f2=a.createBiquadFilter();s.buffer=nb;s.loop=true;f.type='bandpass';f.frequency.value=2300;f.Q.value=.5;f2.type='lowpass';f2.frequency.value=3400;s.connect(f);f.connect(f2);f2.connect(this.buhar);s.start()}
  this.kat={};this.sonOrtam=null;for(const k in SES_DONGU){const q=this.kat[k]=a.createGain();q.gain.value=k==='muzik'?1:0;q.connect(k==='muzik'?this.mz:this.m)}
  for(const k in SES_DOSYA)fetch(SES_DOSYA[k]).then(r=>r.arrayBuffer()).then(b=>new Promise((t,h)=>{const s=a.decodeAudioData(b,t,h);s?.then?.(t,h)})).then(b=>{this.buf[k]=b;if(SES_DONGU[k])this.dongu(k,b)}).catch(()=>console.warn('Ses yüklenemedi: '+k));
 },
 dongu(k,b){const s=this.ac.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=.1;s.loopEnd=.1+SES_DONGU[k];s.connect(this.kat[k]);s.start(0,.1)},
 buharSesi(v){if(this.buhar)try{this.buhar.gain.setTargetAtTime(v*SES_DUZEY.buhar,this.ac.currentTime,.3)}catch(_){}},
 cal(k,ara=0,hiz=1,gec=0){Titret.ses(k,gec);if(!this.ac||!this.acik||!G.ayar.ses)return;try{const t=this.ac.currentTime;if(ara&&t-(this.son[k]??-9)<ara)return;this.son[k]=t;this.efekt(k,hiz,gec)}catch(h){this.devreDisi(h)}},
 // hiz: 1 dosyadaki gibi, büyüdükçe tiz. gec: saniye sonra
 efekt(k,hiz=1,gec=0){
  const n=SES_HAL[k];let i='';if(n){i=1+Math.floor(Math.random()*n);if(n>1&&i===this.hal[k])i=i%n+1;this.hal[k]=i}
  const b=this.buf[k+i];if(!b)return;const a=this.ac,s=a.createBufferSource(),q=a.createGain();
  q.gain.value=SES_DUZEY[k]??1;s.buffer=b;s.playbackRate.value=hiz*(n?rnd(.97,1.03):rnd(.985,1.015));s.connect(q);q.connect(this.m);s.start(a.currentTime+gec)},
 // Her ineğin kendi sesi var. ir verilmezse ahırdakilerden biri böğürür.
 moo(ir,ara=0,gec=0){this.cal('moo'+(ir||pick(G.s.inek).ir),ara,1,gec)},
 // Köyün sesi: gündüz kuş, uzak çan ve tavuk, akşam cırcır böceği. Akşam ezgi geri çekilir.
 ortam(){
  if(!this.kat)return;const o=G.ekran,p=G.panel?.4:1,gece=o==='aksam'?1:0,e=o==='aksam'?.55:1;let gun=o==='giris'?.8:o==='oyun'?({ahir:1,sagim:.9,dukkan:.55}[G.gor]??.25)*p:0;
  const yag=o==='oyun'&&G.s.olay==='yagmur'?({dukkan:.8,ahir:1,sagim:1}[G.gor]??.6)*p:0;if(yag)gun*=.25;
  if(this.sonOrtam===gun+'/'+gece+'/'+yag)return;this.sonOrtam=gun+'/'+gece+'/'+yag;const t=this.ac.currentTime;
  this.kat.gunduz.gain.setTargetAtTime(gun*SES_DUZEY.gunduz,t,.6);this.kat.gece.gain.setTargetAtTime(gece*SES_DUZEY.gece,t,.9);this.kat.yagmur.gain.setTargetAtTime(yag*SES_DUZEY.yagmur,t,.8);this.kat.muzik.gain.setTargetAtTime(e,t,.7)},
 duzey(){if(!this.m)return;const t=this.ac.currentTime;try{this.m.gain.setTargetAtTime(G.ayar.ses?.9:0,t,.05);this.mz.gain.setTargetAtTime(G.ayar.muzik?AYAR.ses.muzik:0,t,.05)}catch(h){this.devreDisi(h)}}
};
// iPhone ses kilidini parmak kalkınca açar, basınca değil. İkisinde de denenir.
for(const o of['touchend','click','keydown'])addEventListener(o,()=>Ses.basla(),{capture:true,passive:true});
