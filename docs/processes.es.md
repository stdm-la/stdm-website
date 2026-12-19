> Espejo en español de docs/processes.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés. Sincronizado en el commit este PR.

# Índice de procesos

Versión en inglés: [processes.md](processes.md).

El inglés es la fuente de verdad de este conjunto de documentación. Cada archivo en español es un hermano con nombre `*.es.md`. Si un archivo en inglés y su espejo difieren, prevalece el archivo en inglés.

## Propósito y alcance

Estas notas describen cómo trabajar en `stdm-la/stdm-website`, el sitio público de STDM (stdm-la.com, Costa Rica). Las tres verticales de STDM — IT, Digital Marketing y Technical Support — son las unidades de negocio `technology`, `digital` y `equipment` en `src/appData/services.ts`, con rutas `/technology`, `/digital` y `/equipment`.

Este conjunto cubre lo que se ve en el repositorio: scripts, configuración, historial de git y el estado de las ramas en GitHub comprobado al escribir estos archivos. No cambia el código de la aplicación. Los hechos que no están en el repositorio se marcan TBD: to be confirmed by STDM.

Dentro del alcance:

- Instalación local, ejecución y lint
- Desarrollo dirigido por especificación bilingüe completo ([sdd.es.md](processes/sdd.es.md))
- El patrón de ramas y pull requests que muestran el historial de git y las ramas de GitHub
- CI de GitHub Actions y SDD Gate en `staging` y `main`

Fuera del alcance de este conjunto:

- Pasos de alojamiento y despliegue (no hay configuración de despliegue en el repositorio)
- Una suite de pruebas automatizadas (`package.json` no tiene script `test`)
- Traducir `AWS_SETUP.md`
- Ajustes de la consola de alojamiento que no están guardados en este repositorio

## staging y main igualadas

Este conjunto de documentación vive tanto en `staging` como en `main`. Óscar Alemán decidió que `staging` sustituye a `develop`, y que las dos ramas de larga vida se mantienen idénticas en contenido. Solo se distinguen como ramas de entorno (staging frente a producción). La documentación interna, los artefactos de SDD y los skills forman parte de ese árbol compartido.

`main` es la rama predeterminada y de producción (`origin/HEAD`). `docs/` y `specs/` quedan fuera del bundle de producción de Next.js porque `next.config.ts` limita las páginas a JavaScript y TypeScript.

## Preparación del repositorio

Clone `https://github.com/stdm-la/stdm-website.git` e instale con pnpm, el gestor de paquetes dueño de `pnpm-lock.yaml`. El procedimiento completo, las variables de entorno y los scripts que existen están en [Puesta en marcha local](processes/local-setup.es.md).

Forma corta, igual que en `package.json`:

```bash
pnpm install
pnpm dev
pnpm lint
```

`pnpm build` y `pnpm start` son los scripts de build de producción y del servidor. No hay script de pruebas.

## Flujo de ramas y pull requests

Este es el patrón que muestra el historial del repositorio. Una política escrita de contribución, revisores obligatorios y reglas de protección de ramas más allá del estado de GitHub de abajo son TBD: to be confirmed by STDM.

Comprobado en GitHub al preparar la igualación con `staging`:

- La rama predeterminada es `main` (`origin/HEAD` → `origin/main`). No hay rama `master`.
- `staging` sustituye a `develop`. Los pull requests de features apuntan a `staging`. Esta documentación vive tanto en `staging` como en `main`.
- La protección de rama en `main` y en `develop` está desactivada. Ninguna de las dos tiene comprobaciones de estado obligatorias.
- Los workflows de GitHub Actions viven en `.github/workflows/`: `ci.yml` (lint, typecheck y build en `staging` y `main`) y `sdd-gate.yml` (comprobaciones estrictas de SDD en pull requests que apuntan a esas ramas).

Historial observado:

- Los pull requests de funcionalidad y de corrección en el historial reciente apuntaban a `develop`. Ejemplos: #31 (`cursor/update-team-data-0ffc`), #29 (`cursor/next-security-advisories-4fad`), #26 (`cursor/technical-support-services-59fe`), #25 (`cursor/remove-advertising-vertical-16b9`), #23 (`cursor/fix-homepage-i18n-45d5`), #12 (`feature/team-update`).
- Un pull request posterior promueve un árbol aprobado hacia `main`. Los mensajes de commit llaman a eso una promoción a producción. Las promociones recientes usaron una rama de release cortada desde `main`: #32 (`cursor/release-team-nov19`), #30 (`cursor/release-security-nov19`), #28 (`cursor/release-develop-to-main-nov6-1c5d`). El mensaje de `656029b` (#32) dice que trae el árbol aprobado en staging desde `develop` (`6f34ac4`, PR #31) a una rama de release cortada desde `main`. El PR #27 fusionó `develop` directamente en `main`.
- Pull requests más antiguos también fusionaron ramas de funcionalidad directo en `main`, entre ellos #16 (`feature/rebranding`) y #22 (`feature/home-enhancement`).

Hasta que esta igualación aterrice y se cree `staging` desde `main`, `develop` sigue siendo la rama de entorno anterior. Después de ese corte, `staging` y `main` parten del mismo commit.

No hay `CONTRIBUTING.md`.

## Mapa de procesos

| Proceso | Inglés | Espejo en español |
| --- | --- | --- |
| Puesta en marcha local: instalación, variables de entorno, servidor de desarrollo, build de producción, lint | [local-setup.md](processes/local-setup.md) | [local-setup.es.md](processes/local-setup.es.md) |
| SDD bilingüe completo: constitución, spec, plan, tareas, PR, archivo | [sdd.md](processes/sdd.md) | [sdd.es.md](processes/sdd.es.md) |

El despliegue y las pruebas automatizadas de producto siguen sin archivos de proceso. Vea los seguimientos de abajo.

## Seguimientos conocidos

- **Alojamiento.** `AGENT.md` registra que AWS Amplify hospeda el sitio. Este repositorio no tiene `amplify.yml`, `vercel.json`, `netlify.toml` ni `Dockerfile`, y no guarda el mapeo de ramas de Amplify. Cuando `staging` sustituya a `develop`, confirme en la consola de Amplify que staging se despliega desde `staging` y producción desde `main`.
- **Versiones de Node.js y de pnpm.** TBD: to be confirmed by STDM. `package.json` sigue sin campo `engines` ni `packageManager`. No hay `.nvmrc` ni `.node-version`. `pnpm-lock.yaml` solo registra `lockfileVersion` 9.0. `.agents/skills/modern-web-guidance/SKILL.md` y `skills-lock.json` no registran una versión de Node.js. Los scripts de `package.json` no cambiaron: `dev` (`next dev --turbopack`), `build` (`next build`), `start` (`next start`) y `lint` (`next lint`). Las versiones de dependencias en ese archivo no cambiaron: Next.js `15.5.29`, React `19.0.0`, Tailwind CSS `^4.0.6`.
- **npm y yarn.** El README anterior listaba `npm` y `yarn` junto a pnpm. El lockfile en el repositorio es solo `pnpm-lock.yaml`. Si npm o yarn es una vía de instalación soportada es TBD: to be confirmed by STDM.
- **Política de ramas.** Los revisores obligatorios, quién puede fusionar y si todo cambio debe llegar a `staging` antes de `main` son TBD: to be confirmed by STDM. GitHub informa la protección desactivada en `main` y `develop`.
- **CI.** `.github/workflows/ci.yml` ejecuta lint, typecheck y build en pull requests y pushes a `staging` y `main`. `.github/workflows/sdd-gate.yml` exige SDD completo en los pull requests que apuntan a esas ramas.
- **Pruebas.** No hay ejecutor de pruebas ni archivos de prueba. `pnpm lint` (`next lint`) es el único script de verificación.
- **`AWS_SETUP.md`.** Solo en inglés. Documenta AWS SES y variables de entorno de AWS Amplify para una API de formulario de contacto. Esa API y la dependencia `@aws-sdk/client-ses` se eliminaron en el PR #15 (`906397e`, "Remove contact form API and related dependencies"). La interfaz de contacto actual es el embed de HubSpot en `src/components/Contact/ContactForm.tsx`. Si hay que actualizar, retirar o traducir `AWS_SETUP.md` es TBD: to be confirmed by STDM. Este pull request no edita ese archivo.
- **Documentos solo en español.** No se encontró ninguno. Los documentos que ya existían (`README.md` y `AWS_SETUP.md`) están en inglés. `AWS_SETUP.md` no recibió un espejo en español en este pull request.
- **Nombre del paquete.** El `"name"` de `package.json` sigue siendo `agency-portfolio`. Renombrarlo sería un cambio de la aplicación, fuera de este conjunto de documentación.
