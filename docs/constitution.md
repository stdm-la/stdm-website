# Constitution — stdm-website

Spanish mirror: [constitution.es.md](constitution.es.md). English is the source of truth. If the two files differ, this file prevails.

This constitution is the non-negotiable standard for `stdm-la/stdm-website`. Specs, plans, tasks, pull requests, and CI follow it. Process detail lives in [processes/sdd.md](processes/sdd.md).

## 1. Bilingual website parity (ES/EN)

The public site is bilingual. Spanish is the default UI language unless the visitor chose English (`src/lib/translations.ts`).

- Keep `src/locales/en.json` aligned with `src/locales/es.json`, including the sprint-4 overlays merged in `src/lib/translations.ts`.
- Keep `content/en/` aligned with `content/es/` for projects and testimonials.
- Keep privacy copy aligned: `/privacy` (English) and `/privacidad` (Spanish) in `src/content/privacy/`.
- A user-facing copy, route, or content change is incomplete until both languages are updated in the same pull request.

Internal SDD artifacts are also bilingual: English `.md` plus a Spanish `.es.md` mirror beside it.

## 2. Safari 12–15 compatibility

Supported browsers include Safari 12 through 15. Do not ship APIs those versions lack unless a documented fallback exists.

- Do not use `Array.prototype.toSorted()`, `toReversed()`, `toSpliced()`, or `with()`. Copy, then mutate: `[...items].sort()`, `[...items].reverse()`.
- Do not use `Object.hasOwn()`, `structuredClone()`, `Array.prototype.at()`, `findLast()`, or `findLastIndex()` without a fallback that works on Safari 12–15.
- Prefer widely available DOM, CSS, and JS. Feature-detect anything newer.

## 3. HubSpot lead-form safety

The contact page embeds HubSpot forms from `src/components/Contact/ContactForm.tsx`. HubSpot is the live CRM for inbound leads.

- Never submit test, dummy, or automated leads to HubSpot.
- Automated checks (CI, lint, typecheck, build, local scripts) must not fill or submit the contact form.
- Manual verification of the embed may load the form. It must stop before submit unless a human owner explicitly requests a real lead test.

## 4. Accessibility

UI work follows `.agents/skills/modern-web-guidance/`, including `guides/accessibility/accessibility.md`.

- Use semantic HTML, labelled controls, visible focus, keyboard access, and sufficient contrast.
- Give images meaningful alternative text. Keep `/privacy` and `/privacidad` language attributes correct.
- Accessibility is the minimum for any user-facing change.

## 5. `staging` and `main` stay identical in content

The default and production branch is `main`. `staging` is the environment branch that replaces `develop`. The two branches carry the same repository content, including internal documentation, `AGENT.md`, `AGENT.es.md`, `AGENTS.md`, `.cursor/skills/`, `docs/`, and `specs/`. They exist only to separate the staging and production environments.

- Feature work branches from `staging` and opens pull requests against `staging`.
- Promotion from `staging` to `main` is a human-approved pull request that keeps the trees identical, including internal docs and SDD artifacts.
- `docs/` and `specs/` stay out of the Next.js production bundle. `next.config.ts` limits pages to JavaScript and TypeScript, so those Markdown files are not published as site routes.

## 6. Humans review and merge

Humans approve and merge. Agents and automation do not merge, do not push to `staging` or `main`, and do not deploy.

- Every pull request reports the verification commands that were run.
- CI (`CI` and `SDD Gate`) must pass before review is complete.
- Stop at ready for review.

## 7. Spec-Driven Development

Work follows Full SDD: Constitution → Spec → Plan → Tasks → implementation → PR → archive. Light SDD is not used. The repo-native hybrid is plain Markdown, `.cursor/skills/stdm-sdd/SKILL.md`, and the pull request template. No external SDD CLI is required.

A pull request targeting `staging` or `main` must link a complete spec under `specs/active/` or `specs/archive/`, or declare a valid `SDD-Exempt:` line as defined in [processes/sdd.md](processes/sdd.md).
