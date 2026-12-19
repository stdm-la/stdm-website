# Guía para agentes — stdm-website

Sitio público de marketing de STDM (`stdm-la/stdm-website`). Next.js 15 (App Router), React 19, TypeScript (`strict`) y Tailwind CSS 4. El lockfile es `pnpm-lock.yaml`; instala y ejecuta los scripts con pnpm.

El texto en inglés de [`AGENT.md`](AGENT.md) es la fuente de verdad. Este archivo es su espejo en español.

Lee [docs/constitution.md](docs/constitution.md) (espejo: [docs/constitution.es.md](docs/constitution.es.md)) antes de cambiar el sitio, la documentación o CI. El trabajo sigue SDD bilingüe completo: [docs/processes/sdd.md](docs/processes/sdd.md) (espejo: [docs/processes/sdd.es.md](docs/processes/sdd.es.md)) y [`.cursor/skills/stdm-sdd/SKILL.md`](.cursor/skills/stdm-sdd/SKILL.md). Las specs viven bajo `specs/` (`_templates/`, `active/`, `archive/`).

## Ramas

Lee [`.cursor/skills/stdm-branching-strategy/SKILL.md`](.cursor/skills/stdm-branching-strategy/SKILL.md) y [`.cursor/skills/stdm-sdd/SKILL.md`](.cursor/skills/stdm-sdd/SKILL.md) antes de crear una rama, abrir o revisar un pull request, nombrar una rama o un commit, planear un release o un hotfix, o empezar a trabajar en este repositorio.

El estándar aprobado de STDM (v1, 12 de diciembre de 2026) es desarrollo basado en tronco con ramas de vida corta sobre `main`. **`stdm-website` usa `staging` como la rama de entorno que sustituye a `develop`.** `staging` y `main` llevan el mismo contenido del repositorio, incluido este archivo, `docs/`, `specs/` y `.cursor/skills/`. Solo se distinguen como ramas de entorno (staging frente a producción). La rama predeterminada y de producción es `main`.

- Crea la rama desde el `staging` más reciente y abre los pull requests de features contra `staging`.
- Promueve `staging` → `main` con un pull request de merge commit solo después de la aprobación de Óscar Alemán. La promoción mantiene los árboles idénticos, incluida la documentación interna y los artefactos de SDD.
- Los hotfixes salen de `main`. Cuando uno se fusiona, haz back-merge de `main` → `staging`.
- Las personas aprueban y fusionan. No fusiones, no hagas push directo a `staging` o `main`, no hagas force-push de una rama compartida y no despliegues a producción sin la aprobación explícita del responsable.

## Documentación

El inglés es la fuente de verdad. Cuando agregues o cambies documentación, añade un espejo en español como `<nombre>.es.md` junto al original. La misma regla aplica a cada artefacto SDD bajo `docs/` y `specs/`.

El sitio es bilingüe. El español es el idioma por defecto, salvo que la persona haya elegido inglés (`src/lib/translations.ts`). Mantén estos pares sincronizados cuando cambie el copy:

- `src/locales/en.json` con `src/locales/es.json`, y las capas sprint-4 `en-sprint4.json` / `es-sprint4.json` (se fusionan en `src/lib/translations.ts`)
- `content/en/` con `content/es/` (proyectos y testimonios)
- El copy de privacidad en `src/content/privacy/` (`/privacy` en inglés, `/privacidad` en español)

## Mapa del repositorio

- `docs/constitution.md` — reglas no negociables del sitio y del proceso. `docs/processes/sdd.md` — ciclo de vida de SDD completo y reglas de la puerta de CI.
- `specs/` — plantillas SDD, specs activas y specs archivadas. Cada carpeta de spec tiene archivos bilingües `spec`, `plan` y `tasks`.
- `src/app/` — páginas del App Router: inicio, about, contact, digital, equipment, industries, projects, solutions, technology, privacy y privacidad. `next.config.ts` limita las páginas a JS/TS, así que el markdown del repositorio no entra al bundle de producción.
- `src/components/` — UI, incluidos navbar, footer, cookies y controles flotantes.
- `content/` — JSON de proyectos y testimonios. `public/` — estáticos. `@/*` apunta a `src/*`.
- AWS Amplify hospeda el sitio. La configuración de correo del formulario de contacto está en `AWS_SETUP.md` (`NEXT_PUBLIC_SITE_URL` en local; variables de SES en Amplify). No subas secretos, archivos `.env` ni credenciales reales.
- La guía de implementación web está en `.agents/skills/modern-web-guidance/` (revisión en `skills-lock.json`).

## Verificación

`package.json` define `dev`, `build`, `start` y `lint`. No hay script `test` ni script `typecheck`. Comprueba tipos con `tsc --noEmit` (`noEmit` ya está en `tsconfig.json`). GitHub Actions ejecuta estas comprobaciones en pull requests y pushes a `staging` y `main` (`.github/workflows/ci.yml`) y exige SDD en los pull requests que apuntan a esas ramas (`.github/workflows/sdd-gate.yml`). Nunca envíes leads de prueba a HubSpot durante la verificación.

```bash
pnpm install
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

Informa los comandos exactos y sus resultados en el pull request, indica que no hay suite de tests, y detente en listo para revisión. No incluyas refactors ajenos al cambio.
