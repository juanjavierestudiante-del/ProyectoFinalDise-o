#!/usr/bin/env python3
"""Build the self-contained audit report from Playwright captures."""
from __future__ import annotations

import base64
import html
import json
import os
import re
from datetime import datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIT = os.path.join(ROOT, "audit")
DATA = os.path.join(AUDIT, "data")
SHOTS_ROOT = os.path.join(AUDIT, "screenshots")

with open(os.path.join(DATA, "captures.json"), encoding="utf-8") as fh:
    CAPTURE_DATA = json.load(fh)
with open(os.path.join(DATA, "a11y-extra.json"), encoding="utf-8") as fh:
    A11Y = json.load(fh)
with open(os.path.join(DATA, "results", "check.json"), encoding="utf-8") as fh:
    raw_check = fh.read()
CHECK = json.loads(raw_check[raw_check.find("{"):])
TEST_ALL = json.load(open(os.path.join(DATA, "results", "test-all.json"), encoding="utf-8"))
RESPONSIVE = json.load(open(os.path.join(DATA, "results", "responsive.json"), encoding="utf-8"))
OVERFLOW = json.load(open(os.path.join(DATA, "results", "overflow.json"), encoding="utf-8"))
EXISTING_A11Y = json.load(open(os.path.join(DATA, "results", "a11y.json"), encoding="utf-8"))

RUN = CAPTURE_DATA["run"]
SHOTS_DIR = os.path.join(SHOTS_ROOT, RUN)
CAPS = {c["id"]: c for c in CAPTURE_DATA["captures"]}
WIDTHS = [1440, 1024, 768, 390]
ERRORS = CAPTURE_DATA["consoleErrors"]

PROBLEMS = [
    {
        "id": "P1",
        "title": "Tablas Markdown sin renderizar",
        "severity": "Alta",
        "res": "1440, 1024, 768, 390",
        "components": [
            "src/content/parte-i.md",
            "src/content/parte-iii.md",
            "scripts/extract_assets.py",
            "src/components/ui/DetailModal.tsx",
        ],
        "evidence": [
            "1440-parte-i-tables",
            "390-parte-i-tables",
            "1440-parte-iii-tables",
            "390-parte-iii-tables",
        ],
        "detail": (
            "Las tablas se generan con una línea en blanco entre la cabecera, el separador "
            "y cada fila. GFM exige que el separador siga inmediatamente a la cabecera; "
            "remark-gfm no reconoce la tabla y muestra los pipes como texto plano. "
            "Afecta la Tabla 1 y la Tabla 2 de la Parte I y las tablas 3.2–3.4 de la Parte III."
        ),
        "recommendation": (
            "Unir las filas de cada tabla con saltos simples en `docx_text()` o postprocesar "
            "los .md; añadir una prueba que verifique la presencia de `<table>` dentro del modal."
        ),
    },
    {
        "id": "P2",
        "title": "Desbordamiento horizontal del DFD Nivel 0 a 390 px",
        "severity": "Alta",
        "res": "390",
        "components": [
            "src/components/diagrams/DFD0Diagram.tsx",
            "src/components/sections/Structured.tsx",
            "src/styles/index.css (.diagram-feature, .diagram-stage)",
        ],
        "evidence": [
            "390-structured-comportamiento",
            "390-structured-dfd-grid",
            "390-structured-dictionary",
        ],
        "detail": (
            "Al activar «Modelo de comportamiento y datos» a 390 px, document.scrollWidth pasa "
            "de 390 a 407 px (Δ 17 px). El bloque .diagram-feature mide 387 px y el SVG del DFD "
            "se recorta: las etiquetas Mesero, Cocinero y Cajero quedan cortadas. El overflow "
            "persiste al navegar a otras secciones porque la sección estructurada sigue montada."
        ),
        "recommendation": (
            "Añadir min-width: 0 al grid item (.diagram-feature) y max-width: 100% al SVG; "
            "verificar con una prueba que active la pestaña antes de medir."
        ),
    },
    {
        "id": "P3",
        "title": "Contraste insuficiente en badges y captions de los paneles OOP",
        "severity": "Alta",
        "res": "1440, 1024, 768, 390",
        "components": [
            "src/components/sections/OOP.tsx",
            "src/styles/index.css (.diagram-body p, .badge-gold, .section-dark .diagram-body p)",
        ],
        "evidence": [
            "1440-structured-ambiental",
            "1440-structured-comportamiento",
            "1440-oop-casos",
            "1440-oop-clases",
            "1440-oop-secuencia",
            "390-oop-casos",
        ],
        "detail": (
            "Axe detecta color-contrast serious en .diagram-body > .badge-gold.badge y en el "
            "caption .mt-3 de los paneles OOP con diagrama destacado. Ratios medidos: badge "
            "1.70:1; caption OOP 2.44:1; párrafo extra de Clases 2.44:1. El fondo de "
            ".diagram-feature es --paper y los textos usan colores pensados para fondo oscuro. "
            "La sección estructurada pasa cuando la animación de reveal termina (badge 5.63:1, "
            "caption 5.05:1)."
        ),
        "recommendation": (
            "Usar --muted y --gold-ink sobre paper en .section-dark .diagram-feature, y añadir "
            "un escaneo axe que espere el reveal y desplace el diagrama al viewport."
        ),
    },
    {
        "id": "P4",
        "title": "Barra de pestañas OOP en tres filas a 390 px",
        "severity": "Media",
        "res": "390",
        "components": [
            "src/components/ui/Tabs.tsx",
            "src/styles/index.css (.tab)",
            "src/data/diagrams.ts",
        ],
        "evidence": ["390-oop-section-tabs"],
        "detail": (
            "La barra mide 140 px de alto (3 filas) y el grupo 3.5 se reparte entre la segunda "
            "y la tercera fila. Es usable, pero consume espacio y debilita la agrupación visual "
            "de los tres diagramas de comportamiento."
        ),
        "recommendation": (
            "Reducir padding horizontal o usar un selector/accordion en móvil; mantener juntos "
            "los tres submodelos 3.5."
        ),
    },
    {
        "id": "P5",
        "title": "Pestañas estructuradas apiladas a 390 px",
        "severity": "Media",
        "res": "390",
        "components": [
            "src/components/sections/Structured.tsx",
            "src/data/diagrams.ts",
        ],
        "evidence": ["390-structured-ambiental", "390-structured-comportamiento"],
        "detail": (
            "«Modelo ambiental (contexto)» y «Modelo de comportamiento y datos» ocupan una fila "
            "cada uno; el subrayado activo queda bajo la primera y la segunda parece un bloque "
            "aparte. La metáfora de pestañas se pierde en móvil."
        ),
        "recommendation": (
            "Acortar etiquetas en móvil o convertir el tablist en un segmented control o "
            "accordion, manteniendo el nombre completo en el panel."
        ),
    },
    {
        "id": "P6",
        "title": "Diagramas inline ilegibles a 390 px",
        "severity": "Media",
        "res": "390",
        "components": [
            "src/components/sections/OOP.tsx",
            "src/components/sections/Structured.tsx",
            "public/diagrams/poo/*.png",
            "public/diagrams/estructurado/*.png",
        ],
        "evidence": [
            "390-oop-secuencia",
            "390-oop-actividades",
            "390-oop-clases",
            "390-structured-comportamiento",
        ],
        "detail": (
            "Los diagramas de secuencia, actividades y clases se reducen para caber en 350 px; "
            "las etiquetas internas quedan por debajo de 6–7 px y no se leen. El visor con zoom "
            "existe, pero el CTA queda debajo del pliegue en varias tarjetas."
        ),
        "recommendation": (
            "Mostrar una miniatura con overlay «Ampliar» o permitir pan horizontal; llevar el "
            "CTA de zoom junto a la imagen."
        ),
    },
    {
        "id": "P7",
        "title": "Jerarquía tipográfica inconsistente en paneles y modales",
        "severity": "Media",
        "res": "1440, 1024, 768, 390",
        "components": [
            "src/components/sections/OOP.tsx (PanelHead)",
            "src/content/parte-ii.md",
            "src/content/parte-iii.md",
            "src/styles/index.css (.prose)",
        ],
        "evidence": [
            "1440-oop-clases",
            "1440-parte-ii-modal",
            "390-parte-ii-modal",
            "1440-parte-iii-modal",
        ],
        "detail": (
            "En OOP, el título académico del panel (PanelHead, 24–30 px) es menor que el título "
            "del diagrama destacado (30–48 px). En las modales, el título de la cabecera se "
            "repite como primer H2; en Parte II, H2/H3/H4 tienen pesos muy próximos y la "
            "jerarquía se aplana."
        ),
        "recommendation": (
            "Igualar o elevar PanelHead por encima del título del diagrama; eliminar el H2 "
            "duplicado en modales; diferenciar H2/H3/H4 con tamaño y espacio."
        ),
    },
    {
        "id": "P8",
        "title": "Modales de detalle sobredimensionados y con título duplicado",
        "severity": "Baja",
        "res": "1440, 390",
        "components": [
            "src/components/ui/DetailModal.tsx",
            "src/components/sections/OOP.tsx",
        ],
        "evidence": ["1440-oop-class-detail", "390-diagram-detail"],
        "detail": (
            "El modal de clase mide 1020 px de ancho y el contenido útil 828 px; queda mucho "
            "espacio vacío. El título «Persona» aparece en la cabecera y otra vez como H2."
        ),
        "recommendation": (
            "Añadir una variante de ancho (max-w-3xl) para clases/detalles y pasar el título "
            "solo a la cabecera."
        ),
    },
    {
        "id": "P9",
        "title": "Navbar de escritorio densa y dropdown alto",
        "severity": "Baja",
        "res": "1440",
        "components": [
            "src/components/layout/Navbar.tsx",
            "src/styles/index.css (.nav-links, .nav-menu)",
        ],
        "evidence": ["1440-home", "1440-nav-oop", "1440-nav-structured"],
        "detail": (
            "Seis etiquetas largas + marca + CTA en una sola fila; el dropdown OOP mide "
            "268×480 px y se superpone al hero. Es legible, pero la densidad es alta."
        ),
        "recommendation": (
            "Acortar etiquetas de navegación y dejar el nombre completo en el preview; o "
            "agrupar los dos modelos en un mega-menú."
        ),
    },
    {
        "id": "P10",
        "title": "Portada de Parte I plana en el modal",
        "severity": "Baja",
        "res": "1440, 390",
        "components": ["src/content/parte-i.md", "src/components/ui/DetailModal.tsx"],
        "evidence": ["1440-parte-i-modal", "390-parte-i-modal"],
        "detail": (
            "Universidad, facultad, carrera, proyecto, empresa, materia y estudiantes usan el "
            "mismo H3 en mayúsculas; no hay una portada jerarquizada ni logo."
        ),
        "recommendation": (
            "Usar un bloque de portada con título display, metadatos en grid y logo; reservar "
            "H3 para secciones."
        ),
    },
]

IMPROVEMENTS = [
    ("M1", "Normalizar las tablas Markdown y regenerar Parte I/III", "Alta", "Bajo", "P1",
     "Elimina el fallo más visible del contenido académico dentro de los modales."),
    ("M2", "Contener el DFD 0 a 390 px", "Alta", "Bajo", "P2",
     "Elimina el overflow horizontal y el recorte de etiquetas en la vista estructurada."),
    ("M3", "Corregir contraste de badges y captions sobre paper", "Alta", "Bajo", "P3",
     "Resuelve una violación axe serious en todos los diagramas destacados."),
    ("M4", "Compactar las pestañas OOP en móvil", "Media", "Medio", "P4",
     "Reduce la altura de 140 px y mantiene visible el grupo 3.5."),
    ("M5", "Rediseñar las pestañas estructuradas en móvil", "Media", "Bajo", "P5",
     "Recupera la metáfora de pestañas y evita que parezcan bloques independientes."),
    ("M6", "Hacer ampliables los diagramas inline en móvil", "Media", "Medio", "P6",
     "Mejora la legibilidad de secuencia, actividades y clases sin agrandar la tarjeta."),
    ("M7", "Unificar la jerarquía de paneles y modales", "Media", "Medio", "P7",
     "Evita títulos duplicados y alinea el peso visual con la estructura académica."),
    ("M8", "Ajustar el tamaño de los modales de detalle", "Baja", "Bajo", "P8",
     "Reduce el espacio vacío y la repetición de títulos."),
    ("M9", "Simplificar la navbar de escritorio", "Baja", "Medio", "P9",
     "Baja la densidad y reduce la superposición del dropdown con el hero."),
    ("M10", "Ampliar la cobertura de pruebas de accesibilidad y overflow", "Alta", "Bajo", "P2, P3",
     "El test actual no activa la pestaña estructurada ni desplaza el feature al viewport."),
]

NOTES = {
    "home": {
        1440: ["Navbar completa con 6 enlaces y CTA; H1 a 100.8 px. La densidad de etiquetas es alta, pero no hay solapamiento.", "El hero mantiene contraste alto y los metadatos en 4 columnas."],
        1024: ["La navbar colapsa a hamburguesa; el hero conserva la jerarquía y los metadatos pasan a 2 columnas."],
        768: ["Hero y metadatos se apilan sin desbordamiento; el bloque institucional sigue legible."],
        390: ["H1 a 37.6 px; los metadatos pasan a 2 columnas y los integrantes a varias filas.", "El botón de menú y el logo caben sin solaparse."],
    },
    "intro": {
        1440: ["Titular editorial de 100.8 px; el bloque de problemas y el botón «Leer Parte I» quedan bien jerarquizados."],
        390: ["El titular ocupa 4 líneas sin cortes; el cuerpo y el botón conservan legibilidad."],
    },
    "theory": {
        1440: ["Bloques «Qué diseñamos / Con qué diseñamos / Stack / Arquitectura» separados por reglas y tarjetas."],
        390: ["El encabezado y el primer bloque se apilan; los tags de herramientas y el resumen de módulos se ajustan."],
    },
    "structured-ambiental": {
        1440: ["Dos tarjetas lado a lado; la declaración de propósitos domina el bloque izquierdo.", "El badge «Síntesis del equipo» y la nota de reconstrucción son visibles."],
        390: ["Las dos tarjetas se apilan; cada pestaña estructurada ocupa una fila completa."],
    },
    "structured-comportamiento": {
        1440: ["DFD 0 a la izquierda y caption a la derecha; el diagrama completo cabe en la tarjeta."],
        390: ["El DFD 0 se recorta en el borde derecho: Mesero, Cocinero y Cajero quedan cortados.", "El documento mide 407 px frente a un viewport de 390 px."],
    },
    "structured-dfd-grid": {
        1440: ["Grid de dos columnas con las tarjetas DFD Nivel 1 y Nivel 2; badges «Proceso 1.0–4.0» legibles."],
        390: ["Las tarjetas se apilan; el overflow del DFD 0 superior sigue afectando al documento."],
    },
    "structured-dictionary": {
        1440: ["ER y diccionario lado a lado; el buscador y la tabla de entidades son legibles."],
        390: ["El título del bloque y el badge «Síntesis» se recortan por el overflow global de 17 px."],
    },
    "parte-ii-modal": {
        1440: ["El título de la modal se repite como primer H2; «Modelo ambiental» y «Modelo de comportamiento» tienen el mismo peso que el título del documento.", "H3 y H4 quedan muy próximos en tamaño."],
        390: ["La portada del documento se ve ordenada, pero la jerarquía H2/H3/H4 sigue siendo plana."],
    },
    "oop-section-tabs": {
        1440: ["Seis pestañas en una fila; los prefijos 3.3/3.4/3.5/3.6 y el grupo 3.5 son claros."],
        1024: ["Las seis pestañas caben en una fila."],
        768: ["Las pestañas ocupan dos filas; el grupo 3.5 queda casi completo en la primera."],
        390: ["Tres filas y 140 px de alto; el grupo 3.5 se reparte entre la segunda y la tercera fila."],
    },
    "oop-casos": {
        1440: ["Diagrama de casos de uso grande y legible; el panel derecho usa texto claro sobre paper y el contraste es bajo."],
        390: ["El diagrama se reduce para caber; las etiquetas internas son pequeñas y el badge/caption pierden contraste."],
    },
    "oop-clases": {
        1440: ["Diagrama de clases completo; el panel derecho incluye caption y nota de las 16 clases con bajo contraste."],
        390: ["El diagrama se reduce; las clases y atributos internos no se leen sin el visor."],
    },
    "oop-secuencia": {
        1440: ["Diagrama de secuencia con carriles y mensajes; el panel derecho tiene badge y caption de bajo contraste."],
        390: ["El diagrama es una miniatura: los mensajes no se leen; el CTA «Ver original» queda debajo del pliegue."],
    },
    "oop-estados": {
        1440: ["Tres tarjetas de ciclo de vida y tres diagramas; los estados y transiciones se leen bien."],
        390: ["Las tarjetas se apilan y los chips de estado son legibles."],
    },
    "oop-actividades": {
        1440: ["Parte A/B en tarjetas y dos diagramas lado a lado; títulos y badges de figura claros."],
        390: ["Las tarjetas se apilan; los diagramas de actividad quedan como miniaturas."],
    },
    "oop-arquitectura": {
        1440: ["Tres capas + componentes/despliegue; la relación entre capas y diagramas es clara."],
        390: ["Las capas se apilan; los diagramas de componentes y despliegue quedan pequeños."],
    },
    "oop-class-detail": {
        1440: ["Modal de 1020 px de ancho con 828 px de contenido; «Persona» aparece dos veces y sobra espacio."],
        390: ["El modal se ajusta bien; atributos, métodos y relaciones se leen sin problema."],
    },
    "parte-iii-modal": {
        1440: ["Título de modal duplicado como H2; H3/H4 claros, pero el contenido de tablas se rompe más abajo."],
        390: ["La cabecera y el H2 se ajustan; el cuerpo conserva legibilidad."],
    },
    "parte-iii-tables": {
        1440: ["Las tablas 3.2–3.4 se muestran como pipes y guiones, no como tablas."],
        390: ["El mismo fallo se repite en móvil: cada fila aparece como párrafo con barras."],
    },
    "parte-i-modal": {
        1440: ["La portada usa H3 en mayúsculas para todos los datos; no hay logo ni jerarquía de portada."],
        390: ["La portada se ajusta, pero la escala plana se mantiene."],
    },
    "parte-i-tables": {
        1440: ["Tabla 1 y Tabla 2 aparecen como texto con pipes; no se renderizan como tablas."],
        390: ["Las filas se envuelven como párrafos y se pierde la lectura tabular."],
    },
    "structured-lightbox": {
        1440: ["El DFD se amplía y los controles de zoom son visibles; el aspecto apaisado deja mucho espacio vertical vacío."],
    },
    "diagram-detail": {
        390: ["El título se repite en cabecera y cuerpo; el texto y la fuente son legibles."],
    },
    "oop-lightbox": {
        1440: ["Visor amplio con zoom, reset, abrir en pestaña y cerrar; caption de fuente al pie."],
        390: ["La cabecera del visor queda ajustada: título en 3 líneas y 5 controles; el diagrama se ve a 100% y se puede ampliar."],
    },
    "nav-structured": {
        1440: ["Dropdown de 268 px con dos submodelos y hints; legible, superpuesto al hero."],
    },
    "nav-oop": {
        1440: ["Dropdown de 268×480 px con seis pestañas y referencias 3.x; legible, pero alto y superpuesto al hero."],
    },
    "mobile-menu": {
        1024: ["Menú a pantalla completa con jerarquía serif clara; los grupos desplegables se distinguen."],
        768: ["El menú ocupa el ancho completo y mantiene la legibilidad; el CTA inferior es visible."],
        390: ["El menú ocupa el ancho completo; «Análisis y diseño estructurado» y «Modelo orientado a objetos» envuelven a 2 líneas."],
    },
    "mobile-menu-structured": {
        1024: ["Submenú estructurado desplegado con «Modelo ambiental (contexto)» y «Modelo de comportamiento y datos»."],
        768: ["Submenú estructurado visible y legible."],
        390: ["Submenú estructurado visible; los ítems quedan en 2 líneas y conservan contraste."],
    },
    "closing": {
        1440: ["Dos tarjetas: video y sistema en vivo; los CTA y roles por capa son claros."],
        390: ["Las tarjetas se apilan; el video queda primero y el sistema después."],
    },
    "footer": {
        1440: ["Footer editorial con marca, fuentes, proyecto y créditos; enlaces en dos columnas."],
        390: ["El footer se apila; «Parte II · Análisis y diseño estructurado» envuelve a 2 líneas y los créditos caben."],
    },
}

PROBLEM_MAP = {
    ("parte-i-tables", "all"): ["P1"],
    ("parte-iii-tables", "all"): ["P1"],
    ("structured-ambiental", "all"): ["P3"],
    ("structured-ambiental", 390): ["P3", "P5"],
    ("structured-comportamiento", "all"): ["P3"],
    ("structured-comportamiento", 390): ["P2", "P3", "P5"],
    ("structured-dfd-grid", 390): ["P2"],
    ("structured-dictionary", 390): ["P2"],
    ("parte-ii-modal", "all"): ["P7"],
    ("oop-section-tabs", 390): ["P4"],
    ("oop-casos", "all"): ["P3"],
    ("oop-casos", 390): ["P3", "P6"],
    ("oop-clases", "all"): ["P3"],
    ("oop-clases", 390): ["P3", "P6"],
    ("oop-secuencia", "all"): ["P3"],
    ("oop-secuencia", 390): ["P3", "P6"],
    ("oop-estados", 390): ["P6"],
    ("oop-actividades", 390): ["P6"],
    ("oop-arquitectura", 390): ["P6"],
    ("oop-class-detail", 1440): ["P8"],
    ("diagram-detail", "all"): ["P8"],
    ("parte-iii-modal", "all"): ["P7"],
    ("parte-i-modal", "all"): ["P10"],
    ("home", 1440): ["P9"],
    ("nav-structured", "all"): ["P9"],
    ("nav-oop", "all"): ["P9"],
}


def esc(value: object) -> str:
    return html.escape(str(value), quote=True)


def inline(value: object) -> str:
    return re.sub(r"`([^`]+)`", r"<code>\1</code>", esc(value))


def b64(path: str) -> str:
    with open(path, "rb") as fh:
        return base64.b64encode(fh.read()).decode("ascii")


def notes_for(cap: dict) -> list[str]:
    name = cap["name"]
    width = cap["width"]
    table = NOTES.get(name, {})
    lines = list(table.get(width) or table.get("all") or [])
    if not lines and cap.get("description"):
        lines.append(cap["description"])
    m = cap["metrics"]
    if m["overflow"]:
        lines.append(
            f"Desbordamiento: documento {m['docScrollWidth']} px vs viewport {m['innerWidth']} px "
            f"(Δ {m['docScrollWidth'] - m['innerWidth']} px)."
        )
    else:
        lines.append(
            f"Sin desbordamiento: documento {m['docScrollWidth']} px = viewport {m['innerWidth']} px."
        )
    lines.append(
        f"Imágenes rotas: {m['brokenImages']}. Errores de consola a {width} px: "
        f"{len(ERRORS.get(str(width), []))}."
    )
    return lines


def problems_for(cap: dict) -> list[str]:
    found = []
    for (name, width), ids in PROBLEM_MAP.items():
        if cap["name"] == name and (width == "all" or cap["width"] == width):
            for pid in ids:
                if pid not in found:
                    found.append(pid)
    return found


def problem_by_id(pid: str) -> dict:
    return next(p for p in PROBLEMS if p["id"] == pid)


def severity_class(severity: str) -> str:
    return {"Alta": "high", "Media": "mid", "Baja": "low"}[severity]


def capture_card(cap: dict) -> str:
    file_path = os.path.join(SHOTS_DIR, cap["file"])
    data = b64(file_path)
    pids = problems_for(cap)
    tags = "".join(
        f'<a class="ptag {severity_class(problem_by_id(pid)["severity"])}" href="#{pid.lower()}">'
        f'{pid} · {problem_by_id(pid)["severity"]}</a>'
        for pid in pids
    )
    obs = "".join(f"<li>{inline(line)}</li>" for line in notes_for(cap))
    view_h = {1440: 900, 1024: 900, 768: 1024, 390: 844}[cap["width"]]
    return f"""
    <article class="card" id="cap-{cap['id']}" data-cap="{cap['id']}">
      <header class="card-head">
        <div>
          <p class="eyebrow">{cap['width']} px · {esc(cap['category'])}</p>
          <h4>{esc(cap['title'])}</h4>
        </div>
        <span class="badge">{esc(cap['width'])} px</span>
      </header>
      <button class="shot-btn" type="button" data-caption="{esc(cap['title'])} · {cap['width']} px">
        <img src="data:image/jpeg;base64,{data}" width="{cap['width']}" height="{view_h}" alt="{esc(cap['title'])} a {cap['width']} px" loading="lazy" decoding="async">
      </button>
      <p class="desc">{inline(cap.get('description') or '')}</p>
      <ul class="obs">{obs}</ul>
      <div class="tags">{tags}</div>
      <p class="path">audit/screenshots/{RUN}/{esc(cap['file'])}</p>
    </article>
    """


def captures_by_names(names: list[str], widths: list[int] | None = None) -> list[dict]:
    rows = []
    for width in widths or WIDTHS:
        for name in names:
            cid = f"{width}-{name}"
            if cid in CAPS:
                rows.append(CAPS[cid])
    return rows


def capture_grid(caps: list[dict]) -> str:
    return '<div class="grid">' + "".join(capture_card(c) for c in caps) + "</div>"


def table(headers: list[str], rows: list[list[object]], cls: str = "") -> str:
    head = "".join(f"<th>{esc(h)}</th>" for h in headers)
    body = "".join(
        "<tr>" + "".join(f"<td>{esc(v)}</td>" for v in row) + "</tr>" for row in rows
    )
    return f'<table class="{cls}"><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table>'


def problem_card(p: dict) -> str:
    comps = "".join(f"<code>{esc(c)}</code>" for c in p["components"])
    evidence = "".join(
        f'<a class="evidence" href="#cap-{esc(e)}">{esc(e)}</a>' for e in p["evidence"]
    )
    return f"""
    <article class="problem {severity_class(p['severity'])}" id="{p['id'].lower()}">
      <div class="problem-head">
        <span class="pid">{p['id']}</span>
        <h3>{esc(p['title'])}</h3>
        <span class="badge">{esc(p['severity'])}</span>
      </div>
      <p class="meta">Resoluciones: {esc(p['res'])}</p>
      <p>{inline(p['detail'])}</p>
      <p class="meta">Componentes: {comps}</p>
      <p class="meta">Evidencia: {evidence}</p>
      <p class="fix"><strong>Mejora:</strong> {inline(p['recommendation'])}</p>
    </article>
    """


# ---------------------------------------------------------------------------
# HTML
# ---------------------------------------------------------------------------
CSS = """
:root{
  --paper:#f6f1e7; --paper-2:#efe7d9; --ink:#171310; --muted:#6c6158;
  --line:#d8cdbc; --terra:#b85832; --gold:#c8964e; --dark:#110f0d;
  --high:#b3261e; --mid:#a56400; --low:#4f6b4f;
  --max:1240px;
}
*{box-sizing:border-box}
html{scroll-behavior:auto}
body{margin:0;background:var(--paper);color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;line-height:1.55}
a{color:var(--terra);text-decoration:none}
a:hover{text-decoration:underline}
.wrap{max-width:var(--max);margin:0 auto;padding:0 22px}
header.top{position:sticky;top:0;z-index:50;background:rgba(246,241,231,.96);border-bottom:1px solid var(--line);backdrop-filter:blur(10px)}
.top-inner{display:flex;gap:22px;align-items:center;justify-content:space-between;padding:12px 0}
.brand{font-weight:800;letter-spacing:.02em;white-space:nowrap}
.brand small{display:block;font-weight:500;color:var(--muted);font-size:11px;letter-spacing:.08em;text-transform:uppercase}
.toc{display:flex;gap:12px;flex-wrap:wrap;font-size:11px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;text-transform:uppercase;letter-spacing:.08em}
.toc a{color:var(--muted)}
.toc a:hover{color:var(--terra)}
.hero{padding:72px 0 34px;border-bottom:1px solid var(--line)}
.kicker{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--terra)}
h1{font-family:Georgia,"Times New Roman",serif;font-size:clamp(38px,6vw,76px);line-height:.98;margin:14px 0 18px;font-weight:500;letter-spacing:-.02em}
h2{font-family:Georgia,"Times New Roman",serif;font-size:clamp(28px,3.4vw,42px);line-height:1.05;margin:0 0 14px;font-weight:500}
h3{font-size:19px;line-height:1.25;margin:0 0 10px}
h4{font-size:16px;line-height:1.25;margin:0}
.lede{font-size:17px;max-width:840px;color:var(--muted)}
.metrics{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px;margin:28px 0 0}
.metric{border:1px solid var(--line);background:#fbf7ef;padding:14px}
.metric strong{display:block;font-size:28px;font-family:Georgia,serif;font-weight:500;line-height:1}
.metric span{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:var(--muted);margin-top:7px}
section{padding:54px 0;border-bottom:1px solid var(--line);scroll-margin-top:96px}
.problem{scroll-margin-top:96px}
section > .wrap > p{max-width:900px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:22px}
.card{border:1px solid var(--line);background:#fbf7ef;padding:16px;display:flex;flex-direction:column;gap:10px}
.card-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.eyebrow{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--terra);margin:0 0 6px}
.badge{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:9px;letter-spacing:.08em;text-transform:uppercase;border:1px solid var(--line);padding:4px 7px;white-space:nowrap;color:var(--muted)}
.shot-btn{display:block;border:1px solid var(--line);padding:0;background:var(--dark);cursor:zoom-in;position:relative;overflow:hidden}
.shot-btn img{display:block;width:100%;height:auto}
.shot-btn::after{content:"Ampliar";position:absolute;right:10px;bottom:10px;background:rgba(17,15,13,.82);color:#f6f1e7;font-family:ui-monospace,monospace;font-size:9px;letter-spacing:.1em;text-transform:uppercase;padding:6px 8px;opacity:0;transition:opacity .2s}
.shot-btn:hover::after{opacity:1}
.desc{margin:0;font-size:12.5px;color:var(--muted)}
.obs{margin:0;padding-left:17px;font-size:12.5px;color:var(--muted)}
.obs li{margin:3px 0}
.tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:auto}
.ptag{font-family:ui-monospace,monospace;font-size:9px;letter-spacing:.08em;text-transform:uppercase;padding:4px 6px;border:1px solid currentColor}
.ptag.high{color:var(--high)} .ptag.mid{color:var(--mid)} .ptag.low{color:var(--low)}
.path{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:9px;color:var(--muted);word-break:break-all;margin:0}
table{width:100%;border-collapse:collapse;font-size:12px;margin:16px 0}
th,td{border:1px solid var(--line);padding:8px;text-align:left;vertical-align:top}
th{background:var(--paper-2);font-family:ui-monospace,monospace;font-size:9px;text-transform:uppercase;letter-spacing:.08em}
code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;background:var(--paper-2);padding:1px 4px;display:inline-block;margin:2px 4px 2px 0;word-break:break-word}
.compare{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:20px}
.compare figure{margin:0;border:1px solid var(--line);background:#fbf7ef;padding:10px}
.compare img{display:block;width:100%;height:auto}
.compare figcaption{font-family:ui-monospace,monospace;font-size:9px;text-transform:uppercase;letter-spacing:.1em;color:var(--muted);margin-top:6px}
.problem{border:1px solid var(--line);border-left:6px solid var(--muted);background:#fbf7ef;padding:18px;margin:16px 0}
.problem.high{border-left-color:var(--high)} .problem.mid{border-left-color:var(--mid)} .problem.low{border-left-color:var(--low)}
.problem-head{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}
.problem-head h3{margin:0;flex:1}
.pid{font-family:ui-monospace,monospace;font-size:11px;font-weight:700;color:var(--terra)}
.meta{font-size:11.5px;color:var(--muted)}
.fix{background:#f1eadf;padding:10px 12px;font-size:12.5px}
.evidence{display:inline-block;margin:2px 6px 2px 0;font-family:ui-monospace,monospace;font-size:10px}
.callout{border:1px solid var(--line);background:#fbf7ef;padding:16px;margin:18px 0}
.callout strong{color:var(--terra)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.list{font-size:13px;color:var(--muted)}
.list li{margin:6px 0}
.note{font-size:12px;color:var(--muted);font-style:italic}
footer{padding:30px 0 60px;color:var(--muted);font-size:12px}
#lightbox{position:fixed;inset:0;z-index:100;background:rgba(10,8,7,.96);display:none;flex-direction:column;padding:18px}
#lightbox.open{display:flex}
.lb-head{display:flex;justify-content:space-between;align-items:center;gap:12px;color:#f6f1e7;font-size:12px}
.lb-actions{display:flex;gap:8px}
.lb-actions button{background:transparent;color:#f6f1e7;border:1px solid rgba(246,241,231,.4);padding:7px 10px;cursor:pointer;font-family:ui-monospace,monospace;font-size:10px;text-transform:uppercase}
#lb-img{display:block;margin:auto;max-width:96vw;max-height:84vh;object-fit:contain;background:#fff}
#lb-img.zoomed{max-width:none;max-height:none;width:180vw;cursor:grab}
.lb-caption{color:rgba(246,241,231,.7);font-family:ui-monospace,monospace;font-size:10px;text-align:center;margin-top:8px}
.no-scroll{overflow:hidden}
@media (max-width:900px){
  .grid,.compare,.two{grid-template-columns:1fr}
  .metrics{grid-template-columns:repeat(2,minmax(0,1fr))}
  .top-inner{flex-direction:column;align-items:flex-start;gap:8px}
  .toc{display:flex;flex-wrap:nowrap;overflow-x:auto;white-space:nowrap;max-width:100%;padding-bottom:4px}
  .toc a{flex:none}
  h1{font-size:clamp(34px,10vw,52px)}
  section{padding:40px 0}
  table{display:block;overflow-x:auto;white-space:nowrap}
}
@media (max-width:560px){
  .wrap{padding:0 16px}
  .card{padding:12px}
  .metric strong{font-size:24px}
}
"""

JS = """
(() => {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lb-img');
  const cap = document.getElementById('lb-caption');
  let zoomed = false;
  const open = (src, caption) => {
    img.src = src; cap.textContent = caption || ''; zoomed = false;
    img.classList.remove('zoomed');
    lb.classList.add('open'); lb.setAttribute('aria-hidden','false');
    document.body.classList.add('no-scroll');
  };
  const close = () => {
    lb.classList.remove('open'); lb.setAttribute('aria-hidden','true');
    document.body.classList.remove('no-scroll');
  };
  document.querySelectorAll('.shot-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const im = btn.querySelector('img');
      open(im.src, btn.dataset.caption || im.alt);
    });
  });
  document.getElementById('lb-close').addEventListener('click', close);
  document.getElementById('lb-zoom').addEventListener('click', () => {
    zoomed = !zoomed; img.classList.toggle('zoomed', zoomed);
  });
  document.getElementById('lb-reset').addEventListener('click', () => {
    zoomed = false; img.classList.remove('zoomed');
  });
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  document.querySelectorAll('[data-compare]').forEach((box) => {
    const a = document.querySelector('[data-cap="' + box.dataset.a + '"] img');
    const b = document.querySelector('[data-cap="' + box.dataset.b + '"] img');
    if (!a || !b) return;
    box.innerHTML = '<figure><img src="' + a.src + '" width="' + a.width + '" height="' + a.height + '" alt="' + a.alt + '"><figcaption>' +
      box.dataset.aLabel + '</figcaption></figure><figure><img src="' + b.src +
      '" width="' + b.width + '" height="' + b.height + '" alt="' + b.alt + '"><figcaption>' + box.dataset.bLabel + '</figcaption></figure>';
  });
})();
"""


def build_html() -> str:
    overflow_caps = [c for c in CAPTURE_DATA["captures"] if c["metrics"]["overflow"]]
    metrics_rows = []
    for w in WIDTHS:
        rows = [c for c in CAPTURE_DATA["captures"] if c["width"] == w]
        metrics_rows.append([
            f"{w} px", len(rows), sum(1 for c in rows if c["metrics"]["overflow"]),
            len(ERRORS.get(str(w), [])), sum(c["metrics"]["brokenImages"] for c in rows),
        ])

    overflow_rows = [
        [
            c["name"], c["width"], c["metrics"]["docScrollWidth"],
            c["metrics"]["innerWidth"],
            c["metrics"]["docScrollWidth"] - c["metrics"]["innerWidth"],
            len(c["metrics"]["offenders"]),
        ]
        for c in overflow_caps
    ]

    a11y_existing = table(
        ["Estado", "Resultado"],
        [[r["label"], f"{len(r['violations'])} violaciones"] for r in EXISTING_A11Y],
    )
    a11y_feature = table(
        ["Panel", "Violaciones", "Nodos", "Regla"],
        [
            [r["tab"], len(r["violations"]), sum(v["nodes"] for v in r["violations"]),
             ", ".join(v["id"] for v in r["violations"]) or "—"]
            for r in A11Y["featureScans"]
        ] + [[
            "Modelo ambiental (contexto)",
            len(A11Y["structuredFeatureScan"]["violations"]),
            sum(v["nodes"] for v in A11Y["structuredFeatureScan"]["violations"]),
            ", ".join(v["id"] for v in A11Y["structuredFeatureScan"]["violations"]) or "—",
        ]],
    )
    capture_a11y = table(
        ["Resolución", "Home", "OOP (feature visible)"],
        [
            [f"{a['width']} px", len(next(x for x in CAPTURE_DATA["a11y"] if x["width"] == a["width"] and x["label"] == "home")["violations"]),
             len(next(x for x in CAPTURE_DATA["a11y"] if x["width"] == a["width"] and x["label"] == "oop")["violations"])]
            for a in CAPTURE_DATA["a11y"] if a["label"] == "home"
        ],
    )

    academic_rows = [
        ["3.3 Modelo de casos de uso", "3.3 · Casos de uso", "3.3 Modelo de casos de uso"],
        ["3.4 Modelo estructural: diagrama de clases", "3.4 · Clases", "3.4 Modelo estructural: diagrama de clases"],
        ["3.5 Diagramas de comportamiento", "3.5 · Secuencia", "3.5 · Diagramas de comportamiento → 3.5.1 Diagramas de secuencia"],
        ["3.5 Diagramas de comportamiento", "3.5 · Estados", "3.5 · Diagramas de comportamiento → 3.5.2 Diagramas de estados"],
        ["3.5 Diagramas de comportamiento", "3.5 · Actividades", "3.5 · Diagramas de comportamiento → 3.5.3 Diagramas de actividades"],
        ["3.6 Arquitectura del sistema", "3.6 · Arquitectura", "3.6 Arquitectura del sistema"],
    ]

    hierarchy_rows = [
        ["H1 hero", "100.8 px", "37.6 px", "Escala editorial display; título de portada."],
        ["H2 de sección", "100.8 px", "49.6 px", "Mismo tamaño que H1 en 1440 y mayor que H1 en 390."],
        ["H3 de panel OOP", "24–30 px", "24–30 px", "Título académico del panel (PanelHead)."],
        ["H3 de diagrama destacado", "30–48 px", "30–48 px", "Mayor que el PanelHead en escritorio."],
        ["H3 prosa modal", "16.3 px", "16.3 px", "Subsección del documento."],
        ["H4 prosa modal", "14.4 px", "14.4 px", "Sub-subsección; cercana a H3."],
    ]

    sections_html = []
    sections_html.append(f"""
    <section id="resumen">
      <div class="wrap">
        <h2>Estado general</h2>
        <p class="lede">La presentación mantiene una identidad editorial fuerte y una estructura académica clara. La auditoría confirma 92 capturas, 24 diagramas, seis secciones y seis pestañas UML. Los problemas principales no son conceptuales: son de renderizado de tablas, contención responsive del DFD, contraste y jerarquía tipográfica.</p>
        <div class="callout"><strong>Hallazgo transversal:</strong> el test <code>scripts/a11y.mjs</code> reporta 0 violaciones porque no desplaza los diagramas destacados al viewport. Un escaneo axe con el feature visible detecta <strong>color-contrast serious</strong> en los badges y captions de los diagramas destacados.</div>
        <div class="callout"><strong>Hallazgo responsive:</strong> a 390 px, al activar «Modelo de comportamiento y datos», el documento pasa de 390 a 407 px. El DFD 0 se recorta y el overflow persiste al navegar a otras secciones.</div>
      </div>
    </section>
    """)

    sections_html.append(f"""
    <section id="arquitectura">
      <div class="wrap">
        <h2>Arquitectura de la aplicación</h2>
        <div class="two">
          <div>
            <h3>Stack y capas</h3>
            <ul class="list">
              <li>React 19 + Vite 8 + TypeScript; una sola página con secciones ancladas.</li>
              <li>Tailwind CSS 4 + CSS propio con tokens editoriales (paper, ink, terracotta, gold).</li>
              <li>GSAP + ScrollTrigger para el recorrido de cinco escenas; Lenis para scroll suave.</li>
              <li>Motion para el indicador de pestañas; Lucide para iconografía.</li>
              <li>React Markdown + remark-gfm para los textos completos de Parte I y III.</li>
              <li>Playwright Core + axe-core para verificación visual y accesibilidad.</li>
            </ul>
          </div>
          <div>
            <h3>Estructura de contenido</h3>
            <ul class="list">
              <li><code>src/components/sections/</code>: Hero, Introduction, Theory, ScrollWorld, Structured, OOP, Closing.</li>
              <li><code>src/data/</code>: project, diagrams, classes, der, media.</li>
              <li><code>src/content/</code>: parte-i.md, parte-ii.md, parte-iii.md.</li>
              <li><code>public/diagrams/</code>: 12 PNG estructurados + 12 PNG UML.</li>
              <li><code>scripts/</code>: check-page, test-all, a11y, responsive, overflow, section-shots.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
    """)

    sections_html.append(f"""
    <section id="academico">
      <div class="wrap">
        <h2>Correspondencia académica</h2>
        <p>La estructura 3.3–3.6 de <code>src/content/parte-iii.md</code> se refleja en las pestañas y en los encabezados de panel. La agrupación 3.5 se muestra con el prefijo repetido y con la línea padre en los tres paneles de comportamiento.</p>
        {table(["Sección académica", "Pestaña", "Título dentro del panel"], academic_rows)}
        <div class="callout"><strong>Evaluación:</strong> correspondencia correcta. No se detectan diagramas fuera de sección ni títulos de pestaña que sustituyan al título académico. «Modelo de comportamiento y datos» es una etiqueta de presentación para agrupar DFD + DER; el texto académico conserva sus modelos separados.</div>
      </div>
    </section>
    """)

    sections_html.append(f"""
    <section id="portada">
      <div class="wrap">
        <h2>Portada y primera impresión</h2>
        <p>Capturas de la página inicial en las cuatro resoluciones.</p>
        {capture_grid(captures_by_names(["home"]))}
      </div>
    </section>
    """)

    sections_html.append(f"""
    <section id="parte-i">
      <div class="wrap">
        <h2>Parte I — Generalidades y marco teórico</h2>
        <p>Introducción, marco teórico, modal completo y tablas del documento. Aquí aparece el fallo de renderizado de tablas Markdown.</p>
        {capture_grid(captures_by_names(["intro", "theory", "parte-i-modal", "parte-i-tables"]))}
      </div>
    </section>
    """)

    sections_html.append(f"""
    <section id="parte-ii">
      <div class="wrap">
        <h2>Parte II — Análisis y diseño estructurado</h2>
        <p>Modelo ambiental, modelo de comportamiento y datos, DFD, diccionario, visor y modal. A 390 px se concentra el overflow del DFD Nivel 0.</p>
        {capture_grid(captures_by_names(["structured-ambiental", "structured-comportamiento", "structured-dfd-grid", "structured-dictionary", "parte-ii-modal", "structured-lightbox", "diagram-detail"]))}
      </div>
    </section>
    """)

    oop_names = [
        "oop-section-tabs", "oop-casos", "oop-clases", "oop-secuencia",
        "oop-estados", "oop-actividades", "oop-arquitectura",
        "oop-class-detail", "oop-lightbox", "parte-iii-modal", "parte-iii-tables",
    ]
    sections_html.append(f"""
    <section id="parte-iii">
      <div class="wrap">
        <h2>Parte III — Análisis y diseño orientado a objetos</h2>
        <p>Las seis pestañas UML, el detalle de clase, el visor y el modal con las tablas de requisitos. La agrupación 3.5 se mantiene visible en la navegación y en los paneles.</p>
        {capture_grid(captures_by_names(oop_names))}
      </div>
    </section>
    """)

    sections_html.append(f"""
    <section id="responsive">
      <div class="wrap">
        <h2>Comparación escritorio / móvil</h2>
        <p>Pares 1440 px y 390 px para las vistas con mayor riesgo de densidad o recorte.</p>
        <div class="compare" data-compare data-a="1440-home" data-b="390-home" data-a-label="1440 px" data-b-label="390 px"></div>
        <div class="compare" data-compare data-a="1440-structured-comportamiento" data-b="390-structured-comportamiento" data-a-label="1440 px" data-b-label="390 px"></div>
        <div class="compare" data-compare data-a="1440-oop-section-tabs" data-b="390-oop-section-tabs" data-a-label="1440 px" data-b-label="390 px"></div>
        <div class="compare" data-compare data-a="1440-parte-ii-modal" data-b="390-parte-ii-modal" data-a-label="1440 px" data-b-label="390 px"></div>
        <div class="compare" data-compare data-a="1440-footer" data-b="390-footer" data-a-label="1440 px" data-b-label="390 px"></div>
      </div>
    </section>
    """)

    sections_html.append(f"""
    <section id="navegacion">
      <div class="wrap">
        <h2>Navegación y cierre</h2>
        <p>Menús de escritorio, menú móvil, footer y cierre.</p>
        {capture_grid(captures_by_names(["nav-structured", "nav-oop", "mobile-menu", "mobile-menu-structured", "closing", "footer"]))}
      </div>
    </section>
    """)

    sections_html.append(f"""
    <section id="metricas">
      <div class="wrap">
        <h2>Métricas de desbordamiento y consola</h2>
        <p>Resumen por resolución. Los 21 casos con overflow son todos de 390 px y comparten la causa P2: el DFD 0 activo en la sección estructurada.</p>
        {table(["Resolución", "Capturas", "Con overflow", "Errores de consola", "Imágenes rotas"], metrics_rows)}
        <h3>Casos con overflow</h3>
        {table(["Captura", "Resolución", "Documento", "Viewport", "Δ px", "Elementos fuera"], overflow_rows)}
        <h3>Errores de consola</h3>
        {table(["Resolución", "Errores"], [[f"{w} px", len(ERRORS.get(str(w), []))] for w in WIDTHS])}
        <p class="note">El script <code>overflow.mjs</code> reporta 390 = 390 porque no activa la pestaña «Modelo de comportamiento y datos». La auditoría sí lo hace y detecta 407 px.</p>
      </div>
    </section>
    """)

    sections_html.append(f"""
    <section id="accesibilidad">
      <div class="wrap">
        <h2>Resultados de accesibilidad</h2>
        <p>El script existente pasa en sus cuatro estados, pero no cubre el feature visible. El escaneo complementario con axe y scroll al diagrama detecta contraste insuficiente en los paneles OOP; el modelo ambiental estructurado pasa al asentar el reveal.</p>
        <h3>Script existente</h3>
        {a11y_existing}
        <h3>Escaneo del documento por resolución</h3>
        {capture_a11y}
        <h3>Escaneo con el diagrama destacado en viewport</h3>
        {a11y_feature}
        <div class="callout">
          <strong>Ratios medidos:</strong> badge gold sobre paper 1.70:1; caption OOP 2.44:1; caption estructurado 4.30:1; párrafo extra de Clases 2.44:1. El umbral AA para texto normal es 4.5:1. El problema es real y persistente, no una animación.
        </div>
      </div>
    </section>
    """)

    sections_html.append(f"""
    <section id="jerarquia">
      <div class="wrap">
        <h2>Evaluación de jerarquía visual</h2>
        <p>La identidad editorial es sólida: serif display para titulares, sans para cuerpo, mono para etiquetas y metros. La jerarquía se apoya en posición, color y escala. Hay tres puntos de fricción.</p>
        {table(["Nivel", "1440 px", "390 px", "Observación"], hierarchy_rows)}
        <ul class="list">
          <li><strong>Paneles OOP:</strong> el título académico del panel (24–30 px) queda por debajo del título del diagrama destacado (30–48 px). La sección se lee como subtítulo de su propio diagrama.</li>
          <li><strong>Modales:</strong> el título de la cabecera se repite como primer H2. En Parte II, H2/H3/H4 tienen pesos muy próximos y la jerarquía se aplana.</li>
          <li><strong>Portada de Parte I:</strong> todos los datos usan H3 en mayúsculas; no hay una portada diferenciada.</li>
        </ul>
        <div class="callout"><strong>Fortalezas:</strong> el uso de reglas, numeración 02–06 y watermarks da orientación constante; los bloques de problema y las tarjetas de módulo tienen una agrupación clara; el modo oscuro de Parte III separa bien los modelos.</div>
      </div>
    </section>
    """)

    sections_html.append(f"""
    <section id="problemas">
      <div class="wrap">
        <h2>Problemas priorizados</h2>
        {''.join(problem_card(p) for p in PROBLEMS)}
      </div>
    </section>
    """)

    improvement_rows = [
        [m[0], m[1], m[2], m[3], m[4]] for m in IMPROVEMENTS
    ]
    sections_html.append(f"""
    <section id="mejoras">
      <div class="wrap">
        <h2>Mejoras propuestas</h2>
        {table(["ID", "Mejora", "Prioridad", "Esfuerzo", "Resuelve"], improvement_rows)}
      </div>
    </section>
    """)

    sections_html.append(f"""
    <section id="pruebas">
      <div class="wrap">
        <h2>Resultados reales de las pruebas</h2>
        {table(["Prueba", "Resultado"], [
            ["npm run build", "OK; persiste el aviso de chunk > 500 kB."],
            ["npm run check", f"OK; {CHECK['sections']} secciones, {CHECK['navLinks']} enlaces, overflow={CHECK['overflow']}, consola={CHECK['consoleErrors']}, móvil overflow={CHECK['mobileOverflow']}."],
            ["test-all.mjs", f"OK; overflow={TEST_ALL['overflow']}, errores={TEST_ALL['errors']}, móvil overflow={TEST_ALL['mobile']['overflow']}."],
            ["a11y.mjs", "0 violaciones en home, structured, oop y lightbox (cobertura incompleta)."],
            ["responsive.mjs", f"Sin overflow en {', '.join(str(x['width']) for x in RESPONSIVE)} px."],
            ["overflow.mjs", f"390 = 390; no activa la pestaña estructurada."],
            ["section-shots.mjs", "OK; capturas generadas."],
            ["Auditoría Playwright", f"{len(CAPTURE_DATA['captures'])} capturas; 0 errores de consola; 0 imágenes rotas; {len(overflow_caps)} capturas con overflow."],
        ])}
        <p class="note">La auditoría no oculta el fallo de contraste: el script existente pasa porque el feature está fuera del viewport; el escaneo complementario lo detecta y se reporta como P3.</p>
      </div>
    </section>
    """)

    sections_html.append("""
    <section id="limitaciones">
      <div class="wrap">
        <h2>Limitaciones de la auditoría</h2>
        <ul class="list">
          <li>Solo Chrome headless en Linux; no se probaron Safari, Firefox ni dispositivos reales.</li>
          <li>Cuatro anchos (1440, 1024, 768, 390); no se cubren 320 px, tablets en horizontal ni zoom del navegador.</li>
          <li>Los escaneos axe son automáticos; no hubo prueba manual con lector de pantalla ni navegación solo con teclado.</li>
          <li>Las capturas usan animaciones desactivadas; GSAP puede variar ligeramente el estado de algunos elementos.</li>
          <li>No se midieron métricas de rendimiento (LCP, CLS, INP) ni el sistema publicado en Render.</li>
          <li>La revisión académica se limita a la correspondencia y la representación; no valida la corrección conceptual de los diagramas.</li>
          <li>El scroll-world de cinco escenas no se auditó escena por escena en las cuatro resoluciones.</li>
          <li>No se probó la exportación a PDF ni la impresión.</li>
        </ul>
      </div>
    </section>
    """)

    # Annex index
    index_rows = [
        [c["id"], c["title"], f"{c['metrics']['docScrollWidth']} / {c['metrics']['innerWidth']}",
         "Sí" if c["metrics"]["overflow"] else "No"]
        for c in sorted(CAPTURE_DATA["captures"], key=lambda x: (WIDTHS.index(x["width"]), x["name"]))
    ]
    sections_html.append(f"""
    <section id="anexo">
      <div class="wrap">
        <h2>Anexo — índice de capturas</h2>
        {table(["ID", "Título", "Documento / viewport", "Overflow"], index_rows, "index")}
      </div>
    </section>
    """)

    toc = """
    <nav class="toc" aria-label="Índice del informe">
      <a href="#resumen">Resumen</a>
      <a href="#arquitectura">Arquitectura</a>
      <a href="#academico">Académico</a>
      <a href="#portada">Portada</a>
      <a href="#parte-i">Parte I</a>
      <a href="#parte-ii">Parte II</a>
      <a href="#parte-iii">Parte III</a>
      <a href="#responsive">Responsive</a>
      <a href="#navegacion">Navegación</a>
      <a href="#metricas">Métricas</a>
      <a href="#accesibilidad">Accesibilidad</a>
      <a href="#jerarquia">Jerarquía</a>
      <a href="#problemas">Problemas</a>
      <a href="#mejoras">Mejoras</a>
      <a href="#pruebas">Pruebas</a>
      <a href="#limitaciones">Límites</a>
      <a href="#anexo">Anexo</a>
    </nav>
    """

    overview = [
        ["Capturas", str(len(CAPTURE_DATA["captures"]))],
        ["Resoluciones", "1440 · 1024 · 768 · 390"],
        ["Diagramas", "24 (12 + 12)"],
        ["Secciones", "6"],
        ["Pestañas UML", "6"],
        ["Errores de consola", "0"],
    ]
    metrics_html = "".join(
        f'<div class="metric"><strong>{esc(v)}</strong><span>{esc(k)}</span></div>'
        for k, v in overview
    )

    return f"""<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Auditoría visual · Popular Cocina Boliviana</title>
<style>{CSS}</style>
</head>
<body>
<header class="top">
  <div class="wrap top-inner">
    <div class="brand">Auditoría visual<small>Popular Cocina Boliviana · {RUN}</small></div>
    {toc}
  </div>
</header>
<main>
  <section class="hero">
    <div class="wrap">
      <p class="kicker">Informe autocontenido · {datetime.now().strftime('%Y-%m-%d %H:%M')}</p>
      <h1>Auditoría visual integral de la presentación</h1>
      <p class="lede">Recorrido real con Playwright por la portada, las tres partes, las seis pestañas UML, los diagramas, el diccionario, la navegación y el footer en 1440, 1024, 768 y 390 px. Todas las imágenes están incrustadas en Base64.</p>
      <div class="metrics">{metrics_html}</div>
      <p class="note">Ejecución: <code>{RUN}</code> · Base: <code>{esc(CAPTURE_DATA['baseUrl'])}</code> · Capturas originales: <code>audit/screenshots/{RUN}/</code></p>
    </div>
  </section>
  {''.join(sections_html)}
</main>
<footer>
  <div class="wrap">Informe generado a partir de capturas reales de Playwright y resultados de axe-core. No modifica el código de la aplicación. Las observaciones visuales están separadas de la correspondencia académica.</div>
</footer>
<div id="lightbox" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Visor de captura">
  <div class="lb-head">
    <span>Visor de captura</span>
    <div class="lb-actions">
      <button type="button" id="lb-zoom">Zoom 180%</button>
      <button type="button" id="lb-reset">100%</button>
      <button type="button" id="lb-close">Cerrar</button>
    </div>
  </div>
  <img id="lb-img" alt="Captura ampliada">
  <p class="lb-caption" id="lb-caption"></p>
</div>
<script>{JS}</script>
</body>
</html>
"""


# ---------------------------------------------------------------------------
# Markdown
# ---------------------------------------------------------------------------
def build_markdown() -> str:
    overflow_caps = [c for c in CAPTURE_DATA["captures"] if c["metrics"]["overflow"]]
    lines = [
        "# Auditoría integral · Popular Cocina Boliviana",
        "",
        f"**Ejecución:** `{RUN}` · **Base:** `{CAPTURE_DATA['baseUrl']}`",
        f"**Capturas:** {len(CAPTURE_DATA['captures'])} en `audit/screenshots/{RUN}/`",
        "",
        "## 1. Estado general",
        "",
        "La presentación es visualmente sólida y académicamente coherente. La identidad editorial (serif display, papel cálido, terracota y dorado) se mantiene en las cuatro resoluciones. No hay errores de consola ni imágenes rotas. Los problemas detectados son de presentación: tablas Markdown que no renderizan, un overflow condicional del DFD a 390 px, contraste insuficiente en diagramas destacados y una jerarquía tipográfica mejorable en paneles y modales.",
        "",
        "**Fortalezas:** 24 diagramas preservados; seis secciones claras; navegación con prefijos académicos 3.3–3.6; estados vacío/carga/error y modales con foco; `prefers-reduced-motion`; sin overflow a 1024, 768 y 1440.",
        "",
        "## 2. Arquitectura de la aplicación",
        "",
        "- **Frontend:** React 19, Vite 8, TypeScript, Tailwind CSS 4 y CSS propio con tokens.",
        "- **Movimiento:** GSAP + ScrollTrigger, Lenis, Motion.",
        "- **Contenido:** `src/data/project.ts`, `diagrams.ts`, `classes.ts`, `der.ts`, `media.ts`; Markdown en `src/content/`.",
        "- **Secciones:** `Hero`, `Introduction`, `Theory`, `ScrollWorld`, `Structured`, `OOP`, `Closing`.",
        "- **Pruebas:** Playwright Core + axe-core; scripts `check-page`, `test-all`, `a11y`, `responsive`, `overflow`, `section-shots`.",
        "",
        "## 3. Correspondencia entre secciones académicas, pestañas y paneles",
        "",
        "| Sección académica | Pestaña | Título dentro del panel |",
        "|---|---|---|",
        "| 3.3 Modelo de casos de uso | 3.3 · Casos de uso | 3.3 Modelo de casos de uso |",
        "| 3.4 Modelo estructural: diagrama de clases | 3.4 · Clases | 3.4 Modelo estructural: diagrama de clases |",
        "| 3.5 Diagramas de comportamiento | 3.5 · Secuencia | 3.5 · Diagramas de comportamiento → 3.5.1 Diagramas de secuencia |",
        "| 3.5 Diagramas de comportamiento | 3.5 · Estados | 3.5 · Diagramas de comportamiento → 3.5.2 Diagramas de estados |",
        "| 3.5 Diagramas de comportamiento | 3.5 · Actividades | 3.5 · Diagramas de comportamiento → 3.5.3 Diagramas de actividades |",
        "| 3.6 Arquitectura del sistema | 3.6 · Arquitectura | 3.6 Arquitectura del sistema |",
        "",
        "## 4. Evaluación de coherencia académica",
        "",
        "La correspondencia es correcta. Las pestañas usan etiquetas cortas y los paneles llevan el título completo; la agrupación 3.5 se refuerza con el prefijo repetido y la línea padre. No se detectan diagramas fuera de sección ni cambios conceptuales. «Modelo de comportamiento y datos» es una etiqueta de presentación que agrupa DFD + DER; el texto académico mantiene sus modelos separados.",
        "",
        "El único problema que afecta la lectura académica es el renderizado de tablas (P1): las tablas 3.2–3.4 de Parte III y las tablas 1–2 de Parte I se ven como texto con pipes. Es un fallo de formato, no de contenido.",
        "",
        "## 5. Evaluación visual",
        "",
        "**Escala y color.** La identidad es consistente. En 1440 px, H1 y H2 miden 100.8 px; en 390 px, H1 mide 37.6 px y H2 49.6 px. La jerarquía se apoya en posición y contraste, no solo en tamaño. Es una decisión editorial válida, pero conviene saber que el H2 de sección puede superar al H1 del hero en móvil.",
        "",
        "**Paneles OOP.** El `PanelHead` (24–30 px) es menor que el título del diagrama destacado (30–48 px); la sección se lee como subtítulo de su propio diagrama. Conviene elevar el panel o reducir el título del feature.",
        "",
        "**Modales.** El título de cabecera se repite como primer H2. En Parte II, H2/H3/H4 tienen pesos próximos (16.3/16.3/14.4 px) y la jerarquía se aplana. En Parte I, la portada usa H3 en mayúsculas para todos los datos.",
        "",
        "**Legibilidad móvil.** Los diagramas de secuencia, actividades y clases se reducen a miniaturas; el visor con zoom existe, pero el CTA queda debajo del pliegue. Las pestañas OOP ocupan 140 px (3 filas) a 390 px; las estructuradas se apilan una por fila.",
        "",
        "## 6. Problemas funcionales",
        "",
        "| ID | Problema | Severidad | Resoluciones | Componente |",
        "|---|---|---|---|---|",
    ]
    for p in PROBLEMS:
        lines.append(
            f"| {p['id']} | {p['title']} | {p['severity']} | {p['res']} | {', '.join('`'+c+'`' for c in p['components'])} |"
        )
    lines += [
        "",
        f"**P1 — Tablas Markdown.** `scripts/extract_assets.py` (`docx_text`) une las filas con `\\n\\n`; GFM exige el separador inmediatamente después de la cabecera. Evidencia: `audit/screenshots/{RUN}/1440-parte-iii-tables.jpg` y `390-parte-i-tables.jpg`.",
        "",
        "**P3 — Contraste.** Axe detecta `color-contrast` serious en `.diagram-body > .badge-gold.badge` y `.mt-3` de los paneles OOP. Ratios: badge 1.70:1; caption OOP 2.44:1; párrafo extra de Clases 2.44:1. El test `scripts/a11y.mjs` anterior pasaba porque no desplazaba el feature al viewport. La sección estructurada pasa al asentar el reveal (badge 5.63:1, caption 5.05:1).",
        "",
        "**P7–P10 — Presentación.** P7: el `PanelHead` (24–30 px) queda por debajo del título del diagrama (30–48 px) y las modales repiten el título como H2. P8: el modal de clase mide 1020 px con 828 px de contenido. P9: la navbar de escritorio concentra seis etiquetas largas y el dropdown OOP mide 268×480 px. P10: la portada de Parte I usa H3 en mayúsculas para todos los datos, sin jerarquía de portada.",
        "",
        "## 7. Problemas responsive",
        "",
        "**P2 — DFD 0 a 390 px.** `document.scrollWidth` = 407 vs viewport 390 (Δ 17). `.diagram-feature` mide 387 px; el SVG se recorta y las etiquetas Mesero/Cocinero/Cajero quedan cortadas. El overflow persiste al cambiar de sección. Evidencia: `390-structured-comportamiento.jpg`, `390-structured-dfd-grid.jpg`, `390-structured-dictionary.jpg`.",
        "",
        "**P4 — Tabs OOP a 390 px.** 140 px de alto, 3 filas; el grupo 3.5 se reparte entre la segunda y la tercera.",
        "",
        "**P5 — Tabs estructuradas a 390 px.** Cada pestaña ocupa una fila; la segunda parece un bloque aparte.",
        "",
        "**P6 — Diagramas inline a 390 px.** Secuencia, actividades y clases ilegibles sin zoom.",
        "",
        "## 8. Mejoras propuestas por prioridad",
        "",
        "| ID | Mejora | Prioridad | Esfuerzo | Resuelve |",
        "|---|---|---|---|---|",
    ]
    for m in IMPROVEMENTS:
        lines.append(f"| {m[0]} | {m[1]} | {m[2]} | {m[3]} | {m[4]} |")
    lines += [
        "",
        "## 9. Resultados reales de las pruebas",
        "",
        f"- `npm run build`: OK; aviso de chunk > 500 kB.",
        f"- `npm run check`: OK; {CHECK['sections']} secciones, {CHECK['navLinks']} enlaces, overflow={CHECK['overflow']}, consola={CHECK['consoleErrors']}, móvil overflow={CHECK['mobileOverflow']}.",
        f"- `scripts/test-all.mjs`: OK; overflow={TEST_ALL['overflow']}, errores={TEST_ALL['errors']}, móvil overflow={TEST_ALL['mobile']['overflow']}.",
        f"- `scripts/a11y.mjs`: 0 violaciones en home, structured, oop y lightbox; cobertura incompleta.",
        f"- `scripts/responsive.mjs`: sin overflow en {', '.join(str(x['width']) for x in RESPONSIVE)} px.",
        f"- `scripts/overflow.mjs`: 390 = 390; no activa la pestaña estructurada.",
        f"- `scripts/section-shots.mjs`: OK.",
        f"- Auditoría Playwright: {len(CAPTURE_DATA['captures'])} capturas, 0 errores de consola, 0 imágenes rotas, {len(overflow_caps)} capturas con overflow.",
        "",
        "## 10. Limitaciones de la auditoría",
        "",
        "- Solo Chrome headless en Linux; no Safari, Firefox ni dispositivos reales.",
        "- Cuatro anchos; no 320 px, tablets horizontales ni zoom del navegador.",
        "- Axe automático; sin lector de pantalla ni prueba manual de teclado.",
        "- Animaciones desactivadas; GSAP puede variar el estado de algunos elementos.",
        "- Sin métricas de rendimiento (LCP, CLS, INP) ni prueba del sistema en Render.",
        "- La revisión académica valida correspondencia y representación, no la corrección conceptual de los diagramas.",
        "- El scroll-world de cinco escenas no se auditó escena por escena.",
        "- No se probó PDF/impresión.",
        "",
        f"**Capturas originales:** `audit/screenshots/{RUN}/`",
        "",
        f"**Informe visual autocontenido:** `audit/index.html`",
        "",
    ]
    return "\n".join(lines)


# ---------------------------------------------------------------------------
# Summary for ChatGPT
# ---------------------------------------------------------------------------
def build_summary() -> str:
    return f"""# Resumen para ChatGPT · Auditoría Popular Cocina Boliviana

**Ejecución:** `{RUN}`
**Aplicación:** presentación web académica de una sola página, React 19 + Vite 8 + TypeScript + Tailwind 4 + CSS con tokens.
**Base auditada:** `{CAPTURE_DATA['baseUrl']}`
**Capturas:** {len(CAPTURE_DATA['captures'])} JPG en `audit/screenshots/{RUN}/` (1440, 1024, 768 y 390 px).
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
3. **P3 · Contraste insuficiente en paneles OOP** (Alta): axe serious en badge/caption; ratios 1.70:1 y 2.44:1. Archivos: `OOP.tsx`, `.diagram-body p`.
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

- **Capturas:** {len(CAPTURE_DATA['captures'])} (1440: 27, 1024: 19, 768: 19, 390: 27).
- **Errores de consola:** 0 en las cuatro resoluciones.
- **Imágenes rotas:** 0.
- **Overflow:** 0 en 1440/1024/768; 21 capturas a 390 px tras activar el DFD. Documento 407 vs viewport 390.
- **Build:** OK; aviso de chunk > 500 kB.
- **check:** 6 secciones, 6 enlaces, overflow false, consola 0, móvil overflow false.
- **test-all:** overflow false, errores [], móvil overflow false.
- **responsive:** sin overflow en 1440, 1360, 1280, 1240, 1024, 768, 560, 390.
- **overflow.mjs:** 390 = 390; no activa la pestaña estructurada.
- **a11y.mjs:** 0 violaciones en home/structured/oop/lightbox; cobertura incompleta.
- **axe complementario:** home 0; OOP con feature visible 1 serious/2 nodos; Casos 2, Clases 3, Secuencia 2; Modelo ambiental 0 al asentar el reveal.

## 7. Rutas de capturas clave

- `audit/screenshots/{RUN}/1440-home.jpg`
- `audit/screenshots/{RUN}/390-home.jpg`
- `audit/screenshots/{RUN}/1440-structured-comportamiento.jpg`
- `audit/screenshots/{RUN}/390-structured-comportamiento.jpg` (overflow)
- `audit/screenshots/{RUN}/1440-oop-section-tabs.jpg`
- `audit/screenshots/{RUN}/390-oop-section-tabs.jpg`
- `audit/screenshots/{RUN}/1440-parte-iii-tables.jpg` (tablas rotas)
- `audit/screenshots/{RUN}/390-parte-i-tables.jpg` (tablas rotas)
- `audit/screenshots/{RUN}/1440-oop-clases.jpg` (contraste)
- `audit/screenshots/{RUN}/1440-footer.jpg`
- `audit/screenshots/{RUN}/390-mobile-menu-structured.jpg`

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
"""


html_doc = build_html()
with open(os.path.join(AUDIT, "index.html"), "w", encoding="utf-8") as fh:
    fh.write(html_doc)

md = build_markdown()
with open(os.path.join(AUDIT, "INFORME.md"), "w", encoding="utf-8") as fh:
    fh.write(md)

summary = build_summary()
with open(os.path.join(AUDIT, "RESUMEN-PARA-CHATGPT.md"), "w", encoding="utf-8") as fh:
    fh.write(summary)

print(f"index.html: {len(html_doc):,} bytes")
print(f"INFORME.md: {len(md):,} bytes")
print(f"RESUMEN-PARA-CHATGPT.md: {len(summary):,} bytes")
print(f"screenshots: {len(CAPTURE_DATA['captures'])}")
