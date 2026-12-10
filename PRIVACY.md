# Privacy Policy

Cloudflare Indicator is designed to work locally in the browser. This policy explains what information the extension reads, stores, and transmits.

## Information processed

For the main document of an HTTP(S) tab, the extension processes:

- the page URL and hostname;
- selected HTTP response headers;
- the remote IP address when supplied by the browser;
- DNS A/AAAA and NS records;
- TLS certificate Subject and Issuer information when the browser exposes it.

The extension does not read form fields, passwords, cookies, or page body content.

## DNS-over-HTTPS

To check A/AAAA and NS records, the extension sends the hostname to **Google DNS-over-HTTPS** at `https://dns.google/resolve`.

This means Google receives the hostname being checked and network metadata normally associated with an HTTPS request, such as the user's IP address. The extension does not send Google the full browsing history, page contents, or credentials.

Google's handling of this information is governed by its own privacy policy: <https://policies.google.com/privacy>.

## Local storage

The current status and technical evidence are stored in the browser's local extension storage, keyed by tab ID. Entries are removed when the tab is closed. Stored states are also cleared when the extension is installed or the browser starts.

No remote account, database, analytics service, advertising identifier, or tracking pixel is used.

## Certificate information

Certificate processing is local. No certificate data or hostnames are sent to a certificate lookup service. In Chromium, certificate availability depends on the browser's implementation. Firefox can expose the actual connection certificate through its WebExtensions API.

## Permissions

- `webRequest` and HTTP(S) host access are used to inspect main-document responses and connection metadata.
- `storage` is used only for per-tab results.
- Firefox uses `webRequestBlocking` because Mozilla requires it for `getSecurityInfo()`; the extension does not modify or block responses.
- The extension does not request `debugger`, `notifications`, or native messaging permissions.

## Threat model

The extension's red warning applies a selected threat model in which Cloudflare is treated as a compromised intermediary. Detection does not independently prove interception, compromise, or illegal activity.

## Contact

Questions and privacy reports can be submitted through the project's GitHub issue tracker:

<https://github.com/someone-ua/cloudflare-indicator/issues>
