# Chrome Web Store / Microsoft Edge / Firefox listing

## Name

Cloudflare Indicator

## Short description

Detect Cloudflare intermediaries and show a clear red or green connection indicator.

## Full description

Cloudflare Indicator shows whether the main website connection displays indicators of Cloudflare.

The extension checks HTTP response headers, the main connection IP address, DNS A/AAAA and NS records, and TLS certificate information when supported by the browser. Technical evidence is available in a popup that opens only when you click the icon.

The indicator has three states:

- Red crossed-out HTTPS icon and `!`: Cloudflare detected.
- Green HTTPS icon and `✓`: no Cloudflare indicators detected after the available checks.
- Neutral icon: checking, unsupported page, or unavailable data.

Cloudflare Indicator applies a selected threat model in which Cloudflare is treated as a compromised intermediary. This is a threat model, not proof that a particular server or connection has been compromised.

Features:

- Main-document detection, not unrelated subresources.
- Official Cloudflare IPv4 and IPv6 ranges.
- Cloudflare DNS and authoritative name-server detection.
- Firefox TLS certificate inspection when available.
- No automatic desktop notifications.
- No advertising, analytics, or tracking.
- 32 localized browser languages with English fallback.

Privacy: DNS hostnames are queried through Google DNS-over-HTTPS. Other detection and result processing are local. Read the full privacy policy before installation.

A negative result does not guarantee the absence of Cloudflare. Certificate and DNS information may be incomplete or differ from the browser's connection.

License: MIT.

## Category

Privacy and security.

## Search terms

Cloudflare, CDN, privacy, TLS, HTTPS, DNS, proxy, intermediary, connection indicator.

## Links

- Website: https://github.com/someone-ua/cloudflare-indicator
- Support: https://github.com/someone-ua/cloudflare-indicator/issues
- Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
- Source code: https://github.com/someone-ua/cloudflare-indicator
- License: https://github.com/someone-ua/cloudflare-indicator/blob/main/LICENSE

## Screenshot captions

1. Red warning: Cloudflare detected in the main website connection.
2. Green status: no Cloudflare indicators found by the available checks.

## Firefox-specific fields

- Experimental: no.
- Requires payment, non-free services, or additional hardware: no.
- License: MIT.
- Recommended Firefox categories: Privacy & Security and Developer Tools.
- Source code: not minified or obfuscated; link to the public GitHub repository.
