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
- GitHub Actions CI and the SDD Gate on `staging` and `main`

Out of scope for this set:

- Hosting and deployment steps (no deploy config is in the repo)
- An automated test suite (`package.json` has no `test` script)
- Translating `AWS_SETUP.md`
- Hosting-console settings that are not stored in this repository

## Equalized staging and main

This documentation set lives on both `staging` and `main`. Óscar Alemán decided that `staging` replaces `develop`, and that the two long-lived branches stay identical in content. They differ only as environment branches (staging versus production). Internal docs, SDD artifacts, and skills are part of that shared tree.

`main` is the default and production branch (`origin/HEAD`). `docs/` and `specs/` stay out of the Next.js production bundle because `next.config.ts` limits pages to JavaScript and TypeScript.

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

Checked against GitHub while preparing the `staging` equalization:

- The default branch is `main` (`origin/HEAD` → `origin/main`). There is no `master` branch.
- `staging` replaces `develop`. Feature pull requests target `staging`. This documentation lives on both `staging` and `main`.
- Branch protection on `main` and on `develop` is off. Neither branch has required status checks.
- GitHub Actions workflows live in `.github/workflows/`: `ci.yml` (lint, typecheck, build on `staging` and `main`) and `sdd-gate.yml` (strict SDD checks on pull requests targeting those branches).

Observed history:

- Feature and fix pull requests in the recent history targeted `develop`. Examples: #31 (`cursor/update-team-data-0ffc`), #29 (`cursor/next-security-advisories-4fad`), #26 (`cursor/technical-support-services-59fe`), #25 (`cursor/remove-advertising-vertical-16b9`), #23 (`cursor/fix-homepage-i18n-45d5`), #12 (`feature/team-update`).
- A later pull request promotes an approved tree onto `main`. Commit messages call that a promotion to production. Recent promotions used a release branch cut from `main`: #32 (`cursor/release-team-nov19`), #30 (`cursor/release-security-nov19`), #28 (`cursor/release-develop-to-main-nov6-1c5d`). The message on `656029b` (#32) says it brings the staging-approved tree from `develop` (`6f34ac4`, PR #31) onto a release branch cut from `main`. PR #27 merged `develop` directly into `main`.
- Older pull requests also merged feature branches straight into `main`, including #16 (`feature/rebranding`) and #22 (`feature/home-enhancement`).

Until this equalization lands and `staging` is created from `main`, `develop` remains the previous environment branch. After that cutover, `staging` and `main` start from the same commit.

There is no `CONTRIBUTING.md`.

## Process map

| Process | English | Spanish mirror |
| --- | --- | --- |
| Local setup: install, environment variables, dev server, production build, lint | [local-setup.md](processes/local-setup.md) | [local-setup.es.md](processes/local-setup.es.md) |
| Full Bilingual SDD: constitution, spec, plan, tasks, PR, archive | [sdd.md](processes/sdd.md) | [sdd.es.md](processes/sdd.es.md) |

Deployment and automated product tests still do not have process files. See the follow-ups below.

## Known follow-ups

- **Hosting.** `AGENT.md` records that AWS Amplify hosts the site. This repository has no `amplify.yml`, `vercel.json`, `netlify.toml`, or `Dockerfile`, and it does not store the Amplify branch mapping. After `staging` replaces `develop`, confirm in the Amplify Console that staging deploys from `staging` and production deploys from `main`.
- **Node.js and pnpm releases.** TBD: to be confirmed by STDM. `package.json` still has no `engines` or `packageManager` field. There is no `.nvmrc` or `.node-version`. `pnpm-lock.yaml` records `lockfileVersion` 9.0 only. `.agents/skills/modern-web-guidance/SKILL.md` and `skills-lock.json` do not record a Node.js version. `package.json` scripts are unchanged: `dev` (`next dev --turbopack`), `build` (`next build`), `start` (`next start`), and `lint` (`next lint`). Dependency versions in that file are unchanged: Next.js `15.5.29`, React `19.0.0`, Tailwind CSS `^4.0.6`.
- **npm and yarn.** The previous README listed `npm` and `yarn` beside pnpm. The committed lockfile is `pnpm-lock.yaml` only. Whether npm or yarn is a supported install path is TBD: to be confirmed by STDM.
- **Branch policy.** Required reviewers, who may merge, and whether every change must land on `staging` before `main` are TBD: to be confirmed by STDM. GitHub reports protection off on `main` and `develop`.
- **CI.** `.github/workflows/ci.yml` runs lint, typecheck, and build on pull requests and pushes to `staging` and `main`. `.github/workflows/sdd-gate.yml` enforces Full SDD on pull requests targeting those branches.
- **Tests.** No test runner and no test files. `pnpm lint` (`next lint`) is the only check script.
- **`AWS_SETUP.md`.** English-only. It documents AWS SES and AWS Amplify environment variables for a contact-form API. That API and the `@aws-sdk/client-ses` dependency were removed in PR #15 (`906397e`, "Remove contact form API and related dependencies"). The current contact UI is the HubSpot embed in `src/components/Contact/ContactForm.tsx`. Whether to update, retire, or translate `AWS_SETUP.md` is TBD: to be confirmed by STDM. This pull request does not edit that file.
- **Spanish-only docs.** None found. The docs that already existed (`README.md` and `AWS_SETUP.md`) are English. `AWS_SETUP.md` was not given a Spanish mirror in this pull request.
- **Package name.** `package.json` `"name"` is still `agency-portfolio`. Renaming it would be an application change, outside this documentation set.
