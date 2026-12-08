# Popular Cocina Boliviana — Presentación ejecutiva

Aplicación web interactiva para presentar el proyecto **Sistema Web de Gestión
de Pedidos y Reservas para el Restaurante Popular Cocina Boliviana** (UMSA,
Carrera de Informática, Análisis y Diseño de Sistemas, 2026).

La presentación combina una dirección editorial gastronómica, un recorrido de
scroll de cinco escenas, diagramas SVG que se dibujan trazo a trazo y un visor
con zoom para los 24 diagramas originales del blog.

## Stack

- React 19 + Vite + TypeScript
- Tailwind CSS 4 + CSS propio con tokens editoriales
- GSAP + ScrollTrigger para scroll y trazos SVG
- Lenis para scroll suave (`requestAnimationFrame` + `lerp`)
- Motion para microinteracciones de pestañas
- Lucide para iconografía
- React Markdown + remark-gfm para el texto académico completo
- Playwright Core + axe-core para verificación visual y accesibilidad

## Comandos

```bash
npm install
npm run dev        # servidor local
npm run build      # build de producción
npm run preview    # previsualizar dist/
npm run assets     # re-extraer contenido, diagramas y fotos
npm run check      # verificación funcional con Chrome
```

La verificación visual asume Chrome en `/usr/bin/google-chrome`. Si tu ruta es
distinta, ajusta `executablePath` en `scripts/check-page.mjs`.

## Configuración

Toda la configuración editable está en `src/config.ts`:

```ts
export const VIDEO_URL = 'https://youtube.com/shorts/UqHOM217ZzI?feature=share'
export const SYSTEM_URL = 'https://popular-vite.onrender.com/'
```

- **Video:** cuando tengas el enlace, pega la URL en `VIDEO_URL`. La tarjeta
  detecta YouTube, Vimeo y MP4 y activa el reproductor sin tocar componentes.
- **Sistema:** `SYSTEM_URL` alimenta el CTA del navbar, la tarjeta de cierre y el
  footer.

## Contenido y assets

| Ruta | Contenido |
|---|---|
| `src/data/project.ts` | Carátula, introducción, objetivos, módulos, stack, actores y requisitos |
| `src/data/diagrams.ts` | 24 diagramas estructurados y UML, con títulos, fuentes y metadatos |
| `src/data/der.ts` | DER y diccionario de datos reconstruidos (marcados como síntesis) |
| `src/data/classes.ts` | Tarjetas de clases, atributos, métodos y estados |
| `src/content/parte-i.md` | Texto completo de la Parte I, generado desde el DOCX |
| `src/content/parte-ii.md` | Referencia a los diagramas estructurados |
| `src/content/parte-iii.md` | Texto completo de la Parte III, generado desde el DOCX |
| `public/diagrams/` | Diagramas originales en PNG |
| `public/food/` | Fotografía del restaurante y platos bolivianos |
| `public/system/` | Captura real del sistema publicado |
| `assets/source/` | DOCX, Draw.io y SVG de trabajo (no se publican en `dist/`) |
| `CREDITS.md` | Atribución de fotos, diagramas y fuentes |

### Reemplazar fotografías

1. Coloca las nuevas fotos en `public/food/` con nombres descriptivos.
2. Actualiza `src/data/media.ts` (ruta, alt, crédito y posición).
3. Si quieres versiones responsive, genera `hero-900.webp`, `hero-1400.webp` y
   `hero.webp` y actualiza el `srcSet`.
4. Añade la atribución en `CREDITS.md`.

La carátula usa `/food/hero.webp`; el recorrido usa chef, salteñas, plato paceño
y la foto principal. El logo de Popular se usa como sello, nunca como héroe.

### Regenerar diagramas

`npm run assets` descarga los DOCX, extrae los PNG, exporta las 12 páginas de
Draw.io a SVG en `assets/source/drawio-svg/`, descarga las fotos y captura el
sistema. Requiere Python 3 con Pillow y el CLI `drawio` (si no está, conserva los
PNG extraídos).

## Accesibilidad y rendimiento

- HTML semántico, landmarks, skip link y foco visible.
- Pestañas con `role="tablist"`, roving tabindex y `aria-controls` solo en la
  pestaña activa.
- Modales y lightbox con foco atrapado, `Escape`, `aria-modal` y fondo `inert`.
- `prefers-reduced-motion`: sin pin de scroll, escenas apiladas y diagramas
  completos.
- 390 / 768 / 1440 px sin overflow horizontal.
- Axe (WCAG 2.0/2.1/2.2 A/AA): sin violaciones en home, estructurado, POO y
  lightbox tras asentar las animaciones.
- Imágenes con dimensiones, `loading="lazy"` y WebP; fuentes self-hosted.

## Estructura

```text
src/
├── components/
│   ├── layout/       Navbar y Footer
│   ├── sections/     Hero, Introduction, Theory, ScrollWorld, Structured, OOP, Closing
│   ├── diagrams/     ContextDiagram, DFD0Diagram, ClassDiagram, SequenceDiagram, ERDiagram
│   └── ui/           Tabs, Dialog, DetailModal, Lightbox, DiagramCard, Reveal
├── content/          Markdown generado desde los DOCX
├── data/             Contenido, diagramas, clases, DER y medios
├── hooks/            Scroll suave, reduced motion, foco, fondo inerte
├── lib/              GSAP y Lenis
└── styles/           Tokens y estilos editoriales
```

## Fuentes

- Blog: <https://proyectosistemapopularcocinaboliviana.blogspot.com/>
- Parte I: <https://docs.google.com/document/d/1F_0d9vJeTP5hx4BlDVXOIq8HXC24SmUi>
- Parte II: <https://docs.google.com/document/d/10L-0RIAVLjqsIOPogtm2K_cbXOv1ZAd6>
- Parte III: <https://docs.google.com/document/d/1tbC2y3xZJadI1UCqhvLU1CJcGQ2zRXGa>
- Draw.io: <https://drive.google.com/file/d/104mxCroqHX5rGqHjc3vWNJdoP-FcZdGB/view>
- Sistema: <https://popular-vite.onrender.com/>

Los diagramas y el texto académico pertenecen al equipo del proyecto. Las
fotografías de terceros se incluyen con atribución en `CREDITS.md`.
