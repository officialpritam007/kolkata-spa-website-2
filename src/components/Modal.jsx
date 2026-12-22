import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

// Native <dialog>: focus trapping, Escape to close and focus return come from the browser.
export default function Modal({ open, onClose, label, className = '', children }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    document.body.style.overflow = document.querySelector('dialog[open]') ? 'hidden' : ''
  }, [open])
  return (
    <dialog ref={ref} className={`modal ${className}`} aria-label={label} onClose={onClose}
      onClick={e => e.target === ref.current && onClose()}>
      {open && <div className="modal-body">
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close"><X /></button>
        {children}
      </div>}
    </dialog>
  )
}
