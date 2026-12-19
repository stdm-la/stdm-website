> Espejo en español de plan.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés.

# Plan: <título>

- **Slug:** `<slug>`
- **Spec:** `spec.md`
- **Versión en inglés:** `plan.md`

El inglés es la fuente de verdad. Mantén este espejo sincronizado en el mismo pull request.

## Enfoque

Cómo se cumplirán los requisitos de la spec. Señala las restricciones de bilingüismo, Safari, HubSpot y accesibilidad que afecten el diseño.

## Archivos

| Ruta | Cambio |
| --- | --- |
|  |  |

## Riesgos

- 

## Verificación

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

No envíes el formulario de contacto de HubSpot durante la verificación automatizada ni informal.

## Despliegue

Los pull requests de features apuntan a `staging`. Las promociones y los hotfixes pueden apuntar a `main`. `staging` y `main` se mantienen idénticas en contenido, incluida la documentación interna y `specs/`. Las personas revisan y fusionan.
