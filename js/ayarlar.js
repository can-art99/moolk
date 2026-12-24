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
 raf:{sut:8,yogurt:4,peynir:3,ayran:4},yuva:4,
 fiyat:{sut:20,yogurt:55,peynir:80,ayran:28}, // peynir kilo fiyatı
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
 {id:'inek3',ad:'Karakız',alt:'Üçüncü inek',gun:5,bedel:900,inek:'kara',once:'inek2'}];
const INEK_AD={sari:'Sarıkız',benek:'Benekli',kara:'Karakız'};
const SES_DOSYA={};for(const k of['tikla','para','kapi','olmadi','hazir','bahsis','gunsonu','tahta','susam','firca','hediye','kepenk','muzik'])SES_DOSYA[k]='ses/'+k+'.mp3';
const SES_DUZEY={susam:.45,firca:.5,tikla:.7,buhar:.045,tahta:.8,para:.8,kapi:.7,olmadi:.6,kepenk:.7};
