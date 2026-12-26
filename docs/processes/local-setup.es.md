> Espejo en español de docs/processes/local-setup.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés. Sincronizado en el commit este PR.

# Puesta en marcha local

Versión en inglés: [local-setup.md](local-setup.md).

Instale y ejecute el sitio de STDM en una estación de trabajo. Los comandos son los `scripts` de `package.json`. El gestor de paquetes es pnpm porque `pnpm-lock.yaml` es el lockfile en el repositorio (`lockfileVersion` 9.0).

## Requisitos previos

- Git
- pnpm
- Node.js

La versión de Node.js y la versión de pnpm son TBD: to be confirmed by STDM. `package.json` no tiene campo `engines` ni `packageManager`. El repositorio no tiene `.nvmrc` ni `.node-version`. `.agents/skills/modern-web-guidance/SKILL.md` y `skills-lock.json` no registran una versión de Node.js. Los scripts del sitio no cambiaron: `pnpm dev`, `pnpm build`, `pnpm start` y `pnpm lint`.

## Clonar e instalar

```bash
git clone https://github.com/stdm-la/stdm-website.git
cd stdm-website
pnpm install
```

`pnpm install` es el comando de instalación que coincide con el lockfile. El README anterior también mostraba `npm install` y `yarn install`. Esos lockfiles no están en el repositorio. Si npm o yarn tiene soporte es TBD: to be confirmed by STDM.

## Variables de entorno

El repositorio no incluye un archivo de entorno. Para sustituir los valores de abajo, cree `.env.local` en la raíz del repositorio. `.gitignore` ignora `.env`, `.env.local`, `.env.development.local`, `.env.test.local` y `.env.production.local`. No haga commit de archivos de entorno. Este repositorio no tiene `.env.example`.

| Variable | Dónde se lee | Si no está definida |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `src/lib/getPageMetadata.ts`, `src/lib/schema.ts`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/equipment/[category]/page.tsx`, `src/app/solutions/[slug]/page.tsx`, `src/app/privacy/page.tsx`, `src/app/privacidad/page.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts` | La mayoría de esos archivos usa `https://stdm-la.com` como respaldo. `src/app/robots.ts` y `src/app/sitemap.ts` leen la variable sin respaldo en el código. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `src/lib/leads.ts` | Usa el número escrito en ese archivo. |
| `NEXT_PUBLIC_GTM_ID` | `src/lib/gtm.ts` | Google Tag Manager permanece apagado. Defina un ID de contenedor `GTM-` más letras mayúsculas o dígitos solo cuando GTM deba cargarse. Si falta, está vacío o no es válido, no se renderiza ningún snippet. Next.js inserta esta variable pública en tiempo de build, así que un cambio exige recompilar. No active un ID real hasta actualizar el aviso de privacidad publicado. |

Ejemplo de `.env.local` para un servidor de desarrollo local en el puerto predeterminado de Next.js:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Añada `NEXT_PUBLIC_WHATSAPP_NUMBER` solo cuando deba sustituirse el respaldo escrito en `src/lib/leads.ts`. Deje `NEXT_PUBLIC_GTM_ID` sin definir salvo que deba cargarse un ID real de contenedor GTM. El `src/` actual no lee `CONTACT_FORM_RECIPIENT_EMAIL`, `CONTACT_FORM_FROM_EMAIL` ni `AWS_REGION`.

## Ejecutar el servidor de desarrollo

```bash
pnpm dev
```

Ese script es `next dev --turbopack`. No fija un puerto. Next.js usa el puerto 3000 salvo que `PORT` esté definido. Abra [http://localhost:3000](http://localhost:3000).

## Build de producción y servidor

```bash
pnpm build
pnpm start
```

`pnpm build` ejecuta `next build`. `pnpm start` ejecuta `next start`. `next start` sirve la salida de `next build` y usa el puerto 3000 salvo que `PORT` esté definido.

Dónde se despliega ese build es TBD: to be confirmed by STDM. Vea [Seguimientos conocidos](../processes.es.md#seguimientos-conocidos).

## Lint

```bash
pnpm lint
```

Ese script es `next lint`, con `.eslintrc.json` (`next/core-web-vitals` y `next/typescript`).

## Skill para agentes

[Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) está instalado para agentes de código en `.agents/skills/modern-web-guidance/`. `skills-lock.json` registra el origen `GoogleChrome/modern-web-guidance`, commit `583b65a74d801452949eee62242c1e432b804b1e`. Actualícelo desde la raíz del repositorio:

```bash
npx modern-web-guidance@latest install -y --telemetry=false
```

Ese comando no es un script de `package.json`. Ejecutar el sitio usa los scripts de pnpm de arriba.

## Pruebas y formato

No hay comando de pruebas. `package.json` no tiene script `test`, y el árbol no tiene archivos `*.test.*` ni `*.spec.*`.

Prettier `^3.5.1` y `prettier-plugin-tailwindcss` son dependencias de desarrollo. `.prettierrc` define `singleQuote`, `semi: false`, `tabWidth: 2`, `printWidth: 100` y el plugin de Tailwind. `package.json` no define un script de formato, así que este proceso no lista un comando de formato.
