export type NavSectionId =
  | 'caratula'
  | 'introduccion'
  | 'marco-teorico'
  | 'estructurado'
  | 'poo'
  | 'cierre'

export function NavIcon({ id }: { id: NavSectionId }) {
  const stroke = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  if (id === 'caratula') {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" className="nav-icon" aria-hidden="true">
        <path {...stroke} d="M4 17.5h16" />
        <path {...stroke} d="M6.2 17.5a5.8 5.8 0 0 1 11.6 0" />
        <path {...stroke} d="M12 5.5v3" />
        <path {...stroke} d="M9.4 7.4c.4-1.3 1.3-1.9 2.6-1.9s2.2.6 2.6 1.9" opacity=".65" />
      </svg>
    )
  }

  if (id === 'introduccion') {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" className="nav-icon" aria-hidden="true">
        <circle {...stroke} cx="12" cy="5.2" r="2.2" />
        <circle {...stroke} cx="5.8" cy="18.2" r="2.2" />
        <circle {...stroke} cx="18.2" cy="18.2" r="2.2" />
        <path {...stroke} d="M12 7.4v4.2M5.8 15.8v-2.4h12.4v2.4" />
      </svg>
    )
  }

  if (id === 'marco-teorico') {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" className="nav-icon" aria-hidden="true">
        <rect {...stroke} x="4" y="4" width="16" height="4" rx="1" />
        <rect {...stroke} x="4" y="10" width="16" height="4" rx="1" />
        <rect {...stroke} x="4" y="16" width="16" height="4" rx="1" />
      </svg>
    )
  }

  if (id === 'estructurado') {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" className="nav-icon" aria-hidden="true">
        <circle {...stroke} cx="6" cy="12" r="3" />
        <circle {...stroke} cx="18" cy="12" r="3" />
        <path {...stroke} d="M9 9.5c2-2.7 4-2.7 6 0" />
        <path {...stroke} d="M14.2 8.8l1.8 1.5-2.1.5" />
        <path {...stroke} d="M12 15v3M10 20h4" opacity=".7" />
      </svg>
    )
  }

  if (id === 'poo') {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" className="nav-icon" aria-hidden="true">
        <rect {...stroke} x="4" y="3" width="16" height="18" rx="1.5" />
        <path {...stroke} d="M4 8.2h16M4 14h16" />
        <path {...stroke} d="M7 11h2M7 17h2M13 11h4M13 17h4" opacity=".6" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" width="16" height="16" className="nav-icon" aria-hidden="true">
      <rect {...stroke} x="3" y="4" width="18" height="16" rx="2" />
      <path {...stroke} d="M3 8h18" />
      <path d="M10 11.3l4.4 2.7-4.4 2.7z" fill="currentColor" />
    </svg>
  )
}

const PAPER = '#f6f1e7'
const GOLD = '#c8964e'
const TERRA = '#b85832'
const MUTED = 'rgba(246,241,231,.44)'
const HAIR = 'rgba(246,241,231,.24)'

function PreviewGrid() {
  return (
    <g opacity=".55">
      <rect x="0" y="0" width="180" height="110" fill="#110f0d" />
      {[22, 44, 66, 88].map((y) => (
        <path key={y} d={`M0 ${y}H180`} stroke="rgba(246,241,231,.055)" strokeWidth="1" />
      ))}
      {[30, 60, 90, 120, 150].map((x) => (
        <path key={x} d={`M${x} 0V110`} stroke="rgba(246,241,231,.04)" strokeWidth="1" />
      ))}
    </g>
  )
}

function SectionPreview({ id }: { id: NavSectionId }) {
  if (id === 'caratula') {
    return (
      <svg viewBox="0 0 180 110" aria-hidden="true">
        <PreviewGrid />
        <ellipse cx="90" cy="70" rx="54" ry="20" fill="none" stroke={GOLD} strokeWidth="1" />
        <path d="M48 70a42 42 0 0 1 84 0" fill="rgba(200,150,78,.12)" stroke={PAPER} strokeWidth="1.2" />
        <path d="M90 28v-9" stroke={PAPER} strokeWidth="1.2" />
        <circle cx="90" cy="16" r="2.4" fill={GOLD} />
        <path d="M78 34c-4-5 4-7 0-12M102 34c4-5-4-7 0-12" stroke={MUTED} strokeWidth=".8" fill="none" />
        <text x="90" y="96" textAnchor="middle" fill={PAPER} fontSize="6" fontFamily="monospace" letterSpacing="3">
          POPULAR
        </text>
        <text x="90" y="103" textAnchor="middle" fill={MUTED} fontSize="4" fontFamily="monospace" letterSpacing="1">
          COCINA BOLIVIANA
        </text>
      </svg>
    )
  }

  if (id === 'introduccion') {
    return (
      <svg viewBox="0 0 180 110" aria-hidden="true">
        <PreviewGrid />
        <rect x="55" y="12" width="70" height="18" fill="rgba(184,88,50,.14)" stroke={TERRA} />
        <text x="90" y="24" textAnchor="middle" fill={PAPER} fontSize="5.5" fontFamily="monospace">
          PROBLEMA
        </text>
        <rect x="18" y="58" width="56" height="18" fill="none" stroke={PAPER} />
        <text x="46" y="70" textAnchor="middle" fill={PAPER} fontSize="5.5" fontFamily="monospace">
          CAUSA 1
        </text>
        <rect x="106" y="58" width="56" height="18" fill="none" stroke={PAPER} />
        <text x="134" y="70" textAnchor="middle" fill={PAPER} fontSize="5.5" fontFamily="monospace">
          EFECTO
        </text>
        <path d="M90 30v8M46 38h88M46 38v20M134 38v20M90 38v20" stroke={MUTED} fill="none" />
        <circle cx="90" cy="38" r="2" fill={GOLD} />
        <text x="90" y="96" textAnchor="middle" fill={MUTED} fontSize="4.5" fontFamily="monospace">
          ÁRBOL DE PROBLEMAS
        </text>
      </svg>
    )
  }

  if (id === 'marco-teorico') {
    return (
      <svg viewBox="0 0 180 110" aria-hidden="true">
        <PreviewGrid />
        <rect x="32" y="14" width="116" height="20" fill="rgba(200,150,78,.12)" stroke={GOLD} />
        <text x="90" y="27" textAnchor="middle" fill={PAPER} fontSize="5.5" fontFamily="monospace">
          UI · PORTAL
        </text>
        <rect x="32" y="44" width="116" height="20" fill="none" stroke={PAPER} />
        <text x="90" y="57" textAnchor="middle" fill={PAPER} fontSize="5.5" fontFamily="monospace">
          LÓGICA · MÓDULOS
        </text>
        <rect x="32" y="74" width="116" height="20" fill="none" stroke={PAPER} />
        <text x="90" y="87" textAnchor="middle" fill={PAPER} fontSize="5.5" fontFamily="monospace">
          DATOS · POSTGRESQL
        </text>
        <path d="M90 34v10M90 64v10" stroke={MUTED} />
        <text x="90" y="104" textAnchor="middle" fill={MUTED} fontSize="4.5" fontFamily="monospace">
          ARQUITECTURA EN 3 CAPAS
        </text>
      </svg>
    )
  }

  if (id === 'estructurado') {
    return (
      <svg viewBox="0 0 180 110" aria-hidden="true">
        <PreviewGrid />
        <circle cx="42" cy="58" r="20" fill="rgba(184,88,50,.12)" stroke={TERRA} />
        <text x="42" y="56" textAnchor="middle" fill={PAPER} fontSize="6" fontFamily="monospace">
          1.0
        </text>
        <text x="42" y="64" textAnchor="middle" fill={PAPER} fontSize="4.5" fontFamily="monospace">
          Reservas
        </text>
        <circle cx="138" cy="58" r="20" fill="rgba(200,150,78,.1)" stroke={GOLD} />
        <text x="138" y="56" textAnchor="middle" fill={PAPER} fontSize="6" fontFamily="monospace">
          3.0
        </text>
        <text x="138" y="64" textAnchor="middle" fill={PAPER} fontSize="4.5" fontFamily="monospace">
          Pagos
        </text>
        <path d="M62 54c10-14 36-14 56 0" stroke={PAPER} fill="none" />
        <path d="M114 49l5 5-6 1" stroke={PAPER} fill="none" />
        <rect x="76" y="14" width="28" height="12" fill="rgba(246,241,231,.06)" stroke={PAPER} />
        <text x="90" y="23" textAnchor="middle" fill={PAPER} fontSize="5" fontFamily="monospace">
          D1
        </text>
        <path d="M90 26v18" stroke={GOLD} strokeDasharray="2 2" />
        <text x="90" y="90" textAnchor="middle" fill={MUTED} fontSize="4.5" fontFamily="monospace">
          DFD · FLUJO DE DATOS
        </text>
        <text x="90" y="101" textAnchor="middle" fill={GOLD} fontSize="4.5" fontFamily="monospace">
          ALMACÉN · PROCESO · FLUJO
        </text>
      </svg>
    )
  }

  if (id === 'poo') {
    return (
      <svg viewBox="0 0 180 110" aria-hidden="true">
        <PreviewGrid />
        <rect x="26" y="12" width="88" height="60" fill="rgba(246,241,231,.04)" stroke={PAPER} />
        <rect x="26" y="12" width="88" height="16" fill="rgba(200,150,78,.14)" stroke={GOLD} />
        <text x="70" y="23" textAnchor="middle" fill={PAPER} fontSize="5.5" fontFamily="monospace">
          Pedido
        </text>
        <text x="32" y="41" fill={PAPER} fontSize="4.5" fontFamily="monospace">
          - total: Decimal
        </text>
        <text x="32" y="51" fill={PAPER} fontSize="4.5" fontFamily="monospace">
          - estado: String
        </text>
        <path d="M26 57h88" stroke={HAIR} />
        <text x="32" y="67" fill={PAPER} fontSize="4.5" fontFamily="monospace">
          + calcularTotal()
        </text>
        <rect x="112" y="64" width="48" height="30" fill="rgba(246,241,231,.04)" stroke={PAPER} />
        <rect x="112" y="64" width="48" height="14" fill="rgba(184,88,50,.12)" stroke={TERRA} />
        <text x="136" y="74" textAnchor="middle" fill={PAPER} fontSize="5" fontFamily="monospace">
          Pago
        </text>
        <text x="118" y="86" fill={PAPER} fontSize="4.2" fontFamily="monospace">
          + procesar()
        </text>
        <path d="M70 72v9h42v-9" stroke={GOLD} fill="none" />
        <path d="M108 78l4 -3 -1 5" stroke={GOLD} fill="none" />
        <text x="90" y="104" textAnchor="middle" fill={MUTED} fontSize="4.5" fontFamily="monospace">
          UML · CLASE · HERENCIA
        </text>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 180 110" aria-hidden="true">
      <PreviewGrid />
      <rect x="24" y="16" width="132" height="74" rx="3" fill="rgba(246,241,231,.04)" stroke={PAPER} />
      <rect x="24" y="16" width="132" height="14" fill="rgba(246,241,231,.08)" stroke={PAPER} />
      <circle cx="32" cy="23" r="2" fill={TERRA} />
      <circle cx="39" cy="23" r="2" fill={GOLD} />
      <circle cx="46" cy="23" r="2" fill={MUTED} />
      <text x="90" y="26" textAnchor="middle" fill={MUTED} fontSize="4.5" fontFamily="monospace">
        popular-vite.onrender.com
      </text>
      <rect x="38" y="38" width="104" height="40" fill="#0b0908" stroke={HAIR} />
      <circle cx="90" cy="58" r="13" fill="rgba(184,88,50,.18)" stroke={TERRA} />
      <path d="M86 51l11 7-11 7z" fill={PAPER} />
      <text x="90" y="89" textAnchor="middle" fill={MUTED} fontSize="4.5" fontFamily="monospace">
        DEMO · SISTEMA EN VIVO
      </text>
    </svg>
  )
}

export type NavQuickLink = {
  label: string
  onClick: () => void
}

type NavPreviewProps = {
  id: NavSectionId
  hint: string
  quickLinks?: NavQuickLink[]
}

export function NavPreview({ id, hint, quickLinks = [] }: NavPreviewProps) {
  const dense = quickLinks.length > 2

  return (
    <div className={`nav-preview ${dense ? 'has-dense' : ''}`}>
      <div className="nav-preview-visual" aria-hidden="true">
        <SectionPreview id={id} />
      </div>
      {quickLinks.length ? (
        <div className={`nav-preview-links ${dense ? 'is-dense' : ''}`}>
          {quickLinks.map((link) => (
            <button key={link.label} type="button" onClick={link.onClick}>
              {link.label}
            </button>
          ))}
        </div>
      ) : (
        <p className="nav-preview-hint">{hint}</p>
      )}
    </div>
  )
}
