import { useDiagramAnimation } from './useDiagramAnimation'

type ClassBoxProps = {
  x: number
  y: number
  w: number
  h: number
  title: string
  attrs: string[]
  methods: string[]
}

function ClassBox({ x, y, w, h, title, attrs, methods }: ClassBoxProps) {
  const attrStart = y + 44
  const methodStart = attrStart + attrs.length * 13 + 10
  return (
    <g className="node">
      <rect x={x} y={y} width={w} height={h} fill="#fbf7ef" stroke="#2b241f" strokeWidth="1.1" />
      <rect x={x} y={y} width={w} height="28" fill="#efe4d2" stroke="#2b241f" strokeWidth="1.1" />
      <text x={x + w / 2} y={y + 18} textAnchor="middle" className="svg-title" fontSize="11">
        {title}
      </text>
      {attrs.map((line, i) => (
        <text key={`${title}-a-${i}`} x={x + 10} y={attrStart + i * 13} className="svg-small">
          {line}
        </text>
      ))}
      <line
        x1={x}
        y1={methodStart - 7}
        x2={x + w}
        y2={methodStart - 7}
        stroke="rgba(43,36,31,.35)"
        strokeWidth="0.8"
      />
      {methods.map((line, i) => (
        <text key={`${title}-m-${i}`} x={x + 10} y={methodStart + i * 13} className="svg-small">
          {line}
        </text>
      ))}
    </g>
  )
}

export function ClassDiagram() {
  const { ref } = useDiagramAnimation<SVGSVGElement>()

  return (
    <svg
      ref={ref}
      className="svg-diagram"
      viewBox="0 0 1240 800"
      role="img"
      aria-labelledby="class-svg-title class-svg-desc"
    >
      <title id="class-svg-title">Síntesis visual del diagrama de clases</title>
      <desc id="class-svg-desc">
        Mapa de las clases principales: Persona, Empleado, Cliente, Mesero,
        Cocinero, JefeTurno, Mesa, Reserva, Pedido, DetallePedido, Pago,
        PagoEfectivo y PagoElectronico.
      </desc>
      <defs>
        <marker id="class-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#2b241f" />
        </marker>
        <marker id="class-inherit" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
          <path d="M0,0 L10,6 L0,12 z" fill="#fbf7ef" stroke="#2b241f" strokeWidth="1" />
        </marker>
        <marker id="class-diamond" markerWidth="12" markerHeight="12" refX="6" refY="6" orient="auto">
          <path d="M0,6 L6,0 L12,6 L6,12 z" fill="#b85832" />
        </marker>
      </defs>

      <rect x="12" y="12" width="1216" height="776" fill="none" stroke="rgba(17,15,13,.1)" strokeDasharray="4 6" />
      <text x="30" y="38" className="svg-small" fill="#7a6d62">
        MODELO DE ANÁLISIS · DIAGRAMA DE CLASES
      </text>
      <text x="1210" y="38" textAnchor="end" className="svg-small" fill="#7a6d62">
        SÍNTESIS VISUAL · ORIGINAL EN EL VISOR
      </text>

      <path className="draw" pathLength={1} markerEnd="url(#class-inherit)" d="M240,105 L290,105" />
      <path className="draw" pathLength={1} markerEnd="url(#class-inherit)" d="M240,112 L560,112" />
      <path className="draw" pathLength={1} markerEnd="url(#class-inherit)" d="M400,180 L400,250" />
      <path className="draw" pathLength={1} markerEnd="url(#class-inherit)" d="M470,180 C600,198 650,220 670,250" />
      <path className="draw" pathLength={1} markerEnd="url(#class-inherit)" d="M510,180 C700,200 890,220 940,250" />

      <path className="draw" pathLength={1} markerEnd="url(#class-arrow)" d="M620,170 C560,300 460,390 450,440" />
      <path className="draw" pathLength={1} markerEnd="url(#class-arrow)" d="M260,505 L300,505" />
      <path className="draw" pathLength={1} markerEnd="url(#class-diamond)" d="M520,505 L560,505" />
      <path className="draw" pathLength={1} markerEnd="url(#class-arrow)" d="M780,505 L820,505" />
      <path className="draw" pathLength={1} markerEnd="url(#class-arrow)" d="M670,580 L670,640" />
      <path className="draw" pathLength={1} markerEnd="url(#class-inherit)" d="M780,700 L820,695" />
      <path className="draw" pathLength={1} markerEnd="url(#class-inherit)" d="M780,710 C900,720 960,706 1020,700" />

      <ClassBox
        x={40} y={40} w={200} h={130} title="Persona"
        attrs={['- ci: String', '- nombre: String', '- telefono: String']}
        methods={['+ nombreCompleto(): String', '+ actualizarContacto()']}
      />
      <ClassBox
        x={290} y={40} w={220} h={140} title="Empleado"
        attrs={['- idEmpleado: int', '- fechaIngreso: Date', '- sueldo: Decimal']}
        methods={['+ antiguedad(): int', '+ asignarTurno()']}
      />
      <ClassBox
        x={560} y={40} w={220} h={130} title="Cliente"
        attrs={['- fechaRegistro: Date', '- correo: String', '- ci: String']}
        methods={['+ reservarMesa(): Reserva', '+ cancelarReserva()']}
      />
      <ClassBox
        x={290} y={250} w={220} h={120} title="Mesero"
        attrs={['- seccion: String', '- turno: Turno']}
        methods={['+ registrarPedido(): Pedido', '+ marcarServido()']}
      />
      <ClassBox
        x={560} y={250} w={220} h={120} title="Cocinero"
        attrs={['- especialidad: String']}
        methods={['+ iniciarPreparacion()', '+ marcarListo()']}
      />
      <ClassBox
        x={830} y={250} w={220} h={120} title="JefeTurno"
        attrs={['- turno: Turno']}
        methods={['+ registrarCobro(): Pago', '+ generarReporte()']}
      />
      <ClassBox
        x={40} y={440} w={220} h={130} title="Mesa"
        attrs={['- numero: int', '- capacidad: int', '- estado: String']}
        methods={['+ estaDisponible(fecha, hora): bool', '+ ocupar()', '+ liberar()']}
      />
      <ClassBox
        x={300} y={440} w={220} h={140} title="Reserva"
        attrs={['- fecha: Date', '- hora: Time', '- cantPersonas: int', '- estado: String']}
        methods={['+ confirmar()', '+ cancelar()', '+ registrarAsistencia()']}
      />
      <ClassBox
        x={560} y={440} w={220} h={140} title="Pedido"
        attrs={['- fechaHora: DateTime', '- estado: String']}
        methods={['+ agregarDetalle()', '+ calcularTotal(): Decimal', '+ cerrar()']}
      />
      <ClassBox
        x={820} y={440} w={220} h={130} title="DetallePedido"
        attrs={['- cantidad: int', '- precioUnitario: Decimal', '- estado: String']}
        methods={['+ subtotal(): Decimal']}
      />
      <ClassBox
        x={560} y={640} w={220} h={120} title="Pago"
        attrs={['- monto: Decimal', '- fechaHora: DateTime', '- tipoPago: String']}
        methods={['+ procesar()', '+ emitirComprobante()']}
      />
      <ClassBox
        x={820} y={640} w={180} h={110} title="PagoEfectivo"
        attrs={['- montoRecibido: Decimal', '- cambio: Decimal']}
        methods={['+ calcularCambio(): Decimal']}
      />
      <ClassBox
        x={1020} y={640} w={180} h={110} title="PagoElectronico"
        attrs={['- tipoElectronico: String', '- nroTransaccion: String', '- ultimos4Digitos: String']}
        methods={['+ validarTransaccion()']}
      />

      <g className="label-group">
        <text x="265" y="98" textAnchor="middle" className="svg-small">hereda</text>
        <text x="400" y="232" textAnchor="middle" className="svg-small">es un</text>
        <text x="620" y="300" textAnchor="middle" className="svg-small">realiza</text>
        <text x="280" y="498" textAnchor="middle" className="svg-small">1</text>
        <text x="540" y="498" textAnchor="middle" className="svg-small">contiene</text>
        <text x="670" y="620" textAnchor="middle" className="svg-small">se paga con</text>
        <text x="900" y="690" textAnchor="middle" className="svg-small">hereda</text>
      </g>

      <text x="40" y="790" className="svg-small" fill="#7a6d62">
        Herencia (△) · asociación (→) · composición (◆) · atributos y métodos principales
      </text>
    </svg>
  )
}
