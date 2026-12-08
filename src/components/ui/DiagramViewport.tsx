import { Maximize2 } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'

type DiagramViewportProps = {
  children: ReactNode
  label: string
  minWidth?: number
  onOpen?: () => void
  tall?: boolean
  className?: string
}

export function DiagramViewport({
  children,
  label,
  minWidth = 760,
  onOpen,
  tall = false,
  className = '',
}: DiagramViewportProps) {
  return (
    <div className={`diagram-viewport ${className}`}>
      <div
        className={`diagram-stage diagram-viewport-scroll ${tall ? 'is-tall' : ''}`}
        role="region"
        aria-label={`${label}. Desliza horizontalmente para recorrer el diagrama.`}
        tabIndex={0}
        style={{ '--diagram-min-width': `${minWidth}px` } as CSSProperties}
      >
        {children}
      </div>
      <div className="diagram-viewport-bar">
        <span className="diagram-viewport-hint">Desliza dentro del diagrama</span>
        {onOpen ? (
          <button type="button" className="btn-ghost" onClick={onOpen}>
            <Maximize2 size={13} /> Ampliar
          </button>
        ) : null}
      </div>
    </div>
  )
}
