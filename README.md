# Cloudflare Indicator

Cloudflare Indicator is a WebExtension for Chromium-based browsers and Firefox. It inspects the main document connection and warns when the site appears to use Cloudflare.

The extension applies a user-selected threat model: **Cloudflare is treated as a compromised intermediary**. A detected site receives a red crossed-out HTTPS icon and a red `!` badge. Sites with no detected indicators receive a green HTTPS icon and a green `✓` badge. This is a threat model, not technical proof that a particular server has been compromised.

## Features

- Detects Cloudflare-related HTTP response headers, including `CF-RAY`, `Server`, `CDN-Loop`, and related headers.
- Checks the main connection IP address against the official Cloudflare IPv4 and IPv6 ranges.
- Queries DNS A/AAAA and NS records, including Cloudflare-hosted zones and `*.ns.cloudflare.com` name servers.
- Reads the actual TLS certificate chain in Firefox with `webRequest.getSecurityInfo()` when available.
- Shows red, green, or neutral icons without automatic desktop notifications.
- Provides a detailed popup only when the user clicks the extension icon.
- Supports 32 locales, including English, Russian, Spanish, French, Ukrainian, German, Italian, Japanese, Portuguese, Simplified and Traditional Chinese, Korean, Polish, Dutch, Finnish, Swedish, Norwegian, Turkish, Hebrew, Hindi, Arabic, and Georgian.
- Uses the browser's locale through the standard `chrome.i18n` API, with English as the fallback.

## Packages

- `dist/cloudflare-indicator-chromium.zip`
- `dist/cloudflare-indicator-firefox.xpi`

The unpacked source is available in `chromium/` and `firefox/`.

## Installation

### Chromium, Brave, Edge, and compatible browsers

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Choose **Load unpacked**.
4. Select the `chromium/` directory.

To update an unpacked installation, replace the source files and click **Reload** on the extension card.

### Firefox

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on**.
3. Select `dist/cloudflare-indicator-firefox.xpi` or `firefox/manifest.json`.

Temporary Firefox add-ons are removed when the browser restarts. Permanent installation requires signing through Mozilla's add-on distribution process.

## Permissions

Both versions request:

- `webRequest` to inspect main-frame responses and connection metadata;
- `storage` to retain the current status for each tab;
- HTTP and HTTPS host access required for detection and DNS-over-HTTPS requests.

Firefox additionally requests `webRequestBlocking`, which is required by its certificate inspection API.

The extension does **not** request `debugger`, `notifications`, or native messaging permissions.

## Privacy

Read the full [Privacy Policy](PRIVACY.md).

- Detection and result processing run locally in the extension.
- DNS A/AAAA and NS queries are sent to **Google DNS-over-HTTPS**. Google can see the queried hostnames.
- No analytics, tracking, or third-party certificate lookup service is used.
- No certificate data is uploaded.

## Detection limitations

- A negative result does not prove that Cloudflare is absent. Headers may be stripped, DNS answers may differ from the browser's resolver, and some connections may not expose all metadata.
- Only the main document is evaluated; Cloudflare-hosted subresources do not mark the containing site.
- DNS-over-HTTPS results may differ from the browser's actual DNS resolution. The main connection IP is a separate check supplied by the browser.
- Certificate matching looks for an explicit `Cloudflare` mention in Subject or Issuer. A third-party certificate authority does not mean Cloudflare is absent.
- Chromium's `securityInfo` support depends on the browser implementation. Other checks continue when certificate information is unavailable.
- Cloudflare detection alone does not prove interception, compromise, or a connection to any government agency.

## Source layout

```text
chromium/
  manifest.json
  background.js
  detection.js
  popup.html
  popup.css
  popup.js
  icons/
  _locales/
firefox/
  manifest.json
  background.js
  detection.js
  popup.html
  popup.css
  popup.js
  icons/
  _locales/
dist/
  cloudflare-indicator-chromium.zip
  cloudflare-indicator-firefox.xpi
```

Shared implementation files are kept identical between browsers. Browser-specific manifests select the appropriate background mode and certificate capabilities.


## Store publication

The `store/` directory contains the canonical English listing, localized listings, reviewer notes, disclosure guidance, a submission checklist, and store screenshots. The public privacy policy is in [PRIVACY.md](PRIVACY.md), and the project is available under the [MIT License](LICENSE).
