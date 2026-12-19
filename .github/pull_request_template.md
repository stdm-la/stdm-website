## Summary

<!-- What changed and why. Target branch is `staging` for feature work, or `main` for an approved promotion or hotfix. -->

## Spec or exemption

<!-- Link a complete spec, or keep exactly one SDD-Exempt line. -->

- Spec: `specs/active/<slug>/spec.md`
- Or: `SDD-Exempt: <hotfix|chore|docs-only|deps|bootstrap> - <reason>`

## Constitution checks

- [ ] `staging` and `main` stay identical in content; internal docs, `AGENT*.md`, `AGENTS.md`, `.cursor/`, `docs/`, and `specs/` are present on both branches
- [ ] Bilingual ES/EN parity: user-facing copy and every SDD Markdown file have a matching Spanish mirror (`.es.md` or the paired locale/content files)
- [ ] Safari 12–15: no `.toSorted()`, `.toReversed()`, `.toSpliced()`, or other unsupported APIs without a fallback
- [ ] Accessibility follows `.agents/skills/modern-web-guidance/` (including the accessibility guide)
- [ ] HubSpot lead-form safety: no automated, dummy, or test submissions

## Verification

```bash
pnpm install
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

- [ ] Lint, typecheck, and build were run; results are reported below
- [ ] There is no automated test suite in this repository

**Results:**

<!-- Paste command outcomes. Do not submit the HubSpot contact form. -->

## Review

Humans review and merge. Do not merge or deploy from this pull request.
