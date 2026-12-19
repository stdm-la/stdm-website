# Spec-Driven Development (Full SDD)

Spanish mirror: [sdd.es.md](sdd.es.md). English is the source of truth. If the two files differ, this file prevails.

`stdm-la/stdm-website` uses **Full Bilingual Spec-Driven Development**. Light SDD is not used. The standard is repo-native hybrid SDD: plain Markdown, [`.cursor/skills/stdm-sdd/SKILL.md`](../../.cursor/skills/stdm-sdd/SKILL.md), and [`.github/pull_request_template.md`](../../.github/pull_request_template.md). There is no external SDD CLI and no paid service.

The constitution is [docs/constitution.md](../constitution.md).

## Lifecycle

Every non-exempt change follows this sequence:

1. **Constitution** — Read `docs/constitution.md` (and the Spanish mirror). The change must satisfy bilingual parity, Safari 12–15, HubSpot safety, accessibility, equalized `staging` and `main` content, and human merge.
2. **Spec** — Write `specs/active/<slug>/spec.md` and `spec.es.md` from `specs/_templates/`. The spec states the problem, goals, non-goals, requirements, and acceptance checks. Do not implement yet.
3. **Plan** — Write `plan.md` and `plan.es.md`. Record the approach, files to touch, risks, and verification commands.
4. **Tasks** — Write `tasks.md` and `tasks.es.md`. Break the plan into ordered, checkable tasks.
5. **Implement** — Change only what the tasks require. Keep English and Spanish artifacts in sync as you go.
6. **Pull request** — Open the PR against `staging` for feature work, or against `main` for an approved promotion or hotfix. The body must link `specs/active/<slug>/spec.md` (or the archive path after a move). Fill the PR template checks.
7. **Archive** — After the change is accepted, move `specs/active/<slug>/` to `specs/archive/<slug>/`. Keep every bilingual file in the folder.

`<slug>` is lowercase, hyphenated, and stable for the life of the spec (example: `contact-form-copy`).

## Required files per spec

Each `specs/active/<slug>/` or `specs/archive/<slug>/` directory must contain:

- `spec.md` and `spec.es.md`
- `plan.md` and `plan.es.md`
- `tasks.md` and `tasks.es.md`

Templates live in `specs/_templates/`. Copy them; do not edit the templates in a feature PR unless the SDD standard itself is changing.

## Equalized `staging` and `main`

Internal documentation, `AGENT.md`, `AGENT.es.md`, `AGENTS.md`, `.cursor/`, `docs/`, and `specs/` live on both `staging` and `main`. The branches stay identical in content and differ only as environment branches (staging versus production).

- Branch from the latest `staging` and open feature pull requests against `staging`.
- The **SDD Gate** workflow runs the same scaffolding, bilingual, and PR-body checks on pull requests targeting `staging` or `main`.
- Promotion to `main` is a separate, human-approved step and includes the same internal docs and SDD artifacts that are on `staging`.

## Bilingual rule

English `.md` is the source of truth. Every SDD Markdown artifact has a Spanish sibling named `<name>.es.md` in the same directory:

- `docs/constitution.md` / `docs/constitution.es.md`
- `docs/processes/sdd.md` / `docs/processes/sdd.es.md`
- `specs/_templates/{spec,plan,tasks}.md` and the matching `.es.md` files
- Every current and future spec, plan, and tasks file under `specs/active/` and `specs/archive/`

If English and Spanish differ, English prevails; then update the Spanish mirror in the same pull request.

The **SDD Gate** checks `.es.md` mirror parity for every Markdown file under `specs/active/**` and `specs/archive/**`.

## Strict CI gate

Workflow: [`.github/workflows/sdd-gate.yml`](../../.github/workflows/sdd-gate.yml). It runs on `pull_request` events `opened`, `edited`, `synchronize`, and `reopened`.

When the pull request targets `staging` or `main`, the gate:

1. Fails if required SDD scaffolding files are missing.
2. Fails if any Markdown file under `specs/active/` or `specs/archive/` lacks its bilingual pair.
3. Passes the PR-body check only when **one** of the following is true:
   - The body references an existing `specs/active/<slug>/spec.md` or `specs/archive/<slug>/spec.md`, and that directory also contains `spec.es.md`, `plan.md`, `plan.es.md`, `tasks.md`, and `tasks.es.md`.
   - The body contains a valid exemption line.

### Exemption format

```text
SDD-Exempt: <hotfix|chore|docs-only|deps|bootstrap> - <reason>
```

Rules:

- The category is exactly one of: `hotfix`, `chore`, `docs-only`, `deps`, `bootstrap`.
- A reason is required after ` - `.
- Use an exemption only when Full SDD artifacts would not change the outcome (true hotfix, mechanical chore, docs-only, dependency bump, or the initial SDD bootstrap).
- Feature work, copy changes, and user-facing fixes need a spec. They are not exempt.

The basic **CI** workflow ([`.github/workflows/ci.yml`](../../.github/workflows/ci.yml)) runs lint, typecheck, and build on pull requests and pushes to `staging` and `main`. It must not submit HubSpot leads.

## Agent entry points

- Constitution: `docs/constitution.md`
- This process: `docs/processes/sdd.md`
- Skill: `.cursor/skills/stdm-sdd/SKILL.md`
- Templates: `specs/_templates/`
- Active work: `specs/active/`
- Completed work: `specs/archive/`
