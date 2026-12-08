### UNIVERSIDAD MAYOR DE SAN ANDRÉS

### FACULTAD DE CIENCIAS PURAS Y NATURALES

### CARRERA DE INFORMÁTICA

### PROYECTO:

### SISTEMA WEB DE GESTIÓN DE PEDIDOS Y RESERVAS PARA EL RESTAURANTE POPULAR COCINA BOLIVIANA

### NOMBRE DE LA EMPRESA:

Restaurante Popular Cocina Boliviana

### MATERIA: ANÁLISIS Y DISEÑO DE SISTEMAS

DOCENTE:  M. Sc Miguel Costaña Mier

### ESTUDIANTES:

Argani Mamani Cecilia

Quispe Espinal Cristian Alexander

Quispe Lopez Grover

Soliz Ticona Cristhian Alexander

Sullcata Titirico Juan Javier

Torrez Espinoza Franz Omar

La Paz – Bolivia, 2026

## Tabla de contenido

> La referencia numérica corresponde a la paginación del documento original.

- **1. Generalidades y marco teórico** — 3
  - 1.1 Introducción — 3
  - 1.2 Antecedentes — 3
  - 1.3 Planteamiento del problema — 4
  - 1.4 Árbol de problemas — 4
  - 1.5 Formulación del problema — 5
  - 1.6 Propósito del estudio — 6
    - 1.6.1 Objetivo general
    - 1.6.2 Objetivos específicos
  - 1.7 Método, medios e instrumentos de investigación — 6
    - 1.7.1 Justificación
    - 1.7.2 Alcances y limitaciones
    - 1.7.3 Metodología y procedimiento de investigación
    - 1.7.4 Técnicas e instrumentos de investigación
    - 1.7.5 Medios y herramientas
  - 1.8 Planificación de actividades — 9
- **Bibliografía** — 11

## 1. Generalidades y marco teórico

### 1.1 Introducción

Los restaurantes son negocios en los que la calidad de la atención pesa tanto como la calidad de la comida. En una ciudad como La Paz, donde la gastronomía boliviana forma parte de la identidad cultural y recibe a vecinos y visitantes, un restaurante del centro histórico debe responder con rapidez, orden y buen trato a clientes que llegan en horarios y cantidades muy variables.

El presente proyecto desarrolla el análisis y el diseño de un sistema web de gestión de pedidos y reservas para el restaurante Popular Cocina Boliviana, ubicado en la calle Murillo, en el centro histórico de la ciudad de La Paz. El restaurante atiende en salón y no ofrece un servicio de reservas. El sistema propuesto incorpora una página web donde los clientes pueden consultar el menú, verificar la disponibilidad de mesas y reservar, además de herramientas internas para que el mesero, la cocina y el encargado registren pedidos, controlen su preparación y registren los cobros, en efectivo, con tarjeta o con QR, y emitan las facturas.

El trabajo se desarrolla bajo los paradigmas del Análisis Estructurado y del Análisis y Diseño Orientado a Objetos con UML, de forma iterativa e incremental, y se publica progresivamente en un blog o sitio web. El proyecto completo se organiza en tres partes: la Parte I presenta las generalidades y el marco teórico; la Parte II desarrollará el análisis y diseño estructurado; y la Parte III, el análisis y diseño orientado a objetos. El presente documento corresponde a la Parte I.

### 1.2 Antecedentes

En los últimos años, muchos restaurantes han incorporado herramientas digitales para recibir reservas, tomar pedidos y emitir comprobantes, con el fin de reducir los tiempos de espera, evitar errores y conocer mejor a sus clientes. Estas herramientas van desde páginas web con formularios de reserva hasta sistemas de comandas electrónicas conectados con la cocina.

Popular Cocina Boliviana es un restaurante de comida tradicional boliviana ubicado en la calle Murillo, en el centro histórico de La Paz, que atiende al público en salón. En este restaurante no existe un servicio de reservas: los clientes llegan directamente al local y esperan a que haya una mesa libre. La atención se organiza alrededor de cuatro roles: el cliente, el mesero que toma el pedido, el cocinero que lo prepara y el encargado que supervisa la operación y cobra.

El restaurante ya cuenta con un registro electrónico de ventas, emite facturas y elabora reportes; sin embargo, no dispone de un sistema que gestione las reservas ni que coordine los pedidos entre el salón y la cocina. Este proyecto representa una oportunidad de integrar esos procesos partiendo del análisis de la operación real del restaurante y de las necesidades de sus usuarios.

### 1.3 Planteamiento del problema

El restaurante cuenta con un registro electrónico de ventas, emite facturas y elabora reportes. Sin embargo, la atención en el salón depende de procesos manuales y de la comunicación verbal entre el personal: los pedidos se toman en el salón, se transmiten a la cocina y se cobran al final, sin un registro centralizado que permita saber en cada momento qué mesas están ocupadas o qué pedidos están pendientes, y sin una conexión directa con el registro de ventas.

A esto se suma la ausencia de un servicio de reservas. Los clientes no pueden asegurar una mesa con anticipación, por lo que en horas de mayor afluencia pueden esperar demasiado o retirarse, y el restaurante no puede anticipar la demanda ni organizar mejor sus mesas y su personal.

Estas situaciones generan errores en los pedidos, demoras entre el salón y la cocina, reproceso al pasar la información del pedido al registro de ventas, y falta de datos sobre reservas, ocupación de mesas y tiempos de atención para tomar decisiones. En consecuencia, disminuye la satisfacción del cliente y se pierden oportunidades de venta.

### 1.4 Árbol de problemas

La Figura 1 resume las causas y los efectos del problema central identificado. Las causas se ubican en la parte inferior del árbol y los efectos en la parte superior.

Figura 1

Árbol de problemas del restaurante Popular Cocina Boliviana

Fuente: Elaboración propia.

### 1.5 Formulación del problema

¿Cómo mejorar la atención al cliente y el control de pedidos, mesas, cobros y facturación del restaurante Popular Cocina Boliviana, incorporando un servicio de reservas, mediante el análisis y diseño de un sistema web?

Preguntas de apoyo:

¿Qué procesos y datos intervienen en la atención del restaurante, desde la llegada del cliente hasta el cobro y la facturación?

¿Qué requerimientos debe cumplir un sistema que gestione pedidos y reservas?

¿Qué modelos estructurados y orientados a objetos permiten representar y diseñar ese sistema?

### 1.6 Propósito del estudio

#### 1.6.1 Objetivo general

Analizar y diseñar un sistema web de gestión de pedidos y reservas para el restaurante Popular Cocina Boliviana de la ciudad de La Paz, aplicando el Análisis Estructurado y el Análisis y Diseño Orientado a Objetos con UML.

#### 1.6.2 Objetivos específicos

1. Identificar los procesos actuales de atención, pedidos, cobro y facturación del restaurante y las necesidades de sus usuarios.

2. Definir los requerimientos funcionales y no funcionales del sistema, incluyendo el servicio de reservas.

3. Modelar los procesos y los datos mediante diagramas de flujo de datos, diccionario de datos y modelo entidad-relación.

4. Diseñar el modelo relacional, la estructura modular y las interfaces principales del sistema.

5. Modelar el sistema con UML: casos de uso, diagramas de clases, de secuencia y de estados.

6. Definir la arquitectura de la página web de reservas y pedidos.

7. Publicar de forma iterativa e incremental el avance del trabajo en un blog o sitio web.

### 1.7 Método, medios e instrumentos de investigación

#### 1.7.1 Justificación

Social: los clientes podrán reservar mesa sin desplazarse y reducir su tiempo de espera, y el personal contará con una forma de trabajo más ordenada.

Económica: integrar los pedidos con el cobro y la facturación reduce errores y reprocesos, y las reservas permiten aprovechar mejor las mesas y anticipar la demanda.

Técnica: el diseño modular y el uso de tecnologías web permiten implementar el sistema de manera gradual y mantenerlo con facilidad.

Académica: el proyecto aplica de forma integrada el Análisis Estructurado y el Análisis y Diseño Orientado a Objetos sobre un caso real.

#### 1.7.2 Alcances y limitaciones

Alcances:

El sistema se plantea para un único local: el restaurante Popular Cocina Boliviana, en el centro de La Paz.

Incluye los módulos de reservas, pedidos, cocina, cobro (en efectivo, con tarjeta y con QR) con registro de la factura, administración (sopas, platos, postres, mesas y empleados) y reportes.

Comprende el análisis y el diseño completos (modelos estructurados y orientados a objetos) y el diseño de las interfaces principales.

Limitaciones:

No incluye una pasarela de pagos en línea (los pagos con tarjeta y QR se registran, no se procesan), servicio a domicilio, control de inventario de insumos ni contabilidad.

No se incluye la migración de datos ni la conexión con el sistema electrónico de ventas que el restaurante utiliza actualmente; se plantea como una etapa posterior.

El sistema registra los datos de la factura de cada cobro (número, NIT o CI, razón social y monto); la integración con el sistema oficial de facturación impositiva queda fuera del alcance.

La información sobre los procesos del restaurante se obtiene mediante observación, entrevistas y encuestas, por lo que puede ajustarse en las siguientes iteraciones.

#### 1.7.3 Metodología y procedimiento de investigación

La investigación es de tipo aplicado y descriptivo, y sigue el enfoque del ciclo de vida de desarrollo de sistemas (Kendall & Kendall, 2011), aplicado de forma iterativa. Se utiliza el método analítico-sintético: el proceso de atención del restaurante se descompone en sus partes (reserva, pedido, preparación, cobro, administración) para estudiarlas por separado y luego integrarlas en modelos coherentes.

Como metodología de desarrollo se emplean dos enfoques complementarios. El Análisis Estructurado (Yourdon, 1993) modela el sistema desde los procesos y los datos mediante diagramas de flujo de datos, diccionario de datos y modelo entidad-relación. El enfoque orientado a objetos modela el sistema desde las clases y su comportamiento mediante UML (Booch et al., 2006). Ambos se aplican de forma iterativa e incremental: en cada iteración se levanta información, se analiza, se diseña y se publica un nuevo conjunto de modelos en el blog o sitio web.

#### 1.7.4 Técnicas e instrumentos de investigación

Las técnicas e instrumentos que se aplicarán para obtener la información se resumen en la tabla siguiente.

Tabla 1

Técnicas e instrumentos de recolección de información

| Técnica | Instrumento | Fuente | Propósito |
| --- | --- | --- | --- |
| Observación directa | Guía de observación | Salón y cocina del restaurante | Identificar el flujo real de atención desde la llegada del cliente hasta el cobro. |
| Entrevista | Guion de entrevista | Encargado, meseros y cocinero | Conocer los procesos, problemas y necesidades del personal. |
| Encuesta | Cuestionario breve | Clientes | Medir el interés en consultar el menú y reservar mesa por internet. |
| Revisión documental | Lista de verificación | Menú, comandas, facturas, reportes y registro electrónico de ventas | Identificar los datos que maneja el restaurante. |

Fuente: Elaboración propia.

#### 1.7.5 Medios y herramientas

Para el modelado se utilizan el Lenguaje Unificado de Modelado (UML 2.x) y la notación de diagramas de flujo de datos de Yourdon (1993). Los diagramas se generan con herramientas de diagramación automatizada (Graphviz y Matplotlib), el documento se redacta en un procesador de texto y el avance se publica en un blog o sitio web.

### 1.8 Planificación de actividades

La planificación se organiza por fases y tareas entre el 24 y el 29 de octubre de 2026. Todo el trabajo, incluido el blog o sitio web con su contenido, se concluye el 29 de octubre de 2026, última fecha del plazo de publicación (27 al 29 de octubre). El 8 de diciembre de 2026 corresponde únicamente a la defensa del proyecto.

Tabla 2

Cronograma de actividades

| Fase | Actividad | Inicio | Fin |
| --- | --- | --- | --- |
| Fase 1: Inicio | 1. Generalidades y marco teórico (Parte I) | 24/10/2026 | 25/10/2026 |
| Fase 1: Inicio | 2. Levantamiento de información (observación, entrevistas y encuesta) | 24/10/2026 | 26/10/2026 |
| Fase 2: Estructurado | 3. Análisis estructurado: DFD, diccionario de datos y MER | 26/10/2026 | 27/10/2026 |
| Fase 2: Estructurado | 4. Diseño estructurado: modelo relacional, módulos e interfaces | 27/10/2026 | 28/10/2026 |
| Fase 3: Orientado a objetos | 5. Análisis orientado a objetos con UML | 28/10/2026 | 29/10/2026 |
| Fase 3: Orientado a objetos | 6. Diseño orientado a objetos y prototipo de la página | 28/10/2026 | 29/10/2026 |
| Fase 4: Publicación y cierre | 7. Creación y publicación del blog o sitio web | 27/10/2026 | 29/10/2026 |
| Fase 4: Publicación y cierre | 8. Revisión final y preparación del documento impreso | 29/10/2026 | 29/10/2026 |
| Fase 4: Publicación y cierre | 9. Defensa del proyecto | 08/12/2026 | 08/12/2026 |

Fuente: Elaboración propia.

Figura 2

Diagrama de Gantt del proyecto

Fuente: Elaboración propia.

## BIBLIOGRAFÍA

Booch, G., Rumbaugh, J., & Jacobson, I. (2006). El lenguaje unificado de modelado (2.ª ed.). Pearson Educación.

Kendall, K. E., & Kendall, J. E. (2011). Análisis y diseño de sistemas (8.ª ed.). Pearson Educación.

Yourdon, E. (1993). Análisis estructurado moderno. Prentice Hall Hispanoamericana.
