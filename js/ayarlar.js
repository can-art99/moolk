/* ============ AYARLAR: oyunun dengesi buradan değişir ============ */
const AD='Möölk'; // giriş ekranındaki isim
const AYAR={
 basPara:50,
 // süre (saniye). İlk günün sabahında saat işlemez.
 sabah:95,sabahAraba:125,satis:125,
 // ahır: bir güğüm dört şişe. gunluk: bir ineğin günde vereceği güğüm. cekis: elle sağarken bir güğümü dolduran çekiş
 gugum:{dolma:42,sise:4,gunluk:3,cekis:12},
 // kazan: kap şişe olarak. kopuk: hiç karıştırılmazsa taşma süresi
 kazan:{kap:8,isinma:8,kaynama:9,kopuk:6,sira:3},
 kasa:8,           // tezgâhtaki süt kasasının aldığı şişe
 yogurt:{sut:2,sure:36},peynir:{sut:3,kg:2},ayran:{bardak:3},
 // kaşar mayalanma rafında iki gün bekler. kaymak: kaynayan her dört şişeden bir tabak çıkar, yol: bir tabak için kepçenin gezeceği yol
 kasar:{sut:4,kg:2,gun:2},kaymak:{sise:4,yol:520},tereyag:{kaymak:2,kg:.5}, // bir tabak kaymaktan yarım kilo
 raf:{sut:8,yogurt:4,peynir:3,ayran:4,kaymak:4,tereyag:3,kasar:3},yuva:4,
 fiyat:{sut:20,yogurt:55,peynir:80,ayran:28,kaymak:50,tereyag:150,kasar:110}, // peynir, kaşar ve tereyağı kilo fiyatı
 // günlük olaylar. sik: müşteri aralığı çarpanı, ek: satışa eklenen saniye, sabir ve bahsis çarpanları
 olay:{gun:4,sans:.6,pazar:{sik:.62,ek:25,sabir:1.05,bahsis:1},yagmur:{sik:1.35,ek:0,sabir:1.3,bahsis:1.8},dugun:{sabir:125,kat:1.5},can:6},
 dagitimPrim:1.25, // toplu sipariş tam giderse
 yem:10,           // inek başına günlük
 ses:{muzik:.26}};
/* Gün sonunda alınabilecekler. gun: bu günün akşamında çıkar. */
const LISTE=[
 {id:'yogurt',ad:'Yoğurt',alt:'Çömlek ve maya',gun:1,bedel:120},
 {id:'inek2',ad:'Benekli',alt:'İkinci inek',gun:1,bedel:300,inek:'benek'},
 {id:'peynir',ad:'Beyaz peynir',alt:'Bugün mayala, yarın sat',gun:2,bedel:260},
 {id:'ayran',ad:'Ayran',alt:'Yayık, müşterinin önünde',gun:3,bedel:240,once:'yogurt'},
 {id:'araba',ad:'Süt arabası',alt:'Sabah siparişleri',gun:4,bedel:700},
 {id:'inek3',ad:'Karakız',alt:'Üçüncü inek',gun:5,bedel:900,inek:'kara',once:'inek2'},
 {id:'kaymak',ad:'Kaymak',alt:'Kaynayan sütün üstünden',gun:5,bedel:900},
 {id:'tereyag',ad:'Tereyağı',alt:'Kaymağı yayıkta döv',gun:7,bedel:2000,once:'kaymak'},
 {id:'kasar',ad:'Kaşar',alt:'Yoğur, iki gün beklet',gun:8,bedel:3000,once:'peynir'}];
// Tahtada kesilip kiloyla satılanlar
const KG={peynir:1,kasar:1,tereyag:1};
// Vitrindeki sıra
const SIRA=['sut','yogurt','peynir','kasar','tereyag','kaymak','ayran'];
const INEK_AD={sari:'Sarıkız',benek:'Benekli',kara:'Karakız'};
// Oyunun kendi sesleri. Sayı, sesin kaç ayrı hali olduğudur: art arda aynısı çalmaz.
const SES_HAL={tikla:2,fis:3,fisd:3,gugum:2,sise:3,kapak:2,comlek:2,tahta:2,kasa:1,dok:2,doldur:2,fokur:4,tas:1,karis:3,yay:3,kes:2,tuz:2,maya:1,kapi:2,para:2,bahsis:1,hazir:2,hediye:1,olmadi:2,kepenk:1,motor:1,gunsonu:1,tavuk:2,dugun:1};
const SES_TEK=['moosari','moobenek','mookara','horoz'];
// Döngüler dosyada iki ucundan .3 sn taşar, sn dönen kısmın süresidir.
const SES_DONGU={muzik:110.76923,gunduz:26,gece:12.45,yagmur:9};
const SES_DOSYA={};for(const k in SES_HAL)for(let i=1;i<=SES_HAL[k];i++)SES_DOSYA[k+i]='ses/'+k+i+'.mp3';for(const k of SES_TEK.concat(Object.keys(SES_DONGU)))SES_DOSYA[k]='ses/'+k+'.mp3';
const SES_DUZEY={tikla:.6,hazir:.7,bahsis:.8,maya:.7,kasa:.8,kepenk:.8,motor:.8,gunsonu:.85,hediye:.85,fis:.62,fisd:.62,gugum:.8,sise:.75,kapak:.75,dok:.75,doldur:.7,fokur:.16,tas:.8,karis:.55,yay:.5,tuz:.4,para:.7,kapi:.55,olmadi:.65,horoz:.4,tavuk:.24,moosari:.55,moobenek:.5,mookara:.5,buhar:.035,gunduz:.34,gece:.4,yagmur:.5};
