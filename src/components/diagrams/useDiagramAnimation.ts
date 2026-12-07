import { useRef, type RefObject } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'

export function useDiagramAnimation<T extends SVGElement>() {
  const ref = useRef<T | null>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const root = ref.current
      if (!root) return

      const paths = gsap.utils.toArray<SVGPathElement>('.draw', root)
      const labels = gsap.utils.toArray<SVGGElement>('.label-group', root)
      const nodes = gsap.utils.toArray<SVGGElement>('.node', root)

      gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 })
      gsap.set(labels, { opacity: 0, y: 5 })
      gsap.set(nodes, { opacity: 0, scale: 0.975, transformOrigin: 'center' })

      if (reduced) {
        gsap.set(paths, { strokeDashoffset: 0 })
        gsap.set(labels, { opacity: 1, y: 0 })
        gsap.set(nodes, { opacity: 1, scale: 1 })
        return
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 84%',
          end: 'bottom 58%',
          scrub: 1,
        },
      })

      timeline
        .to(nodes, {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.035,
          ease: 'power2.out',
        })
        .to(
          paths,
          {
            strokeDashoffset: 0,
            duration: 1.25,
            stagger: 0.045,
            ease: 'none',
          },
          0.1,
        )
        .to(
          labels,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.03,
            ease: 'power2.out',
          },
          0.55,
        )
    },
    { scope: ref, dependencies: [reduced] },
  )

  return { ref: ref as RefObject<T>, reduced }
}
