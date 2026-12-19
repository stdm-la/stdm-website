> Espejo en español de tasks.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés.

# Tareas: <título>

- **Slug:** `<slug>`
- **Plan:** `plan.md`
- **Versión en inglés:** `tasks.md`

El inglés es la fuente de verdad. Mantén este espejo sincronizado en el mismo pull request.

Trabaja de arriba abajo. Marca una casilla solo cuando la tarea esté hecha.

- [ ] Leer `docs/constitution.md` y confirmar que el cambio puede cumplirla
- [ ] 
- [ ] Actualizar los espejos de UI y contenido en español cuando cambie el copy en inglés
- [ ] Confirmar compatibilidad con Safari 12–15
- [ ] Confirmar que las comprobaciones no envían el formulario de HubSpot
- [ ] Confirmar accesibilidad en cualquier cambio de UI
- [ ] Ejecutar `pnpm lint`, `pnpm exec tsc --noEmit` y `pnpm build`
- [ ] Abrir el pull request contra `staging` (o `main` para una promoción o un hotfix aprobados) con un enlace a `spec.md`
- [ ] Tras la aceptación, mover esta carpeta a `specs/archive/<slug>/`
