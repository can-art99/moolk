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
 kasar:{sut:4,kg:2,gun:2},tulum:{kg:2,gun:3},lor:2, // lor: bir kalıp peynirin suyundan çıkan kâse
 kaymak:{sise:4,yol:520},tereyag:{kaymak:2,kg:.5}, // bir tabak kaymaktan yarım kilo
 /* Tempo. rahat: müşteri yavaş yavaş sıkılır, seyrek gelir, gün o kadar uzar, listeler kısa kalır. Ayarlardan kapatılır. */
 tempo:{rahat:{sabir:.55,sik:1.25,sure:1.25,liste:2,kopuk:.7,yanma:.5},hizli:{sabir:1,sik:1,sure:1,liste:3,kopuk:1,yanma:1}},
 fiyat:{sut:20,yogurt:55,peynir:80,ayran:28,kaymak:50,tereyag:150,kasar:110,lor:30,tulum:170,sutlac:58,dondurma:62,salep:44}, // peynir, kaşar, tulum ve tereyağı kilo fiyatı
 // satılan her ürünün malzemesi: şişe, maya, şeker, pirinç. Akşam hesaptan düşer.
 malzeme:{sut:4,yogurt:9,peynir:14,ayran:5,kaymak:7,tereyag:22,kasar:18,lor:4,tulum:30,sutlac:13,dondurma:14,salep:10},
 gozde:1.25,       // günün gözdesi bu kadar pahalıya gider
 dost:[5,12],hediye:[80,250], // kaçıncı memnun gelişte dost olur, ne getirir
 cins:12,           // mutfakta duran keçi ve koyun sütü, şişe olarak
 firin:{pisme:22,yanma:26},mahzen:3,
 // günlük olaylar. sik: müşteri aralığı çarpanı, ek: satışa eklenen saniye, sabir ve bahsis çarpanları
 olay:{gun:4,sans:.55,pazar:{sik:.62,ek:25,sabir:1.05,bahsis:1},dugun:{sabir:125,kat:1.5},kafile:{sik:.75,ek:15,sabir:1.1,bahsis:2.2},denetim:{sabir:110,odul:250,ceza:120},kesinti:{sagim:.35,dolap:.5},can:6},
 ozel:{gun:5,sans:.5,kat:1.55},
 yem:{sari:22,benek:22,kara:22,keci:18,koyun:18,manda:45}, // günlük
 ses:{muzik:.26}};
/* Gün sonunda alınabilecekler. gun: bu günün akşamında çıkar. */
const LISTE=[
 {id:'yogurt',ad:'Yoğurt',alt:'Çömlek ve maya',gun:1,bedel:120},
 {id:'inek2',ad:'Benekli',alt:'İkinci inek',gun:1,bedel:320,inek:'benek'},
 {id:'peynir',ad:'Beyaz peynir',alt:'Bugün mayala, yarın sat',gun:2,bedel:280},
 {id:'ayran',ad:'Ayran',alt:'Yayık, müşterinin önünde',gun:3,bedel:260,once:'yogurt'},
 {id:'lor',ad:'Lor',alt:'Peynir suyundan bedava çıkar',gun:4,bedel:350,once:'peynir'},
 {id:'araba',ad:'Süt arabası',alt:'Sabah siparişleri',gun:4,bedel:750},
 {id:'inek3',ad:'Karakız',alt:'Üçüncü inek',gun:5,bedel:1000,inek:'kara',once:'inek2'},
 {id:'kaymak',ad:'Kaymak',alt:'Kaynayan sütün üstünden',gun:5,bedel:1100},
 {id:'sutlac',ad:'Sütlaç',alt:'Mutfağı ve taş fırını açar',gun:6,bedel:1500},
 {id:'tereyag',ad:'Tereyağı',alt:'Kaymağı yayıkta döv',gun:7,bedel:2200,once:'kaymak'},
 {id:'kasar',ad:'Kaşar',alt:'Yoğur, iki gün beklet',gun:8,bedel:3000,once:'peynir'},
 {id:'keci',ad:'Boncuk',alt:'Keçi, sütünden dondurma',gun:9,bedel:2800,inek:'keci'},
 {id:'dondurma',ad:'Dondurma',alt:'Keçi sütünden, döve döve',gun:9,bedel:2400,once:'keci'},
 {id:'salep',ad:'Salep',alt:'Soğuk günlerin gözdesi',gun:10,bedel:2000,once:'sutlac'},
 {id:'koyun',ad:'Pamuk',alt:'Koyun, sütünden tulum',gun:12,bedel:4500,inek:'koyun'},
 {id:'tulum',ad:'Tulum peyniri',alt:'Tuluma bas, üç gün beklet',gun:12,bedel:3800,once:'koyun'},
 {id:'manda',ad:'Dumanlı',alt:'Manda, kaymağı iki kat',gun:15,bedel:9000,inek:'manda'}];
/* Yükseltmeler. deg: kademe 0, 1, 2 değerleri. bedel: birinci ve ikinci kademe. gun: bu günün akşamında çıkar. */
const YUK=[
 {id:'sagim',ad:'Sağım makinesi',alt:['Güğümler çok daha çabuk dolar','Daha hızlı ayar, az bekletir','En hızlı ayar, neredeyse hiç bekletmez'],gun:3,bedel:[450,1800,6000],deg:[42,28,18,11]},
 {id:'raf',ad:'Geniş vitrin',alt:['Vitrine her üründen daha çok sığar','Vitrin iyice genişler','Vitrinin en büyüğü'],gun:3,bedel:[500,2200,6500],deg:[0,1,2,3]},
 {id:'kazan',ad:'Büyük kazan',alt:['Kazan 12 şişe alır, kasa da büyür','Kazan 16 şişe alır, kasa da büyür','Kazan 20 şişe alır, kasa da büyür'],gun:3,bedel:[600,2400,7000],deg:[8,12,16,20]},
 {id:'tezgah',ad:'Uzun tezgâh',alt:['Mayalanma rafına 5 kap sığar','Mayalanma rafına 6 kap sığar','Bir kap yapınca eşi de hazır olur'],gun:4,bedel:[550,2000,5500],deg:[4,5,6,6],once:'yogurt'},
 {id:'cirak',ad:'Çırak Hasan',alt:['Kazanı o karıştırır, süt taşmaz','Şişeleri de doldurup rafa dizer','Güğümleri de kazana o taşır'],gun:5,bedel:[1400,5000,11000],deg:[0,1,2,3]},
 {id:'sira',ad:'Gölgelik',alt:['Gölgede bekleyen daha sabırlı olur','Çay da ikram edilir, kimse sıkılmaz','Oturacak yer de var, bekleyen keyifli'],gun:4,bedel:[500,2000,5500],deg:[1,1.15,1.3,1.5]},
 {id:'dolap',ad:'Sıcak dolap',alt:['Yoğurt 24 saniyede tutar','Yoğurt 16 saniyede tutar','Yoğurt 10 saniyede tutar'],gun:5,bedel:[550,2000,5000],deg:[36,24,16,10],once:'yogurt'},
 {id:'yem',ad:'Bol yem',alt:['Her hayvan günde 4 güğüm süt verir','Her hayvan günde 5 güğüm süt verir','Her hayvan günde 6 güğüm süt verir'],gun:6,bedel:[900,3200,8500],deg:[3,4,5,6]},
 {id:'yayik',ad:'Rahat yayık',alt:['Kolu üçte bir daha az çekersin','Kolu yarı yarıya az çekersin','Birkaç çekişte olur'],gun:6,bedel:[600,1800,4500],deg:[1,.68,.48,.32],once:'ayran'},
 {id:'araba',ad:'Süslü araba',alt:['Dağıtım biraz daha çok kazandırır','Dağıtım çok daha fazla kazandırır','Dağıtım en iyi fiyata gider'],gun:6,bedel:[800,2800,7500],deg:[1.25,1.4,1.6,1.85],once:'araba'},
 {id:'tabela',ad:'Yol tabelası',alt:['Gün uzar, birkaç müşteri daha gelir','Yoldan geçen de uğrar, gün uzar','Çevre köylerden gelirler, gün uzar'],gun:7,bedel:[1200,4000,9500],deg:[0,16,32,50]},
 {id:'ocak',ad:'Büyük tencere',alt:['Mutfakta her pişirişte bir tabak fazla','Mutfakta her pişirişte iki tabak fazla','Mutfakta her pişirişte üç tabak fazla'],gun:8,bedel:[1500,4500,9000],deg:[0,1,2,3],once:'sutlac'},
 {id:'buz',ad:'Buz dolabı',alt:['Ayran ve salep ertesi güne kalır'],gun:9,bedel:[2500],deg:[0,1],once:'ayran'}];
// Vitrinin kademelere göre aldığı
const RAF={sut:[10,14,18,24],yogurt:[5,7,9,12],peynir:[4,6,8,10],ayran:[5,8,11,14],kaymak:[5,7,9,12],tereyag:[4,6,8,10],kasar:[4,6,8,10],lor:[5,7,9,12],tulum:[4,6,8,10],sutlac:[6,9,12,15],dondurma:[6,9,12,15],salep:[6,9,12,15]};
/* Mutfak tarifleri. sut: hangi süt, n: kaç şişe, kat: sırayla konanlar, is: elin yapacağı iş, yol: ne kadar */
const TARIF={
 sutlac:{ad:'Sütlaç',sut:'inek',n:2,kat:['pirinc','seker'],is:'karis',yol:1900,cik:3},
 salep:{ad:'Salep',sut:'inek',n:1,kat:['salepT','tarcin'],is:'karis',yol:1500,cik:3},
 dondurma:{ad:'Dondurma',sut:'keci',n:2,kat:['seker','salepT'],is:'dov',yol:1700,cik:4},
 tulum:{ad:'Tulum',sut:'koyun',n:4,kat:['peynirM','tuz'],is:'bas',yol:800,cik:1}};
/* ---- hava ve mevsim ----
   Mevsim yedi günde bir değişir. ist: o havada daha çok istenenler. sik: müşteri aralığı çarpanı */
const MEVSIM=[{ad:'İlkbahar',hava:{acik:5,yagmur:3,ruzgar:2}},{ad:'Yaz',hava:{acik:3,sicak:6,ruzgar:1}},{ad:'Sonbahar',hava:{acik:3,yagmur:4,ruzgar:3}},{ad:'Kış',hava:{acik:2,kar:6,ruzgar:2}}];
const HAVA={
 acik:{ad:'Hava açık',kisa:'',alt:'Güzel bir gün.',yarin:'Yarın hava açık.',sik:1,sabir:1,bahsis:1,ist:{}},
 sicak:{ad:'Hava çok sıcak',kisa:'sıcak gün',alt:'Herkes serinlemek istiyor.',yarin:'Yarın çok sıcak, serin şeyler gider.',sik:.95,sabir:.9,bahsis:1,ist:{dondurma:3.4,ayran:2.6,salep:.1,sutlac:.7}},
 ruzgar:{ad:'Rüzgâr esiyor',kisa:'rüzgârlı gün',alt:'Kimse kapıda uzun beklemez.',yarin:'Yarın rüzgâr var, elini çabuk tut.',sik:1,sabir:.85,bahsis:1.25,ist:{salep:1.6,yogurt:1.3}},
 yagmur:{ad:'Yağmur yağıyor',kisa:'yağmurlu gün',alt:'Gelen az, bahşiş bol olur.',yarin:'Bulutlar toplanıyor, yarın yağmur var.',sik:1.3,sabir:1.3,bahsis:1.8,ist:{salep:2,sutlac:1.8,dondurma:.4}},
 kar:{ad:'Kar yağıyor',kisa:'karlı gün',alt:'Sıcak bir şey içen gülümser.',yarin:'Yarın kar yağacak, salep hazırla.',sik:1.15,sabir:1.15,bahsis:1.5,ist:{salep:3.6,sutlac:2.2,sut:1.5,dondurma:.15,ayran:.4}}};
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
 {id:'yedi',ad:'Yedi çeşit',alt:'Yedi ürünü vitrine koy',say:s=>1+SIRA.filter(u=>s.sahip[u]).length,hedef:7,odul:500},
 {id:'guler7',ad:'Güler yüz',alt:'7 gün hiç müşteri kaçırma',say:'guler',hedef:7,odul:400},
 {id:'musteri2',ad:'Köyün sütçüsü',alt:'300 müşteriyi memnun gönder',say:'must',hedef:300,odul:600},
 {id:'ay',ad:'Bir ay oldu',alt:'30. güne ulaş',say:s=>s.gun,hedef:30,odul:750},
 {id:'sohbet',ad:'Tatlı dil',alt:'Müşterilerle 15 kez sohbet et',say:'sohbet',hedef:15,odul:300},
 {id:'dost',ad:'Kapı komşusu',alt:'5 müşteriyle dost ol',say:'dost',hedef:5,odul:400},
 {id:'ozel',ad:'Söz senettir',alt:'3 özel siparişi yetiştir',say:'ozel',hedef:3,odul:500},
 {id:'denetim',ad:'Tertemiz dükkân',alt:'Denetimi sorunsuz geç',say:'denetim',hedef:1,odul:300},
 {id:'sutlac',ad:'Üstü kızarmış',alt:'30 kâse sütlaç pişir',say:'sutlac',hedef:30,odul:350},
 {id:'dondurma',ad:'Döve döve',alt:'40 külah dondurma yap',say:'dondurma',hedef:40,odul:400},
 {id:'mevsim',ad:'Dört mevsim',alt:'Bir yılı tamamla',say:s=>Math.floor((s.gun-1)/7),hedef:4,odul:600},
 {id:'hayvan',ad:'Nuh\'un ağılı',alt:'Altı hayvanın da olsun',say:s=>s.inek.length,hedef:6,odul:800},
 {id:'cesit',ad:'Tam vitrin',alt:'On iki ürünün hepsini aç',say:s=>1+SIRA.filter(u=>s.sahip[u]).length,hedef:12,odul:1200},
 {id:'usta',ad:'Her şeyin iyisi',alt:'Bütün yükseltmeleri tamamla',say:s=>YUK.reduce((a,q)=>a+(s.yuk[q.id]||0),0),hedef:YUK.reduce((a,q)=>a+q.bedel.length,0),odul:3000}];
// Tahtada kesilip kiloyla satılanlar
const KG={peynir:1,kasar:1,tereyag:1,tulum:1};
// Vitrindeki sıra
const RAFLAR=[['sut','yogurt','peynir','kasar','tereyag','kaymak','ayran'],['lor','tulum','sutlac','dondurma','salep']],SIRA=RAFLAR.flat();
const INEK_AD={sari:'Sarıkız',benek:'Benekli',kara:'Karakız',keci:'Boncuk',koyun:'Pamuk',manda:'Dumanlı'};
// Ahırın iki bölümü. Keçi ve koyun sütü kazana değil mutfağa gider.
const AHIR=[['sari','benek','kara'],['keci','koyun','manda']],CINS={keci:'Keçi sütü',koyun:'Koyun sütü'};
// Oyunun kendi sesleri. Sayı, sesin kaç ayrı hali olduğudur: art arda aynısı çalmaz.
const SES_HAL={tikla:2,fis:3,fisd:3,gugum:2,sise:3,kapak:2,comlek:2,tahta:2,kasa:1,dok:2,doldur:2,fokur:4,tas:1,karis:3,yay:3,kes:2,tuz:2,maya:1,kapi:2,para:2,bahsis:1,hazir:2,hediye:1,olmadi:2,kepenk:1,motor:1,gunsonu:1,tavuk:2,dugun:1,adim:3,karda:2,firin:1,buz:1,gok:1};
const SES_TEK=['moosari','moobenek','mookara','mookeci','mookoyun','moomanda','horoz'];
// Döngüler dosyada iki ucundan .3 sn taşar, sn dönen kısmın süresidir.
const SES_DONGU={muzik:110.76923,gunduz:26,gece:12.45,yagmur:9,kaynar:3.8,ruzgar:4.2,ates:4.2};
const SES_DOSYA={};for(const k in SES_HAL)for(let i=1;i<=SES_HAL[k];i++)SES_DOSYA[k+i]='ses/'+k+i+'.mp3';for(const k of SES_TEK.concat(Object.keys(SES_DONGU)))SES_DOSYA[k]='ses/'+k+'.mp3';
const SES_DUZEY={tikla:.7,hazir:.75,bahsis:.8,maya:1,kasa:1,kepenk:1.1,motor:1,gunsonu:.85,hediye:.85,dugun:1,fis:.75,fisd:.66,gugum:.9,sise:.85,kapak:.9,comlek:1,tahta:1,dok:.86,doldur:.7,fokur:.2,tas:.8,karis:.6,yay:.95,kes:1,tuz:.5,para:.9,kapi:.75,olmadi:.95,horoz:.5,tavuk:.3,moosari:.8,moobenek:.7,mookara:.8,mookeci:.8,mookoyun:.8,moomanda:.9,adim:.7,karda:.7,firin:.9,buz:.9,gok:.7,kaynar:.6,ates:.5,ruzgar:.55,gunduz:.34,gece:.4,yagmur:.5};
