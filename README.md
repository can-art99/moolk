# Möölk

Milk and dairy products simulator.

Dikey, telefonda oynanan bir süt ürünleri dükkânı. İnekleri sağ, sütü kaynat, şişele, yoğurt, peynir ve kaşar yap, kaymak topla, tereyağı döv, sabah siparişlerini dağıt, müşterilere sat.

Derleme adımı yok, `index.html` doğrudan bir web sunucusundan açılır.

## Bir gün

Ahır → kazan → tezgâh (yoğurt aynı gün, peynir ertesi gün) → sabah dağıtımı (süt arabası alınca) → dükkân → gün sonu (yeni inek, ürün, araba).

## Dosyalar

| Dosya | İçerik |
|---|---|
| `js/ayarlar.js` | Bütün denge: süreler, fiyatlar, açılma günleri, ses dosyası listesi |
| `js/durum.js` | Oyun kuralları ve kayıt |
| `js/sahneler.js` | Ekranların yerleşimi ve çizimi |
| `js/mutfak.js` | Mutfak: tarifler, fırın, bekleyen tulumlar |
| `js/suthane.js` | Yüzeyler, eşyalar, ürünler (renkler `R_` içinde) |
| `js/parca.js` | İnekler, gökyüzü ve ortak küçük parçalar |
| `js/kisi.js` | Müşteriler |
| `js/soz.js` | Müşteri sözleri |
| `js/giris.js` | Dokunma ve sürükleme |
| `js/ses.js` | Ses motoru |
| `js/motor.js` | Fırça, kontur ve doku |
| `js/baslat.js` | Boyutlandırma ve oyun döngüsü |

## Yükseltmeler, başarımlar, ayarlar

- **Yükseltmeler:** `ayarlar.js` içindeki `YUK` listesi. Kademe değerleri `deg`, oyunda `yukD('kazan')` gibi okunur. Vitrinin aldığı miktarlar `RAF` içinde.
- **Başarımlar:** `BASARI` listesi. Sayaçlar `G.s.say`, `say('must')` ile artar. Kazanılanlar `G.s.bas`, alınan ödüller `G.s.odul`.
- **Titreşim:** `ses.js` içindeki `TITRE` hangi işin nasıl titreyeceğini söyler. iPhone'da `titret` kanalıyla uygulamaya gider.

## Ürünler ve olaylar

- **Kaymak:** kaynayan sütün üstünden kepçeyle toplanır (dört şişeden bir tabak). **Tereyağı:** iki tabak kaymak yayıkta dövülür, oyma kalıba basılır. **Kaşar:** sıcak leğende yoğrulur, iki gün bekler.
- **Olaylar** (4. günden sonra, akşamdan haber verilir): pazar, düğün, turist otobüsü, denetim; habersiz gelenler kaçan inek, elektrik kesintisi ve buzağı. Kuralları `durum.js` içindeki "günlük olaylar" bölümünde, sayıları `AYAR.olay` içinde.
- **Mutfak:** `TARIF` listesi. Süt, malzemeler sırayla, sonra elin işi. Sütlaç fırında kızarır (geç alınırsa yanar), tulum üç gün asılı bekler.
- **Hava ve mevsim:** `HAVA` ve `MEVSIM`. `ist` o havada daha çok istenen ürünler. Mevsim yedi günde bir değişir.
- **Sohbet ve özel sipariş:** `soz.js` içindeki `SOHBET` ve `OZEL` listeleri. Yeni satır eklemek yeterli.
- **Para dengesi:** ürün başına gider `AYAR.malzeme`, hayvan başına `AYAR.yem`. Değişiklikten sonra `t5.js 50` ile elli gün denenir.

Kayıt telefonda durur (`moolk-kayit`). Giriş ekranındaki "Deneme: 16. gün" düğmesi bu kayda hiç yazmaz.

`ses/` içindeki müzik Möölk için yazıldı, efektler CC0 gerçek kayıtlardır, kaynakları `ses/KAYNAK.txt` içinde. Yeniden üretmek için `ses-araci/`: `gercek.py` gerçek kayıtlardan efektleri keser, `muzik.py` ve `ezgi.py` (çalışma klasörü `/tmp/ses`, ezginin notaları `muzik.py` içinde). Yazı tipi (Baloo 2) `font/` içinde, açık lisanslı.

## iPhone uygulaması

`ios/` içindeki proje aynı web dosyalarını uygulamanın içine koyar, yalnız dikey çalışır. Xcode projesi `cd ios && xcodegen generate` ile oluşur.

- **Denetim:** `main`'e her gönderimde `.github/workflows/ios.yml` uygulamayı derler, simülatörde bütün ekranları açıp görüntüsünü alır.
- **TestFlight:** Apple anahtarları Rushpaca reposunda durduğu için yükleme oradaki "Möölk TestFlight" akışından, elle başlar. Bu repodaki `.github/scripts/` betiklerini kullanır ve yalnız dahili test grubuna ekler, mağaza incelemesine göndermez.
- **Sürüm notları:** `ios/TestFlight-notlar.txt`

## Deneme araçları

`deneme-araci/` oyunu node içinde sahte sayfa ve `@napi-rs/canvas` ile çalıştırır: `t4.js` ekran resimleri, `t5.js` on altı gün oynayan oyuncular, `t6.js` uç durumlar ve rastgele dokunma. Resimler `FOTO` ortam değişkenindeki klasöre yazılır.

## Tempo ve çırak

- `AYAR.tempo`: "Rahat tempo" (Ayarlar, açık gelir) sabrı, müşteri sıklığını, gün uzunluğunu, liste boyunu ve taşma hızını belirler.
- Çırak kademeleri: 1 karıştırır (taşmaz), 2 şişeler, 3 güğüm taşır.
- Müşterinin balonuna dokunmak ürünü verir ya da yapılacağı yeri açar (`siparisTut`).
