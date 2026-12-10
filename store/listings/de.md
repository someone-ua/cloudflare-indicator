# Cloudflare Indicator

## Short description

Markiert Cloudflare als nicht vertrauenswürdigen Vermittler, der HTTP-Header, IP-Adressen, DNS und Zertifikate verwendet, sofern dies unterstützt wird.

## Description

Cloudflare erkannt – unter dem ausgewählten Bedrohungsmodell gilt der Vermittler als kompromittiert.

Diese Erweiterung nutzt das ausgewählte Bedrohungsmodell: Cloudflare wird als kompromittierter Vermittler behandelt. Da Cloudflare TLS für die Site beendet, ist die Verbindung zwischen Ihnen und dem Ursprung nicht durchgehend.

### Überprüfen Sie die Ergebnisse

- HTTP-Header
- Hauptverbindungs-IP
- DNS A/AAAA und NS
- TLS-Zertifikat

Keine Cloudflare-Indikatoren erkannt: Keiner der verfügbaren Schecks ergab eine Übereinstimmung.

Gehen Sie davon aus, dass die übertragenen Daten für Cloudflare zugänglich sind. Wenn dies nicht akzeptabel ist, nutzen Sie die Website nicht.

Hierbei handelt es sich um ein ausgewähltes Bedrohungsmodell und nicht um eine technische Bestätigung, dass ein bestimmter Server kompromittiert wurde.

### Erkannte Indikatoren

DNS-A/AAAA- und NS-Einträge werden über Google DNS-over-HTTPS angefordert; Die Antwort kann vom DNS des Browsers abweichen. Die Hauptverbindungs-IP wird vom Browser bereitgestellt. Ein negatives Ergebnis garantiert nicht die Abwesenheit von Cloudflare.

Firefox zeigt das Zertifikat der tatsächlichen TLS-Verbindung an. In Chromium hängt die Unterstützung von securityInfo von der Browser-Implementierung ab; Andere Prüfungen werden fortgesetzt, wenn es nicht verfügbar ist. Nur explizite Erwähnungen von Cloudflare in Betreff/Aussteller werden abgeglichen: Eine Zertifizierungsstelle eines Drittanbieters bedeutet nicht, dass Cloudflare nicht vorhanden ist.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
