# Agent guide — stdm-website

Public marketing site for STDM (`stdm-la/stdm-website`). Next.js 15 App Router, React 19, TypeScript (`strict`), and Tailwind CSS 4. The lockfile is `pnpm-lock.yaml`; install and run scripts with pnpm.

Read [docs/constitution.md](docs/constitution.md) before changing the site, docs, or CI. Work follows Full Bilingual SDD: [docs/processes/sdd.md](docs/processes/sdd.md) and [`.cursor/skills/stdm-sdd/SKILL.md`](.cursor/skills/stdm-sdd/SKILL.md). Specs live under `specs/` (`_templates/`, `active/`, `archive/`).

## Branching

Read [`.cursor/skills/stdm-branching-strategy/SKILL.md`](.cursor/skills/stdm-branching-strategy/SKILL.md) and [`.cursor/skills/stdm-sdd/SKILL.md`](.cursor/skills/stdm-sdd/SKILL.md) before creating a branch, opening or reviewing a pull request, naming a branch or commit, planning a release or hotfix, or starting work in this repo.

STDM's approved standard (v1, Dec 12, 2026) is short-lived-branch trunk-based development on `main`. **`stdm-website` uses `staging` as the environment branch that replaces `develop`.** `staging` and `main` carry identical repository content, including this file, `docs/`, `specs/`, and `.cursor/skills/`. They differ only as environment branches (staging versus production). The default and production branch is `main`.

- Branch from the latest `staging` and open feature pull requests against `staging`.
- Promote `staging` → `main` with a merge-commit pull request only after Óscar Alemán approves. The promotion keeps the trees identical, including internal docs and SDD artifacts.
- Hotfixes branch from `main`. After one merges, back-merge `main` → `staging`.
- Humans approve and merge. Do not merge, push directly to `staging` or `main`, force-push a shared branch, or deploy to production without explicit owner approval.

## Documentation

English is the source of truth. When you add or change documentation, add a Spanish mirror as `<name>.es.md` beside it. The same rule applies to every SDD artifact under `docs/` and `specs/`.

The site is bilingual. Spanish is the default unless the visitor chose English (`src/lib/translations.ts`). Keep these pairs in sync when copy changes:

- `src/locales/en.json` with `src/locales/es.json`, and the sprint-4 overlays `en-sprint4.json` / `es-sprint4.json` (merged in `src/lib/translations.ts`)
- `content/en/` with `content/es/` (projects and testimonials)
- Privacy copy in `src/content/privacy/` (`/privacy` in English, `/privacidad` in Spanish)

## Repo map

- `docs/constitution.md` — non-negotiable site and process rules. `docs/processes/sdd.md` — Full SDD lifecycle and CI gate rules.
- `specs/` — SDD templates, active specs, and archived specs. Each spec folder holds bilingual `spec`, `plan`, and `tasks` files.
- `src/app/` — App Router pages: home, about, contact, digital, equipment, industries, projects, solutions, technology, privacy, and privacidad. `next.config.ts` limits pages to JS/TS, so markdown in the repo is not part of the production bundle.
- `src/components/` — UI, including navbar, footer, cookies, and floating controls.
- `content/` — project and testimonial JSON. `public/` — static assets. `@/*` maps to `src/*`.
- AWS Amplify hosts the site. Contact-form email setup is in `AWS_SETUP.md` (`NEXT_PUBLIC_SITE_URL` locally; SES variables in Amplify). Do not commit secrets, `.env` files, or real credentials.
- Web implementation guidance is installed at `.agents/skills/modern-web-guidance/` (revision in `skills-lock.json`).

## Verification

`package.json` defines `dev`, `build`, `start`, and `lint`. There is no `test` script and no `typecheck` script. Typecheck with `tsc --noEmit` (`noEmit` is already set in `tsconfig.json`). GitHub Actions runs these checks on pull requests and pushes to `staging` and `main` (`.github/workflows/ci.yml`) and enforces SDD on pull requests targeting those branches (`.github/workflows/sdd-gate.yml`). Never submit HubSpot test leads during verification.

```bash
pnpm install
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

Report the exact commands and results in the pull request, note that there is no test suite, and stop at ready for review. Do not include unrelated refactors.
