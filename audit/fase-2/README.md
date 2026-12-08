# Fase 2 — Evidencia antes/después

Esta carpeta conserva la evidencia de la optimización visual y de experiencia de usuario. No sustituye la auditoría anterior de `audit/`; la complementa.

## Estructura

- `before/`: 59 capturas del estado previo, en 1440×900, 1024×768, 768×1024 y 390×844.
- `after/`: 59 capturas del estado posterior, mismas resoluciones y mismos estados.
- `before/metrics.json` y `after/metrics.json`: métricas de overflow, modales, pestañas y viewports de diagramas.
- `keyboard.json`: comprobaciones de foco, teclado, Escape, foco atrapado e inert.
- `capture.mjs`: script reproducible de captura antes/después.
- `keyboard-check.mjs`: script reproducible de navegación por teclado.

## Comparación de métricas principales

| Métrica | Antes | Después |
|---|---|---|
| Tabs OOP a 390 px | 140 px, 3 filas, sin scroll interno | 44.7 px, 1 fila, scroll interno (731 px) |
| Tabs estructuradas a 390 px | 92 px, 2 filas | 44.7 px, 1 fila, scroll interno |
| Diagrama de secuencia a 390 px | 348/348 px, miniatura sin scroll | 348/932 px, viewport interno |
| Diagrama de clases a 390 px | 348/348 px, miniatura sin scroll | 348/952 px, viewport interno |
| Actividades a 390 px | 348/348 px | 348/932 px |
| Estados a 390 px | 348/348 px | 348/752 px |
| Arquitectura a 390 px | 348/348 px | 348/792 px |
| DFD 0 a 390 px | 348/712 px | 348/712 px, con barra de acciones visible |
| Modal de clase a 1440 px | 1020 px de ancho | 760 px de ancho |
| Títulos duplicados en modal de clase | `Persona` × 2 | `Persona` × 1 |
| Dropdown OOP a 1440 px | 268×480 px aprox. | 270×270 px aprox. |
| Overflow global | 0 | 0 |
| Errores de consola | 0 | 0 |

## Capturas clave

### Antes

- `before/390-oop-tabs.jpg` — tres filas de pestañas.
- `before/390-oop-secuencia.jpg` — diagrama como miniatura.
- `before/390-oop-clases.jpg` — diagrama de clases ilegible.
- `before/390-oop-class-detail.jpg` — modal ancho y título duplicado.
- `before/390-parte-i-modal.jpg` — portada plana con H3 en mayúsculas.
- `before/1440-nav-oop.jpg` — navbar densa y dropdown alto.
- `before/390-structured-dfd.jpg` — DFD antes de la contención.

### Después

- `after/390-oop-tabs.jpg` — una fila con scroll interno y aviso.
- `after/390-oop-secuencia.jpg` — viewport interno y barra «Ampliar».
- `after/390-oop-clases.jpg` — clases legibles con scroll interno.
- `after/390-oop-class-detail.jpg` — modal de 760 px y título único.
- `after/390-parte-i-modal.jpg` — portada académica jerarquizada.
- `after/1440-nav-oop.jpg` — navegación compacta y dropdown reducido.
- `after/390-structured-dfd.jpg` — DFD con viewport y acción visible.
- `after/390-oop-lightbox.jpg` — visor móvil con controles bajo el título.

## Validación

Los resultados completos se ejecutaron con:

```bash
npm run build
npm run check
node scripts/test-all.mjs
node scripts/a11y.mjs
node scripts/responsive.mjs
node scripts/overflow.mjs
node scripts/section-shots.mjs
```

El detalle está en el informe final de la conversación. `keyboard.json` confirma foco visible, flechas en tabs, Escape en dropdown/modales/lightbox, foco atrapado y `inert` del fondo con el menú móvil abierto.

## Resultados finales

| Prueba | Resultado |
|---|---|
| `npm run build` | OK; único aviso: chunk > 500 kB. |
| `npm run check` | OK; 6 secciones, 6 enlaces, overflow false, consola [], móvil sin overflow, 2 tablas Parte I, 5 tablas Parte III. |
| `test-all.mjs` | OK; overflow false, errores [], menú móvil y lightbox operativos. |
| `a11y.mjs` | 0 violaciones en home, modal Parte I, structured, feature estructurado, 6 pestañas OOP, modal de clase y lightbox. |
| `a11y-mobile.mjs` | 0 violaciones a 390 px en home, modal Parte I, secuencia, modal de clase y lightbox. |
| `responsive.mjs` | Sin overflow en 1440, 1360, 1280, 1240, 1024, 768, 560 y 390. |
| `overflow.mjs` | Sin overflow global en 390/768/1024 en base, DFD y 6 pestañas; a 390 los diagramas usan scroll interno. |
| `section-shots.mjs` | OK. |
| `keyboard.json` | Flechas en tabs, foco visible, Escape en dropdown/modales/lightbox, foco atrapado, inert del fondo y cierre del menú móvil. |
| `a11y-390.json` | Evidencia del escaneo axe móvil. |
