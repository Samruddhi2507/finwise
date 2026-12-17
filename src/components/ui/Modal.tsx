import { useEffect, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { Button } from './Button'

type ModalProps = { open: boolean; onClose: () => void; title: string; description?: string; children: ReactNode }
export function Modal({ open, onClose, title, description, children }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink-950/35 p-4 backdrop-blur-[2px]" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="modal-title" className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-white shadow-elevated">
        <header className="flex items-start justify-between border-b border-line px-6 py-5">
          <div><h2 id="modal-title" className="text-lg font-bold text-ink-950">{title}</h2>{description && <p className="mt-1 text-sm text-ink-500">{description}</p>}</div>
          <Button aria-label="Close dialog" size="icon" variant="ghost" onClick={onClose}><X size={18} /></Button>
        </header>
        <div className="p-6">{children}</div>
      </section>
    </div>
  )
}
