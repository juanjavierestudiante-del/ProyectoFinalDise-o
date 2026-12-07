import { useEffect } from 'react'
import { ScrollTrigger } from '../lib/gsap'
import { destroySmoothScroll, initSmoothScroll } from '../lib/smoothScroll'
import { useReducedMotion } from './useMediaQuery'

export function useSmoothScroll(): void {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    initSmoothScroll()

    const refresh = () => ScrollTrigger.refresh()
    const timer = window.setTimeout(refresh, 400)
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh).catch(() => undefined)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('load', refresh)
      destroySmoothScroll()
    }
  }, [reduced])
}
