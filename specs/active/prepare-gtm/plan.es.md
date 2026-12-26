> Espejo en español de plan.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés.

# Plan: Preparar Google Tag Manager

- **Slug:** `prepare-gtm`
- **Spec:** `spec.md`
- **Versión en inglés:** `plan.md`

El inglés es la fuente de verdad. Mantén este espejo sincronizado en el mismo pull request.

## Enfoque

Leer `NEXT_PUBLIC_GTM_ID` en un helper pequeño usable en el servidor. Recortar el valor y aceptarlo solo cuando coincida con `^GTM-[A-Z0-9]+$`. Devolver `null` en cualquier otro caso. El layout raíz ya posee `<html>`, `<head>` y `<body>`, así que ambos snippets oficiales van ahí y aparecen en todas las rutas.

Cuando el helper devuelve un ID:

- Poner el snippet inline oficial de Google en `<head>`, después del script de tema existente.
- Poner el iframe `<noscript>` oficial de Google como primer hijo de `<body>`. Añadir un `title` descriptivo al iframe por accesibilidad. Conservar el estilo oficial `display:none;visibility:hidden`.

Cuando el helper devuelve `null`, no renderizar ningún snippet. No fijar un ID de contenedor en el código. No poner un ID de ejemplo en el código fuente que pueda filtrarse al HTML.

No esperar al aviso de cookies. `CookieNotice` guarda `cookie_consent=accepted` tras un solo clic en «Got it» / «Entendido». Ese valor solo oculta el aviso. HubSpot ya se carga sin ese acuse. Tratar el acuse como consentimiento de analítica sería inexacto. GTM permanece apagado si la variable de entorno no está definida.

Dejar iguales las fuentes renderizadas del aviso de privacidad. Escribir las ediciones propuestas en inglés y en español en `privacy-notice-draft.md` y `privacy-notice-draft.es.md` de esta carpeta. Esos Markdown no son rutas del sitio.

Documentar la variable en las tablas bilingües de entorno que ya existen. No añadir un archivo `.env` versionado. No definir la variable en CI, para que el build por defecto de CI siga apagado.

Safari 12–15: conservar el IIFE ES5 oficial. No usar métodos de array más nuevos. HubSpot: la verificación no envía el formulario de contacto. Accesibilidad: `title` del iframe; el iframe oculto no altera el layout visual.

Este repositorio no tiene un patrón de pruebas de layout o renderizado. Verificar el control de carga compilando con la variable sin definir, válida, vacía e inválida, e inspeccionando el HTML generado.

La tarea pidió un pull request contra `main` desde una rama cortada del `main` más reciente. La documentación del repositorio suele enviar el trabajo de features a `staging`. Este pull request sigue la instrucción de la tarea y no hace push a `staging`. `staging` y `main` siguen idénticas hasta que una persona decida cómo aterrizar el cambio.

## Archivos

| Ruta | Cambio |
| --- | --- |
| `src/lib/gtm.ts` | Validar `NEXT_PUBLIC_GTM_ID` y construir los snippets oficiales |
| `src/components/Analytics/GoogleTagManager.tsx` | Componentes del script del head y del noscript del body |
| `src/app/layout.tsx` | Renderizar los snippets solo cuando el helper devuelve un ID |
| `README.md`, `README.es.md` | Documentar `NEXT_PUBLIC_GTM_ID` |
| `docs/processes/local-setup.md`, `docs/processes/local-setup.es.md` | Documentar `NEXT_PUBLIC_GTM_ID` |
| `specs/active/prepare-gtm/*` | Spec, plan, tareas y borradores de privacidad no publicados |
| `src/content/privacy/en.ts`, `src/content/privacy/notice.ts` | Sin cambio en este pull request |

## Riesgos

- Definir un ID real más adelante sin publicar el aviso contradiría la frase publicada de «sin herramientas de analítica». El pull request debe decir que el aviso permanece sin publicar hasta que Óscar lo apruebe, y GTM debe seguir apagado hasta que estén listos el ID y el aviso.
- Activar GTM con el aviso de acuse de recibo actual puede ser el modelo de consentimiento incorrecto. Esa decisión queda en Óscar.
- El aviso de privacidad es texto del abogado. El borrador es texto propuesto, no un sustituto de la revisión legal.
- Los valores `NEXT_PUBLIC_*` se insertan en tiempo de build. Amplify debe definir la variable en el build que deba cargar GTM y volver a compilar.

## Verificación

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

También recompilar con `NEXT_PUBLIC_GTM_ID` definido como un ID válido, una cadena vacía y una cadena inválida, e inspeccionar el HTML generado. Ejecutar el script del SDD gate contra esta carpeta de spec. No enviar el formulario de contacto de HubSpot durante la verificación automatizada ni informal.

## Despliegue

Este pull request apunta a `main` porque la tarea exigió esa base. No fusionar, desplegar ni hacer push a `staging` o `main` desde este trabajo. Tras la revisión, las personas deciden el aterrizaje y cualquier igualación posterior de `staging`. GTM permanece apagado hasta que Amplify (u otro host) defina un `NEXT_PUBLIC_GTM_ID` válido y se recompile el sitio. Aplicar el borrador de privacidad solo después de que Óscar apruebe la publicación, y solo en el mismo release que active por primera vez un ID de contenedor real.
