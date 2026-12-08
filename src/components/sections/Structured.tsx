import { BookOpen, Search } from 'lucide-react'
import { useState } from 'react'
import parteII from '../../content/parte-ii.md?raw'
import { DOC_URLS } from '../../config'
import {
  allDiagrams,
  diagramMobileWidth,
  structuredByTab,
  structuredDiagramTabs,
  type Diagram,
  type StructuredTab,
} from '../../data/diagrams'
import { dataDictionary, events } from '../../data/der'
import { useNavigation } from '../../context/NavigationContext'
import { ContextDiagram } from '../diagrams/ContextDiagram'
import { DFD0Diagram } from '../diagrams/DFD0Diagram'
import { ERDiagram } from '../diagrams/ERDiagram'
import { DiagramCard } from '../ui/DiagramCard'
import { DiagramViewport } from '../ui/DiagramViewport'
import { DiagramLightbox } from '../ui/DiagramLightbox'
import { DetailModal } from '../ui/DetailModal'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'
import { Tabs } from '../ui/Tabs'

type PanelProps = {
  onOpen: (diagram: Diagram) => void
  onDetail: (diagram: Diagram) => void
}

function AmbientalPanel({ onOpen, onDetail }: PanelProps) {
  const context = structuredByTab('ambiental')[0]

  return (
    <div className="grid gap-6">
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="card">
          <span className="badge badge-terra">Síntesis del equipo</span>
          <p className="mono mt-5 text-[var(--muted)]">Declaración de propósitos</p>
          <p className="mt-4 font-display text-[clamp(1.5rem,2.4vw,2.3rem)] leading-[1.15]">
            El sistema web de gestión de pedidos y reservas de Popular Cocina
            Boliviana centraliza la operación de salón, cocina y caja: permite
            reservar mesas, registrar pedidos, coordinar la preparación, cobrar y
            emitir comprobantes, administrar menú, mesas y personal, y generar
            reportes para decidir con datos.
          </p>
          <p className="mt-5 text-[12px] leading-relaxed text-[var(--muted)]">
            No está publicada como texto en el blog. Se reconstruyó a partir del
            objetivo general, los requisitos y el alcance del proyecto. El
            diagrama de contexto sí es original de la Parte II.
          </p>
        </Reveal>

        <Reveal delay={100} className="card">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="mono text-[var(--muted)]">Lista de acontecimientos</p>
            <span className="badge badge-terra">Síntesis</span>
          </div>
          <div className="mt-5 grid gap-0">
            {events.map((event, index) => (
              <div
                key={event.trigger}
                className="grid grid-cols-[28px_1fr] gap-3 border-b border-[var(--line)] py-3 last:border-0"
              >
                <span className="font-mono text-[10px] text-[var(--terracotta-ink)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="text-[12px] font-semibold text-[var(--ink)]">{event.trigger}</p>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed text-[var(--muted)]">
                    {event.response}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal className="diagram-feature">
        <DiagramViewport
          label={context.title}
          minWidth={diagramMobileWidth(context)}
          onOpen={() => onOpen(context)}
        >
          <ContextDiagram />
        </DiagramViewport>
        <div className="diagram-body">
          <div>
            <span className="badge badge-gold">Original + recreación animada</span>
            <h3 className="mt-4">Diagrama de contexto</h3>
            <p className="mt-3">{context.caption}</p>
            <p className="mt-3 text-[11px] text-[var(--muted)]">
              El SVG se dibuja al hacer scroll. La imagen original está disponible
              en el visor con zoom.
            </p>
          </div>
          <div className="diagram-actions mt-4">
            <button type="button" className="btn btn-primary" onClick={() => onOpen(context)}>
              Ver original
            </button>
            <button type="button" className="btn btn-outline" onClick={() => onDetail(context)}>
              Detalle
            </button>
          </div>
        </div>
      </Reveal>
    </div>
  )
}

function ComportamientoPanel({ onOpen, onDetail }: PanelProps) {
  const [query, setQuery] = useState('')
  const dfd0 = structuredByTab('comportamiento').find((d) => d.id === 'dfd-0')
  const dfd1 = structuredByTab('comportamiento').filter((d) => d.id.startsWith('dfd-1'))
  const dfd2 = structuredByTab('comportamiento').filter((d) => d.id.startsWith('dfd-2'))
  const filtered = dataDictionary.filter(
    (item) =>
      item.entity.toLowerCase().includes(query.toLowerCase()) ||
      item.fields.some((field) => field.toLowerCase().includes(query.toLowerCase())),
  )

  return (
    <div className="grid gap-6">
      {dfd0 ? (
        <Reveal className="diagram-feature">
          <DiagramViewport
            label="DFD Nivel 0"
            minWidth={680}
            onOpen={() => onOpen(dfd0)}
          >
            <DFD0Diagram />
          </DiagramViewport>
          <div className="diagram-body">
            <div>
              <span className="badge badge-gold">Original + recreación animada</span>
              <h3 className="mt-4">DFD Nivel 0</h3>
              <p className="mt-3">{dfd0.caption}</p>
            </div>
            <div className="diagram-actions mt-4">
              <button type="button" className="btn btn-primary" onClick={() => onOpen(dfd0)}>
                Ver original
              </button>
              <button type="button" className="btn btn-outline" onClick={() => onDetail(dfd0)}>
                Detalle
              </button>
            </div>
          </div>
        </Reveal>
      ) : null}

      <div>
        <div className="theory-block-head">
          <h3>DFD Nivel 1</h3>
          <span>04 procesos · Clientes y reservas · Pedidos · Facturación y pagos · Menú y personal</span>
        </div>
        <div className="diagram-grid">
          {dfd1.map((diagram, index) => (
            <Reveal key={diagram.id} delay={index * 40}>
              <DiagramCard diagram={diagram} onOpen={onOpen} onDetail={onDetail} />
            </Reveal>
          ))}
        </div>
      </div>

      <div>
        <div className="theory-block-head">
          <h3>DFD Nivel 2</h3>
          <span>06 descomposiciones · reserva, pedido, menú, factura, pago y cargos</span>
        </div>
        <div className="diagram-grid">
          {dfd2.map((diagram, index) => (
            <Reveal key={diagram.id} delay={index * 40}>
              <DiagramCard diagram={diagram} onOpen={onOpen} onDetail={onDetail} />
            </Reveal>
          ))}
        </div>
      </div>

      <div>
        <div className="theory-block-head">
          <h3>Modelo entidad-relación y diccionario de datos</h3>
          <span className="badge badge-terra">Síntesis · no publicado en el blog</span>
        </div>
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="diagram-card">
            <div className="diagram-stage">
              <ERDiagram />
            </div>
            <div className="diagram-body">
              <h3>Modelo entidad-relación reconstruido</h3>
              <p>
                El blog menciona 17 tablas y publica el diagrama de clases, pero no
                el DER. Esta síntesis expone 10 entidades principales y sus
                relaciones 1—N para sostener el modelo relacional; las 7 tablas
                restantes no están documentadas en el blog.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100} className="card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="mono text-[var(--muted)]">Diccionario de datos</p>
              <span className="badge badge-terra">Síntesis</span>
            </div>
            <label className="mt-4 flex items-center gap-2 border border-[var(--line)] px-3 py-2">
              <Search size={14} className="text-[var(--muted)]" />
              <span className="sr-only">Buscar entidad o campo</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar entidad o campo…"
                className="w-full bg-transparent text-[12px] outline-none placeholder:text-[var(--muted)]"
              />
            </label>
            <div
              className="mt-3 max-h-[420px] overflow-auto border border-[var(--line)]"
              role="region"
              aria-label="Diccionario de datos"
              tabIndex={0}
            >
              <table className="w-full border-collapse text-left text-[11.5px]">
                <thead className="sticky top-0 bg-[var(--paper-2)]">
                  <tr>
                    <th className="border-b border-[var(--line)] p-2 font-mono text-[9px] uppercase tracking-[0.1em]">
                      Entidad
                    </th>
                    <th className="border-b border-[var(--line)] p-2 font-mono text-[9px] uppercase tracking-[0.1em]">
                      Campos principales
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item) => (
                    <tr key={item.entity} className="border-b border-[var(--line)] last:border-0">
                      <td className="p-2 align-top font-semibold text-[var(--ink)]">{item.entity}</td>
                      <td className="p-2 align-top text-[var(--muted)]">{item.fields.join(' · ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[10.5px] leading-relaxed text-[var(--muted)]">
              Reconstruido a partir del diagrama de clases, los requisitos y la
              mención de 17 tablas. Expone 10 entidades principales y no se
              presenta como el DER oficial.
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  )
}

export function Structured() {
  const { structuredTab, setStructuredTab } = useNavigation()
  const [lightbox, setLightbox] = useState<Diagram | null>(null)
  const [detail, setDetail] = useState<Diagram | null>(null)
  const [docOpen, setDocOpen] = useState(false)

  const lightboxIndex = lightbox ? allDiagrams.findIndex((d) => d.id === lightbox.id) : 0

  return (
    <section id="estructurado" className="section section-paper">
      <div className="container">
        <SectionHeader
          index="04"
          eyebrow="04 · Análisis y diseño estructurado"
          title={
            <>
              Procesos, datos y acontecimientos.
              <br />
              El restaurante visto como <em>flujo.</em>
            </>
          }
          lede="El Análisis Estructurado de Yourdon ordena el sistema en procesos, flujos y datos. Primero el modelo ambiental —qué hace el sistema y con quién— y después el modelo de comportamiento —cómo se descompone y qué datos mueve."
          actions={
            <button type="button" className="btn btn-outline" onClick={() => setDocOpen(true)}>
              <BookOpen size={14} /> Leer Parte II
            </button>
          }
        />

        <Tabs
          items={structuredDiagramTabs}
          value={structuredTab}
          onChange={(id) => setStructuredTab(id as StructuredTab)}
          label="Submodelos del análisis y diseño estructurado"
          groupId="structured"
        />

        <div
          className="tab-panel"
          role="tabpanel"
          id={`structured-panel-${structuredTab}`}
          aria-labelledby={`structured-tab-${structuredTab}`}
          key={structuredTab}
        >
          {structuredTab === 'ambiental' ? (
            <AmbientalPanel onOpen={setLightbox} onDetail={setDetail} />
          ) : (
            <ComportamientoPanel onOpen={setLightbox} onDetail={setDetail} />
          )}
        </div>
      </div>

      <DiagramLightbox
        diagram={lightbox}
        index={lightboxIndex}
        total={allDiagrams.length}
        onClose={() => setLightbox(null)}
      />

      <DetailModal
        open={Boolean(detail)}
        onClose={() => setDetail(null)}
        title={detail?.title ?? 'Diagrama'}
        subtitle={detail?.source}
        markdown={
          detail
            ? `## ${detail.title}\n\n${detail.caption}\n\n**Fuente:** ${detail.source}\n\n> El diagrama original está disponible en el visor con zoom.`
            : ''
        }
        sourceUrl={DOC_URLS.parteII}
        sourceLabel="Google Docs · Parte II"
      />

      <DetailModal
        open={docOpen}
        onClose={() => setDocOpen(false)}
        title="Parte II · Análisis y diseño estructurado"
        size="wide"
        subtitle="Texto completo y referencia a los diagramas"
        markdown={parteII}
        sourceUrl={DOC_URLS.parteII}
        sourceLabel="Google Docs · Parte II"
      />
    </section>
  )
}
