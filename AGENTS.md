# Proyecto de diseño y desarrollo web inmersivo

Este proyecto usa skills locales en `.agents/skills/`. OpenCode las descubre
automáticamente y `skills-lock.json` fija la versión instalada de cada una.
No instales skills globalmente ni dupliques las existentes.

## Principios no negociables

- **Sistema antes que componentes.** Escribe el brief de diseño (8 líneas) y el
  bloque de tokens (tipo, color, espacio, radio, sombra, movimiento) antes de
  escribir UI.
- **Nada de estética genérica de IA.** Define una dirección artística con nombre
  propio; evita el kit "SaaS genérico", el crema + serif + terracota y el
  dark-slate + acento neón por defecto.
- **Movimiento con propósito.** Anima `transform`, `opacity` y `filter`; nunca
  `width`, `height`, `top` o `left`. Respeta `prefers-reduced-motion`.
- **Responsive real.** Verifica al menos 390 px, 768 px y 1440 px. Cero scroll
  horizontal y cero solapamientos.
- **Accesibilidad estructural.** HTML nativo primero, foco visible, contraste
  WCAG 2.2 AA, navegación por teclado y estados vacío/carga/error diseñados.
- **Verificar mirando.** No declares una interfaz terminada sin renderizarla y
  revisar capturas; si no puedes renderizar, dilo y marca los hallazgos como
  `PLAUSIBLE`, no como `CONFIRMADO`.

## Enrutado de skills

| Necesidad | Skill(s) |
| --- | --- |
| Dirección artística, sistema visual, landing premium | `designing-frontend-interfaces`, `impeccable` |
| Flujos, formularios, estados, UX copy, tablas | `designing-user-experience` |
| Auditoría visual y gate final | `reviewing-interface-quality`, `impeccable` |
| Accesibilidad y WCAG 2.2 | `building-accessible-interfaces` |
| Layout responsive, agrupación, RTL | `better-layout` |
| Paletas y contraste | `better-colors` |
| Escala tipográfica y render de texto | `better-typography` |
| Superficies, radios, sombras, iconos | `better-ui` |
| Temas consistentes con tokens semánticos | `applying-themes` |
| GSAP: core, timelines, ScrollTrigger, plugins, React, rendimiento | `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-react`, `gsap-performance`, `gsap-utils` |
| Motion for React (antes Framer Motion) | `animate` |
| Microinteracciones, gestos, feedback, motion tokens | `micro-interactions` |
| Three.js: escena, R3F, GLTF, animación, interacción, luces, materiales, shaders, postproceso, rendimiento | `threejs-fundamentals`, `threejs-react-three-fiber`, `threejs-loaders`, `threejs-animation`, `threejs-interaction`, `threejs-lighting`, `threejs-materials`, `threejs-shaders`, `threejs-postprocessing`, `threejs-geometry`, `threejs-textures`, `threejs-asset-pipeline`, `threejs-performance` |
| Evidencia visual y pruebas en navegador | `testing-webapps` |

## Flujo obligatorio al desarrollar una página

1. **Analizar** referencias, requisitos, restricciones y stack existente.
2. **Definir dirección artística** con `designing-frontend-interfaces`
   (o `impeccable` para explorar variantes).
3. **Diseñar el sistema visual**: tokens, tipos, paleta, espacio y movimiento
   con `designing-frontend-interfaces`, `better-colors`, `better-typography` y
   `better-layout`.
4. **Construir la estructura** semántica antes de decorar.
5. **Implementar componentes** con todos sus estados (rest, hover, active,
   focus-visible, disabled, vacío, carga, error) usando
   `designing-user-experience` y `building-accessible-interfaces`.
6. **Incorporar animación y 3D cuando aporten**: GSAP/ScrollTrigger con
   `gsap-*`, Motion con `animate`, microinteracciones con
   `micro-interactions`, y Three.js/R3F con `threejs-*`.
7. **Validar responsive y accesibilidad** con `better-layout` y
   `building-accessible-interfaces`; comprueba 390/768/1440 px.
8. **Inspeccionar visualmente** en navegador con `testing-webapps` y su
   `scripts/capture_evidence.py` (primer vistazo, página completa, móvil,
   oscuro, vacío, carga, error y foco).
9. **Corregir** cada hallazgo con ubicación, causa y valor de reemplazo.
10. **Auditoría final** con `reviewing-interface-quality` y, si aplica,
    `impeccable audit`.

## Dependencias: solo cuando la implementación las necesite

No añadas paquetes por instalar skills. Las skills son documentación y no
requieren runtime. Cuando el proyecto las use:

- **GSAP**: `gsap`; en React también `@gsap/react` (hook `useGSAP`).
- **Motion**: `motion` (importa desde `motion/react`), no `framer-motion`.
- **Three.js**: `three`, `@react-three/fiber`, `@react-three/drei`; opcional
  `@react-three/postprocessing` y `gltf-transform` para optimizar GLTF/GLB.
- **Evidencia visual**: Playwright de Python es opcional. Si falta, crea el
  entorno solo cuando se necesite:
  `python3 -m venv ~/.local/opencode-venv &&
  ~/.local/opencode-venv/bin/pip install playwright &&
  ~/.local/opencode-venv/bin/playwright install chromium`.
  Hay Google Chrome del sistema disponible como alternativa.
- Conserva las versiones existentes de React, TypeScript y Tailwind CSS. No las
  cambies para satisfacer una skill.

## Mantenimiento

- Listar: `npx skills list`
- Actualizar: `npx skills update -p`
- Tras instalar o mover skills, ejecuta `opencode reload` para refrescar el
  descubrimiento (el watcher puede fallar si una carpeta se crea a mitad de
  instalación).
