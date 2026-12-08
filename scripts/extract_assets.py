#!/usr/bin/env python3
"""Extract the Popular Cocina Boliviana academic assets.

Sources:
- Blog pages + Google Docs (DOCX export) for text and diagram PNGs.
- Draw.io file for SVG exports of the 12 structured diagrams.
- Live system (Render) for hero/chef/logo and a real screenshot.
- Wikimedia Commons for two Bolivian dish photographs (CC BY-SA / public domain).

The script is idempotent and stores source files under assets/source/.
Only the optimized assets in public/ are shipped.
"""

from __future__ import annotations

import io
import json
import os
import re
import subprocess
import time
import urllib.request
import zipfile
from xml.etree import ElementTree as ET

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = os.path.join(ROOT, "assets", "source")
DOCS = os.path.join(SOURCE, "docs")
RAW = os.path.join(SOURCE, "raw")
PUBLIC = os.path.join(ROOT, "public")
CONTENT = os.path.join(ROOT, "src", "content")

for d in [
    SOURCE, DOCS, RAW, PUBLIC, CONTENT,
    os.path.join(PUBLIC, "food"),
    os.path.join(PUBLIC, "brand"),
    os.path.join(PUBLIC, "system"),
    os.path.join(PUBLIC, "diagrams", "estructurado"),
    os.path.join(PUBLIC, "diagrams", "poo"),
    os.path.join(PUBLIC, "diagrams", "parte-i"),
    os.path.join(RAW, "part1"), os.path.join(RAW, "part2"), os.path.join(RAW, "part3"),
]:
    os.makedirs(d, exist_ok=True)

UA = "PopularPresentation/1.0 (academic project; local build)"
DOC_IDS = {
    "parte-i": "1F_0d9vJeTP5hx4BlDVXOIq8HXC24SmUi",
    "parte-ii": "10L-0RIAVLjqsIOPogtm2K_cbXOv1ZAd6",
    "parte-iii": "1tbC2y3xZJadI1UCqhvLU1CJcGQ2zRXGa",
}
DRAWIO_ID = "104mxCroqHX5rGqHjc3vWNJdoP-FcZdGB"
SYSTEM = "https://popular-vite.onrender.com"

# Figure mapping from the DOCX image order to the presentation asset names.
PART1_MAP = {
    "image1.png": "gantt",
    "image2.png": "arbol-problemas",
    "image3.png": "umsa-logo",
}
PART2_MAP = {
    "image7.png": "contexto",
    "image8.png": "dfd-0",
    "image1.png": "dfd-1-1",
    "image12.png": "dfd-1-2",
    "image11.png": "dfd-1-3",
    "image5.png": "dfd-1-4",
    "image10.png": "dfd-2-1",
    "image4.png": "dfd-2-2",
    "image6.png": "dfd-2-3",
    "image2.png": "dfd-2-4",
    "image3.png": "dfd-2-5",
    "image9.png": "dfd-2-6",
}
PART3_MAP = {
    "image1.png": "casos-uso",
    "image2.png": "clases",
    "image3.png": "secuencia-reserva",
    "image4.png": "secuencia-pedido",
    "image5.png": "secuencia-cobro",
    "image6.png": "estado-reserva",
    "image7.png": "estado-pedido",
    "image8.png": "estado-mesa",
    "image9.png": "actividades-a",
    "image10.png": "actividades-b",
    "image11.png": "componentes",
    "image12.png": "despliegue",
}

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"


def fetch(url: str, timeout: int = 120) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as res:
        return res.read()


def save_bytes(path: str, data: bytes) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as fh:
        fh.write(data)


def webp(src: str, dst: str, width: int | None = None, quality: int = 84) -> None:
    im = Image.open(src).convert("RGB")
    if width and im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im.save(dst, "WEBP", quality=quality, method=6)


def resize_png(src: str, size: int) -> None:
    im = Image.open(src).convert("RGBA")
    im.thumbnail((size, size), Image.LANCZOS)
    im.save(src, "PNG", optimize=True)


def docx_text(path: str) -> str:
    with zipfile.ZipFile(path) as z:
        root = ET.fromstring(z.read("word/document.xml"))
    body = root.find(W + "body")
    out: list[str] = []

    def para_text(p) -> str:
        return "".join(t.text or "" for t in p.iter(W + "t")).strip()

    for child in list(body):
        tag = child.tag.split("}")[-1]
        if tag == "p":
            txt = para_text(child)
            if not txt:
                continue
            style = child.find(f"{W}pPr/{W}pStyle")
            style_id = style.get(W + "val", "") if style is not None else ""
            if re.match(r"^(Heading|Ttulo|Title)", style_id, re.I):
                out.append(f"## {txt}")
            elif re.match(r"^\d+(\.\d+)*\.?\s+[A-ZÁÉÍÓÚÑ]", txt) or (
                len(txt) < 90 and txt.isupper()
            ):
                out.append(f"### {txt}")
            else:
                out.append(txt)
        elif tag == "tbl":
            rows: list[list[str]] = []
            for tr in child.iter(W + "tr"):
                cells = []
                for tc in tr.iter(W + "tc"):
                    cells.append(" ".join(para_text(p) for p in tc.iter(W + "p")).strip())
                if any(cells):
                    rows.append(cells)
            if not rows:
                continue
            width = max(len(r) for r in rows)
            rows = [r + [""] * (width - len(r)) for r in rows]
            table_lines = [
                "| " + " | ".join(rows[0]) + " |",
                "| " + " | ".join(["---"] * width) + " |",
            ]
            for r in rows[1:]:
                table_lines.append("| " + " | ".join(r) + " |")
            out.append("\n".join(table_lines))

    text = "\n\n".join(out)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip() + "\n"


def download_docx() -> dict[str, str]:
    paths = {}
    for name, doc_id in DOC_IDS.items():
        path = os.path.join(DOCS, f"{name}.docx")
        if not os.path.exists(path):
            print(f"  downloading {name}.docx")
            save_bytes(path, fetch(f"https://docs.google.com/document/d/{doc_id}/export?format=docx"))
        paths[name] = path
    return paths


def extract_docx_images(name: str, mapping: dict[str, str], out_dir: str, raw_dir: str) -> None:
    path = os.path.join(DOCS, f"{name}.docx")
    os.makedirs(raw_dir, exist_ok=True)
    with zipfile.ZipFile(path) as z:
        for member in z.namelist():
            if not member.startswith("word/media/"):
                continue
            base = os.path.basename(member)
            target = mapping.get(base)
            if not target:
                continue
            data = z.read(member)
            raw_path = os.path.join(raw_dir, base)
            save_bytes(raw_path, data)
            if target == "umsa-logo":
                dst = os.path.join(PUBLIC, "brand", "umsa-logo.png")
            elif name == "parte-i":
                dst = os.path.join(PUBLIC, "diagrams", "parte-i", f"{target}.png")
            elif name == "parte-ii":
                dst = os.path.join(PUBLIC, "diagrams", "estructurado", f"{target}.png")
            else:
                dst = os.path.join(PUBLIC, "diagrams", "poo", f"{target}.png")
            save_bytes(dst, data)
            if target == "umsa-logo":
                resize_png(dst, 128)
            print(f"  {name}: {base} -> {os.path.relpath(dst, ROOT)}")


def make_diagram_thumbs() -> None:
    for group in ("estructurado", "poo"):
        src_dir = os.path.join(PUBLIC, "diagrams", group)
        out_dir = os.path.join(src_dir, "thumbs")
        os.makedirs(out_dir, exist_ok=True)
        for filename in sorted(os.listdir(src_dir)):
            if not filename.endswith(".png"):
                continue
            webp(
                os.path.join(src_dir, filename),
                os.path.join(out_dir, filename.replace(".png", ".webp")),
                1200,
                86,
            )
            print(f"  thumb {group}/{filename.replace('.png', '.webp')}")


def export_drawio() -> None:
    drawio = os.path.join(SOURCE, "popular.drawio")
    if not os.path.exists(drawio):
        print("  downloading popular.drawio")
        save_bytes(drawio, fetch(f"https://drive.google.com/uc?export=download&id={DRAWIO_ID}"))
    pages = [p for p in PART2_MAP.values()]
    for index, name in enumerate(pages, start=1):
        svg_dir = os.path.join(SOURCE, "drawio-svg")
        os.makedirs(svg_dir, exist_ok=True)
        out = os.path.join(svg_dir, f"{name}.svg")
        cmd = [
            "drawio", "--export", "--format", "svg", "--page-index", str(index),
            "--size", "diagram", "--output", out, drawio,
        ]
        try:
            res = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, timeout=120)
            if res.returncode == 0 and os.path.exists(out):
                print(f"  drawio page {index} -> {name}.svg")
            else:
                print(f"  WARN drawio page {index} failed; PNG fallback remains")
        except Exception as exc:  # noqa: BLE001
            print(f"  WARN drawio page {index}: {exc}; PNG fallback remains")


def download_food() -> None:
    hero = os.path.join(SOURCE, "hero.jpg")
    chef = os.path.join(SOURCE, "chef.jpg")
    logo = os.path.join(SOURCE, "logo-popular.png")
    if not os.path.exists(hero):
        print("  downloading system hero")
        save_bytes(hero, fetch(f"{SYSTEM}/images/hero.jpg"))
    if not os.path.exists(chef):
        print("  downloading system chef")
        save_bytes(chef, fetch(f"{SYSTEM}/images/chef.jpg"))
    if not os.path.exists(logo):
        print("  downloading system logo")
        save_bytes(logo, fetch(f"{SYSTEM}/images/logo-popular.png"))

    webp(hero, os.path.join(PUBLIC, "food", "hero.webp"), 2000, 84)
    webp(hero, os.path.join(PUBLIC, "food", "hero-1400.webp"), 1400, 82)
    webp(hero, os.path.join(PUBLIC, "food", "hero-900.webp"), 900, 80)
    webp(chef, os.path.join(PUBLIC, "food", "chef.webp"), 1200, 82)
    webp(chef, os.path.join(PUBLIC, "food", "chef-900.webp"), 900, 82)
    webp(chef, os.path.join(PUBLIC, "food", "chef-600.webp"), 600, 82)
    webp(logo, os.path.join(PUBLIC, "brand", "popular-logo.webp"), 488, 88)

    commons = {
        "saltenas": (
            "https://upload.wikimedia.org/wikipedia/commons/2/2f/"
            "Salte%C3%B1as_en_Urbar%C3%AD_-_Santa_Cruz_de_la_Sierra%2C_Bolivia.jpg"
        ),
        "silpancho": (
            "https://upload.wikimedia.org/wikipedia/commons/c/c9/Silpancho_Cochabambino.jpg"
        ),
        "plato-paceno": (
            "https://upload.wikimedia.org/wikipedia/commons/e/e2/"
            "Plato_pace%C3%B1o_a_lo_gourmet.jpg"
        ),
        "aji-gallina": (
            "https://upload.wikimedia.org/wikipedia/commons/d/de/"
            "Aj%C3%AD_de_gallina_%28gourmet%29-b.jpg"
        ),
    }
    for name, url in commons.items():
        raw = os.path.join(SOURCE, f"wiki-{name}.jpg")
        if not os.path.exists(raw):
            print(f"  downloading Wikimedia {name}")
            try:
                save_bytes(raw, fetch(url))
                time.sleep(2)
            except Exception as exc:  # noqa: BLE001
                print(f"  WARN Wikimedia {name}: {exc}")
                continue
        webp(raw, os.path.join(PUBLIC, "food", f"{name}.webp"), 1600, 82)
        if name == "saltenas":
            webp(raw, os.path.join(PUBLIC, "food", "saltenas-800.webp"), 800, 82)
            webp(raw, os.path.join(PUBLIC, "food", "saltenas-1200.webp"), 1200, 82)


def screenshot_system() -> None:
    png = os.path.join(PUBLIC, "system", "preview.png")
    cmd = [
        "google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu",
        "--hide-scrollbars", "--window-size=1440,900", "--virtual-time-budget=6000",
        f"--screenshot={png}", f"{SYSTEM}/",
    ]
    try:
        subprocess.run(cmd, capture_output=True, text=True, timeout=120)
        if os.path.exists(png):
            webp(png, os.path.join(PUBLIC, "system", "preview.webp"), 1440, 82)
            webp(png, os.path.join(PUBLIC, "system", "preview-900.webp"), 900, 82)
            print("  system screenshot -> public/system/preview.webp")
        else:
            print("  WARN system screenshot not created")
    except Exception as exc:  # noqa: BLE001
        print(f"  WARN system screenshot: {exc}")


def write_content(doc_paths: dict[str, str]) -> None:
    for name, path in doc_paths.items():
        text = docx_text(path)
        out = os.path.join(CONTENT, f"{name}.md")
        with open(out, "w", encoding="utf-8") as fh:
            fh.write(text)
        print(f"  text {name}: {len(text)} chars -> src/content/{name}.md")


def write_credits() -> None:
    text = """# Créditos y fuentes

## Contenido académico
- Blog del proyecto: https://proyectosistemapopularcocinaboliviana.blogspot.com/
- Parte I: https://docs.google.com/document/d/1F_0d9vJeTP5hx4BlDVXOIq8HXC24SmUi
- Parte II: https://docs.google.com/document/d/10L-0RIAVLjqsIOPogtm2K_cbXOv1ZAd6
- Parte III: https://docs.google.com/document/d/1tbC2y3xZJadI1UCqhvLU1CJcGQ2zRXGa
- Draw.io: https://drive.google.com/file/d/104mxCroqHX5rGqHjc3vWNJdoP-FcZdGB/view
- Sistema: https://popular-vite.onrender.com/

Los diagramas originales y el texto pertenecen al equipo del proyecto de
Análisis y Diseño de Sistemas (UMSA, Carrera de Informática, 2026).

## Fotografía
- `hero.webp`, `chef.webp`, `popular-logo.webp`: Popular Cocina Boliviana,
  imágenes públicas del sistema web del restaurante. Uso académico.
- `saltenas.webp`: Ruditaly, «Salteñas en Urbarí - Santa Cruz de la Sierra,
  Bolivia», Wikimedia Commons, CC BY-SA 4.0.
- `silpancho.webp`: Alexander Vaca Rivas, «Silpancho Cochabambino»,
  Wikimedia Commons, CC BY-SA 4.0.
- `plato-paceno.webp`: Martha Astroña Escobar, «Plato paceño a lo gourmet»,
  Wikimedia Commons, CC BY-SA 4.0.
- `aji-gallina.webp`: Dtarazona, «Ají de gallina (gourmet)», Wikimedia Commons,
  dominio público.
- `system/preview.webp`: captura del sistema público de Popular Cocina Boliviana.

## Tipografía e iconografía
- Cormorant Garamond, Plus Jakarta Sans y JetBrains Mono: SIL Open Font License.
- Lucide: licencia ISC.

## Uso
Material elaborado para la presentación ejecutiva del proyecto universitario.
No se reclama propiedad sobre las fotografías de terceros; se incluyen con
atribución y carácter académico.
"""
    with open(os.path.join(ROOT, "CREDITS.md"), "w", encoding="utf-8") as fh:
        fh.write(text)


def main() -> None:
    print("1. Google Docs")
    paths = download_docx()
    print("2. Texto completo")
    write_content(paths)
    print("3. Imágenes de los DOCX")
    extract_docx_images("parte-i", PART1_MAP, os.path.join(PUBLIC, "diagrams", "parte-i"), os.path.join(RAW, "part1"))
    extract_docx_images("parte-ii", PART2_MAP, os.path.join(PUBLIC, "diagrams", "estructurado"), os.path.join(RAW, "part2"))
    extract_docx_images("parte-iii", PART3_MAP, os.path.join(PUBLIC, "diagrams", "poo"), os.path.join(RAW, "part3"))
    print("3b. Miniaturas WebP de diagramas")
    make_diagram_thumbs()
    print("4. Draw.io -> SVG")
    export_drawio()
    print("5. Fotografía")
    download_food()
    print("6. Captura del sistema")
    screenshot_system()
    print("7. Créditos")
    write_credits()
    print("Listo.")


if __name__ == "__main__":
    main()
