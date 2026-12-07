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

const SECTION_IDS: string[] = [
  'caratula',
  'introduccion',
  'marco-teorico',
  'estructurado',
  'poo',
  'cierre',
]

const sectionLinks = [
  { id: 'caratula', label: 'Carátula' },
  { id: 'introduccion', label: 'Introducción' },
  { id: 'marco-teorico', label: 'Marco Teórico' },
]

const closingLinks = [{ id: 'cierre', label: 'Video & Sistema' }]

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
            <span>Popular · Sistema de Gestión</span>
          </button>

          <nav className="nav-links" aria-label="Navegación principal">
            {sectionLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                className={`nav-link ${active === link.id ? 'is-active' : ''}`}
                aria-current={active === link.id ? 'page' : undefined}
                onClick={() => goTo(link.id)}
              >
                {link.label}
              </button>
            ))}

            <div className={`nav-dropdown ${openDropdown === 'structured' ? 'is-open' : ''}`}>
              <button
                type="button"
                className={`nav-link ${active === 'estructurado' ? 'is-active' : ''}`}
                aria-expanded={openDropdown === 'structured'}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((current) => (current === 'structured' ? null : 'structured'))
                }
              >
                Diseño Estructurado <ChevronDown size={12} />
              </button>
              <div className="nav-menu" role="menu" aria-label="Submodelos estructurados">
                {structuredDiagramTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="menuitem"
                    onClick={() => pickStructured(tab.id)}
                  >
                    <strong>{tab.label}</strong>
                    <small>{tab.hint}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className={`nav-dropdown ${openDropdown === 'oop' ? 'is-open' : ''}`}>
              <button
                type="button"
                className={`nav-link ${active === 'poo' ? 'is-active' : ''}`}
                aria-expanded={openDropdown === 'oop'}
                aria-haspopup="menu"
                onClick={() => setOpenDropdown((current) => (current === 'oop' ? null : 'oop'))}
              >
                Modelo POO <ChevronDown size={12} />
              </button>
              <div className="nav-menu" role="menu" aria-label="Submodelos POO">
                {oopDiagramTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="menuitem"
                    onClick={() => pickOop(tab.id)}
                  >
                    <strong>{tab.label}</strong>
                    <small>{tab.hint}</small>
                  </button>
                ))}
              </div>
            </div>

            {closingLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                className={`nav-link ${active === link.id ? 'is-active' : ''}`}
                aria-current={active === link.id ? 'page' : undefined}
                onClick={() => goTo(link.id)}
              >
                {link.label}
              </button>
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
            Diseño Estructurado <ChevronDown size={18} />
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
            Modelo POO <ChevronDown size={18} />
          </button>
          {mobileGroup === 'oop' ? (
            <div className="nav-mobile-sub">
              {oopDiagramTabs.map((tab) => (
                <button key={tab.id} type="button" onClick={() => pickOop(tab.id)}>
                  {tab.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="nav-mobile-group">
          <button type="button" className="nav-mobile-link" onClick={() => goTo('cierre')}>
            Video & Sistema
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
