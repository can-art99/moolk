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
  davulcu:['Güm güm! %s lütfen.','Davul susar, ben susmam. %s ver.','Akşama düğün var. %s alayım.','Ritmi bozmadan. %s lütfen.']},
 dugun:['Düğünümüz var! Listem uzun, yetişir mi?','Bu akşam evleniyorum! Hepsi lazım.','Halay başlamadan şunları alayım.'],
 liste:['Çok güzel, gerisi listede.','Harikasın, sıradaki gelsin.','Eline sağlık, biraz daha var.'],
 pazarM:['Pazardan dönüyorum. %s lütfen.','Tezgâhımı kurdum geldim. %s ver.','Pazar kalabalık. %s alayım.'],
 yagmurM:['Sırılsıklam oldum. %s ver.','Yağmurdan sana sığındım. %s lütfen.','Şemsiyem uçtu gitti! %s alayım.'],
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
const birimAd=(q,n)=>q.u==='kaymak'?SAYI[n]+' tabak kaymak':q.u==='sut'?SAYI[n]+' şişe süt':q.u==='yogurt'?SAYI[n]+' çömlek yoğurt':q.u==='ayran'?SAYI[n]+' ayran':(q.kg===.5?'yarım kilo':q.kg===1?'bir kilo':'bir buçuk kilo')+' '+ad2(q.u);
function siparisYaz(l){
 const n={};for(const q of l)if(!q.ok){const k=q.u+(q.kg||'');(n[k]??={q,n:0}).n++}
 const p=Object.values(n).map(z=>birimAd(z.q,z.n).replace(/ /g,'\u00a0'));
 return p.length>1?p.slice(0,-1).join(', ')+' ve '+p.at(-1):p[0]||'';
}
