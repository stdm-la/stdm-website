> Espejo en español de docs/processes/sdd.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés.

# Desarrollo dirigido por especificación (SDD completo)

Versión en inglés: [sdd.md](sdd.md). El inglés es la fuente de verdad. Si los dos archivos difieren, prevalece el inglés.

`stdm-la/stdm-website` usa **desarrollo dirigido por especificación bilingüe completo**. No se usa SDD ligero. El estándar es SDD híbrido nativo del repositorio: Markdown plano, [`.cursor/skills/stdm-sdd/SKILL.md`](../../.cursor/skills/stdm-sdd/SKILL.md) y [`.github/pull_request_template.md`](../../.github/pull_request_template.md). No hay un CLI externo de SDD ni un servicio de pago.

La constitución es [docs/constitution.es.md](../constitution.es.md).

## Ciclo de vida

Todo cambio que no esté exento sigue esta secuencia:

1. **Constitución** — Lee `docs/constitution.md` (y el espejo en español). El cambio debe cumplir la paridad bilingüe, Safari 12–15, la seguridad de HubSpot, la accesibilidad, el contenido igualado de `staging` y `main`, y la fusión humana.
2. **Spec** — Escribe `specs/active/<slug>/spec.md` y `spec.es.md` a partir de `specs/_templates/`. La spec declara el problema, los objetivos, lo que queda fuera, los requisitos y las comprobaciones de aceptación. Todavía no implementes.
3. **Plan** — Escribe `plan.md` y `plan.es.md`. Registra el enfoque, los archivos a tocar, los riesgos y los comandos de verificación.
4. **Tareas** — Escribe `tasks.md` y `tasks.es.md`. Parte el plan en tareas ordenadas y comprobables.
5. **Implementar** — Cambia solo lo que las tareas piden. Mantén sincronizados los artefactos en inglés y en español.
6. **Pull request** — Abre el PR contra `staging` para el trabajo de features, o contra `main` para una promoción o un hotfix aprobados. El cuerpo debe enlazar `specs/active/<slug>/spec.md` (o la ruta de archivo después de un traslado). Completa las comprobaciones de la plantilla del PR.
7. **Archivo** — Cuando el cambio se acepte, mueve `specs/active/<slug>/` a `specs/archive/<slug>/`. Conserva todos los archivos bilingües de la carpeta.

`<slug>` va en minúsculas, con guiones, y se mantiene estable durante la vida de la spec (ejemplo: `contact-form-copy`).

## Archivos obligatorios por spec

Cada directorio `specs/active/<slug>/` o `specs/archive/<slug>/` debe contener:

- `spec.md` y `spec.es.md`
- `plan.md` y `plan.es.md`
- `tasks.md` y `tasks.es.md`

Las plantillas viven en `specs/_templates/`. Cópialas; no edites las plantillas en un PR de feature salvo que el propio estándar SDD esté cambiando.

## `staging` y `main` igualadas

La documentación interna, `AGENT.md`, `AGENT.es.md`, `AGENTS.md`, `.cursor/`, `docs/` y `specs/` viven tanto en `staging` como en `main`. Las ramas se mantienen idénticas en contenido y solo se distinguen como ramas de entorno (staging frente a producción).

- Crea la rama desde el `staging` más reciente y abre los pull requests de features contra `staging`.
- El workflow **SDD Gate** ejecuta las mismas comprobaciones de andamiaje, bilingüismo y cuerpo del PR en los pull requests que apuntan a `staging` o a `main`.
- Promover a `main` es un paso aparte, aprobado por una persona, e incluye la misma documentación interna y los mismos artefactos de SDD que están en `staging`.

## Regla bilingüe

El `.md` en inglés es la fuente de verdad. Cada artefacto Markdown de SDD tiene un hermano en español llamado `<nombre>.es.md` en el mismo directorio:

- `docs/constitution.md` / `docs/constitution.es.md`
- `docs/processes/sdd.md` / `docs/processes/sdd.es.md`
- `specs/_templates/{spec,plan,tasks}.md` y los `.es.md` correspondientes
- Cada spec, plan y archivo de tareas actual y futuro bajo `specs/active/` y `specs/archive/`

Si el inglés y el español difieren, prevalece el inglés; después actualiza el espejo en español en el mismo pull request.

**SDD Gate** comprueba la paridad de espejos `.es.md` de cada archivo Markdown bajo `specs/active/**` y `specs/archive/**`.

## Puerta estricta de CI

Workflow: [`.github/workflows/sdd-gate.yml`](../../.github/workflows/sdd-gate.yml). Se ejecuta en los eventos `pull_request` `opened`, `edited`, `synchronize` y `reopened`.

Cuando el pull request apunta a `staging` o a `main`, la puerta:

1. Falla si faltan archivos obligatorios del andamiaje SDD.
2. Falla si algún archivo Markdown bajo `specs/active/` o `specs/archive/` no tiene su par bilingüe.
3. Aprueba la comprobación del cuerpo del PR solo cuando **una** de estas condiciones es verdadera:
   - El cuerpo referencia un `specs/active/<slug>/spec.md` o `specs/archive/<slug>/spec.md` existente, y ese directorio también contiene `spec.es.md`, `plan.md`, `plan.es.md`, `tasks.md` y `tasks.es.md`.
   - El cuerpo contiene una línea de exención válida.

### Formato de exención

```text
SDD-Exempt: <hotfix|chore|docs-only|deps|bootstrap> - <reason>
```

Reglas:

- La categoría es exactamente una de: `hotfix`, `chore`, `docs-only`, `deps`, `bootstrap`.
- Hace falta un motivo después de ` - `.
- Usa una exención solo cuando los artefactos de SDD completo no cambiarían el resultado (hotfix real, chore mecánico, solo documentación, subida de dependencias o el bootstrap inicial de SDD).
- El trabajo de features, los cambios de copy y las correcciones visibles para el usuario necesitan una spec. No están exentos.

El workflow básico **CI** ([`.github/workflows/ci.yml`](../../.github/workflows/ci.yml)) ejecuta lint, typecheck y build en pull requests y pushes a `staging` y `main`. No debe enviar leads a HubSpot.

## Puntos de entrada para agentes

- Constitución: `docs/constitution.md`
- Este proceso: `docs/processes/sdd.md`
- Skill: `.cursor/skills/stdm-sdd/SKILL.md`
- Plantillas: `specs/_templates/`
- Trabajo activo: `specs/active/`
- Trabajo terminado: `specs/archive/`
