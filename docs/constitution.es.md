> Espejo en español de docs/constitution.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés.

# Constitución — stdm-website

Versión en inglés: [constitution.md](constitution.md). El inglés es la fuente de verdad. Si los dos archivos difieren, prevalece el inglés.

Esta constitución es el estándar no negociable de `stdm-la/stdm-website`. Las specs, los planes, las tareas, los pull requests y CI la siguen. El detalle del proceso está en [processes/sdd.es.md](processes/sdd.es.md).

## 1. Paridad bilingüe del sitio (ES/EN)

El sitio público es bilingüe. El español es el idioma predeterminado de la interfaz, salvo que la persona visitante haya elegido inglés (`src/lib/translations.ts`).

- Mantén `src/locales/en.json` alineado con `src/locales/es.json`, incluidas las capas sprint-4 que fusiona `src/lib/translations.ts`.
- Mantén `content/en/` alineado con `content/es/` para proyectos y testimonios.
- Mantén alineado el copy de privacidad: `/privacy` (inglés) y `/privacidad` (español) en `src/content/privacy/`.
- Un cambio de copy, ruta o contenido visible para el usuario queda incompleto hasta actualizar ambos idiomas en el mismo pull request.

Los artefactos internos de SDD también son bilingües: `.md` en inglés más un espejo `.es.md` en español junto al original.

## 2. Compatibilidad con Safari 12–15

Los navegadores soportados incluyen Safari 12 a 15. No publiques APIs que esas versiones no tienen, salvo que exista un fallback documentado.

- No uses `Array.prototype.toSorted()`, `toReversed()`, `toSpliced()` ni `with()`. Copia y después muta: `[...items].sort()`, `[...items].reverse()`.
- No uses `Object.hasOwn()`, `structuredClone()`, `Array.prototype.at()`, `findLast()` ni `findLastIndex()` sin un fallback que funcione en Safari 12–15.
- Prefiere DOM, CSS y JS de disponibilidad amplia. Detecta cualquier API más nueva antes de usarla.

## 3. Seguridad del formulario de leads de HubSpot

La página de contacto incrusta formularios de HubSpot desde `src/components/Contact/ContactForm.tsx`. HubSpot es el CRM en vivo de los leads entrantes.

- Nunca envíes leads de prueba, ficticios o automatizados a HubSpot.
- Las comprobaciones automatizadas (CI, lint, typecheck, build, scripts locales) no deben rellenar ni enviar el formulario de contacto.
- La verificación manual del embed puede cargar el formulario. Debe detenerse antes del envío, salvo que un responsable humano pida de forma explícita una prueba de lead real.

## 4. Accesibilidad

El trabajo de UI sigue `.agents/skills/modern-web-guidance/`, incluido `guides/accessibility/accessibility.md`.

- Usa HTML semántico, controles etiquetados, foco visible, acceso por teclado y contraste suficiente.
- Da a las imágenes un texto alternativo significativo. Mantén correctos los atributos de idioma de `/privacy` y `/privacidad`.
- La accesibilidad es el mínimo de cualquier cambio visible para el usuario.

## 5. `staging` y `main` se mantienen idénticas en contenido

La rama predeterminada y de producción es `main`. `staging` es la rama de entorno que sustituye a `develop`. Las dos ramas llevan el mismo contenido del repositorio, incluida la documentación interna, `AGENT.md`, `AGENT.es.md`, `AGENTS.md`, `.cursor/skills/`, `docs/` y `specs/`. Existen solo para separar los entornos de staging y de producción.

- El trabajo de features sale de `staging` y abre pull requests contra `staging`.
- La promoción de `staging` a `main` es un pull request aprobado por una persona que mantiene los árboles idénticos, incluida la documentación interna y los artefactos de SDD.
- `docs/` y `specs/` quedan fuera del bundle de producción de Next.js. `next.config.ts` limita las páginas a JavaScript y TypeScript, así que esos archivos Markdown no se publican como rutas del sitio.

## 6. Las personas revisan y fusionan

Las personas aprueban y fusionan. Los agentes y la automatización no fusionan, no hacen push a `staging` ni a `main`, y no despliegan.

- Cada pull request informa los comandos de verificación que se ejecutaron.
- CI (`CI` y `SDD Gate`) debe pasar antes de dar por completa la revisión.
- Detente en listo para revisión.

## 7. Desarrollo dirigido por especificación

El trabajo sigue SDD completo: Constitución → Spec → Plan → Tareas → implementación → PR → archivo. No se usa SDD ligero. El híbrido nativo del repositorio es Markdown plano, `.cursor/skills/stdm-sdd/SKILL.md` y la plantilla de pull request. No hace falta un CLI externo de SDD.

Un pull request que apunta a `staging` o a `main` debe enlazar una spec completa bajo `specs/active/` o `specs/archive/`, o declarar una línea `SDD-Exempt:` válida según [processes/sdd.es.md](processes/sdd.es.md).
