import { ExternalLink, Minus, Plus, RotateCcw, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Diagram } from '../../data/diagrams'
import { useBodyLock } from '../../hooks/useBodyLock'
import { useInertBackground } from '../../hooks/useInertBackground'

type DiagramLightboxProps = {
  diagram: Diagram | null
  index: number
  total: number
  onClose: () => void
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

export function DiagramLightbox({
  diagram,
  index,
  total,
  onClose,
}: DiagramLightboxProps) {
  const [scale, setScale] = useState(1)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const stageRef = useRef<HTMLDivElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const dragRef = useRef<{ x: number; y: number; px: number; py: number } | null>(null)
  useBodyLock(Boolean(diagram))
  useInertBackground(Boolean(diagram))

  useEffect(() => {
    setScale(1)
    setPos({ x: 0, y: 0 })
    if (diagram) window.setTimeout(() => closeRef.current?.focus(), 30)
  }, [diagram])

  useEffect(() => {
    if (!diagram) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === '+' || event.key === '=') {
        event.preventDefault()
        setScale((s) => clamp(s + 0.25, 1, 5))
      }
      if (event.key === '-') {
        event.preventDefault()
        setScale((s) => clamp(s - 0.25, 1, 5))
      }
      if (event.key === '0') {
        setScale(1)
        setPos({ x: 0, y: 0 })
      }
      if (event.key === 'Tab') {
        const panel = panelRef.current
        if (!panel) return
        const focusable = Array.from(
          panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        )
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [diagram, onClose])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || !diagram) return
    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      setScale((s) => clamp(s + (event.deltaY < 0 ? 0.18 : -0.18), 1, 5))
    }
    stage.addEventListener('wheel', onWheel, { passive: false })
    return () => stage.removeEventListener('wheel', onWheel)
  }, [diagram])

  if (!diagram) return null

  const reset = () => {
    setScale(1)
    setPos({ x: 0, y: 0 })
  }

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (scale <= 1) return
    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = {
      x: event.clientX,
      y: event.clientY,
      px: pos.x,
      py: pos.y,
    }
  }

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return
    const stage = stageRef.current
    const maxX = stage ? (stage.clientWidth * (scale - 1)) / 2 : 0
    const maxY = stage ? (stage.clientHeight * (scale - 1)) / 2 : 0
    setPos({
      x: clamp(dragRef.current.px + event.clientX - dragRef.current.x, -maxX, maxX),
      y: clamp(dragRef.current.py + event.clientY - dragRef.current.y, -maxY, maxY),
    })
  }

  const onPointerUp = () => {
    dragRef.current = null
  }

  return createPortal(
    <div
      className="dialog-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        className="lightbox"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
      >
        <header className="lightbox-header">
          <div>
            <h2 id="lightbox-title">{diagram.title}</h2>
            <p>
              {diagram.figure ?? 'Diagrama'} · Original {index + 1} de {total}
            </p>
          </div>
          <div className="lightbox-toolbar">
            <button
              type="button"
              className="btn-icon"
              onClick={() => setScale((s) => clamp(s - 0.25, 1, 5))}
              aria-label="Alejar"
            >
              <Minus size={15} />
            </button>
            <span className="min-w-10 text-center font-mono text-[10px] text-[var(--muted-light)]">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              className="btn-icon"
              onClick={() => setScale((s) => clamp(s + 0.25, 1, 5))}
              aria-label="Acercar"
            >
              <Plus size={15} />
            </button>
            <button
              type="button"
              className="btn-icon"
              onClick={reset}
              aria-label="Restablecer zoom"
            >
              <RotateCcw size={15} />
            </button>
            <a
              className="btn-icon"
              href={diagram.src}
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir imagen original en otra pestaña"
            >
              <ExternalLink size={15} />
            </a>
            <button
              ref={closeRef}
              type="button"
              className="btn-icon"
              onClick={onClose}
              aria-label="Cerrar visor"
            >
              <X size={16} />
            </button>
          </div>
        </header>
        <div
          ref={stageRef}
          className="lightbox-stage"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <img
            src={diagram.src}
            alt={diagram.alt}
            draggable={false}
            style={{
              transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
              maxWidth: scale === 1 ? '92%' : 'none',
              maxHeight: scale === 1 ? '88%' : 'none',
            }}
          />
        </div>
        <div className="lightbox-caption">
          <strong className="text-[var(--paper)]">Fuente:</strong> {diagram.source}.{' '}
          {diagram.caption}
        </div>
      </div>
    </div>,
    document.body,
  )
}
