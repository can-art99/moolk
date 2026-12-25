import AVFoundation
import SwiftUI
import UIKit
import WebKit

@main
struct MoolkApp: App {
    init() {
        // Telefon sessizdeyken oyun da susar, arkada çalan müziği kesmez.
        try? AVAudioSession.sharedInstance().setCategory(.ambient)
    }
    var body: some Scene {
        WindowGroup {
            OyunGorunumu()
                .ignoresSafeArea()
                .statusBarHidden(true)
                .persistentSystemOverlays(.hidden)
                .defersSystemGestures(on: .all)
        }
    }
}

/// Oyun dosyalarını uygulamanın içinden `moolk://localhost/` adresiyle sunar.
/// Böylece ses dosyaları ve kayıt, internet olmadan web sürümündeki gibi çalışır.
final class DosyaSunucusu: NSObject, WKURLSchemeHandler {
    private let turler = ["html": "text/html", "js": "text/javascript", "woff2": "font/woff2", "mp3": "audio/mpeg",
                          "m4a": "audio/mp4", "wav": "audio/wav", "png": "image/png"]

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url, let kok = Bundle.main.resourceURL?.standardizedFileURL else { return }
        let yol = url.path.isEmpty || url.path == "/" ? "index.html" : String(url.path.dropFirst())
        let dosya = kok.appendingPathComponent(yol).standardizedFileURL
        let tur = turler[dosya.pathExtension.lowercased()]
        let veri = tur != nil && dosya.path.hasPrefix(kok.path + "/") ? try? Data(contentsOf: dosya) : nil
        let basliklar = ["Content-Type": tur ?? "text/plain", "Content-Length": String(veri?.count ?? 0), "Cache-Control": "no-store"]
        guard let yanit = HTTPURLResponse(url: url, statusCode: veri == nil ? 404 : 200, httpVersion: "HTTP/1.1", headerFields: basliklar) else { return }
        task.didReceive(yanit)
        task.didReceive(veri ?? Data())
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

struct OyunGorunumu: UIViewRepresentable {
    func makeCoordinator() -> Koordinator { Koordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let ayar = WKWebViewConfiguration()
        ayar.setURLSchemeHandler(DosyaSunucusu(), forURLScheme: "moolk")
        ayar.websiteDataStore = .default()
        // Oyunun sesi dokunuş beklemeden açılabilsin.
        ayar.mediaTypesRequiringUserActionForPlayback = []
        ayar.allowsInlineMediaPlayback = true
        // Oyunun titreşimleri: js/ses.js içindeki Titret bu kanala türünü yazar.
        ayar.userContentController.add(context.coordinator, name: "titret")
        #if DEBUG
        ayar.userContentController.addUserScript(WKUserScript(
            source: "window.hataListesi=[];addEventListener('error',e=>hataListesi.push(String(e.message)));addEventListener('unhandledrejection',e=>hataListesi.push(String(e.reason)));{const w=console.warn;console.warn=(...a)=>{hataListesi.push(a.join(' '));w(...a)}}",
            injectionTime: .atDocumentStart, forMainFrameOnly: true))
        #endif
        let web = WKWebView(frame: .zero, configuration: ayar)
        web.navigationDelegate = context.coordinator
        web.isOpaque = false
        web.backgroundColor = UIColor(red: 0.208, green: 0.373, blue: 0.525, alpha: 1)
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.isScrollEnabled = false
        web.scrollView.bounces = false
        web.allowsLinkPreview = false
        context.coordinator.web = web
        context.coordinator.ac(web)
        return web
    }

    func updateUIView(_ web: WKWebView, context: Context) {}

    final class Koordinator: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
        weak var web: WKWebView?
        private let hafif = UIImpactFeedbackGenerator(style: .soft)
        private let orta = UIImpactFeedbackGenerator(style: .medium)
        private let sert = UIImpactFeedbackGenerator(style: .rigid)
        private let secim = UISelectionFeedbackGenerator()
        private let bildirim = UINotificationFeedbackGenerator()

        func userContentController(_ denetci: WKUserContentController, didReceive mesaj: WKScriptMessage) {
            guard mesaj.name == "titret", let tur = mesaj.body as? String else { return }
            switch tur {
            case "hafif": hafif.impactOccurred(intensity: 0.7); hafif.prepare()
            case "orta": orta.impactOccurred(intensity: 0.8); orta.prepare()
            case "sert": sert.impactOccurred(); sert.prepare()
            case "secim": secim.selectionChanged(); secim.prepare()
            case "tamam": bildirim.notificationOccurred(.success)
            case "uyari": bildirim.notificationOccurred(.warning)
            case "hata": bildirim.notificationOccurred(.error)
            default: break
            }
        }

        override init() {
            super.init()
            let merkez = NotificationCenter.default
            merkez.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { [weak self] _ in self?.sesiUyandir() }
            merkez.addObserver(forName: AVAudioSession.interruptionNotification, object: nil, queue: .main) { [weak self] not in
                guard let ham = not.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
                      AVAudioSession.InterruptionType(rawValue: ham) == .ended else { return }
                self?.sesiUyandir()
            }
        }

        private func sesiUyandir() {
            try? AVAudioSession.sharedInstance().setActive(true)
            web?.evaluateJavaScript("typeof Ses!=='undefined'&&Ses.acik&&Ses.devam();0", completionHandler: nil)
        }

        func ac(_ web: WKWebView) {
            guard let url = URL(string: "moolk://localhost/index.html") else { return }
            web.load(URLRequest(url: url))
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            #if DEBUG
            dene(webView)
            #endif
        }

        #if DEBUG
        // Simülatör denemesi: SAHNE ortam değişkenindeki ekranı açar, kayıt, ses ve yazı tipini denetler, sonucu derleme kaydına yazar.
        private func dene(_ webView: WKWebView) {
            let sahne = ProcessInfo.processInfo.environment["SAHNE"] ?? "giris"
            DispatchQueue.main.asyncAfter(deadline: .now() + 4) {
                let js = """
                const once=localStorage.getItem('deneme');localStorage.setItem('deneme','1');
                const yazi=await fetch('font/baloo-2-latin-wght-normal.woff2').then(async r=>r.status+'/'+(await r.arrayBuffer()).byteLength).catch(e=>String(e));
                Ses.basla();await new Promise(r=>setTimeout(r,3000));
                if(sahne!=='giris'){
                 testGunu();if(sahne!=='olay')G.panel=null;const s=G.s;
                 if(sahne==='sagim'){G.inekNo=1;G.gor='sagim'}
                 else if(sahne==='kazan'){s.kazan={sut:8,isi:1,kopuk:.2,kay:.3,hazir:0};s.gugum=[1,.5];G.gor='kazan'}
                 else if(sahne==='tezgah'){s.kasa=6;s.yuva[0]={u:'yogurt',k:1,dolu:1,t:.5,gun:8};s.tez={kap:null,sut:0,maya:0,tuz:0,karis:0,sise:[1,1,0,0]};G.gor='tezgah'}
                 else if(sahne==='dagitim')G.gor='dukkan'
                 else if(sahne==='satis'){Object.assign(s.raf,{sut:[1,1,1,1,1],yogurt:[1,1,1],peynir:[{kg:2,k:1},{kg:2,k:1}],ayran:[1,1]});dukkanAc();G.gor='dukkan';gelsin();gelsin()}
                 else if(['ayar','yukselt','basari'].includes(sahne)){if(sahne==='yukselt'){yukselt(YUK[0]);yukselt(YUK[2])}G.panel=sahne;for(const t of['hafif','orta','sert','secim','tamam','uyari','hata']){Titret.son=Titret.buyuk=-999;Titret.ver(t)}}
                 else if(sahne==='agil'){G.ahirS=1;s.hava='kar'}
                 else if(sahne==='mutfak'){s.mut.pot={sut:2,kat:2,kar:.5};s.mut.firin[0]={u:'sutlac',n:3,t:1.1};s.mut.mahzen[0]={gun:15,k:1};G.gor='mutfak'}
                 else if(sahne==='sohbet'){dukkanAc();G.gor='dukkan';s.hava='kar';gelsin();gelsin();for(const m of s.must){m.gir=1}s.must[0].soh=0;sohbetAc(s.must[0])}
                 else if(sahne==='aksam'){Object.assign(s.ozet,{must:14,kazanc:640,bahsis:58,dagitim:210});gunuKapat()}
                }else{G.var=true;sakla()}
                let kare=0;const t0=performance.now();await new Promise(r=>{const f=()=>{kare++;performance.now()-t0<3000?requestAnimationFrame(f):r()};f()});
                const p=g0.getImageData(cv.width/2,cv.height/2,1,1).data;
                return JSON.stringify({titret:Titret.var(),sahne,ekran:G.ekran,gor:G.gor,en:innerWidth,boy:innerHeight,dpr:devicePixelRatio,H,pay:getComputedStyle(document.getElementById('guvenli')).padding,kareSn:Math.round(kare/3),
                 yaziTipi:document.fonts.check('800 30px "Baloo 2"'),yazi,ses:{ac:Ses.ac?.state||'yok',acik:Ses.acik,yuklenen:Object.keys(Ses.buf).length,toplam:Object.keys(SES_DOSYA).length},
                 piksel:[...p],kayit:(localStorage.getItem(KAYIT)||'').length,oncekiAcilis:once,hatalar:window.hataListesi});
                """
                webView.callAsyncJavaScript(js, arguments: ["sahne": sahne], in: nil, in: .page) { sonuc in
                    switch sonuc {
                    case .success(let v): print("DENEME", v)
                    case .failure(let e): print("DENEME HATA", e)
                    }
                    fflush(stdout)
                }
            }
        }
        #endif

        // iOS belleği boşaltırsa oyun yeniden açılır, kayıt yerinde durur.
        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { ac(webView) }

        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            decisionHandler(navigationAction.request.url?.scheme == "moolk" ? .allow : .cancel)
        }
    }
}
