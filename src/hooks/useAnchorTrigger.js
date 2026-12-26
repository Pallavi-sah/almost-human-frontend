import { useEffect } from 'react'

/**
 * Calls `onTrigger` when any link to `href` (e.g. "#brief") is clicked, instead of jumping to the anchor.
 * Pass `eventName` to also react to a custom document event (used to open one modal from another).
 */
export default function useAnchorTrigger(href, onTrigger, eventName) {
  useEffect(() => {
    const onClick = (e) => {
      if (!e.target.closest(`a[href="${href}"]`)) return
      e.preventDefault()
      onTrigger()
    }
    document.addEventListener('click', onClick)
    if (eventName) document.addEventListener(eventName, onTrigger)
    return () => {
      document.removeEventListener('click', onClick)
      if (eventName) document.removeEventListener(eventName, onTrigger)
    }
  }, [href, onTrigger, eventName])
}
