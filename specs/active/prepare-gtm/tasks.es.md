> Espejo en español de tasks.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés.

# Tareas: Preparar Google Tag Manager

- **Slug:** `prepare-gtm`
- **Plan:** `plan.md`
- **Versión en inglés:** `tasks.md`

El inglés es la fuente de verdad. Mantén este espejo sincronizado en el mismo pull request.

Trabaja de arriba abajo. Marca una casilla solo cuando la tarea esté hecha.

- [x] Leer `docs/constitution.md` y confirmar que el cambio puede cumplirla
- [x] Confirmar que el sitio publicado y el repositorio no tienen ID de contenedor GTM, snippet ni variable de entorno de analítica
- [x] Registrar cómo el aviso de cookies guarda el acuse de recibo y si condiciona scripts de terceros
- [x] Añadir `src/lib/gtm.ts` para validar `NEXT_PUBLIC_GTM_ID` y construir los snippets oficiales
- [x] Renderizar el script del head y el noscript del body desde `src/app/layout.tsx` solo cuando el ID es válido
- [x] Dejar igual el copy de privacidad renderizado en `src/content/privacy/en.ts` y `src/content/privacy/notice.ts`
- [x] Escribir borradores no publicados del aviso de privacidad en inglés y en español en esta carpeta
- [x] Documentar `NEXT_PUBLIC_GTM_ID` en las tablas bilingües de entorno del README y de local-setup
- [x] Actualizar los espejos de UI y contenido en español cuando cambie el copy en inglés
- [x] Confirmar compatibilidad con Safari 12–15
- [x] Confirmar que las comprobaciones no envían el formulario de HubSpot
- [x] Confirmar accesibilidad en cualquier cambio de UI
- [x] Ejecutar `pnpm lint`, `pnpm exec tsc --noEmit` y `pnpm build`
- [x] Recompilar con `NEXT_PUBLIC_GTM_ID` sin definir, válido, vacío e inválido e inspeccionar el HTML
- [ ] Abrir el pull request contra `main` como pidió la tarea, con un enlace a `spec.md`
- [ ] Tras la aceptación, mover esta carpeta a `specs/archive/prepare-gtm/`
