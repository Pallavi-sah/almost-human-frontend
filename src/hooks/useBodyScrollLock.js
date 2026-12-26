import { useEffect } from 'react'

/** Stops the page behind a full-screen layer (menu, modal, intro) from scrolling while `locked` is true. */
export default function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [locked])
}
