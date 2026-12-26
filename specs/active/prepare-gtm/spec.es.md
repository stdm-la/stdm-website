> Espejo en español de spec.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés.

# Spec: Preparar Google Tag Manager

- **Slug:** `prepare-gtm`
- **Estado:** active
- **Versión en inglés:** `spec.md`
- **Constitución:** [docs/constitution.es.md](../../docs/constitution.es.md)

El inglés es la fuente de verdad. Mantén este espejo sincronizado en el mismo pull request.

## Problema

Óscar Alemán pidió añadir Google Tag Manager (GTM) al sitio público de STDM (`stdm-la.com`). No entregó un ID de contenedor. El HTML público de `https://www.stdm-la.com` y `https://stdm-la.com` el 26 de diciembre de 2026 no contiene `GTM-`, `googletagmanager` ni `gtag`. El repositorio, la documentación de entorno y la configuración de build tampoco contienen un ID de contenedor GTM, un snippet GTM/gtag ni una variable de entorno de analítica.

El aviso de privacidad publicado sigue diciendo que el sitio no incorpora herramientas de analítica ni de publicidad. Fusionar un cambio del aviso publicaría ese texto. GTM debe permanecer apagado hasta que se configure un ID de contenedor real, y el aviso publicado debe permanecer igual hasta que Óscar apruebe publicar el texto de reemplazo.

## Objetivos

- Instalar el script oficial de GTM en `<head>` y el iframe noscript inmediatamente después de la apertura de `<body>`, en todas las páginas, mediante el layout raíz compartido.
- Leer el ID del contenedor desde una variable de entorno pública de tiempo de build. El valor por defecto es apagado: si falta, está vacía o no es válida, no se renderiza ningún snippet.
- Documentar el nombre de la variable y la regla de apagado por defecto.
- Preparar el texto bilingüe de reemplazo del aviso de privacidad en un artefacto SDD no publicado. Dejar iguales las páginas renderizadas `/privacy` y `/privacidad`.
- Registrar cómo funciona realmente el aviso de cookies existente y si GTM debe esperar a ese aviso.

## Fuera de alcance

- Inventar, adivinar o hacer commit de un ID de contenedor GTM, incluido un marcador que parezca un ID real en el HTML renderizado.
- Publicar GTM, desplegar, fusionar o hacer push a `staging` o `main`.
- Aplicar el texto de privacidad propuesto a las páginas publicadas del aviso en este cambio.
- Sustituir el aviso de cookies por un gestor de consentimiento por categorías.
- Añadir Google Analytics (`gtag.js`) como snippet aparte. Las etiquetas pertenecen al contenedor GTM cuando Óscar lo configure.
- Añadir un ejecutor de pruebas nuevo. Este repositorio no tiene script `test` ni archivos `*.test.*` / `*.spec.*`.

## Requisitos

1. Paridad bilingüe ES/EN de cualquier copy o contenido visible para el usuario. Este cambio prepara juntos los borradores de privacidad en español e inglés y no cambia el copy renderizado.
2. Compatibilidad con Safari 12–15 (sin `.toSorted()` ni APIs similares sin fallback). El snippet oficial de GTM es ES5.
3. Seguridad del formulario de leads de HubSpot: ningún envío automatizado ni de prueba.
4. Accesibilidad según `modern-web-guidance`. El iframe noscript recibe un `title` descriptivo.
5. Nombre de configuración: `NEXT_PUBLIC_GTM_ID`. Next.js inserta los valores `NEXT_PUBLIC_*` en tiempo de build, lo que encaja con este stack.
6. Aceptar solo un valor recortado que coincida con `^GTM-[A-Z0-9]+$`. Rechazar vacío, ausente y cualquier otra cadena. No renderizar un ID de respaldo.
7. Cuando el ID es válido, renderizar el snippet oficial de Google en `<head>` y el iframe noscript oficial como primer hijo de `<body>`.
8. Cuando el ID falta, está vacío o no es válido, no renderizar ni el script del head ni el iframe noscript, y no emitir URLs de `googletagmanager.com`.
9. Dejar iguales `src/content/privacy/en.ts` y `src/content/privacy/notice.ts` para que una fusión posterior de esta preparación no publique un aviso que contradiga la frase actual de «sin herramientas de analítica» mientras GTM sigue apagado, y no publique un aviso nuevo antes de que Óscar lo apruebe.
10. Guardar el texto propuesto del aviso en inglés y en español en esta carpeta de spec, que `next.config.ts` deja fuera del bundle de producción.
11. No condicionar GTM al aviso de cookies actual. Ese aviso es un acuse de recibo con un solo botón; no recoge consentimiento de analítica y no condiciona otros scripts de terceros. Cargar GTM solo después de «Entendido» trataría el acuse como consentimiento. GTM permanece apagado hasta que se configure un ID válido. Óscar debe decidir si hace falta un gestor de consentimiento antes de activar un ID de contenedor.
12. Documentar `NEXT_PUBLIC_GTM_ID` en `README.md`, `README.es.md`, `docs/processes/local-setup.md` y `docs/processes/local-setup.es.md`.

## Comprobaciones de aceptación

- [x] Con `NEXT_PUBLIC_GTM_ID` sin definir, el HTML generado no contiene el script GTM del head ni el iframe noscript de GTM
- [x] Con un ID `GTM-` válido en tiempo de build, están presentes el script del head y el iframe noscript del body
- [x] Con un valor inválido o vacío, no se renderiza ningún snippet
- [x] `/privacy` y `/privacidad` siguen mostrando el texto actual de «sin herramientas de analítica ni de publicidad»
- [x] El texto de reemplazo propuesto existe en inglés y en español en esta carpeta y ninguna página lo importa
- [x] `pnpm lint`, `pnpm exec tsc --noEmit` y `pnpm build` terminan bien
- [x] Los espejos en español de esta carpeta coinciden con la spec

## Preguntas abiertas

- ¿Cuál es el ID real del contenedor GTM de stdm-la.com? Óscar no ha entregado ninguno.
- ¿Producción y staging deben usar el mismo contenedor, o contenedores distintos?
- Antes de activar un ID de contenedor, ¿STDM debe sustituir el aviso de acuse de recibo por un gestor de consentimiento que permita aceptar o rechazar etiquetas de analítica y publicidad?
- El aviso de privacidad actual es el texto del abogado, literal. ¿Quién revisa el texto de reemplazo propuesto antes de publicarlo?
- Cuando se active GTM, ¿también deben cambiar las frases del aviso de cookies en `src/locales/en.json` y `src/locales/es.json`? Hoy solo mencionan la preferencia de idioma y el funcionamiento básico del sitio.
