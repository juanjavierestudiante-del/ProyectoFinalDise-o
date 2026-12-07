export type DiagramGroup = 'estructurado' | 'poo'
export type StructuredTab = 'ambiental' | 'comportamiento'
export type OopTab =
  | 'casos-uso'
  | 'clases'
  | 'secuencia'
  | 'estados'
  | 'actividades'
  | 'arquitectura'

export type Diagram = {
  id: string
  title: string
  group: DiagramGroup
  subgroup: string
  src: string
  alt: string
  caption: string
  figure?: string
  source: string
  animated?: 'contexto' | 'dfd-0' | 'clases' | 'secuencia-reserva'
}

const SOURCE_STRUCTURED = 'Blog del proyecto · Parte II · Análisis Estructurado'
const SOURCE_OOP = 'Blog del proyecto · Parte III · Análisis y Diseño Orientado a Objetos'

export const structuredDiagramTabs: { id: StructuredTab; label: string; hint: string }[] = [
  { id: 'ambiental', label: 'Modelo Ambiental', hint: 'Propósito, contexto y acontecimientos' },
  { id: 'comportamiento', label: 'Modelo de Comportamiento', hint: 'DFD, DER y diccionario de datos' },
]

export const oopDiagramTabs: { id: OopTab; label: string; hint: string }[] = [
  { id: 'casos-uso', label: 'Casos de Uso', hint: 'Actores y funcionalidades' },
  { id: 'clases', label: 'Diagrama de Clases', hint: 'Estructura estática y relaciones' },
  { id: 'secuencia', label: 'Secuencia', hint: 'Interacción entre objetos' },
  { id: 'estados', label: 'Estados', hint: 'Ciclo de vida de Reserva, Pedido y Mesa' },
  { id: 'actividades', label: 'Actividades', hint: 'Flujo completo de atención' },
  { id: 'arquitectura', label: 'Arquitectura', hint: 'Componentes y despliegue' },
]

export const structuredDiagrams: Diagram[] = [
  {
    id: 'contexto',
    title: 'Diagrama de Contexto',
    group: 'estructurado',
    subgroup: 'ambiental',
    src: '/diagrams/estructurado/contexto.png',
    alt: 'Diagrama de contexto del sistema con los actores Cliente, Mesero, Cocinero, Cajero y Encargado.',
    caption:
      'El sistema se relaciona con Cliente, Mesero, Cocinero, Cajero y Encargado. El cliente solicita reservas; el salón y la cocina intercambian comandas y estados; la caja registra pagos y emite comprobantes.',
    figure: 'Modelo Ambiental',
    source: SOURCE_STRUCTURED,
    animated: 'contexto',
  },
  {
    id: 'dfd-0',
    title: 'DFD Nivel 0',
    group: 'estructurado',
    subgroup: 'comportamiento',
    src: '/diagrams/estructurado/dfd-0.png',
    alt: 'DFD nivel 0 con los procesos Gestionar Clientes y Reservas, Gestionar Pedidos, Facturación y Pagos, y Administrar Menú y Personal.',
    caption:
      'Cuatro procesos principales: 1.0 Gestionar Clientes y Reservas, 2.0 Gestionar Pedidos, 3.0 Facturación y Pagos, y 4.0 Administrar Menú y Personal. Los flujos conectan al cliente, mesero, cocinero, cajero y encargado.',
    figure: 'DFD Nivel 0',
    source: SOURCE_STRUCTURED,
    animated: 'dfd-0',
  },
  {
    id: 'dfd-1-1',
    title: 'DFD Nivel 1 · Clientes y Reservas',
    group: 'estructurado',
    subgroup: 'comportamiento',
    src: '/diagrams/estructurado/dfd-1-1.png',
    alt: 'DFD nivel 1 del proceso 1.0, Clientes y Reservas.',
    caption:
      'Descompone la gestión de clientes y reservas: registro de datos, verificación de disponibilidad, confirmación, cancelación y check-in.',
    figure: 'DFD 1.0',
    source: SOURCE_STRUCTURED,
  },
  {
    id: 'dfd-1-2',
    title: 'DFD Nivel 1 · Pedidos',
    group: 'estructurado',
    subgroup: 'comportamiento',
    src: '/diagrams/estructurado/dfd-1-2.png',
    alt: 'DFD nivel 1 del proceso 2.0, Pedidos.',
    caption:
      'El mesero registra el pedido, se valida el menú y el horario, se genera la comanda y la cocina actualiza el estado de preparación.',
    figure: 'DFD 2.0',
    source: SOURCE_STRUCTURED,
  },
  {
    id: 'dfd-1-3',
    title: 'DFD Nivel 1 · Facturación y Pagos',
    group: 'estructurado',
    subgroup: 'comportamiento',
    src: '/diagrams/estructurado/dfd-1-3.png',
    alt: 'DFD nivel 1 del proceso 3.0, Facturación y Pagos.',
    caption:
      'El cajero solicita el cobro, se calcula el total, se registra el pago y se emite el comprobante que alimenta el registro de ventas.',
    figure: 'DFD 3.0',
    source: SOURCE_STRUCTURED,
  },
  {
    id: 'dfd-1-4',
    title: 'DFD Nivel 1 · Menú y Personal',
    group: 'estructurado',
    subgroup: 'comportamiento',
    src: '/diagrams/estructurado/dfd-1-4.png',
    alt: 'DFD nivel 1 del proceso 4.0, Administrar Menú y Personal.',
    caption:
      'El encargado administra platos, categorías, precios, mesas, empleados y turnos; esa información alimenta a los demás procesos.',
    figure: 'DFD 4.0',
    source: SOURCE_STRUCTURED,
  },
  {
    id: 'dfd-2-1',
    title: 'DFD Nivel 2 · Registrar Reserva',
    group: 'estructurado',
    subgroup: 'comportamiento',
    src: '/diagrams/estructurado/dfd-2-1.png',
    alt: 'DFD nivel 2 del proceso 1.3, Registrar Reserva.',
    caption:
      'Detalle de la reserva: validación de fecha, hora y capacidad, selección de mesa, confirmación y registro del número de reserva.',
    figure: 'DFD 1.3',
    source: SOURCE_STRUCTURED,
  },
  {
    id: 'dfd-2-2',
    title: 'DFD Nivel 2 · Registrar Pedido',
    group: 'estructurado',
    subgroup: 'comportamiento',
    src: '/diagrams/estructurado/dfd-2-2.png',
    alt: 'DFD nivel 2 del proceso 2.1, Registrar Pedido con validación de horario y tres tiempos.',
    caption:
      'Valida el horario y el menú de tres tiempos, registra el detalle con el precio vigente y genera la comanda para cocina.',
    figure: 'DFD 2.1',
    source: SOURCE_STRUCTURED,
  },
  {
    id: 'dfd-2-3',
    title: 'DFD Nivel 2 · Validar Menú',
    group: 'estructurado',
    subgroup: 'comportamiento',
    src: '/diagrams/estructurado/dfd-2-3.png',
    alt: 'DFD nivel 2 del proceso 2.2, Validar Menú Fijo y Asignar Precio.',
    caption:
      'Verifica que el plato exista, esté disponible y tenga un precio vigente; asigna el precio al detalle del pedido.',
    figure: 'DFD 2.2',
    source: SOURCE_STRUCTURED,
  },
  {
    id: 'dfd-2-4',
    title: 'DFD Nivel 2 · Generar Factura',
    group: 'estructurado',
    subgroup: 'comportamiento',
    src: '/diagrams/estructurado/dfd-2-4.png',
    alt: 'DFD nivel 2 del proceso 3.1, Generar Factura.',
    caption:
      'Calcula subtotales y total, arma los datos del comprobante y los envía al registro electrónico de ventas.',
    figure: 'DFD 3.1',
    source: SOURCE_STRUCTURED,
  },
  {
    id: 'dfd-2-5',
    title: 'DFD Nivel 2 · Registrar Pago',
    group: 'estructurado',
    subgroup: 'comportamiento',
    src: '/diagrams/estructurado/dfd-2-5.png',
    alt: 'DFD nivel 2 del proceso 3.2, Registrar Pago.',
    caption:
      'Distingue pago en efectivo y pago electrónico, calcula el cambio cuando corresponde y registra la transacción.',
    figure: 'DFD 3.2',
    source: SOURCE_STRUCTURED,
  },
  {
    id: 'dfd-2-6',
    title: 'DFD Nivel 2 · Asignar Cargos',
    group: 'estructurado',
    subgroup: 'comportamiento',
    src: '/diagrams/estructurado/dfd-2-6.png',
    alt: 'DFD nivel 2 del proceso 4.3, Asignar Cargos.',
    caption:
      'Asigna empleados a turnos y cargos, y mantiene actualizada la información de personal que usan los demás procesos.',
    figure: 'DFD 4.3',
    source: SOURCE_STRUCTURED,
  },
]

export const oopDiagrams: Diagram[] = [
  {
    id: 'casos-uso',
    title: 'Diagrama de Casos de Uso',
    group: 'poo',
    subgroup: 'casos-uso',
    src: '/diagrams/poo/casos-uso.png',
    alt: 'Diagrama de casos de uso con los actores Cliente, Mesero, Cocinero y Jefe de turno.',
    caption:
      'El cliente reserva, consulta el menú y cancela; el mesero registra pedidos y check-in; el cocinero actualiza la preparación; el jefe de turno cobra, gestiona turnos y genera reportes.',
    figure: 'Figura 3.1',
    source: SOURCE_OOP,
  },
  {
    id: 'clases',
    title: 'Diagrama de Clases',
    group: 'poo',
    subgroup: 'clases',
    src: '/diagrams/poo/clases.png',
    alt: 'Diagrama de clases con Persona, Empleado, Cliente, Mesero, Cocinero, Mesa, Reserva, Pedido, DetallePedido y Pago.',
    caption:
      'Persona se especializa en Empleado y Cliente; Empleado en Mesero, Cocinero y JefeTurno. Mesa, Reserva, Pedido, DetallePedido y Pago concentran el ciclo operativo. Pago se especializa en PagoEfectivo y PagoElectronico.',
    figure: 'Figura 3.2',
    source: SOURCE_OOP,
    animated: 'clases',
  },
  {
    id: 'secuencia-reserva',
    title: 'Secuencia · Reservar mesa',
    group: 'poo',
    subgroup: 'secuencia',
    src: '/diagrams/poo/secuencia-reserva.png',
    alt: 'Diagrama de secuencia para reservar mesa con Cliente, Portal web, ControladorReserva, Mesa, Reserva y Base de datos.',
    caption:
      'El cliente elige fecha, hora y personas. El ControladorReserva busca mesas con capacidad suficiente, pregunta a cada Mesa si está disponible y crea la Reserva confirmada. Si no hay mesa, ofrece horarios alternativos.',
    figure: 'Figura 3.3 · CU-03',
    source: SOURCE_OOP,
    animated: 'secuencia-reserva',
  },
  {
    id: 'secuencia-pedido',
    title: 'Secuencia · Pedido y cocina',
    group: 'poo',
    subgroup: 'secuencia',
    src: '/diagrams/poo/secuencia-pedido.png',
    alt: 'Diagrama de secuencia para registrar un pedido y su preparación en cocina.',
    caption:
      'El mesero elige platos; el ControladorPedido verifica disponibilidad y crea DetallePedido con el precio vigente. La comanda queda visible para el cocinero, que marca en preparación y listo con hora de inicio y fin.',
    figure: 'Figura 3.4 · CU-07, CU-10, CU-11',
    source: SOURCE_OOP,
  },
  {
    id: 'secuencia-cobro',
    title: 'Secuencia · Cobro y comprobante',
    group: 'poo',
    subgroup: 'secuencia',
    src: '/diagrams/poo/secuencia-cobro.png',
    alt: 'Diagrama de secuencia para registrar el cobro y emitir el comprobante.',
    caption:
      'El ControladorPago pide al Pedido su total, crea PagoEfectivo o PagoElectronico, cierra el pedido, libera la mesa y envía la venta al registro electrónico, que devuelve el número de comprobante.',
    figure: 'Figura 3.5 · CU-13, CU-14',
    source: SOURCE_OOP,
  },
  {
    id: 'estado-reserva',
    title: 'Estados · Reserva',
    group: 'poo',
    subgroup: 'estados',
    src: '/diagrams/poo/estado-reserva.png',
    alt: 'Diagrama de estados de la clase Reserva: pendiente, confirmada, cancelada, cumplida y no asistió.',
    caption:
      'La reserva nace pendiente, pasa a confirmada al asignar mesa y puede terminar cancelada, cumplida o no asistida. Los tres últimos son estados finales.',
    figure: 'Figura 3.6',
    source: SOURCE_OOP,
  },
  {
    id: 'estado-pedido',
    title: 'Estados · Pedido',
    group: 'poo',
    subgroup: 'estados',
    src: '/diagrams/poo/estado-pedido.png',
    alt: 'Diagrama de estados de la clase Pedido: registrado, en preparación, listo, servido y pagado.',
    caption:
      'El pedido se registra, pasa a preparación, luego a listo, servido y pagado. Solo puede cancelarse mientras está registrado.',
    figure: 'Figura 3.7',
    source: SOURCE_OOP,
  },
  {
    id: 'estado-mesa',
    title: 'Estados · Mesa',
    group: 'poo',
    subgroup: 'estados',
    src: '/diagrams/poo/estado-mesa.png',
    alt: 'Diagrama de estados de la clase Mesa: libre, reservada, ocupada y por limpiar.',
    caption:
      'La mesa está libre por defecto; una reserva confirmada la pasa a reservada, la llegada del cliente a ocupada y el pago la devuelve a libre. Es la base del panel de estado de mesas.',
    figure: 'Figura 3.8',
    source: SOURCE_OOP,
  },
  {
    id: 'actividades-a',
    title: 'Actividades · Reserva y llegada',
    group: 'poo',
    subgroup: 'actividades',
    src: '/diagrams/poo/actividades-a.png',
    alt: 'Diagrama de actividades parte A: reserva y llegada del cliente.',
    caption:
      'El cliente solicita la reserva; el sistema decide si hay mesa o propone otro horario. Al llegar, el mesero verifica la reserva y la mesa pasa a ocupada.',
    figure: 'Figura 3.9',
    source: SOURCE_OOP,
  },
  {
    id: 'actividades-b',
    title: 'Actividades · Pedido, cocina y cobro',
    group: 'poo',
    subgroup: 'actividades',
    src: '/diagrams/poo/actividades-b.png',
    alt: 'Diagrama de actividades parte B: pedido, preparación y cobro.',
    caption:
      'El pedido aparece en cocina, el cocinero marca listo, el mesero sirve y, al terminar, el jefe de turno cobra, emite el comprobante, registra la venta y libera la mesa.',
    figure: 'Figura 3.10',
    source: SOURCE_OOP,
  },
  {
    id: 'componentes',
    title: 'Diagrama de Componentes',
    group: 'poo',
    subgroup: 'arquitectura',
    src: '/diagrams/poo/componentes.png',
    alt: 'Diagrama de componentes del sistema con control de acceso, reservas, pedidos, cocina, pagos y reportes.',
    caption:
      'Todas las peticiones pasan por control de acceso. Pedidos usa las mesas de Reservas; Cocina actualiza estados; Pagos cierra el pedido y envía la venta al registro electrónico existente.',
    figure: 'Figura 3.11',
    source: SOURCE_OOP,
  },
  {
    id: 'despliegue',
    title: 'Diagrama de Despliegue',
    group: 'poo',
    subgroup: 'arquitectura',
    src: '/diagrams/poo/despliegue.png',
    alt: 'Diagrama de despliegue con cliente, tablets del salón, cocina, servidor de aplicación y base de datos.',
    caption:
      'El cliente usa su celular o computadora; el salón y la cocina acceden por HTTPS. La aplicación se ejecuta en un servidor y se comunica con la base de datos por SQL. La integración con ventas se hace por exportación o API.',
    figure: 'Figura 3.12',
    source: SOURCE_OOP,
  },
]

export const part1Images = [
  {
    id: 'arbol-problemas',
    title: 'Árbol de problemas',
    src: '/diagrams/parte-i/arbol-problemas.png',
    alt: 'Árbol de problemas del restaurante Popular Cocina Boliviana.',
    caption:
      'Problema central: gestión manual de pedidos y mesas, sin reservas y sin conexión con el registro de ventas. Efecto final: disminución de la satisfacción y de los ingresos.',
  },
  {
    id: 'gantt',
    title: 'Planificación · Gantt',
    src: '/diagrams/parte-i/gantt.png',
    alt: 'Diagrama de Gantt del proyecto entre octubre y diciembre de 2026.',
    caption:
      'Fases de generalidades, levantamiento, análisis estructurado, diseño, UML, publicación y defensa. La defensa está prevista para el 8 de diciembre de 2026.',
  },
] as const

export const allDiagrams: Diagram[] = [...structuredDiagrams, ...oopDiagrams]

/** Light WebP thumbnail for cards; the full PNG is loaded only in the lightbox. */
export const diagramThumb = (diagram: Diagram): string =>
  `/diagrams/${diagram.group === 'estructurado' ? 'estructurado' : 'poo'}/thumbs/${diagram.id}.webp`

export const structuredByTab = (tab: StructuredTab) =>
  structuredDiagrams.filter((d) => d.subgroup === tab)

export const oopByTab = (tab: OopTab) =>
  oopDiagrams.filter((d) => d.subgroup === tab)
