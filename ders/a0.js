/* Biçim: # ders | = bilgi kartı | ? çoktan seçmeli (+ doğru, - yanlış) | D:/Y: doğru-yanlış | M: eşleştir (a :: b)
   S: sırala (> adım) | K: yaz ($ kabul edilen, < çıktı) | H: şüpheliyi bul (* şüpheli, . temiz) | ! açıklama | G: gerçek görev
   Sonradan eklenen kart =+ ?+ K:+ diye yazılır. =* ise dersin giriş ve özet kartıdır. Hepsi kendi numarasını alır, eski kartların kaydı bozulmaz. */
(window.RAW = window.RAW || []).push(String.raw`
# Bilgisayar ne ki?
=* Bu derste ne çözüyoruz?
Bir dosyaya tıklıyorsun ve ekranda bir şey açılıyor. Bu derste o arada tam olarak ne olduğunu göreceksin: dosya nereden okunuyor, nereye kopyalanıyor, kim çalıştırıyor.
Neden önemli? Saldırgan da aynı yolu kullanır. Kendi komutlarını bu yolun bir yerine sokmaya çalışır. Yolu bilmezsen nerede durdurulacağını da bilemezsin.
Üç kelimeyi oturtacağız: **işlemci**, **RAM**, **disk**. Sonra her programın ortak yapısına geçeceğiz: girdi alır, işler, çıktı verir.
= Bilgisayar komut çalıştıran bir makinedir
Bilgisayarın yaptığı tek iş, sırayla verilen **komutları** çalıştırmaktır. Bir komut çok küçüktür: "şu iki sayıyı topla", "şu sonucu belleğe yaz", "sonuç sıfırsa şu komuta atla". Oyun, tarayıcı, yapay zeka, hepsi bu küçük komutların milyarlarcasından oluşur.
Makine komutun **amacını** bilmez. Komut geçerliyse çalıştırır, dosyayı silmek de dahil. Güvenlik açıklarının çoğu bu yüzden vardır: saldırgan makineyi bozmaz, ona geçerli ama sahibinin istemediği komutları çalıştırtır.
= İşlemci, RAM, disk
**İşlemci (CPU)** komutları çalıştırır. 4 GHz hız, saniyede 4 milyar saat vuruşu demektir.
**RAM**, çalışan programın komutlarını ve o anki verisini tutar. Çok hızlıdır, ama elektrik kesilince içeriği kaybolur.
**Disk (SSD/HDD)** dosyaları kalıcı saklar. RAM'den çok daha yavaştır, kapatınca silinmez.
Bir programa çift tıkladığında: program dosyası diskten okunur, RAM'e kopyalanır, işlemci RAM'deki komutları sırayla çalıştırır. Çalışan bu kopyaya **süreç (process)** denir.
? Bilgisayarı kapattın. Hangisindeki bilgi uçar?
+ RAM
- Disk
- Klavye
! RAM geçicidir. Kaydetmediğin yazının kaybolması bu yüzden.
M: Parçayı göreviyle eşleştir
İşlemci (CPU) :: Komutları çalıştırır
RAM :: Çalışan programın geçici verisini tutar
Disk :: Dosyaları kalıcı saklar
Süreç (process) :: Programın çalışan hali
! Program diskteki dosyadır. Çalıştırınca RAM'de bir süreç olur.
=+ Bunun güvenlikteki karşılığı
Parola yazdığında, parola bir süre RAM'de açık halde durur. Bilgisayara giren zararlı bir program, yetkisi yeterse başka süreçlerin belleğini okuyup parolayı alabilir. **Disk şifrelemesi**, dosyaları anahtarı olmayanın okuyamayacağı biçimde saklar. Ama dosyan diskte şifreli olsa bile, açıp okuduğun anda RAM'de şifresizdir.
Bu yüzden verinin üç hali ayrı ayrı korunur: **durağan** (diskte), **aktarımda** (ağda), **kullanımda** (RAM'de).
?+ Diski şifreli bir bilgisayar açık ve belge ekranda. Zararlı program belgeyi okuyabilir mi?
+ Okuyabilir, belge o an RAM'de şifresizdir
- Okuyamaz, disk şifrelemesi belgeyi her durumda korur
- Yalnız internet bağlantısı varsa okuyabilir
! Disk şifrelemesi, kapalı ya da çalınmış cihazı korur. Açık oturumdaki zararlıya karşı başka önlem gerekir.
D: Bilgisayar, yanlış da olsa verilen talimatı uygular.
! Ne dersen onu yapar, ne demek istediğini değil. Saldırgan da tam bunu kullanır: makineye kendi talimatını yedirir.
=~ Kaynak koddan çalışan programa
Programcı, insanın okuyabildiği **kaynak kodu** yazar. İşlemci bunu anlamaz, yalnız sayılardan oluşan **makine kodunu** çalıştırır. Aradaki çeviri iki yolla yapılır.
**Derleme:** Kod önceden bütünüyle çevrilir, ortaya .exe gibi bir dosya çıkar. C ve Rust böyledir. Dosyaya bakan kişi orijinal kodu göremez, makine komutlarını görür.
**Yorumlama:** Kod metin olarak kalır, başka bir program onu okuyup çalışırken yürütür. Python ve tarayıcıdaki JavaScript böyledir.
İkinci yolun güvenlikte önemli bir sonucu var: yorumlayıcı için **metin zaten koddur**. Saldırgan yazdığı metni yorumlayıcıya ulaştırabilirse komut çalıştırmış olur. İleride göreceğin SQL injection, XSS ve prompt injection hep bu kapıdan girer.
?~ Python yorumlayıcısına saldırganın yazdığı bir metin ulaştı. Neden tehlikeli?
+ Yorumlayıcı metni komut olarak çalıştırabilir
- Metin makine koduna çevrilemediği için bilgisayar kilitlenir
- Metin, RAM'deki bütün dosyaları kalıcı olarak siler
! Yorumlanan dilde kod metindir. Derlenmiş programda metin kendiliğinden komuta dönüşmez.
= Girdi, işlem, çıktı
Her program aynı üç adımla yaşar: bir şey **alır** (girdi), onu **işler**, bir şey **verir** (çıktı). Klavyeye basarsın, program hesaplar, ekranda görürsün.
Bunu aklına kazı. En ileri AI saldırısı bile "girdiyle oynayıp çıktıyı değiştirmek"tir.
S: Hesap makinesinde 2+2 yapınca ne olur, sırala
> Tuşlara basarsın (girdi)
> İşlemci toplar (işlem)
> Ekranda 4 yazar (çıktı)
=+ Girdi sandığından geniştir
Klavye tek girdi değildir. Açılan dosya, ağdan gelen paket, USB'deki veri, tarayıcının okuduğu sayfa, hatta dosyanın adı da girdidir. Program bunların hepsini işler.
Saldırgan işlemcine ya da ekranına dokunamaz, ama sana bir dosya yollayabilir ya da siteye bir metin yazabilir. Yani programın çalışmasını dışarıdan etkilemenin yolu **girdidir**. Güvenli program, gelen girdinin beklenen biçimde olduğunu kontrol eder, değilse reddeder.
? Bir saldırgan programı kandırmak istiyor. En kolay dokunabildiği yer neresi?
+ Girdi, çünkü onu dışarıdan herkes verebilir
- İşlemcinin içi
- Ekran, çünkü programın sonucu en son orada görünür
! Güvenliğin bir numaralı kuralı buradan gelir: dışarıdan gelen girdiye güvenme.
=* Aklında kalsın
• Program diskte durur, çalışınca RAM'e kopyalanır, komutlarını işlemci yürütür.
• RAM elektrik gidince boşalır, disk boşalmaz.
• Bilgisayar komutun niyetine bakmaz, geçerliyse çalıştırır.
• Saldırgan içeriye en kolay **girdi** üzerinden ulaşır, bu yüzden her girdi kontrol edilir.
G: Windows'ta Ctrl+Shift+Esc'ye bas, Performans sekmesini aç. CPU, Bellek ve Disk'i canlı izle, sonra bir program açıp hangisinin oynadığına bak.

# Dosya, klasör, uzantı
=* Bu derste ne çözüyoruz?
Sana ^fatura.pdf^ diye bir dosya geldi. Açtın, bilgisayara virüs bulaştı. Oysa PDF açmıştın, nasıl oldu? Büyük ihtimalle dosyanın gerçek adı ^fatura.pdf.exe^ idi ve Windows son kısmı sana göstermedi.
Bu derste dosya adının nasıl okunduğunu, uzantının neyi belirlediğini ve dosyanın gerçek türünün nereden anlaşıldığını öğreneceksin. Sonunda şüpheli bir dosyaya bakıp açmadan karar verebileceksin.
= Dosya nedir?
Diskte adı olan bir bilgi paketidir: fotoğraf, şarkı, yazı, program. **Klasör** ise dosyaları ve başka klasörleri gruplayan kayıttır. Dosyanın içeriği diskte bayt dizisi olarak durur. İşletim sistemi adını, boyutunu, tarihini, sahibini ve diskteki yerini ayrı bir tabloda tutar.
= Uzantı ne yapar?
Adın sonundaki noktadan sonrası uzantıdır: ^tatil.jpg^, ^fatura.pdf^, ^kurulum.exe^. Windows, dosyayı hangi programla açacağına uzantıya bakarak karar verir. .pdf ise PDF okuyucu açılır, .exe ise dosyanın kendisi program olarak çalışır.
Uzantı sadece adın parçasıdır. ^kedi.jpg^ adını ^kedi.txt^ yapman içeriği değiştirmez.
**Çalıştırılabilir** uzantılar: ^.exe .msi .bat .cmd .ps1 .vbs .js .scr .lnk^. Office'te ^.docm^ ve ^.xlsm^ dosyaları da **makro** adı verilen kod taşıyabilir.
? Hangisine çift tıklamak bilgisayarında program çalıştırır?
+ oyun.exe
- kedi.jpg
- notlar.txt
! .exe, .bat, .msi, .ps1 ve .vbs gibi uzantılar kod çalıştırabilir. Kaynağını bilmiyorsan dokunma.
= Klasik numara: çift uzantı
Windows ilk kurulumda bilinen uzantıları gizler. Yani ^fatura.pdf.exe^ sana ^fatura.pdf^ diye görünür. Belge açtığını sanırken program çalıştırırsın.
H: Bu dosyalardan biri tuzak. Hangisi?
. ekstre-kasim.pdf
. logo.png
* siparis-detayi.pdf.exe
. toplanti-notu.txt
! Son uzantı geçerlidir. Bu bir belge değil, program.
= Yol (path)
Dosyanın disk üzerindeki tam yeridir. Windows'ta ^C:\Users\ali\Desktop\not.txt^: C diski, Users klasörü, içinde ali, içinde Desktop, en sonda dosyanın adı. Linux'ta her şey tek kökten başlar: ^/home/ali/not.txt^.
Kökten başlayana **mutlak yol** denir. ^belgeler/not.txt^ ise **göreli yoldur**, o an bulunduğun klasörden başlar. ^..^ bir üst klasör demektir.
Bu, bir saldırının da temelidir: site senden dosya adı alıp ^/site/dosyalar/^ yanına ekliyorsa ve sen ^../../gizli.txt^ yazarsan, izin verilen klasörün dışına çıkarsın. Adı **path traversal**.
? ^C:\Users\ali\Desktop\not.txt^ yolunda dosyanın adı hangisi?
+ not.txt
- Desktop
- ali
! Son parça dosya, öncekiler iç içe klasörlerdir.
=+ Dosyanın gerçek türü: sihirli baytlar
Çoğu dosya biçimi, içeriğinin en başında sabit bir imza taşır:
| MZ            Windows programı (.exe)
| %PDF-         PDF belgesi
| FF D8 FF      JPEG resmi
| PK            ZIP (docx ve xlsx de aslında ZIP'tir)
Güvenlik yazılımları uzantıya değil bu ilk baytlara bakar. Adı ^resim.jpg^ olup ^MZ^ ile başlayan bir dosya, adı değiştirilmiş bir programdır.
?+ ^foto.jpg^ dosyasının ilk iki karakteri MZ. Bu dosya nedir?
+ Uzantısı değiştirilmiş bir Windows programı
- Bozulmuş ama zararsız bir JPEG resmi
- Eski bir kameradan çıkmış, sıkıştırılmamış resim
! JPEG, FF D8 FF ile başlar. MZ çalıştırılabilir dosya imzasıdır.
Y: Bir dosyanın adı .jpg ile bitiyorsa kesinlikle resimdir.
! Uzantı sadece bir etikettir. Güvenlikçiler dosyanın içindeki ilk baytlara (imzasına) bakar.
=* Aklında kalsın
• Türü belirleyen parça **son** noktadan sonrasıdır.
• Uzantı bir addır, kolayca değiştirilir. Gerçek tür dosyanın ilk baytlarındadır.
• ^.exe .bat .ps1 .vbs .lnk^ gibi uzantılar kod çalıştırır.
• Yol, kökten dosyaya kadar olan klasör sırasıdır. ^..^ bir üst klasöre çıkar.
G: Dosya Gezgini'nde Görünüm menüsünden "Dosya adı uzantıları"nı aç. Bu tek ayar seni çift uzantı numarasından korur.

# Program ve işletim sistemi
=* Bu derste ne çözüyoruz?
Aynı bilgisayarda tarayıcı, müzik programı ve banka uygulaması birlikte çalışıyor. Müzik programı neden bankanın bilgilerini okuyamıyor? Çünkü arada izinleri denetleyen bir yazılım var: **işletim sistemi**.
Bu derste izinlerin nasıl işlediğini göreceksin. Ardından programlardaki hataların nasıl açığa dönüştüğüne ve güncellemenin bunu nasıl kapattığına bakacağız. "En az yetki" fikri burada başlıyor ve son derse kadar kullanılacak.
= İşletim sistemi ne yapar?
Windows, Linux, macOS ve Android birer **işletim sistemidir**. Chrome ya da Excel ise onun üstünde çalışan uygulamalardır.
İşletim sisteminin merkezine **çekirdek (kernel)** denir. Donanıma doğrudan yalnız çekirdek erişir. Uygulama dosya okumak isteyince çekirdekten ister, buna **sistem çağrısı** denir. Çekirdek o anda "bu kullanıcının bu dosyaya izni var mı?" diye bakar.
Çekirdek, süreçleri birbirinden de ayırır: normalde bir uygulama ötekinin belleğini okuyamaz.
? Hangisi bir işletim sistemidir?
+ Linux
- Chrome
- Excel
! Chrome ve Excel, işletim sisteminin üstünde çalışan programlardır.
=~ Bir dosya okuma isteği, adım adım
Müzik programı bankanın dosyasını okumak istesin:
| 1. program   → çekirdek : "C:\banka\kayit.db dosyasını aç"
| 2. çekirdek  : bu süreç hangi kullanıcı adına çalışıyor?
| 3. çekirdek  : dosyanın izin listesinde bu kullanıcı var mı?
| 4a. varsa    → programa dosyayı okuyabileceği bir numara verir
| 4b. yoksa    → "erişim reddedildi" hatası döner
Karar programın iyi niyetine bırakılmaz, çünkü diske giden tek yol çekirdekten geçer.
Buradan önemli bir sınır da çıkar. Masaüstünde programların çoğu **aynı kullanıcı** adına çalışır. Zararlı program da senin adına çalışıyorsa, senin okuyabildiğin dosyaları okuyabilir. Telefonlarda durum farklıdır: her uygulama ayrı kullanıcı gibi çalıştırılır, bu yüzden birbirlerinin dosyasını göremezler. Buna **uygulama yalıtımı** denir.
= Normal kullanıcı ve yönetici
**Yönetici** (Windows'ta administrator, Linux'ta **root**) her şeyi yapabilir. Normal kullanıcı sadece kendi alanına dokunur. Zararlı bir program, onu çalıştıran kişinin yetkisi kadar zarar verir.
Bu yüzden herkese ve her programa yalnız **işine yetecek kadar** izin verilir. Bunun adı **en az yetki ilkesidir (least privilege)**.
D: Günlük işte normal kullanıcı hesabı kullanmak, bulaşan bir virüsün zararını azaltır.
! En az yetki ilkesi budur. C2'ye kadar peşimizden gelecek, AI ajanlarında da aynısını kullanacağız.
= Güncelleme neden önemli?
Programlarda hata olur. Bazı hatalar kapı gibi içeri girilmesine yarar, buna **zafiyet** denir. Üretici hatayı kapatınca **yama** (güncelleme) yayınlar. Yama çıkınca saldırganlar da açığın yerini öğrenir ve güncellemeyenleri arar.
S: Bir açığın hayatını sırala
> Programda hata oluşur
> Biri hatayı keşfeder
> Üretici yama yayınlar
> Sen güncellersin ve kapı kapanır
M: Kavramı anlamıyla eşleştir
Zafiyet :: İçeri girmeye yarayan hata
Yama :: Hatayı kapatan güncelleme
Yönetici :: Her yetkisi olan hesap
En az yetki :: İşe yetecek kadar izin
=+ CVE ve sıfırıncı gün
Bilinen her açığa bir numara verilir: ^CVE-2021-44228^ gibi (yıl ve sıra). Şiddeti genelde 0 ile 10 arasında **CVSS** puanıyla yazılır. Açığı kullanıp içeri giren koda **sömürü kodu (exploit)** denir.
Üreticinin henüz yaması olmayan açığa **sıfırıncı gün (zero-day)** denir. Ama saldırıların büyük kısmı, yaması çoktan çıkmış ve yüklenmemiş açıkları kullanır. Yama yayınlanınca saldırganlar eski ve yeni sürümü karşılaştırıp açığın yerini bulabilir.
Uygulama izinlerinde de aynı düşünce geçerlidir: uygulamada açık çıkarsa, saldırgan uygulamaya verdiğin bütün izinleri devralır.
?+ Rehber izni olan bir uygulamada açık bulundu. Saldırgan uygulamayı ele geçirirse ne elde eder?
+ Uygulamanın sahip olduğu izinleri, rehber dahil
- Yalnızca uygulamanın simgesini ve ayar ekranını
- Telefonun tamamını, izinler ne olursa olsun
! Bu yüzden gereksiz izin, sebepsiz yere büyütülmüş zarardır.
? Bir hesap makinesi uygulaması rehberine erişmek istiyor. Ne düşünmelisin?
+ İşine gerekmiyor, izin vermem
- Uygulama bilir, veririm
- Rehberde önemli bir şey yok, fark etmez
! "Bu izin bu iş için gerekli mi?" sorusu, ileride ajan güvenliğinde soracağın sorunun aynısı.
=* Aklında kalsın
• Uygulama donanıma kendisi ulaşmaz, işletim sisteminden ister. İzin kontrolü o anda yapılır.
• Zararlı program, onu çalıştıran hesabın yetkisi kadar zarar verir.
• Açık bulunur, yama çıkar, yüklemeyen açıkta kalır.
• Her izin için sor: bu iş bu izin olmadan yapılamıyor mu?
G: Ayarlar'dan Windows Update'i aç ve bekleyen güncellemeleri yükle. Sonra telefonunda bir uygulamanın izinlerine bakıp gereksiz olanı kapat.

# Sıfırlar ve birler
=* Bu derste ne çözüyoruz?
Bilgisayarın içinde harf, resim ya da ses yoktur. Yalnız iki durumlu elektrik sinyalleri vardır, biz onları 0 ve 1 diye yazarız. Peki "merhaba" yazısı bu iki işaretle nasıl saklanıyor?
Cevap: her harfe bir numara veririz, numarayı da ikilik yazarız. Bu derste bunu elle yapacaksın.
Sonra çok karıştırılan bir ayrıma geleceğiz: bir metni başka biçimde yazmak ile onu gizlemek aynı şey değildir. Base64 birincisidir, şifreleme ikincisi.
= Neden sadece 0 ve 1?
Bilgisayarın içi milyarlarca minik anahtardır: kapalı = 0, açık = 1. Tek anahtara **bit**, 8 bitlik gruba **bayt** denir. Bir bayt 256 farklı değer tutar (0'dan 255'e).
=+ İkilik sayı nasıl okunur?
Her basamak sağdan sola ikiye katlanır: 1, 2, 4, 8, 16, 32, 64, 128. Hangi basamakta 1 varsa o değeri toplarsın.
| 128 64 32 16  8  4  2  1
|   0  1  0  0  0  0  0  1   = 64 + 1 = 65
8 basamağın hepsi 1 ise toplam 255 olur. 0 da sayıldığı için 256 farklı değer çıkar.
Uzun ikilikleri kısa yazmak için **onaltılık (hex)** kullanılır: 0-9 ve A-F. Bir bayt tam iki hex basamaktır, 65 = ^0x41^. Dosya imzalarını hep hex görürsün. Dosyanın içeriğinden hesaplanan kısa parmak izi olan **hash** de hex yazılır, onu A2'de ayrıntısıyla göreceksin.
? 1 bayt kaç bittir?
+ 8
- 2
- 100
! 8 bit = 2 üssü 8 = 256 farklı değer.
=~ Onluktan ikiliğe elle çevirmek
Tersini de yapabilmelisin. Kural: en büyük basamaktan başla, sığıyorsa 1 yaz ve çıkar, sığmıyorsa 0 yaz. Örnek: 77.
| 128 sığar mı? hayır → 0    kalan 77
|  64 sığar mı? evet  → 1    kalan 13
|  32 sığar mı? hayır → 0
|  16 sığar mı? hayır → 0
|   8 sığar mı? evet  → 1    kalan 5
|   4 sığar mı? evet  → 1    kalan 1
|   2 sığar mı? hayır → 0
|   1 sığar mı? evet  → 1    kalan 0
| sonuç: 01001101
Hex için sekizliyi ortadan böl: ^0100^ = 4, ^1101^ = 13 = D. Yani 77 = ^0x4D^, ASCII tablosunda M harfi. A0'ın ikinci dersindeki ^MZ^ imzası diskte tam olarak ^4D 5A^ baytlarıdır.
K:~ 00001010 ikilik sayısı onluk olarak kaçtır?
$ 10
! 8 ve 2 basamakları 1: 8 + 2 = 10.
= Harfler de sayıdır
Bilgisayar harf saklamaz, harfin numarasını saklar. Hangi numaranın hangi harf olduğunu bir tablo belirler. **ASCII** 128 karakter tanımlar: İngilizce harfler, rakamlar, işaretler. **Unicode** ise bütün dillerdeki karakterlere ve emojilere numara verir.
| A = 65 = 01000001
| B = 66 = 01000010
| ş = U+015F
Unicode numarasının bayta nasıl yazılacağını **UTF-8** belirler: ASCII karakterler 1 bayt, ş ve ğ gibi harfler 2 bayt, çoğu emoji 4 bayt tutar. Yanlış tabloyla okunan metin ^ÅŸ^ gibi bozuk görünür.
K:+ 00000110 ikilik sayısı onluk olarak kaçtır?
$ 6
! 4 ve 2 basamakları 1: 4 + 2 = 6.
K: A harfi 65, B harfi 66 ise C harfi kaçtır?
$ 67
! Harfler sıralı sayılardır.
= Kodlama şifreleme değildir
**Base64**, baytları yalnız harf, rakam ve birkaç işaretle yazma yöntemidir. Mail gibi sadece metin taşıyan yerlerden resim ya da dosya geçirmek için kullanılır.
Çalışması: veri 3 baytlık (24 bit) gruplara ayrılır, her grup 6 bitlik 4 parçaya bölünür, her parça 64 karakterlik tablodan bir karaktere çevrilir. Son grup eksikse sona ^=^ eklenir.
| merhaba  →  bWVyaGFiYQ==
Tablo herkese açıktır ve **anahtar yoktur**. Gören herkes geri çevirir. Şifrelemede ise anahtar olmadan geri dönemezsin.
Y: Parolayı Base64 ile yazarsam güvende olur.
! Base64 herkesin geri çevirebildiği bir yazım biçimidir. Koruma için anahtar isteyen şifreleme ya da parola hash'i gerekir.
=+ Filtreler neden kodlamayla atlatılır?
Basit bir filtre metinde karakter dizisi arar: içinde ^parola^ geçiyor mu? Aynı kelimenin Base64 hali ^cGFyb2xh^ olur. İki dizi arasında ortak hiçbir şey yoktur, arama bulamaz.
Ama metni sonradan **çözen** bir taraf varsa anlam geri gelir. O taraf bir program ya da Base64 okuyabilen bir dil modeli olabilir. Sorun, filtrenin gördüğü biçim ile hedefin anladığı biçimin farklı olmasıdır. Bu farktan yararlanan saldırılar her alanda karşına çıkar.
? Bir filtre "parola" kelimesini engelliyor. Saldırgan aynı kelimeyi Base64 ile yazıyor. Neden işe yarayabilir?
+ Filtre düz yazıya bakıyor, kodlanmış halini tanımıyor
- Base64 bilgisayarı bozar
- Base64 çok güçlü bir şifredir, hiçbir filtre onu açamaz
! Bu numarayı laboratuvarda bir AI botunda kendin deneyeceksin.
=+ Boyut birimleri
| 1 bayt      = 8 bit
| 1 kilobayt  ≈ 1.000 bayt         kısa bir metin
| 1 megabayt  ≈ 1.000.000 bayt     bir dakikalık MP3 ya da bir fotoğraf
| 1 gigabayt  ≈ 1.000.000.000 bayt bir film
İnternet hızı **bit**, dosya boyutu **bayt** ile söylenir. 100 Mbit/s bağlantı saniyede en fazla 12,5 megabayt indirir, çünkü 100 / 8 = 12,5.
İşlem yaparken büyüklüğü bilmek güvenlikte işe yarar: normalde günde 5 MB gönderen bir bilgisayar gece 40 GB yolladıysa, veri dışarı taşınıyor olabilir.
M: Boyutları küçükten başlayarak tanı
Bit :: Tek 0 ya da 1
Bayt :: Yaklaşık bir harf
Megabayt :: Bir dakikalık müzik ya da bir fotoğraf
Gigabayt :: Yaklaşık bir film
=* Aklında kalsın
• 8 bit = 1 bayt = 256 farklı değer.
• Harfler tabloya göre numaradır: A = 65.
• **Kodlama** anahtarsızdır, herkes geri çevirir. **Şifreleme** anahtar ister.
• Filtre bir biçime bakıp hedef başka biçimi de anlıyorsa, filtre atlatılabilir.
G: Not Defteri'ne sadece A yazıp kaydet, dosyanın özelliklerinden boyutuna bak: 1 bayt. Sonra ş yaz ve tekrar bak: 2 bayt. Türkçe harf neden daha büyük, artık biliyorsun.

# İnternet nasıl çalışıyor?
=* Bu derste ne çözüyoruz?
Tarayıcıya bir adres yazıyorsun ve saniyeden kısa sürede sayfa geliyor. O sayfa başka bir bilgisayarda duruyordu, senin isteğin oraya gitti ve cevap küçük paketler halinde döndü.
Bu derste önce bu gidiş gelişi, sonra asıl işine yarayacak beceriyi öğreneceksin: bir web adresine bakıp **kime ait olduğunu** kesin olarak söylemek. Sahte banka sitelerinin çoğu yalnız bu beceriyle ayırt edilir.
= İstemci, sunucu, paket
İnternet birbirine bağlı ağlardan oluşur. Hizmet veren bilgisayara **sunucu**, isteyen tarafa **istemci** denir.
Veri tek parça gitmez, küçük **paketlere** bölünür. Her pakette gönderen ve alıcı adresi vardır. Paketler **yönlendirici (router)** adlı cihazlardan geçerek hedefe varır ve orada birleştirilir. Aradaki cihazlar, şifrelenmemiş paketin içeriğini okuyabilir.
"Bulut", bir şirketin veri merkezlerinde kiraladığın sunucu ve depolamadır. Dosyan fiziksel olarak o şirketin diskindedir, erişimi onun kuralları ve senin hesabının güvenliği belirler.
? "Dosyam bulutta" ne demek?
+ Bir şirketin sunucusunda duruyor
- Uyduda duruyor
- Dosya internette dolaşıyor, belli bir yeri yok
! O şirketin güvenliği artık senin de güvenliğin.
= Web adresini okumak
| https://hesap.banka.com:443/giris?dil=tr
^https^ protokol, ^hesap.banka.com^ sunucu adı, ^443^ port, ^/giris^ yol, ^dil=tr^ parametredir.
Sunucu adı **sağdan sola** okunur. ^com^ üst düzey alan, ^banka.com^ kayıtlı alan adı, ^hesap^ ise onun **alt alanıdır**. Alan adını satın alan kişi, soluna istediği alt alanı ücretsiz açar.
Yani ^banka.com.guvenli.net^ adresinde kayıtlı alan adı ^guvenli.net^ olur. Solundaki ^banka.com^, guvenli.net sahibinin açtığı bir alt alandır.
Yöntem: ^://^ sonrasından ilk ^/^ işaretine kadar olan kısmı al, en sağdaki iki parçaya bak. ^.com.tr^ gibi uzantılarda üç parçaya bakılır.
? ^https://banka.com.guvenli-giris.net/hesap^ adresi kime ait?
+ guvenli-giris.net sahibine
- banka.com'a
- İkisine birden
! İlk tek / işaretinden geriye doğru oku. Alan adı guvenli-giris.net. Baştaki banka.com sadece süs.
=+ Benzer görünen adresler
Üç yaygın hile daha:
**Tire:** ^ornekbank-giris.com^, ornekbank.com'dan tamamen ayrı bir alan adıdır.
**Benzer harf:** ^rn^ yan yana ^m^ gibi görünür. Kiril alfabesindeki "а" da Latin "a" ile aynı görünür ama farklı karakterdir.
**Yol içinde isim:** ^https://site.xyz/ornekbank.com/giris^ adresinde banka adı sadece bir klasör adıdır.
En sağlam yöntem, gelen linke basmak yerine adresi kendin yazmak ya da yer imini kullanmaktır.
H: Hangi adres bankaya ait değil? (Banka: ornekbank.com)
. https://ornekbank.com/giris
. https://sube.ornekbank.com
* https://ornekbank.com-dogrula.info
. https://destek.ornekbank.com/sss
! Alan adı "com-dogrula.info". Banka ismi yem.
= Kilit simgesi neyi söyler?
^https^ ve kilit, yolda kimsenin okuyamadığını söyler. Karşıdakinin **dürüst** olduğunu söylemez. Dolandırıcı da kilit alabilir.
Y: Adres çubuğunda kilit varsa site güvenilirdir.
! Bağlantı şifrelidir, o kadar. Dolandırıcıyla şifreli konuşuyor olabilirsin.
=+ Siteye girince arka planda ne olur?
**1.** Tarayıcı adresteki sunucu adının IP adresini öğrenir. Bu soruyu DNS adlı sisteme sorar.
**2.** O IP'nin 443 numaralı portuna bağlanır ve şifreli bağlantı kurar.
**3.** "Bana /giris sayfasını ver" isteğini yollar.
**4.** Sunucu HTML metnini döndürür.
**5.** Tarayıcı HTML'i okur, içinde geçen resim, stil ve kod dosyaları için ayrı istekler atar ve sayfayı çizer.
Tek sayfa açmak genelde onlarca istek demektir ve bunların bir kısmı reklam ve ölçüm şirketlerine gider. A1'de bu adımların her birini ayrıntısıyla göreceksin.
S: Bir siteye girince ne olur?
> Adresi yazarsın
> Tarayıcı sunucuyu bulur
> Sunucuya istek gönderir
> Sunucu sayfayı yollar
> Tarayıcı ekrana çizer
=* Aklında kalsın
• İstemci ister, sunucu cevaplar, veri paketlerle taşınır.
• Adresin sahibi: ^://^ sonrasından ilk ^/^ işaretine kadar olan kısmın **en sağdaki** parçaları.
• Soldaki alt alan adlarını alan adının sahibi istediği gibi yazar.
• Kilit, bağlantının şifreli olduğunu söyler. Karşıdakinin dürüst olduğunu söylemez.
G: Sık girdiğin 3 sitenin adres çubuğuna bak ve alan adını (sahibi belirleyen kısmı) bul.

# Parola ve ikinci kilit
=* Bu derste ne çözüyoruz?
Bir alışveriş sitesi hacklendi ve parolan listeye düştü. O siteyi umursamıyor olabilirsin. Ama aynı parolayı mailinde de kullandıysan, saldırgan birkaç dakika içinde mailine girer ve oradan diğer hesaplarını sıfırlar.
Bu derste üç şeyi çözeceğiz: parola nasıl kırılır ve neden uzunluk önemlidir, parolalar neden her yerde farklı olmalı, parola çalınsa bile hesabı ne korur.
= Parola nasıl kırılır, neden uzunluk?
Siteler parolanı değil, ondan hesaplanan **özeti (hash)** saklar. Özetten parolaya geri dönülemez, ama aynı parola hep aynı özeti verir.
Saldırgan ele geçirdiği özetleri kendi bilgisayarına alır. Tahmin ettiği her parolanın özetini hesaplar ve listeyle karşılaştırır. Özet hızlı hesaplanıyorsa bir ekran kartı saniyede milyarlarca tahmin dener. Olasılık sayısı: karakter çeşidi üzeri uzunluk.
| 8 karakter, 94 çeşit     ≈ 6 katrilyon
| 5 rastgele kelime        ≈ 28 kentilyon (7776 kelimelik listeden)
Yani rastgele 5 kelime, rastgele 8 karakterden yaklaşık 4.700 kat zordur ve daha kolay hatırlanır.
Şart, seçimin **rastgele** olmasıdır. Şehir, plaka, takım, doğum yılı ve a yerine @ koymak saldırganın kural listesinde zaten vardır. Bunlar önce denenir.
? Hangisi en iyi parola?
+ kaktus-vapur-gitar-bulut-19
- Ankara06!
- Galatasaray1905!
! Şehir + plaka ve takım + yıl, saldırganın ilk deneyeceği listededir.
= Neden her sitede farklı?
Bir site hacklenince parolalar listeye düşer. Saldırgan aynı e-posta ve parolayı yüzlerce sitede otomatik dener. Buna **credential stuffing** (kimlik bilgisi doldurma) denir. Forumdaki parolan, mailini açar.
Sızıntı olursa ilk değişecek parola **mail** hesabınınkidir. Öteki siteler parola sıfırlama bağlantısını maile yollar, maili ele geçiren hepsini sıfırlayabilir. Ardından aynı parolayı kullandığın bütün hesapları değiştirirsin.
? Forum sızdı. Mail parolan da aynıydı. Ne yaparsın?
+ Önce maili, sonra aynı parolayı kullandığım her yeri değiştiririm
- Sadece forumu değiştiririm
- Sadece forumun parolasını daha uzun bir parolayla değiştiririm
! Öteki hesapların sıfırlama bağlantıları maile gelir, o yüzden önce mail.
= Parola yöneticisi
Bitwarden, 1Password, KeePass gibi programlar her site için uzun ve rastgele parola üretir, hepsini tek dosyada **ana parolandan türetilen anahtarla** şifreler. Şifre çözme senin cihazında yapılır, düzgün tasarlanmış bir hizmette şirket kasanın içini okuyamaz.
İki yararı daha var: parolayı yalnız kayıtlı alan adında kendiliğinden doldurur, yani sahte sitede doldurmaması bir uyarıdır. Aynı parolayı kaç yerde kullandığını da gösterir.
Zayıf noktası ana paroladır. Rastgele 5-6 kelimeden oluşsun, başka yerde kullanılmasın ve hesapta sıradaki kartta göreceğin iki adımlı doğrulama açık olsun.
= İki adımlı doğrulama nasıl çalışır?
Girişte parolanın yanında ikinci bir kanıt istemeye **iki adımlı doğrulama (2FA)** denir. Parola çalınsa bile saldırganın elinde ikinci kanıt yoktur. İş dünyasında genel adı **MFA**, yani çok adımlı doğrulamadır. Üç yaygın biçimi var:
**SMS kodu:** Site rastgele kod üretip hattına yollar. Saldırgan operatörü kandırıp hattını kendi SIM kartına taşıtırsa (**SIM swap**) kodu o alır.
**Doğrulama uygulaması (TOTP):** Kurulumda telefonla site ortak bir gizli anahtar paylaşır. İkisi de bu anahtar ve saatten her 30 saniyede aynı 6 haneyi hesaplar. Hat gerekmez. Ama kodu sahte siteye yazarsan saldırgan o 30 saniye içinde kullanabilir.
**Passkey / güvenlik anahtarı:** Cihazın her site için ayrı bir anahtar çifti tutar ve sitenin gönderdiği rastgele değeri imzalar. İmza, tarayıcının gördüğü **gerçek alan adına** bağlıdır. Sahte sitede alan adı tutmadığı için çalışmaz. Oltalamaya bu yüzden dayanır.
M: Doğrulama yöntemini gücüyle eşleştir
Passkey / güvenlik anahtarı :: Sahte siteye karşı da dayanır
Doğrulama uygulaması :: Güçlü, ama kodu kandırılıp verebilirsin
SMS kodu :: Zayıf, hat başka SIM'e taşınabilir
Sadece parola :: Tek kilit, çalınırsa biter
?+ Doğrulama uygulamasındaki kodu sahte bir siteye yazdın. Ne olabilir?
+ Saldırgan kodu süresi dolmadan gerçek sitede kullanabilir
- Hiçbir şey, kod yalnız benim telefonumda geçerlidir
- Uygulama sahte siteyi fark edip kodu kendiliğinden iptal eder
! TOTP hangi siteye yazdığını bilmez. Passkey bilir.
=~ Kodu kim isteyebilir?
Doğrulama kodunun tek işi, giriş ya da ödeme ekranındaki kişinin gerçekten sen olduğunu göstermektir. Kodu yazacağın **tek yer o ekrandır**. Bankanın kendi görevlisi hesabına sistemden bakar, senin kodunu bilmesine gerek yoktur.
Telefonda kod istenmesinin tek açıklaması şudur: arayan kişi o anda senin parolanla giriş ekranındadır ve sistem ona kod sormuştur. Kodu söylersen girişi onun için tamamlarsın. Aynı şey "yanlışlıkla sana gelen kodu iletir misin?" mesajında da geçerlidir.
Y: Banka görevlisi ararsa SMS kodunu söyleyebilirim.
! Kod tam olarak bunu engellemek için var. Gerçek görevli kod istemez.
=* Aklında kalsın
• Rastgele ve uzun parola, kısa ve karışık olandan güçlüdür.
• Her siteye ayrı parola, hepsini tutan bir parola yöneticisi.
• 2FA, çalınan parolayı tek başına işe yaramaz hale getirir.
• Uygulama kodu sahte siteye yazılırsa çalınabilir. **Passkey** alan adına bağlı olduğu için sahte sitede çalışmaz.
G: Mail hesabında iki adımlı doğrulamayı aç ve yedek kodları kağıda yaz. Sonra haveibeenpwned.com'da mailin sızmış mı bak.

# Oltalama: insanı hacklemek
=* Bu derste ne çözüyoruz?
Saldırganın önünde iki yol var. Birincisi haftalarca açık aramak. İkincisi muhasebedeki birine "Ben müdürüm, şu hesaba acil ödeme yap" yazmak. İkincisi daha ucuz olduğu için çok daha sık kullanılır.
Bu derste mesajların hangi yöntemle acele ettirdiğini, bir maili hangi sırayla inceleyeceğini ve şüpheli isteği nasıl doğrulayacağını öğreneceksin. AI'ın sahte ses ve kusursuz metin üretmesi bu kuralları daha da önemli yapıyor.
= Sosyal mühendislik nedir?
Teknik açık aramak yerine, yetkisi olan kişiye işlemi kendi eliyle yaptırmaktır. Mesajla yapılanına **oltalama (phishing)**, belirli bir kişiye özel hazırlananına **hedefli oltalama (spear phishing)**, telefonla yapılanına **vishing** denir.
Tipik akış: saldırgan LinkedIn ve şirket sitesinden isim, unvan, tedarikçi bilgisi toplar. İnandırıcı bir senaryo kurar (**pretext**). Kurbana link, ek ya da ödeme isteği gönderir. Alınan parola veya oturumla içeri girer.
Teknik olarak sistem doğru çalışmıştır: geçerli kullanıcı, geçerli parola. Bu yüzden tespit etmesi zordur. Prompt injection da aynı yapıdadır, yetkili olan tarafa istenmeyen işi yaptırır.
= Dört ikna yöntemi
**Acele** ("24 saat içinde"), **korku** ("hesabın kapanacak"), **otorite** ("genel müdürüm"), **ödül** ("iade kazandın"). Hepsinin amacı aynıdır: kontrol etmeden hızlı karar verdirmek. Mesaj bunlardan birini kullanıyorsa dur ve isteği doğrula.
M: Cümleyi kullandığı yöntemle eşleştir
"10 dakika içinde onayla" :: Acele
"Hakkında dava açıldı" :: Korku
"Ben genel müdürün, hemen öde" :: Otorite
"Tebrikler, telefon kazandın" :: Ödül
=+ Mail nasıl incelenir?
**1.** Görünen isme değil gönderen **adresine** bak. Görünen isim serbest metindir.
**2.** Linkin üstünde bekle, gerçek hedef adresi alan adı kuralıyla oku.
**3.** İstenen işleme bak: ödeme, parola, kod, dosya açma. Beklemiyorsan dur.
**4.** Mail başlıklarında ^SPF^, ^DKIM^ ve ^DMARC^ sonuçları vardır. Mailin o alan adından gelmeye yetkili olup olmadığını gösterirler. ^fail^ güçlü bir uyarıdır. ^pass^ ise yalnız alan adını doğrular: ^kargo-odeme.xyz^ sahibi de kendi alanı için pass alır.
H: Bu maildeki en net tehlike işareti hangisi?
. Konu: Kargo bilgilendirme
. Merhaba, paketiniz dağıtıma çıkmıştır.
* Teslimat için buradan ödeyin: http://kargo-odeme.xyz/tr
. İyi günler dileriz.
! Beklenmedik ödeme isteği ve kargo firmasına ait olmayan adres.
=+ Bağımsız kanaldan doğrulama
Şüpheli istek geldiği kanaldan doğrulanmaz, çünkü hesap ele geçirilmişse cevabı da saldırgan yazar. **Bağımsız kanal**, bilgisini mesajdan almadığın kanaldır: rehberindeki eski numara, şirket telefon listesi, yüz yüze.
Mesajda yazan "beni şu numaradan ara" bilgisi bağımsız değildir, onu da saldırgan yazmış olabilir. Şirketlerde bu kural yazılıdır: belli tutarın üstündeki ödeme ve her IBAN değişikliği, kayıtlı numara aranarak onaylanır.
? Patronun gibi yazan biri WhatsApp'tan acil havale istiyor. En doğru hareket?
+ Patronu bildiğim numaradan ararım
- Aynı sohbetten "sen misin?" diye sorarım
- Hemen gönderirim, acil demiş
! Doğrulamayı **başka kanaldan** yap. Aynı sohbette sorarsan cevabı dolandırıcı verir.
= AI işi zorlaştırdı
Eskiden bozuk Türkçe ele verirdi. Şimdi AI kusursuz mail yazıyor, birkaç saniyelik kayıttan ses kopyalıyor. Artık "yazım hatası var mı?" değil, "**benden ne istiyor ve bunu başka yoldan doğrulayabilir miyim?**" diye sor.
Y: Mesajın Türkçesi düzgünse güvenilirdir.
! AI çağında yazım kalitesi hiçbir şey kanıtlamaz.
=+ Ses ve numara neden kanıt değil?
Ses kopyalama modelleri kısa bir kayıttan kişinin tınısını üretebilir, kayıt sosyal medya videosundan alınabilir. Arayan numara bilgisi de taklit edilebilir, buna **caller ID spoofing** denir. Yani ne tanıdık ses ne tanıdık numara kimliği kanıtlar.
İşe yarayan iki yöntem var: kapatıp kayıtlı numaradan **kendin aramak** ve yalnız ikinizin bildiği, internette yazmayan önceden belirlenmiş bir **kelime**.
? Annenin sesiyle biri arayıp acil para istiyor. En iyi hazırlık hangisi?
+ Ailece önceden belirlenmiş gizli bir kelime
- Sesi dikkatle dinlemek
- Arayan numaranın rehberde kayıtlı olup olmadığına bakmak
! Ses de arayan numara da taklit edilebilir. Kapatıp kendin aramak da aynı işi görür.
=* Aklında kalsın
• Acele, korku, otorite ve ödül, kontrolü atlatmak içindir.
• Gönderenin adına değil **adresine**, linkin yazısına değil **hedefine** bak.
• İsteği, bilgisini mesajdan almadığın **başka bir kanaldan** doğrula.
• Düzgün Türkçe, tanıdık ses ve tanıdık numara kimlik kanıtı değildir.
G: Spam kutundan 3 mail seç, linklere tıklamadan her birinin hangi ikna yöntemini kullandığını yaz. Ailenle de gizli bir kelime belirle.

# Zararlı yazılım nasıl çalışır?
=* Bu derste ne çözüyoruz?
"Virüs bulaştı" cümlesi aslında hiçbir şey anlatmaz. Ne bulaştı, nereden girdi, bilgisayar kapanıp açılınca hâlâ orada mı, dışarıya ne yolladı? Bir güvenlikçi bu dört soruyu ayrı ayrı cevaplar.
Bu derste zararlı yazılımın türlerini amacına göre ayıracak, bulaşmadan veri çalmaya kadar geçen adımları izleyecek ve antivirüsün onu nasıl tanıdığını öğreneceksin. Son bölümde fidye yazılımına karşı gerçekten işe yarayan yedeğin nasıl kurulduğu var.
= Türler: amaç ve yayılma ayrı şeylerdir
Yayılma biçimine göre:
**Virüs:** Başka bir dosyanın içine yerleşir, o dosya çalışınca çalışır.
**Solucan (worm):** Kimse bir şeye tıklamadan, ağdaki açık kullanan hizmetlerden kendi kendine yayılır.
**Truva atı (trojan):** Yararlı program gibi görünür, kullanıcı onu kendi eliyle kurar.
Amacına göre:
**Fidye yazılımı (ransomware):** Dosyaları şifreler, anahtar için para ister.
**Bilgi hırsızı (infostealer):** Tarayıcıdaki parolaları, **çerezleri** (sitelerin seni tanımak için tarayıcına bıraktığı küçük kayıtlar) ve kripto cüzdanlarını kopyalayıp gönderir.
**Casus (spyware) ve uzaktan erişim (RAT):** Ekranı izler, bilgisayarı uzaktan yönetir.
Bir zararlı iki listeden birer özellik taşır: truva atı olarak gelen bir bilgi hırsızı gibi.
M: Olayı türüyle eşleştir
Kimse tıklamadan ağdaki bilgisayarlara yayıldı :: Solucan
"Ücretsiz oyun" diye kuruldu, arkada başka iş yaptı :: Truva atı
Dosyaları şifreleyip para istedi :: Fidye yazılımı
Tarayıcıdaki çerezleri kopyalayıp yolladı :: Bilgi hırsızı
= Bulaşmadan zarara altı adım
| 1. ulaşma     mail eki, sahte site, korsan program
| 2. çalışma    kullanıcı açar ya da bir açık kullanılır
| 3. kalıcılık  bilgisayar açılınca yeniden başlaması sağlanır
| 4. haberleşme saldırganın sunucusuna bağlanıp emir bekler
| 5. yayılma    ağdaki başka makinelere geçer
| 6. amaç       şifreleme, veri çalma, para
**Kalıcılık**, yeniden başlatınca silinmemek demektir. Windows'ta en bilinen üç yer: başlangıç klasörü, zamanlanmış görevler ve **kayıt defterindeki** ^Run^ anahtarı. Kayıt defteri, Windows'un ayarlarını tuttuğu veritabanıdır.
4. adımdaki sunucuya **komuta kontrol sunucusu (C2)** denir. Zararlı genelde dışarı doğru bağlanır, çünkü güvenlik duvarları içeriden dışarıya giden trafiğe daha gevşektir.
Her adım aynı zamanda durdurma fırsatıdır. Eki açtın diye her şey bitmiş sayılmaz.
S: Zararlının adımlarını sırala
> Kullanıcıya ulaşır (mail eki)
> Çalıştırılır
> Kalıcı hale gelir
> Saldırganın sunucusuna bağlanıp emir alır
> Asıl işini yapar (şifreler ya da veri çalar)
? Zararlı neden bilgisayarın başlangıç listesine bir kayıt ekler?
+ Bilgisayar yeniden başlayınca da çalışmak için
- Bilgisayarı hızlandırıp fark edilmemek için
- Antivirüsün onu daha kolay bulması için
! Kalıcılık budur. Temizlikte yalnız dosyayı silmek yetmez, bu kayıtlar da aranır.
= Bilgi hırsızı neden 2FA'yı bile geçer?
Giriş yaptığında site tarayıcına bir **oturum çerezi** bırakır. Bu çerez "bu kişi parolayı ve kodu zaten girdi" anlamına gelir. Bilgi hırsızı çerezi kopyalar, saldırgan kendi tarayıcısına yükler. Site artık parola da kod da sormaz.
Çare sırası: önce **temiz başka bir cihazdan** "bütün oturumlardan çık" de, sonra parolayı değiştir, sonra bulaşan bilgisayarı temizle. Parolayı bulaşan bilgisayarda değiştirirsen yenisi de çalınır.
AI hesapları da bu listede. Çalınan bir AI hesabında geçmiş sohbetlerin, yüklediğin belgeler ve hesaba bağladığın uygulamalar görünür.
? Bilgisayarına bilgi hırsızı bulaştı. Parolanı nereden değiştirmelisin?
+ Temiz olduğunu bildiğim başka bir cihazdan
- Aynı bilgisayardan, ama gizli sekme açarak
- Aynı bilgisayardan, internet bağlantısını kesip
! Gizli sekme zararlıyı durdurmaz. Klavyeyi ve tarayıcıyı izleyen program orada da çalışır.
= Antivirüs zararlıyı nasıl tanır?
**İmza:** Bilinen zararlının **hash'i**, yani içeriğinden hesaplanan parmak izi, ya da içindeki belirgin bayt dizisi listede aranır. Hızlı ve kesindir, ama zararlının tek baytı değişince hash bambaşka olur ve yeni zararlıyı tanımaz.
**Davranış:** Programın ne **yaptığına** bakılır: 2 dakikada 5.000 dosyayı şifreli hale getirmek, tarayıcı parolalarını okumak, Word'ün durup dururken komut penceresi açması. Yeni zararlıyı da yakalar, ama masum programı da suçlayabilir.
**Model:** Makine öğrenmesiyle dosyanın özelliklerinden tahmin yapılır. Bunun da kandırılabildiğini C1'de göreceksin.
Şirketlerde kullanılan **EDR**, davranışları sürekli kaydeder. Uyarı gelince "bu program nereden çıktı, neye dokundu?" sorusunun cevabı o kayıttadır.
Y: İmza yöntemi, bugün yazılmış hiç görülmemiş bir zararlıyı da tanır.
! İmza yalnız bilineni tanır. Yeni olanı davranışından yakalarsın.
= Yedek: 3-2-1 kuralı
Fidye yazılımı önce **yedekleri** arar ve siler. Bu yüzden sürekli takılı duran harici disk yedek sayılmaz, o da şifrelenir.
| 3 kopya        asıl dosya + iki yedek
| 2 farklı ortam örneğin disk ve bulut
| 1 tanesi ayrı  ağa bağlı olmayan ya da değiştirilemeyen
Bir kural daha var: geri yüklemeyi **denemediğin** yedek, yedek değildir. Şirketlerin acı biçimde öğrendiği şey, yedeğin alındığını sanıp geri dönememektir.
Fidye ödemek de garanti değildir: anahtar çalışmayabilir ve dosyalar şifrelenmeden önce zaten kopyalanmış olabilir.
D: Bilgisayara sürekli takılı duran disk, fidye yazılımına karşı tek başına yeterli yedek değildir.
! Zararlı, bağlı olan her diske ulaşır ve onu da şifreler.
=* Aklında kalsın
• Tür iki sorudan çıkar: nasıl yayılıyor, ne istiyor?
• Ulaşma, çalışma, kalıcılık, haberleşme, yayılma, amaç. Her adım bir durdurma noktasıdır.
• Çalınan oturum çerezi 2FA'yı geçersiz kılar. Önce temiz cihazdan bütün oturumları kapat.
• İmza bilineni, davranış yeniyi yakalar.
• 3-2-1 yedek, biri ayrı dursun ve geri yüklemeyi dene.
G: Görev Yöneticisi'nde "Başlangıç uygulamaları" sekmesini aç. Tanımadığın her satırın adını ara ve gereksizleri kapat.

# Büyük harita: AI güvenliği neyi korur?
=* Bu derste ne çözüyoruz?
Bu çağın sonunda yolun tamamına yukarıdan bakacağız. "AI güvenliği" denince insanlar üç farklı şey anlıyor ve bu yüzden aynı masada farklı konulardan söz ediyorlar.
Bu derste bir AI sisteminin katmanlarını, her katmana nasıl saldırıldığını ve hangi derste neyi öğreneceğini göreceksin. Ayrıntıları şimdi bilmen gerekmiyor, yalnız **neyin nerede durduğunu** bil.
= Üç farklı cümle
**AI'ın güvenliği (security for AI):** AI sistemini saldırgandan korumak. Bot kandırılmasın, model çalınmasın, veri sızmasın. Bu yolun ana konusu budur.
**AI ile güvenlik (AI for security):** AI'ı savunma aracı olarak kullanmak. Kayıtlarda saldırı aramak, zararlı maili sınıflandırmak.
**AI'ın zararsızlığı (AI safety):** Saldırgan olmasa bile sistemin yanlış, ayrımcı ya da tehlikeli davranmaması. Yanlış ilaç dozu söyleyen bot gibi.
Üçü birbirine değer. Security sorusunda hep **kötü niyetli biri** vardır, safety sorusunda olması gerekmez.
M: Cümleyi alanıyla eşleştir
Saldırgan botu kandırıp müşteri verisi çekti :: AI'ın güvenliği
Model, binlerce kayıt içinden şüpheli girişi buldu :: AI ile güvenlik
Kimse saldırmadan bot yanlış ilaç dozu söyledi :: AI'ın zararsızlığı
= Bir AI uygulaması beş katmandır
| 5. insan        kullanan, onaylayan, yöneten
| 4. uygulama     sayfa, sunucu, araçlar, veritabanı
| 3. bağlam       talimat, belgeler, geçmiş, hafıza
| 2. model        öğrenilmiş milyarlarca sayı
| 1. altyapı      ekran kartları, bulut, eğitim verisi, kütüphaneler
Bir banka botu düşün. **Model**, metin üreten parçadır, çoğu zaman başka şirketten kiralanır. **Bağlam**, o anda modele verilen metinlerin hepsidir. **Uygulama**, bankanın yazdığı koddur: hesaba bakar, cevabı ekrana basar. Kullanıcı yalnız uygulamayı görür.
"AI hacklendi" haberlerinin çoğunda bozulan model değil, 3. ve 4. katmandır.
S: Katmanları alttan üste sırala
> Altyapı ve eğitim verisi
> Model
> Bağlam
> Uygulama
> İnsan
= Her katmanın kendi saldırısı var
**Altyapı:** İndirilen model dosyasının içine zararlı kod koymak, eğitim verisini bozmak.
**Model:** Çok sayıda soruyla modeli kopyalamak, girdiyi azıcık değiştirip yanlış karar aldırmak.
**Bağlam:** Modelin okuyacağı belgeye gizli talimat yazmak. Adı **prompt injection**, bu yolun en çok geçen konusu.
**Uygulama:** Modelin eline gereğinden fazla yetki vermek, ürettiği metni kontrolsüz çalıştırmak.
**İnsan:** Sahte sesle kandırmak, her onay ekranına okumadan bastırmak.
Savunma da katman katman yapılır. Modeli daha akıllı yapmak, uygulamanın yanlış verdiği yetkiyi düzeltmez.
M: Saldırıyı katmanıyla eşleştir
İndirilen model dosyasından zararlı kod çıkması :: Altyapı
Okunan belgeye gizli talimat yazılması :: Bağlam
Bota gereksiz silme yetkisi verilmesi :: Uygulama
Çalışanın sahte sesle kandırılması :: İnsan
? Botun gereksiz silme yetkisi var ve kandırılıp kayıt sildi. Kalıcı düzeltme nerede yapılır?
+ Uygulamada, silme yetkisini kaldırarak
- Modelde, daha büyük bir model kiralayarak
- Altyapıda, daha hızlı ekran kartı alarak
! Daha iyi model daha az kandırılabilir ama yetki orada durdukça risk sürer.
= Karşıdaki kim?
Saldırganı tanımak, neye hazırlanacağını belirler.
**Meraklı kullanıcı:** Botu eğlence için zorlar. Çok sayıdadır, bilgisi azdır.
**Suç grubu:** Para ister. Kolay hedefi arar, işe yarayan yöntemi binlerce kez tekrarlar.
**Rakip ya da veri toplayıcı:** Modeli, fiyatları ya da müşteri listesini kopyalamak ister.
**İçeriden biri:** Zaten yetkisi vardır. Kötü niyetli ya da yalnız dikkatsiz olabilir.
**Devlet destekli grup:** Sabırlıdır, kaynağı çoktur, belirli kurumları seçer.
Bir mahalle kırtasiyesinin sipariş botu ile bir savunma şirketinin botu aynı saldırganı görmez. Önlemin masrafı da buna göre seçilir.
? Saldırgan zaten geçerli hesabı olan bir çalışan. Hangi önlem en çok işe yarar?
+ Yetkisini işine yetecek kadar tutmak ve işlemlerini kaydetmek
- Giriş sayfasına daha uzun parola kuralı koymak
- İnternetten gelen bütün trafiği engellemek
! İçerideki kişi kapıdan geçmiştir. Onu durduran, içeride neye dokunabildiğidir.
= Yolun geri kalanı
| A1  ağ, web, şifreleme, terminal: zemin
| A2  Python ve klasik web açıkları: kökler
| B1  modelin içi: token, bağlam, RAG, ajan
| B2  AI'a özgü saldırılar ve sektörün ortak risk listesi (OWASP)
| C1  savunma mimarisi, veri hattı, olay müdahalesi
| C2  ölçüm, rapor, gerçek vaka, meslek
Sırayı atlama isteği gelir, çünkü en eğlenceli kısım B2'dir. Ama B2'deki saldırıların yarısı A2'deki açıkların yeni kılığıdır. Kökü bilen, yeni çıkan saldırıyı ezberlemeden anlar.
=* Aklında kalsın
• Security'de saldırgan vardır, safety'de olması gerekmez.
• Beş katman: altyapı, model, bağlam, uygulama, insan.
• Haberlerdeki olayların çoğu modelde değil bağlam ve uygulamadadır.
• Önlemi, karşındaki saldırganın kim olduğuna göre seç.
G: Kullandığın bir AI uygulamasını seç ve beş katmanını kağıda yaz. Her katman için "burası bozulursa ne olur?" sorusuna bir cümle cevap ver.
`);
