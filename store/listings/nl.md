# Cloudflare Indicator

## Short description

Markeert Cloudflare als een onbetrouwbare tussenpersoon op basis van HTTP-headers, IP-adressen, DNS en certificaten, indien ondersteund.

## Description

Cloudflare gedetecteerd — volgens het gekozen dreigingsmodel wordt de tussenpersoon als gecompromitteerd beschouwd.

Deze extensie gebruikt het gekozen dreigingsmodel: Cloudflare wordt beschouwd als een gecompromitteerde tussenpersoon. Omdat Cloudflare de TLS van de site beëindigt, is de verbinding niet end-to-end tussen u en de oorsprong.

### Controleanalyse

- HTTP-headers
- IP van hoofdverbinding
- DNS A/AAAA en NS
- TLS-certificaat

Geen Cloudflare-indicatoren gedetecteerd: Geen van de beschikbare controles leverde een overeenkomst op.

Ga ervan uit dat Cloudflare toegang heeft tot verzonden gegevens. Als dit onaanvaardbaar is, gebruik de site dan niet.

Dit is het gekozen dreigingsmodel, geen technische bevestiging dat een specifieke server is gecompromitteerd.

### Gedetecteerde indicatoren

DNS A/AAAA- en NS-records worden opgevraagd via Google DNS-over-HTTPS; het antwoord kan afwijken van de DNS van de browser. Het IP van de hoofdverbinding wordt door de browser verstrekt. Een negatief resultaat garandeert niet dat Cloudflare afwezig is.

Firefox toont het certificaat van de werkelijke TLS-verbinding. In Chromium hangt securityInfo-ondersteuning af van de browserimplementatie; andere controles gaan door als deze ontbreekt. Alleen expliciete vermeldingen van Cloudflare in Subject/Issuer worden vergeleken: een externe certificeringsinstantie betekent niet dat Cloudflare afwezig is.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
