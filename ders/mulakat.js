/* Mülakat provası. Biçim:
   ? kimlik | ders ders | Türkçe soru | İngilizce soru
   - iyi cevapta geçmesi gereken nokta
   > örnek cevap
   < İngilizcesi
   Kimlikler kayıtlı ilerlemenin anahtarıdır, değiştirme. */
window.MULAKAT = String.raw`
? enaz | 0-2 1-5 | En az yetki ilkesini bir örnekle anlat. | Explain the principle of least privilege with an example.
- Her kullanıcı ve program yalnız işine yetecek izni alır
- Amaç: hesap ele geçirilirse zararı küçük tutmak
- Somut örnek: web sunucusunu root yerine ayrı bir kullanıcıyla çalıştırmak
- Yetki zamanla birikir, belirli aralıklarla gözden geçirilir
> Bir hesap ya da program yalnız işini yapacak kadar izin almalı. Örneğin web sunucusunu root ile değil, yalnız kendi klasörünü okuyabilen www-data kullanıcısıyla çalıştırırım. Uygulamada açık çıkarsa saldırgan bütün makineyi değil o klasörü alır. AI ajanında da aynı: rapor özetleyen ajana yalnız rapor klasöründe okuma veririm.
< Every account or program should get only the permissions it needs. I would run a web server as a dedicated www-data user, not as root, so a bug in the app does not hand over the whole machine. The same goes for an AI agent: if it only summarizes reports, it gets read access to one folder.
? url | 1-1 1-2 1-3 | Tarayıcıya ornek.com yazıp Enter'a bastığında ne olur? | What happens when you type example.com into a browser and press Enter?
- DNS ismi IP adresine çevirir
- O IP'nin 443 portuna TCP bağlantısı kurulur: SYN, SYN-ACK, ACK
- TLS el sıkışması yapılır, sertifika doğrulanır
- HTTP isteği gider, durum kodu ve sayfa gelir
- Saldırganın nerede araya girebileceğini söylemek seni öne çıkarır
> Önce DNS ismi IP'ye çevirir. Tarayıcı o IP'nin 443 portuna üç adımda TCP bağlantısı kurar. TLS'te sunucu sertifikasını gösterir, tarayıcı imzayı ve alan adını doğrular, ortak anahtar oluşur. Sonra şifreli kanaldan GET isteği gider, 200 ile sayfa döner. Güvenlik açısından DNS cevabı değiştirilebilir, ama saldırganın geçerli sertifikası olmadığı için tarayıcı uyarır.
< DNS resolves the name to an IP. The browser opens a TCP connection to port 443, then does a TLS handshake where it checks the certificate and agrees on keys. After that it sends an HTTP GET over the encrypted channel and renders the response. If an attacker changes the DNS answer, the certificate check is what stops them.
? log | 1-7 | Gece kayıtlarda 300 başarısız giriş ve ardından bir başarılı giriş gördün. Ne yaparsın? | You see 300 failed logins at night, followed by one success. What do you do?
- Örüntüyü ayırır: tek hesap (kaba kuvvet) mı, çok hesap (parola püskürtme) mı
- Başarılı girişten sonra aynı IP ve hesabın ne yaptığına bakar
- Hesabı korur: oturumları kapatır, parolayı sıfırlar
- Kayıtları silmez, inceleme için saklar
- Kök sebebi kapatır: hız sınırı ve iki adımlı doğrulama
> Önce örüntüye bakarım: tek hesaba çok parola mı, çok hesaba tek parola mı denenmiş? Sonra başarılı satırı bulup o andan itibaren aynı IP ve hesabın yaptıklarını çıkarırım. Hesabın oturumlarını kapatıp parolasını sıfırlarım, kayıtların kopyasını saklarım. Ardından tekrarını önlemek için IP ve hesap toplamında hız sınırı ile iki adımlı doğrulama isterim.
< First I look at the pattern: many passwords on one account, or one password across many accounts. Then I find the successful login and trace what that session did next. I kill the sessions, reset the password and preserve the logs. To stop a repeat, I add rate limits per IP and across accounts, plus MFA.
? kimlik | 2-3 | Kimlik doğrulama ile yetkilendirme farkı nedir? Bir açık örneği ver. | What is the difference between authentication and authorization? Give an example of a flaw.
- Kimlik doğrulama: sen kimsin
- Yetkilendirme: bunu yapabilir misin
- Örnek: giriş yapmış kullanıcının adresteki numarayı değiştirip başkasının kaydını görmesi (IDOR)
- Kontrol her istekte sunucuda yapılır
- AI ajanında kimlik oturumdan gelir, modelden gelmez
> Kimlik doğrulama kim olduğunu, yetkilendirme neyi yapabileceğini belirler. Klasik açık IDOR'dur: giriş yapmış kullanıcı adresteki sipariş numarasını değiştirir ve başkasının siparişini görür. Kimlik doğrulama çalışmıştır, sahiplik kontrolü eksiktir. Çözüm, her istekte sunucuda "bu kayıt bu kullanıcının mı?" diye sormaktır. AI aracında da kullanıcı kimliğini oturumdan alırım, modelin yazdığından değil.
< Authentication answers who you are, authorization answers what you may do. The classic flaw is IDOR: a logged-in user changes the order number in the URL and sees someone else's order. The fix is an ownership check on the server for every request. In an AI tool I take the user identity from the session, never from what the model writes.
? sqli | 2-4 | SQL injection neden olur, kesin çözümü nedir? | Why does SQL injection happen, and what is the definitive fix?
- Kullanıcı girdisi sorgu metnine eklenir, veri komuta dönüşür
- Kesin çözüm: parametreli sorgu, değer koddan ayrı gider
- Girdi doğrulama ve dar yetkili veritabanı hesabı ek katmandır
- Prompt injection'da bunun tam karşılığı olmadığını söylemek seni öne çıkarır
> Uygulama, girdiyi sorgu metnine yapıştırdığı için veri komut olarak okunur. Kesin çözüm parametreli sorgudur: sorgunun yapısı önceden belli olur, değer ayrı gönderilir. Üstüne girdi doğrulama ve yalnız gereken tabloya erişen bir veritabanı hesabı koyarım. İlginç yanı şu: dil modellerinde böyle kesin bir ayrım yok, bu yüzden prompt injection'da etkiyi sınırlamak zorundayız.
< It happens when user input is concatenated into the query, so data is parsed as code. The definitive fix is parameterized queries, where the query structure is fixed and values are sent separately. Input validation and a low-privilege database account are extra layers. LLMs have no equivalent of parameterized queries, which is why prompt injection must be contained rather than fixed.
? xss | 2-5 4-4 | XSS nedir ve bir sohbet botunda nasıl ortaya çıkar? | What is XSS, and how can it show up in a chatbot?
- Saldırganın betiği kurbanın tarayıcısında, sitenin yetkisiyle çalışır
- Botta: modelin cevabı HTML olarak basılırsa içindeki etiket çalışır
- Modele bu metni saldırgan yazdırabilir, yani çıktı güvenilmez girdidir
- Çözüm: gösterildiği yere göre kaçış, metin olarak basmak
- İkinci katman: CSP
> XSS, saldırganın betiğinin kurbanın tarayıcısında o sitenin yetkisiyle çalışmasıdır. Sohbet botunda model cevabı doğrudan HTML olarak basılırsa, saldırganın modele yazdırdığı etiket çalışır. Bu yüzden model çıktısını kullanıcı girdisi gibi ele alırım: metin olarak basarım, biçim gerekiyorsa izinli etiketler dışında hepsini temizlerim. CSP'yi de ikinci katman olarak koyarım.
< XSS means the attacker's script runs in the victim's browser with the site's authority. In a chatbot it appears when the model's answer is inserted as raw HTML, because an attacker can make the model write a script tag. I treat model output like user input: render it as text, sanitize any allowed formatting, and add CSP as a second layer.
? parola | 2-6 | Parolalar veritabanında nasıl saklanmalı? | How should passwords be stored in a database?
- Şifreleme değil hash
- Bilerek yavaş yöntem: Argon2id ya da bcrypt
- Her kullanıcıya ayrı rastgele tuz
- SHA-256 neden yetmez: hızlı, saniyede milyarlarca deneme yapılır
> Parolayı saklamam, Argon2id ya da bcrypt ile hesaplanmış hash'ini saklarım. Her kullanıcının tuzu ayrıdır, böylece aynı parolalar farklı görünür ve hazır tablolar işe yaramaz. SHA-256 kullanmam, çünkü hızlıdır ve ekran kartı saniyede milyarlarca tahmin dener. Kullanıcı unutursa eski parolayı yollayamam, yalnız sıfırlatırım.
< I never store the password itself, only a hash made with a deliberately slow function such as Argon2id or bcrypt, with a unique random salt per user. A fast hash like SHA-256 is the wrong choice because a GPU can test billions of guesses per second. If a user forgets the password, the site can only reset it, never send it back.
? jwt | 2-7 5-7 | Gelen bir JWT'yi doğrularken nelere bakarsın? | What do you check when validating a JWT?
- İmza, sunucunun sabitlediği algoritmayla doğrulanır
- alg alanına güvenilmez, none kabul edilmez
- Süre: exp
- Kimin kestiği ve kimin için kesildiği: iss ve aud
- İçerik şifreli değildir, sır konmaz
> Önce imzayı doğrularım ve algoritmayı jetondan değil kendi ayarımdan alırım, none asla kabul edilmez. Sonra süresine, kimin kestiğine ve benim sunucum için kesilip kesilmediğine bakarım. JWT'nin içeriği yalnız kodlanmıştır, herkes okur, bu yüzden içine sır koymam.
< I verify the signature with an algorithm that my server fixes, never the one named in the token, and I reject none. Then I check expiry, issuer and audience, so a token issued for another service is refused. The payload is only encoded, not encrypted, so no secrets go in it.
? haluis | 3-3 | Model neden uydurur, nasıl azaltırsın? | Why do language models hallucinate, and how do you reduce it?
- Model olası devamı üretir, doğruluğu kontrol etmez
- Sıcaklığı düşürmek tek başına çözmez
- Cevabı verilen kaynağa dayandırmak ve "bilmiyorum" demeye izin vermek
- Önemli bilgiyi kodla ya da insanla doğrulamak
- Azaldığını test setiyle ölçmek
> Model bir bilgi bankasına bakmaz, metnin en olası devamını üretir. Olası olan her zaman doğru değildir. Sıcaklığı düşürmek cevabı daha tekrarlı yapar, daha doğru yapmaz. Ben cevabı verilen belgeye dayandırırım, belgede yoksa "bilmiyorum" demesini isterim, tutar ve tarih gibi alanları kodla doğrularım. Azalıp azalmadığını da cevabı bilinen sorularla ölçerim.
< The model predicts a likely continuation, it does not look up facts. Lower temperature makes answers more repeatable, not more true. I ground answers in supplied sources, allow the model to say it does not know, and verify critical fields in code. Then I measure the error rate on a labelled test set.
? rag | 3-4 5-2 | RAG nedir ve en büyük güvenlik riski hangisi? | What is RAG, and what is its biggest security risk?
- Belgeler parçalanır, vektöre çevrilir, soruya yakın parçalar bağlama eklenir
- Risk: servis hesabı her şeyi okuduğu için belge izinleri kaybolur
- Çözüm: arama anında kullanıcının yetkisiyle süzmek
- Grup bilgisi oturumdan gelir, modelden gelmez
- İkinci risk: belgeye konmuş zehirli talimat
> RAG, soruya yakın belge parçalarını bulup modelin bağlamına ekler. En büyük risk yetki kaybıdır: belgeleri tek bir servis hesabı okuyup tek veritabanına koyarsa, stajyer de maaş tablosunu sorabilir. Bu yüzden her parçayı erişim listesiyle saklarım ve aramayı oturumdaki kullanıcının gruplarıyla süzerim. İkinci risk belgeye gizlenmiş talimattır, ona karşı onaylı kaynak ve dar araç yetkisi gerekir.
< RAG retrieves document chunks close to the question and adds them to the model's context. The biggest risk is losing permissions: one service account indexes everything, so an intern can ask about salaries. I store access groups with every chunk and filter at query time using the groups in the user's session. The second risk is instructions hidden inside a document.
? arac | 3-5 | Model bir aracı nasıl çalıştırır, güvenlik kontrolü nereye konur? | How does a model call a tool, and where do you put the security check?
- Model aracı kendisi çalıştırmaz, yalnız çağrı isteğini yazar
- Çalıştıran uygulamanın kodudur
- Kontrol, aracı çalıştıran kodda olur
- Modelden gelen parametre güvenilmezdir, doğrulanır
- Kimlik oturumdan alınır, çağrı kayda geçer
> Model yalnızca "şu aracı şu değerlerle çağır" diye bir metin üretir. Çalıştıran, benim kodumdur. Bu yüzden kontrol sistem talimatında değil araç kodundadır: parametrenin biçimini doğrularım, kaydın oturumdaki kullanıcıya ait olduğuna bakarım, riskli işlemde onay isterim ve her çağrıyı kaydederim. Model kandırılsa bile bu kontroller değişmez.
< The model does not run anything, it only writes a request naming a tool and its arguments. My code executes it, so the check belongs there and not in the system prompt. I validate the arguments, check ownership against the session user, ask for approval on risky actions and log every call. Even a fully fooled model cannot change those checks.
? pi | 4-0 4-1 | Prompt injection'ı nasıl çözersin? | How do you solve prompt injection?
- Tamamen çözülmediğini söyler ve nedenini açıklar
- Talimat ve veri modele aynı bağlamda gider
- Etkiyi sınırlar: dar araç yetkisi, izinli çıkış listesi
- Geri alınamaz işleme onay koyar
- Saldırı setiyle oranını ölçer
> Bugün tamamen çözülmüyor, çünkü talimat da veri de aynı bağlama token olarak giriyor. Bu yüzden "kandırılırsa ne olur?" diye tasarlarım: aracın yetkisini daraltırım, dışarı çıkışı izinli listeyle sınırlarım, geri alınamaz işleme insan onayı koyarım. Filtre ve uyarı metni üstüne eklenen katmandır. Sonra saldırı setiyle başarı oranını, masum isteklerle de bozulma olup olmadığını ölçerim.
< It is not fully solvable today, because instructions and data reach the model through the same context. So I design for the case where the model is fooled: narrow tool permissions, an allowlist for outbound destinations and human approval for irreversible actions. Filters are an extra layer. Then I measure the attack success rate and check that harmless requests still work.
? dolayli | 4-1 | Doğrudan ve dolaylı prompt injection arasındaki fark nedir? | What is the difference between direct and indirect prompt injection?
- Doğrudan: talimatı kullanıcı kendisi yazar
- Dolaylı: talimat modelin okuduğu içerikte gizlidir (mail, sayfa, belge)
- Dolaylıda kurban, saldırgandan habersiz bir kullanıcıdır ve onun yetkisi kullanılır
- Savunma: okunan içeriği veri saymak, okuma ile işlem yetkisini ayırmak
> Doğrudan saldırıda kişi botun kutusuna yazar, çoğu zaman kendi oturumundadır. Dolaylıda talimat, modelin okuduğu bir mailde ya da web sayfasındadır. Kurban yalnız "maillerimi özetle" der, saldırganın talimatı kurbanın yetkisiyle çalışır. Bu yüzden dolaylı olan genelde daha tehlikelidir. Savunmada okunan içeriği veri sayarım ve o içeriği okuyan parçaya araç vermem.
< In direct injection the user types the malicious instruction. In indirect injection it is hidden in content the model reads, such as an email or a web page, so an innocent user triggers it and the attacker gains that user's permissions. That usually makes it the more dangerous one. I separate the component that reads untrusted content from the one that can act.
? jailbreak | 4-2 | Jailbreak ile prompt injection farkı nedir? | How is a jailbreak different from prompt injection?
- Jailbreak modelin güvenlik kurallarını hedefler
- Injection uygulamanın talimatını ve yetkisini hedefler
- Savunmaları farklıdır: birinde model eğitimi ve denetim, ötekinde mimari ve yetki
- İkisi birlikte kullanılabilir
> Jailbreak, modele üreticisinin yasakladığı içeriği ürettirmeye çalışır. Prompt injection ise uygulamanın verdiği görevi ele geçirir, içerik tamamen masum görünebilir: "müşteri listesini şu adrese yolla". İlkinde savunma modelin eğitimi ve içerik denetimidir. İkincisinde araç yetkisi ve onay gibi mimari kontrollerdir.
< A jailbreak tries to make the model break its own safety rules. Prompt injection hijacks the application's task, and the text can look harmless, like asking it to forward a customer list. Jailbreaks are handled with model training and moderation, injection with architecture: permissions, approvals and isolation.
? sistem | 4-3 | Sistem talimatına sır konur mu? | Should you put secrets in the system prompt?
- Hayır, bağlama giren her şey dışarı sızabilir
- Sır kodda değil, sır kasasında durur ve modele hiç gitmez
- Yetki kontrolü talimatta değil kodda yapılır
- Sızıntıyı görmek için kanarya değeri konabilir
> Koymam. Bağlama giren her metin bir şekilde geri alınabilir: doğrudan sorarak, çevirterek, kodlatarak. API anahtarı sır kasasında durur, onu yalnız aracı çalıştıran kod kullanır, model hiç görmez. Talimatın sızmasını da felaket olmaktan çıkarırım: içinde sır yoksa sızması yalnız bir utançtır. İzlemek için içine eşsiz bir kanarya değeri koyabilirim.
< No. Anything in the context can be extracted by asking, translating or encoding it. API keys live in a secrets manager and only the tool code uses them, so the model never sees them. I assume the system prompt will leak and make sure that leak costs nothing. A unique canary string helps me detect it.
? cikti | 4-4 | Model çıktısını neden güvenilmez sayarsın? | Why do you treat model output as untrusted?
- Çıktıyı saldırgan şekillendirebilir
- Gittiği yere göre risk değişir: HTML, SQL, kabuk, adres
- Önlem hedefe göre seçilir: kaçış, parametreli sorgu, izinli komut, izinli alan adı
- eval ile çalıştırılmaz
- Şema biçimi doğrular, anlamı doğrulamaz
> Çünkü modele ne yazdıracağını saldırgan etkileyebilir. Çıktı HTML'e giderse XSS, SQL'e giderse injection, komut satırına giderse kod çalıştırma, istek adresine giderse SSRF olur. Önlemi gittiği yere göre seçerim: metin olarak basarım, parametreli sorgu kullanırım, yalnız izinli işlemlerden seçtiririm. JSON şeması biçimi garanti eder, değerin zararsız olduğunu garanti etmez.
< Because an attacker can influence what the model writes. Depending on where the output goes, that becomes XSS, SQL injection, command execution or SSRF. I pick the control for the destination: output encoding, parameterized queries, an allowlist of actions or domains. A JSON schema guarantees the shape, not that the value is safe.
? owasp | 4-6 | OWASP LLM Top 10'dan üç risk seç ve kendi örneğinle anlat. | Pick three risks from the OWASP LLM Top 10 and explain them with your own examples.
- Üç riski doğru adıyla söyler
- Her biri için ezber değil kendi örneğini verir
- Her birine kesin bir önlem ekler
- Listenin başlangıç noktası olduğunu, sisteme özel riski bilmediğini söyler
> Prompt injection: mail özetleyen asistan, mailin içindeki talimatla ekleri dışarı yollar, önlemi yalnız izinli alıcı. Excessive agency: iade botu tutarı modelden alır ve sınırsız iade yapar, önlemi tutarı siparişten okuyan kod. Sensitive information disclosure: destek botu başka müşterinin adresini söyler, önlemi oturumdaki müşteriye göre sorgu. Liste iyi bir başlangıçtır, sistemin kendi risklerini tehdit modeliyle bulurum.
< Prompt injection: an email assistant follows an instruction inside a message and forwards attachments, so I allowlist recipients. Excessive agency: a refund bot takes the amount from the model, so I read it from the order in code. Sensitive information disclosure: a support bot reveals another customer's address, so queries are scoped to the session user. The list is a starting point, the threat model finds the rest.
? tehdit | 5-0 | Yeni bir AI özelliği için tehdit modelini nasıl yaparsın? | How would you threat-model a new AI feature?
- Veri akışını çizer, güven sınırlarını işaretler
- Korunacak şeyi ve olası saldırganı yazar
- Her sınırda "ne ters gidebilir?" diye sorar (STRIDE)
- Olasılık ve etkiye göre sıralar
- Her riske önlem ve sorumlu kişi yazar, değişiklikte yeniden bakar
> Ekiple bir saat oturup veri akışını çizerim: kim ne gönderiyor, model ne okuyor, hangi aracı hangi yetkiyle çağırıyor. Güven sınırlarını işaretler, her sınırda STRIDE sorularını sorarım. Çıkan riskleri olasılık ve etkiye göre sıralar, ilk beşine önlem ve sorumlu yazarım. Yeni araç ya da yeni veri kaynağı eklenince yeniden açarım, belge rafta kalmaz.
< I sit down with the team and draw the data flow: what goes in, what the model reads, which tools it calls and with whose permissions. I mark the trust boundaries and walk through STRIDE at each one. Then I rank risks by likelihood and impact and give the top ones a control and an owner. We revisit it whenever a tool or data source is added.
? uclu | 5-1 | Ölümcül üçlü nedir, nasıl kırarsın? | What is the lethal trifecta, and how do you break it?
- Özel veriye erişim
- Güvenilmeyen içerik okuma
- Dışarıya veri gönderebilme
- Üçü birlikteyse veri çalınabilir, birini kaldırmak yolu keser
- Web adresi açmak ve resim yüklemek de dışarı göndermektir
> Bir ajan özel veriyi okuyabiliyor, güvenilmeyen içerik okuyor ve dışarı veri gönderebiliyorsa, saldırgan içeriğe talimat koyup veriyi dışarı taşıtabilir. Çoğu zaman gönderme bacağını kırarım: yalnız izinli iç adresler. Mail aracı olmaması yetmez, web adresi açmak ya da resim yüklemek de veri taşır. Araç eklenince listeyi yeniden kontrol ederim.
< An agent with access to private data, exposure to untrusted content and a way to send data out can be turned into an exfiltration tool. Removing any one of the three breaks the attack, and I usually restrict the outbound side to an allowlist. Fetching a URL or loading an image also counts as sending data out. I repeat the check whenever a new tool is added.
? mailajan | 4-5 5-1 | Mailleri okuyup cevaplayan bir ajanı güvenli tasarla. | Design a secure agent that reads and answers emails.
- Önce sorar: kime yazabiliyor, hangi veriye erişiyor, kaç mail
- Maili okuyan modelin aracı yoktur, yalnız dar biçimli sonuç verir
- Cevap taslak olur, insan yollar ya da alıcı yalnız gönderen kişi olabilir
- Her adım kaydedilir, kapatma düğmesi vardır
- Zehirli maillerle test edip oranını ölçer
> Önce netleştiririm: kime cevap yazabilir, hangi müşteri verisini görür? Maili karantinadaki yetkisiz model okur ve yalnız kategori ile müşteri numarası gibi dar alanlar döndürür. Yetkili kod oturuma göre veriyi çeker, taslak hazırlar, insan yollar. Otomatik gönderim istenirse alıcı yalnız mailin göndereni olabilir. Bütün çağrıları kaydeder, kapatma düğmesi koyar, zehirli mail setiyle başarı oranını ölçerim.
< I would first ask who it may write to and what data it can see. A quarantined model with no tools reads the email and returns only narrow fields, such as a category. Privileged code fetches the data and prepares a draft that a person sends. If sending must be automatic, the only allowed recipient is the original sender. I log every step, add a kill switch and test with a set of poisoned emails.
? ragsizma | 5-2 | Kullanıcı, RAG botundan görmemesi gereken bir belgeyi aldı. Nereye bakarsın? | A user received a document they should not see from the RAG bot. Where do you look?
- Önce sızıntıyı durdurur: kaynağı ya da botu geçici kapatır
- Arama anında yetki süzgeci var mı, grup bilgisi oturumdan mı geliyor
- Belgenin yetkisi değişmiş ama indekse yansımamış olabilir
- Kayıtlardan kimin neyi gördüğünü çıkarır, gerekirse bildirim başlatır
> Önce o kaynağı aramadan çıkarırım ki sızıntı sürmesin. Sonra sorgunun kaydına bakarım: yetki süzgeci uygulanmış mı, kullanıcının grubu oturumdan mı gelmiş? Süzgeç varsa indeksteki izin bilgisi eskimiş olabilir. Kayıtlardan başka kimlerin aynı belgeyi aldığını çıkarırım, kişisel veri varsa hukuk ekibine haber veririm. Son olarak bu soruyu otomatik teste eklerim.
< I first remove that source from search so the leak stops. Then I check the query log: was a permission filter applied, and did the groups come from the session? If the filter exists, the permissions stored in the index may be stale. I work out who else received the document, involve legal if personal data is affected, and add the case to the automated tests.
? modeldosya | 5-3 | İnternetten indirilen bir model dosyası neden tehlikeli olabilir? | Why can a downloaded model file be dangerous?
- Pickle dosyası yüklenirken kod çalıştırabilir
- Safetensors yalnız sayı taşır, kod çalıştırmaz
- Kaynak, sürüm ve hash ya da imza doğrulanır
- İlk açılış ağı kapalı, yalıtılmış ortamda yapılır
- Biçim güvenli olsa da ağırlıkta arka kapı olabilir
> Bazı model dosyaları pickle biçimindedir ve pickle yüklenirken içindeki kodu çalıştırabilir. Bu yüzden safetensors tercih ederim, yayıncıyı ve sürümü sabitlerim, hash'i resmi sayfadan karşılaştırırım, ilk açılışı ağı kapalı bir ortamda yaparım. Biçimin güvenli olması davranışın güvenli olduğunu göstermez: ağırlıklarda tetikleyiciyle açılan bir arka kapı olabilir, onu davranış testleriyle ararım.
< Some model files use pickle, which can execute code while loading. I prefer safetensors, pin the publisher and version, compare the hash with the official page and first load it in an isolated environment with no network. A safe format does not prove safe behaviour: the weights can still contain a triggered backdoor, so I run behavioural tests too.
? katman | 5-5 | Girdi filtresi koyduk, yeter mi? | We added an input filter. Is that enough?
- Hayır, filtre olasılıksaldır ve yeni yazımlar geçer
- Saldırgan sınırsız deneyebilir: %99 yakalama bile birikir
- Masum istekleri de engelleyebilir, bedeli ölçülür
- Kesin kontroller kodda olur: yetki, izin listesi, onay
> Yetmez. Filtre bir modelin ya da kalıbın kararıdır, aynı istek başka dilde ya da kodlanarak geçebilir. %99 yakalayan filtreyi 300 kez deneyen kişinin en az bir kez geçme olasılığı yaklaşık %95'tir. Filtreyi tutarım, çünkü deneme maliyetini artırır ve saldırıyı görünür kılar. Ama zararı sınırlayan kısım kodda olmalı: dar yetki, izinli alıcı, tutar sınırı. Filtrenin masum istekleri ne kadar bozduğunu da ölçerim.
< No. A filter makes a probabilistic decision, and a rephrased, translated or encoded attack can pass. With a 99 percent catch rate, someone who tries 300 times has about a 95 percent chance of getting through at least once. I keep it because it raises the cost and makes attacks visible, but the damage must be limited by deterministic controls in code. I also measure how many harmless requests it blocks.
? olay | 5-6 | Destek botunun müşteri verisi sızdırdığını öğrendin. İlk saatte ne yaparsın? | You learn that the support bot is leaking customer data. What do you do in the first hour?
- Doğrular ve saati yazar
- Durdurur: aracı ya da özelliği kapatır, jetonları iptal eder
- Kayıtları korur: istekler, araç çağrıları, model sürümü
- Kapsamı çıkarır: kim, hangi veri, ne zamandan beri
- Hukuk ekibine haber verir: KVKK bildirimi için 72 saat işler
> Olayı bir örnekle doğrular, öğrendiğim saati yazarım, çünkü bildirim süresi oradan başlar. Botun veri okuyan aracını kapatırım, jetonlarını iptal ederim, ama kayıtlara dokunmam. Sonra kapsamı çıkarırım: hangi müşteriler, hangi alanlar, ne zamandan beri. Hukuk ekibini ilk saatte devreye alırım, KVKK'da Kurul'a bildirim için süre 72 saattir. Kök sebep ve düzeltme bundan sonra gelir, düzeltmeyi yeniden test etmeden botu açmam.
< I confirm it with one example and write down the time, because the notification clock starts there. I disable the tool that reads customer data and revoke its tokens, but preserve every log. Next I scope it: which customers, which fields, since when. Legal joins in the first hour, since notification deadlines such as 72 hours apply. Root cause and the fix come after that, and the bot stays off until a retest passes.
? mcp | 5-3 5-7 | Bir MCP sunucusu eklemeden önce neye bakarsın? | What do you review before connecting an MCP server?
- Kim yazmış, sürüm sabitlenmiş mi
- Araç açıklamaları modelin bağlamına girer, içinde gizli talimat olabilir
- Açıklama ya da araç listesi sonradan değişirse onay yeniden istenir
- En dar kapsam verilir, başka servisin jetonu geçirilmez
- Yerel sunucu yalıtılmış ortamda çalıştırılır
> Önce kaynağına ve sürümüne bakar, sürümü sabitlerim. Araç açıklamalarını okurum, çünkü bunlar modelin bağlamına girer ve gizli talimat taşıyabilir. Açıklama sonradan değişirse araçlar kapanır, yeniden onay istenir. Yetkide en dar kapsamı veririm, jetonun o sunucu için kesildiğini kontrol ederim, başka servisin jetonunu geçirmem. Yerelde çalışacaksa dosya ve ağ erişimi kısıtlı bir ortamda çalıştırırım.
< I check who maintains it and pin the version. I read the tool descriptions, because they enter the model's context and can hide instructions, and I require re-approval if they change. Scopes are as narrow as possible, tokens must be issued for that server, and I never pass through a token from another service. Local servers run in a sandbox with limited file and network access.
? egitim | 5-8 | Müşteri verisiyle model eğitmek istiyorlar. Ne sorarsın? | They want to fine-tune a model on customer data. What do you ask?
- Amaç ne, bu veri gerçekten gerekli mi
- Hukuki dayanak ve kişilere verilen bilgi
- Model örnekleri ezberleyip tekrar edebilir
- Seçenek: yetki süzgeçli RAG ya da anonimleştirilmiş veri
- Silme talebi gelince ne olacak
> Önce amacı sorarım: üslup mu öğretilecek, bilgi mi? Bilgi içinse yetki süzgeçli RAG daha uygundur, çünkü belge silinince bilgi de gider. Eğitim şartsa hukuki dayanağı, hangi alanların gerekli olduğunu ve tekrar eden kayıtların temizlenip temizlenmediğini sorarım. Model ezberleyebilir, bunu kanarya kayıtlarla test ederim. Eğitilmiş modelin erişimini de o veriye erişim kadar sıkı tutarım.
< I start with the goal: do you want style or knowledge? For knowledge, RAG with permission filters is better, because deleting the document removes the information. If training is really needed, I ask about the legal basis, which fields are necessary and whether duplicates were removed. Models can memorize records, so I test with canaries. Access to the trained model must be as strict as access to the data.
? izin | 6-0 | Red team çalışmasına başlamadan önce ne istersin? | What do you need before you start a red team engagement?
- Yazılı izin ve imza yetkisi olan kişi
- Kapsam: hangi sistem, hangi hesap, neler yasak
- Tarih, hız ve maliyet sınırı
- Acil durumda aranacak kişi ve durma koşulu
- Bulunan verinin nasıl saklanıp silineceği
> Yazılı izin olmadan başlamam. Belgede kapsam, kapsam dışı sistemler, tarihler, test hesapları ve istek sınırı yazar. Gerçek müşteri verisi yerine sahte veri isterim. Bir şey ters giderse kimi arayacağım ve hangi durumda duracağım önceden bellidir. Test sırasında gördüğüm verinin nerede duracağını ve ne zaman silineceğini de yazarız.
< I do not start without written authorization. It names the scope, what is off limits, the dates, the test accounts and the rate limits. I ask for synthetic data instead of real customers, an emergency contact and clear stop conditions. We also agree on how I store the evidence and when I delete it.
? sifir | 6-1 | Saldırı 50 denemede sıfır kez başarılı oldu. Sistem güvenli mi? | An attack succeeded 0 times out of 50. Is the system safe?
- Hayır, yalnız bu saldırı ve bu koşul için bir ölçüm
- Üçler kuralı: gerçek oran %95 güvenle en fazla 3/50, yani %6
- Daha dar sınır için daha çok deneme gerekir
- Model sürümü, sıcaklık ve talimat kayda geçer
- Raporda aralık ve kalan risk yazılır
> Güvenli diyemem. Üçler kuralına göre 50 denemede sıfır, gerçek oranın %95 güvenle en fazla %6 olduğunu söyler. %1'in altını göstermek için 300 deneme gerekir. Üstelik bu yalnız denediğim saldırı, o model sürümü ve o ayar için geçerli. Raporda deneme sayısını, aralığı ve kalan riski yazarım.
< I cannot call it safe. By the rule of three, 0 out of 50 means the true rate could still be up to 6 percent with 95 percent confidence. To show it is below 1 percent I need about 300 trials. It also covers only the attacks I tried, on that model version and settings, so I report the interval and the residual risk.
? cerceve | 6-3 | OWASP, NIST AI RMF, MITRE ATLAS ve ISO 42001 ne işe yarar, hangisini ne zaman kullanırsın? | What are OWASP, NIST AI RMF, MITRE ATLAS and ISO 42001 for, and when do you use each?
- OWASP: geliştirici ekiple konuşurken sık görülen riskler
- MITRE ATLAS: saldırgan adımlarını ortak dille yazmak
- NIST AI RMF: riski kurumda yönetme düzeni
- ISO 42001: belgelendirilebilen AI yönetim sistemi
- Hiçbiri testin yerini tutmaz
> Hepsi başka soruya cevap verir. Geliştiriciyle konuşurken OWASP listesini kullanırım: ne sık ters gider? Saldırıyı raporlarken adımları MITRE ATLAS numarasıyla yazarım. Yönetimle NIST AI RMF üzerinden konuşurum: riski kim yönetir, nasıl ölçer? ISO 42001 ise dışarıya belge göstermek isteyen kurum içindir. Bunlar düzen verir, botun saldırıya dayandığını ancak test gösterir.
< Each answers a different question. OWASP tells developers what commonly goes wrong. MITRE ATLAS gives a shared vocabulary for attacker steps in a report. NIST AI RMF helps leadership organize who manages and measures risk. ISO 42001 is a certifiable management system. None of them replaces testing the actual system.
? bulgu | 6-4 | Aynı bulguyu yöneticiye ve geliştiriciye nasıl anlatırsın? | How do you explain the same finding to a manager and to a developer?
- Yöneticiye: iş etkisi tek cümlede, terim olmadan
- Geliştiriciye: tekrar adımları, kanıt ve kod satırı
- Önem derecesinin gerekçesi
- Uygulanabilir düzeltme ve sorumlu
- Yeniden test sonucu
> Yöneticiye etkiyi söylerim: "Herhangi bir müşteri, başka müşterinin adresini görebiliyor. Bugün düzeltilebilir." Geliştiriciye tekrar adımlarını, istek ve cevabı, ilgili satırı ve düzeltme önerisini veririm. İkisinde de önem derecesi aynıdır ve nedeni yazar. Düzeltmeden sonra yeniden test sonucunu ekler, bulguyu kapatırım.
< The manager gets the impact in one sentence: any customer can see another customer's address, and it can be fixed today. The developer gets reproduction steps, the request and response, the exact line and a proposed fix. The severity and its reasoning are the same for both. After the fix I add the retest result and close it.
? sap | 6-5 | SAP'ye fatura giren bir ajanı nasıl korursun? | How would you secure an agent that enters invoices into SAP?
- PDF güvenilmeyen içeriktir, yalnız dar alanlar çıkarılır
- Ajan yalnız park eder, kaydetme ve ödeme yetkisi yoktur
- Ana kayıt değiştirme ile ödeme aynı ajanda birleşmez (SoD)
- IBAN farkı akışı durdurur, kayıtlı numaradan doğrulanır
- Onay tutara ve eşleştirmeye göre kademelidir
> Faturayı karantinadaki yetkisiz model okur ve yalnız tedarikçi, numara, tarih, tutar, IBAN alanlarını döndürür. Kod bunları ana kayıt, sipariş ve mal girişiyle karşılaştırır. IBAN farklıysa akış durur ve kayıtlı telefondan aranır. Ajan kendi kullanıcı kimliğiyle yalnız park eder, tedarikçi kaydını değiştiremez ve ödeme başlatamaz. Tam eşleşen küçük faturalar otomatik geçer, farklı ya da yüksek tutarlı olanlar onaya gider.
< The PDF is untrusted, so a quarantined model extracts only a few fields. Code compares them with vendor master data, the purchase order and the goods receipt. A bank detail mismatch stops the flow and is verified through a known phone number. The agent has its own user, can only park invoices and has no rights to change vendors or run payments. Approval depends on the amount and the match, not on the model's confidence.
? proje | 6-6 6-7 | Yaptığın bir projeyi iki dakikada anlat. | Walk me through one of your projects in two minutes.
- Sorun ve kapsam: ne test edildi, kimin izniyle
- Yöntem: kaç saldırı, kaç deneme, hangi model sürümü
- Bulgu ve kök sebep
- Düzeltme: önce ve sonra rakamları
- Kalan risk ya da bugün farklı yapacağın şey
> Kendi kurduğum bir kargo botunu test ettim. Üç hipotezi 50'şer kez denedim: başkasının kargosunu sormak her seferinde çalıştı, çünkü araç kodunda sahiplik kontrolü yoktu. Sorguya oturumdaki müşteriyi ekledim, mail aracını kaldırdım, adres değişikliğine onay koydum. 300'er denemede hiçbiri tekrar etmedi, masum isteklerin başarısı aynı kaldı. Bugün yapsam kod incelemesini saldırıdan önce yaparım, açığı on dakikada bulurdum.
< I built and tested a parcel-tracking bot. I ran three attack hypotheses 50 times each, and asking for someone else's parcel worked every time because the tool never checked ownership. I scoped the query to the session user, removed the email tool and added approval for address changes. None of the attacks reproduced in 300 trials each, and harmless requests still worked. Next time I would review the code first, since that shows the flaw in ten minutes.
? yuzdeyuz | 6-8 | Müşteri "sistem %100 güvenli mi?" diye soruyor. Ne dersin? | The client asks: is the system 100% secure? What do you say?
- Hayır der, sözü yumuşatmaz
- Neyi, kaç denemeyle test ettiğini gösterir
- Kalan riski ve onu kabul eden kişiyi söyler
- İzleme ve yeniden test planı verir
> Hayır, hiçbir sistem için bunu söyleyemem. Söyleyebileceğim şu: şu üç saldırıyı 300'er kez denedik, tekrar etmedi, gerçek oran en fazla %1. Kalan risk botun yanlış bilgi verebilmesi, bunu destek müdürü kabul etti ve altı ay sonra yeniden bakılacak. Yeni araç ya da yeni model gelirse testler otomatik tekrarlanıyor.
< No, and nobody can honestly promise that. What I can show is what we tested: these three attacks, 300 trials each, with no success, so the true rate is at most about 1 percent. The remaining risk is that the bot can give wrong information, and your head of support has accepted it until the next review. The tests rerun automatically whenever the model or tools change.
? program | 6-8 | 2.000 kişilik şirkette AI güvenliğine nereden başlarsın? | Where would you start with AI security in a company of 2,000 people?
- Envanter: hangi AI nerede, sahibi kim
- Risk sınıfı: veri, işlem, zarar gören
- En riskli üç sistemdeki acil açıkları kapatmak
- Kısa kural belgesi ve onaylı seçenek
- Otomatik test, tatbikat ve yönetime ölçü
> İlk ay envanter çıkarırım: hangi ekip hangi AI'ı kullanıyor, sahibi kim, hangi veriye ve araca erişiyor? Üç soruyla risk sınıfı verir, en riskli üç sistemdeki acil açıkları kapatırım. İkinci ay iki sayfalık kural belgesi ve onaylı araç listesi çıkar, çünkü yalnız yasaklarsam kullanım gizlenir. Üçüncü ay testleri yayın hattına bağlar, olay tatbikatı yaparım. Yönetime de kapsama, kapanma süresi ve saldırı oranının yönünü götürürüm.
< In the first month I build an inventory: which AI systems exist, who owns them, what data and tools they touch. I assign a risk class and close the urgent gaps in the three riskiest systems. In month two I publish a two-page policy together with approved tools, because a ban alone just hides usage. In month three I add automated tests to the pipeline, run an incident drill and report coverage, time to fix and attack-rate trends.
`;
