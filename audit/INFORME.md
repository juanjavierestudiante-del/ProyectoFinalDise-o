# Auditoría integral · Popular Cocina Boliviana

**Ejecución:** `20261208-030445` · **Base:** `http://127.0.0.1:5173/`
**Capturas:** 92 en `audit/screenshots/20261208-030445/`

## 1. Estado general

La presentación es visualmente sólida y académicamente coherente. La identidad editorial (serif display, papel cálido, terracota y dorado) se mantiene en las cuatro resoluciones. No hay errores de consola ni imágenes rotas. Los problemas detectados son de presentación: tablas Markdown que no renderizan, un overflow condicional del DFD a 390 px, contraste insuficiente en diagramas destacados y una jerarquía tipográfica mejorable en paneles y modales.

**Fortalezas:** 24 diagramas preservados; seis secciones claras; navegación con prefijos académicos 3.3–3.6; estados vacío/carga/error y modales con foco; `prefers-reduced-motion`; sin overflow a 1024, 768 y 1440.

## 2. Arquitectura de la aplicación

- **Frontend:** React 19, Vite 8, TypeScript, Tailwind CSS 4 y CSS propio con tokens.
- **Movimiento:** GSAP + ScrollTrigger, Lenis, Motion.
- **Contenido:** `src/data/project.ts`, `diagrams.ts`, `classes.ts`, `der.ts`, `media.ts`; Markdown en `src/content/`.
- **Secciones:** `Hero`, `Introduction`, `Theory`, `ScrollWorld`, `Structured`, `OOP`, `Closing`.
- **Pruebas:** Playwright Core + axe-core; scripts `check-page`, `test-all`, `a11y`, `responsive`, `overflow`, `section-shots`.

## 3. Correspondencia entre secciones académicas, pestañas y paneles

| Sección académica | Pestaña | Título dentro del panel |
|---|---|---|
| 3.3 Modelo de casos de uso | 3.3 · Casos de uso | 3.3 Modelo de casos de uso |
| 3.4 Modelo estructural: diagrama de clases | 3.4 · Clases | 3.4 Modelo estructural: diagrama de clases |
| 3.5 Diagramas de comportamiento | 3.5 · Secuencia | 3.5 · Diagramas de comportamiento → 3.5.1 Diagramas de secuencia |
| 3.5 Diagramas de comportamiento | 3.5 · Estados | 3.5 · Diagramas de comportamiento → 3.5.2 Diagramas de estados |
| 3.5 Diagramas de comportamiento | 3.5 · Actividades | 3.5 · Diagramas de comportamiento → 3.5.3 Diagramas de actividades |
| 3.6 Arquitectura del sistema | 3.6 · Arquitectura | 3.6 Arquitectura del sistema |

## 4. Evaluación de coherencia académica

La correspondencia es correcta. Las pestañas usan etiquetas cortas y los paneles llevan el título completo; la agrupación 3.5 se refuerza con el prefijo repetido y la línea padre. No se detectan diagramas fuera de sección ni cambios conceptuales. «Modelo de comportamiento y datos» es una etiqueta de presentación que agrupa DFD + DER; el texto académico mantiene sus modelos separados.

El único problema que afecta la lectura académica es el renderizado de tablas (P1): las tablas 3.2–3.4 de Parte III y las tablas 1–2 de Parte I se ven como texto con pipes. Es un fallo de formato, no de contenido.

## 5. Evaluación visual

**Escala y color.** La identidad es consistente. En 1440 px, H1 y H2 miden 100.8 px; en 390 px, H1 mide 37.6 px y H2 49.6 px. La jerarquía se apoya en posición y contraste, no solo en tamaño. Es una decisión editorial válida, pero conviene saber que el H2 de sección puede superar al H1 del hero en móvil.

**Paneles OOP.** El `PanelHead` (24–30 px) es menor que el título del diagrama destacado (30–48 px); la sección se lee como subtítulo de su propio diagrama. Conviene elevar el panel o reducir el título del feature.

**Modales.** El título de cabecera se repite como primer H2. En Parte II, H2/H3/H4 tienen pesos próximos (16.3/16.3/14.4 px) y la jerarquía se aplana. En Parte I, la portada usa H3 en mayúsculas para todos los datos.

**Legibilidad móvil.** Los diagramas de secuencia, actividades y clases se reducen a miniaturas; el visor con zoom existe, pero el CTA queda debajo del pliegue. Las pestañas OOP ocupan 140 px (3 filas) a 390 px; las estructuradas se apilan una por fila.

## 6. Problemas funcionales

| ID | Problema | Severidad | Resoluciones | Componente |
|---|---|---|---|---|
| P1 | Tablas Markdown sin renderizar | Alta | 1440, 1024, 768, 390 | `src/content/parte-i.md`, `src/content/parte-iii.md`, `scripts/extract_assets.py`, `src/components/ui/DetailModal.tsx` |
| P2 | Desbordamiento horizontal del DFD Nivel 0 a 390 px | Alta | 390 | `src/components/diagrams/DFD0Diagram.tsx`, `src/components/sections/Structured.tsx`, `src/styles/index.css (.diagram-feature, .diagram-stage)` |
| P3 | Contraste insuficiente en badges y captions de los paneles OOP | Alta | 1440, 1024, 768, 390 | `src/components/sections/OOP.tsx`, `src/styles/index.css (.diagram-body p, .badge-gold, .section-dark .diagram-body p)` |
| P4 | Barra de pestañas OOP en tres filas a 390 px | Media | 390 | `src/components/ui/Tabs.tsx`, `src/styles/index.css (.tab)`, `src/data/diagrams.ts` |
| P5 | Pestañas estructuradas apiladas a 390 px | Media | 390 | `src/components/sections/Structured.tsx`, `src/data/diagrams.ts` |
| P6 | Diagramas inline ilegibles a 390 px | Media | 390 | `src/components/sections/OOP.tsx`, `src/components/sections/Structured.tsx`, `public/diagrams/poo/*.png`, `public/diagrams/estructurado/*.png` |
| P7 | Jerarquía tipográfica inconsistente en paneles y modales | Media | 1440, 1024, 768, 390 | `src/components/sections/OOP.tsx (PanelHead)`, `src/content/parte-ii.md`, `src/content/parte-iii.md`, `src/styles/index.css (.prose)` |
| P8 | Modales de detalle sobredimensionados y con título duplicado | Baja | 1440, 390 | `src/components/ui/DetailModal.tsx`, `src/components/sections/OOP.tsx` |
| P9 | Navbar de escritorio densa y dropdown alto | Baja | 1440 | `src/components/layout/Navbar.tsx`, `src/styles/index.css (.nav-links, .nav-menu)` |
| P10 | Portada de Parte I plana en el modal | Baja | 1440, 390 | `src/content/parte-i.md`, `src/components/ui/DetailModal.tsx` |

**P1 — Tablas Markdown.** `scripts/extract_assets.py` (`docx_text`) une las filas con `\n\n`; GFM exige el separador inmediatamente después de la cabecera. Evidencia: `audit/screenshots/20261208-030445/1440-parte-iii-tables.jpg` y `390-parte-i-tables.jpg`.

**P3 — Contraste.** Axe detecta `color-contrast` serious en `.diagram-body > .badge-gold.badge` y `.mt-3` de los paneles OOP. Ratios: badge 1.70:1; caption OOP 2.44:1; párrafo extra de Clases 2.44:1. El test `scripts/a11y.mjs` anterior pasaba porque no desplazaba el feature al viewport. La sección estructurada pasa al asentar el reveal (badge 5.63:1, caption 5.05:1).

**P7–P10 — Presentación.** P7: el `PanelHead` (24–30 px) queda por debajo del título del diagrama (30–48 px) y las modales repiten el título como H2. P8: el modal de clase mide 1020 px con 828 px de contenido. P9: la navbar de escritorio concentra seis etiquetas largas y el dropdown OOP mide 268×480 px. P10: la portada de Parte I usa H3 en mayúsculas para todos los datos, sin jerarquía de portada.

## 7. Problemas responsive

**P2 — DFD 0 a 390 px.** `document.scrollWidth` = 407 vs viewport 390 (Δ 17). `.diagram-feature` mide 387 px; el SVG se recorta y las etiquetas Mesero/Cocinero/Cajero quedan cortadas. El overflow persiste al cambiar de sección. Evidencia: `390-structured-comportamiento.jpg`, `390-structured-dfd-grid.jpg`, `390-structured-dictionary.jpg`.

**P4 — Tabs OOP a 390 px.** 140 px de alto, 3 filas; el grupo 3.5 se reparte entre la segunda y la tercera.

**P5 — Tabs estructuradas a 390 px.** Cada pestaña ocupa una fila; la segunda parece un bloque aparte.

**P6 — Diagramas inline a 390 px.** Secuencia, actividades y clases ilegibles sin zoom.

## 8. Mejoras propuestas por prioridad

| ID | Mejora | Prioridad | Esfuerzo | Resuelve |
|---|---|---|---|---|
| M1 | Normalizar las tablas Markdown y regenerar Parte I/III | Alta | Bajo | P1 |
| M2 | Contener el DFD 0 a 390 px | Alta | Bajo | P2 |
| M3 | Corregir contraste de badges y captions sobre paper | Alta | Bajo | P3 |
| M4 | Compactar las pestañas OOP en móvil | Media | Medio | P4 |
| M5 | Rediseñar las pestañas estructuradas en móvil | Media | Bajo | P5 |
| M6 | Hacer ampliables los diagramas inline en móvil | Media | Medio | P6 |
| M7 | Unificar la jerarquía de paneles y modales | Media | Medio | P7 |
| M8 | Ajustar el tamaño de los modales de detalle | Baja | Bajo | P8 |
| M9 | Simplificar la navbar de escritorio | Baja | Medio | P9 |
| M10 | Ampliar la cobertura de pruebas de accesibilidad y overflow | Alta | Bajo | P2, P3 |

## 9. Resultados reales de las pruebas

- `npm run build`: OK; aviso de chunk > 500 kB.
- `npm run check`: OK; 6 secciones, 6 enlaces, overflow=False, consola=[], móvil overflow=False.
- `scripts/test-all.mjs`: OK; overflow=False, errores=[], móvil overflow=False.
- `scripts/a11y.mjs`: 0 violaciones en home, structured, oop y lightbox; cobertura incompleta.
- `scripts/responsive.mjs`: sin overflow en 1440, 1360, 1280, 1240, 1024, 768, 560, 390 px.
- `scripts/overflow.mjs`: 390 = 390; no activa la pestaña estructurada.
- `scripts/section-shots.mjs`: OK.
- Auditoría Playwright: 92 capturas, 0 errores de consola, 0 imágenes rotas, 21 capturas con overflow.

## 10. Limitaciones de la auditoría

- Solo Chrome headless en Linux; no Safari, Firefox ni dispositivos reales.
- Cuatro anchos; no 320 px, tablets horizontales ni zoom del navegador.
- Axe automático; sin lector de pantalla ni prueba manual de teclado.
- Animaciones desactivadas; GSAP puede variar el estado de algunos elementos.
- Sin métricas de rendimiento (LCP, CLS, INP) ni prueba del sistema en Render.
- La revisión académica valida correspondencia y representación, no la corrección conceptual de los diagramas.
- El scroll-world de cinco escenas no se auditó escena por escena.
- No se probó PDF/impresión.

**Capturas originales:** `audit/screenshots/20261208-030445/`

**Informe visual autocontenido:** `audit/index.html`
