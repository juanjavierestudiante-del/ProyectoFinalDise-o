import { ArrowUpRight, FileText, GitBranch, CalendarRange } from 'lucide-react'
import { useState } from 'react'
import parteI from '../../content/parte-i.md?raw'
import { DOC_URLS } from '../../config'
import { brand, food } from '../../data/media'
import { cover, intro, metrics, timeline } from '../../data/project'
import { Dialog } from '../ui/Dialog'
import { DetailModal } from '../ui/DetailModal'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

const parteIBodyStart = parteI.indexOf('## Tabla de contenido')
const parteIBody = parteIBodyStart >= 0 ? parteI.slice(parteIBodyStart) : parteI

function ParteICover() {
  return (
    <section className="parte-i-cover" aria-label="Portada de la Parte I">
      <div className="parte-i-cover-top">
        <img
          src={brand.umsa}
          alt="Escudo de la Universidad Mayor de San Andrés"
          width={44}
          height={44}
        />
        <div className="parte-i-cover-institution">
          <span className="parte-i-cover-kicker">{cover.university}</span>
          <span>{cover.faculty}</span>
          <span>{cover.career}</span>
        </div>
      </div>
      <div className="parte-i-cover-main">
        <p className="eyebrow">Proyecto académico · {cover.subject}</p>
        <p className="parte-i-cover-title">{cover.title}</p>
        <p className="parte-i-cover-subtitle">{cover.subtitle}</p>
        <p className="parte-i-cover-company">{cover.company}</p>
      </div>
      <dl className="parte-i-cover-meta">
        <div>
          <dt>Materia</dt>
          <dd>{cover.subject}</dd>
        </div>
        <div>
          <dt>Docente</dt>
          <dd>{cover.teacher}</dd>
        </div>
        <div>
          <dt>Gestión</dt>
          <dd>{cover.year}</dd>
        </div>
        <div>
          <dt>Sede</dt>
          <dd>{cover.city}</dd>
        </div>
      </dl>
      <div className="parte-i-cover-members">
        <p className="eyebrow">Integrantes</p>
        <ul>
          {cover.members.map((member) => (
            <li key={member}>{member}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Introduction() {
  const [detailOpen, setDetailOpen] = useState(false)
  const [contextOpen, setContextOpen] = useState(false)
  const [treeOpen, setTreeOpen] = useState(false)
  const [ganttOpen, setGanttOpen] = useState(false)

  return (
    <section id="introduccion" className="section section-paper">
      <div className="container">
        <SectionHeader
          index="02"
          eyebrow={intro.eyebrow}
          title={intro.title}
          lede={intro.lede}
          actions={
            <button type="button" className="btn btn-outline" onClick={() => setDetailOpen(true)}>
              <FileText size={14} /> Leer Parte I completa
            </button>
          }
        />

        <div className="intro-grid">
          <Reveal className="intro-copy">
            <p className="text-[15px] leading-[1.8] text-[var(--muted)]">
              {intro.paragraphs[0]}
            </p>
            <button
              type="button"
              className="btn btn-outline mt-6"
              onClick={() => setContextOpen(true)}
            >
              <FileText size={14} /> Leer contexto completo
            </button>

            <div className="marquee mt-8" aria-hidden="true">
              <div className="marquee-track">
                {[...intro.facts, ...intro.facts].map((fact, index) => (
                  <span key={`${fact.label}-${index}`}>
                    {fact.label} · {fact.value}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="relative">
            <figure className="relative overflow-hidden border border-[var(--line)] bg-[var(--paper-2)]">
              <img
                src={food.saltenas.src}
                srcSet={food.saltenas.srcSet}
                sizes="(min-width: 900px) 520px, 100vw"
                alt={food.saltenas.alt}
                className="aspect-[4/5] w-full object-cover"
                width={1200}
                height={1285}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(17,15,13,.86)] to-transparent p-5 pt-16 text-[10px] uppercase tracking-[0.12em] text-[rgba(246,241,231,.72)]">
                Salteñas · imagen de referencia
                <span className="mt-1 block text-[8px] normal-case tracking-normal text-[rgba(246,241,231,.5)]">
                  {food.saltenas.credit}
                </span>
              </figcaption>
            </figure>

            <dl className="intro-facts">
              {intro.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal className="metric-grid mt-14">
          {metrics.map((metric) => (
            <div className="metric" key={metric.label}>
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
            </div>
          ))}
        </Reveal>

        <div className="problem-grid">
          {intro.problems.map((problem, index) => (
            <Reveal
              key={problem.number}
              as="article"
              className="problem-card"
              delay={index * 60}
              dataNumber={problem.number}
            >
              <div>
                <h3>{problem.title}</h3>
                <p>{problem.text}</p>
              </div>
              <span className="badge badge-terra">{problem.tag}</span>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow">Árbol de problemas</p>
            <h3 className="display-sm mt-4">
              El problema central no es la comida: es la coordinación.
            </h3>
            <p className="mt-5 max-w-xl text-[14px] leading-[1.7] text-[var(--muted)]">
              La gestión manual de pedidos y mesas, la ausencia de reservas y la
              desconexión con el registro de ventas producen esperas, errores y
              pérdida de datos. El árbol ordena causas y efectos para no diseñar
              sobre síntomas.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className="btn btn-primary" onClick={() => setTreeOpen(true)}>
                <GitBranch size={14} /> Ver árbol original
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setGanttOpen(true)}>
                <CalendarRange size={14} /> Ver planificación
              </button>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <button
              type="button"
              className="group relative block w-full overflow-hidden border border-[var(--line)] bg-[var(--paper-2)] text-left"
              onClick={() => setTreeOpen(true)}
              aria-label="Ver completo: árbol de problemas"
            >
              <img
                src="/diagrams/parte-i/arbol-problemas.png"
                alt="Árbol de problemas del restaurante Popular Cocina Boliviana"
                className="w-full object-cover transition duration-700 group-hover:scale-[1.02]"
                loading="lazy"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-[var(--ink)] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--paper)]">
                Ver completo <ArrowUpRight size={12} />
              </span>
            </button>
          </Reveal>
        </div>

        <div className="objectives">
          <Reveal>
            <p className="eyebrow">Propósito del estudio</p>
            <div className="objective-general mt-5">
              <span className="badge badge-gold">Objetivo general</span>
              <p>{intro.generalObjective}</p>
            </div>
            <div className="mt-6 border border-[var(--line)] p-5">
              <p className="mono text-[var(--muted)]">Plan de trabajo</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {timeline.slice(0, 4).map((item) => (
                  <span key={item.activity} className="badge">
                    {item.phase} · {item.dates}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <p className="mono text-[var(--terracotta-ink)]">Objetivos específicos</p>
            <ol className="objective-list mt-3">
              {intro.specificObjectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>

      <DetailModal
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        title="Parte I · Generalidades y marco teórico"
        size="wide"
        subtitle="Texto completo extraído de la documentación del proyecto"
        markdown={parteIBody}
        before={<ParteICover />}
        tableMinWidth={560}
        className="parte-i-doc"
        sourceUrl={DOC_URLS.parteI}
        sourceLabel="Google Docs · Parte I"
      />

      <DetailModal
        open={contextOpen}
        onClose={() => setContextOpen(false)}
        title="Contexto · Popular Cocina Boliviana"
        subtitle="Introducción, antecedentes y problema"
        markdown={`## Contexto\n\n${intro.paragraphs.join('\n\n')}`}
        sourceUrl={DOC_URLS.parteI}
        sourceLabel="Google Docs · Parte I"
      />

      <Dialog
        open={treeOpen}
        onClose={() => setTreeOpen(false)}
        title="Árbol de problemas"
        subtitle="Fuente: blog del proyecto · Parte I"
      >
        <div
          className="parte-i-figure-scroll"
          role="region"
          aria-label="Árbol de problemas. Desliza dentro de la imagen para recorrerla."
          tabIndex={0}
        >
          <img
            src="/diagrams/parte-i/arbol-problemas.png"
            alt="Árbol de problemas del restaurante Popular Cocina Boliviana"
            className="w-full"
          />
        </div>
        <p className="mt-3 text-[11px] text-[var(--muted)] md:hidden">
          Desliza dentro de la imagen para recorrer el árbol.
        </p>
        <p className="mt-4 text-[13px] leading-relaxed text-[var(--muted)]">
          Problema central: gestión manual de pedidos y mesas, sin servicio de
          reservas y sin conexión con el registro de ventas. Efecto final:
          disminución de la satisfacción del cliente y de los ingresos.
        </p>
      </Dialog>

      <Dialog
        open={ganttOpen}
        onClose={() => setGanttOpen(false)}
        title="Planificación del proyecto"
        subtitle="Diagrama de Gantt · octubre–diciembre 2026"
      >
        <div
          className="parte-i-figure-scroll"
          role="region"
          aria-label="Diagrama de Gantt. Desliza dentro de la imagen para recorrerla."
          tabIndex={0}
        >
          <img
            src="/diagrams/parte-i/gantt.png"
            alt="Diagrama de Gantt del proyecto"
            className="w-full"
          />
        </div>
        <p className="mt-3 text-[11px] text-[var(--muted)] md:hidden">
          Desliza dentro de la imagen para recorrer la planificación.
        </p>
        <p className="mt-4 text-[13px] leading-relaxed text-[var(--muted)]">
          El trabajo se organiza en cuatro fases entre el 24 y el 29 de octubre
          de 2026. La defensa está prevista para el 8 de diciembre de 2026.
        </p>
      </Dialog>
    </section>
  )
}
