/* ============ SES ============
   Dosyalı sesler Taş Fırın'dan. Süt, buhar, kazan, bıçak ve inek sesleri kodla üretilir. */
const Ses={ac:null,acik:true,buf:{},son:{},
 // Ses açılamasa da oyun ve dokunma devam etmeli.
 devreDisi(h){const e=this.ac;this.ac=null;this.m=null;this.acik=false;try{e?.close?.()?.catch(()=>{})}catch(_){}console.warn('Ses devre dışı kaldı',h)},
 devam(){const a=this.ac;if(!a||a.state==='running')return;
  try{a.resume()?.catch(()=>{});const b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0)}catch(h){this.devreDisi(h)}},
 basla(){if(!this.acik)return;if(this.ac){this.devam();return}try{this.kur()}catch(h){this.devreDisi(h)}},
 kur(){
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  const a=this.ac=new A();this.devam();if(!this.ac)return;
  this.m=a.createGain();this.m.gain.value=G.ayar.ses?.9:0;this.mz=a.createGain();this.mz.gain.value=G.ayar.muzik?AYAR.ses.muzik:0;
  const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=4600;lp.Q.value=.3;
  const co=a.createDynamicsCompressor();this.m.connect(lp);this.mz.connect(lp);lp.connect(co);co.connect(a.destination);
  const nb=this.nb=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  // buhar: süzülmüş ince hışırtı, kazan ısınırken duyulur
  this.buhar=a.createGain();this.buhar.gain.value=0;this.buhar.connect(this.m);{const s=a.createBufferSource(),f=a.createBiquadFilter(),f2=a.createBiquadFilter();s.buffer=nb;s.loop=true;f.type='bandpass';f.frequency.value=2300;f.Q.value=.5;f2.type='lowpass';f2.frequency.value=3400;s.connect(f);f.connect(f2);f2.connect(this.buhar);s.start()}
  for(const k in SES_DOSYA)fetch(SES_DOSYA[k]).then(r=>r.arrayBuffer()).then(b=>new Promise((t,h)=>{const s=a.decodeAudioData(b,t,h);s?.then?.(t,h)})).then(b=>{this.buf[k]=b;if(k==='muzik')this.dongu(k,b)}).catch(()=>console.warn('Ses yüklenemedi: '+k));
 },
 dongu(k,b){const s=this.ac.createBufferSource();s.buffer=b;s.loop=true;s.connect(this.mz);s.start()},
 ton(f,dur,v,kay=1,gec=0,tip='sine'){const a=this.ac,t=a.currentTime+gec,o=a.createOscillator(),q=a.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*kay,t+dur);
  q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(v,t+.012);q.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(q);q.connect(this.m);o.start(t);o.stop(t+dur+.02)},
 gur(dur,frek,v,tip='lowpass',at=.03,gec=0,Q=.6){const a=this.ac,t=a.currentTime+gec,s=a.createBufferSource(),f=a.createBiquadFilter(),q=a.createGain();s.buffer=this.nb;f.type=tip;f.frequency.value=frek;f.Q.value=Q;
  q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(v,t+at);q.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(q);q.connect(this.m);s.start(t,Math.random());s.stop(t+dur+.02)},
 buharSesi(v){if(this.buhar)try{this.buhar.gain.setTargetAtTime(v*SES_DUZEY.buhar,this.ac.currentTime,.3)}catch(_){}},
 cal(k,ara=0){if(!this.ac||!this.acik||!G.ayar.ses)return;try{const t=this.ac.currentTime;if(ara&&t-(this.son[k]??-9)<ara)return;this.son[k]=t;this.efekt(k)}catch(h){this.devreDisi(h)}},
 efekt(k){
  if(this.buf[k]){const s=this.ac.createBufferSource(),q=this.ac.createGain();q.gain.value=SES_DUZEY[k]??1;s.buffer=this.buf[k];s.playbackRate.value=k==='susam'||k==='tahta'?rnd(.94,1.06):1;s.connect(q);q.connect(this.m);s.start();return}
  const r=rnd(.94,1.06);
  ({fis:()=>{this.gur(.2,1500*r,.13,'bandpass',.03,0,.9);this.ton(520*r,.12,.03,.7,.05)},
    dok:()=>{this.gur(.5,900*r,.12,'bandpass',.08,0,.8);for(let i=0;i<4;i++)this.ton(rnd(300,460)+i*40,.09,.035,1.25,.04+i*.1)},
    doldur:()=>{this.gur(.28,1100*r,.08,'bandpass',.05,0,.9);this.ton(330*r,.24,.05,1.9)},
    fokur:()=>this.ton(rnd(150,260),.09,.05,1.5),
    tas:()=>{this.gur(.9,2600,.12,'bandpass',.04,0,.5);this.gur(.5,500,.12)},
    kes:()=>{this.gur(.16,1700*r,.06,'bandpass',.04);this.ton(170*r,.14,.14,.6,.1)},
    karis:()=>this.gur(.22,480*r,.1,'lowpass',.08),
    yay:()=>{this.gur(.2,360*r,.2,'lowpass',.06);this.ton(140*r,.12,.07,.75)},
    kapak:()=>{this.ton(620*r,.07,.1,.7);this.gur(.05,1500,.05,'bandpass',.004)},
    motor:()=>{for(let i=0;i<16;i++)this.ton(72+i*2.2,.11,.12,.8,i*.09,'triangle');this.ton(520,.16,.05,1,.05);this.ton(520,.2,.05,1,.28)},
    moo:()=>{const a=this.ac,t=a.currentTime,o=a.createOscillator(),f=a.createBiquadFilter(),q=a.createGain();o.type='sawtooth';o.frequency.setValueAtTime(118*r,t);o.frequency.linearRampToValueAtTime(150*r,t+.3);o.frequency.linearRampToValueAtTime(104*r,t+1.05);f.type='lowpass';f.frequency.setValueAtTime(260,t);f.frequency.linearRampToValueAtTime(620,t+.35);f.frequency.linearRampToValueAtTime(240,t+1.05);q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(.075,t+.12);q.gain.linearRampToValueAtTime(.06,t+.7);q.gain.linearRampToValueAtTime(0,t+1.1);o.connect(f);f.connect(q);q.connect(this.m);o.start(t);o.stop(t+1.15)},
    // dosyası henüz inmemiş sesler için kısa yedek
    para:()=>[659,880,1046].forEach((f,i)=>this.ton(f,.4,.07,1,i*.075)),tikla:()=>this.ton(390*r,.11,.13,.72),tahta:()=>{this.ton(190*r,.13,.2,.62);this.gur(.08,620,.13,'lowpass',.005)},
    kapi:()=>{this.ton(698,.6,.045);this.ton(880,.8,.035,1,.14)},hazir:()=>{this.ton(523,.7,.07);this.ton(784,.9,.05,1,.12)},olmadi:()=>{this.ton(262,.24,.09,.86);this.ton(208,.34,.09,.88,.14)}
  })[k]?.()},
 duzey(){if(!this.m)return;const t=this.ac.currentTime;try{this.m.gain.setTargetAtTime(G.ayar.ses?.9:0,t,.05);this.mz.gain.setTargetAtTime(G.ayar.muzik?AYAR.ses.muzik:0,t,.05)}catch(h){this.devreDisi(h)}}
};
// iPhone ses kilidini parmak kalkınca açar, basınca değil. İkisinde de denenir.
for(const o of['touchend','click','keydown'])addEventListener(o,()=>Ses.basla(),{capture:true,passive:true});
