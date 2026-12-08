import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { SYSTEM_URL } from '../../config'
import { useNavigation } from '../../context/NavigationContext'
import {
  oopDiagramTabs,
  structuredDiagramTabs,
  type OopTab,
  type StructuredTab,
} from '../../data/diagrams'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useBodyLock } from '../../hooks/useBodyLock'
import { scrollToSection } from '../../lib/smoothScroll'
import { NavIcon, NavPreview, type NavSectionId } from '../ui/NavGlyphs'

const SECTION_IDS: string[] = [
  'caratula',
  'introduccion',
  'marco-teorico',
  'estructurado',
  'poo',
  'cierre',
]

const sectionLinks: { id: NavSectionId; label: string; hint: string }[] = [
  {
    id: 'caratula',
    label: 'Carátula',
    hint: 'Portada editorial, integrantes y datos del proyecto.',
  },
  {
    id: 'introduccion',
    label: 'Introducción',
    hint: 'Contexto del restaurante, problema y objetivos.',
  },
  {
    id: 'marco-teorico',
    label: 'Marco Teórico',
    hint: 'Método, herramientas y stack del sistema.',
  },
]

const closingLinks: { id: NavSectionId; label: string; hint: string }[] = [
  {
    id: 'cierre',
    label: 'Video y sistema',
    hint: 'Demostración en video y sistema publicado.',
  },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<'structured' | 'oop' | null>(null)
  const [mobileGroup, setMobileGroup] = useState<'structured' | 'oop' | null>(null)
  const navRef = useRef<HTMLElement | null>(null)
  const { setStructuredTab, setOopTab } = useNavigation()
  const active = useActiveSection(SECTION_IDS)
  useBodyLock(mobileOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenDropdown(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])

  useEffect(() => {
    if (!openDropdown) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpenDropdown(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openDropdown])

  useEffect(() => {
    if (!mobileOpen) return
    const main = document.querySelector('main')
    const footer = document.querySelector('footer')
    main?.setAttribute('inert', '')
    main?.setAttribute('aria-hidden', 'true')
    footer?.setAttribute('inert', '')
    footer?.setAttribute('aria-hidden', 'true')
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      main?.removeAttribute('inert')
      main?.removeAttribute('aria-hidden')
      footer?.removeAttribute('inert')
      footer?.removeAttribute('aria-hidden')
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  const goTo = (id: string) => {
    setMobileOpen(false)
    setOpenDropdown(null)
    window.setTimeout(() => scrollToSection(id), 40)
  }

  const pickStructured = (tab: StructuredTab) => {
    setStructuredTab(tab)
    goTo('estructurado')
  }

  const pickOop = (tab: OopTab) => {
    setOopTab(tab)
    goTo('poo')
  }

  return (
    <>
      <header ref={navRef} className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <button type="button" className="nav-brand" onClick={() => goTo('caratula')}>
            <img src="/brand/popular-logo.webp" alt="" />
            <span className="nav-brand-text">Popular · Sistema de Gestión</span>
            <span className="sr-only">Ir a la carátula</span>
          </button>

          <nav className="nav-links" aria-label="Navegación principal">
            {sectionLinks.map((link) => (
              <div className="nav-item" key={link.id}>
                <button
                  type="button"
                  className={`nav-link ${active === link.id ? 'is-active' : ''}`}
                  aria-current={active === link.id ? 'page' : undefined}
                  onClick={() => goTo(link.id)}
                >
                  <NavIcon id={link.id} />
                  <span className="nav-link-label">{link.label}</span>
                </button>
                <NavPreview id={link.id} hint={link.hint} />
              </div>
            ))}

            <div
              className={`nav-item nav-dropdown ${openDropdown === 'structured' ? 'is-open' : ''}`}
            >
              <button
                type="button"
                className={`nav-link ${active === 'estructurado' ? 'is-active' : ''}`}
                aria-label="Análisis y diseño estructurado"
                aria-expanded={openDropdown === 'structured'}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((current) => (current === 'structured' ? null : 'structured'))
                }
              >
                <NavIcon id="estructurado" />
                <span className="nav-link-label">Estructurado</span>
                <ChevronDown size={12} />
              </button>
              <div className="nav-menu" role="menu" aria-label="Submodelos estructurados">
                {structuredDiagramTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="menuitem"
                    title={tab.hint}
                    onClick={() => pickStructured(tab.id)}
                  >
                    <strong>{tab.label}</strong>
                  </button>
                ))}
              </div>
              <NavPreview
                id="estructurado"
                hint="DFD, modelo entidad-relación y diccionario de datos."
                quickLinks={[
                  { label: 'Ambiental', onClick: () => pickStructured('ambiental') },
                  { label: 'Comportamiento', onClick: () => pickStructured('comportamiento') },
                ]}
              />
            </div>

            <div className={`nav-item nav-dropdown ${openDropdown === 'oop' ? 'is-open' : ''}`}>
              <button
                type="button"
                className={`nav-link ${active === 'poo' ? 'is-active' : ''}`}
                aria-label="Modelo OO · Orientado a objetos"
                aria-expanded={openDropdown === 'oop'}
                aria-haspopup="menu"
                onClick={() => setOpenDropdown((current) => (current === 'oop' ? null : 'oop'))}
              >
                <NavIcon id="poo" />
                <span className="nav-link-label">Modelo OO</span>
                <ChevronDown size={12} />
              </button>
              <div className="nav-menu" role="menu" aria-label="Submodelos del análisis orientado a objetos">
                {oopDiagramTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="menuitem"
                    title={tab.hint}
                    onClick={() => pickOop(tab.id)}
                  >
                    <strong>{tab.section} · {tab.label}</strong>
                  </button>
                ))}
              </div>
              <NavPreview
                id="poo"
                hint="Clases, secuencia, estados y arquitectura."
                quickLinks={[
                  { label: 'Casos', onClick: () => pickOop('casos-uso') },
                  { label: 'Clases', onClick: () => pickOop('clases') },
                  { label: 'Secuencia', onClick: () => pickOop('secuencia') },
                  { label: 'Estados', onClick: () => pickOop('estados') },
                  { label: 'Actividades', onClick: () => pickOop('actividades') },
                  { label: 'Arquitectura', onClick: () => pickOop('arquitectura') },
                ]}
              />
            </div>

            {closingLinks.map((link) => (
              <div className="nav-item" key={link.id}>
                <button
                  type="button"
                  className={`nav-link ${active === link.id ? 'is-active' : ''}`}
                  aria-current={active === link.id ? 'page' : undefined}
                  onClick={() => goTo(link.id)}
                >
                  <NavIcon id={link.id} />
                  <span className="nav-link-label">{link.label}</span>
                </button>
                <NavPreview id={link.id} hint={link.hint} />
              </div>
            ))}
          </nav>

          <a className="btn btn-primary nav-cta" href={SYSTEM_URL} target="_blank" rel="noreferrer">
            Ver sistema
          </a>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`nav-mobile ${mobileOpen ? 'is-open' : ''}`}>
        {sectionLinks.map((link) => (
          <div className="nav-mobile-group" key={link.id}>
            <button type="button" className="nav-mobile-link" onClick={() => goTo(link.id)}>
              {link.label}
            </button>
          </div>
        ))}

        <div className="nav-mobile-group">
          <button
            type="button"
            className="nav-mobile-link"
            aria-expanded={mobileGroup === 'structured'}
            onClick={() =>
              setMobileGroup((current) => (current === 'structured' ? null : 'structured'))
            }
          >
            Análisis y diseño estructurado <ChevronDown size={18} />
          </button>
          {mobileGroup === 'structured' ? (
            <div className="nav-mobile-sub">
              {structuredDiagramTabs.map((tab) => (
                <button key={tab.id} type="button" onClick={() => pickStructured(tab.id)}>
                  {tab.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="nav-mobile-group">
          <button
            type="button"
            className="nav-mobile-link"
            aria-expanded={mobileGroup === 'oop'}
            onClick={() => setMobileGroup((current) => (current === 'oop' ? null : 'oop'))}
          >
            Modelo orientado a objetos <ChevronDown size={18} />
          </button>
          {mobileGroup === 'oop' ? (
            <div className="nav-mobile-sub">
              {oopDiagramTabs.map((tab) => (
                <button key={tab.id} type="button" onClick={() => pickOop(tab.id)}>
                  {tab.section} · {tab.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="nav-mobile-group">
          <button type="button" className="nav-mobile-link" onClick={() => goTo('cierre')}>
            Video y sistema
          </button>
        </div>

        <a
          className="btn btn-primary mt-8 w-full"
          href={SYSTEM_URL}
          target="_blank"
          rel="noreferrer"
        >
          Abrir sistema en vivo
        </a>
      </div>
    </>
  )
}
