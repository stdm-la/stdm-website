# Spec: Prepare Google Tag Manager

- **Slug:** `prepare-gtm`
- **Status:** active
- **Spanish mirror:** `spec.es.md`
- **Constitution:** [docs/constitution.md](../../docs/constitution.md)

English is the source of truth. Keep `spec.es.md` in sync in the same pull request.

## Problem

Óscar Alemán asked to add Google Tag Manager (GTM) to the public STDM site (`stdm-la.com`). He did not supply a container ID. The live HTML of `https://www.stdm-la.com` and `https://stdm-la.com` on 26 December 2026 contains no `GTM-`, `googletagmanager`, or `gtag`. The repository, env documentation, and build config also contain no GTM container ID, GTM/gtag snippet, or analytics environment variable.

The published privacy notice still says the site includes no analytics or advertising tools. Merging a notice change would publish that copy. GTM must stay off until a real container ID is configured, and the published notice must stay unchanged until Óscar approves publication of the replacement copy.

## Goals

- Install the official GTM head script and the noscript iframe immediately after the opening `<body>`, on every page, through the shared root layout.
- Read the container ID from a public build-time environment variable. Default is off: missing, empty, or invalid values render neither snippet.
- Document the variable name and the off-by-default rule.
- Prepare bilingual replacement privacy copy in an unpublished SDD artifact. Leave the rendered `/privacy` and `/privacidad` pages unchanged.
- Record how the existing cookie banner actually works, and whether GTM should wait for that banner.

## Non-goals

- Inventing, guessing, or committing a GTM container ID, including a placeholder that looks like a real ID in rendered HTML.
- Publishing GTM, deploying, merging, or pushing to `staging` or `main`.
- Applying the proposed privacy wording to the live notice pages in this change.
- Replacing the cookie banner with a category-based consent manager.
- Adding Google Analytics (`gtag.js`) as a separate snippet. Tags belong in the GTM container after Óscar configures it.
- Adding a new automated test runner. This repository has no `test` script and no `*.test.*` / `*.spec.*` files.

## Requirements

1. Bilingual ES/EN parity for any user-facing copy or content. This change prepares Spanish and English privacy drafts together and does not change rendered copy.
2. Safari 12–15 compatibility (no `.toSorted()` and similar APIs without a fallback). The official GTM snippet is ES5.
3. HubSpot lead-form safety: no automated or test submissions.
4. Accessibility per `modern-web-guidance`. The noscript iframe gets a descriptive `title`.
5. Configuration name: `NEXT_PUBLIC_GTM_ID`. Next.js inlines `NEXT_PUBLIC_*` values at build time, which matches this stack.
6. Accept only a trimmed value matching `^GTM-[A-Z0-9]+$`. Reject empty, missing, and any other string. Do not render a fallback ID.
7. When the ID is valid, render Google's official head snippet in `<head>` and the official noscript iframe as the first child of `<body>`.
8. When the ID is missing, empty, or invalid, render neither the head script nor the noscript iframe, and do not emit `googletagmanager.com` URLs.
9. Keep `src/content/privacy/en.ts` and `src/content/privacy/notice.ts` unchanged so a later merge of this preparation cannot publish a notice that contradicts the current "no analytics tools" statement while GTM is still off, and cannot publish a new notice before Óscar approves it.
10. Store the proposed English and Spanish notice wording in this spec folder, which `next.config.ts` keeps out of the production bundle.
11. Do not gate GTM on the current cookie banner. That banner is an acknowledgement with one button; it does not collect analytics consent and does not gate other third-party scripts. Loading GTM only after "Got it" would treat acknowledgement as consent. GTM remains off until a valid ID is configured. A consent-manager decision is required from Óscar before a container ID is enabled.
12. Document `NEXT_PUBLIC_GTM_ID` in `README.md`, `README.es.md`, `docs/processes/local-setup.md`, and `docs/processes/local-setup.es.md`.

## Acceptance checks

- [x] With `NEXT_PUBLIC_GTM_ID` unset, built HTML contains no GTM head script and no GTM noscript iframe
- [x] With a valid `GTM-` ID at build time, the head script and the body noscript iframe are present
- [x] With an invalid or empty value, neither snippet is rendered
- [x] `/privacy` and `/privacidad` still show the current "no analytics or advertising tools" wording
- [x] Proposed replacement copy exists in English and Spanish under this folder and is not imported by any page
- [x] `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build` succeed
- [x] Spanish mirror files in this folder match this spec

## Open questions

- What is the real GTM container ID for stdm-la.com? Óscar has not supplied one.
- Should production and staging use the same container, or separate containers?
- Before a container ID is enabled, should STDM replace the acknowledgement banner with a consent manager that can allow or refuse analytics and advertising tags?
- The current privacy notice is the lawyer's text, verbatim. Who reviews the proposed replacement wording before it is published?
- When GTM is enabled, should the cookie-banner sentences in `src/locales/en.json` and `src/locales/es.json` also change? They currently mention only language preference and basic site function.
