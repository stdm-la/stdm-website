# Tasks: Prepare Google Tag Manager

- **Slug:** `prepare-gtm`
- **Plan:** `plan.md`
- **Spanish mirror:** `tasks.es.md`

English is the source of truth. Keep `tasks.es.md` in sync in the same pull request.

Work top to bottom. Check a box only when the task is done.

- [x] Read `docs/constitution.md` and confirm the change can meet it
- [x] Confirm the live site and the repository have no GTM container ID, snippet, or analytics env var
- [x] Record how the cookie banner stores acknowledgement and whether it gates third-party scripts
- [x] Add `src/lib/gtm.ts` to validate `NEXT_PUBLIC_GTM_ID` and build the official snippets
- [x] Render the head script and the body noscript from `src/app/layout.tsx` only when the ID is valid
- [x] Keep rendered privacy copy in `src/content/privacy/en.ts` and `src/content/privacy/notice.ts` unchanged
- [x] Write unpublished English and Spanish privacy-notice drafts in this folder
- [x] Document `NEXT_PUBLIC_GTM_ID` in the bilingual README and local-setup env tables
- [x] Update Spanish UI/content mirrors when English copy changes
- [x] Confirm Safari 12–15 compatibility
- [x] Confirm HubSpot form is not submitted by checks
- [x] Confirm accessibility for any UI change
- [x] Run `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build`
- [x] Rebuild with unset, valid, empty, and invalid `NEXT_PUBLIC_GTM_ID` and inspect HTML
- [ ] Open the pull request against `main` as the task required, with a link to `spec.md`
- [ ] After acceptance, move this folder to `specs/archive/prepare-gtm/`
