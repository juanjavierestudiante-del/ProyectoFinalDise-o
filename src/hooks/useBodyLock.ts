import { useEffect } from 'react'

export function useBodyLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return
    const previous = document.body.classList.contains('is-locked')
    document.body.classList.add('is-locked')
    return () => {
      if (!previous) document.body.classList.remove('is-locked')
    }
  }, [locked])
}
