import { useEffect } from 'react'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'

/** Full-screen layer that fades in, locks page scroll while open and closes on Escape. */
export default function ModalShell({ open, onClose, label, labelledBy, className = '', children }) {
  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      aria-labelledby={labelledBy}
      aria-hidden={!open}
      className={`fixed inset-0 flex flex-col overflow-y-auto transition-opacity duration-300 ${open ? 'visible opacity-100' : 'invisible opacity-0'} ${className}`}
    >
      {children}
    </div>
  )
}
