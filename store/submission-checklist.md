# Store submission checklist

## Shared release inputs

- Version: 1.4.3
- Canonical listing: `store/listing-en.md`
- Localized listings: `store/listings/`
- Reviewer notes: `store/review-notes.md`
- Privacy policy: `PRIVACY.md`
- License: `LICENSE` (MIT)
- Screenshots: `store/assets/`
- Public repository: https://github.com/someone-ua/cloudflare-indicator

The public privacy-policy URL becomes available after the release files are committed and pushed to the `main` branch:

https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md

## Chrome Web Store / Brave

1. Register or sign in at https://chrome.google.com/webstore/devconsole.
2. Choose **Add new item**.
3. Upload `dist/cloudflare-indicator-chromium.zip`.
4. Fill the store listing from `store/listing-en.md` and add localized listings where desired.
5. Add both screenshots from `store/assets/`.
6. In **Privacy**, use `store/review-notes.md` for the single-purpose statement, permission justifications, and data disclosures.
7. Link the public privacy policy.
8. Set public distribution and desired regions.
9. Submit for review.

Brave users install from the Chrome Web Store; no separate Brave listing is required.

## Firefox Add-ons

1. Sign in at https://addons.mozilla.org/developers/.
2. Choose **Submit a New Add-on**.
3. Choose **On this site** for a public listing, or **On your own** for signed self-distribution.
4. Upload `dist/cloudflare-indicator-firefox.xpi`.
5. Resolve every validation error and review privacy/security warnings.
6. Fill the listing from `store/listing-en.md` or the corresponding localized file.
7. Select the MIT license and add the privacy policy.
8. Link the unminified source on GitHub and include `store/review-notes.md` in reviewer notes.
9. Submit the version.

## Microsoft Edge Add-ons

1. Open Partner Center and the Edge developer program.
2. Choose **Create new extension**.
3. Upload `dist/cloudflare-indicator-chromium.zip`.
4. Complete Availability, Properties, Privacy, and Store Listings.
5. Use the same screenshots, privacy policy, data disclosures, and reviewer notes.
6. Submit for certification.

## Before every update

- Increment both manifest versions identically.
- Rebuild both packages.
- Test a Cloudflare site, a non-Cloudflare site, and an internal browser page.
- Check that no `debugger`, `notifications`, or native messaging permission was added.
- Update screenshots and listings if the UI changed.
- Commit and push the release files so the public privacy-policy and source links match the submitted version.
