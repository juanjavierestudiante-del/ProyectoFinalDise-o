import { useState } from 'react'
import { BLOG_URL, DOC_URLS, SYSTEM_URL } from '../../config'
import { imageCredits } from '../../data/media'
import { cover } from '../../data/project'
import { Dialog } from '../ui/Dialog'

export function Footer() {
  const [creditsOpen, setCreditsOpen] = useState(false)

  return (
    <footer className="footer">
      <div className="container footer-main">
        <div>
          <p className="eyebrow">Proyecto académico · UMSA 2026</p>
          <h2 className="footer-title mt-5">
            Popular
            <br />
            <em>Cocina Boliviana.</em>
          </h2>
          <p className="mt-5 max-w-md text-[13px] leading-relaxed text-[var(--muted-light)]">
            Sistema web de gestión de pedidos y reservas. Análisis y Diseño de
            Sistemas · Carrera de Informática · Facultad de Ciencias Puras y
            Naturales.
          </p>
          <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted-light)]">
            {cover.teacher} · {cover.year} · La Paz, Bolivia
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h3>Fuentes</h3>
            <a href={BLOG_URL} target="_blank" rel="noreferrer">
              Blog del proyecto
            </a>
            <a href={DOC_URLS.parteI} target="_blank" rel="noreferrer">
              Parte I · Generalidades
            </a>
            <a href={DOC_URLS.parteII} target="_blank" rel="noreferrer">
              Parte II · Análisis y diseño estructurado
            </a>
            <a href={DOC_URLS.parteIII} target="_blank" rel="noreferrer">
              Parte III · POO
            </a>
            <a href={DOC_URLS.drawio} target="_blank" rel="noreferrer">
              Archivo Draw.io
            </a>
          </div>
          <div>
            <h3>Proyecto</h3>
            <a href={SYSTEM_URL} target="_blank" rel="noreferrer">
              Sistema en vivo
            </a>
            <button type="button" onClick={() => setCreditsOpen(true)} className="footer-credits">
              Créditos de imágenes
            </button>
            <a href="#caratula">Volver al inicio</a>
            <a href="https://www.instagram.com/popularbolivia/" target="_blank" rel="noreferrer">
              @popularbolivia
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>Presentación ejecutiva · {cover.year}</span>
        <span>Contenido académico del equipo · imágenes con atribución</span>
      </div>

      <Dialog
        open={creditsOpen}
        onClose={() => setCreditsOpen(false)}
        title="Créditos y fuentes"
        subtitle="Fotografía, diagramas y contenido"
      >
        <div className="prose">
          <h3>Contenido académico</h3>
          <p>
            Blog, documentos y diagramas del equipo del proyecto de Análisis y
            Diseño de Sistemas. Los enlaces originales están en el pie de página.
          </p>
          <h3>Fotografía</h3>
          <ul>
            {imageCredits.map((credit) => (
              <li key={credit}>{credit}</li>
            ))}
          </ul>
          <h3>Tipografía e iconografía</h3>
          <p>
            Cormorant Garamond, Plus Jakarta Sans y JetBrains Mono (SIL Open Font
            License). Lucide (ISC).
          </p>
          <p>
            Material elaborado con fines académicos. No se reclama propiedad sobre
            las fotografías de terceros.
          </p>
        </div>
      </Dialog>
    </footer>
  )
}
