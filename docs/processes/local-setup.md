# Local setup

Spanish mirror: [local-setup.es.md](local-setup.es.md).

Install and run the STDM website on a workstation. Commands are the `scripts` in `package.json`. The package manager is pnpm because `pnpm-lock.yaml` is the committed lockfile (`lockfileVersion` 9.0).

## Prerequisites

- Git
- pnpm
- Node.js

The Node.js version and the pnpm release are TBD: to be confirmed by STDM. `package.json` has no `engines` or `packageManager` field. The repo has no `.nvmrc` and no `.node-version`. `.agents/skills/modern-web-guidance/SKILL.md` and `skills-lock.json` do not record a Node.js version. Site scripts are unchanged: `pnpm dev`, `pnpm build`, `pnpm start`, and `pnpm lint`.

## Clone and install

```bash
git clone https://github.com/stdm-la/stdm-website.git
cd stdm-website
pnpm install
```

`pnpm install` is the install command that matches the lockfile. The previous README also showed `npm install` and `yarn install`. Those lockfiles are not in the repo. Whether npm or yarn is supported is TBD: to be confirmed by STDM.

## Environment variables

The repository does not commit an env file. To override the values below, create `.env.local` in the repository root. `.gitignore` ignores `.env`, `.env.local`, `.env.development.local`, `.env.test.local`, and `.env.production.local`. Do not commit env files. This repository has no `.env.example`.

| Variable | Read in | When unset |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `src/lib/getPageMetadata.ts`, `src/lib/schema.ts`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/equipment/[category]/page.tsx`, `src/app/solutions/[slug]/page.tsx`, `src/app/privacy/page.tsx`, `src/app/privacidad/page.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts` | Most of those files fall back to `https://stdm-la.com`. `src/app/robots.ts` and `src/app/sitemap.ts` read the variable with no fallback in source. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `src/lib/leads.ts` | Falls back to the number hardcoded in that file. |
| `NEXT_PUBLIC_GTM_ID` | `src/lib/gtm.ts` | Google Tag Manager stays off. Set a container ID matching `GTM-` plus uppercase letters or digits only when GTM should load. Missing, empty, or invalid values render neither snippet. Next.js inlines this public variable at build time, so a change requires a rebuild. Do not enable a real ID until the published privacy notice is updated. |

Example `.env.local` for a local dev server on Next.js's default port:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Add `NEXT_PUBLIC_WHATSAPP_NUMBER` only when the hardcoded fallback in `src/lib/leads.ts` should be replaced. Leave `NEXT_PUBLIC_GTM_ID` unset unless a real GTM container ID should load. Current `src/` does not read `CONTACT_FORM_RECIPIENT_EMAIL`, `CONTACT_FORM_FROM_EMAIL`, or `AWS_REGION`.

## Run the dev server

```bash
pnpm dev
```

That script is `next dev --turbopack`. It does not set a port. Next.js uses port 3000 unless `PORT` is set. Open [http://localhost:3000](http://localhost:3000).

## Production build and server

```bash
pnpm build
pnpm start
```

`pnpm build` runs `next build`. `pnpm start` runs `next start`. `next start` serves the output of `next build` and uses port 3000 unless `PORT` is set.

Where that build is deployed is TBD: to be confirmed by STDM. See [Known follow-ups](../processes.md#known-follow-ups).

## Lint

```bash
pnpm lint
```

That script is `next lint`, using `.eslintrc.json` (`next/core-web-vitals` and `next/typescript`).

## Agent skill

[Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) is installed for coding agents at `.agents/skills/modern-web-guidance/`. `skills-lock.json` records source `GoogleChrome/modern-web-guidance`, commit `583b65a74d801452949eee62242c1e432b804b1e`. Refresh it from the repository root:

```bash
npx modern-web-guidance@latest install -y --telemetry=false
```

That command is not a `package.json` script. Running the website uses the pnpm scripts above.

## Tests and formatting

There is no test command. `package.json` has no `test` script, and the tree has no `*.test.*` or `*.spec.*` files.

Prettier `^3.5.1` and `prettier-plugin-tailwindcss` are dev dependencies. `.prettierrc` sets `singleQuote`, `semi: false`, `tabWidth: 2`, `printWidth: 100`, and the Tailwind plugin. `package.json` does not define a format script, so this process does not list a format command.
