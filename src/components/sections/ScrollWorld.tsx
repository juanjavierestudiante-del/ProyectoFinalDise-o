import { useRef, useState } from 'react'
import { useReducedMotion, useMediaQuery } from '../../hooks/useMediaQuery'
import { gsap, useGSAP } from '../../lib/gsap'
import { scrollToY } from '../../lib/smoothScroll'
import { food } from '../../data/media'

const scenes = [
  {
    kicker: 'Escena 01 · El problema',
    title: (
      <>
        La espera empieza
        <br />
        antes de <em>sentarse.</em>
      </>
    ),
    copy:
      'Popular no acepta reservas. El cliente llega, hace fila y espera una mesa. En hora punta, la experiencia se decide antes de probar el primer plato.',
    stats: [
      { value: '12:00', label: 'apertura' },
      { value: '14:30', label: 'cierre de salón' },
      { value: '0', label: 'reservas' },
    ],
    image: food.hero,
    position: 'center 42%',
  },
  {
    kicker: 'Escena 02 · El menú',
    title: (
      <>
        Tres tiempos.
        <br />
        Una semana.
        <br />
        <em>Cero margen.</em>
      </>
    ),
    copy:
      'Entrada, plato principal y postre cambian cada semana. La cocina trabaja con una oferta breve y rotativa; el salón debe conocerla y explicarla sin fricción.',
    stats: [
      { value: '03', label: 'tiempos' },
      { value: '01', label: 'menú semanal' },
      { value: '06', label: 'personas por mesa' },
    ],
    image: food.saltenas,
    position: 'center 45%',
  },
  {
    kicker: 'Escena 03 · El salón',
    title: (
      <>
        El pedido viaja
        <br />
        sin dejar <em>rastro.</em>
      </>
    ),
    copy:
      'La comanda pasa del mesero a la cocina de forma verbal. No hay un registro centralizado de mesas, pedidos ni tiempos. Cada error se corrige en el momento, no con datos.',
    stats: [
      { value: '04', label: 'roles' },
      { value: '00', label: 'registro central' },
      { value: '01', label: 'oportunidad por plato' },
    ],
    image: food.chef,
    position: 'center 35%',
  },
  {
    kicker: 'Escena 04 · El sistema',
    title: (
      <>
        La operación
        <br />
        se vuelve
        <br />
        <em>información.</em>
      </>
    ),
    copy:
      'Reservas, pedidos, cocina, cobro, administración y reportes. Un solo flujo para que el salón, la cocina y la caja hablen el mismo idioma.',
    stats: [
      { value: '06', label: 'módulos' },
      { value: '14', label: 'requisitos' },
      { value: '17', label: 'tablas' },
    ],
    image: food.hero,
    position: 'center 64%',
  },
  {
    kicker: 'Escena 05 · El diseño',
    title: (
      <>
        Del problema
        <br />
        al <em>modelo.</em>
      </>
    ),
    copy:
      'Análisis Estructurado para procesos y datos; UML para objetos y comportamiento. Dos lecturas del mismo restaurante, publicadas de forma iterativa.',
    stats: [
      { value: '12', label: 'DFD y modelos' },
      { value: '12', label: 'diagramas UML' },
      { value: '03', label: 'capas' },
    ],
    image: food.platoPaceno,
    position: 'center 50%',
  },
]

export function ScrollWorld() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const progressRef = useRef<HTMLSpanElement | null>(null)
  const [activeScene, setActiveScene] = useState(0)
  const reduced = useReducedMotion()
  const isMobile = useMediaQuery('(max-width: 900px)')
  const animate = !reduced && !isMobile

  useGSAP(
    () => {
      const root = sectionRef.current
      const stage = stageRef.current
      if (!root || !stage || !animate) return

      const sceneEls = gsap.utils.toArray<HTMLElement>('.scroll-scene', stage)
      const images = gsap.utils.toArray<HTMLImageElement>('.scroll-bg img', stage)
      const contents = gsap.utils.toArray<HTMLElement>('.scroll-content', stage)

      gsap.set(sceneEls, { autoAlpha: 0 })
      gsap.set(sceneEls[0], { autoAlpha: 1 })
      gsap.set(contents, { autoAlpha: 0 })
      gsap.set(contents[0], { autoAlpha: 1 })
      gsap.set(images, { scale: 1.06 })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`
            }
            const next =
              self.progress < 0.01
                ? 0
                : Math.min(
                    scenes.length - 1,
                    Math.floor(self.progress * (scenes.length - 1) + 0.001) + 1,
                  )
            setActiveScene((current) => (current === next ? current : next))
          },
        },
      })

      sceneEls.forEach((scene, index) => {
        if (index === 0) return
        const previous = sceneEls[index - 1]
        const previousContent = contents[index - 1]
        const content = contents[index]

        timeline
          .to(
            previousContent,
            {
              autoAlpha: 0,
              y: -14,
              duration: 0.2,
              ease: 'power1.in',
            },
            index - 1,
          )
          .to(
            previous,
            {
              autoAlpha: 0,
              duration: 0.45,
              ease: 'power2.inOut',
            },
            index - 0.9,
          )
          .fromTo(
            scene,
            { autoAlpha: 0, y: 22, scale: 1.02 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.5,
              ease: 'power2.out',
            },
            index - 0.95,
          )
          .fromTo(
            content,
            { autoAlpha: 0, y: 16 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.4,
              ease: 'power2.out',
            },
            index - 0.95,
          )
          .to(
            images[index],
            {
              scale: 1,
              duration: 1.1,
              ease: 'none',
            },
            index - 1,
          )
      })
    },
    { scope: sectionRef, dependencies: [animate] },
  )

  return (
    <section
      ref={sectionRef}
      className="scroll-world"
      aria-label="Recorrido visual por el problema y la solución"
    >
      <div ref={stageRef} className="scroll-stage grain">
        <div className="scroll-progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>

        <nav className="scroll-rail" aria-label="Escenas del recorrido">
          {scenes.map((scene, index) => (
            <button
              key={scene.kicker}
              type="button"
              className={activeScene === index ? 'is-active' : ''}
              aria-label={`${String(index + 1).padStart(2, '0')} · ${scene.kicker}`}
              aria-current={activeScene === index ? 'step' : undefined}
              onClick={() => {
                const root = sectionRef.current
                if (!root) return
                const maxScroll = root.offsetHeight - window.innerHeight
                scrollToY(root.offsetTop + (index / (scenes.length - 1)) * maxScroll)
              }}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </nav>

        {scenes.map((scene, index) => (
          <article className="scroll-scene" key={scene.kicker} aria-label={scene.kicker}>
            <div className="scroll-bg">
              <img
                src={scene.image.src}
                alt={scene.image.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                style={{ objectPosition: scene.position }}
              />
            </div>
            <div className="scroll-content">
              <p className="scroll-kicker">{scene.kicker}</p>
              <h2 className="scroll-title">{scene.title}</h2>
              <p className="scroll-copy">{scene.copy}</p>
              <div className="scroll-stat">
                {scene.stats.map((stat) => (
                  <div key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
