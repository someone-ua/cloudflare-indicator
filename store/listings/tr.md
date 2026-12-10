# Cloudflare Indicator

## Short description

Tarayıcı desteklediğinde Cloudflare’i HTTP başlıkları, IP adresleri, DNS ve sertifikalarla güvenilmez aracı olarak işaretler.

## Description

Cloudflare algılandı — seçilen tehdit modeline göre aracı ele geçirilmiş kabul edilir.

Bu uzantı seçilen tehdit modelini uygular: Cloudflare ele geçirilmiş bir aracı olarak kabul edilir. Cloudflare sitenin TLS bağlantısını sonlandırdığı için bağlantı, sizinle kaynak arasında uçtan uca değildir.

### Kontrol sonuçları

- HTTP başlıkları
- Ana bağlantı IP’si
- DNS A/AAAA ve NS
- TLS sertifikası

Cloudflare göstergesi algılanmadı: Kullanılabilir kontrollerin hiçbiri eşleşme bulamadı.

İletilen verilerin Cloudflare tarafından erişilebilir olduğunu varsayın. Bu kabul edilemezse siteyi kullanmayın.

Bu, seçilen tehdit modelidir; belirli bir sunucunun ele geçirildiğine dair teknik bir doğrulama değildir.

### Algılanan göstergeler

DNS A/AAAA ve NS kayıtları Google DNS-over-HTTPS üzerinden istenir; yanıt tarayıcının DNS’sinden farklı olabilir. Ana bağlantı IP’si tarayıcı tarafından sağlanır. Olumsuz sonuç Cloudflare’in bulunmadığını garanti etmez.

Firefox gerçek TLS bağlantısının sertifikasını gösterir. Chromium’da securityInfo desteği tarayıcı uygulamasına bağlıdır; yoksa diğer kontroller devam eder. Yalnızca Subject/Issuer alanlarında açıkça Cloudflare geçmesi eşleştirilir: üçüncü taraf bir sertifika yetkilisi Cloudflare’in olmadığı anlamına gelmez.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
