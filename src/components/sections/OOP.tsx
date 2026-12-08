import { BookOpen, Boxes, Play } from 'lucide-react'
import { useState } from 'react'
import parteIII from '../../content/parte-iii.md?raw'
import { DOC_URLS } from '../../config'
import { classCards, stateFlows, type ClassCard } from '../../data/classes'
import {
  allDiagrams,
  diagramMobileWidth,
  diagramThumb,
  oopByTab,
  oopDiagramTabs,
  type Diagram,
  type OopTab,
} from '../../data/diagrams'
import { actors } from '../../data/project'
import { useNavigation } from '../../context/NavigationContext'
import { ClassDiagram } from '../diagrams/ClassDiagram'
import { SequenceDiagram } from '../diagrams/SequenceDiagram'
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
  onClass: (item: ClassCard) => void
}

type PanelHeadProps = {
  number: string
  title: string
  hint: string
  parent?: string
}

function PanelHead({ number, title, hint, parent }: PanelHeadProps) {
  return (
    <div className="border-b border-[var(--line-light)] pb-4">
      <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--muted-light)]">
        {parent ?? `Sección ${number}`}
      </p>
      <h3 className="mt-2 font-display text-[clamp(1.7rem,2.6vw,2.35rem)] leading-tight text-[var(--paper)]">
        <span className="mr-2 font-mono text-[11px] tracking-[0.08em] text-[var(--gold-2)]">
          {number}
        </span>
        {title}
      </h3>
      <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted-light)]">{hint}</p>
    </div>
  )
}

function CasosUsoPanel({ onOpen, onDetail }: PanelProps) {
  const diagram = oopByTab('casos-uso')[0]

  return (
    <div className="grid gap-6">
      <PanelHead
        number="3.3"
        title="Modelo de casos de uso"
        hint="Actores y funcionalidades del sistema"
      />
      <Reveal className="diagram-feature">
        <DiagramViewport
          label={diagram.title}
          minWidth={diagramMobileWidth(diagram)}
          onOpen={() => onOpen(diagram)}
        >
          <img src={diagramThumb(diagram)} alt={diagram.alt} loading="lazy" decoding="async" />
        </DiagramViewport>
        <div className="diagram-body">
          <span className="badge badge-gold">Original del blog · Parte III</span>
          <h3 className="mt-4">Diagrama de casos de uso</h3>
          <p className="mt-3">{diagram.caption}</p>
          <div className="diagram-actions mt-4">
            <button type="button" className="btn btn-primary" onClick={() => onOpen(diagram)}>
              Ver original
            </button>
            <button type="button" className="btn btn-outline" onClick={() => onDetail(diagram)}>
              Detalle
            </button>
          </div>
        </div>
      </Reveal>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {actors.map((actor, index) => (
          <Reveal key={actor.name} className="card" delay={index * 40}>
            <span className="card-number">Actor 0{index + 1}</span>
            <h4 className="mt-4 font-display text-[1.6rem]">{actor.name}</h4>
            <p className="card-copy">{actor.description}</p>
            <p className="mt-4 border-t border-[var(--line-light)] pt-3 font-mono text-[8.5px] uppercase tracking-[0.1em] text-[var(--gold-2)]">
              {actor.goal}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

function ClasesPanel({ onOpen, onDetail, onClass }: PanelProps) {
  const diagram = oopByTab('clases')[0]

  return (
    <div className="grid gap-6">
      <PanelHead
        number="3.4"
        title="Modelo estructural: diagrama de clases"
        hint="Atributos, métodos y relaciones"
      />
      <Reveal className="diagram-feature">
        <DiagramViewport
          label="Diagrama de clases"
          minWidth={920}
          onOpen={() => onOpen(diagram)}
        >
          <ClassDiagram />
        </DiagramViewport>
        <div className="diagram-body">
          <span className="badge badge-gold">Original + síntesis visual</span>
          <h3 className="mt-4">Diagrama de clases</h3>
          <p className="mt-3">{diagram.caption}</p>
          <p className="mt-3 text-[11px] text-[var(--muted-light)]">
            El SVG dibuja las clases y relaciones principales al hacer scroll. El
            diagrama completo, con las 16 clases, está en el visor.
          </p>
          <div className="diagram-actions mt-4">
            <button type="button" className="btn btn-primary" onClick={() => onOpen(diagram)}>
              Ver original
            </button>
            <button type="button" className="btn btn-outline" onClick={() => onDetail(diagram)}>
              Detalle
            </button>
          </div>
        </div>
      </Reveal>

      <div>
        <div className="theory-block-head border-[var(--line-light)]">
          <h3 className="text-[var(--paper)]">Clases inspeccionables</h3>
          <span>Atributos · métodos · relaciones</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {classCards.map((item, index) => (
            <Reveal key={item.name} delay={index * 30}>
              <button
                type="button"
                className="card w-full text-left"
                onClick={() => onClass(item)}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="card-number">{item.kind}</span>
                  <span className="font-mono text-[9px] text-[var(--muted-light)]">
                    {item.fields.length} campos
                  </span>
                </div>
                <h4 className="mt-4 font-display text-[1.7rem]">{item.name}</h4>
                <ul className="mt-3 grid gap-1">
                  {item.fields.slice(0, 3).map((field) => (
                    <li key={field} className="font-mono text-[9.5px] text-[var(--muted-light)]">
                      - {field}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-[var(--line-light)] pt-3 text-[11px] leading-relaxed text-[var(--muted-light)]">
                  {item.relations}
                </p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}

function SecuenciaPanel({ onOpen, onDetail }: PanelProps) {
  const featured = oopByTab('secuencia').find((d) => d.id === 'secuencia-reserva')!
  const others = oopByTab('secuencia').filter((d) => d.id !== 'secuencia-reserva')

  return (
    <div className="grid gap-6">
      <PanelHead
        parent="3.5 · Diagramas de comportamiento"
        number="3.5.1"
        title="Diagramas de secuencia"
        hint="Interacción entre objetos: reserva, pedido y cobro"
      />
      <Reveal className="diagram-feature">
        <DiagramViewport
          label="Diagrama de secuencia"
          minWidth={900}
          onOpen={() => onOpen(featured)}
        >
          <SequenceDiagram />
        </DiagramViewport>
        <div className="diagram-body">
          <span className="badge badge-gold">Original + recreación animada</span>
          <h3 className="mt-4">Diagrama de secuencia · Reservar mesa (CU-03)</h3>
          <p className="mt-3">{featured.caption}</p>
          <div className="diagram-actions mt-4">
            <button type="button" className="btn btn-primary" onClick={() => onOpen(featured)}>
              Ver original
            </button>
            <button type="button" className="btn btn-outline" onClick={() => onDetail(featured)}>
              Detalle
            </button>
          </div>
        </div>
      </Reveal>

      <div>
        <div className="theory-block-head border-[var(--line-light)]">
          <h3 className="text-[var(--paper)]">Otros diagramas de secuencia</h3>
          <span>Pedido/cocina y cobro/comprobante</span>
        </div>
        <div className="diagram-grid">
          {others.map((diagram, index) => (
            <Reveal key={diagram.id} delay={index * 50}>
              <DiagramCard diagram={diagram} onOpen={onOpen} onDetail={onDetail} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}

function EstadosPanel({ onOpen, onDetail }: PanelProps) {
  const diagrams = oopByTab('estados')

  return (
    <div className="grid gap-6">
      <PanelHead
        parent="3.5 · Diagramas de comportamiento"
        number="3.5.2"
        title="Diagramas de estados"
        hint="Ciclo de vida de Reserva, Pedido y Mesa"
      />
      <div className="grid gap-3 lg:grid-cols-3">
        {stateFlows.map((flow, index) => (
          <Reveal key={flow.title} className="card" delay={index * 40}>
            <span className="card-number">Ciclo de vida</span>
            <h4 className="mt-4 font-display text-[1.8rem]">{flow.title}</h4>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {flow.states.map((state) => (
                <span
                  key={state}
                  className="border border-[var(--line-light)] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-[var(--muted-light)]"
                >
                  {state}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[11.5px] leading-relaxed text-[var(--muted-light)]">
              {flow.note}
            </p>
          </Reveal>
        ))}
      </div>

      <div className="diagram-grid">
        {diagrams.map((diagram, index) => (
          <Reveal key={diagram.id} delay={index * 40}>
            <DiagramCard diagram={diagram} onOpen={onOpen} onDetail={onDetail} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}

function ActividadesPanel({ onOpen, onDetail }: PanelProps) {
  const diagrams = oopByTab('actividades')
  return (
    <div className="grid gap-6">
      <PanelHead
        parent="3.5 · Diagramas de comportamiento"
        number="3.5.3"
        title="Diagramas de actividades"
        hint="Reserva, pedido, cocina y cobro"
      />
      <div className="grid gap-3 md:grid-cols-2">
        <Reveal className="card">
          <Play size={18} className="text-[var(--gold)]" />
          <h4 className="mt-4 font-display text-[1.7rem]">Parte A · Reserva y llegada</h4>
          <p className="mt-3 text-[12px] leading-relaxed text-[var(--muted-light)]">
            El cliente solicita la reserva; el sistema decide si hay mesa o propone
            otro horario. Al llegar, el mesero verifica la reserva y la mesa pasa a
            ocupada.
          </p>
        </Reveal>
        <Reveal className="card" delay={60}>
          <Boxes size={18} className="text-[var(--gold)]" />
          <h4 className="mt-4 font-display text-[1.7rem]">Parte B · Pedido, cocina y cobro</h4>
          <p className="mt-3 text-[12px] leading-relaxed text-[var(--muted-light)]">
            La comanda aparece en cocina, el cocinero marca listo, el mesero sirve y
            el jefe de turno cobra, emite el comprobante, registra la venta y libera
            la mesa.
          </p>
        </Reveal>
      </div>
      <div className="diagram-grid">
        {diagrams.map((diagram, index) => (
          <Reveal key={diagram.id} delay={index * 50}>
            <DiagramCard diagram={diagram} onOpen={onOpen} onDetail={onDetail} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}

function ArquitecturaPanel({ onOpen, onDetail }: PanelProps) {
  const diagrams = oopByTab('arquitectura')
  return (
    <div className="grid gap-6">
      <PanelHead
        number="3.6"
        title="Arquitectura del sistema"
        hint="Componentes y despliegue"
      />
      <div className="grid gap-3 md:grid-cols-3">
        {[
          ['Presentación', 'Portal del cliente y paneles por rol.'],
          ['Lógica de negocio', 'Reservas, pedidos, cocina, pagos, menú y reportes.'],
          ['Datos', 'PostgreSQL con 17 tablas oficiales y claves foráneas.'],
        ].map(([title, copy], index) => (
          <Reveal key={title} className="card" delay={index * 40}>
            <span className="card-number">Capa 0{index + 1}</span>
            <h4 className="mt-4 font-display text-[1.6rem]">{title}</h4>
            <p className="mt-3 text-[12px] leading-relaxed text-[var(--muted-light)]">{copy}</p>
          </Reveal>
        ))}
      </div>
      <div className="diagram-grid">
        {diagrams.map((diagram, index) => (
          <Reveal key={diagram.id} delay={index * 50}>
            <DiagramCard diagram={diagram} onOpen={onOpen} onDetail={onDetail} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}

export function OOP() {
  const { oopTab, setOopTab } = useNavigation()
  const [lightbox, setLightbox] = useState<Diagram | null>(null)
  const [detail, setDetail] = useState<Diagram | null>(null)
  const [classDetail, setClassDetail] = useState<ClassCard | null>(null)
  const [docOpen, setDocOpen] = useState(false)

  const lightboxIndex = lightbox ? allDiagrams.findIndex((d) => d.id === lightbox.id) : 0

  const panelProps: PanelProps = {
    onOpen: setLightbox,
    onDetail: setDetail,
    onClass: setClassDetail,
  }

  return (
    <section id="poo" className="section section-dark">
      <div className="container">
        <SectionHeader
          index="05"
          eyebrow="05 · Análisis y Diseño Orientado a Objetos"
          title={
            <>
              Objetos, mensajes y estados.
              <br />
              El restaurante visto como <em>colaboración.</em>
            </>
          }
          lede="UML modela el sistema desde las clases y su comportamiento. Los actores se convierten en roles, las mesas y reservas en objetos con ciclo de vida, y los pedidos en colaboraciones entre salón, cocina y caja."
          actions={
            <button type="button" className="btn btn-outline" onClick={() => setDocOpen(true)}>
              <BookOpen size={14} /> Leer Parte III
            </button>
          }
        />

        <Tabs
          items={oopDiagramTabs}
          value={oopTab}
          onChange={(id) => setOopTab(id as OopTab)}
          label="Submodelos del análisis orientado a objetos"
          groupId="oop"
        />

        <div
          className="tab-panel"
          role="tabpanel"
          id={`oop-panel-${oopTab}`}
          aria-labelledby={`oop-tab-${oopTab}`}
          key={oopTab}
        >
          {oopTab === 'casos-uso' ? <CasosUsoPanel {...panelProps} /> : null}
          {oopTab === 'clases' ? <ClasesPanel {...panelProps} /> : null}
          {oopTab === 'secuencia' ? <SecuenciaPanel {...panelProps} /> : null}
          {oopTab === 'estados' ? <EstadosPanel {...panelProps} /> : null}
          {oopTab === 'actividades' ? <ActividadesPanel {...panelProps} /> : null}
          {oopTab === 'arquitectura' ? <ArquitecturaPanel {...panelProps} /> : null}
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
        sourceUrl={DOC_URLS.parteIII}
        sourceLabel="Google Docs · Parte III"
      />

      <DetailModal
        open={Boolean(classDetail)}
        onClose={() => setClassDetail(null)}
        title={classDetail?.name ?? 'Clase'}
        subtitle={`${classDetail?.kind ?? ''} · Parte III`}
        markdown={
          classDetail
            ? `## ${classDetail.name}\n\n**Tipo:** ${classDetail.kind}\n\n### Atributos\n\n${classDetail.fields
                .map((field) => `- \`${field}\``)
                .join('\n')}\n\n### Métodos\n\n${classDetail.methods
                .map((method) => `- \`${method}\``)
                .join('\n')}\n\n### Relaciones\n\n${classDetail.relations}`
            : ''
        }
        sourceUrl={DOC_URLS.parteIII}
        sourceLabel="Google Docs · Parte III"
      />

      <DetailModal
        open={docOpen}
        onClose={() => setDocOpen(false)}
        title="Parte III · Análisis y diseño orientado a objetos"
        size="wide"
        subtitle="Texto completo del documento"
        markdown={parteIII}
        sourceUrl={DOC_URLS.parteIII}
        sourceLabel="Google Docs · Parte III"
      />
    </section>
  )
}
