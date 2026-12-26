> Espejo en español de privacy-notice-draft.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés.

# Borrador no publicado del aviso de privacidad — Google Tag Manager

- **Slug:** `prepare-gtm`
- **Estado:** borrador no publicado
- **Versión en inglés:** `privacy-notice-draft.md`
- **Fuentes renderizadas (sin cambio en este trabajo):** `src/content/privacy/en.ts`, `src/content/privacy/notice.ts`

El inglés es la fuente de verdad. Mantén este espejo sincronizado en el mismo pull request.

Este archivo no es una ruta del sitio. `next.config.ts` limita las páginas a JavaScript y TypeScript, así que este Markdown no se publica. No copies este texto a `/privacy` ni a `/privacidad` hasta que Óscar Alemán apruebe la publicación. El aviso actual es el texto del abogado, literal; este borrador es texto de reemplazo propuesto y todavía necesita esa revisión.

No actives un `NEXT_PUBLIC_GTM_ID` real mientras el aviso publicado siga diciendo que el sitio no incorpora herramientas de analítica ni de publicidad.

## Por qué el aviso publicado debe cambiar antes de activar GTM

Frase publicada hoy en inglés (`src/content/privacy/en.ts`, sección 2.c):

> **Analytics and advertising.** We do not include analytics or advertising tools on the website. If we ever use them, we will update this notice.

Frase publicada hoy en español (`src/content/privacy/notice.ts`, sección 2.c):

> **Analítica y publicidad.** No incorporamos en el sitio herramientas de analítica ni de publicidad. Si algún día las usamos, actualizaremos este aviso.

Si se carga Google Tag Manager, esa afirmación deja de ser exacta. Google Tag Manager es un contenedor de etiquetas. Puede cargar etiquetas de analítica o de publicidad que STDM configure después.

## Reemplazos propuestos en español

Aplica estas ediciones a `src/content/privacy/notice.ts` solo después de la aprobación. Conserva el resto del aviso del abogado salvo que el asesor pida más cambios.

### Sección 2.c — sustituir el punto de analítica

Sustituir:

```text
- **Analítica y publicidad.** No incorporamos en el sitio herramientas de analítica ni de publicidad. Si algún día las usamos, actualizaremos este aviso.
```

Por:

```text
- **Analítica y publicidad.** El sitio puede cargar Google Tag Manager. Google Tag Manager es un contenedor de etiquetas: puede cargar herramientas de analítica o de publicidad que STDM configure en ese contenedor. Esas herramientas pueden usar cookies o tecnologías similares y pueden recibir datos técnicos de la visita, como las páginas vistas, el tipo de navegador y la fecha y hora de la visita. Google puede tratar esos datos en servidores fuera de Costa Rica. Si cambiamos las herramientas cargadas mediante Google Tag Manager, actualizaremos este aviso.
```

### Sección 4 — añadir Google a la lista de proveedores tecnológicos

Después del punto del proveedor de alojamiento, añadir:

```text
- **Google Tag Manager (Google)**, cuando esté activado en el sitio;
```

### Versión y fecha

Cuando se publique este texto, sube la versión del aviso, completa los dos marcadores `[fecha de publicación]` con la fecha nueva y añade una línea al historial de versiones. No cambies `PRIVACY_NOTICE_PUBLISHED_ON` en este cambio de preparación.

## Cómo aplicarlo más adelante

1. Óscar entrega el ID real del contenedor GTM y decide si staging y producción lo comparten.
2. El asesor u Óscar revisa este borrador, incluido si hace falta un gestor de consentimiento antes de cargar etiquetas.
3. Actualiza las frases del aviso de cookies en `src/locales/en.json` y `src/locales/es.json` si el aviso debe describir cookies de analítica.
4. Edita juntos `src/content/privacy/en.ts` y `src/content/privacy/notice.ts`, y vuelve a compilar.
5. Define `NEXT_PUBLIC_GTM_ID` en el build de Amplify que deba cargar GTM, y vuelve a compilar. Deja la variable sin definir en cualquier entorno que deba mantener GTM apagado.
6. Confirma que `/privacy` y `/privacidad` ya no dicen que el sitio no tiene herramientas de analítica, y confirma que los snippets de GTM aparecen solo cuando el ID válido está presente en tiempo de build.
