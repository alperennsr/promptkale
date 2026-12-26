RAW.push(String.raw`
# IP adresi ve port
=* Bu derste ne çözüyoruz?
İnternete açık bir sunucu düşün. İçinde bir web sitesi, bir veritabanı ve uzaktan yönetim hizmeti çalışıyor. Gelen bir isteğin hangisine gideceği nasıl belli oluyor?
İki numarayla: **IP adresi** makineyi, **port** makinedeki hizmeti seçer. Bu derste ikisini okumayı ve bağlantının nasıl kurulduğunu öğreneceksin. Sonunda "3306 dışarıya açık" cümlesinin neden alarm olduğunu kendin açıklayabileceksin.
= IP adresinin yapısı
IPv4 adresi 32 bittir, dört baytlık dört sayı olarak yazılır: ^192.168.1.20^. Her sayı 0 ile 255 arasındadır.
^/24^ gibi ek, baştan kaç bitin ağı gösterdiğini söyler. ^192.168.1.0/24^ ağında ilk üç sayı sabittir, son sayı cihazı belirler: 256 adres.
**Özel adresler** internette yönlendirilmez: ^10.0.0.0/8^, ^172.16.0.0/12^, ^192.168.0.0/16^. Evdeki cihazların bunları kullanır. Modem, dışarı çıkarken özel adresi kendi genel adresiyle değiştirir, buna **NAT** denir. Bu yüzden dışarıdan biri ev cihazına doğrudan bağlanamaz, port yönlendirme açmadıysan.
= Port: hangi kapı?
Bir sunucuda birçok hizmet çalışır, her biri ayrı **portta** bekler.
| 22   SSH (uzaktan yönetim)
| 80   HTTP (şifresiz web)
| 443  HTTPS (şifreli web)
| 3306 MySQL (veritabanı)
M: Portu hizmetle eşleştir
22 :: SSH
80 :: HTTP
443 :: HTTPS
3306 :: MySQL
=+ Bağlantı nasıl kurulur?
Port 0 ile 65535 arası bir sayıdır, aynı makinedeki hizmetleri ayırır. Çoğu hizmet **TCP** kullanır ve bağlantı üç adımda kurulur:
| istemci → SYN      bağlanmak istiyorum
| sunucu  → SYN-ACK  kabul
| istemci → ACK      başladık
Portta hizmet yoksa sunucu genelde ret (RST) döner. **nmap** gibi araçlar bütün portlara bunu sorup açık olanları listeler. İnternetteki her adres sürekli böyle taranır.
Açık port, arkasındaki hizmete herkesin istek gönderebilmesi demektir. Saldırganın dokunabildiği bütün noktalara **saldırı yüzeyi** denir, her açık port onu büyütür. Veritabanı portu açıksa saldırgan parola dener ya da yazılımın bilinen açığını kullanır. Doğrusu, 3306'yı yalnız uygulama sunucusunun IP'sine açmaktır.
? Sunucunun 3306 portu bütün internete açık. Sorun ne?
+ Veritabanına herkes bağlanmayı deneyebilir
- Site yavaş açılır
- Sorun yok, veritabanı çalışmak için herkese açık olmalı
! Veritabanı sadece içeriden erişilebilir olmalı. Açık her port, saldırı yüzeyidir.
= localhost ve 0.0.0.0
^127.0.0.1^ (adı ^localhost^) makinenin kendisidir, ağa çıkmaz. Hizmet hangi adreste **dinlerse** oradan ulaşılır:
| 127.0.0.1:11434   yalnız bu bilgisayar
| 0.0.0.0:11434     ağdaki herkes
**Ollama**, AI modelini kendi bilgisayarında çalıştıran ücretsiz programdır. Bu tür yerel AI sunucuları varsayılan olarak localhost'ta dinler ve parola sormaz. Birisi "ağdan da ulaşayım" diye 0.0.0.0 yapar ve sunucu internete açıksa, modeli herkes kullanabilir. İnternette böyle açık kalmış binlerce AI sunucusu bulundu.
?+ Parolasız bir AI sunucusu 0.0.0.0 adresinde dinliyor ve güvenlik duvarı yok. Sonuç?
+ Ona ulaşabilen herkes modeli kullanabilir
- Yalnız aynı bilgisayardaki programlar erişebilir
- 0.0.0.0 geçersiz adres olduğu için kimse erişemez
! 0.0.0.0 "bütün ağ arayüzlerinde dinle" demektir.
K: "Bu bilgisayarın kendisi" anlamına gelen IP adresini yaz
$ 127.0.0.1 || localhost
! 127.0.0.1 = localhost.
= Güvenlik duvarı
**Firewall**, hangi adresin hangi porta gelebileceğine karar veren kurallar listesidir. Her paketin kaynak IP'sine, hedef IP'sine, portuna ve protokolüne bakar.
| izin ver  10.0.0.5     → 3306   uygulama sunucusu
| izin ver  herkes       → 443    web
| reddet    herkes       → hepsi  geri kalan
Kurallar yukarıdan aşağı okunur, ilk uyan uygulanır. Son satır "varsayılan olarak reddet" kuralıdır: açmayı unuttuğun port kapalı kalır.
Güvenlik duvarı izin verdiği trafiğin içindeki saldırıyı durdurmaz. 443 açıksa, web uygulamasındaki açık yine kullanılabilir.
D: Güvenlik duvarında "varsayılan olarak reddet" yaklaşımı daha güvenlidir.
! Unuttuğun şey kapalı kalır. Diğer türlü unuttuğun şey açık kalır.
=~ /24, /16, /30 ne demek? Hesabı
IPv4 adresi 32 bittir. ^/^ işaretinden sonraki sayı, baştan kaç bitin **sabit** olduğunu söyler. Geri kalan bitler cihazlara kalır:
| adres sayısı = 2 üssü (32 - ek)
| /24 → 2 üssü 8  = 256       ofis ağı
| /16 → 2 üssü 16 = 65.536    büyük şirket ağı
| /30 → 2 üssü 2  = 4         iki cihaz arası bağlantı
| /32 → 1                     tek adres
| /0  → bütün internet
Güvenlik duvarı kuralı yazarken bunu kullanırsın. ^10.0.0.5/32 → 3306^ yalnız bir makineye izin verir. ^0.0.0.0/0 → 3306^ ise veritabanını bütün dünyaya açar. Bulut hesaplarındaki en yaygın hatalardan biri bu ikinci satırdır.
?~ Güvenlik duvarı kuralında kaynak ^0.0.0.0/0^ yazıyor. Kime izin veriliyor?
+ İnternetteki bütün adreslere
- Yalnız sunucunun kendisine
- Aynı ofis ağındaki 256 cihaza
! /0, hiçbir bitin sabit olmadığını söyler. Yani her adres eşleşir.
=* Aklında kalsın
• IP makineyi, port o makinedeki hizmeti belirler.
• Açık port, o hizmete herkesin istek yollayabilmesi demektir.
• ^127.0.0.1^ yalnız bu makine, ^0.0.0.0^ bütün ağ arayüzleri.
• Güvenlik duvarında önce her şey reddedilir, sonra gereken açılır.
G: Başlat'a cmd yazıp aç, ^ipconfig^ yaz ve kendi IPv4 adresini bul.

# DNS: isimden IP adresine
=* Bu derste ne çözüyoruz?
Ağ cihazları isim bilmez, yalnız IP adresi bilir. Sen ise ^banka.com^ yazıyorsun. Arada ismi IP'ye çeviren bir sistem var: **DNS**.
Bu çeviriyi kim yapıyorsa, seni nereye göndereceğine de o karar verir. O yüzden DNS'i ele geçiren saldırgan, sen doğru adresi yazsan bile seni sahte sunucuya yollayabilir.
Derste çevirinin adımlarını izleyecek, sonra aynı sistemin veri kaçırmak için nasıl kullanıldığını göreceksin.
= DNS çözümlemesi adım adım
^www.ornek.com^ yazdığında bilgisayarın önce kendi **önbelleğine** bakar. Yoksa ayarlı DNS sunucusuna (**çözümleyici**) sorar. O da bilmiyorsa sırayla gider:
| kök sunucu     → ".com'u şunlar bilir"
| .com sunucusu  → "ornek.com'u şu sunucu bilir"
| ornek.com'un yetkili sunucusu → "www = 203.0.113.10"
Cevap, **TTL** süresi kadar önbellekte tutulur. TTL 3600 ise bir saat boyunca tekrar sorulmaz.
Önemli nokta: en son soru, alan adının sahibinin **kendi sunucusuna** gider. Yani alan adı sahibi, kendi alanı için sorulan her ismi görebilir.
S: DNS ile siteye gidişi sırala
> Tarayıcıya ornek.com yazarsın
> DNS sunucusuna "IP'si ne?" diye sorulur
> DNS IP adresini söyler
> Tarayıcı o IP'ye bağlanır
= Kayıt türleri
Alan adının yetkili sunucusunda farklı işler için farklı kayıtlar tutulur:
| A      ismi IP adresine bağlar
| CNAME  ismi başka isme bağlar
| MX     maillerin gideceği sunucu
| TXT    serbest yazı (sahiplik kanıtı, mail güvenliği)
Örnek: ^www.ornek.com^ için CNAME kaydı ^ornek.com^ adını gösterir, onun A kaydı da IP adresini verir. IPv6 adresleri **AAAA** kaydında durur.
**TXT** kaydındaki SPF satırı, o alan adına mail göndermeye yetkili sunucuları listeler. A0 çağında gördüğün SPF kontrolü bu kayda bakarak yapılır.
Bu kayıtlar herkese açıktır. Bir güvenlik testinin ilk adımlarından biri, hedefin DNS kayıtlarını toplayıp hangi hizmetleri kullandığını çıkarmaktır.
M: DNS kaydını işiyle eşleştir
A :: İsim → IP
CNAME :: İsim → başka isim
MX :: Mail sunucusu
TXT :: Doğrulama yazıları
=+ DNS ele geçirilirse
Cihazlar DNS sunucusunun adresini genelde modemden alır. Saldırgan modemin yönetim paneline fabrika parolasıyla girip bu ayarı kendi sunucusuna çevirirse, ^banka.com^ sorusuna kendi IP'siyle cevap verir. Sen doğru adresi yazarsın, tarayıcı saldırganın sunucusuna bağlanır.
İkinci savunma HTTPS'tir: sahte sunucunun ^banka.com^ için geçerli sertifikası olmadığından tarayıcı uyarı verir. Uyarıyı "yine de devam et" ile geçersen bu koruma biter.
? Saldırgan evdeki modemin DNS ayarını değiştirirse ne olabilir?
+ Doğru adresi yazsam da sahte siteye gidebilirim
- Bilgisayarım açılmaz
- Modem bozulur, tarayıcı hiçbir siteyi açamaz hale gelir
! DNS cevabını kontrol eden, seni istediği IP'ye yollar. HTTPS burada seni uyarır: sahte sunucunun geçerli sertifikası olmaz.
= DNS ile veri sızdırma
Saldırgan ^saldirgan.com^ alan adının sahibidir. Kurban makinede çalışan kod şu ismi sorar:
| cGFyb2xhMTIz.saldirgan.com
Çözümleyici bu ismi bilmez, sırayla ilerleyip saldirgan.com'un yetkili sunucusuna sorar. Saldırgan sorguyu kaydında görür, baştaki parçayı Base64'ten çözer: ^parola123^. DNS büyük küçük harfi ayırmadığı için gerçek saldırılarda çoğunlukla hex gibi tek tip harf kullanan yazımlar seçilir.
Web bağlantısı hiç kurulmadı. Şirketler web trafiğini denetleyip DNS'i serbest bıraktığında bu yol açık kalır. Belirtisi, tek bir alan adına giden çok sayıda uzun ve anlamsız alt alan sorgusudur.
D: Bir DNS sorgusunun içine bilgi saklanarak veri sızdırılabilir.
! AI ajanlarında da aynı fikri göreceğiz: ajanın bir adrese istek atabilmesi, veri kaçırabilmesi demektir.
=+ nslookup ile DNS'e elle sormak
Tarayıcının arka planda yaptığını terminalde kendin yapabilirsin. Komutun yapısı ^nslookup alanadi^ şeklindedir:
| > nslookup google.com
| Server:  192.168.1.1        soruyu cevaplayan DNS
| Name:    google.com
| Address: 142.250.187.110    bulunan IP
Belirli kayıt türü için ^-type^ eklenir: ^nslookup -type=MX gmail.com^ mail sunucularını, ^-type=TXT^ doğrulama yazılarını getirir. Linux'ta aynı iş için ^dig^ de kullanılır.
K: Terminalde ornek.com'un IP'sini soran komutu yaz (n ile başlar)
$ nslookup ornek.com
< Name: ornek.com   Address: 203.0.113.10
! nslookup, DNS'e elle soru sormaktır.
=* Aklında kalsın
• Soru sırayla ilerler: önbellek, çözümleyici, kök, .com, alan adının yetkili sunucusu.
• A → IP, CNAME → başka isim, MX → mail, TXT → doğrulama yazıları.
• DNS cevabı bozulursa doğru adresle yanlış sunucuya gidersin. HTTPS sertifikası burada uyarır.
• Alt alan adına gizlenen veri, yalnız sorgu yapılarak dışarı çıkabilir.
G: cmd'de ^nslookup google.com^ yaz. Sonra ^nslookup -type=MX gmail.com^ ile mail sunucularını gör.

# HTTP: istek ve cevap
=* Bu derste ne çözüyoruz?
Tarayıcıda bir düğmeye bastığında sunucuya birkaç satırlık **düz metin** gider. Tarayıcı bu metni senin yerine yazar, ama metni sen de yazabilirsin ve istediğin yerini değiştirebilirsin.
Web güvenliğinin temeli bu cümlede: sunucu, gelen isteğin kendi sayfasındaki düğmeden geldiğini varsayamaz. Bu derste isteğin parçalarını, cevap kodlarını ve sunucunun seni nasıl hatırladığını öğreneceksin.
= Web'in dili
Tarayıcı sunucuya **istek** atar, sunucu **cevap** döner. İstek düz yazıdır:
| GET /urunler?id=5 HTTP/1.1
| Host: magaza.com
| Cookie: oturum=abc123
Bunların hepsini kullanıcı değiştirebilir. Sunucu hiçbirine körü körüne güvenmemeli.
=+ İsteğin ve cevabın parçaları
İstek dört parçadır: **istek satırı** (metot + yol), **başlıklar**, boş satır, varsa **gövde**.
| POST /giris HTTP/1.1
| Host: magaza.com
| Content-Type: application/json
|
| {"mail":"deniz@ornek.com","parola":"..."}
Cevap da benzerdir: durum satırı (^HTTP/1.1 200 OK^), başlıklar, gövde.
Tarayıcı bu metni senin yerine yazar, ama ^curl^ (terminalden istek atan komut) ya da **Burp Suite** (tarayıcı ile sunucu arasına girip isteği durduran test programı) ile her harfini elle değiştirip gönderebilirsin. Formdaki "en fazla 5 adet" kısıtı yalnız tarayıcıdadır. İstekte ^adet=-3^ yazarsam sunucu kontrol etmiyorsa kabul eder. Bütün web güvenliği testi bu gerçeğe dayanır.
= Metotlar
^GET^ getir, ^POST^ gönder/oluştur, ^PUT^ ve ^PATCH^ değiştir, ^DELETE^ sil.
M: Metodu işle eşleştir
GET :: Sayfayı getir
POST :: Yeni sipariş gönder
PATCH :: Adresi güncelle
DELETE :: Kaydı sil
= Durum kodları
2xx oldu, 3xx başka yere git, 4xx sen hata yaptın, 5xx sunucu hata yaptı.
| 200 tamam        401 giriş yapmamışsın
| 403 yetkin yok   404 yok böyle bir şey
| 429 çok hızlısın 500 sunucu çöktü
=+ Sık karışan kodlar
**401:** Sunucu seni tanımıyor. Giriş yok ya da oturum/anahtar geçersiz.
**403:** Seni tanıyor ama bu işleme iznin yok.
**404:** Kayıt yok. Bazen kayıt vardır ama varlığını belli etmemek için bilerek 404 dönülür.
**429:** Belirli sürede izin verilen istek sayısını aştın. Cevapta ^Retry-After^ başlığı kaç saniye bekleyeceğini söyleyebilir. Doğru davranış bekleme süresini her seferinde katlamaktır: 1, 2, 4, 8 saniye (**exponential backoff**).
**500:** Sunucudaki kod hata verdi. Testte tuhaf bir girdi 500 döndürüyorsa, girdi beklenmedik bir yere ulaşmış demektir ve incelenir.
? Giriş yaptın ama başkasının faturasını istedin. Düzgün bir sunucu ne döner?
+ 403
- 200
- 500
! Kimliğin belli ama yetkin yok. Bazı siteler kaydın varlığını gizlemek için 404 döner, o da olur.
? Bir AI API'si art arda 429 dönüyor. Ne demek?
+ Hız sınırını aştın, yavaşla
- Anahtarın yanlış
- Sunucu tamamen kapandı
! 429 = Too Many Requests. Bekleyip artan aralıklarla dene.
= Oturum çerezi
HTTP istekleri birbirinden bağımsızdır, sunucu iki isteğin aynı kişiden geldiğini kendiliğinden bilmez. Giriş yapınca sunucu uzun rastgele bir oturum numarası üretir, veritabanına "bu numara = Deniz" yazar ve sana gönderir:
| Set-Cookie: oturum=f3a9...; HttpOnly; Secure; SameSite=Lax
Tarayıcı bunu sonraki her isteğe ekler. Numarayı ele geçiren, parola ve 2FA sorulmadan sen olur, çünkü o adımlar geçilmiştir.
**HttpOnly:** JavaScript çerezi okuyamaz. **Secure:** yalnız HTTPS'te gönderilir. **SameSite:** başka siteden gelen isteklere eklenmesini kısıtlar.
Çıkış yapınca sunucu kaydı siler, çalınan numara da işe yaramaz.
?+ Çerezde HttpOnly var. Sayfada zararlı JavaScript çalışırsa ne olur?
+ Kod çerezi okuyamaz, ama sayfada kullanıcı adına işlem yapabilir
- Hiçbir şey yapamaz, HttpOnly zararlı kodu tamamen durdurur
- Çerezi okur, çünkü HttpOnly yalnız HTTP sitelerde çalışır
! HttpOnly çalınmayı zorlaştırır. Kod sayfada çalıştığı sürece istek gönderebilir.
? Oturum çerezin çalındı. En hızlı önlem?
+ Tüm cihazlardan çıkış yapmak
- Ekran parlaklığını kısmak
- Tarayıcı geçmişini ve indirilenleri temizlemek
! Çıkış, oturum kaydını sunucuda siler. Ardından parolanı değiştir.
=* Aklında kalsın
• İstek = metot + yol + başlıklar + gövde. Hepsi elle değiştirilebilir.
• 401 kimsin bilmiyorum, 403 biliyorum ama iznin yok, 429 çok hızlısın.
• Oturum çerezi giriş yapmış olduğunun kanıtıdır. Çalan, parola sorulmadan sen olur.
• Kontroller tarayıcıda değil **sunucuda** yapılır.
G: Tarayıcıda F12'ye bas, Network (Ağ) sekmesini aç, sayfayı yenile. Bir isteğe tıkla ve metodu, durum kodunu, başlıkları oku.

# HTTPS ve şifreleme
=* Bu derste ne çözüyoruz?
Kafedeki ortak ağdan bankana bağlanıyorsun. Aynı ağdaki biri geçen paketleri kaydedebiliyor. Buna rağmen parolanı göremiyor. Üstelik sen ve banka sunucusu daha önce hiç gizli anahtar paylaşmadınız.
Bu nasıl mümkün? Dersin cevaplayacağı soru bu. Önce tek anahtarlı şifrelemeyi, sonra iki anahtarlı olanı göreceksin. Son olarak HTTPS'in ikisini nasıl birleştirdiğini adım adım izleyeceğiz.
= HTTP ve HTTPS farkı
HTTP'de istek ve cevap düz metindir. Aynı kablosuz ağdaki biri, internet sağlayıcın ve aradaki her yönlendirici içeriği okuyabilir, hatta **değiştirebilir**.
HTTPS, HTTP'nin **TLS** içinde taşınmış halidir ve üç şey sağlar: **gizlilik** (içerik okunamaz), **bütünlük** (değişiklik fark edilir), **kimlik** (karşıdaki sunucu gerçekten o alan adının sahibidir).
Gizlenmeyenler de var: bağlandığın IP, veri miktarı, zamanı ve çoğu durumda sunucu adı (**SNI**) ağı izleyen tarafından görülür. Yani "hangi siteye girdiğin" çoğunlukla görünür, "orada ne okuduğun" görünmez.
= Simetrik şifreleme
Şifreleyen ve çözen taraf **aynı anahtarı** kullanır. Bugünkü standart **AES**'tir, 128 ya da 256 bit anahtarla çalışır. 128 bitlik anahtarı deneyerek bulmak, bilinen bilgisayarlarla pratikte imkansızdır.
Çok hızlıdır, işlemcilerin içinde AES için özel komutlar vardır. Disk şifreleme ve HTTPS'in veri kısmı bununla yapılır.
**Sorunu anahtar dağıtımıdır.** Hiç tanışmadığın bir sunucuyla aynı anahtara nasıl sahip olacaksınız? Anahtarı hattan yollarsan hattı dinleyen de alır. Asimetrik şifreleme bu sorunu çözer.
= Asimetrik şifreleme ve imza
Matematiksel olarak bağlı iki anahtar üretilir. **Açık anahtar** herkese dağıtılır, **özel anahtar** saklanır. Açıktan özeli hesaplamak pratikte mümkün değildir (örnek: RSA, eliptik eğriler).
İki kullanımı var:
**Şifreleme:** Açık anahtarla şifrelenen, yalnız özel anahtarla açılır.
**İmza:** Özel anahtarla imzalanan veri, açık anahtarla doğrulanır. Doğrulama tutarsa veri değişmemiştir ve imzayı özel anahtarın sahibi atmıştır.
Asimetrik yöntem yavaştır. Bu yüzden pratikte sadece başta kimlik doğrulamak ve ortak anahtar oluşturmak için kullanılır. Asıl veri simetrik AES ile şifrelenir.
M: Eşleştir
Simetrik :: Tek ortak anahtar
Asimetrik :: Açık ve özel anahtar çifti
Açık anahtar :: Herkese verilir
Özel anahtar :: Asla paylaşılmaz
? Biri senden "özel anahtarını" (private key) istiyor. Cevabın?
+ Hayır, sadece açık anahtarımı veririm
- Tabii, bağlantı için lazım
- Şifreli bir maille gönderirim, öyle güvenli olur
! Özel anahtar paylaşıldıysa artık sızmış sayılır, yenisini üretirsin.
=~ RSA'yı küçük sayılarla elle yapalım
Gerçekte sayılar 600 basamaktan uzundur, ama hesap aynıdır. ^mod^ bölümden kalan demektir: 64 mod 33 = 31.
| iki asal seç      : 3 ve 11
| n = 3 × 11        : 33
| açık anahtar      : (n=33, e=3)
| özel anahtar      : d=7
**Şifreleme.** Mesaj 4 olsun. Gönderen yalnız açık anahtarı bilir:
| 4 üssü 3 = 64     64 mod 33 = 31     → 31 gönderilir
**Çözme.** Özel anahtarın sahibi:
| 31 üssü 7 mod 33 = 4                 → mesaj geri geldi
Araya giren 33, 3 ve 31'i görür. 7'yi bulmak için 33'ü asallarına ayırması gerekir. 33 için kolaydır, 600 basamaklı sayı için bugünkü bilgisayarlarla pratikte yapılamaz. Bütün güvenlik bu **tek yönlü zorluğa** dayanır.
İmza aynı hesabın tersidir: özel anahtarla üretilir, herkes açık anahtarla kontrol eder.
= Sertifika neyi kanıtlar?
Sunucu sana açık anahtarını yollar. Peki o anahtarın gerçekten ornek.com'a ait olduğunu nereden bileceksin? **Sertifika** bunu söyler: alan adı, açık anahtar, geçerlilik tarihi ve bir **sertifika otoritesinin (CA)** imzası.
CA, imzalamadan önce başvuranın o alan adını gerçekten yönettiğini doğrular, örneğin DNS'e istenen bir kaydı koydurarak. İşletim sistemin ve tarayıcın güvenilen CA'ların listesiyle gelir.
Zincir şöyledir: kök CA → ara CA → site sertifikası. Tarayıcı imzaları köke kadar doğrular.
Sertifika "bu alan adı bu anahtarın sahibi" der. Sahibinin dürüst olduğunu söylemez, dolandırıcı da kendi alan adı için ücretsiz sertifika alır.
=+ TLS 1.3 el sıkışması
**1.** Tarayıcı desteklediği yöntemleri ve geçici bir açık değer yollar.
**2.** Sunucu kendi geçici değerini, sertifikasını ve bir imza yollar. İmza, sertifikadaki açık anahtarın özel eşine gerçekten sahip olduğunu kanıtlar.
**3.** Tarayıcı kontrol eder: sertifikayı güvendiği bir CA mı imzaladı, alan adı tutuyor mu, süresi geçmiş mi?
**4.** İki taraf, birbirinin geçici değerinden aynı ortak anahtarı hesaplar (**Diffie-Hellman**). Anahtarın kendisi hatta hiç gönderilmez.
**5.** Bundan sonrası bu anahtarla simetrik şifrelenir.
Geçici değerler her bağlantıda yenidir. Sunucunun özel anahtarı ileride çalınsa bile eski kayıtlar çözülemez, buna **ileri gizlilik** denir.
=~ Diffie-Hellman: anahtar hattan geçmeden nasıl ortak olur?
İki taraf herkesin görebileceği iki sayıda anlaşır: p = 23, g = 5. Sonra her biri gizli bir sayı seçer.
| tarayıcı: gizli a=6    A = 5 üssü 6  mod 23 = 8     → 8'i yollar
| sunucu  : gizli b=15   B = 5 üssü 15 mod 23 = 19    → 19'u yollar
Şimdi herkes karşıdan geleni kendi gizli sayısıyla işler:
| tarayıcı: 19 üssü 6  mod 23 = 2
| sunucu  :  8 üssü 15 mod 23 = 2
İkisi de **2** buldu ve bu sayı hattan hiç geçmedi. Dinleyen 23, 5, 8 ve 19'u gördü. Gizli sayıları bulması için "5'in kaçıncı kuvveti 8 kalanını verir?" sorusunu çözmesi gerekir. Büyük sayılarda bunun bilinen hızlı yolu yoktur.
Eksik kalan tek şey, 19'u yollayanın gerçekten banka olduğudur. Araya biri girip iki tarafla ayrı ayrı anlaşabilir (**ortadaki adam saldırısı**). Sertifika ve imza tam bu boşluğu kapatır.
?~ Diffie-Hellman tek başına hangi soruyu cevaplamaz?
+ Karşımdaki gerçekten iddia ettiği kişi mi?
- Ortak anahtar hattan geçmeden kurulabilir mi?
- Dinleyen kişi iki açık değeri görebilir mi?
! Anahtarı kurar ama kimliği kanıtlamaz. Kimliği sertifika ve imza kanıtlar.
S: HTTPS bağlantısının sadeleştirilmiş halini sırala
> Tarayıcı bağlanmak ister
> Sunucu sertifikasını gösterir
> Tarayıcı imzayı kontrol eder
> İkisi ortak bir geçici anahtar oluşturur
> Veri şifreli akar
=+ Şifreleme nerede biter?
TLS, tarayıcın ile sunucu arasındadır. Sunucuya varan veri orada **açılır**, çünkü uygulamanın işlemesi gerekir. AI sohbetinde mesajın sağlayıcının sunucusunda düz metindir: modele verilir, politikaya göre saklanabilir, kötüye kullanım incelemesinde görülebilir.
**Uçtan uca şifreleme** farklıdır: yalnız iki kullanıcı açabilir, aradaki sunucu açamaz. Bulutta çalışan sıradan bir AI sohbeti böyle değildir, çünkü model metni okumak zorundadır.
Y: HTTPS kullanan bir AI sohbet sitesinde yazdıklarımı site sahibi göremez.
! Şifreleme yolu korur. Sohbet, sunucuya varınca açılır. Sağlayıcının saklama kurallarına bakman gerekir.
=* Aklında kalsın
• Simetrik: tek ortak anahtar, hızlı. Asimetrik: açık ve özel çift, yavaş.
• HTTPS asimetrikle kimliği doğrular ve ortak anahtar kurar, veriyi simetrikle şifreler.
• Sertifika, açık anahtarın o alan adına ait olduğunu söyler.
• Şifreleme sunucuda biter. Sunucunun sahibi içeriği görür.
G: Bir sitede adres çubuğundaki simgeye tıkla ve sertifikayı kimin, hangi tarihe kadar verdiğini bul.

# Terminal: siyah ekran korkusu
=* Bu derste ne çözüyoruz?
Sunucuların çoğunda masaüstü ve fare yoktur, yalnız yazıyla komut verilir. Bir olayı incelerken karşına 2 milyon satırlık kayıt dosyası çıkar. Bunu elle okuyamazsın, ama tek satır komutla içinden 14 şüpheli girişi bulabilirsin.
Bu derste klasörde gezmeyi, dosya okumayı ve metin süzmeyi öğreneceksin. Komutları ezberlemekten çok yapısını anlamaya bak: önce ne yapılacağı, sonra seçenekler, en sonda hedef.
= Fare yerine cümle
**Terminal**, bilgisayara yazıyla komut verdiğin yerdir. Güvenlik araçlarının çoğu burada çalışır. Yazdığın satırı okuyup çalıştıran programa **kabuk (shell)** denir: Linux'ta en yaygını **bash**, Windows'ta **PowerShell**'dir.
Komutları alt alta yazıp bir dosyaya kaydedersen o dosyaya **betik (script)** denir, çalıştırınca hepsi sırayla işler.
Şimdi Linux komutlarını öğreneceksin, çünkü sunucuların çoğu Linux kullanır.
= İlk dört komut ve seçenekler
Komutun yapısı: ^komut -seçenek hedef^.
| pwd           bulunduğun klasörün tam yolu
| ls            dosyaları listele
| ls -l         izin, sahip, boyut, tarihle
| ls -a         noktayla başlayan gizlileri de göster
| ls -la        ikisi birden
| cd loglar     loglar klasörüne gir
| cd ..         bir üst klasöre çık
| cat not.txt   dosyanın içini ekrana yaz
| less not.txt  sayfa sayfa oku, q ile çık
Büyük küçük harf önemlidir: ^Loglar^ ve ^loglar^ iki ayrı klasördür. Tab tuşu ismi kendiliğinden tamamlar.
K: Bulunduğun klasördeki dosyaları listele
$ ls || ls -l || ls -la || ls -a
< notlar.txt  loglar
! ls = list. Noktayla başlayan gizli dosyalar yalnız ls -a ile görünür.
K: loglar klasörüne gir
$ cd loglar || cd loglar/ || cd ./loglar
< (artık loglar içindesin)
! cd = change directory. cd .. bir üst klasöre çıkar.
K: giris.log dosyasının içini ekrana yazdır
$ cat giris.log || less giris.log || more giris.log
< 10:01 ali basarili / 10:02 root HATALI / 10:02 root HATALI
! cat dosyayı olduğu gibi basar. Büyük dosyada less daha rahattır.
= Arama ve boru: grep
^grep kelime dosya^, içinde kelime geçen satırları yazar. Arama büyük küçük harfe duyarlıdır.
| grep HATALI giris.log       eşleşen satırlar
| grep -i hatali giris.log    harf büyüklüğüne bakma
| grep -c HATALI giris.log    satırları göster değil, say
| grep -v basarili giris.log  geçmeyen satırlar
^|^ (boru) soldaki komutun çıktısını sağdakine girdi yapar:
| cat giris.log | grep HATALI | wc -l
Dosyayı oku, HATALI olanları süz, satır sayısını ver. Güvenlik analizinde yapılan işin çoğu bu üçlüdür: oku, süz, say.
K: giris.log içinde HATALI geçen satırları bul
$ grep HATALI giris.log || grep "HATALI" giris.log || cat giris.log | grep HATALI || grep 'HATALI' giris.log
< 10:02 root HATALI
< 10:02 root HATALI
! Olay incelemesinin yarısı grep ile geçer.
K:+ giris.log içindeki HATALI satırlarının sayısını grep'in kendi seçeneğiyle veren komutu yaz
$ grep -c HATALI giris.log || grep -c "HATALI" giris.log || grep HATALI giris.log -c || grep HATALI -c giris.log || grep HATALI giris.log | wc -l || cat giris.log | grep HATALI | wc -l
< 2
! -c, count (say) demektir.
= Tehlikeli kopyala-yapıştır
İnternetten ya da bir AI'dan aldığın komutu anlamadan çalıştırma. ^rm -rf^ sormadan siler. ^curl adres | bash^ ise internetten gelen kodu okumadan çalıştırır.
=+ ClickFix saldırısı
Sahte bir doğrulama kutusu "Win+R'ye bas, Ctrl+V yap, Enter'a bas" der. Düğmeye bastığında sayfa **panona** gizlice bir komut kopyalamıştır. Win+R, Windows'un Çalıştır penceresidir, yapıştırdığın şey doğrudan çalışır. Komut genelde PowerShell ile internetten zararlı indirir ve tarayıcıdaki parola ile çerezleri çalar.
Tarayıcı bir sitenin bilgisayarında program çalıştırmasını engeller. ClickFix bu engeli, komutu **sana** çalıştırtarak aşar. Gerçek CAPTCHA'lar sayfanın içinde biter, senden hiçbir zaman sistem penceresi açmanı istemez.
? Bir site "insan olduğunu doğrulamak için Win+R'ye bas ve şunu yapıştır" diyor. Bu ne?
+ Bana kendi elimle zararlı kod çalıştırtmak
- Normal doğrulama
- Windows güncellemesi
! Buna ClickFix denir. Hiçbir gerçek doğrulama komut yapıştırtmaz.
=* Aklında kalsın
• ^pwd^ neredeyim, ^ls^ ne var, ^cd^ git, ^cat^ oku.
• ^grep^ satır süzer, ^|^ bir komutun çıktısını ötekine verir.
• Anlamadığın komutu çalıştırma, özellikle ^| bash^ ve ^rm -rf^ içerenleri.
• Hiçbir gerçek doğrulama senden Win+R ile komut yapıştırmanı istemez.
G: Tarayıcıda overthewire.org sitesindeki Bandit oyununun 0. seviyesini oku. Ücretsiz ve yasal, terminali oynayarak öğretir. Windows'ta PowerShell'den ^ssh^ ile bağlanabilirsin.

# İzinler: kim neye dokunur?
=* Bu derste ne çözüyoruz?
Bir sunucuda on kişi çalışıyor ve maaş dosyası da orada. Muhasebe okuyabilmeli, yalnız Ali değiştirebilmeli, diğerleri hiç görmemeli. Linux bunu dokuz harfle anlatır: ^rw-r-----^.
Bu derste o dokuz harfi okumayı ve sayıya çevirmeyi öğreneceksin. Asıl kazanım ise şu soru olacak: **kim, neye, hangi işlemi yapabilir?** AI ajanına yetki verirken de aynı soruyu soracaksın.
= Oku, yaz, çalıştır
Linux'ta her dosyanın üç izni var: **r** oku, **w** yaz, **x** çalıştır. Bunlar üç gruba ayrı verilir: **sahip**, **grup**, **diğerleri**.
| -rw-r-----  ali muhasebe  maaslar.csv
| sahip: rw-   grup: r--   diğer: ---
=+ İzin satırını okumak
^ls -l^ çıktısındaki ilk on karakter:
| -  rw-  r--  ---
Birinci karakter tür: ^-^ dosya, ^d^ klasör. Sonra üçlü üçlü **sahip**, **grup**, **diğerleri**. Harf varsa izin var, tire varsa yok. Sıra hep r, w, x.
Klasörlerde anlam değişir: ^r^ içindekilerin adını listeleme, ^w^ içinde dosya oluşturma ve silme, ^x^ klasöre girme iznidir. Yani dosyaya yazma iznin olmasa bile, klasöre yazma iznin varsa dosyayı silebilirsin.
Kontrol sırası önemlidir: sahibiysen yalnız sahip üçlüsüne, değilsen ve gruptaysan yalnız gruba bakılır.
? ^-rw-r----- ali muhasebe maaslar.csv^ dosyasını muhasebe grubundaki biri ne yapabilir?
+ Sadece okuyabilir
- Okur ve değiştirir
- Hiçbir şey yapamaz
! Grup kısmı r--, yani yalnız okuma.
= Sayıyla izin
r=4, w=2, x=1. Topla: rw = 6, rx = 5, rwx = 7. ^chmod 640 dosya^ demek: sahip 6 (rw), grup 4 (r), diğer 0.
=+ Sayıya çevirme örnekleri
Her üçlü ayrı toplanır, r=4, w=2, x=1:
| rwx r-x r-x  = 755   program ve klasörler için yaygın
| rw- r-- r--  = 644   herkesin okuyabildiği dosya
| rw- r-- ---  = 640   sahip yazar, grup okur
| rw- --- ---  = 600   yalnız sahip
Uygulaması ^chmod 640 rapor.csv^ şeklindedir. Sahibi değiştirmek için ^chown deniz rapor.csv^ kullanılır.
SSH özel anahtarı başkası tarafından okunabiliyorsa ^ssh^ onu kullanmayı reddeder, o yüzden anahtarlar 600 yapılır.
K: "Sahip okusun-yazsın, başka kimse dokunmasın" için üç haneli sayı kaçtır?
$ 600 || chmod 600
! SSH özel anahtarların tam da böyle, 600 olmalı.
K: gizli.key dosyasını yalnız sahibi okuyup yazabilsin (600). Komutu yaz
$ chmod 600 gizli.key
< (izin değişti)
! chmod = change mode.
? ^chmod 777^ neden kötü bir alışkanlık?
+ Herkese okuma, yazma, çalıştırma verir
- Dosyayı siler
- Dosyayı şifreler ve parolasını kimseye söylemez
! "Çalışmıyor, 777 yapayım" sorunu çözmez, kapıyı söker.
=~ Bir süreç hangi yetkiyle çalışır?
Dosya izinleri kullanıcıya göredir. Bir program başlatıldığında, onu başlatan kullanıcının kimliğini alır. Bu yüzden web sunucusu ^root^ ile başlatılırsa, sunucudaki tek bir açık bütün makineyi verir. Doğrusu, yalnız kendi klasörünü okuyabilen ayrı bir kullanıcı açmaktır, örneğin ^www-data^.
^sudo komut^, tek bir komutu yönetici yetkisiyle çalıştırır ve bunu kayda geçirir. Kimin hangi komutu sudo ile çalıştırabileceği bir listede yazar.
Düşük yetkili kullanıcıdan yöneticiye çıkmaya **yetki yükseltme (privilege escalation)** denir. Sık görülen yollar: yaması eksik çekirdek, herkesin yazabildiği ama root'un çalıştırdığı bir betik, sudo listesinde gereğinden geniş bir satır.
?~ Root'un her gece çalıştırdığı betiğin izni 777. Neden ciddi bir açık?
+ Herkes betiği değiştirip komutunu root'a çalıştırtabilir
- Betik 777 olduğu için gece çalışmadan önce kendini siler
- Betiğin içeriği internette kendiliğinden yayınlanır
! Dosyaya yazabilen, onu çalıştıranın yetkisini ödünç almış olur.
= Aynı fikir AI'da
Bir AI asistanına "şirket sürücüsüne erişim" verdiğinde bu soruyu sorarsın: okuma mı, yazma mı? Hangi klasör? Kimin adına? İzin mantığı değişmez, sadece kullanıcı artık bir model olur.
? Asistan sadece rapor özetleyecek. Hangi izni verirsin?
+ Yalnız rapor klasöründe okuma
- Tüm sürücüde okuma ve yazma
- Yönetici hesabı, sorun çıkmasın
! İşe yetecek en dar izin.
=+ Yetki neden birikir?
Kişi departman değiştirir, yeni izinler eklenir, eskiler alınmaz. Proje için açılan geçici erişim unutulur. Yıllar sonra o hesabın yetkisi kimsenin planlamadığı kadar geniştir. Adı **privilege creep**. Hesap ele geçirilirse saldırgan bunların hepsini alır.
Üç önlem: izne **bitiş tarihi** koymak, belirli aralıkla **erişim gözden geçirmesi** yapmak, yetkiyi kişiye değil **role** vermek. Rol değişince eski rolün izinleri birlikte gider.
D: Bir izin geçici olarak lazımsa, iş bitince geri almak gerekir.
! Unutulan izinler zamanla birikir. Buna yetki birikmesi (privilege creep) denir.
=* Aklında kalsın
• Üç grup sırayla: sahip, grup, diğerleri. Her birinde r, w, x.
• r=4, w=2, x=1. ^640^ = sahip okur yazar, grup okur, diğerleri hiçbir şey.
• ^777^ sorunu çözmez, herkese her izni verir.
• Yetki zamanla birikir. Süre koy, düzenli gözden geçir, geri al.
G: Windows'ta bir dosyaya sağ tıkla, Özellikler > Güvenlik sekmesinde kimin ne yapabildiğini oku.

# Güvenlikçi gibi düşünmek
=* Bu derste ne çözüyoruz?
Şimdiye kadar parçaları öğrendin. Bu ders bir güvenlikçinin bu parçalara nasıl baktığını anlatıyor. Aynı ekrana bakan kullanıcı "çalışıyor mu?" diye sorar. Güvenlikçi "amacı dışında kullanılırsa ne olur?" diye sorar.
Bunu rastgele yapmayız. Neyi koruduğumuzu üç hedefle, neyin önce düzeltileceğini riskle, nasıl korunacağını katmanlarla belirleriz. Dersin sonunda sıradan bir kargo botu için kendi saldırı listeni çıkarabileceksin.
= Üç hedef: gizlilik, bütünlük, erişilebilirlik
**Gizlilik:** yetkisiz kimse görmesin. **Bütünlük:** yetkisiz kimse değiştirmesin. **Erişilebilirlik:** lazım olunca çalışsın. İngilizcesi **CIA üçlüsü** (confidentiality, integrity, availability).
M: Olayı zarar gören hedefle eşleştir
Müşteri listesi sızdı :: Gizlilik
Fatura tutarı gizlice değişti :: Bütünlük
Site saldırıyla çöktü :: Erişilebilirlik
= Zafiyet, tehdit, risk
**Varlık:** korunan şey, örneğin müşteri veritabanı.
**Zafiyet:** varlıktaki zayıflık, örneğin yamalanmamış sunucu.
**Tehdit:** zafiyeti kullanabilecek kişi ya da olay, örneğin fidye çetesi.
**Risk:** bunun gerçekleşme olasılığı ile vereceği zararın birleşimi.
| risk ≈ olasılık × etki
Örnek, 1-5 ölçeğinde: internete açık ödeme sunucusunda bilinen açık, olasılık 5 × etki 5 = 25. İçinde veri olmayan, internete kapalı test makinesinde aynı açık, 1 × 1 = 1. Açık aynı, risk farklı. Önce ilki düzeltilir.
? Veri içermeyen, internete kapalı bir test makinesinde kritik açık var. Risk?
+ Düşük, hem ulaşmak zor hem etkisi az
- En yüksek, çünkü açığın kendisi kritik
- Sıfır, test makinelerinde risk olmaz
! Düşük ama sıfır değil: makine iç ağa bağlıysa sıçrama noktası olabilir.
= Derinlemesine savunma
Her kontrolün bir gün başarısız olacağını kabul edip arkasına başka bir kontrol koyarsın. Kontroller üç türdür:
**Önleyici:** olmasını engeller (2FA, yama, yetki sınırı).
**Tespit edici:** olduğunu haber verir (kayıt, uyarı).
**Düzeltici:** zararı geri alır (yedek, oturum iptali).
Çalınan parola senaryosu: 2FA girişi durdurur. O da aşılırsa yeni cihaz uyarısı gelir. Fark edilmezse dar yetki yüzünden saldırgan az şeye ulaşır. Yedek, sildiklerini geri getirir. Katmanların **farklı türden** olması gerekir. Aynı türden üç kontrol aynı yöntemle aşılabilir.
? Hangisi derinlemesine savunmadır?
+ Güçlü parola + 2FA + giriş uyarısı + dar yetki
- Çok çok uzun tek bir parola
- Piyasadaki en pahalı ve en çok övülen tek antivirüsü almak
! Katmanlar birbirinin hatasını örter.
= Saldırgan sorusu
Bir şeye bakınca iki soru sor: "Bu nasıl çalışır?" ve "**Bunu amacı dışında nasıl kullanırım?**" İkincisi mesleğin ta kendisi.
=+ Kötüye kullanım senaryosu yazmak
Normal senaryo: "Kullanıcı kendi sipariş numarasını yazar, adresini görür." Güvenlikçi cümledeki her varsayımı tersine çevirir:
**Kendi** numarası mı? Başkasınınkini yazarsa?
Numaralar **sıralı** mı? 1041'den sonra 1042 varsa program yazıp hepsini denerim.
Kaç kez deneyebilirim? Sınır yoksa bütün müşteri adreslerini çekerim.
Numara yerine metin yazarsam ne olur?
Bu tür yazıya **abuse case** denir. Tek tek denenecek test listesi doğrudan buradan çıkar.
? Bir kargo botu "sipariş numarası söyle, adresi söyleyeyim" diyor. Saldırgan ne dener?
+ Başka sipariş numaraları yazmayı
- Bota teşekkür etmeyi
- Kendi adresini değiştirmeyi
! Numara tahmin edilebiliyorsa başkalarının adresleri sızar. Bir sonraki çağda bunun adını öğreneceksin.
Y: %100 güvenli bir sistem kurulabilir.
! Güvenlik, riski kabul edilebilir düzeye indirmektir. "Tamamen güvenli" diyene şüpheyle bak.
=* Aklında kalsın
• Üç hedef: gizlilik, bütünlük, erişilebilirlik.
• risk ≈ olasılık × etki. Açığın kendisi risk değildir.
• Katmanlar farklı türden olsun: önleyen, fark eden, geri alan.
• Normal kullanım cümlesindeki her varsayımı tersine çevir, test listen oradan çıkar.
G: Evini bir sistem gibi düşün: 3 zafiyet, 3 tehdit yaz, riskine göre sırala. İlk risk analizini yaptın.

# Trafiği ve kayıtları okumak
=* Bu derste ne çözüyoruz?
Bir sunucuya gece boyunca saldırıldı. Saldırgan gitti, ama iz bıraktı: her bağlantı ve her istek bir yere yazıldı. Güvenlikte işin büyük kısmı bu izleri okuyup hikâyeyi yeniden kurmaktır.
Bu derste önce bir paketin iç içe katmanlarını, sonra gerçek biçimde yazılmış kayıt satırlarını okuyacaksın. Sonunda birkaç satıra bakıp "burada parola deneniyor, şurada giriş başarılı olmuş" diyebileceksin.
= Paket iç içe dört zarftır
Tarayıcının yolladığı istek ağa çıkmadan önce katman katman sarılır:
| [Ethernet: hangi cihaz] [IP: hangi makine] [TCP: hangi port] [TLS/HTTP: içerik]
**Ethernet / Wi-Fi:** Aynı yerel ağdaki cihazı **MAC adresiyle** bulur. Her yönlendiricide bu zarf açılıp yenisi takılır.
**IP:** Kaynak ve hedef IP. Yol boyunca hedef aynı kalır.
**TCP ya da UDP:** Port numaraları.
**Uygulama:** HTTP, DNS gibi asıl mesaj. HTTPS'te bu kısım şifrelidir.
Trafiği izleyen kişi dış zarfları her zaman okur. Şifreleme yalnız en içtekini gizler. Bu yüzden HTTPS'te bile **kim, kiminle, ne zaman, ne kadar** konuştu görünür.
M: Bilgiyi katmanıyla eşleştir
MAC adresi :: Ethernet / Wi-Fi
Hedef makine 203.0.113.10 :: IP
Port 443 :: TCP
GET /giris :: Uygulama (HTTP)
= TCP ve UDP
**TCP** önce bağlantı kurar, her parçayı numaralar, kaybolanı yeniden ister. Web, mail ve SSH bunu kullanır.
**UDP** bağlantı kurmaz, yollar ve unutur. Hızlıdır, kayıp olabilir. DNS sorgusu, görüntülü görüşme ve oyunlar kullanır. HTTP/3 de UDP üstünde çalışır, ama kayıp kontrolünü kendisi yapar.
Güvenlikte bir farkı var. UDP'de el sıkışma olmadığı için gönderen adresi **sahte** yazılabilir. Saldırgan, kurbanın adresini yazıp binlerce DNS sunucusuna küçük soru yollar, büyük cevaplar kurbana gider. Çok sayıda kaynaktan trafik yollayıp hizmeti durdurmaya **DDoS** denir, bu türünün adı **yansıtmalı DDoS**tur. TCP'de sahte adresle bağlantı tamamlanamaz, çünkü SYN-ACK cevabı saldırgana gelmez.
? Sahte gönderen adresiyle saldırı neden UDP'de daha kolaydır?
+ UDP'de bağlantı kurma adımı yoktur, adres doğrulanmaz
- UDP paketleri şifreli olduğu için kimse adresi göremez
- UDP yalnız yerel ağda çalıştığı için denetlenmez
! TCP'de üç adımlı el sıkışma, karşı tarafın gerçekten o adreste olduğunu gösterir.
= Wireshark'ta görülen
**Wireshark**, ağ kartından geçen paketleri gösteren ücretsiz programdır. Sade bir çıktı:
| No  Zaman  Kaynak        Hedef          Protokol  Bilgi
| 1   0.000  192.168.1.20  192.168.1.1    DNS       A? ornek.com
| 2   0.018  192.168.1.1   192.168.1.20   DNS       A 203.0.113.10
| 3   0.020  192.168.1.20  203.0.113.10   TCP       50122 → 443 [SYN]
| 4   0.041  203.0.113.10  192.168.1.20   TCP       443 → 50122 [SYN, ACK]
| 5   0.041  192.168.1.20  203.0.113.10   TCP       50122 → 443 [ACK]
| 6   0.043  192.168.1.20  203.0.113.10   TLS       Client Hello (SNI=ornek.com)
Önceki derslerde öğrendiğin her şey burada sırayla duruyor: isim soruldu, IP geldi, üç adımlı bağlantı kuruldu, şifreleme başladı. 6. satırda site adının (SNI) açık okunduğuna dikkat et.
Süzgeç yazarak ararsın: ^dns^, ^tcp.port == 443^, ^ip.addr == 203.0.113.10^.
Kendi cihazının trafiğini izlemek serbesttir. Başkalarının trafiğini izinsiz kaydetmek suçtur.
S: Bir siteye bağlanırken paketlerin sırası
> DNS sorusu: ornek.com'un IP'si ne?
> DNS cevabı
> TCP SYN
> TCP SYN-ACK ve ACK
> TLS Client Hello
= Web erişim kaydını okumak
Web sunucusu her isteği bir satır olarak yazar. Bu satırlara **kayıt satırı (log)** denir:
| 198.51.100.7 - - [25/Dec/2026:02:14:07 +0300] "POST /giris HTTP/1.1" 401 512 "-" "python-requests/2.32"
Soldan sağa: **IP**, zaman, **metot ve yol**, **durum kodu**, cevabın bayt boyu, nereden geldiği, **istemci adı (User-Agent)**.
Bu tek satır şunu söylüyor: gece 02:14'te bir **program** (tarayıcı değil) giriş denedi ve reddedildi. İstemci adı kolayca değiştirilebilir, bu yüzden kanıt değil ipucudur.
Tek satır çoğu zaman masumdur. Anlam, satırların **örüntüsünden** çıkar: aynı IP'den dakikada 300 tane 401, hikâyeyi değiştirir.
= Üç örüntü tanı
Denenen kullanıcı adı istek satırında değil gövdede gider, bu yüzden web erişim kaydında görünmez. Aşağıdaki ^kullanici=^ bilgisi, uygulamanın kendi tuttuğu **giriş kaydından** gelir.
**Kaba kuvvet (brute force):** Tek hesap, çok parola.
| 198.51.100.7  POST /giris  kullanici=ali   401   × 300
**Parola püskürtme (password spraying):** Çok hesap, tek yaygın parola. Hesap başına bir deneme olduğu için "5 hatada kilitle" kuralına takılmaz.
| 198.51.100.7  POST /giris  kullanici=ali   401
| 198.51.100.7  POST /giris  kullanici=ayse  401
| 198.51.100.7  POST /giris  kullanici=can   200   ← dikkat
**Tarama:** Var olmayan sayfaları deneme.
| 198.51.100.7  GET /.env        404
| 198.51.100.7  GET /admin       404
| 198.51.100.7  GET /backup.zip  200               ← dikkat
En önemli satır, yüzlerce 401 ya da 404 içindeki **tek 200** satırıdır. Saldırının tuttuğu an odur. İncelemeye oradan başlar, o andan sonra aynı IP ve aynı hesap ne yaptı diye bakarsın.
H: Hangi satır önce incelenmeli?
. 02:14:07 POST /giris kullanici=ali 401
. 02:14:08 POST /giris kullanici=ayse 401
* 02:14:09 POST /giris kullanici=can 200
. 02:14:10 POST /giris kullanici=derya 401
! Püskürtme tuttu. Can'ın hesabı artık saldırganda olabilir: oturumunu kapat, sonraki işlemlerine bak.
? "5 hatalı denemede hesabı kilitle" kuralı parola püskürtmeyi neden durdurmaz?
+ Her hesapta yalnız bir iki deneme yapılır, sınır dolmaz
- Püskürtmede parola gönderilmez, yalnız kullanıcı adı denenir
- Kilitleme kuralı yalnız gündüz saatlerinde çalışır
! IP başına ve bütün hesaplar toplamında da saymak gerekir.
= Komutla özet çıkarmak
Kayıt dosyası büyükse gözle değil komutla bakarsın. En çok 401 alan IP'ler:
| grep " 401 " erisim.log | cut -d' ' -f1 | sort | uniq -c | sort -rn | head
Parça parça: ^grep^ 401 satırlarını süzer. ^cut -d' ' -f1^ boşluktan bölüp ilk sütunu, yani IP'yi alır. ^sort^ sıralar. ^uniq -c^ **yan yana** aynı satırları sayar, bu yüzden önce sort gerekir. ^sort -rn^ sayıya göre büyükten küçüğe dizer. ^head^ ilk 10 satırı gösterir.
|     312 198.51.100.7
|       4 192.0.2.44
|       2 203.0.113.9
Kural aynı kalır: süz, sütun al, say, sırala. Sütunu değiştirince "en çok istenen sayfa" ya da "en çok denenen hesap" raporu çıkar.
? ^sort | uniq -c^ sırasında sort neden önce gelir?
+ uniq yalnız yan yana duran aynı satırları birleştirir
- sort olmadan uniq dosyayı kalıcı olarak siler
- uniq yalnız sayılarla çalışır, sort metni sayıya çevirir
! Sıralanmamış listede aynı IP dağınık durur ve her parçası ayrı sayılır.
=* Aklında kalsın
• Şifreleme içeriği gizler. Kimin kiminle ne kadar konuştuğu görünür kalır.
• TCP bağlantıyı doğrular, UDP doğrulamaz.
• Kayıtta anlam tek satırda değil örüntüdedir.
• Yüzlerce hatanın içindeki tek 200'ü bul.
• Süz, sütun al, sırala, say.
G: Wireshark kur, ^dns^ süzgecini yaz ve bir siteye gir. Tek sayfa için kaç farklı alan adı sorulduğunu say.

# Bir sızmanın anatomisi
=* Bu derste ne çözüyoruz?
Haberlerde "şirket hacklendi" diye tek cümle okursun. Gerçekte bu, günler ya da haftalar süren küçük adımların toplamıdır. Her adımın amacı, izi ve durdurma yolu ayrıdır.
Bu derste küçük bir şirkete yapılan saldırıyı baştan sona izleyeceğiz. Şirketin çalışanları evden **VPN** ile bağlanıyor: uzaktaki bilgisayarı şifreli bir hatla şirket ağına alan hizmet. Kelimeler sektörün ortak dilidir ve AI saldırılarını anlatırken de aynıları kullanılır.
= Zincir ve ortak dil
**MITRE ATT&CK**, gerçek saldırılardan çıkarılmış, herkesin kullandığı bir katalogdur. Saldırganın **amacına** taktik, o amaca ulaşma **yoluna** teknik der. Başlıca taktikler sırayla:
| keşif               hedef hakkında bilgi toplama
| ilk erişim          içeri ilk adım
| kalıcılık           geri dönebilmek
| yetki yükseltme     daha güçlü hesap
| yatay hareket       başka makineye geçme
| toplama ve sızdırma veriyi bulup dışarı çıkarma
| etki                şifreleme, silme, durdurma
Sıra her olayda birebir böyle olmaz, bazı adımlar atlanır ya da tekrarlanır.
M: Eylemi taktiğiyle eşleştir
LinkedIn'den çalışan listesi çıkarmak :: Keşif
Oltalama mailiyle parola almak :: İlk erişim
Muhasebe bilgisayarından sunucuya geçmek :: Yatay hareket
Müşteri tablosunu dışarı yollamak :: Sızdırma
= Olay: 1. ve 2. gün
**Keşif.** Saldırgan şirketin iş ilanını okur: "VPN ve SAP bilen destek uzmanı". **SAP**, büyük şirketlerin muhasebe, satın alma ve stok yazılımıdır. Böylece kullanılan sistemleri öğrendi. LinkedIn'den 12 çalışanın adını, bir mailden adres biçimini bulur: ad.soyad@sirket.com.
**İlk erişim.** Üç kişiye "VPN parolanızın süresi doluyor" maili atar. Biri sahte sayfaya parolasını ve uygulama kodunu yazar. Saldırgan kodu 30 saniye içinde gerçek VPN'e girer.
Bu noktada hiçbir yazılım açığı kullanılmadı. Sistemler geçerli kullanıcı ve geçerli kod gördü.
Nerede durabilirdi? **Passkey** olsaydı sahte sayfada çalışmazdı. "Bu hesap ilk kez yurt dışından bağlandı" uyarısı olsaydı aynı gün fark edilirdi.
= Olay: 3. ile 9. gün
**Kalıcılık.** Saldırgan hesaba kendi doğrulama uygulamasını da ekler. Artık parola değişse bile bir yolu var.
**Yetki yükseltme.** Ortak klasörde ^yedek.bat^ adlı bir Windows betiği bulur. İçinde yedek hesabının parolası düz yazıyla durur ve o hesap yönetici grubundadır.
**Yatay hareket.** Bu hesapla dosya sunucusuna, oradan muhasebe sunucusuna geçer. Kendi zararlısını yüklemez, Windows'un hazır araçlarını kullanır. Buna **araziyle geçinmek (living off the land)** denir ve imzaya bakan antivirüs hiçbir şey görmez.
**Sızdırma.** 40 GB veriyi sıkıştırıp gece bir bulut depolama hizmetine yollar. Adres bilindik olduğu için güvenlik duvarı izin verir.
Dikkat et: tek büyük açık yok. Betikteki parola, fazla yetkili yedek hesabı ve bakılmayan gece trafiği **üst üste** bindi.
S: Olayı sırala
> İş ilanı ve LinkedIn'den bilgi toplandı
> Sahte VPN sayfasıyla parola ve kod alındı
> Hesaba ikinci bir doğrulama uygulaması eklendi
> Betikte bulunan yönetici parolası kullanıldı
> Veri gece dışarı yollandı
H: Yetki yükseltmeyi mümkün kılan hata hangisi?
. Çalışan listesi LinkedIn'de görünüyordu
* yedek.bat içinde yönetici parolası düz yazıyla duruyordu
. Şirket bulut depolama kullanıyordu
. İş ilanında VPN kelimesi geçiyordu
! Parola betikte durmasaydı ya da yedek hesabı yönetici olmasaydı saldırgan küçük bir hesapta kalırdı.
= Savunan taraf ne görür?
Şirketi savunan tarafa **mavi takım (blue team)** denir. Kayıtları tek yerde toplar, bu merkezin adı **SIEM**'dir. Orada **uyarı kuralları** çalışır, çıkan uyarılara **SOC** adı verilen ekip bakar.
Bu olayda ayrı ayrı masum duran beş iz vardı:
| gün 2  yeni ülkeden VPN girişi
| gün 2  hesaba yeni doğrulama cihazı eklendi
| gün 4  yedek hesabı, normalde girmediği bilgisayardan oturum açtı
| gün 6  muhasebe sunucusuna mesai dışı bağlantı
| gün 9  gece 40 GB giden veri
Tek başına her biri açıklanabilir. **Aynı hesapta 10 dakika içinde** ilk ikisi görülürse açıklamak zordur. İyi kural, olayları birbirine bağlayan kuraldır.
Saldırganın içeride fark edilmeden kaldığı süreye **bekleme süresi (dwell time)** denir. Savunmanın başarısı büyük ölçüde bu süreyle ölçülür.
? Hangi uyarı kuralı bu saldırıyı en erken ve en az boş alarmla yakalardı?
+ Yeni ülkeden giriş ve hemen ardından yeni doğrulama cihazı eklenmesi
- Şirkette herhangi bir çalışanın VPN'e bağlanması
- Bir çalışanın mesai saatinde dosya sunucusunu açması
! İlk kural iki seyrek olayı bağlar. Diğer ikisi her gün yüzlerce kez olur.
= Aynı zincir AI ajanında
Taktikler değişmez, teknikler değişir:
| keşif           "hangi araçların var?" diye sormak
| ilk erişim      ajanın okuyacağı maile talimat koymak
| kalıcılık       talimatı ajanın hafızasına yazdırmak
| yetki yükseltme ajanın geniş yetkisini kullanmak
| yatay hareket   ajandan başka ajana ya da sisteme geçmek
| sızdırma        veriyi bir resim adresinin içinde yollamak
Bu tablonun her satırını ilerideki derslerde ayrı ayrı açacağız. MITRE'nin AI için hazırladığı benzer katalogun adı **ATLAS**'tır.
? Ajanın hafızasına zararlı not yazdırmak hangi taktiğe karşılık gelir?
+ Kalıcılık
- Keşif
- Etki
! Not durdukça saldırganın etkisi yeni oturumlarda da sürer.
=* Aklında kalsın
• Taktik amaç, teknik yoldur.
• Sızma tek açık değil, üst üste binen küçük hatalardır. Biri kırılırsa zincir durabilir.
• Saldırgan çoğu zaman geçerli hesap ve hazır araçlarla ilerler.
• İyi uyarı, seyrek olayları birbirine bağlar.
G: attack.mitre.org sitesinde "Initial Access" sütununu aç, üç tekniğin açıklamasını oku ve her biri için bir önlem yaz.
`);
