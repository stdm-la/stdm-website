---
name: stdm-sdd
description: Full Bilingual Spec-Driven Development for stdm-website. Use when starting work, writing or updating a spec, plan, or tasks, opening or reviewing a pull request, applying an SDD exemption, or changing docs/constitution.md, specs/, or the SDD CI gate.
---

# STDM Full Bilingual SDD

`stdm-website` uses Full SDD: Constitution → Spec → Plan → Tasks → implementation → PR → archive. Light SDD is not used. Artifacts are plain Markdown. There is no external SDD CLI.

Read these first:

- [docs/constitution.md](../../../docs/constitution.md) (Spanish: `docs/constitution.es.md`)
- [docs/processes/sdd.md](../../../docs/processes/sdd.md) (Spanish: `docs/processes/sdd.es.md`)
- [AGENT.md](../../../AGENT.md)
- Branching: [stdm-branching-strategy](../stdm-branching-strategy/SKILL.md)

## When this skill applies

Use it before creating a branch, writing application or content changes, opening a pull request, or editing SDD scaffolding.

## Lifecycle

1. Read the constitution. Stop if the change would break bilingual parity, Safari 12–15, HubSpot safety, accessibility, equalized `staging` and `main` content, or human merge.
2. Create `specs/active/<slug>/` from `specs/_templates/`. Write all six files: `spec.md`, `spec.es.md`, `plan.md`, `plan.es.md`, `tasks.md`, `tasks.es.md`.
3. Implement only the tasks. Keep English source files and Spanish mirrors aligned.
4. Open the pull request against `staging` for feature work, or against `main` for an approved promotion or hotfix. Link `specs/active/<slug>/spec.md` in the body. Complete `.github/pull_request_template.md`.
5. After acceptance, move the folder to `specs/archive/<slug>/`.

`<slug>` is lowercase and hyphenated.

## Bilingual artifacts

English `.md` is the source of truth. Every SDD Markdown file needs a sibling `.es.md`. That includes the constitution, the SDD process, templates, and every spec folder.

## Equalized `staging` and `main`

`docs/`, `specs/`, `AGENT.md`, `AGENT.es.md`, `AGENTS.md`, and `.cursor/` live on both `staging` and `main`. The branches stay identical in content and differ only as environment branches. Feature pull requests target `staging`. Promotions and hotfixes may target `main`.

## CI gate

`.github/workflows/sdd-gate.yml` enforces scaffolding, bilingual spec parity, and the PR body on pull requests targeting `staging` or `main`.

A PR targeting `staging` or `main` must either:

- Link an existing `specs/(active|archive)/<slug>/spec.md` whose folder also has `spec.es.md`, `plan.md`, `plan.es.md`, `tasks.md`, and `tasks.es.md`, or
- Include exactly: `SDD-Exempt: <hotfix|chore|docs-only|deps|bootstrap> - <reason>`

Do not invent other exemption categories. Feature work needs a spec.

`.github/workflows/ci.yml` runs `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build`. Never submit HubSpot test leads in those checks.

## Pull request

Target `staging` for feature work, or `main` for an approved promotion or hotfix. Report verification commands. Stop at ready for review. Humans merge.
