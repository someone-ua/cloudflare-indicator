# Cloudflare Indicator

## Short description

Markerar Cloudflare som en otillförlitlig mellanhand med HTTP-rubriker, IP-adresser, DNS och certifikat när webbläsaren stöder det.

## Description

Cloudflare upptäckt — enligt den valda hotmodellen betraktas mellanhanden som komprometterad.

Tillägget använder den valda hotmodellen: Cloudflare betraktas som en komprometterad mellanhand. Eftersom Cloudflare avslutar webbplatsens TLS är anslutningen inte end-to-end mellan dig och ursprunget.

### Kontrollresultat

- HTTP-rubriker
- Huvudanslutningens IP
- DNS A/AAAA och NS
- TLS-certifikat

Inga Cloudflare-indikatorer upptäckta: Ingen av de tillgängliga kontrollerna gav en träff.

Anta att överförda data är tillgängliga för Cloudflare. Om detta är oacceptabelt ska du inte använda webbplatsen.

Detta är den valda hotmodellen, inte en teknisk bekräftelse på att en viss server har komprometterats.

### Upptäckta indikatorer

DNS A/AAAA- och NS-poster hämtas via Google DNS-over-HTTPS; svaret kan skilja sig från webbläsarens DNS. Huvudanslutningens IP tillhandahålls av webbläsaren. Ett negativt resultat garanterar inte att Cloudflare saknas.

Firefox visar certifikatet för den faktiska TLS-anslutningen. I Chromium beror securityInfo-stödet på webbläsarens implementering; andra kontroller fortsätter om det saknas. Endast uttryckliga omnämnanden av Cloudflare i Subject/Issuer matchas: en extern certifikatutfärdare betyder inte att Cloudflare saknas.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
