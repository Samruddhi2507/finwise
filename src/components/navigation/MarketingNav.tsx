import { ArrowRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BrandLogo } from '../brand/BrandLogo'

export function MarketingNav() {
  const [menuOpen, setMenuOpen] = useState(false)
  return <header className="sticky top-0 z-30 border-b border-line/80 bg-white/90 backdrop-blur-xl">
    <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
      <BrandLogo />
      <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
        <a className="text-sm font-medium text-ink-500 transition hover:text-ink-950" href="#personal">Personal</a>
        <a className="text-sm font-medium text-ink-500 transition hover:text-ink-950" href="#business">Business</a>
        <a className="text-sm font-medium text-ink-500 transition hover:text-ink-950" href="#why-finwise">Why FinWise</a>
      </nav>
      <div className="hidden items-center gap-2 md:flex"><Link to="/login" className="rounded-xl px-4 py-2.5 text-sm font-semibold text-ink-700 transition hover:bg-canvas">Log in</Link><Link to="/register" className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700">Get started <ArrowRight size={15} /></Link></div>
      <button className="grid size-10 place-items-center rounded-xl border border-line text-ink-900 md:hidden" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
    </div>
    {menuOpen && <nav className="border-t border-line bg-white px-5 py-4 shadow-card md:hidden" aria-label="Mobile navigation">
      <div className="mx-auto grid max-w-7xl gap-1"><a onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-canvas" href="#personal">Personal Finance</a><a onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-canvas" href="#business">Business Finance</a><a onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-canvas" href="#why-finwise">Why FinWise</a><div className="mt-2 flex gap-2 border-t border-line pt-3"><NavLink onClick={() => setMenuOpen(false)} className="flex-1 rounded-xl border border-line py-2.5 text-center text-sm font-semibold text-ink-700" to="/login">Log in</NavLink><Link onClick={() => setMenuOpen(false)} className="flex-1 rounded-xl bg-emerald-600 py-2.5 text-center text-sm font-semibold text-white" to="/register">Get started</Link></div></div>
    </nav>}
  </header>
}
