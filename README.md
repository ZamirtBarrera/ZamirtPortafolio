# Zamirt Barrera - Portafolio Profesional

Portafolio personal bilingüe (ES/EN) de **Zamirt Barrera**, Desarrollador Fullstack especializado en Angular y en flujos de desarrollo asistidos por IA. Presenta el perfil, los proyectos y la experiencia profesional en una sola página.

## Tecnologías

- **Angular 21**: componentes standalone, nuevo control flow (`@if`, `@for`, `@switch`) y `ChangeDetectionStrategy.OnPush` en todos los componentes.
- **Signals**: estado con `signal`, `computed` y `effect` (idioma, tema, ScrollSpy, acordeón, typewriter), sin librerías de estado.
- **CSS puro (SCSS)**: sin Tailwind ni librerías de UI. Sistema de diseño con variables CSS, modo claro/oscuro, tipografía fluida con `clamp()` y animaciones que respetan `prefers-reduced-motion`.
- **Vitest**: pruebas unitarias con `ng test`.
- **i18n propio**: `LanguageService` con todos los textos en español e inglés.
- **Accesibilidad**: HTML semántico, `aria-*` traducidos, foco visible y navegación por teclado.

## Logros del Proyecto Actual

**SoftPymes (2025 - Presente)**: migración de un ERP contable colombiano de AngularJS a Angular 20 (componentes standalone, Signals, control flow nuevo), en los módulos de Estructuración y Tesorería. Las cifras salen de una auditoría de solo lectura del repositorio (código y `git log`).

| Métrica | Valor |
| --- | --- |
| Vistas migradas | 50 (40 de Estructuración y 10 de Tesorería) |
| Componentes Angular | ~129 |
| Líneas de código (TS + HTML + SCSS) | ~170 K en Angular, frente a ~69 K del sistema original equivalente |
| Servicios, helpers y facades | 77 servicios y 86 helpers o facades |
| Recursos REST consumidos | ~113, sin cambiar ningún contrato de API (paridad 1:1) |
| Commits propios | 236 |

- **Arquitectura modular por documento:** PayloadBuilder, DocumentLoader, validadores puros y facades. En Préstamos, el componente principal quedó en 186 líneas con 4 subcomponentes y 4 facades.
- **Estado con Signals:** 519 `signal()` y 483 `computed()`, con solo 3 `effect()` para evitar bucles de detección de cambios (NG0103).
- **Bugs críticos resueltos:** bucles NG0103 causados por referencias inestables en comboboxes, bloqueos CORS por cabeceras personalizadas en el preflight, desfases de fecha por UTC y errores de integridad de datos validados desde el front.
- **Pendiente:** 6 vistas de pago de impuestos de Tesorería aún no están migradas.

## Sistema de Skills para IA

El ERP de SoftPymes guarda en `.cursor/` las reglas y skills que mantienen la migración consistente entre vistas: paridad 1:1 con la API, Signals y formularios, ciclo de vida de documentos, estándares de UI y auditorías de solo lectura. Eso estandariza la refactorización y reduce errores de integración.

Este portafolio usa el mismo enfoque, y aquí sí se puede revisar:

- Reglas en `.cursor/rules/`: `angular-standards.mdc` y `design-system.mdc`.
- Skills en `.cursor/skills/`: `add-project` y `update-experience`.

## Desarrollo local

Requisitos: [Node.js](https://nodejs.org/) 20 o superior y npm.

```bash
npm install
npm start
```

La aplicación queda disponible en `http://localhost:4200/` y se recarga al guardar cambios.

| Comando | Descripción |
| --- | --- |
| `npm start` | Servidor de desarrollo |
| `npm test` | Pruebas unitarias con Vitest |
| `npm run build:prod` | Build de producción en `dist/zamirt-portfolio/browser` |
| `npm run deploy` | Build de producción y despliegue con Vercel CLI |

## Contenido que debes aportar

- **CV**: copia tu PDF a `public/CV_Zamirt_Barrera.pdf` (ese nombre exacto). El botón «Descargar CV» ya apunta a él.
- **Imagen para compartir (Open Graph)**: crea una imagen de 1200x630 px en formato PNG o JPG, guárdala en `public/` (por ejemplo `public/og-image.png`) y actualiza las etiquetas `og:image` y `twitter:image` de `src/index.html` con su URL absoluta (`https://TU-DOMINIO/og-image.png`). Hoy usan una imagen provisional.

## Despliegue

El proyecto está configurado para desplegarse en [Vercel](https://vercel.com/):

- `vercel.json` reescribe todas las rutas a `index.html` (SPA).
- Directorio de salida: `dist/zamirt-portfolio/browser`.

**Con GitHub (recomendado):** sube el repositorio, impórtalo en Vercel y cada `push` a la rama principal se despliega automáticamente.

**Con la CLI:**

```bash
npm install -g vercel
vercel login
npm run deploy
```

## Créditos

Diseño y desarrollo por **Zamirt Barrera**.

- GitHub: [github.com/ZamirtBarrera](https://github.com/ZamirtBarrera)
- LinkedIn: [linkedin.com/in/zamirtbarrera](https://linkedin.com/in/zamirtbarrera)
- Email: [barrerazamirt@gmail.com](mailto:barrerazamirt@gmail.com)
