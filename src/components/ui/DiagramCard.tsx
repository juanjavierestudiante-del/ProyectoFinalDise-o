import { Maximize2, ScanEye } from 'lucide-react'
import { diagramMobileWidth, diagramThumb, type Diagram } from '../../data/diagrams'
import { DiagramViewport } from './DiagramViewport'

type DiagramCardProps = {
  diagram: Diagram
  onOpen: (diagram: Diagram) => void
  onDetail: (diagram: Diagram) => void
  className?: string
}

export function DiagramCard({
  diagram,
  onOpen,
  onDetail,
  className = '',
}: DiagramCardProps) {
  return (
    <article className={`diagram-card ${className}`}>
      <DiagramViewport
        label={diagram.title}
        minWidth={diagramMobileWidth(diagram)}
        tall={diagram.id === 'clases'}
        onOpen={() => onOpen(diagram)}
      >
        <img src={diagramThumb(diagram)} alt={diagram.alt} loading="lazy" decoding="async" />
      </DiagramViewport>
      <div className="diagram-body">
        <div className="diagram-card-head flex items-start justify-between gap-4">
          <h3>{diagram.title}</h3>
          <span className="badge badge-gold">{diagram.figure ?? 'Diagrama'}</span>
        </div>
        <p>{diagram.caption}</p>
        <div className="diagram-meta">
          <span>{diagram.group === 'estructurado' ? 'Parte II' : 'Parte III'}</span>
          <div className="diagram-actions">
            <button type="button" className="btn-ghost" onClick={() => onDetail(diagram)}>
              <ScanEye size={13} /> Detalle
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => onOpen(diagram)}
            >
              <Maximize2 size={13} /> Ver original
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
