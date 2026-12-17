import { Info } from 'lucide-react'
export function FormNotice({ children }: { children: string }) {
  return <div role="status" className="flex gap-2.5 rounded-xl border border-sky-100 bg-sky-50 px-3.5 py-3 text-xs leading-5 text-sky-800"><Info size={16} className="mt-0.5 shrink-0" />{children}</div>
}
