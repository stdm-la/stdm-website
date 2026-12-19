---
name: stdm-branching-strategy
description: STDM's approved Git branching strategy and SDLC policy for every stdm-la repository. Use when creating a branch, opening, reviewing, or merging a pull request, naming branches or commits, planning a release or hotfix, writing a DB migration, configuring branch protection/rulesets, or starting AI coding agent work in any STDM repo.
---

# STDM Branching Strategy (Approved v1 — Dec 12, 2026)

Default across STDM repositories: **short-lived-branch trunk-based development (GitHub Flow) on `main`**. `main` is always deployable. Humans approve and merge; AI agents never merge.

## Core Rules
1. **Branch fresh** from the latest `main`. Keep branches short-lived (≤ 2 days for code, ≤ 5 days for docs). One focused outcome per PR (target < 400 changed lines).
2. **Branch names:** `feat/`, `fix/`, `chore/`, `docs/`, `hotfix/`, or `cursor/<topic>-<id>` — lowercase, hyphens, ≤ 50 chars.
3. **Commits & PR titles:** Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`, `ci:`, `BREAKING CHANGE:`). Use **squash-and-merge** and delete branches on merge.
4. **PR body:** State what changed and why, exact verification run (typecheck, lint, tests, build), and any migration or feature-flag notes. Keep documentation bilingual (English source of truth + `.es.md` Spanish mirror).
5. **Stay current:** Update from `main` before review without rewriting shared history. Close or refresh PRs stale > 5 days.
6. **Hard boundaries:** Never push directly to `main`, force-push shared branches, auto-merge, or deploy to production without explicit owner approval.
7. **`main` ruleset:** Require PRs, required CI status checks (branch up to date), linear history, resolved conversations, and no force-push or branch deletion.

## By Repository Type
- **SaaS applications with databases (`vetora`):** Required check `quality` (Postgres 16 + RLS tests). Use **expand-and-contract** migrations (backward-compatible expand → deploy → backfill → contract in a later PR). Never edit a merged migration; forward-fix only. New tenant-scoped tables require RLS policies and isolation tests in the same PR. Guard unfinished user-facing work with feature flags. Cut releases with SemVer tags (`vX.Y.Z`) and GitHub Releases from `main`.
- **Marketing & client websites (`stdm-website`, `priora-website`, `advertising-website`):** Target is trunk on `main` with PR preview deployments and internal `/docs` excluded from the production bundle. **`stdm-website` environment split:** `staging` replaces `develop`. `staging` and `main` carry identical repository content, including internal docs, SDD artifacts, and skills, and differ only as environment branches (staging versus production). Features → `staging`; promote `staging` → `main` via a merge-commit PR after Óscar's OK; back-merge `main` → `staging` after hotfixes.
- **Shared libraries & monorepos (`stdm-core`):** Include a Changeset with every user-visible PR; merging the automated version-packages PR publishes and tags releases. Create `release/vX` maintenance branches only when supporting multiple major versions simultaneously (cherry-pick from `main`, never merge back).

## Hotfix Workflow
Branch `hotfix/<topic>` from `main` → minimal fix + regression test → PR with required CI and expedited review → squash-merge → patch tag (`vX.Y.Z`) → deploy → brief post-mortem. (For `stdm-website`, also back-merge `main` → `staging`.)

## AI Coding Agent Checklist
- Read `AGENT.md` / `AGENTS.md` and repo skills first.
- Branch from the latest `main` (or `staging` on `stdm-website` for feature work) and keep each PR scoped to one clear outcome.
- No unrelated refactors, no secrets or real credentials, no direct pushes, and no merging.
- Sequence parallel PRs that touch shared files (such as Prisma schema or lockfiles): merge one first, then update the next.
- Report exact verification results and any open questions in the PR, then stop at "ready for review".
