// Uygulama ikonunu oyunun kendi çizimiyle üretir: node ikon.js Icon.png
const {ac}=require('./oyun'),fs=require('fs');(async()=>{const o=await ac({});o.kare();
 const c=o.ev("(()=>{const c=document.createElement('canvas');c.width=c.height=1024;const e=g,q=olc;g=c.getContext('2d');g.scale(2.56,2.56);olc=2.56;logoIkon();g=e;olc=q;return c})()");fs.writeFileSync(process.argv[2],c.toBuffer('image/png'))})()
