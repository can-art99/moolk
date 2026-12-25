/* ============ AYARLAR: oyunun dengesi buradan değişir ============ */
const AD='Möölk'; // giriş ekranındaki isim
const AYAR={
 basPara:50,
 // süre (saniye). İlk günün sabahında saat işlemez.
 sabah:95,sabahAraba:125,satis:125,
 // ahır: bir güğüm dört şişe. gunluk: bir ineğin günde vereceği güğüm. cekis: elle sağarken bir güğümü dolduran çekiş
 gugum:{sise:4,gunluk:3,cekis:12},
 // kopuk: hiç karıştırılmazsa taşma süresi
 kazan:{isinma:8,kaynama:9,kopuk:6,sira:3},
 yogurt:{sut:2},peynir:{sut:3,kg:2},ayran:{bardak:3},
 // kaşar mayalanma rafında iki gün bekler. kaymak: kaynayan her dört şişeden bir tabak çıkar, yol: bir tabak için kepçenin gezeceği yol
 kasar:{sut:4,kg:2,gun:2},kaymak:{sise:4,yol:520},tereyag:{kaymak:2,kg:.5}, // bir tabak kaymaktan yarım kilo
 yuva:4,
 fiyat:{sut:20,yogurt:55,peynir:80,ayran:28,kaymak:50,tereyag:150,kasar:110}, // peynir, kaşar ve tereyağı kilo fiyatı
 // günlük olaylar. sik: müşteri aralığı çarpanı, ek: satışa eklenen saniye, sabir ve bahsis çarpanları
 olay:{gun:4,sans:.6,pazar:{sik:.62,ek:25,sabir:1.05,bahsis:1},yagmur:{sik:1.35,ek:0,sabir:1.3,bahsis:1.8},dugun:{sabir:125,kat:1.5},can:6},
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
/* Yükseltmeler. deg: kademe 0, 1, 2 değerleri. bedel: birinci ve ikinci kademe. gun: bu günün akşamında çıkar. */
const YUK=[
 {id:'sagim',ad:'Sağım makinesi',alt:['Güğümler çok daha çabuk dolar','En hızlı ayar, neredeyse hiç bekletmez'],gun:3,bedel:[450,1800],deg:[42,28,18]},
 {id:'raf',ad:'Geniş vitrin',alt:['Vitrine her üründen daha çok sığar','Vitrinin iki katı yer'],gun:3,bedel:[500,2200],deg:[0,1,2]},
 {id:'kazan',ad:'Büyük kazan',alt:['Kazan ve süt kasası 12 şişe alır','Kazan ve süt kasası 16 şişe alır'],gun:4,bedel:[600,2400],deg:[8,12,16]},
 {id:'sira',ad:'Gölgelik',alt:['Gölgede bekleyen daha sabırlı olur','Çay da ikram edilir, kimse sıkılmaz'],gun:4,bedel:[500,2000],deg:[1,1.15,1.3]},
 {id:'dolap',ad:'Sıcak dolap',alt:['Yoğurt 24 saniyede tutar','Yoğurt 16 saniyede tutar'],gun:5,bedel:[550,2000],deg:[36,24,16],once:'yogurt'},
 {id:'yem',ad:'Bol yem',alt:['Her inek günde 4 güğüm süt verir','Her inek günde 5 güğüm süt verir'],gun:6,bedel:[900,3200],deg:[3,4,5]},
 {id:'yayik',ad:'Rahat yayık',alt:['Kolu üçte bir daha az çekersin','Kolu yarı yarıya az çekersin'],gun:6,bedel:[600,1800],deg:[1,.68,.48],once:'ayran'},
 {id:'araba',ad:'Süslü araba',alt:['Dağıtım biraz daha çok kazandırır','Dağıtım çok daha fazla kazandırır'],gun:6,bedel:[800,2800],deg:[1.25,1.4,1.6],once:'araba'}];
// Vitrinin kademelere göre aldığı
const RAF={sut:[8,12,16],yogurt:[4,6,8],peynir:[3,4,6],ayran:[4,7,10],kaymak:[4,6,8],tereyag:[3,4,6],kasar:[3,4,6]};
/* Başarımlar. say: sayaç adı ya da oyundan okunan değer. odul: defterden alınan para. */
const BASARI=[
 {id:'damla',ad:'İlk damla',alt:'Bir güğümü elinle doldur',say:'sag',hedef:1,odul:20},
 {id:'musteri1',ad:'Dükkân şenlendi',alt:'50 müşteriyi memnun gönder',say:'must',hedef:50,odul:100},
 {id:'sise',ad:'Kapak ustası',alt:'100 şişe süt sat',say:'s_sut',hedef:100,odul:150},
 {id:'guler1',ad:'Kimse küsmedi',alt:'Günü hiç müşteri kaçırmadan bitir',say:'guler',hedef:1,odul:100},
 {id:'suru',ad:'Sürü tamam',alt:'Üç ineğin olsun',say:s=>s.inek.length,hedef:3,odul:150},
 {id:'comlek',ad:'Çömlek çömlek',alt:'50 çömlek yoğurt sat',say:'s_yogurt',hedef:50,odul:200},
 {id:'yayik',ad:'Yayık kolu',alt:'30 bardak ayran yap',say:'ayran',hedef:30,odul:150},
 {id:'terazi',ad:'Gözü terazi',alt:'20 siparişi tam tart',say:'tam',hedef:20,odul:250},
 {id:'el',ad:'Elin alıştı',alt:'25 güğümü elinle doldur',say:'sag',hedef:25,odul:200},
 {id:'tasmaz',ad:'Taşırmadan',alt:'5 gün sütü hiç taşırma',say:'tasmaz',hedef:5,odul:200},
 {id:'kacak',ad:'Eve dön!',alt:'Kaçan ineği 3 kez geri çağır',say:'kacak',hedef:3,odul:200},
 {id:'yol',ad:'Yol açık',alt:'10 gün bütün kasaları dağıt',say:'yol',hedef:10,odul:300},
 {id:'halay',ad:'Halay başı',alt:'Düğün siparişini eksiksiz ver',say:'dugun',hedef:1,odul:250},
 {id:'kaymak',ad:'Kaymak gibi',alt:'25 tabak kaymak topla',say:'kaymak',hedef:25,odul:250},
 {id:'kalip',ad:'Çiçekli kalıp',alt:'10 tereyağını kalıba bas',say:'tereyag',hedef:10,odul:300},
 {id:'teker',ad:'Teker teker',alt:'10 kaşar yoğur',say:'kasar',hedef:10,odul:350},
 {id:'yedi',ad:'Yedi çeşit',alt:'Bütün ürünleri aç',say:s=>1+SIRA.filter(u=>s.sahip[u]).length,hedef:7,odul:500},
 {id:'guler7',ad:'Güler yüz',alt:'7 gün hiç müşteri kaçırma',say:'guler',hedef:7,odul:400},
 {id:'musteri2',ad:'Köyün sütçüsü',alt:'300 müşteriyi memnun gönder',say:'must',hedef:300,odul:600},
 {id:'ay',ad:'Bir ay oldu',alt:'30. güne ulaş',say:s=>s.gun,hedef:30,odul:750},
 {id:'usta',ad:'Her şeyin iyisi',alt:'Bütün yükseltmeleri tamamla',say:s=>YUK.reduce((a,q)=>a+(s.yuk[q.id]||0),0),hedef:16,odul:1000}];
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
