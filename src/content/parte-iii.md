## 3. Análisis y diseño orientado a objetos

### 3.1 Introducción al paradigma y justificación de su aplicación

El presente proyecto se desarrolla bajo el paradigma del Análisis y Diseño Orientado a Objetos (POO), utilizando el Lenguaje Unificado de Modelado (UML) como estándar para representar la solución. A diferencia del enfoque estructurado (Punto II), que descompone el sistema en procesos y flujos de datos, este paradigma modela el sistema como un conjunto de objetos autónomos (con atributos y métodos) que colaboran entre sí mediante el envío de mensajes, reflejando de manera natural la realidad operativa del Restaurante Popular Cocina Boliviana.

Justificación del Enfoque:La adopción de la POO responde a cuatro razones estratégicas del negocio:

Correspondencia con la realidad: Los roles del restaurante (Cliente, Mesero, Cocinero, Jefe de Turno) se mapean directamente como actores y clases, facilitando la validación del modelo con el personal.

Control de estados: Permite gestionar el ciclo de vida de objetos críticos como Mesa, Reserva y Pedido (ej. Libre → Ocupada → Por Limpiar), resolviendo el problema central de la falta de un registro centralizado.

Reutilización y especialización: Se aplica herencia para evitar duplicidad de datos (ej. Persona → Empleado → Mesero/Cocinero; y Pago → PagoEfectivo/PagoElectrónico).

Continuidad con la Base de Datos: El modelo Entidad-Relación oficial (17 tablas) se transforma casi de forma directa en clases, garantizando coherencia entre el análisis, el diseño y la implementación del sistema web final.

El modelo relacional oficial comprende 17 tablas. La síntesis publicada en la presentación expone 10 entidades principales; las 7 tablas restantes no están documentadas en el blog y no se reconstruyen en este documento.

Metodología de trabajo (tres niveles de modelado y una arquitectura transversal): El desarrollo se estructura en tres niveles progresivos y una vista transversal de arquitectura:

Nivel 1 – Requisitos y casos de uso: Identificación de actores, requisitos funcionales y no funcionales, y casos de uso. Los casos de uso representan una parte de los requisitos funcionales, no su totalidad.

Nivel 2 – Estructura estática: Definición del Diagrama de Clases (atributos, métodos, herencia, composición y asociaciones).

Nivel 3 – Comportamiento dinámico: Modelado de la interacción y los estados mediante Diagramas de Secuencia, Actividades y Estados.

Arquitectura del sistema: Vista transversal de diseño que organiza e instala el sistema mediante Diagramas de Componentes y de Despliegue. Complementa los tres niveles; no constituye un cuarto nivel.

Tabla 3.1

Niveles del modelado orientado a objetos y vista transversal de arquitectura

| Nivel | Pregunta que responde | Diagramas UML |
| --- | --- | --- |
| Nivel 1 · Requisitos y casos de uso | ¿Qué debe hacer el sistema y para quién? | Requisitos funcionales y no funcionales; diagrama de casos de uso; especificación de casos de uso |
| Nivel 2 · Estructura estática | ¿Qué conceptos y reglas existen en el negocio? | Diagrama de clases; diccionario de clases; correspondencia con el modelo entidad-relación |
| Nivel 3 · Comportamiento dinámico | ¿Cómo colaboran los objetos y cómo cambian de estado? | Diagramas de secuencia, de estados y de actividades |
| Arquitectura del sistema · vista transversal | ¿Cómo se organiza y se instala el sistema? | Diagramas de componentes y de despliegue |

La arquitectura del sistema no es un cuarto nivel: es una vista transversal de diseño que complementa el análisis y el diseño del sistema en los tres niveles. Los diagramas de componentes y de despliegue se desarrollan en la sección 3.6.

### 3.2 Actores y requisitos del sistema

#### 3.2.1 Identificación de actores

Los actores se identificaron a partir de la descripción de la operación del restaurante y de las tablas del modelo de datos que representan personas:

Tabla 3.2

Actores del sistema

| Actor | Descripción | Objetivo principal en el sistema |
| --- | --- | --- |
| Cliente | Persona que consume en el restaurante o desea reservar una mesa. Está registrado con su CI y fecha de registro. | Reservar una mesa con anticipación y consultar el menú. |
| Mesero | Empleado de salón asignado a una sección. Toma el pedido del cliente. | Registrar pedidos sin errores y conocer el estado de las mesas. |
| Cocinero | Empleado de cocina con una especialidad. Prepara los platos pedidos. | Recibir las comandas y avisar cuándo un plato está listo. |
| Jefe de turno | Empleado que supervisa la operación de un turno y cobra. | Cobrar, emitir el comprobante y controlar turnos, menú, mesas y reportes. |

**Correspondencia de roles.** La Parte I denomina «encargado» al rol que supervisa y cobra. La Parte II modela sus responsabilidades como dos entidades externas, «Cajero» y «Encargado». En este modelo orientado a objetos se consolidan en el actor «Jefe de turno». En la implementación, sus funciones se reparten entre los roles de acceso «Admin» y «Cajero».

#### 3.2.2 Requisitos funcionales

Tabla 3.3

Requisitos funcionales

| Código | Requisito | Problema que atiende |
| --- | --- | --- |
| RF-01 | Registrar y actualizar los datos de los clientes (CI, nombre, teléfono, correo). | Falta de datos de clientes |
| RF-02 | Consultar el menú por categorías, con precio y disponibilidad del plato. | Errores en los pedidos |
| RF-03 | Reservar una mesa indicando fecha, hora y cantidad de personas, verificando disponibilidad y capacidad. | Ausencia de reservas |
| RF-04 | Cancelar una reserva y consultar su estado. | Ausencia de reservas |
| RF-05 | Registrar la llegada del cliente con reserva y ocupar la mesa asignada. | Desconocimiento de mesas ocupadas |
| RF-06 | Registrar el pedido de una mesa con uno o varios platos y cantidades. | Errores y demoras en pedidos |
| RF-07 | Mostrar a la cocina las comandas pendientes y registrar el estado de cada plato (en preparación, listo) con su hora de inicio y fin. | Demoras salón-cocina; falta de tiempos de atención |
| RF-08 | Marcar un plato como no disponible para que no pueda pedirse. | Errores en los pedidos |
| RF-09 | Registrar el cobro en efectivo (con cálculo de cambio) o electrónico (tipo, n.º de transacción, entidad, últimos 4 dígitos). | Cobro manual sin conexión con ventas |
| RF-10 | Emitir el comprobante de pago y enviar la venta al registro electrónico de ventas existente. | Reproceso al pasar datos a ventas |
| RF-11 | Gestionar turnos, la asignación de empleados a turnos y el jefe responsable. | Falta de organización del personal |
| RF-12 | Gestionar platos, categorías y mesas (altas, bajas y cambios). | Información desactualizada |
| RF-13 | Generar reportes de reservas, ocupación de mesas, tiempos de atención y ventas. | Falta de datos para decidir |
| RF-14 | Autenticar usuarios y restringir las funciones según su rol. | Seguridad de la información |

#### 3.2.3 Requisitos no funcionales

Tabla 3.4

Requisitos no funcionales

| Categoría | Requisito |
| --- | --- |
| Usabilidad | Interfaz simple, utilizable desde tabletas y computadoras por personal sin formación técnica; el portal del cliente debe poder usarse desde un celular. |
| Rendimiento | Las consultas habituales (estado de mesas, comandas) deben responder en menos de 3 segundos con la carga normal del salón. |
| Seguridad | Acceso mediante usuario y contraseña con permisos por rol. En pagos electrónicos solo se almacenan los últimos 4 dígitos del instrumento, nunca el número completo. |
| Disponibilidad | El sistema debe estar disponible durante todo el horario de atención del restaurante. |
| Integridad | Los datos se guardan en una base de datos relacional con claves foráneas, de modo que no existan pedidos sin mesa ni pagos sin pedido. |
| Mantenibilidad | Arquitectura por capas y módulos independientes para poder modificar una parte (por ejemplo, el módulo de pagos) sin afectar a las demás. |
| Compatibilidad | Funcionamiento en los navegadores web actuales sin instalar programas adicionales. |

### 3.3 Modelo de casos de uso

Figura 3.1

Diagrama de casos de uso del sistema web del restaurante Popular Cocina Boliviana

### 3.4 Modelo estructural: diagrama de clases

Figura 3.2

Diagrama de clases del sistema del restaurante Popular Cocina Boliviana

### 3.5 Diagramas de comportamiento: interacción, estados y actividades

#### 3.5.1 Diagramas de secuencia

Figura 3.3

Diagrama de secuencia: Reservar mesa (CU-03)

La reserva comienza con el cliente en el portal. El ControladorReserva consulta las mesas con capacidad suficiente y, por cada una, pregunta a la propia Mesa si está disponible en la fecha y hora solicitadas (mensaje estaDisponible). Si hay una mesa, se crea el objeto Reserva, se guarda con estado «confirmada» y se devuelve el número de reserva; si no, se ofrecen horarios alternativos. La verificación de disponibilidad la hace la clase Mesa porque ella es la experta en su propia información (principio de responsabilidad).

Figura 3.4

Diagrama de secuencia: Registrar pedido y preparación en cocina (CU-07, CU-10, CU-11)

El mesero elige los platos y el ControladorPedido crea el Pedido. Por cada plato verifica su disponibilidad y crea un DetallePedido con el precio vigente, de modo que un cambio posterior de precio no altera pedidos anteriores. Al guardar, la comanda queda visible para el cocinero, quien cambia el estado de cada detalle a «en preparación» (con hora de inicio) y luego a «listo» (con hora de fin). Estas dos marcas de tiempo permiten medir el tiempo de preparación, dato que hoy el restaurante no tiene, y avisan al mesero que debe servir.

Figura 3.5

Diagrama de secuencia: Registrar cobro y emitir comprobante (CU-13, CU-14)

El ControladorPago solicita al Pedido su total mediante calcularTotal(), que suma los subtotales de sus detalles. Según la forma de pago se crea un PagoEfectivo (que calcula el cambio) o un PagoElectronico (que guarda los datos de la transacción). Luego el pedido se cierra, la mesa se libera y la venta se envía al registro electrónico existente, que devuelve el número de comprobante. Con esta conexión se elimina el reproceso de digitar la venta por segunda vez.

#### 3.5.2 Diagramas de estados de Reserva, Pedido y Mesa

Figura 3.6

Diagrama de estados de la clase Reserva

Una reserva nace pendiente mientras se verifica la disponibilidad. Pasa a confirmada cuando se asigna una mesa. Desde ahí puede ser cancelada por el cliente, cumplida cuando el cliente llega y el mesero registra su asistencia, o no asistió si vence el tiempo de tolerancia. Los tres últimos son estados finales.

Figura 3.7

Diagrama de estados de la clase Pedido

Figura 3.8

Diagrama de estados de la clase Mesa

El pedido se registra, pasa a en preparación cuando el cocinero empieza, a listo cuando termina, a servido cuando el mesero lo entrega y a pagado al registrarse el cobro. Solo mientras está en estado registrado puede cancelarse.

La mesa está libre por defecto. Una reserva confirmada la pasa a reservada; al llegar el cliente (o si llega sin reserva) queda ocupada; al pagarse el pedido vuelve a libre. Si la reserva se cancela o el cliente no asiste, la mesa reservada también vuelve a libre. Este diagrama es la base del panel de estado de mesas del mesero (CU-08).

#### 3.5.3 Diagramas de actividades: reserva, pedido y cobro

Figura 3.9

Diagrama de actividades, parte A: reserva y llegada del cliente

Figura 3.10

Diagrama de actividades, parte B: pedido, preparación y cobro

En la parte A, el cliente solicita la reserva y el sistema decide automáticamente si hay mesa; si no la hay, propone otro horario y el ciclo se repite. Al llegar, el mesero verifica la reserva y la mesa pasa a ocupada. En la parte B, el pedido registrado aparece sin intermediarios en la pantalla de cocina, el cocinero marca los platos listos, el mesero los sirve y, si el cliente pide más, se vuelve a registrar un pedido (bucle). Cuando el cliente termina, el jefe de turno cobra, el sistema emite el comprobante, registra la venta y libera la mesa.

### 3.6 Arquitectura del sistema

La arquitectura elegida es una aplicación web en tres capas, porque el proyecto propone un sistema web (sección 1.5), debe usarse desde distintos dispositivos del salón y la cocina, y requiere que los datos estén centralizados.

Tabla 3.11

Capas de la arquitectura

| Capa | Contenido | Justificación |
| --- | --- | --- |
| Presentación | Portal del cliente y paneles del mesero, de la cocina y del jefe de turno, ejecutados en el navegador. | Cada rol ve solo las pantallas que necesita (RF-14) y no requiere instalar programas. |
| Lógica de negocio | Módulos de reservas, pedidos, cocina, pagos, menú, turnos y reportes, más el control de acceso. Aquí viven los controladores y las clases de dominio. | Concentra las reglas del restaurante en un solo lugar y permite cambiar un módulo sin afectar a los demás. |
| Datos | Base de datos relacional con las 17 tablas oficiales del modelo entidad-relación. | Garantiza la integridad con claves foráneas y centraliza la información. |

#### 3.6.1 Diagrama de componentes

Figura 3.11

Diagrama de componentes del sistema

Todas las peticiones de los paneles pasan primero por el componente de control de acceso, que valida el usuario y su rol. Las líneas punteadas entre módulos indican dependencias: Pedidos usa las mesas gestionadas por Reservas; Cocina actualiza el estado de los pedidos; Pagos cierra el pedido y envía la venta al registro electrónico de ventas existente, que se conserva y se integra en lugar de reemplazarse.

#### 3.6.2 Diagrama de despliegue

Figura 3.12

Diagrama de despliegue del sistema

El cliente usa su propio celular o computadora para reservar. En el local, las tabletas o computadoras del salón y la cocina acceden a la aplicación mediante HTTPS. La aplicación web se ejecuta en un servidor de aplicación y se comunica con el servidor de base de datos por SQL; ambos pueden alojarse en el mismo equipo al inicio, dado el tamaño del restaurante. La integración con el sistema de ventas existente se hace por exportación o interfaz de programación, según lo que ese sistema permita.
