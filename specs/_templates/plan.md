# Plan: <title>

- **Slug:** `<slug>`
- **Spec:** `spec.md`
- **Spanish mirror:** `plan.es.md`

English is the source of truth. Keep `plan.es.md` in sync in the same pull request.

## Approach

How the requirements in the spec will be met. Call out bilingual, Safari, HubSpot, and accessibility constraints that affect the design.

## Files

| Path | Change |
| --- | --- |
|  |  |

## Risks

- 

## Verification

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

Do not submit the HubSpot contact form during automated or casual verification.

## Rollout

Pull request targets `develop`. Internal docs and `specs/` stay off `main`. Humans review and merge.
