import type { ReactNode } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Card } from '../ui/Card'

export function MetricCard({ label, value, icon, change, helper = 'vs. last month', positive = true, direction = 'up', accent = 'emerald' }: { label: string; value: string; icon: ReactNode; change?: string; helper?: string; positive?: boolean; direction?: 'up' | 'down'; accent?: 'emerald' | 'violet' | 'amber' | 'sky' }) {
  const accents = { emerald: 'bg-emerald-50 text-emerald-700', violet: 'bg-violet-50 text-violet-700', amber: 'bg-amber-50 text-amber-700', sky: 'bg-sky-50 text-sky-700' }
  return <Card className="min-w-0" padding="sm"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="truncate text-xs font-semibold text-ink-500">{label}</p><p className="mt-2 truncate text-[1.45rem] font-bold tracking-tight text-ink-950 sm:text-[1.65rem]">{value}</p></div><span className={`grid size-10 shrink-0 place-items-center rounded-xl ${accents[accent]}`}>{icon}</span></div><div className="mt-3 flex min-h-[17px] items-center gap-1 text-[11px]">{change && <span className={`inline-flex items-center gap-0.5 font-semibold ${positive ? 'text-emerald-700' : 'text-rose-600'}`}>{direction === 'up' ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{change}</span>}<span className="text-ink-500">{helper}</span></div></Card>
}
