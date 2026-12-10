# Reviewer notes and disclosure guidance

## Single purpose

Cloudflare Indicator detects indicators of Cloudflare in the main document connection and presents the result as a toolbar icon and optional popup.

## Permission justification

### `webRequest`

Required to observe main-frame HTTP(S) response headers, request IDs, response state, and connection IP metadata. The extension filters events to `main_frame` and does not inspect unrelated subresources for the site-level decision.

### Host permissions: `http://*/*` and `https://*/*`

The extension must evaluate whichever HTTP(S) site the user visits. Detection cannot be limited to a fixed domain list. The same host access permits DNS-over-HTTPS requests to `dns.google`.

### `storage`

Stores per-tab detection status and technical evidence. Entries are deleted when the tab closes and cleared on extension installation or browser startup.

### Firefox `webRequestBlocking`

Firefox requires this permission for `browser.webRequest.getSecurityInfo()` with a blocking `onHeadersReceived` listener. The listener does not modify, block, redirect, or rewrite network traffic. It only reads response headers and requests certificate information.

## Data disclosure

- The extension reads the main page URL, hostname, selected response headers, connection IP, DNS results, and available certificate Subject/Issuer.
- Hostnames are transmitted to Google DNS-over-HTTPS for A/AAAA and NS queries.
- No page body, password, cookie, form input, or advertising identifier is collected.
- No analytics, tracking, remote account, or certificate lookup service is used.
- No information is sold or shared for advertising.
- Results remain in local extension storage.

For store forms, disclose visited-site/web-activity information and DNS transmission using the closest categories available in the current form. Do not select a blanket claim that no data leaves the device: hostnames are sent to Google.

Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md

## Remote code

No remote code is downloaded or executed. All JavaScript, CSS, icons, and localization files are included in the package. DNS responses contain data only and are not evaluated as code.

## Test instructions

No account or credentials are required.

Chromium/Brave:

1. Load the unpacked `chromium/` directory or install the submitted package.
2. Visit `https://www.cloudflare.com/`.
3. Expected: red crossed-out HTTPS icon, `!` badge, and detected evidence in the popup.
4. Visit `https://www.google.com/`.
5. Expected after checks finish: green HTTPS icon and `✓` badge.
6. Open a browser-internal page such as `chrome://extensions`; the extension remains neutral because internal pages are not inspected.

Firefox:

1. Load `firefox/manifest.json` as a temporary add-on or use the signed XPI.
2. Repeat the Cloudflare and Google checks.
3. When Firefox exposes the certificate chain, the popup includes its Subject and Issuer.

Expected implementation-dependent behavior: Chromium browsers may not provide `securityInfo`. This produces a certificate availability message without preventing HTTP, IP, or DNS detection.

## Contact

https://github.com/someone-ua/cloudflare-indicator/issues
