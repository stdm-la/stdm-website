# Tasks: <title>

- **Slug:** `<slug>`
- **Plan:** `plan.md`
- **Spanish mirror:** `tasks.es.md`

English is the source of truth. Keep `tasks.es.md` in sync in the same pull request.

Work top to bottom. Check a box only when the task is done.

- [ ] Read `docs/constitution.md` and confirm the change can meet it
- [ ] 
- [ ] Update Spanish UI/content mirrors when English copy changes
- [ ] Confirm Safari 12–15 compatibility
- [ ] Confirm HubSpot form is not submitted by checks
- [ ] Confirm accessibility for any UI change
- [ ] Run `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build`
- [ ] Open the pull request against `staging` (or `main` for an approved promotion or hotfix) with a link to `spec.md`
- [ ] After acceptance, move this folder to `specs/archive/<slug>/`
