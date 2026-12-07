import { useDiagramAnimation } from './useDiagramAnimation'

export function ContextDiagram() {
  const { ref } = useDiagramAnimation<SVGSVGElement>()

  return (
    <svg
      ref={ref}
      className="svg-diagram"
      viewBox="0 0 1020 620"
      role="img"
      aria-labelledby="context-svg-title context-svg-desc"
    >
      <title id="context-svg-title">Diagrama de contexto del sistema</title>
      <desc id="context-svg-desc">
        El sistema de gestión de Popular Cocina Boliviana intercambia información
        con Cliente, Mesero, Cocinero, Cajero y Encargado.
      </desc>
      <defs>
        <marker id="ctx-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#2b241f" />
        </marker>
      </defs>

      <rect x="12" y="12" width="996" height="596" fill="none" stroke="rgba(17,15,13,.12)" strokeDasharray="4 6" />
      <text x="30" y="38" className="svg-small" fill="#7a6d62">
        MODELO AMBIENTAL · DIAGRAMA DE CONTEXTO
      </text>
      <text x="990" y="38" className="svg-small" textAnchor="end" fill="#7a6d62">
        PARTE II · ANÁLISIS ESTRUCTURADO
      </text>

      <g className="node">
        <rect x="40" y="275" width="170" height="70" className="node" />
        <text x="125" y="305" textAnchor="middle" className="svg-title">
          Cliente
        </text>
        <text x="125" y="322" textAnchor="middle" className="svg-small">
          reserva / consulta
        </text>
      </g>

      {[
        { y: 55, title: 'Mesero', sub: 'salón' },
        { y: 170, title: 'Cocinero', sub: 'cocina' },
        { y: 285, title: 'Cajero', sub: 'cobro' },
        { y: 400, title: 'Encargado', sub: 'administración' },
      ].map((item) => (
        <g className="node" key={item.title}>
          <rect x="810" y={item.y} width="170" height="64" className="node" />
          <text x="895" y={item.y + 27} textAnchor="middle" className="svg-title">
            {item.title}
          </text>
          <text x="895" y={item.y + 43} textAnchor="middle" className="svg-small">
            {item.sub}
          </text>
        </g>
      ))}

      <g className="node">
        <circle cx="510" cy="310" r="118" className="node-terra" />
        <circle cx="510" cy="310" r="104" fill="none" stroke="rgba(184,88,50,.2)" strokeDasharray="3 5" />
        <text x="510" y="288" textAnchor="middle" className="svg-title" fill="#2b241f">
          SISTEMA DE GESTIÓN
        </text>
        <text x="510" y="306" textAnchor="middle" className="svg-title" fill="#2b241f">
          POPULAR COCINA
        </text>
        <text x="510" y="324" textAnchor="middle" className="svg-title" fill="#2b241f">
          BOLIVIANA
        </text>
        <text x="510" y="344" textAnchor="middle" className="svg-small">
          pedidos · reservas · cobro
        </text>
      </g>

      <path className="draw" pathLength={1} markerEnd="url(#ctx-arrow)" d="M210,292 C270,270 330,255 394,272" />
      <path className="draw" pathLength={1} markerEnd="url(#ctx-arrow)" d="M394,342 C330,360 270,342 210,322" />

      <path className="draw" pathLength={1} markerEnd="url(#ctx-arrow)" d="M810,87 C710,98 650,160 606,226" />
      <path className="draw" pathLength={1} markerEnd="url(#ctx-arrow)" d="M606,246 C666,176 720,122 810,116" />

      <path className="draw" pathLength={1} markerEnd="url(#ctx-arrow)" d="M810,202 C720,212 665,250 612,278" />
      <path className="draw" pathLength={1} markerEnd="url(#ctx-arrow)" d="M612,300 C670,266 725,236 810,230" />

      <path className="draw" pathLength={1} markerEnd="url(#ctx-arrow)" d="M810,317 C730,315 680,320 628,326" />
      <path className="draw" pathLength={1} markerEnd="url(#ctx-arrow)" d="M628,346 C690,350 740,350 810,340" />

      <path className="draw" pathLength={1} markerEnd="url(#ctx-arrow)" d="M810,432 C730,426 680,396 620,366" />
      <path className="draw" pathLength={1} markerEnd="url(#ctx-arrow)" d="M620,386 C680,416 730,446 810,450" />

      <g className="label-group">
        <text x="300" y="252" textAnchor="middle" className="svg-label">
          Solicitud reserva / datos
        </text>
        <text x="300" y="370" textAnchor="middle" className="svg-label">
          Confirmación reserva
        </text>
      </g>
      <g className="label-group">
        <text x="700" y="98" textAnchor="middle" className="svg-label">
          Toma pedido / mesa
        </text>
        <text x="700" y="146" textAnchor="middle" className="svg-label">
          Estado mesas / total
        </text>
        <text x="700" y="194" textAnchor="middle" className="svg-label">
          Cambia estado pedido
        </text>
        <text x="700" y="242" textAnchor="middle" className="svg-label">
          Comanda / detalle platos
        </text>
        <text x="700" y="302" textAnchor="middle" className="svg-label">
          Registra pago / método
        </text>
        <text x="700" y="356" textAnchor="middle" className="svg-label">
          Factura / comprobante
        </text>
        <text x="700" y="414" textAnchor="middle" className="svg-label">
          Datos menú / personal
        </text>
        <text x="700" y="462" textAnchor="middle" className="svg-label">
          Reportes ventas / planilla
        </text>
      </g>

      <text x="510" y="590" textAnchor="middle" className="svg-small" fill="#7a6d62">
        Fuente: blog del proyecto · Parte II · elaboración propia
      </text>
    </svg>
  )
}
