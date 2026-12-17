import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Activity, ArrowLeftRight, Bell, BriefcaseBusiness, ChevronDown, CircleHelp, CreditCard, LayoutDashboard, Menu, Settings2, Wallet, X } from 'lucide-react'

const links = [
  { label: 'Design system', to: '/design-system', icon: LayoutDashboard },
  { label: 'Transactions', to: '/transactions', icon: ArrowLeftRight },
  { label: 'Accounts', to: '/accounts', icon: Wallet },
  { label: 'Cards', to: '/cards', icon: CreditCard },
]

export function Sidebar() {
  const [open, setOpen] = useState(false)
  return <>
    <button aria-label="Open navigation" className="fixed left-4 top-4 z-30 grid size-10 place-items-center rounded-xl border border-line bg-white text-ink-900 shadow-card lg:hidden" onClick={() => setOpen(true)}><Menu size={19} /></button>
    {open && <button aria-label="Close navigation overlay" className="fixed inset-0 z-30 bg-ink-950/30 lg:hidden" onClick={() => setOpen(false)} />}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[264px] flex-col border-r border-line bg-white px-5 py-6 transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex items-center justify-between px-1">
        <a href="/" className="flex items-center gap-2.5" aria-label="FinWise home"><span className="grid size-9 place-items-center rounded-xl bg-emerald-600 text-white"><Activity size={20} strokeWidth={2.5} /></span><span className="font-[Manrope] text-xl font-extrabold tracking-tight text-ink-950">finwise<span className="text-emerald-600">.</span></span></a>
        <button aria-label="Close navigation" className="grid size-9 place-items-center rounded-lg text-ink-500 hover:bg-canvas lg:hidden" onClick={() => setOpen(false)}><X size={18} /></button>
      </div>
      <button className="mt-9 flex w-full items-center gap-3 rounded-xl border border-line p-3 text-left hover:bg-canvas">
        <span className="grid size-9 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><BriefcaseBusiness size={17} /></span><span className="min-w-0 flex-1"><span className="block text-[11px] font-medium text-ink-500">WORKSPACE</span><span className="mt-0.5 block truncate text-sm font-semibold text-ink-900">Personal Finance</span></span><ChevronDown size={16} className="text-ink-500" />
      </button>
      <p className="mb-2 mt-8 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-500">Workspace</p>
      <nav className="space-y-1" aria-label="Main navigation">{links.map(({ label, to, icon: Icon }) => <NavLink key={label} to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${isActive ? 'bg-emerald-50 text-emerald-700' : 'text-ink-500 hover:bg-canvas hover:text-ink-900'}`}><Icon size={18} />{label}</NavLink>)}</nav>
      <p className="mb-2 mt-8 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-500">Manage</p>
      <nav className="space-y-1" aria-label="Account navigation"><a href="#settings" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-500 hover:bg-canvas hover:text-ink-900"><Settings2 size={18} />Settings</a><a href="#help" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-500 hover:bg-canvas hover:text-ink-900"><CircleHelp size={18} />Help & support</a></nav>
      <div className="mt-auto rounded-2xl bg-ink-950 p-4 text-white"><div className="flex size-8 items-center justify-center rounded-lg bg-white/10 text-emerald-300"><Bell size={16} /></div><p className="mt-3 text-sm font-semibold">Your money, in sync.</p><p className="mt-1 text-xs leading-5 text-white/60">A clearer view of every part of your financial life.</p><button className="mt-3 text-xs font-semibold text-emerald-300 hover:text-white">Explore FinWise <span aria-hidden="true">→</span></button></div>
      <div className="mt-5 flex items-center gap-3 border-t border-line pt-5"><div className="grid size-9 place-items-center rounded-full bg-[#f6eadf] text-xs font-bold text-[#895c3f]">AM</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-ink-900">Alex Morgan</p><p className="truncate text-xs text-ink-500">alex.morgan@email.com</p></div><ChevronDown size={15} className="text-ink-500" /></div>
    </aside>
  </>
}
