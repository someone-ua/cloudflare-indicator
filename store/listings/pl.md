# Cloudflare Indicator

## Short description

Oznacza Cloudflare jako niezaufanego pośrednika na podstawie nagłówków HTTP, adresów IP, DNS i certyfikatów, jeśli przeglądarka to obsługuje.

## Description

Wykryto Cloudflare — zgodnie z wybranym modelem zagrożeń pośrednik jest uznawany za skompromitowanego.

To rozszerzenie stosuje wybrany model zagrożeń: Cloudflare jest uznawane za skompromitowanego pośrednika. Ponieważ Cloudflare kończy połączenie TLS witryny, połączenie nie jest end-to-end między użytkownikiem a źródłem.

### Wyniki sprawdzeń

- Nagłówki HTTP
- IP głównego połączenia
- DNS A/AAAA i NS
- Certyfikat TLS

Nie wykryto wskaźników Cloudflare: Żadne dostępne sprawdzenie nie dało dopasowania.

Przyjmij, że Cloudflare może mieć dostęp do przesyłanych danych. Jeśli jest to nieakceptowalne, nie korzystaj z witryny.

To jest wybrany model zagrożeń, a nie techniczne potwierdzenie kompromitacji konkretnego serwera.

### Wykryte wskaźniki

Rekordy DNS A/AAAA i NS są pobierane przez Google DNS-over-HTTPS; odpowiedź może różnić się od DNS przeglądarki. Adres IP głównego połączenia dostarcza przeglądarka. Wynik negatywny nie gwarantuje braku Cloudflare.

Firefox pokazuje certyfikat rzeczywistego połączenia TLS. W Chromium obsługa securityInfo zależy od implementacji przeglądarki; jeśli jest niedostępna, pozostałe sprawdzenia są kontynuowane. Wyszukiwane są tylko wyraźne wzmianki o Cloudflare w Subject/Issuer: zewnętrzny urząd certyfikacji nie oznacza braku Cloudflare.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
