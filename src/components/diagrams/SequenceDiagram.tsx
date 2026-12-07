import { useDiagramAnimation } from './useDiagramAnimation'

const lifelines = [
  { x: 100, label: 'Cliente' },
  { x: 310, label: 'Portal web' },
  { x: 520, label: 'ControladorReserva' },
  { x: 730, label: 'Mesa' },
  { x: 940, label: 'Reserva' },
  { x: 1130, label: 'Base de datos' },
]

const messages = [
  { y: 120, from: 100, to: 310, text: 'elige fecha, hora y personas' },
  { y: 160, from: 310, to: 520, text: 'solicitarReserva(ci, fecha, hora, personas)' },
  { y: 205, from: 520, to: 1130, text: 'buscar mesas con capacidad ≥ personas' },
  { y: 235, from: 1130, to: 520, text: 'mesas candidatas', back: true },
  { y: 285, from: 520, to: 730, text: 'estaDisponible(fecha, hora)' },
  { y: 315, from: 730, to: 520, text: 'true / false', back: true },
  { y: 395, from: 520, to: 940, text: 'crear(cliente, mesa, fecha, hora, personas)' },
  { y: 435, from: 940, to: 1130, text: 'guardar(estado = confirmada)' },
  { y: 465, from: 1130, to: 940, text: 'id_reserva', back: true },
  { y: 505, from: 940, to: 520, text: 'reserva confirmada', back: true },
  { y: 545, from: 520, to: 310, text: 'n.º de reserva', back: true },
  { y: 585, from: 310, to: 100, text: 'muestra confirmación', back: true },
  { y: 665, from: 520, to: 100, text: 'sin mesas: horarios alternativos', back: true },
]

export function SequenceDiagram() {
  const { ref } = useDiagramAnimation<SVGSVGElement>()

  return (
    <svg
      ref={ref}
      className="svg-diagram"
      viewBox="0 0 1240 790"
      role="img"
      aria-labelledby="seq-svg-title seq-svg-desc"
    >
      <title id="seq-svg-title">Secuencia de reserva de mesa</title>
      <desc id="seq-svg-desc">
        El cliente elige fecha, hora y personas; el portal solicita la reserva;
        el controlador consulta mesas y disponibilidad; se crea la reserva y se
        devuelve el número de reserva. Si no hay mesa, se ofrecen horarios
        alternativos.
      </desc>
      <defs>
        <marker id="seq-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#2b241f" />
        </marker>
        <marker id="seq-arrow-back" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#6e6259" />
        </marker>
      </defs>

      <rect x="12" y="12" width="1216" height="766" fill="none" stroke="rgba(17,15,13,.1)" strokeDasharray="4 6" />
      <text x="30" y="38" className="svg-small" fill="#7a6d62">
        MODELO DINÁMICO · SECUENCIA · RESERVAR MESA (CU-03)
      </text>
      <text x="1210" y="38" textAnchor="end" className="svg-small" fill="#7a6d62">
        PARTE III · UML
      </text>

      {lifelines.map((line) => (
        <g className="node" key={line.label}>
          <rect
            x={line.x - 90}
            y="62"
            width="180"
            height="44"
            className="node"
          />
          <text
            x={line.x}
            y="89"
            textAnchor="middle"
            className="svg-title"
            fontSize={line.label === 'ControladorReserva' ? 9 : 11}
          >
            {line.label}
          </text>
        </g>
      ))}

      {lifelines.map((line) => (
        <line
          key={`life-${line.label}`}
          x1={line.x}
          y1="106"
          x2={line.x}
          y2="730"
          stroke="rgba(43,36,31,.32)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      ))}

      <rect x="500" y="266" width="670" height="64" fill="none" stroke="rgba(184,88,50,.55)" strokeDasharray="5 5" />
      <text x="512" y="281" className="svg-small" fill="#b85832">
        loop [por cada mesa candidata]
      </text>

      <rect x="500" y="376" width="670" height="330" fill="none" stroke="rgba(200,150,78,.6)" strokeDasharray="5 5" />
      <text x="512" y="391" className="svg-small" fill="#9a7134">
        alt [hay mesa disponible]
      </text>
      <line x1="500" y1="625" x2="1170" y2="625" stroke="rgba(200,150,78,.35)" strokeDasharray="4 4" />
      <text x="512" y="641" className="svg-small" fill="#9a7134">
        [sin disponibilidad]
      </text>

      {messages.map((message, index) => (
        <g key={`${message.y}-${index}`}>
          <line
            className="draw"
            pathLength={1}
            x1={message.from}
            y1={message.y}
            x2={message.to}
            y2={message.y}
            markerEnd={
              message.back ? 'url(#seq-arrow-back)' : 'url(#seq-arrow)'
            }
            stroke={message.back ? '#6e6259' : '#2b241f'}
            strokeWidth={message.back ? 0.9 : 1.2}
            strokeDasharray={message.back ? '4 3' : undefined}
          />
          <text
            x={(message.from + message.to) / 2}
            y={message.y - 7}
            textAnchor="middle"
            className="svg-small"
            fill={message.back ? '#6e6259' : '#3d342d'}
          >
            {message.text}
          </text>
        </g>
      ))}

      <text x="30" y="758" className="svg-small" fill="#7a6d62">
        Línea continua: mensaje · línea punteada: retorno · loop/alt: fragmentos combinados
      </text>
    </svg>
  )
}
