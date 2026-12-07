import { useDiagramAnimation } from './useDiagramAnimation'

const entities = [
  { x: 40, y: 50, w: 180, h: 80, title: 'Cliente', fields: 'ci · nombre · teléfono' },
  { x: 300, y: 50, w: 180, h: 100, title: 'Reserva', fields: 'fecha · hora · personas · estado' },
  { x: 560, y: 50, w: 180, h: 90, title: 'Mesa', fields: 'número · capacidad · estado' },
  { x: 40, y: 250, w: 180, h: 100, title: 'Empleado', fields: 'ci · cargo · sueldo' },
  { x: 300, y: 250, w: 180, h: 100, title: 'Pedido', fields: 'fechaHora · estado · total' },
  { x: 560, y: 250, w: 180, h: 110, title: 'DetallePedido', fields: 'cantidad · precio · estado' },
  { x: 800, y: 250, w: 160, h: 100, title: 'Plato', fields: 'nombre · precio · disponible' },
  { x: 40, y: 450, w: 180, h: 90, title: 'Turno', fields: 'fecha · inicio · fin' },
  { x: 300, y: 450, w: 180, h: 100, title: 'Pago', fields: 'monto · tipo · fechaHora' },
  { x: 560, y: 450, w: 180, h: 100, title: 'Comprobante', fields: 'número · NIT/CI · monto' },
]

export function ERDiagram() {
  const { ref } = useDiagramAnimation<SVGSVGElement>()

  return (
    <svg
      ref={ref}
      className="svg-diagram"
      viewBox="0 0 1000 620"
      role="img"
      aria-labelledby="erd-svg-title erd-svg-desc"
    >
      <title id="erd-svg-title">DER reconstruido del sistema</title>
      <desc id="erd-svg-desc">
        Entidades principales: Cliente, Reserva, Mesa, Empleado, Pedido,
        DetallePedido, Plato, Turno, Pago y Comprobante, con relaciones uno a
        muchos.
      </desc>
      <defs>
        <marker id="erd-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#2b241f" />
        </marker>
      </defs>

      <rect x="12" y="12" width="976" height="596" fill="none" stroke="rgba(17,15,13,.1)" strokeDasharray="4 6" />
      <text x="30" y="38" className="svg-small" fill="#7a6d62">
        DER RECONSTRUIDO · 17 TABLAS MENCIONADAS EN EL BLOG
      </text>
      <text x="970" y="38" textAnchor="end" className="svg-small" fill="#7a6d62">
        SÍNTESIS · NO PUBLICADO
      </text>

      <path className="draw" pathLength={1} markerEnd="url(#erd-arrow)" d="M220,90 L300,90" />
      <path className="draw" pathLength={1} markerEnd="url(#erd-arrow)" d="M480,90 L560,90" />
      <path className="draw" pathLength={1} markerEnd="url(#erd-arrow)" d="M390,150 L390,250" />
      <path className="draw" pathLength={1} markerEnd="url(#erd-arrow)" d="M480,300 L560,300" />
      <path className="draw" pathLength={1} markerEnd="url(#erd-arrow)" d="M800,300 L740,300" />
      <path className="draw" pathLength={1} markerEnd="url(#erd-arrow)" d="M390,350 L390,450" />
      <path className="draw" pathLength={1} markerEnd="url(#erd-arrow)" d="M220,300 L300,300" />
      <path className="draw" pathLength={1} markerEnd="url(#erd-arrow)" d="M130,350 L130,450" />
      <path className="draw" pathLength={1} markerEnd="url(#erd-arrow)" d="M480,500 L560,500" />

      {entities.map((entity) => (
        <g className="node" key={entity.title}>
          <rect x={entity.x} y={entity.y} width={entity.w} height={entity.h} className="node" />
          <text x={entity.x + entity.w / 2} y={entity.y + 25} textAnchor="middle" className="svg-title" fontSize="11">
            {entity.title}
          </text>
          <line
            x1={entity.x}
            y1={entity.y + 33}
            x2={entity.x + entity.w}
            y2={entity.y + 33}
            stroke="rgba(43,36,31,.3)"
            strokeWidth="0.8"
          />
          <text x={entity.x + 10} y={entity.y + 51} className="svg-small" fill="#5d5249">
            PK · id
          </text>
          <text x={entity.x + 10} y={entity.y + 66} className="svg-small" fill="#6e6259">
            {entity.fields}
          </text>
        </g>
      ))}

      <g className="label-group">
        <text x="260" y="82" textAnchor="middle" className="svg-small">1 — N</text>
        <text x="520" y="82" textAnchor="middle" className="svg-small">N — 1</text>
        <text x="402" y="205" textAnchor="middle" className="svg-small">1 — N</text>
        <text x="520" y="292" textAnchor="middle" className="svg-small">1 — N</text>
        <text x="770" y="292" textAnchor="middle" className="svg-small">1 — N</text>
        <text x="402" y="405" textAnchor="middle" className="svg-small">1 — N</text>
        <text x="260" y="292" textAnchor="middle" className="svg-small">1 — N</text>
        <text x="142" y="405" textAnchor="middle" className="svg-small">1 — N</text>
        <text x="520" y="492" textAnchor="middle" className="svg-small">1 — 1</text>
      </g>

      <text x="30" y="590" className="svg-small" fill="#7a6d62">
        Reconstruido a partir del diagrama de clases y de las 17 tablas mencionadas en la Parte III.
      </text>
    </svg>
  )
}
