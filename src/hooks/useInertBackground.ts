import { useEffect } from 'react'

/**
 * Makes the app root inert while a modal is open. The modal is rendered in a
 * portal outside #root, so this removes the background from the accessibility
 * tree and prevents keyboard focus from escaping behind the dialog.
 */
export function useInertBackground(active: boolean): void {
  useEffect(() => {
    if (!active) return
    const root = document.getElementById('root')
    if (!root) return
    root.setAttribute('aria-hidden', 'true')
    root.setAttribute('inert', '')
    return () => {
      root.removeAttribute('aria-hidden')
      root.removeAttribute('inert')
    }
  }, [active])
}
