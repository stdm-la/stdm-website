# Process index

Spanish mirror: [processes.es.md](processes.es.md).

English is the source of truth for this documentation set. Each Spanish file is a sibling named `*.es.md`. If an English file and its mirror differ, the English file prevails.

## Purpose and scope

These notes describe how to work in `stdm-la/stdm-website`, the public website for STDM (stdm-la.com, Costa Rica). STDM's three verticals — IT, Digital Marketing, and Technical Support — are the `technology`, `digital`, and `equipment` business units in `src/appData/services.ts`, routed at `/technology`, `/digital`, and `/equipment`.

This set covers what is visible in the repository: scripts, config, git history, and GitHub branch state checked while writing these files. It does not change application code. Facts that are not in the repo are marked TBD: to be confirmed by STDM.

In scope:

- Local install, run, and lint
- Full Bilingual Spec-Driven Development ([sdd.md](processes/sdd.md))
- The branch and pull-request pattern the git history and GitHub branches show
- GitHub Actions CI and the SDD Gate on `develop`

Out of scope for this set:

- Hosting and deployment steps (no deploy config is in the repo)
- An automated test suite (`package.json` has no `test` script)
- Translating `AWS_SETUP.md`
- Promoting this documentation to `main`

## Documentation stays on develop

This documentation set stays on `develop` only. Óscar Alemán asked that it not be promoted to `main`.

PR #33 targets `develop`. `docs/bilingual-starter` was synced by merging `origin/develop` at `404491a` (2026-12-11, "Apply Modern Web Guidance to theme, menu, and carousel (#42)") into this branch. That merge keeps `develop`'s application code, configuration, and `.agents/` as they are. The documentation changes are the README pair and the files under `docs/`.

`main` is the default branch (`origin/HEAD`). Its latest commit is `31b37b3` (2026-12-09, "Promote the contact page updates to production (#40)"). That message says it brings `main`'s tree in line with `develop` at `93f73fa`. `develop` has moved on since then: `2d41a88` (PR #41) and `404491a` (PR #42). The Modern Web Guidance skill is on `develop` and is not in `main`.

## Repository setup

Clone `https://github.com/stdm-la/stdm-website.git` and install with pnpm, the package manager that owns `pnpm-lock.yaml`. The full procedure, environment variables, and the scripts that exist are in [Local setup](processes/local-setup.md).

Short form, matching `package.json`:

```bash
pnpm install
pnpm dev
pnpm lint
```

`pnpm build` and `pnpm start` are the production build and server scripts. There is no test script.

## Branch and PR workflow

This is the pattern the repository history shows. A written contributing policy, required reviewers, and branch-protection rules beyond the GitHub state below are TBD: to be confirmed by STDM.

Checked against GitHub again while syncing this set to `develop` at `404491a`:

- The default branch is `main` (`origin/HEAD` → `origin/main`).
- `develop` exists. PR #33 targets `develop`. This documentation stays there and is not promoted to `main`.
- Branch protection on `main` and on `develop` is off. Neither branch has required status checks.
- GitHub Actions workflows live in `.github/workflows/`: `ci.yml` (lint, typecheck, build on `develop`) and `sdd-gate.yml` (strict SDD checks on pull requests).

Observed history:

- Feature and fix pull requests in the recent history target `develop`. Examples: #31 (`cursor/update-team-data-0ffc`), #29 (`cursor/next-security-advisories-4fad`), #26 (`cursor/technical-support-services-59fe`), #25 (`cursor/remove-advertising-vertical-16b9`), #23 (`cursor/fix-homepage-i18n-45d5`), #12 (`feature/team-update`).
- A later pull request promotes an approved tree onto `main`. Commit messages call that a promotion to production. Recent promotions used a release branch cut from `main`: #32 (`cursor/release-team-nov19`), #30 (`cursor/release-security-nov19`), #28 (`cursor/release-develop-to-main-nov6-1c5d`). The message on `656029b` (#32) says it brings the staging-approved tree from `develop` (`6f34ac4`, PR #31) onto a release branch cut from `main`. PR #27 merged `develop` directly into `main`.
- Older pull requests also merged feature branches straight into `main`, including #16 (`feature/rebranding`) and #22 (`feature/home-enhancement`).

`main` and `develop` are not the same tree. The latest promotion on `main` is `31b37b3`, which describes alignment with `develop` at `93f73fa`. `develop` is now `404491a`.

There is no `CONTRIBUTING.md`.

## Process map

| Process | English | Spanish mirror |
| --- | --- | --- |
| Local setup: install, environment variables, dev server, production build, lint | [local-setup.md](processes/local-setup.md) | [local-setup.es.md](processes/local-setup.es.md) |
| Full Bilingual SDD: constitution, spec, plan, tasks, PR, archive | [sdd.md](processes/sdd.md) | [sdd.es.md](processes/sdd.es.md) |

Deployment and automated product tests still do not have process files. See the follow-ups below.

## Known follow-ups

- **Hosting.** Where stdm-la.com is deployed is TBD: to be confirmed by STDM. No `amplify.yml`, `vercel.json`, `netlify.toml`, `Dockerfile`, or GitHub Actions workflow is in the repo.
- **Node.js and pnpm releases.** TBD: to be confirmed by STDM. On `develop` at `404491a`, `package.json` still has no `engines` or `packageManager` field. There is no `.nvmrc` or `.node-version`. `pnpm-lock.yaml` records `lockfileVersion` 9.0 only. `.agents/skills/modern-web-guidance/SKILL.md` and `skills-lock.json` do not record a Node.js version. `package.json` scripts are unchanged: `dev` (`next dev --turbopack`), `build` (`next build`), `start` (`next start`), and `lint` (`next lint`). Dependency versions in that file are unchanged: Next.js `15.5.29`, React `19.0.0`, Tailwind CSS `^4.0.6`.
- **npm and yarn.** The previous README listed `npm` and `yarn` beside pnpm. The committed lockfile is `pnpm-lock.yaml` only. Whether npm or yarn is a supported install path is TBD: to be confirmed by STDM.
- **Branch policy.** Required reviewers, who may merge, and whether every change must land on `develop` before `main` are TBD: to be confirmed by STDM. GitHub reports protection off on both branches.
- **CI.** `.github/workflows/ci.yml` runs lint, typecheck, and build on pull requests and pushes to `develop`. `.github/workflows/sdd-gate.yml` enforces Full SDD on pull requests.
- **Tests.** No test runner and no test files. `pnpm lint` (`next lint`) is the only check script.
- **`AWS_SETUP.md`.** English-only. It documents AWS SES and AWS Amplify environment variables for a contact-form API. That API and the `@aws-sdk/client-ses` dependency were removed in PR #15 (`906397e`, "Remove contact form API and related dependencies"). The current contact UI is the HubSpot embed in `src/components/Contact/ContactForm.tsx`. Whether to update, retire, or translate `AWS_SETUP.md` is TBD: to be confirmed by STDM. This pull request does not edit that file.
- **Spanish-only docs.** None found. The docs that already existed (`README.md` and `AWS_SETUP.md`) are English. `AWS_SETUP.md` was not given a Spanish mirror in this pull request.
- **Package name.** `package.json` `"name"` is still `agency-portfolio`. Renaming it would be an application change, outside this documentation set.
