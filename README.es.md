> Espejo en español de README.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés. Sincronizado en el commit este PR.

# Sitio web de STDM

Versión en inglés: [README.md](README.md).

Sitio público de [STDM](https://stdm-la.com) (SIS Technologies Digital Marketing S.R.L., Costa Rica). El sitio presenta las tres verticales de STDM: IT, Digital Marketing y Technical Support.

Índice de procesos: [docs/processes.es.md](docs/processes.es.md) (inglés: [docs/processes.md](docs/processes.md)). Este conjunto de documentación permanece en `develop` y no se promueve a `main`.

## Qué es este repositorio

Este es el código fuente del sitio de marketing de STDM (nombre en `package.json`: `agency-portfolio`). Es una aplicación Next.js con App Router en `src/app`, con textos de interfaz en inglés y en español y contenido bilingüe de proyectos y testimonios.

Las rutas en `src/app` en `develop` incluyen:

- `/` — inicio
- `/technology` — IT (unidad de negocio `technology` en `src/appData/services.ts`)
- `/digital` — Digital Marketing (`digital`)
- `/equipment` y `/equipment/[category]` — Technical Support (`equipment`)
- `/solutions/[slug]`, `/projects`, `/industries`, `/about`, `/contact`
- `/privacy` — aviso de privacidad en inglés
- `/privacidad` — aviso de privacidad en español

La página de contacto incrusta formularios de HubSpot desde `src/components/Contact/ContactForm.tsx`. El árbol actual no tiene una ruta `src/app/api`. El idioma predeterminado de la interfaz es español, salvo que la persona visitante haya elegido inglés (`src/lib/translations.ts`).

## Stack

Según `package.json` y los archivos de configuración junto a él en `develop` en `404491a`:

| Pieza | Lo que fija el repositorio |
| --- | --- |
| Framework | Next.js `15.5.29` (App Router, `src/app`) |
| UI | React `19.0.0`, React DOM `19.0.0` |
| Lenguaje | TypeScript `^5` (`tsconfig.json`, `strict: true`) |
| Estilos | Tailwind CSS `^4.0.6` mediante `@tailwindcss/postcss` (`postcss.config.mjs`) |
| Lint | ESLint `^9` y `eslint-config-next` `15.5.29` (`.eslintrc.json`) |
| Formato | Prettier `^3.5.1` con `prettier-plugin-tailwindcss` (`.prettierrc`) |
| Gestor de paquetes | pnpm, lockfile `pnpm-lock.yaml` (`lockfileVersion` 9.0) |

`package.json` no define `engines` ni `packageManager`. La versión de Node.js y la versión de pnpm son TBD: to be confirmed by STDM. El skill Modern Web Guidance de abajo tampoco registra una versión de Node.js.

## Estado

Activo. `origin/HEAD` es `main`. El último commit en `main` es `31b37b3` (2026-12-09), "Promote the contact page updates to production (#40)". Ese mensaje dice que alinea el árbol de `main` con `develop` en `93f73fa`.

`develop` avanzó después hasta `404491a` (2026-12-11), "Apply Modern Web Guidance to theme, menu, and carousel (#42)". El skill Modern Web Guidance (`.agents/skills/modern-web-guidance/`, `skills-lock.json`) está en `develop` y no está en `main`. Los commits de release que se fusionan en `main` describen esas fusiones como promociones a producción.

Este conjunto de documentación está sincronizado con `develop` en el PR #33 y permanece en `develop`. No se promueve a `main`. Vea [docs/processes.es.md](docs/processes.es.md#la-documentación-permanece-en-develop).

Dónde está alojado el sitio es TBD: to be confirmed by STDM. Este repositorio no tiene configuración de despliegue (no hay `amplify.yml`, `vercel.json`, `netlify.toml`, `Dockerfile` ni workflows en `.github`).

## Instalar, ejecutar y probar

El lockfile es de pnpm. Los comandos de abajo coinciden con `scripts` en `package.json`. El paso a paso está en [docs/processes/local-setup.es.md](docs/processes/local-setup.es.md).

```bash
pnpm install
pnpm dev
pnpm build
pnpm start
pnpm lint
```

| Script | Lo que ejecuta `package.json` |
| --- | --- |
| `pnpm dev` | `next dev --turbopack` |
| `pnpm build` | `next build` |
| `pnpm start` | `next start` |
| `pnpm lint` | `next lint` |

`package.json` no tiene un script `test`, y el árbol no tiene archivos `*.test.*` ni `*.spec.*`. La verificación que existe es `pnpm lint`. Prettier está instalado y configurado, y `package.json` no define un script de formato.

Los scripts de desarrollo y de arranque no fijan un puerto. Next.js usa el puerto 3000 salvo que `PORT` esté definido, así que el sitio local queda en [http://localhost:3000](http://localhost:3000).

### Variables de entorno

Cree un `.env.local` en la raíz del repositorio cuando necesite sustituir estos valores. `.gitignore` ignora `.env`, `.env.local` y los demás nombres `.env.*.local`. No haga commit de archivos de entorno.

| Variable | Dónde se lee | Si no está definida |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `src/lib/getPageMetadata.ts`, `src/lib/schema.ts`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/equipment/[category]/page.tsx`, `src/app/solutions/[slug]/page.tsx`, `src/app/privacy/page.tsx`, `src/app/privacidad/page.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts` | La mayoría de esos archivos usa `https://stdm-la.com` como respaldo. `robots.ts` y `sitemap.ts` leen la variable sin respaldo en el código. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `src/lib/leads.ts` | Usa el número escrito en ese archivo. |

`CONTACT_FORM_RECIPIENT_EMAIL`, `CONTACT_FORM_FROM_EMAIL` y `AWS_REGION` aparecen en el README anterior y en `AWS_SETUP.md`. El `src/` actual no lee esos nombres. Vea [Seguimientos conocidos](docs/processes.es.md#seguimientos-conocidos).

## Skills para agentes

[Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) está instalado para agentes de código en `.agents/skills/modern-web-guidance/`. `skills-lock.json` registra la revisión instalada (origen `GoogleChrome/modern-web-guidance`, commit `583b65a74d801452949eee62242c1e432b804b1e`). Actualícelo desde la raíz del repositorio:

```bash
npx modern-web-guidance@latest install -y --telemetry=false
```

Ese comando no es un script de `package.json`. Los archivos del skill no registran una versión de Node.js.

## Estructura

- `src/app/` — rutas, metadatos, `robots.ts`, `sitemap.ts`
- `src/components/` — interfaz, incluidas las páginas de las tres unidades de negocio
- `src/appData/` — claves de unidades de negocio y datos relacionados del sitio
- `src/locales/` — `en.json`, `es.json`, `en-sprint4.json`, `es-sprint4.json` (se combinan en `src/lib/translations.ts`)
- `content/en/` y `content/es/` — JSON de proyectos y testimonios, leídos por `src/services/index.ts`
- `src/content/privacy/` — texto del aviso de privacidad para `/privacy` y `/privacidad`
- `public/` — archivos estáticos
- `.agents/skills/modern-web-guidance/` — skill de agente instalado
- `skills-lock.json` — revisión instalada del skill
- `AWS_SETUP.md` — guía existente en inglés para una ruta de contacto con AWS SES; vea los seguimientos
- `LICENSE` — texto de la GNU General Public License v3. `package.json` tiene `"private": true` y no tiene campo `license`.

## Licencia

El repositorio incluye la GNU General Public License, versión 3, en `LICENSE`.
