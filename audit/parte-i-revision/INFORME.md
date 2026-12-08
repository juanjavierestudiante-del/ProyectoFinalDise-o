# Revisión de la Parte I — Generalidades y marco teórico

**Fecha:** 2026-12-08  
**Documento:** `src/content/parte-i.md`  
**Componentes:** `src/components/sections/Introduction.tsx`, `src/components/ui/DetailModal.tsx`, `src/components/ui/Dialog.tsx`, `src/styles/index.css`  
**Evidencia:** `audit/parte-i-revision/before/` y `audit/parte-i-revision/after/` (40 capturas cada una, cuatro resoluciones).

## 1. Matriz de cumplimiento

| Requisito | Existe | Está desarrollado | Visible en la web | Observación | Estado |
|---|---|---|---|---|---|
| 1. Portada | Sí | Sí | Sí | `ParteICover` usa los datos de `cover`: universidad, facultad, carrera, título, subtítulo, empresa, materia, docente, gestión, sede e integrantes. Se añadió el escudo UMSA existente. | Cumple |
| 2. Tabla de contenido | Sí | Sí | Sí | Antes tenía 11 entradas y omitía 1.6.1, 1.6.2 y 1.7.1–1.7.5. Ahora tiene 17 entradas anidadas y conserva la paginación original de las secciones principales. | Cumple |
| 3. Introducción | Sí | Sí | Sí | Tres párrafos: contexto gastronómico, sistema propuesto y organización del proyecto. | Cumple |
| 4. Antecedentes | Sí | Sí | Sí | Tres párrafos: digitalización de restaurantes, situación de Popular y oportunidad de integración. | Cumple |
| 5. Planteamiento del problema | Sí | Sí | Sí | Tres párrafos: operación manual, ausencia de reservas y consecuencias. | Cumple |
| 6. Árbol de problemas | Sí | Sí | Sí | Texto introductorio, Figura 1 y fuente. La imagen original se muestra en la tarjeta y el diálogo de la sección; el modal conserva el pie de figura. | Cumple |
| 7. Formulación del problema | Sí | Sí | Sí | Pregunta central y tres preguntas de apoyo coherentes con el planteamiento. | Cumple |
| 8. Propósito del estudio | Sí | Sí | Sí | Objetivo general y siete objetivos específicos; ahora se muestran como lista ordenada con marcadores visibles. | Cumple |
| 9. Método, medios e instrumentos | Sí | Sí | Sí | 1.7.1 Justificación, 1.7.2 Alcances y limitaciones, 1.7.3 Metodología y procedimiento, 1.7.4 Técnicas e instrumentos y 1.7.5 Medios y herramientas. | Cumple |
| 10. Planificación de actividades | Sí | Sí | Sí | Tabla 2 con cuatro fases, nueve actividades y fechas; Gantt en la sección y diálogo. No constan prácticas en la fuente. | Cumple parcialmente |

**Nota sobre el orden de 1.7:** la numeración oficial existente es 1.7.1 Justificación, 1.7.2 Alcances, 1.7.3 Metodología, 1.7.4 Técnicas y 1.7.5 Medios. Se conservó esa numeración. El ejemplo del encargo proponía otro orden; no se reordenó para no alterar la estructura oficial.

**Nota sobre planificación:** el documento no menciona prácticas. No se inventaron. Si la asignatura exige prácticas documentadas, el equipo debe aportar esa información.

## 2. Apartados incompletos o ausentes

No hay apartados completamente ausentes. Se corrigieron estas carencias parciales:

1. **Tabla de contenido incompleta:** no incluía los objetivos general/específicos ni los cinco subapartados de 1.7.
2. **Procedimiento de investigación no explícito en el título:** 1.7.3 se llamaba «Metodología de desarrollo»; ahora se llama «Metodología y procedimiento de investigación» y conserva el contenido existente.
3. **Lista de objetivos sin numeración visible:** el Markdown tenía `1.Identificar` sin espacio y el estilo global quitaba el marcador; ahora se renderiza como lista decimal visible.
4. **Tabla 1 cortada a 390 px:** la tabla de cuatro columnas se recortaba en el modal.
5. **Árbol y Gantt reducidos a miniaturas a 390 px:** el diálogo los mostraba a 316 px.
6. **Jerarquía débil:** H2 con peso 400, H4 a 15.2 px y encabezados de tabla a 9 px.

## 3. Correcciones de contenido realizadas

- Se amplió la tabla de contenido a 17 entradas, conservando la numeración oficial y la paginación original de las secciones principales.
- Se añadió la nota: «La referencia numérica corresponde a la paginación del documento original».
- Se renombró 1.7.3 a **Metodología y procedimiento de investigación**.
- Se corrigió el espaciado de los siete objetivos específicos para que se rendericen como lista ordenada.
- No se inventaron integrantes, docentes, fechas, métodos, prácticas ni resultados.
- No se alteró el significado de los objetivos, el problema, los antecedentes ni el alcance.

## 4. Mejoras visuales realizadas

Todas las mejoras de jerarquía se limitaron al modal de Parte I mediante `.parte-i-doc`; las Partes II y III conservan su escala anterior.

| Elemento | Antes | Después |
|---|---|---|
| H2 de Parte I | 36 px / 27.2 px, peso 400 | 36 px / 27.2 px, peso 600 |
| H3 de Parte I | 17.92 px | 19.2 px |
| H4 de Parte I | 15.2 px | 16.8 px |
| Encabezado de tabla | 9 px, color heredado, fondo `paper-2` | 10 px, color `ink`, fondo `paper-3` |
| Tabla 1/2 a 390 px | recortada | scroll interno de 560 px + aviso «Desliza para ver todas las columnas» |
| Árbol/Gantt a 390 px | 316 px | viewport interno de 900 px, altura limitada y aviso |
| Portada | texto + datos | escudo UMSA, título display, metadatos y miembros |
| Objetivos específicos | números sin marcador | lista decimal con marcadores terracota |

El árbol y el Gantt conservan su imagen original y su pie de figura. Los visores tienen `role="region"`, `tabIndex=0` y un aviso para desplazamiento táctil/teclado.

## 5. Capturas antes/después

- **Antes:** `audit/parte-i-revision/before/` — 40 capturas.
- **Después:** `audit/parte-i-revision/after/` — 40 capturas.
- Resoluciones: 1440×900, 1024×768, 768×1024, 390×844.
- Estados: sección, modal/portada, TOC, método, Tabla 1, planificación, Tabla 2, Figura 1, diálogo del árbol y diálogo del Gantt.

Pares recomendados:

- `before/390-parte-i-modal-top.jpg` → `after/390-parte-i-modal-top.jpg`
- `before/390-parte-i-toc.jpg` → `after/390-parte-i-toc.jpg`
- `before/390-parte-i-table.jpg` → `after/390-parte-i-table.jpg`
- `before/390-parte-i-tree-dialog.jpg` → `after/390-parte-i-tree-dialog.jpg`
- `before/390-parte-i-gantt-dialog.jpg` → `after/390-parte-i-gantt-dialog.jpg`
- `before/1440-parte-i-method.jpg` → `after/1440-parte-i-method.jpg`

## 6. Pruebas ejecutadas

| Prueba | Resultado |
|---|---|
| `npm run build` | ✅ OK. Único aviso: chunk > 500 kB. |
| `npm run check` | ✅ 6 secciones, 2 tablas Parte I, 5 Parte III, overflow false, consola []. |
| `node scripts/test-all.mjs` | ✅ overflow false, errores [], móvil sin overflow. |
| `node scripts/a11y.mjs` | ✅ 0 violaciones en home, modal Parte I, structured, feature, 6 tabs OOP, modal de clase y lightbox. |
| `node scripts/responsive.mjs` | ✅ Sin overflow en 1440, 1360, 1280, 1240, 1024, 768, 560 y 390 px. |
| `node scripts/overflow.mjs` | ✅ Sin overflow global en 390/768/1024 con todas las pestañas activadas. |

## 7. Información que requiere confirmación del equipo

1. **Prácticas en la planificación:** no aparecen en la fuente. ¿La asignatura exige prácticas documentadas?
2. **Paginación de subapartados:** la tabla de contenido conserva páginas solo para secciones principales; las páginas de 1.6.1, 1.6.2 y 1.7.1–1.7.5 no están en la fuente.
3. **Orden de 1.7:** se conservó 1.7.1–1.7.5. ¿Se desea reordenar según el ejemplo del encargo (método → medios → procedimiento → justificación → alcances)?
4. **Árbol y Gantt dentro del modal:** actualmente se consultan en la tarjeta/diálogo de la sección; el modal conserva el pie de figura. ¿Se desea incrustarlos también en el documento completo?
5. **Escudos:** se añadió el escudo UMSA existente; no se añadió el logo de Popular en la portada. ¿Se desea el sello del restaurante?
6. **Numeración romana:** se mantiene la numeración oficial 1.1–1.8; el ejemplo usaba «I.» para el capítulo. No se cambió para no romper la numeración existente.
