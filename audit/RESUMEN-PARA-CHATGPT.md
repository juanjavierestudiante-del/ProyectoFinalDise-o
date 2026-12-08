# Resumen para ChatGPT · Auditoría Popular Cocina Boliviana

**Ejecución:** `20261208-030445`
**Aplicación:** presentación web académica de una sola página, React 19 + Vite 8 + TypeScript + Tailwind 4 + CSS con tokens.
**Base auditada:** `http://127.0.0.1:5173/`
**Capturas:** 92 JPG en `audit/screenshots/20261208-030445/` (1440, 1024, 768 y 390 px).
**Informe visual:** `audit/index.html` (autocontenido, imágenes Base64, lightbox, navegación interna).
**Informe largo:** `audit/INFORME.md`.

## 1. Estructura actual

- Seis secciones: Carátula, Introducción, Marco Teórico, Análisis y diseño estructurado, Análisis y diseño orientado a objetos, Cierre.
- Parte I: contexto, problemas, objetivos, planificación; modal con texto completo.
- Parte II: Modelo ambiental, Modelo de comportamiento y datos, DFD 0/1/2, DER + diccionario, visor y modal.
- Parte III: 6 pestañas (Casos de uso, Clases, Secuencia, Estados, Actividades, Arquitectura), detalle de clases, visor y modal con tablas.
- 24 diagramas: 12 estructurados + 12 UML. Figuras 3.1–3.12 intactas.
- Datos centralizados en `src/data/`; Markdown en `src/content/`.

## 2. Evaluación general del diseño

Identidad editorial fuerte y coherente: serif display, papel cálido, terracota/dorado, etiquetas mono, numeración 02–06. Navegación clara; la correspondencia académica 3.3–3.6 es correcta. En 1024, 768 y 1440 no hay overflow. La deuda principal es de presentación: tablas Markdown rotas, overflow condicional del DFD a 390, contraste bajo en badges/captions y jerarquía tipográfica mejorable.

## 3. Los 10 problemas más importantes

1. **P1 · Tablas Markdown sin renderizar** (Alta): `scripts/extract_assets.py` inserta líneas en blanco entre filas; GFM no reconoce las tablas. Se ven pipes en Parte I y III. Archivos: `src/content/parte-i.md`, `parte-iii.md`, `DetailModal.tsx`.
2. **P2 · Overflow del DFD 0 a 390 px** (Alta): documento 407 vs viewport 390; `DFD0Diagram.tsx`, `.diagram-feature`. Etiquetas Mesero/Cocinero/Cajero cortadas.
3. **P3 · Contraste insuficiente en diagramas destacados** (Alta): axe serious en badge/caption; ratios 1.70:1 y 2.44:1. Archivos: `Structured.tsx`, `OOP.tsx`, `.diagram-body p`.
4. **P4 · Tabs OOP en 3 filas a 390 px** (Media): 140 px de alto; grupo 3.5 dividido. `Tabs.tsx`, `.tab`.
5. **P5 · Tabs estructuradas apiladas a 390 px** (Media): una por fila; se pierde la metáfora de pestañas. `Structured.tsx`.
6. **P6 · Diagramas inline ilegibles a 390 px** (Media): secuencia/actividades/clases como miniaturas; el zoom está debajo del pliegue.
7. **P7 · Jerarquía tipográfica inconsistente** (Media): `PanelHead` 24–30 px < título de diagrama 30–48 px; modales repiten el título como H2; Parte II aplana H2/H3/H4.
8. **P8 · Modales de detalle sobredimensionados** (Baja): clase 1020 px de ancho, contenido 828 px; título duplicado. `DetailModal.tsx`.
9. **P9 · Navbar de escritorio densa** (Baja): 6 etiquetas largas + marca + CTA; dropdown OOP 268×480 px. `Navbar.tsx`.
10. **P10 · Portada de Parte I plana** (Baja): todos los datos en H3 mayúsculas, sin logo ni jerarquía de portada.

## 4. Las 10 mejoras de mayor impacto

1. **M1** Normalizar tablas Markdown y regenerar Parte I/III (Alta, bajo).
2. **M2** Contener el DFD 0 con `min-width:0` / `max-width:100%` (Alta, bajo).
3. **M3** Corregir contraste de badges/captions sobre paper (Alta, bajo).
4. **M4** Compactar tabs OOP en móvil manteniendo 3.5 junto (Media, medio).
5. **M5** Rediseñar tabs estructuradas en móvil como segmented/accordion (Media, bajo).
6. **M6** Hacer ampliables los diagramas inline con CTA visible (Media, medio).
7. **M7** Unificar jerarquía de paneles y modales (Media, medio).
8. **M8** Ajustar ancho de modales de detalle y quitar título duplicado (Baja, bajo).
9. **M9** Simplificar navbar de escritorio (Baja, medio).
10. **M10** Ampliar pruebas: axe con feature en viewport y overflow con pestaña activa (Alta, bajo).

## 5. Correspondencia académica ↔ pestañas

| Sección | Pestaña | Panel |
|---|---|---|
| 3.3 Modelo de casos de uso | 3.3 · Casos de uso | 3.3 Modelo de casos de uso |
| 3.4 Modelo estructural: diagrama de clases | 3.4 · Clases | 3.4 Modelo estructural: diagrama de clases |
| 3.5 Diagramas de comportamiento | 3.5 · Secuencia | 3.5 · Diagramas de comportamiento → 3.5.1 Diagramas de secuencia |
| 3.5 Diagramas de comportamiento | 3.5 · Estados | 3.5 · Diagramas de comportamiento → 3.5.2 Diagramas de estados |
| 3.5 Diagramas de comportamiento | 3.5 · Actividades | 3.5 · Diagramas de comportamiento → 3.5.3 Diagramas de actividades |
| 3.6 Arquitectura del sistema | 3.6 · Arquitectura | 3.6 Arquitectura del sistema |

La correspondencia es correcta. «Modelo de comportamiento y datos» es una etiqueta de presentación que agrupa DFD + DER; no cambia el contenido académico.

## 6. Resultados de Playwright

- **Capturas:** 92 (1440: 27, 1024: 19, 768: 19, 390: 27).
- **Errores de consola:** 0 en las cuatro resoluciones.
- **Imágenes rotas:** 0.
- **Overflow:** 0 en 1440/1024/768; 21 capturas a 390 px tras activar el DFD. Documento 407 vs viewport 390.
- **Build:** OK; aviso de chunk > 500 kB.
- **check:** 6 secciones, 6 enlaces, overflow false, consola 0, móvil overflow false.
- **test-all:** overflow false, errores [], móvil overflow false.
- **responsive:** sin overflow en 1440, 1360, 1280, 1240, 1024, 768, 560, 390.
- **overflow.mjs:** 390 = 390; no activa la pestaña estructurada.
- **a11y.mjs:** 0 violaciones en home/structured/oop/lightbox; cobertura incompleta.
- **axe complementario:** home 0; OOP con feature visible 1 serious/2 nodos; Casos 2, Clases 3, Secuencia 2; Modelo ambiental 2.

## 7. Rutas de capturas clave

- `audit/screenshots/20261208-030445/1440-home.jpg`
- `audit/screenshots/20261208-030445/390-home.jpg`
- `audit/screenshots/20261208-030445/1440-structured-comportamiento.jpg`
- `audit/screenshots/20261208-030445/390-structured-comportamiento.jpg` (overflow)
- `audit/screenshots/20261208-030445/1440-oop-section-tabs.jpg`
- `audit/screenshots/20261208-030445/390-oop-section-tabs.jpg`
- `audit/screenshots/20261208-030445/1440-parte-iii-tables.jpg` (tablas rotas)
- `audit/screenshots/20261208-030445/390-parte-i-tables.jpg` (tablas rotas)
- `audit/screenshots/20261208-030445/1440-oop-clases.jpg` (contraste)
- `audit/screenshots/20261208-030445/1440-footer.jpg`
- `audit/screenshots/20261208-030445/390-mobile-menu-structured.jpg`

## 8. Archivos involucrados

- Contenido: `src/content/parte-i.md`, `parte-ii.md`, `parte-iii.md`.
- Datos: `src/data/diagrams.ts`, `classes.ts`, `der.ts`, `project.ts`.
- Secciones: `src/components/sections/Structured.tsx`, `OOP.tsx`.
- UI: `src/components/ui/Tabs.tsx`, `DetailModal.tsx`, `DiagramLightbox.tsx`, `DiagramCard.tsx`.
- Layout: `src/components/layout/Navbar.tsx`, `Footer.tsx`.
- Estilos: `src/styles/index.css`, `tokens.css`.
- Extracción: `scripts/extract_assets.py`.
- Pruebas: `scripts/a11y.mjs`, `check-page.mjs`, `test-all.mjs`, `responsive.mjs`, `overflow.mjs`.

## 9. Decisiones que necesitan aprobación

1. **Tablas:** corregir `docx_text()` y regenerar `parte-i.md` / `parte-iii.md` (afecta contenido fuente).
2. **DFD:** aplicar `min-width:0` / `max-width:100%` y validar a 390 (afecta estilos).
3. **Contraste:** cambiar tokens de badge/caption sobre paper (afecta identidad visual).
4. **Tabs móviles:** elegir entre compactar, segmented control o accordion (afecta UX).
5. **Jerarquía:** elevar `PanelHead`, eliminar H2 duplicado en modales y diferenciar H3/H4 (afecta diseño).
6. **Modales:** añadir variante de ancho y quitar título duplicado (afecta `DetailModal`).
7. **Navbar:** acortar etiquetas o agrupar modelos en un mega-menú (afecta navegación).
8. **Portada Parte I:** rediseñar la portada dentro del modal (afecta contenido editorial).
9. **Pruebas:** añadir escaneo axe con feature en viewport y overflow con pestaña activa (afecta scripts).

## 10. Limitaciones

Chrome headless en Linux; cuatro anchos; axe automático; sin lector de pantalla, Safari/Firefox, dispositivos reales, rendimiento ni PDF. Las observaciones visuales están separadas de la coherencia académica.
