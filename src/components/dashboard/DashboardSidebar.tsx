import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Activity, ArrowLeftRight, BarChart3, BriefcaseBusiness, ChevronDown, CircleHelp, FileText, LayoutDashboard, Menu, Settings2, Target, Users, Wallet, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Workspace } from '../../data/demoFinanceData'

type NavItem = { label: string; path: string; icon: LucideIcon }
const navByWorkspace: Record<Workspace, NavItem[]> = {
  personal: [
    { label: 'Overview', path: '', icon: LayoutDashboard }, { label: 'Transactions', path: 'transactions', icon: ArrowLeftRight },
    { label: 'Budgets', path: 'budgets', icon: Wallet }, { label: 'Savings goals', path: 'savings-goals', icon: Target }, { label: 'Analytics', path: 'analytics', icon: BarChart3 },
  ],
  business: [
    { label: 'Overview', path: '', icon: LayoutDashboard }, { label: 'Transactions', path: 'transactions', icon: ArrowLeftRight },
    { label: 'Customers', path: 'customers', icon: Users }, { label: 'Invoices', path: 'invoices', icon: FileText }, { label: 'Analytics', path: 'analytics', icon: BarChart3 },
  ],
}

export function DashboardSidebar({ workspace, section, open, onClose }: { workspace: Workspace; section: string; open: boolean; onClose: () => void }) {
  const [switcherOpen, setSwitcherOpen] = useState(false)
  const navigate = useNavigate()
  const base = `/dashboard/${workspace}`
  const name = workspace === 'personal' ? 'Personal Finance' : 'Business Finance'
  return <>
    {open && <button aria-label="Close navigation overlay" className="fixed inset-0 z-30 bg-ink-950/35 lg:hidden" onClick={onClose} />}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[272px] flex-col border-r border-line bg-white px-5 py-6 shadow-elevated transition-transform lg:translate-x-0 lg:shadow-none ${open ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex items-center justify-between px-1"><a href="/" className="flex items-center gap-2.5" aria-label="FinWise home"><span className="grid size-9 place-items-center rounded-xl bg-emerald-600 text-white"><Activity size={19} strokeWidth={2.5} /></span><span className="font-[Manrope] text-xl font-extrabold tracking-tight text-ink-950">finwise<span className="text-emerald-600">.</span></span></a><button aria-label="Close navigation" onClick={onClose} className="grid size-9 place-items-center rounded-lg text-ink-500 hover:bg-canvas lg:hidden"><X size={18} /></button></div>
      <div className="relative mt-9"><button aria-expanded={switcherOpen} onClick={() => setSwitcherOpen((open) => !open)} className="flex w-full items-center gap-3 rounded-xl border border-line p-3 text-left transition hover:bg-canvas"><span className={`grid size-9 place-items-center rounded-xl ${workspace === 'personal' ? 'bg-emerald-50 text-emerald-700' : 'bg-violet-50 text-violet-700'}`}><BriefcaseBusiness size={17} /></span><span className="min-w-0 flex-1"><span className="block text-[10px] font-bold tracking-[0.13em] text-ink-500">WORKSPACE</span><span className="mt-0.5 block truncate text-sm font-semibold text-ink-900">{name}</span></span><ChevronDown size={16} className={`text-ink-500 transition ${switcherOpen ? 'rotate-180' : ''}`} /></button>
        {switcherOpen && <div className="absolute inset-x-0 top-[calc(100%+8px)] z-20 rounded-xl border border-line bg-white p-1.5 shadow-elevated" role="menu" aria-label="Choose workspace">{(['personal', 'business'] as const).map((value) => <button key={value} role="menuitem" onClick={() => { setSwitcherOpen(false); if (value !== workspace) navigate(`/dashboard/${value}`) }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${value === workspace ? 'bg-emerald-50 font-semibold text-emerald-800' : 'text-ink-700 hover:bg-canvas'}`}><span className={`grid size-8 place-items-center rounded-lg ${value === 'personal' ? 'bg-emerald-50 text-emerald-700' : 'bg-violet-50 text-violet-700'}`}><BriefcaseBusiness size={15} /></span>{value === 'personal' ? 'Personal Finance' : 'Business Finance'}{value === workspace && <span className="ml-auto size-1.5 rounded-full bg-emerald-600" />}</button>)}</div>}</div>
      <div className="mb-2 mt-8 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-500">{workspace === 'personal' ? 'Personal workspace' : 'Business workspace'}</div>
      <nav className="space-y-1" aria-label={`${name} navigation`}>{navByWorkspace[workspace].map(({ label, path, icon: Icon }) => <NavLink key={label} to={path ? `${base}/${path}` : base} end={!path} onClick={onClose} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${isActive || section === path ? 'bg-emerald-50 text-emerald-700' : 'text-ink-500 hover:bg-canvas hover:text-ink-900'}`}><Icon size={18} />{label}</NavLink>)}</nav>
      <div className="mb-2 mt-8 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-500">Account</div><nav className="space-y-1" aria-label="Account navigation"><a href="#settings" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-500 hover:bg-canvas hover:text-ink-900"><Settings2 size={18} />Settings</a><a href="#help" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-500 hover:bg-canvas hover:text-ink-900"><CircleHelp size={18} />Help & support</a></nav>
      <div className="mt-auto rounded-2xl bg-ink-950 p-4 text-white"><div className="flex size-8 items-center justify-center rounded-lg bg-white/10 text-emerald-300"><Activity size={16} /></div><p className="mt-3 text-sm font-semibold">Your money, in sync.</p><p className="mt-1 text-xs leading-5 text-white/60">This dashboard uses sample figures for preview only.</p></div>
      <div className="mt-5 flex items-center gap-3 border-t border-line pt-5"><div className="grid size-9 place-items-center rounded-full bg-[#f6eadf] text-xs font-bold text-[#895c3f]">AM</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-ink-900">Alex Morgan</p><p className="truncate text-xs text-ink-500">Demo profile</p></div><Menu size={15} className="text-ink-500" /></div>
    </aside>
  </>
}
