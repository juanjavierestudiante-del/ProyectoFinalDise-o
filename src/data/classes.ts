export type ClassCard = {
  name: string
  kind: string
  fields: string[]
  methods: string[]
  relations: string
}

export const classCards: ClassCard[] = [
  {
    name: 'Persona',
    kind: 'Base',
    fields: ['ci: String', 'nombre: String', 'teléfono: String', 'email: String'],
    methods: ['nombreCompleto(): String', 'actualizarContacto()'],
    relations: 'Se especializa en Empleado y Cliente.',
  },
  {
    name: 'Empleado',
    kind: 'Especialización',
    fields: ['idEmpleado: int', 'fechaIngreso: Date', 'sueldo: Decimal', 'cargo: String'],
    methods: ['antiguedad(): int', 'asignarTurno()'],
    relations: 'Se especializa en Mesero, Cocinero y JefeTurno. Trabaja en Turno.',
  },
  {
    name: 'Cliente',
    kind: 'Especialización',
    fields: ['fechaRegistro: Date', 'correo: String', 'ci: String'],
    methods: ['reservarMesa(): Reserva', 'cancelarReserva()'],
    relations: 'Realiza 1..N Reservas.',
  },
  {
    name: 'Mesa',
    kind: 'Entidad operativa',
    fields: ['numero: int', 'capacidad: int', 'estado: String'],
    methods: ['estaDisponible(fecha, hora): bool', 'ocupar()', 'liberar()'],
    relations: 'Se reserva en Reserva y se atiende en Pedido.',
  },
  {
    name: 'Reserva',
    kind: 'Entidad operativa',
    fields: ['fecha: Date', 'hora: Time', 'cantPersonas: int', 'estado: String'],
    methods: ['confirmar()', 'cancelar()', 'registrarAsistencia()'],
    relations: 'Pertenece a un Cliente y ocupa una Mesa.',
  },
  {
    name: 'Pedido',
    kind: 'Entidad operativa',
    fields: ['fechaHora: DateTime', 'estado: String'],
    methods: ['agregarDetalle()', 'calcularTotal(): Decimal', 'cerrar()'],
    relations: 'Contiene 1..N DetallePedido. Se paga con Pago.',
  },
  {
    name: 'DetallePedido',
    kind: 'Composición',
    fields: ['cantidad: int', 'precioUnitario: Decimal', 'estado: String', 'horaInicio: DateTime', 'horaFin: DateTime'],
    methods: ['subtotal(): Decimal'],
    relations: 'Pertenece a Pedido y referencia un Plato con el precio vigente.',
  },
  {
    name: 'Pago',
    kind: 'Abstracta',
    fields: ['monto: Decimal', 'fechaHora: DateTime', 'tipoPago: String'],
    methods: ['procesar()', 'emitirComprobante()'],
    relations: 'Se especializa en PagoEfectivo y PagoElectronico.',
  },
  {
    name: 'PagoEfectivo',
    kind: 'Especialización',
    fields: ['montoRecibido: Decimal', 'cambio: Decimal'],
    methods: ['calcularCambio(): Decimal'],
    relations: 'Calcula el cambio del cobro en efectivo.',
  },
  {
    name: 'PagoElectronico',
    kind: 'Especialización',
    fields: ['tipoElectronico: String', 'nroTransaccion: String', 'entidad: String', 'ultimos4Digitos: String'],
    methods: ['validarTransaccion()'],
    relations: 'Registra tarjeta o QR sin almacenar el número completo.',
  },
]

export const stateFlows = [
  {
    title: 'Reserva',
    states: ['pendiente', 'confirmada', 'cancelada', 'cumplida', 'no asistió'],
    note: 'Nace pendiente, se confirma al asignar mesa y termina cancelada, cumplida o no asistida.',
  },
  {
    title: 'Pedido',
    states: ['registrado', 'en preparación', 'listo', 'servido', 'pagado'],
    note: 'Solo puede cancelarse mientras está registrado; después avanza hasta pagado.',
  },
  {
    title: 'Mesa',
    states: ['libre', 'reservada', 'ocupada', 'por limpiar'],
    note: 'La reserva la pasa a reservada, la llegada a ocupada y el pago la devuelve a libre.',
  },
] as const
