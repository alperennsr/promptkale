# PromptKale

Bilgisayarı hiç bilmeyen birini AI güvenliğinde ileri seviyeye taşıyan, oyun gibi oynanan Türkçe ders sitesi.

**[Hemen başla: alperennsr.github.io/promptkale](https://alperennsr.github.io/promptkale/)**

Kayıt yok, ücret yok. Telefonda da çalışır. Siteyi bir kez açtıktan sonra internetin olmasa da açılır.

![Ana sayfa: Taş Devri ile başlayan yol](gorsel/yol.png)

## Ne öğretiyor?

Yedi çağ, 63 ders, 359 soru. Her çağın sonunda bir sınav var.

| Çağ | Konular |
|---|---|
| **A0** Taş Devri | Bilgisayar, dosya, parola, oltalama, zararlı yazılım |
| **A1** İlk Çağ | Ağ, web, şifreleme, terminal, kayıt okuma, bir sızmanın adımları |
| **A2** Orta Çağ | Python, API, SQL injection, XSS, OAuth, bulut ve konteyner |
| **B1** Sanayi Devrimi | Token, dikkat, bağlam, RAG, ajan, model eğitimi ve çalıştırma |
| **B2** Modern Çağ | Prompt injection, jailbreak, veri sızıntısı, aşırı yetki, OWASP listeleri |
| **C1** Yapay Zeka Çağı | Tehdit modeli, savunma mimarisi, RAG ve MCP güvenliği, olay müdahalesi |
| **C2** Uzay Çağı | Red team, ölçüm, rapor, baştan sona bir vaka, şirkette program kurma |

OWASP LLM Top 10'un **2026** sürümünü ve ajanlara özel OWASP listesini (ASI) kullanır.

## Dersler nasıl işliyor?

![Bir ders ekranı: resimdeki talimat metin süzgecine uğramadan modele ulaşıyor](gorsel/ders.png)

- **Önce anlatım, sonra soru.** Sorudaki konu daha önceki bir kartta anlatılır. Geri dönüp yeniden okuyabilirsin.
- **Adım adım çizim.** Her dersin mekanizması parça parça kurulur, 304 adım var.
- **Sayılı örnekler.** RSA, dikkat hesabı ve modelin öğrenmesi küçük sayılarla elle çözülür.
- **Kaldığın yerden devam.** Dersi yarıda kapatırsan aynı karttan açılır.
- **Gerçek görevler.** Her dersin sonunda kendi bilgisayarında yapacağın bir iş var.

## Ders dışında ne var?

- **Kitap.** 63 dersin tamamı sorusuz, okunacak halde. İçinde arama yapılır, bir çağ tek sayfada açılıp yazdırılır.
- **Tekrar.** Yanlış yaptığın soru ertesi gün, bildiğin soru giderek uzayan aralıklarla döner.
- **Mülakat provası.** 34 mülakat sorusu. Önce kendi cevabını yazarsın, sonra iyi bir cevapta olması gerekenlerle karşılaştırırsın. Sorular ve örnek cevaplar Türkçe ve İngilizce.
- **Laboratuvar.** Bir sunucunun gece kaydında saldırganı bulur, sahte botları kandırır, sonra açık bırakılmış bir botu kısıtlı bütçeyle düzeltirsin.
- **Sözlük.** 196 terim, her biri anlatıldığı derse bağlı. Derste altı noktalı kelimeye dokununca açıklaması açılır.

## Yerel laboratuvar

Sitedeki botlar kurallarla çalışan taklitlerdir. [`yerel-lab/`](yerel-lab/) klasöründe gerçek modelle çalışan küçük bir düzenek var: bilerek açık bırakılmış bir kargo botu, saldırı listesi ve başarı oranını hesaplayan ölçüm programı. Yalnız Python ister, model kurmadan deneme modu da var.

## Verilerin

Site ilerlemeni yalnız kendi tarayıcında tutar. Mülakat provasında yazdığın cevaplar hiçbir yere kaydedilmez. Başka cihaza geçmek için "Ben" sayfasındaki yedek kodunu kopyala. Yazı tipleri Google Fonts'tan yüklenir.

## Kendi bilgisayarında çalıştır

Kurulum gerekmez. Depoyu indir, `index.html` dosyasını aç.

```
git clone https://github.com/alperennsr/promptkale.git
```

| Dosya | İşi |
|---|---|
| `ders/a0.js` ... `ders/c2.js` | Ders metinleri ve sorular |
| `ders/sahne.js` | Adım adım çizimler |
| `ders/sozluk.js`, `ders/mulakat.js` | Sözlük ve mülakat soruları |
| `oyun.js` | Ders motoru, kitap, tekrar ve kayıt |
| `lab.js` | Laboratuvar |
| `cizim.js`, `stil.css` | Çizimler ve görünüm |
| `sw.js` | İnternetsiz açılma |
| `yerel-lab/` | Python ile yerel laboratuvar |

Bir şey değiştirirsen iki denetim var, ikisi de Node.js ile çalışır:

```
node test/kontrol.js    # anlatılmadan sorulan kelime, bozuk kart, kopuk bağlantı arar
node test/robot.js      # bütün dersleri, sınavları ve sayfaları Chrome'da gezer
```

## Sınırları

Bu site sağlam bir temel ve meslek dili kazandırır, tek başına uzman yapmaz. Asıl ilerleme ders sonundaki gerçek görevlerden gelir.

Öğrendiklerini yalnız kendi sistemlerinde ya da yazılı izin aldığın sistemlerde dene.

Bağımsız bir projedir, OWASP ya da MITRE ile resmi bağı yoktur. İçerik ve kod Claude ile birlikte hazırlandı. Hata görürsen [issue aç](https://github.com/alperennsr/promptkale/issues).
