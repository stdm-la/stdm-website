# STDM website

Spanish mirror: [README.es.md](README.es.md).

Public website for [STDM](https://stdm-la.com) (SIS Technologies Digital Marketing S.R.L., Costa Rica). The site presents STDM's three verticals: IT, Digital Marketing, and Technical Support.

Process index: [docs/processes.md](docs/processes.md). This documentation set lives on both `staging` and `main`. The branches stay identical in content and differ only as environment branches.

## What this repository is

This is the source for the STDM marketing site (`package.json` name: `agency-portfolio`). It is a Next.js App Router application under `src/app`, with English and Spanish UI copy and bilingual project and testimonial content.

Routes in `src/app` include:

- `/` — home
- `/technology` — IT (`technology` business unit in `src/appData/services.ts`)
- `/digital` — Digital Marketing (`digital`)
- `/equipment` and `/equipment/[category]` — Technical Support (`equipment`)
- `/solutions/[slug]`, `/projects`, `/industries`, `/about`, `/contact`
- `/privacy` — privacy notice in English
- `/privacidad` — privacy notice in Spanish

The contact page embeds HubSpot forms from `src/components/Contact/ContactForm.tsx`. There is no `src/app/api` route in the current tree. The default UI language is Spanish unless the visitor has chosen English (`src/lib/translations.ts`).

## Stack

From `package.json` and the config files next to it:

| Piece | What the repo pins |
| --- | --- |
| Framework | Next.js `15.5.29` (App Router, `src/app`) |
| UI | React `19.0.0`, React DOM `19.0.0` |
| Language | TypeScript `^5` (`tsconfig.json`, `strict: true`) |
| Styling | Tailwind CSS `^4.0.6` via `@tailwindcss/postcss` (`postcss.config.mjs`) |
| Lint | ESLint `^9` and `eslint-config-next` `15.5.29` (`.eslintrc.json`) |
| Format | Prettier `^3.5.1` with `prettier-plugin-tailwindcss` (`.prettierrc`) |
| Package manager | pnpm, lockfile `pnpm-lock.yaml` (`lockfileVersion` 9.0) |

`package.json` does not set `engines` or `packageManager`. The Node.js version and the pnpm release are TBD: to be confirmed by STDM. The Modern Web Guidance skill below does not record a Node.js version either.

## Status

Active. `origin/HEAD` is `main`. The default and production branch is `main`. `staging` replaces `develop` as the environment branch. After this equalization, `staging` and `main` are meant to carry the same repository content, including docs, specs, skills, and CI.

Release commits that merge into `main` describe those merges as promotions to production. See [docs/processes.md](docs/processes.md#equalized-staging-and-main).

GitHub Actions workflows live in `.github/workflows/`: `ci.yml` (lint, typecheck, build on `staging` and `main`) and `sdd-gate.yml` (strict SDD checks on pull requests targeting those branches). This repository has no `amplify.yml`, `vercel.json`, `netlify.toml`, or `Dockerfile`. `AGENT.md` records that AWS Amplify hosts the site. Confirm the Amplify branch mapping in the Amplify Console when `staging` replaces `develop`.

## Install, run, and test

The lockfile is pnpm. Commands below match the `scripts` in `package.json`. Step-by-step setup is in [docs/processes/local-setup.md](docs/processes/local-setup.md).

```bash
pnpm install
pnpm dev
pnpm build
pnpm start
pnpm lint
```

| Script | What `package.json` runs |
| --- | --- |
| `pnpm dev` | `next dev --turbopack` |
| `pnpm build` | `next build` |
| `pnpm start` | `next start` |
| `pnpm lint` | `next lint` |

`package.json` has no `test` script, and the tree has no `*.test.*` or `*.spec.*` files. The check that exists is `pnpm lint`. Prettier is installed and configured, and `package.json` defines no format script.

The dev and start scripts do not set a port. Next.js uses port 3000 unless `PORT` is set, so the local site is [http://localhost:3000](http://localhost:3000).

### Environment variables

Create a `.env.local` in the repository root when you need to override these. `.gitignore` ignores `.env`, `.env.local`, and the other `.env.*.local` names. Do not commit env files.

| Variable | Read in | When unset |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `src/lib/getPageMetadata.ts`, `src/lib/schema.ts`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/equipment/[category]/page.tsx`, `src/app/solutions/[slug]/page.tsx`, `src/app/privacy/page.tsx`, `src/app/privacidad/page.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts` | Most of those files fall back to `https://stdm-la.com`. `robots.ts` and `sitemap.ts` read the variable with no fallback in source. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `src/lib/leads.ts` | Falls back to the number hardcoded in that file. |
| `NEXT_PUBLIC_GTM_ID` | `src/lib/gtm.ts` | Google Tag Manager stays off. The value must be a container ID matching `GTM-` plus uppercase letters or digits. Missing, empty, or invalid values render neither the head script nor the noscript iframe. Next.js inlines this public variable at build time. |

`CONTACT_FORM_RECIPIENT_EMAIL`, `CONTACT_FORM_FROM_EMAIL`, and `AWS_REGION` appear in the previous README and in `AWS_SETUP.md`. Current `src/` does not read those names. See [Known follow-ups](docs/processes.md#known-follow-ups).

## Agent skills

[Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) is installed for coding agents at `.agents/skills/modern-web-guidance/`. `skills-lock.json` records the installed revision (source `GoogleChrome/modern-web-guidance`, commit `583b65a74d801452949eee62242c1e432b804b1e`). Refresh it from the repository root:

```bash
npx modern-web-guidance@latest install -y --telemetry=false
```

That command is not a `package.json` script. The skill files do not record a Node.js version.

## Layout

- `src/app/` — routes, metadata, `robots.ts`, `sitemap.ts`
- `src/components/` — UI, including the three business-unit pages
- `src/appData/` — business-unit keys and related site data
- `src/locales/` — `en.json`, `es.json`, `en-sprint4.json`, `es-sprint4.json` (merged in `src/lib/translations.ts`)
- `content/en/` and `content/es/` — project and testimonial JSON, loaded by `src/services/index.ts`
- `src/content/privacy/` — privacy-notice copy for `/privacy` and `/privacidad`
- `public/` — static files
- `.agents/skills/modern-web-guidance/` — installed agent skill
- `skills-lock.json` — installed skill revision
- `AWS_SETUP.md` — existing English guide for an AWS SES contact path; see follow-ups
- `LICENSE` — GNU General Public License v3 text. `package.json` has `"private": true` and no `license` field.

## License

The repository includes the GNU General Public License, version 3, in `LICENSE`.
