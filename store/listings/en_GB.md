# Cloudflare Indicator

## Short description

Marks Cloudflare as an untrusted intermediary using HTTP headers, IP addresses, DNS, and certificates when supported.

## Description

Cloudflare detected — under the selected threat model, the intermediary is considered compromised.

This extension uses the selected threat model: Cloudflare is treated as a compromised intermediary. Because Cloudflare terminates TLS for the site, the connection is not end-to-end between you and the origin.

### Check results

- HTTP headers
- Main connection IP
- DNS A/AAAA and NS
- TLS certificate

No Cloudflare indicators detected: None of the available checks produced a match.

Assume that transmitted data is accessible to Cloudflare. If this is unacceptable, do not use the site.

This is a chosen threat model, not technical confirmation that a particular server has been compromised.

### Detected indicators

DNS A/AAAA and NS records are requested through Google DNS-over-HTTPS; the answer may differ from the browser's DNS. The main connection IP is provided by the browser. A negative result does not guarantee the absence of Cloudflare.

Firefox shows the certificate of the actual TLS connection. In Chromium, securityInfo support depends on the browser implementation; other checks continue if it is unavailable. Only explicit mentions of Cloudflare in Subject/Issuer are matched: a third-party certificate authority does not mean Cloudflare is absent.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
