/**
 * 10 entidades principales de la síntesis.
 * El modelo oficial declara 17 tablas; las 7 restantes no están documentadas en el blog.
 */
export const dataDictionary = [
  {
    entity: 'Cliente',
    fields: ['ci (PK)', 'nombre', 'teléfono', 'email', 'fechaRegistro'],
  },
  {
    entity: 'Empleado',
    fields: ['idEmpleado (PK)', 'ci', 'nombre', 'cargo', 'fechaIngreso', 'sueldo'],
  },
  {
    entity: 'Turno',
    fields: ['idTurno (PK)', 'fecha', 'horaInicio', 'horaFin', 'idJefe (FK)'],
  },
  {
    entity: 'Mesa',
    fields: ['numero (PK)', 'capacidad', 'estado', 'seccion'],
  },
  {
    entity: 'Reserva',
    fields: ['idReserva (PK)', 'ci (FK)', 'numeroMesa (FK)', 'fecha', 'hora', 'cantPersonas', 'estado'],
  },
  {
    entity: 'Pedido',
    fields: ['idPedido (PK)', 'idReserva (FK)', 'numeroMesa (FK)', 'idMesero (FK)', 'fechaHora', 'estado'],
  },
  {
    entity: 'DetallePedido',
    fields: ['idDetalle (PK)', 'idPedido (FK)', 'idPlato (FK)', 'cantidad', 'precioUnitario', 'estado', 'horaInicio', 'horaFin'],
  },
  {
    entity: 'Plato',
    fields: ['idPlato (PK)', 'idCategoria (FK)', 'nombre', 'descripcion', 'precio', 'disponible'],
  },
  {
    entity: 'Pago',
    fields: ['idPago (PK)', 'idPedido (FK)', 'monto', 'fechaHora', 'tipoPago'],
  },
  {
    entity: 'Comprobante',
    fields: ['numero (PK)', 'idPago (FK)', 'nitCi', 'razonSocial', 'monto', 'fecha'],
  },
] as const

export const events = [
  {
    trigger: 'El cliente solicita una reserva',
    response: 'Verificar disponibilidad y capacidad; confirmar o proponer otro horario.',
  },
  {
    trigger: 'El cliente cancela una reserva',
    response: 'Liberar la mesa y registrar el estado cancelado.',
  },
  {
    trigger: 'El cliente llega al restaurante',
    response: 'Verificar la reserva, hacer check-in y ocupar la mesa.',
  },
  {
    trigger: 'El mesero registra un pedido',
    response: 'Validar menú, horario y disponibilidad; generar la comanda.',
  },
  {
    trigger: 'El cocinero actualiza la preparación',
    response: 'Registrar inicio y fin, y avisar que el plato está listo.',
  },
  {
    trigger: 'El mesero marca el pedido servido',
    response: 'Actualizar el estado y liberar la comanda de cocina.',
  },
  {
    trigger: 'El jefe de turno registra el cobro',
    response: 'Calcular total, registrar pago, emitir comprobante y liberar mesa.',
  },
  {
    trigger: 'El jefe de turno administra menú y personal',
    response: 'Actualizar platos, precios, mesas, empleados, turnos y reportes.',
  },
] as const
