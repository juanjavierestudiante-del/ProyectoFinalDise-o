import { useDiagramAnimation } from './useDiagramAnimation'

const processes = [
  { x: 320, y: 180, r: 80, title: '1.0', line1: 'Gestionar', line2: 'Clientes y Reservas' },
  { x: 610, y: 180, r: 80, title: '2.0', line1: 'Gestionar', line2: 'Pedidos' },
  { x: 860, y: 450, r: 80, title: '3.0', line1: 'Facturación', line2: 'y Pagos' },
  { x: 320, y: 460, r: 86, title: '4.0', line1: 'Administrar', line2: 'Menú y Personal' },
]

const entities = [
  { x: 30, y: 150, w: 150, h: 64, title: 'Cliente' },
  { x: 950, y: 50, w: 140, h: 60, title: 'Mesero' },
  { x: 950, y: 180, w: 140, h: 60, title: 'Cocinero' },
  { x: 970, y: 430, w: 110, h: 60, title: 'Cajero' },
  { x: 30, y: 430, w: 150, h: 60, title: 'Encargado' },
]

export function DFD0Diagram() {
  const { ref } = useDiagramAnimation<SVGSVGElement>()

  return (
    <svg
      ref={ref}
      className="svg-diagram"
      viewBox="0 0 1100 640"
      role="img"
      aria-labelledby="dfd0-svg-title dfd0-svg-desc"
    >
      <title id="dfd0-svg-title">DFD nivel 0 del sistema</title>
      <desc id="dfd0-svg-desc">
        Cuatro procesos: gestionar clientes y reservas, gestionar pedidos,
        facturación y pagos, y administrar menú y personal.
      </desc>
      <defs>
        <marker id="dfd-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#2b241f" />
        </marker>
      </defs>

      <rect x="12" y="12" width="1076" height="616" fill="none" stroke="rgba(17,15,13,.1)" strokeDasharray="4 6" />
      <text x="30" y="38" className="svg-small" fill="#7a6d62">
        MODELO DE COMPORTAMIENTO · DFD NIVEL 0
      </text>
      <text x="1070" y="38" className="svg-small" textAnchor="end" fill="#7a6d62">
        PROCESOS PRINCIPALES
      </text>

      {processes.map((p) => (
        <g className="node" key={p.title}>
          <circle cx={p.x} cy={p.y} r={p.r} className="node-terra" />
          <text x={p.x} y={p.y - 12} textAnchor="middle" className="svg-title">
            {p.title}
          </text>
          <text x={p.x} y={p.y + 6} textAnchor="middle" className="svg-label">
            {p.line1}
          </text>
          <text x={p.x} y={p.y + 20} textAnchor="middle" className="svg-label">
            {p.line2}
          </text>
        </g>
      ))}

      {entities.map((e) => (
        <g className="node" key={e.title}>
          <rect x={e.x} y={e.y} width={e.w} height={e.h} className="node" />
          <text x={e.x + e.w / 2} y={e.y + e.h / 2 + 4} textAnchor="middle" className="svg-title">
            {e.title}
          </text>
        </g>
      ))}

      <path className="draw" pathLength={1} markerEnd="url(#dfd-arrow)" d="M180,182 C205,174 215,174 240,178" />
      <path className="draw" pathLength={1} markerEnd="url(#dfd-arrow)" d="M240,202 C215,202 205,202 180,202" />
      <path className="draw" pathLength={1} markerEnd="url(#dfd-arrow)" d="M400,180 L530,180" />

      <path className="draw" pathLength={1} markerEnd="url(#dfd-arrow)" d="M950,80 C870,88 780,118 690,144" />
      <path className="draw" pathLength={1} markerEnd="url(#dfd-arrow)" d="M690,166 C780,150 870,126 950,112" />
      <path className="draw" pathLength={1} markerEnd="url(#dfd-arrow)" d="M950,210 C870,210 780,206 690,202" />
      <path className="draw" pathLength={1} markerEnd="url(#dfd-arrow)" d="M690,222 C780,228 870,232 950,236" />

      <path className="draw" pathLength={1} markerEnd="url(#dfd-arrow)" d="M660,255 C715,300 790,380 842,405" />
      <path className="draw" pathLength={1} markerEnd="url(#dfd-arrow)" d="M400,438 C465,400 525,305 558,258" />
      <path className="draw" pathLength={1} markerEnd="url(#dfd-arrow)" d="M406,468 C550,485 700,482 780,464" />

      <path className="draw" pathLength={1} markerEnd="url(#dfd-arrow)" d="M970,458 L940,458" />
      <path className="draw" pathLength={1} markerEnd="url(#dfd-arrow)" d="M940,478 L970,478" />
      <path className="draw" pathLength={1} markerEnd="url(#dfd-arrow)" d="M180,460 L234,460" />

      <g className="label-group">
        <text x="210" y="140" textAnchor="middle" className="svg-small">
          Datos personales / solicitud
        </text>
        <text x="210" y="228" textAnchor="middle" className="svg-small">
          Confirmación reserva
        </text>
        <text x="465" y="166" textAnchor="middle" className="svg-small">
          Info cliente / mesa reservada
        </text>
      </g>

      <g className="label-group">
        <text x="820" y="74" textAnchor="middle" className="svg-small">
          Toma de pedido / mesa
        </text>
        <text x="820" y="146" textAnchor="middle" className="svg-small">
          Estado pedido / total
        </text>
        <text x="820" y="196" textAnchor="middle" className="svg-small">
          Estado preparación
        </text>
        <text x="820" y="248" textAnchor="middle" className="svg-small">
          Comanda a preparar
        </text>
      </g>

      <g className="label-group">
        <text x="760" y="352" textAnchor="middle" className="svg-small">
          Consumo / detalle pedido
        </text>
        <text x="470" y="392" textAnchor="middle" className="svg-small">
          Precios / disponibilidad
        </text>
        <text x="590" y="500" textAnchor="middle" className="svg-small">
          Datos cajero / turnos
        </text>
        <text x="955" y="446" textAnchor="middle" className="svg-small">
          Solicita cobro / paga
        </text>
        <text x="955" y="498" textAnchor="middle" className="svg-small">
          Factura / comprobante
        </text>
        <text x="207" y="447" textAnchor="middle" className="svg-small">
          Datos menú / empleados
        </text>
      </g>

      <text x="550" y="610" textAnchor="middle" className="svg-small" fill="#7a6d62">
        Fuente: blog del proyecto · Parte II · DFD Nivel 0
      </text>
    </svg>
  )
}
