# Cloudflare Indicator

## Short description

Markerer Cloudflare som en upålitelig mellompart basert på HTTP-headere, IP-adresser, DNS og sertifikater når nettleseren støtter det.

## Description

Cloudflare oppdaget — ifølge den valgte trusselmodellen regnes mellomparten som kompromittert.

Utvidelsen bruker den valgte trusselmodellen: Cloudflare regnes som en kompromittert mellompart. Fordi Cloudflare avslutter nettstedets TLS, er forbindelsen ikke ende-til-ende mellom deg og opprinnelsen.

### Kontrollresultater

- HTTP-headere
- Hovedforbindelsens IP
- DNS A/AAAA og NS
- TLS-sertifikat

Ingen Cloudflare-indikatorer oppdaget: Ingen av de tilgjengelige kontrollene ga et treff.

Anta at overførte data er tilgjengelige for Cloudflare. Hvis dette er uakseptabelt, ikke bruk nettstedet.

Dette er den valgte trusselmodellen, ikke en teknisk bekreftelse på at en bestemt server er kompromittert.

### Oppdagede indikatorer

DNS A/AAAA- og NS-poster hentes via Google DNS-over-HTTPS; svaret kan avvike fra nettleserens DNS. Hovedforbindelsens IP oppgis av nettleseren. Et negativt resultat garanterer ikke at Cloudflare mangler.

Firefox viser sertifikatet for den faktiske TLS-forbindelsen. I Chromium avhenger securityInfo-støtte av nettleserens implementering; andre kontroller fortsetter hvis den mangler. Bare eksplisitte Cloudflare-nevnelser i Subject/Issuer samsvares: en ekstern sertifiseringsmyndighet betyr ikke at Cloudflare mangler.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
