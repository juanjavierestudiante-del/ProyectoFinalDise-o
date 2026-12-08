export const cover = {
  university: 'Universidad Mayor de San Andrés',
  faculty: 'Facultad de Ciencias Puras y Naturales',
  career: 'Carrera de Informática',
  title: 'Sistema Web de Gestión de Pedidos y Reservas',
  subtitle: 'para el Restaurante Popular Cocina Boliviana',
  company: 'Restaurante Popular Cocina Boliviana',
  subject: 'Análisis y Diseño de Sistemas',
  teacher: 'M. Sc Miguel Costaña Mier',
  year: '2026',
  city: 'La Paz — Bolivia',
  address: 'Calle Murillo 826, La Paz',
  schedule: 'Lunes a sábado · 12:00–14:30',
  tagline:
    'Cocina contemporánea boliviana, menú de tres tiempos y atención por orden de llegada.',
  members: [
    'Argani Mamani Cecilia',
    'Quispe Espinal Cristian Alexander',
    'Quispe Lopez Grover',
    'Soliz Ticona Cristhian Alexander',
    'Sullcata Titirico Juan Javier',
    'Torrez Espinoza Franz Omar',
  ],
} as const

export const metrics = [
  { value: '06', label: 'integrantes' },
  { value: '14', label: 'requisitos funcionales' },
  { value: '07', label: 'requisitos no funcionales' },
  { value: '17', label: 'tablas oficiales' },
  { value: '12', label: 'diagramas estructurados' },
  { value: '12', label: 'diagramas UML' },
] as const

export const intro = {
  eyebrow: '02 · Introducción',
  title: 'Un restaurante pequeño, una operación que no cabe en la memoria.',
  lede:
    'Popular Cocina Boliviana sirve comida boliviana contemporánea en el centro histórico de La Paz. Su menú de tres tiempos cambia cada semana y el salón trabaja por orden de llegada. La calidad de la comida es alta; la coordinación entre salón, cocina y caja todavía es manual.',
  paragraphs: [
    'El restaurante atiende en salón y no ofrece un servicio de reservas. Los clientes llegan directamente al local y esperan a que haya una mesa libre. La atención se organiza alrededor de cuatro roles: el cliente, el mesero que toma el pedido, el cocinero que lo prepara y el jefe de turno que supervisa y cobra.',
    'Ya existe un registro electrónico de ventas, se emiten facturas y se elaboran reportes. Sin embargo, los pedidos se toman en el salón, se transmiten verbalmente a la cocina y se cobran al final, sin un registro centralizado que permita saber qué mesas están ocupadas o qué pedidos están pendientes.',
    'El proyecto analiza y diseña un sistema web que incorpora reservas, pedidos, cocina, cobro y facturación, administración de menú, mesas y personal, y reportes. Se modela con Análisis Estructurado y con UML, y se publica de forma iterativa en un blog académico.',
  ],
  facts: [
    { label: 'Dirección', value: 'Calle Murillo 826' },
    { label: 'Horario', value: '12:00–14:30' },
    { label: 'Reservas', value: 'No disponibles' },
    { label: 'Menú', value: '3 tiempos, semanal' },
  ],
  problems: [
    {
      number: '01',
      title: 'Filas y espera',
      text: 'Sin reservas, el cliente debe llegar temprano y esperar una mesa. El restaurante no puede anticipar la demanda.',
      tag: 'Ausencia de reservas',
    },
    {
      number: '02',
      title: 'Pedidos manuales',
      text: 'La comanda viaja del salón a la cocina de forma verbal. Se pierden detalles, se duplican errores y no hay trazabilidad.',
      tag: 'Comunicación salón–cocina',
    },
    {
      number: '03',
      title: 'Cobro desconectado',
      text: 'El cobro se registra al final y la venta se vuelve a digitar en el sistema electrónico. El reproceso consume tiempo.',
      tag: 'Integración con ventas',
    },
    {
      number: '04',
      title: 'Datos dispersos',
      text: 'No hay datos de ocupación, tiempos de atención ni reservas para decidir. La operación se gobierna por intuición.',
      tag: 'Falta de información',
    },
  ],
  generalObjective:
    'Analizar y diseñar un sistema web de gestión de pedidos y reservas para el Restaurante Popular Cocina Boliviana de la ciudad de La Paz, aplicando el Análisis Estructurado y el Análisis y Diseño Orientado a Objetos con UML.',
  specificObjectives: [
    'Identificar los procesos actuales de atención, pedidos, cobro y facturación, y las necesidades de sus usuarios.',
    'Definir los requerimientos funcionales y no funcionales, incluyendo el servicio de reservas.',
    'Modelar los procesos y los datos con DFD, diccionario de datos y modelo entidad-relación.',
    'Diseñar el modelo relacional, la estructura modular y las interfaces principales.',
    'Modelar el sistema con UML: casos de uso, clases, secuencia y estados.',
    'Definir la arquitectura de la página web de reservas y pedidos.',
    'Publicar de forma iterativa e incremental el avance en un blog o sitio web.',
  ],
} as const

export type ModuleItem = {
  id: string
  title: string
  description: string
  icon: string
}

export const modules: ModuleItem[] = [
  {
    id: 'reservas',
    title: 'Reservas',
    description:
      'Disponibilidad por fecha, hora y capacidad. Confirmación, cancelación y check-in.',
    icon: 'CalendarCheck',
  },
  {
    id: 'pedidos',
    title: 'Pedidos',
    description:
      'Comanda por mesa, detalle de platos, precio vigente y estado del pedido.',
    icon: 'ClipboardList',
  },
  {
    id: 'cocina',
    title: 'Cocina',
    description:
      'Comandas pendientes, inicio y fin de preparación, aviso de plato listo.',
    icon: 'ChefHat',
  },
  {
    id: 'cobro',
    title: 'Cobro y facturación',
    description:
      'Efectivo, tarjeta o QR; cálculo de cambio, comprobante y envío a ventas.',
    icon: 'ReceiptText',
  },
  {
    id: 'administracion',
    title: 'Administración',
    description:
      'Platos, categorías, mesas, empleados, turnos y control de acceso por rol.',
    icon: 'Settings2',
  },
  {
    id: 'reportes',
    title: 'Reportes',
    description:
      'Reservas, ocupación, tiempos de atención y ventas para decidir con datos.',
    icon: 'BarChart3',
  },
]

export const methodology = {
  paradigms: [
    {
      title: 'Análisis Estructurado',
      detail:
        'Yourdon (1993): procesos y datos mediante DFD, diccionario de datos y modelo entidad-relación.',
    },
    {
      title: 'Análisis y Diseño Orientado a Objetos',
      detail:
        'UML 2.x: actores, casos de uso, clases, secuencia, estados, actividades, componentes y despliegue.',
    },
    {
      title: 'Ciclo de vida iterativo',
      detail:
        'Kendall & Kendall (2011), aplicado de forma iterativa e incremental con publicación progresiva.',
    },
  ],
  tools: [
    'Draw.io / diagrams.net',
    'Google Docs',
    'Blogger',
    'Graphviz',
    'Matplotlib',
    'UML 2.x',
    'Yourdon DFD',
  ],
}

export const stack = [
  {
    name: 'React',
    category: 'Frontend',
    note: 'Interfaz del portal y paneles por rol.',
  },
  {
    name: 'Vite',
    category: 'Frontend',
    note: 'Build y desarrollo del sistema publicado.',
  },
  {
    name: 'React Router',
    category: 'Frontend',
    note: 'Rutas del portal, acceso y paneles internos.',
  },
  {
    name: 'Lucide',
    category: 'Frontend',
    note: 'Iconografía consistente de la interfaz.',
  },
  {
    name: 'Supabase',
    category: 'Backend / BaaS',
    note: 'Autenticación, base de datos y servicios en tiempo real.',
  },
  {
    name: 'PostgreSQL',
    category: 'Base de datos',
    note: 'Modelo relacional oficial de 17 tablas en Supabase.',
  },
  {
    name: 'Render',
    category: 'Hosting',
    note: 'Despliegue público del sistema en producción.',
  },
  {
    name: 'CSS propio',
    category: 'Frontend',
    note: 'Tokens, tipografía y estilos del sistema original.',
  },
] as const

export const architecture = [
  {
    layer: 'Presentación',
    content:
      'Portal del cliente y paneles del mesero, la cocina y el jefe de turno, ejecutados en el navegador.',
    note: 'Cada rol ve solo las pantallas que necesita.',
  },
  {
    layer: 'Lógica de negocio',
    content:
      'Módulos de reservas, pedidos, cocina, pagos, menú, turnos y reportes, más el control de acceso.',
    note: 'Concentra las reglas del restaurante en un solo lugar.',
  },
  {
    layer: 'Datos',
    content:
      'Base de datos relacional con las 17 tablas oficiales del modelo entidad-relación.',
    note: 'Integridad con claves foráneas y datos centralizados.',
  },
] as const

export const actors = [
  {
    name: 'Cliente',
    description:
      'Consume en el restaurante o desea reservar. Registrado con CI y fecha de registro.',
    goal: 'Reservar una mesa y consultar el menú.',
  },
  {
    name: 'Mesero',
    description:
      'Empleado de salón asignado a una sección. Toma el pedido del cliente.',
    goal: 'Registrar pedidos sin errores y conocer el estado de las mesas.',
  },
  {
    name: 'Cocinero',
    description:
      'Empleado de cocina con una especialidad. Prepara los platos pedidos.',
    goal: 'Recibir comandas y avisar cuándo un plato está listo.',
  },
  {
    name: 'Jefe de turno',
    description:
      'Supervisa la operación de un turno y cobra. Controla menú, mesas y reportes.',
    goal: 'Cobrar, emitir el comprobante y controlar la operación.',
  },
] as const

export const requirements = [
  { code: 'RF-01', title: 'Clientes', text: 'Registrar y actualizar CI, nombre, teléfono y correo.' },
  { code: 'RF-02', title: 'Menú', text: 'Consultar platos por categoría, con precio y disponibilidad.' },
  { code: 'RF-03', title: 'Reservar', text: 'Reservar mesa por fecha, hora y personas, verificando capacidad.' },
  { code: 'RF-04', title: 'Cancelar reserva', text: 'Cancelar una reserva y consultar su estado.' },
  { code: 'RF-05', title: 'Check-in', text: 'Registrar la llegada del cliente y ocupar la mesa asignada.' },
  { code: 'RF-06', title: 'Pedido', text: 'Registrar uno o varios platos y cantidades por mesa.' },
  { code: 'RF-07', title: 'Cocina', text: 'Mostrar comandas y registrar inicio, fin y estado de preparación.' },
  { code: 'RF-08', title: 'Disponibilidad', text: 'Marcar un plato como no disponible para que no se pida.' },
  { code: 'RF-09', title: 'Cobro', text: 'Registrar efectivo con cambio o pago electrónico con últimos 4 dígitos.' },
  { code: 'RF-10', title: 'Comprobante', text: 'Emitir comprobante y enviar la venta al registro electrónico.' },
  { code: 'RF-11', title: 'Turnos', text: 'Gestionar turnos, empleados asignados y jefe responsable.' },
  { code: 'RF-12', title: 'Catálogo', text: 'Gestionar platos, categorías y mesas: altas, bajas y cambios.' },
  { code: 'RF-13', title: 'Reportes', text: 'Generar reportes de reservas, ocupación, tiempos y ventas.' },
  { code: 'RF-14', title: 'Acceso', text: 'Autenticar usuarios y restringir funciones según su rol.' },
] as const

export const nonFunctional = [
  { category: 'Usabilidad', text: 'Interfaz simple, usable en tabletas y computadoras; portal móvil para clientes.' },
  { category: 'Rendimiento', text: 'Consultas habituales en menos de 3 segundos con carga normal del salón.' },
  { category: 'Seguridad', text: 'Usuario y contraseña con permisos por rol; solo últimos 4 dígitos del pago.' },
  { category: 'Disponibilidad', text: 'Disponible durante todo el horario de atención del restaurante.' },
  { category: 'Integridad', text: 'Claves foráneas: no hay pedidos sin mesa ni pagos sin pedido.' },
  { category: 'Mantenibilidad', text: 'Arquitectura por capas y módulos independientes.' },
  { category: 'Compatibilidad', text: 'Navegadores web actuales sin instalar programas adicionales.' },
] as const

export const systemRoles = [
  { role: 'Admin', detail: 'Configuración, menú, mesas, personal y reportes.' },
  { role: 'Mesero', detail: 'Mesas, pedidos y servicio.' },
  { role: 'Cocinero', detail: 'Comandas y estados de preparación.' },
  { role: 'Cajero', detail: 'Cobro, comprobante y cierre de pedido.' },
] as const

export const timeline = [
  { phase: 'Fase 1', activity: 'Generalidades y marco teórico', dates: '24–25 oct' },
  { phase: 'Fase 1', activity: 'Levantamiento de información', dates: '24–26 oct' },
  { phase: 'Fase 2', activity: 'Análisis estructurado: DFD, diccionario y MER', dates: '26–27 oct' },
  { phase: 'Fase 2', activity: 'Diseño estructurado: modelo relacional e interfaces', dates: '27–28 oct' },
  { phase: 'Fase 3', activity: 'Análisis orientado a objetos con UML', dates: '28–29 oct' },
  { phase: 'Fase 3', activity: 'Diseño orientado a objetos y prototipo', dates: '28–29 oct' },
  { phase: 'Fase 4', activity: 'Publicación del blog y revisión final', dates: '27–29 oct' },
  { phase: 'Cierre', activity: 'Defensa del proyecto', dates: '08 dic' },
] as const
