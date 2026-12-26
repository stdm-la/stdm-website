# Plan: Prepare Google Tag Manager

- **Slug:** `prepare-gtm`
- **Spec:** `spec.md`
- **Spanish mirror:** `plan.es.md`

English is the source of truth. Keep `plan.es.md` in sync in the same pull request.

## Approach

Read `NEXT_PUBLIC_GTM_ID` in a small server-safe helper. Trim the value and accept it only when it matches `^GTM-[A-Z0-9]+$`. Return `null` otherwise. The root layout already owns `<html>`, `<head>`, and `<body>`, so both official snippets go there and appear on every route.

When the helper returns an ID:

- Put Google's official inline head snippet in `<head>`, after the existing theme bootstrap script.
- Put Google's official `<noscript>` iframe as the first child of `<body>`. Add a descriptive iframe `title` for accessibility. Keep the official `display:none;visibility:hidden` styling.

When the helper returns `null`, render neither snippet. Do not hardcode a container ID. Do not put a sample ID in source that could leak into HTML.

Do not wait for the cookie banner. `CookieNotice` stores `cookie_consent=accepted` after a single "Got it" / "Entendido" click. That value only hides the banner. HubSpot already loads without that acknowledgement. Treating the acknowledgement as analytics consent would be inaccurate. Keep GTM off by leaving the env var unset.

Leave the rendered privacy sources unchanged. Write the proposed English and Spanish notice edits in `privacy-notice-draft.md` and `privacy-notice-draft.es.md` in this folder. Those Markdown files are not site routes.

Document the variable in the existing bilingual env tables. Do not add a committed `.env` file. Do not set the variable in CI, so the default CI build stays off.

Safari 12–15: keep the official ES5 IIFE. Do not use newer array methods. HubSpot: verification does not submit the contact form. Accessibility: iframe `title`; hidden iframe stays out of the visual layout.

This repository has no layout or rendering test pattern. Verify gating by building with the variable unset, valid, empty, and invalid, then inspecting the generated HTML.

The task asked for a pull request against `main` from a branch cut from latest `main`. Repository docs normally send feature work to `staging`. This pull request follows the task instruction and does not push to `staging`. `staging` and `main` stay identical until a human decides how to land the change.

## Files

| Path | Change |
| --- | --- |
| `src/lib/gtm.ts` | Validate `NEXT_PUBLIC_GTM_ID` and build the official snippets |
| `src/components/Analytics/GoogleTagManager.tsx` | Head script and body noscript components |
| `src/app/layout.tsx` | Render the snippets only when the helper returns an ID |
| `README.md`, `README.es.md` | Document `NEXT_PUBLIC_GTM_ID` |
| `docs/processes/local-setup.md`, `docs/processes/local-setup.es.md` | Document `NEXT_PUBLIC_GTM_ID` |
| `specs/active/prepare-gtm/*` | Spec, plan, tasks, and unpublished privacy drafts |
| `src/content/privacy/en.ts`, `src/content/privacy/notice.ts` | No change in this pull request |

## Risks

- Setting a real ID later without publishing the notice would contradict the live "no analytics tools" sentence. The pull request must say the notice stays unpublished until Óscar approves it, and GTM must stay off until both the ID and the notice are ready.
- Enabling GTM with the current acknowledgement banner may be the wrong consent model. That decision stays with Óscar.
- The privacy notice is lawyer's text. The draft is proposed wording, not a substitute for legal review.
- `NEXT_PUBLIC_*` values are inlined at build time. Amplify must set the variable on the build that should load GTM, then rebuild.

## Verification

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

Also rebuild with `NEXT_PUBLIC_GTM_ID` set to a valid ID, an empty string, and an invalid string, and inspect the generated HTML. Run the SDD gate script against this spec folder. Do not submit the HubSpot contact form during automated or casual verification.

## Rollout

This pull request targets `main` because the task required that base. Do not merge, deploy, or push to `staging` or `main` from this work. After review, humans decide landing and any later `staging` equalization. GTM stays off until Amplify (or another host) sets a valid `NEXT_PUBLIC_GTM_ID` and the site is rebuilt. Apply the privacy draft only after Óscar approves publication, and only in the same release that first enables a real container ID.
