import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

let lenis: Lenis | null = null
let ticker: ((time: number) => void) | null = null

export function initSmoothScroll(): Lenis | null {
  if (typeof window === 'undefined') return null
  if (lenis) return lenis

  lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    wheelMultiplier: 0.9,
  })

  lenis.on('scroll', ScrollTrigger.update)

  ticker = (time: number) => {
    lenis?.raf(time * 1000)
  }
  gsap.ticker.add(ticker)
  gsap.ticker.lagSmoothing(0)

  return lenis
}

export function destroySmoothScroll(): void {
  if (ticker) {
    gsap.ticker.remove(ticker)
    ticker = null
  }
  lenis?.destroy()
  lenis = null
}

export function scrollToY(y: number): void {
  if (lenis) {
    lenis.scrollTo(y, { offset: 0, duration: 1.1 })
    return
  }
  window.scrollTo({ top: y, behavior: 'smooth' })
}

export function scrollToSection(id: string): void {
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY
  scrollToY(top)
}
