import { Bell, Search } from 'lucide-react'
import { Button } from '../ui/Button'
export function Topbar({ title, eyebrow = 'MONDAY, JUNE 16, 2025' }: { title: string; eyebrow?: string }) {
  return <header className="flex min-h-[76px] items-center justify-between gap-4 border-b border-line bg-white/80 px-5 pl-[4.5rem] backdrop-blur sm:px-8 sm:pl-8 lg:px-10">
    <div><p className="hidden text-[10px] font-bold uppercase tracking-[0.16em] text-ink-500 sm:block">{eyebrow}</p><h1 className="mt-0.5 text-xl font-bold text-ink-950 sm:text-2xl">{title}</h1></div>
    <div className="flex items-center gap-2"><Button variant="secondary" size="icon" aria-label="Search"><Search size={18} /></Button><Button variant="secondary" size="icon" aria-label="Notifications"><Bell size={18} /></Button><div className="ml-1 hidden size-9 place-items-center rounded-full bg-[#f6eadf] text-xs font-bold text-[#895c3f] sm:grid">AM</div></div>
  </header>
}
