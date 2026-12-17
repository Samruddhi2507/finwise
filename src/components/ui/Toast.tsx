import { useEffect } from 'react'
import { CheckCircle2, Info, TriangleAlert, X } from 'lucide-react'
import { Button } from './Button'
export function Toast({ message, tone = 'success', onDismiss }: { message: string; tone?: 'success' | 'info' | 'warning'; onDismiss: () => void }) {
  useEffect(() => { const timer = window.setTimeout(onDismiss, 4200); return () => window.clearTimeout(timer) }, [onDismiss])
  const Icon = tone === 'success' ? CheckCircle2 : tone === 'warning' ? TriangleAlert : Info
  const colors = tone === 'success' ? 'text-emerald-600 bg-emerald-50' : tone === 'warning' ? 'text-amber-600 bg-amber-50' : 'text-sky-600 bg-sky-50'
  return <div role="status" className="fixed bottom-5 right-5 z-40 flex w-[min(25rem,calc(100vw-2.5rem))] items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-elevated"><span className={`grid size-10 shrink-0 place-items-center rounded-xl ${colors}`}><Icon size={19} /></span><p className="flex-1 text-sm font-medium text-ink-900">{message}</p><Button size="icon" variant="ghost" aria-label="Dismiss notification" onClick={onDismiss}><X size={16} /></Button></div>
}
