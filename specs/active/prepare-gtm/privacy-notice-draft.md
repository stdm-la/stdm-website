# Unpublished privacy-notice draft — Google Tag Manager

- **Slug:** `prepare-gtm`
- **Status:** unpublished draft
- **Spanish mirror:** `privacy-notice-draft.es.md`
- **Rendered sources (unchanged in this change):** `src/content/privacy/en.ts`, `src/content/privacy/notice.ts`

English is the source of truth. Keep `privacy-notice-draft.es.md` in sync in the same pull request.

This file is not a site route. `next.config.ts` limits pages to JavaScript and TypeScript, so this Markdown is not published. Do not copy this wording onto `/privacy` or `/privacidad` until Óscar Alemán approves publication. The current notice is the lawyer's text, verbatim; this draft is proposed replacement copy and still needs that review.

Do not enable a real `NEXT_PUBLIC_GTM_ID` while the live notice still says the site includes no analytics or advertising tools.

## Why the live notice must change before GTM is enabled

Published English sentence today (`src/content/privacy/en.ts`, section 2.c):

> **Analytics and advertising.** We do not include analytics or advertising tools on the website. If we ever use them, we will update this notice.

Published Spanish sentence today (`src/content/privacy/notice.ts`, section 2.c):

> **Analítica y publicidad.** No incorporamos en el sitio herramientas de analítica ni de publicidad. Si algún día las usamos, actualizaremos este aviso.

If Google Tag Manager is loaded, that claim is no longer accurate. Google Tag Manager is a tag container. It can load analytics or advertising tags that STDM configures later.

## Proposed English replacements

Apply these edits to `src/content/privacy/en.ts` only after approval. Keep the rest of the lawyer's notice unless counsel asks for more.

### Section 2.c — replace the analytics bullet

Replace:

```text
- **Analytics and advertising.** We do not include analytics or advertising tools on the website. If we ever use them, we will update this notice.
```

With:

```text
- **Analytics and advertising.** The website may load Google Tag Manager. Google Tag Manager is a tag container: it can load analytics or advertising tools that STDM configures in that container. Those tools may use cookies or similar technologies and may receive technical visit data, such as pages viewed, browser type, and the date and time of the visit. Google may process that data on servers outside Costa Rica. If we change the tools loaded through Google Tag Manager, we will update this notice.
```

### Section 4 — add Google to the technology-provider list

After the hosting-provider bullet, add:

```text
- **Google Tag Manager (Google)**, when it is enabled on the website;
```

### Version and date

When this copy is published, raise the notice version, fill both `[publication date]` placeholders with the new publication date, and add a version-history line. Do not change `PRIVACY_NOTICE_PUBLISHED_ON` in this preparation change.

## How to apply later

1. Óscar supplies the real GTM container ID and decides whether staging and production share it.
2. Counsel or Óscar reviews this draft, including whether a consent manager is required before tags load.
3. Update the cookie-banner sentences in `src/locales/en.json` and `src/locales/es.json` if the banner must describe analytics cookies.
4. Edit `src/content/privacy/en.ts` and `src/content/privacy/notice.ts` together, then rebuild.
5. Set `NEXT_PUBLIC_GTM_ID` on the Amplify build that should load GTM, and rebuild. Leave the variable unset on any environment that must keep GTM off.
6. Confirm `/privacy` and `/privacidad` no longer say the site has no analytics tools, and confirm the GTM snippets appear only after the valid ID is present at build time.
