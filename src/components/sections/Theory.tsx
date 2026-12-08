import {
  BarChart3,
  CalendarCheck,
  ChefHat,
  ClipboardList,
  ExternalLink,
  ReceiptText,
  Settings2,
} from 'lucide-react'
import { SYSTEM_URL } from '../../config'
import {
  architecture,
  methodology,
  modules,
  stack,
  systemRoles,
} from '../../data/project'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

const iconMap = {
  CalendarCheck,
  ClipboardList,
  ChefHat,
  ReceiptText,
  Settings2,
  BarChart3,
} as const

export function Theory() {
  return (
    <section id="marco-teorico" className="section section-cream">
      <div className="container">
        <SectionHeader
          index="03"
          eyebrow="03 · Marco teórico"
          title={
            <>
              Qué diseñamos, con qué lo diseñamos
              <br />
              y sobre qué tecnología vive.
            </>
          }
          lede="El proyecto combina dos paradigmas —Análisis Estructurado y UML— para producir un diseño verificable. La implementación publicada usa React, Supabase y Render; la documentación describe la arquitectura lógica en tres capas."
        />

        <div className="theory-block">
          <div className="theory-block-head">
            <h3>Qué diseñamos</h3>
            <span>06 módulos · 14 requisitos funcionales</span>
          </div>
          <div className="module-grid">
            {modules.map((module, index) => {
              const Icon = iconMap[module.icon as keyof typeof iconMap] ?? Settings2
              return (
                <Reveal key={module.id} className="module-card" delay={index * 40}>
                  <span className="module-index">0{index + 1}</span>
                  <span className="module-icon">
                    <Icon size={18} strokeWidth={1.5} />
                  </span>
                  <h4>{module.title}</h4>
                  <p>{module.description}</p>
                </Reveal>
              )
            })}
          </div>
        </div>

        <div className="theory-block">
          <div className="theory-block-head">
            <h3>Con qué diseñamos</h3>
            <span>Metodologías y herramientas</span>
          </div>
          <div className="method-grid">
            {methodology.paradigms.map((item, index) => (
              <Reveal key={item.title} className="method-card" delay={index * 50}>
                <p className="mono text-[var(--terracotta-ink)]">0{index + 1}</p>
                <h4 className="mt-3">{item.title}</h4>
                <p>{item.detail}</p>
              </Reveal>
            ))}
          </div>
          <div className="tool-tags">
            {methodology.tools.map((tool) => (
              <span className="tool-tag" key={tool}>
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="theory-block">
          <div className="theory-block-head">
            <h3>Stack del sistema</h3>
            <span>Verificado en el sistema publicado</span>
          </div>
          <div className="stack-grid">
            {stack.map((item, index) => (
              <Reveal key={item.name} className="stack-row" delay={index * 30}>
                <div>
                  <h4>{item.name}</h4>
                  <p>{item.note}</p>
                </div>
                <span>{item.category}</span>
              </Reveal>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="badge badge-gold">Stack inferido del bundle público</span>
            <span className="text-[11px] text-[var(--muted)]">
              React + Vite + React Router + Lucide + Supabase/Postgres + Render
            </span>
            <a className="btn btn-ghost ml-auto" href={SYSTEM_URL} target="_blank" rel="noreferrer">
              Abrir sistema <ExternalLink size={12} />
            </a>
          </div>
        </div>

        <div className="theory-block">
          <div className="theory-block-head">
            <h3>Arquitectura lógica</h3>
            <span>Tres capas · implementación BaaS</span>
          </div>
          <div className="arch-grid">
            {architecture.map((layer, index) => (
              <Reveal key={layer.layer} className="arch-layer" delay={index * 50}>
                <span className="mono">Capa 0{index + 1}</span>
                <h4>{layer.layer}</h4>
                <p>{layer.content}</p>
                <small>{layer.note}</small>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 grid gap-6 border border-[var(--line)] p-5 md:grid-cols-[0.8fr_1.2fr] md:items-start">
            <div>
              <p className="eyebrow">Implementación publicada</p>
              <p className="mt-3 text-[13px] leading-relaxed text-[var(--muted)]">
                La versión en línea no usa un servidor propio: Supabase concentra
                autenticación, base de datos PostgreSQL y servicios en tiempo real.
                Render publica el frontend. Los roles del sistema son admin,
                mesero, cocinero y cajero. Las responsabilidades del Jefe de
                turno del modelo académico se distribuyen entre Admin
                (administración) y Cajero (cobro).
              </p>
            </div>
            <div className="role-list">
              {systemRoles.map((role) => (
                <div key={role.role}>
                  <strong>{role.role}</strong>
                  <span>{role.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
