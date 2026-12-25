/* ============ MÜŞTERİ SÖZLERİ ============
   %s yerine sipariş gelir ("bir şişe süt", "yarım kilo peynir"). Ek almaz, cümle başındaysa büyük harfle yazılır. */
const SOZ={
 genel:['Kolay gelsin! %s lütfen.','Günaydın! %s alayım.','Bizim eve %s lazım.','Hayırlı işler. %s rica edeyim.','Bir komşu övdü seni. %s lütfen.','Taze taze %s var mı?','Mis gibi kokuyor burası. %s ver.','Sıra bende mi? %s lütfen.','%s alayım, tazesinden.','Buradan geçiyordum. %s alayım.'],
 coklu:['%s lütfen.','%s alayım.','Bana %s.','Listem hazır: %s.','Evdekilere %s.','%s yeter bize.'],
 kisi:{
  coban:['Sürü aşağıda otluyor. %s ver.','Köpeğim dışarıda bekliyor. %s lütfen.','Yayladan yeni indim. %s alayım.'],
  arici:['Kovanlara gidiyorum. %s lütfen.','Arılar uyanmadan geldim. %s ver.','Bal benden, %s senden.'],
  postaci:['Mektuplar çantada bekliyor. %s lütfen.','Yokuşu pedalla çıktım. %s ver.','Son durağım burası. %s alayım.'],
  dondurmaci:['Külahları dizdim geldim. %s alayım.','Bugün hava sıcak, işim çok. %s ver.','Dondurmanın sırrı burada. %s lütfen.'],
  pastaci:['Önlüğümle koştum geldim. %s ver.','Düğün pastası var bugün. %s lütfen.','Kremaya başlamadan %s alayım.'],
  kedici:['Torunlar gelecek yavrum. %s ver.','Kedi de ben de acıktık. %s lütfen.','Yavaş yavaş geldim yavrum. %s alayım.'],
  sporcu:['On kilometre koştum. %s lütfen.','Bir soluklanayım. %s ver.','Antrenmandan geldim. %s alayım.'],
  veteriner:['İneklerin sapasağlam. %s lütfen.','Buzağı muayenesinden geldim. %s ver.','Çantam arabada kaldı. %s alayım.'],
  ciftci:['Traktör çalışıyor! %s ver.','Yoncayı biçtim geldim. %s lütfen.','Tarlaya dönüyorum. %s alayım.'],
  ressam:['Çayırın resmini yapıyorum. %s lütfen.','Işık kaçmadan döneyim. %s ver.','Boyalar kurusun. %s alayım.'],
  muhtar:['Köy işleri bekler. %s lütfen.','Mühür cebimde, acelem var. %s ver.','Bu dükkân köyün gururu. %s alayım.','Misafirim kaymakam. %s lütfen.'],
  ogretmen:['Çocuklar teneffüste. %s lütfen.','Zil çalmadan döneyim. %s ver.','Yarın sütü anlatacağım. %s alayım.','Defterler okunacak. %s lütfen.'],
  cocuk:['Annem yolladı! %s ver.','Paramı saydım, tam! %s lütfen.','Koşa koşa geldim. %s alayım.','İneği sevebilir miyim? %s de ver.'],
  degirmenci:['Unum rüzgârdan. %s ver.','Değirmen dönüyor, ben acıktım. %s lütfen.','Üstüm başım un. %s alayım.','Ekmek benden, %s senden.'],
  yazmali:['Elimin emeği yün bu. %s ver.','Tandırı yaktım geldim. %s lütfen.','Gelinime söz verdim. %s alayım.','Kilimin ipi bitti. %s lütfen.'],
  davulcu:['Güm güm! %s lütfen.','Davul susar, ben susmam. %s ver.','Akşama düğün var. %s alayım.','Ritmi bozmadan. %s lütfen.'],
  turist:['Merhaba! Ben... %s please!','Çok güzel köy! %s lütfen.','Foto çektim, acıktım. %s alayım.','Annem bunu sevecek! %s lütfen.'],
  turist2:['Rehber burayı söyledi. %s lütfen.','Hepsinden tatmak istiyorum! %s ver.','İki gündür bunu arıyorum. %s alayım.'],
  sofor:['Minibüs çalışıyor abi. %s ver.','Son yolcu da bindi. %s lütfen.','Direksiyonda uyku olmaz. %s alayım.','Yol uzun, %s koy yanıma.'],
  balikci:['Ağlar kurusun diye geldim. %s lütfen.','Bugün deniz çarşaf gibi. %s ver.','Balık benden, %s senden.','Tekneye katık lazım. %s alayım.'],
  asci:['Mutfakta herkes beni bekler. %s ver.','Menüye yeni tabak koydum. %s lütfen.','Malzemenin iyisi burada. %s alayım.','Akşama elli kişi var! %s lazım.'],
  genc:['Selam! %s alabilir miyim?','Kulaklığım açık, bağırma. %s lütfen.','Bunu paylaşacağım. %s ver.','Dersten kaçtım, söyleme. %s alayım.']},
 denetim:['Denetim var. Yarım kilo, ama tam yarım kilo!','Belediyeden geliyorum. Terazini görelim.'],
 dost:['Yine ben! Her zamankinden, %s.','Bizim sütçü! %s ver bakalım.','Başka yere gitmem artık. %s lütfen.','Hatırımı bilirsin. %s alayım.'],
 hediye:[['Sen artık dostumsun. Al, bu da benden!','Hep güler yüzlüsün. Küçük bir hediyem var!'],['Bunca zamandır emeğin çok. Kabul et!','Köy seninle güzel. Bu da teşekkürüm!']],
 dugun:['Düğünümüz var! Listem uzun, yetişir mi?','Bu akşam evleniyorum! Hepsi lazım.','Halay başlamadan şunları alayım.'],
 liste:['Çok güzel, gerisi listede.','Harikasın, sıradaki gelsin.','Eline sağlık, biraz daha var.'],
 pazarM:['Pazardan dönüyorum. %s lütfen.','Tezgâhımı kurdum geldim. %s ver.','Pazar kalabalık. %s alayım.'],
 sicakM:['Yandım, kavruldum! %s ver.','Gölge yok mu gölge? %s lütfen.','Asfalt eriyor vallahi. %s alayım.','Yelpazem bile terledi. %s lütfen.'],
 ruzgarM:['Şapkam uçtu, peşinden geldim! %s ver.','Kapıyı zor açtım. %s lütfen.','Saçım başım dağıldı. %s alayım.'],
 karM:['Burnum dondu! %s lütfen.','Kardan adam yaptık geldik. %s ver.','Yollar kapanmadan %s alayım.','Eldivenim ıslandı. %s lütfen.'],
 kafileM:['Otobüs on dakika durdu! %s lütfen.','Rehber bekliyor. %s ver.'],
 kesintiM:['Bizim evde de elektrik yok. %s ver.','Karanlıkta geldim. %s lütfen.'],
 buzagiM:['Buzağı doğmuş, gözün aydın! %s lütfen.','Yavruyu görmeye geldim. %s de ver.'],
 yagmurM:['Şimşek çaktı, koştum geldim! %s ver.','Sırılsıklam oldum. %s ver.','Yağmurdan sana sığındım. %s lütfen.','Şemsiyem uçtu gitti! %s alayım.'],
 iyi:['Tam istediğim gibi, sağ ol!','Eline sağlık!','Ne kadar taze, bayıldım!','Yarın yine buradayım!','Çocuklar buna bayılacak!','Köydeki tadı aldım!'],
 orta:['Eline sağlık.','Sağ ol, kolay gelsin.','Teşekkürler, afiyetle yeriz.'],
 zayif:['Eh, idare eder...','Daha iyisini yaparsın.','Bir dahakine daha iyi olur.'],
 kaldi:['Sağ ol, %s kaldı.','Güzel, bir de %s.','Tamam, %s kaldı.'],
 yanlis:['Ben bunu istememiştim ki.','Güzel ama başka şey istemiştim.','Karıştırdın galiba.'],
 eksik:['Biraz eksik kalmış, azıcık daha?','Terazi eksik gösteriyor, bir parça daha.'],
 bol:['Bol olmuş, eksik olma!','Fazlası da benden mi? Sağ ol!'],
 tam:['Tam tartı! Eline sağlık.','Gramı gramına, bravo!'],
 gec:['Geç kaldım, sonra uğrarım.','Daha fazla bekleyemem.','Bugün kısmet değilmiş.'],
 yok:['Olsun, bir dahakine.','Yoksa canın sağ olsun.']};
/* ============ SOHBETLER ============
   Bazı müşterilerin yanında konuşma balonu çıkar. s: soru, c: iki cevap [düğme, müşterinin karşılığı, sonuç].
   sonuç: '' hoşuna gider (sabrı tazelenir, bahşişi artar), 'yanlis' bir şey olmaz, 'haber' yarının havasını söyler.
   t: kim sorar, h: hangi havada, u: hangi ürün açıksa */
const SOHBET=[
 {s:'Yoğurdu nasıl mayalarsın, süt kaynar mı olmalı?',c:[['Ilık olmalı','Doğru! Parmağın yanmayacak kadar.',''],['Kaynar kaynar','Aman, mayası ölür yavrum!','yanlis']],u:'yogurt'},
 {s:'Lor peyniri neyden çıkar, bilir misin?',c:[['Peynir suyundan','Aferin, hiçbir şey ziyan olmaz!',''],['Yoğurttan','Yok, peynir suyundan çıkar.','yanlis']],u:'peynir'},
 {s:'Maraş dondurması niye uzar, söyle bakalım?',c:[['Salepten','Bravo! Bir de çok dövmekten.',''],['Buzdan','Değil, salebi uzatır onu.','yanlis']],u:'dondurma'},
 {s:'Hangi sütün kaymağı en kalın olur?',c:[['Manda sütü','Bilirsin bu işi! Mandanınki.',''],['Keçi sütü','Yok yok, mandanın sütü yağlıdır.','yanlis']],u:'kaymak'},
 {s:'Tulum peyniri neyin içinde olgunlaşır?',c:[['Deri tulumda','Evet, adı da oradan gelir!',''],['Cam kavanozda','Hayır, deri tulumda bekler.','yanlis']],u:'tulum'},
 {s:'Dizlerim sızlıyor, hava dönecek galiba. Yarın ne olur?',c:[['Sen bilirsin nine','','haber'],['Hiç bilmem','Neyse, göreceğiz bakalım.','yanlis']],t:['kedici','yazmali']},
 {s:'Bulutlara baktım bugün. Yarının havasını söyleyeyim mi?',c:[['Söyle söyle','','haber'],['Gerek yok','Peki, sen bilirsin.','yanlis']],t:['coban','ciftci','balikci','degirmenci']},
 {s:'Tezgâhın pırıl pırıl. Köyün en temizi diye seni yazayım mı?',c:[['Çok sevinirim','Yazdım bile, hak ettin!',''],['Komşularım da iyi','Alçak gönüllüsün, bak bunu sevdim.','']],t:['muhtar']},
 {s:'Köprüyü onaralım mı, meydana çeşme mi yapalım?',c:[['Önce köprü','Doğru, sürü de geçer oradan.',''],['Çeşme olsun','Güzel, hayvanlar da su içer.','']],t:['muhtar']},
 {s:'Sınıfça ineklerini görmeye gelebilir miyiz?',c:[['Tabii, beklerim','Çocuklar çok sevinecek!',''],['İnekler utangaç','Ha ha, uslu dururuz söz!','']],t:['ogretmen']},
 {s:'İneğin kaç midesi var? Öğretmen sordu!',c:[['Dört bölmeli','Dört mü? Vay be! Yazıyorum.',''],['İki tane','Hmm, kitapta dört yazıyordu...','yanlis']],t:['cocuk']},
 {s:'Büyüyünce sütçü olabilir miyim?',c:[['Çırağım olursun','Yaşasın! Anneme söyleyeyim!',''],['Önce ödevini yap','Of ya... Tamam, yapıyorum.','']],t:['cocuk']},
 {s:'Arılarım bu yıl kekik balı yaptı. Tadar mısın?',c:[['Kaymakla olur mu?','Ooo, ağzının tadını biliyorsun!',''],['Bir kaşık alırım','Afiyet olsun komşum!','']],t:['arici']},
 {s:'Sana mektup yok ama bir selam var, uzaktan!',c:[['Benden de selam','Götürürüm, yolum oradan geçer.',''],['Kimden acaba?','Söylemem, o seni bilirmiş!','']],t:['postaci']},
 {s:'Yeni tarifim var: tereyağlı kurabiye. Adı ne olsun?',c:[['Möölk kurabiyesi','Harika! Kapıya öyle yazacağım.',''],['Sade kurabiye','Sade ama güzel, tamam!','']],t:['pastaci','asci']},
 {s:'Koşudan sonra ayran mı içmeli, süt mü?',c:[['Tuzlu ayran','Terle giden tuz için, mantıklı!',''],['Bir bardak süt','Kasa kuvvet, o da olur!','']],t:['sporcu']},
 {s:'İneklere müzik iyi gelirmiş, duydun mu?',c:[['Her gün çalıyorum','Demek o yüzden bu kadar sakinler!',''],['Çan sesi yeter','Ha ha, o da bir müzik.','']],t:['veteriner','davulcu','genc']},
 {s:'Resmini yapsam, hangi ineğinin yanında durursun?',c:[['Sarıkız\'ın yanında','Tam altın saatte çizerim!',''],['Sen çiz, ben sağayım','İşte en doğalı bu!','']],t:['ressam']},
 {s:'How do you say... "möö"? İnek ne diyor?',c:[['Möö, hoş geldin!','Ha ha! Möö, hoş buldum!',''],['Süt var diyor','Çok akıllı inek!','']],t:['turist','turist2']},
 {s:'Köyde başka ne görmeli? Yarım günüm var.',c:[['Yel değirmeni','Oh, çok güzel! Hemen gidiyorum.',''],['Gün batımı','Harika, kamerayı hazırlıyorum!','']],t:['turist','turist2']},
 {s:'Yolda sürü gördüm, seninkiler mi kaçtı yine?',c:[['Çanı çalayım','Çal çal, sesini tanırlar.',''],['Çobanındır o','Ha doğru, köpeği de vardı.','']],t:['sofor']},
 {s:'Balığın yanına yoğurt yenmez derler. Sen ne dersin?',c:[['Bence yenir','Ben de yıllardır yerim, sapasağlamım!',''],['Ayranla ye','Ha ha, sen satışını düşün!','']],t:['balikci']},
 {s:'Bir fotoğraf çekelim mi? Dükkânı herkese gösteririm.',c:[['Çek bakalım','Işık da süper! Paylaştım bile.',''],['İnekle birlikte','Efsane fikir! En çok bu beğenilir.','']],t:['genc']},
 {s:'Bu sıcakta süt bozulmaz mı?',c:[['Buzun üstünde','Akıllıca! Gönül rahatlığıyla alırım.',''],['Hemen kaynatırım','Tamamdır, işini biliyorsun.','']],h:'sicak'},
 {s:'Kar ne zaman diner dersin?',c:[['Şöyle bir bakayım','','haber'],['Salep iç, geçer','Ha ha, en güzel cevap!','']],h:'kar'},
 {s:'Şemsiyemi kapıya bıraksam olur mu?',c:[['Tabii, kurusun','Çok naziksin, sağ ol!',''],['Ver ben asayım','İşte buna hizmet derim!','']],h:'yagmur'},
 {s:'Dün burada başka biri vardı, sen yeni misin?',c:[['Hep buradaydım','Ay, gözlüğümü takmamışım!',''],['Şapkamı değiştirdim','Ha ha, yakışmış vallahi!','']]},
 {s:'Senin süt neden daha lezzetli, sırrı ne?',c:[['Mutlu inekler','Belli belli, tadına geçmiş.',''],['Taze ot','Yayla kokusu ondanmış demek.','']]},
 {s:'Bugün yorgun görünüyorsun, iyi misin?',c:[['Sen geldin, geçti','Aman ne tatlı dil bu!',''],['Erken kalktım','Kolay değil, eline sağlık.','']]}];
/* Özel sipariş verenler */
const OZEL=[
 {tip:'muhtar',ad:'muhtar',s:'Vali köyümüze geliyor. Sofrayı sen kurar mısın?'},
 {tip:'pastaci',ad:'pastacı',s:'Yarışmaya katılıyorum! Malzemenin en iyisi lazım.'},
 {tip:'ogretmen',ad:'öğretmen',s:'Okulda yerli malı haftası var. Bize bir sepet yapar mısın?'},
 {tip:'asci',ad:'aşçı',s:'Lokantada büyük davet var, hepsi senden olsun.'},
 {tip:'yazmali',ad:'Emine teyze',s:'Oğlum askerden dönüyor. Ona bir koli hazırlayalım.'},
 {tip:'balikci',ad:'balıkçı',s:'Uzun sefere çıkıyoruz, tekneye erzak gerek.'},
 {tip:'sofor',ad:'şoför',s:'Şehirdeki hanım bir sepet köy ürünü istedi, götüreyim.'}];
const SOZ_SON={};let sozSira=0;
const buyut=y=>y.replace(/ağ ol/g,'ağ\u00a0ol').replace(/(^|[.!?] )(\S)/g,(_,a,b)=>a+b.toLocaleUpperCase('tr'));
// Yan yana iki müşteri aynı sözü söylemez, en uzun süredir söylenmeyenlerden biri seçilir.
function sozSec(liste,s='',en=2){
 const oteki=G.s.must.map(q=>q.soz);
 let a=[...new Set(liste)].map(k=>[k,buyut(k.replace('%s',s))]);
 const ele=f=>{const b=a.filter(q=>f(q[1]));if(b.length)a=b};
 ele(y=>!oteki.includes(y));ele(y=>sar(y,21,BALON-26).length<=en);
 a.sort((p,q)=>(SOZ_SON[p[0]]||0)-(SOZ_SON[q[0]]||0));
 const [k,y]=pick(a.slice(0,Math.ceil(a.length/2)));SOZ_SON[k]=++sozSira;return y;
}
const SAYI=['','bir','iki','üç','dört'];
const BIRIM={kaymak:'tabak',sut:'şişe',yogurt:'çömlek',ayran:'',lor:'kâse',sutlac:'kâse',dondurma:'külah',salep:'fincan'};
const birimAd=(q,n)=>q.u in BIRIM?(SAYI[n]+' '+BIRIM[q.u]).trim()+' '+ad2(q.u):(q.kg===.5?'yarım kilo':q.kg===1?'bir kilo':'bir buçuk kilo')+' '+ad2(q.u);
function siparisYaz(l){
 const n={};for(const q of l)if(!q.ok){const k=q.u+(q.kg||'');(n[k]??={q,n:0}).n++}
 const p=Object.values(n).map(z=>birimAd(z.q,z.n).replace(/ /g,'\u00a0'));
 return p.length>1?p.slice(0,-1).join(', ')+' ve '+p.at(-1):p[0]||'';
}
