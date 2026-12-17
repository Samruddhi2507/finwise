import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, CalendarDays, Check, ChevronRight, CirclePlus, Download, MoreHorizontal, Plus, Search, Sparkles, Wallet } from 'lucide-react'
import { BalanceChart } from '../components/charts/BalanceChart'
import { Sidebar } from '../components/navigation/Sidebar'
import { Topbar } from '../components/navigation/Topbar'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { DataTable, type Column } from '../components/ui/DataTable'
import { Input } from '../components/ui/Input'
import { Modal } from '../components/ui/Modal'
import { Toast } from '../components/ui/Toast'

type Transaction = { id: string; merchant: string; category: string; date: string; amount: string; status: 'Complete' | 'Pending' }
const transactions: Transaction[] = [
  { id: '1', merchant: 'Whole Foods Market', category: 'Groceries', date: 'Today, 10:42 AM', amount: '−$84.32', status: 'Complete' },
  { id: '2', merchant: 'Acme Studio LLC', category: 'Income', date: 'Today, 9:18 AM', amount: '+$2,400.00', status: 'Complete' },
  { id: '3', merchant: 'Blue Bottle Coffee', category: 'Dining', date: 'Yesterday', amount: '−$12.50', status: 'Pending' },
]
const columns: Column<Transaction>[] = [
  { key: 'merchant', header: 'Description', render: (row) => <div><p className="font-semibold text-ink-900">{row.merchant}</p><p className="mt-0.5 text-xs text-ink-500">{row.category}</p></div> },
  { key: 'date', header: 'Date', render: (row) => <span className="text-ink-500">{row.date}</span> },
  { key: 'status', header: 'Status', render: (row) => <Badge tone={row.status === 'Complete' ? 'success' : 'warning'}>{row.status}</Badge> },
  { key: 'amount', header: 'Amount', align: 'right', render: (row) => <span className={`font-semibold tabular-nums ${row.amount.startsWith('+') ? 'text-emerald-700' : 'text-ink-900'}`}>{row.amount}</span> },
]

function SectionHeading({ number, title, caption }: { number: string; title: string; caption: string }) {
  return <div className="mb-5 flex items-end justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">{number} / FINWISE UI</p><h2 className="mt-1 text-xl font-bold text-ink-950">{title}</h2></div><p className="hidden text-sm text-ink-500 sm:block">{caption}</p></div>
}

export function DesignSystemPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [toast, setToast] = useState(false)
  return <div className="min-h-screen bg-canvas">
    <Sidebar />
    <div className="min-h-screen lg:pl-[264px]">
      <Topbar title="Design system" eyebrow="FOUNDATIONS & COMPONENTS" />
      <main className="mx-auto max-w-[1500px] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
        <section className="relative overflow-hidden rounded-[1.5rem] bg-ink-950 p-6 text-white shadow-card sm:p-9">
          <div className="pointer-events-none absolute -right-24 -top-36 size-[26rem] rounded-full border border-white/[0.06]" /><div className="pointer-events-none absolute -right-12 -top-24 size-[21rem] rounded-full border border-white/[0.08]" />
          <div className="relative max-w-2xl"><span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-emerald-200"><Sparkles size={13} /> FINWISE DESIGN LANGUAGE</span><h2 className="mt-5 text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">Clarity for every<br className="hidden sm:block" /> part of your money.</h2><p className="mt-3 max-w-lg text-sm leading-6 text-white/65 sm:text-base">A thoughtful set of foundations and building blocks for personal and business finance, designed to feel calm, capable, and unmistakably FinWise.</p><div className="mt-6 flex flex-wrap gap-3"><Button variant="primary" icon={<CirclePlus size={16} />} onClick={() => setModalOpen(true)}>Open dialog</Button><Button variant="secondary" icon={<Check size={16} />} className="border-white/15 bg-white/5 text-white hover:bg-white/10">Explore components</Button></div></div>
          <div className="relative mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs text-white/55"><span><strong className="text-white">01</strong> &nbsp;Calm by default</span><span><strong className="text-white">02</strong> &nbsp;Clear at every size</span><span><strong className="text-white">03</strong> &nbsp;Built to scale</span></div>
        </section>

        <div className="mt-10"><SectionHeading number="01" title="Color & type" caption="A quiet neutral canvas, grounded by emerald." />
          <div className="grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
            <Card><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[{ name: 'Emerald', hex: '#12845B', bg: 'bg-emerald-700', text: 'text-white' }, { name: 'Deep ink', hex: '#10231F', bg: 'bg-ink-950', text: 'text-white' }, { name: 'Canvas', hex: '#F6F8F7', bg: 'bg-canvas', text: 'text-ink-900' }, { name: 'Line', hex: '#E8EEEB', bg: 'bg-line', text: 'text-ink-700' }].map((color) => <div key={color.name}><div className={`h-20 rounded-xl border border-black/[0.04] ${color.bg}`} /><p className="mt-2.5 text-xs font-semibold text-ink-900">{color.name}</p><p className="mt-0.5 font-mono text-[10px] text-ink-500">{color.hex}</p></div>)}</div></Card>
            <Card className="flex flex-col justify-center"><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">Manrope + DM Sans</p><h3 className="mt-2 text-3xl font-bold text-ink-950 sm:text-4xl">Make money make sense.</h3><p className="mt-3 max-w-md text-sm leading-6 text-ink-500">Expressive headlines paired with highly readable interface text. A clear type scale creates hierarchy without adding noise.</p><div className="mt-5 flex items-baseline gap-4 border-t border-line pt-4"><span className="text-2xl font-bold text-ink-950">Aa</span><span className="text-sm font-medium text-ink-700">Aa</span><span className="text-xs text-ink-500">Aa</span><span className="ml-auto text-[10px] text-ink-500">DISPLAY · BODY · LABEL</span></div></Card>
          </div>
        </div>

        <div className="mt-10"><SectionHeading number="02" title="Buttons & fields" caption="Accessible states with clear, confident actions." />
          <div className="grid gap-5 lg:grid-cols-2"><Card><p className="mb-4 text-xs font-semibold text-ink-500">BUTTON VARIANTS</p><div className="flex flex-wrap items-center gap-3"><Button icon={<Plus size={16} />}>New transaction</Button><Button variant="secondary">Secondary</Button><Button variant="ghost">Ghost action</Button><Button size="icon" variant="secondary" aria-label="More options"><MoreHorizontal size={18} /></Button></div><div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-5"><Button size="sm">Small action</Button><Button size="lg" icon={<Download size={16} />}>Export report</Button><Button loading>Saving changes</Button></div></Card>
            <Card><p className="mb-4 text-xs font-semibold text-ink-500">FORM CONTROLS</p><div className="grid gap-4 sm:grid-cols-2"><Input label="Search transactions" placeholder="Merchant, category..." leading={<Search size={16} />} /><Input label="Date range" defaultValue="Jun 01 — Jun 30, 2025" leading={<CalendarDays size={16} />} /><Input label="Email address" type="email" placeholder="you@example.com" hint="We’ll only use this for account updates." /><Input label="Account name" defaultValue="Main checking" error="This name is already in use." /></div></Card></div>
        </div>

        <div className="mt-10"><SectionHeading number="03" title="Cards & data" caption="Flexible surfaces for summaries, trends, and activity." />
          <div className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]"><div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-1"><Card className="bg-emerald-600 text-white"><div className="flex items-start justify-between"><span className="grid size-10 place-items-center rounded-xl bg-white/15"><Wallet size={19} /></span><span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold">ALL ACCOUNTS</span></div><p className="mt-5 text-xs font-medium text-white/70">Total balance</p><p className="mt-1 text-3xl font-bold tracking-tight">$24,680<span className="text-lg">.50</span></p><div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-white/85"><ArrowUpRight size={15} /> 8.2% <span className="font-normal text-white/65">compared to last month</span></div></Card><Card><div className="flex items-start justify-between"><div><p className="text-xs font-medium text-ink-500">MONTHLY SPENDING</p><p className="mt-2 text-2xl font-bold text-ink-950">$3,240.18</p></div><span className="grid size-9 place-items-center rounded-xl bg-rose-50 text-rose-600"><ArrowDownRight size={17} /></span></div><div className="mt-5 h-1.5 overflow-hidden rounded-full bg-canvas"><div className="h-full w-[64%] rounded-full bg-emerald-500" /></div><p className="mt-2 text-xs text-ink-500">64% of your monthly budget</p></Card></div>
            <Card padding="none" className="overflow-hidden"><div className="flex items-center justify-between px-5 pb-1 pt-5 sm:px-6"><div><p className="text-sm font-bold text-ink-950">Balance over time</p><p className="mt-1 text-xs text-ink-500">Your combined account balance</p></div><Button size="sm" variant="secondary">This year <ChevronRight size={14} /></Button></div><div className="px-3 pb-3 pt-4 sm:px-5"><BalanceChart /></div></Card>
          </div>
          <Card className="mt-5" padding="md"><div className="mb-4 flex items-center justify-between"><div><h3 className="text-sm font-bold text-ink-950">Recent activity</h3><p className="mt-1 text-xs text-ink-500">A reusable, responsive data table</p></div><Button size="sm" variant="ghost">View all <ChevronRight size={15} /></Button></div><DataTable columns={columns} rows={transactions} /></Card>
        </div>

        <div className="mb-10 mt-10"><SectionHeading number="04" title="Feedback & overlays" caption="Small details that keep every interaction understandable." />
          <Card><div className="flex flex-wrap items-center justify-between gap-5"><div><p className="text-sm font-bold text-ink-950">Status badges</p><div className="mt-3 flex flex-wrap gap-2"><Badge tone="success">Completed</Badge><Badge tone="warning">Pending review</Badge><Badge tone="danger">Needs attention</Badge><Badge>Archived</Badge></div></div><div className="flex flex-wrap gap-3"><Button variant="secondary" onClick={() => setModalOpen(true)}>Preview modal</Button><Button icon={<Check size={16} />} onClick={() => setToast(true)}>Show notification</Button></div></div></Card>
        </div>
        <footer className="flex flex-col gap-2 border-t border-line py-6 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between"><span>FinWise UI foundations · staged for product pages</span><span>Thoughtfully designed for your whole financial life <span className="text-emerald-600">✳</span></span></footer>
      </main>
    </div>
    <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create a new account" description="Add an account to keep your finances organized."><div className="space-y-5"><Input label="Account name" placeholder="e.g. Everyday checking" /><Input label="Starting balance" placeholder="$0.00" leading={<span className="text-sm">$</span>} /><div className="flex justify-end gap-2 border-t border-line pt-4"><Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={() => { setModalOpen(false); setToast(true) }}>Create account</Button></div></div></Modal>
    {toast && <Toast message="Your changes have been saved successfully." onDismiss={() => setToast(false)} />}
  </div>
}
