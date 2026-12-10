# Cloudflare Indicator

## Short description

Contrassegna Cloudflare come intermediario non affidabile tramite intestazioni HTTP, indirizzi IP, DNS e certificati, se supportato dal browser.

## Description

Cloudflare rilevato: secondo il modello di minaccia scelto, l’intermediario è considerato compromesso.

Questa estensione applica il modello di minaccia scelto: Cloudflare è considerato un intermediario compromesso. Poiché Cloudflare termina la connessione TLS del sito, la connessione non è end-to-end tra te e l’origine.

### Risultati dei controlli

- Intestazioni HTTP
- IP della connessione principale
- DNS A/AAAA e NS
- Certificato TLS

Nessun indicatore di Cloudflare rilevato: Nessuno dei controlli disponibili ha prodotto una corrispondenza.

Considera i dati trasmessi accessibili a Cloudflare. Se questo è inaccettabile, non usare il sito.

Questo è il modello di minaccia scelto, non la conferma tecnica che un determinato server sia stato compromesso.

### Indicatori rilevati

I record DNS A/AAAA e NS vengono richiesti tramite Google DNS-over-HTTPS; la risposta può differire dal DNS del browser. L’IP della connessione principale è fornito dal browser. Un risultato negativo non garantisce l’assenza di Cloudflare.

Firefox mostra il certificato della connessione TLS reale. In Chromium, il supporto di securityInfo dipende dall’implementazione del browser; se non è disponibile, gli altri controlli continuano. Vengono cercate solo menzioni esplicite di Cloudflare in Subject/Issuer: un’autorità di certificazione esterna non implica l’assenza di Cloudflare.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
