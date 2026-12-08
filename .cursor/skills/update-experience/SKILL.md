---
name: update-experience
description: Añade o modifica una experiencia laboral en el portafolio (formato con logros y traducciones ES/EN). Úsala cuando el usuario pida actualizar la sección de experiencia.
---

# Actualizar la sección de Experiencia

## Formato obligatorio de cada experiencia

- **Empresa**
- **Cargo**
- **Fechas** (ej. `2025 - Presente` / `2025 - Present`)
- **Descripción**: enfocada en **logros medibles** (no solo tareas). Estructura recomendada: acción + tecnología + resultado cuantificable (ej. "de +2,000 a <800 líneas").
- **Stack tecnológico**: lista de strings (se muestran con `app-tech-badge`).

## Pasos

1. Abrir `src/app/core/services/language.service.ts`.
2. Añadir la experiencia en `experience.items` **tanto en `es` como en `en`**, en el mismo orden en ambos idiomas.
3. Orden: de la más reciente (primera) a la más antigua (última).
4. Traducir cargo, fechas y descripción al inglés; el nombre de la empresa y el stack se mantienen.
5. La interfaz `Experience` vive en `src/app/core/models/experience.model.ts`; no usar `any`.
6. Verificar con `ng build` y revisar la UI en ES y EN, y en modo claro y oscuro. Los badges del stack usan `--color-primary` automáticamente.

## Reglas

- No hardcodear experiencias en `ExperienceComponent`; solo lee `translations().experience.items`.
- Respetar `.cursor/rules/angular-standards.mdc` y `.cursor/rules/design-system.mdc`.
