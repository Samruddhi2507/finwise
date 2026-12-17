import { Activity } from 'lucide-react'
import { Link } from 'react-router-dom'

export function BrandLogo({ light = false }: { light?: boolean }) {
  return <Link to="/" aria-label="FinWise home" className="inline-flex items-center gap-2.5">
    <span className="grid size-9 place-items-center rounded-xl bg-emerald-600 text-white"><Activity size={19} strokeWidth={2.5} /></span>
    <span className={`font-[Manrope] text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink-950'}`}>finwise<span className="text-emerald-500">.</span></span>
  </Link>
}
