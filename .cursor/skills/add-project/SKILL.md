---
name: add-project
description: Añade un nuevo proyecto a la sección de Proyectos del portafolio (datos y traducciones ES/EN). Úsala cuando el usuario pida agregar, registrar o publicar un proyecto en el portafolio.
---

# Añadir un proyecto al portafolio

## Antes de empezar

- Lee `.cursor/rules/angular-standards.mdc` y `.cursor/rules/design-system.mdc`.
- Pide (o infiere) estos datos: título, descripción corta (ES/EN), logros/impacto, stack tecnológico, y enlaces al repositorio y a la demo (si existen).

## Estructura existente

- Componente: `src/app/features/home/components/projects/` (`projects.component.ts|html|scss`), con `id="projects"`. Itera sobre `translations().projects.items` con `@for`.
- Modelo: `src/app/core/models/project.model.ts` (`title`, `description`, `techStack`, `imageUrl?`, `imageAlt?`, `repoUrl?`, `demoUrl?`).
- Datos y textos: `src/app/core/services/language.service.ts` → `projects.items` en `es` y en `en`.

## Pasos

1. **Datos y traducciones**: añadir el proyecto al array `projects.items` **tanto en `es` como en `en`**, en el mismo orden. Título, descripción y stack siguen el modelo `Project`. Los nombres propios y el stack no se traducen; la descripción sí.
2. **Imagen**: si hay captura, añadir `imageUrl` (imagen 3:2, idealmente en `public/`) e `imageAlt` traducido en cada idioma. Si no hay imagen, omitirlos.
3. **URLs**: si existen, rellenar `repoUrl` y/o `demoUrl` (mismos valores en ES y EN). Si no existen, omitirlos: la tarjeta no muestra el enlace.
4. **No tocar el componente** salvo que el modelo cambie: el componente solo lee del servicio. Los badges de tecnología usan `--color-primary` automáticamente (no hay colores por tecnología).
5. **Verificación**: ejecutar `ng build` y revisar la UI en ES y EN, y en modo claro y oscuro.

## Checklist final

- [ ] Proyecto añadido en ES y EN, mismo orden.
- [ ] Sin `*ngIf`/`*ngFor` ni `CommonModule`.
- [ ] Sin textos hardcodeados fuera de `LanguageService`.
- [ ] Estilos con variables `:root` y fuente Inter.
- [ ] Enlaces externos con `target="_blank"` y `rel="noopener noreferrer"`.
