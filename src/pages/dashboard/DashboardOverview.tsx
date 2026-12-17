import { useLocation, Navigate } from 'react-router-dom'
import { ArrowDownRight, BriefcaseBusiness, CircleDollarSign, CreditCard, FileText, PiggyBank, TrendingUp, Wallet } from 'lucide-react'
import type { ReactNode } from 'react'
import { businessDemoData, personalDemoData, type DemoInvoice, type DemoTransaction, type Workspace } from '../../data/demoFinanceData'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DataTable, type Column } from '../../components/ui/DataTable'
import { BusinessRevenueChart, ExpenseBreakdownChart, PersonalIncomeExpenseChart } from '../../components/dashboard/DashboardCharts'
import { DashboardLayout } from '../../components/dashboard/DashboardLayout'
import { MetricCard } from '../../components/dashboard/MetricCard'

function money(amount: number) { return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }) }

const transactionColumns: Column<DemoTransaction>[] = [
  { key: 'description', header: 'Description', render: (row) => <div className="flex items-center gap-3"><span className={`grid size-9 shrink-0 place-items-center rounded-xl ${row.direction === 'income' ? 'bg-emerald-50 text-emerald-700' : 'bg-canvas text-ink-700'}`}>{row.direction === 'income' ? <ArrowDownRight size={16} /> : <CreditCard size={16} />}</span><span><span className="block font-semibold text-ink-900">{row.name}</span><span className="mt-0.5 block text-xs text-ink-500">{row.detail}</span></span></div> },
  { key: 'date', header: 'Date', render: (row) => <span className="text-xs text-ink-500">{row.date}</span> },
  { key: 'status', header: 'Status', render: (row) => <Badge tone={row.status === 'Complete' ? 'success' : 'warning'}>{row.status}</Badge> },
  { key: 'amount', header: 'Amount', align: 'right', render: (row) => <span className={`font-semibold tabular-nums ${row.direction === 'income' ? 'text-emerald-700' : 'text-ink-900'}`}>{row.direction === 'income' ? '+' : '−'}{money(Math.abs(row.amount))}</span> },
]

const invoiceColumns: Column<DemoInvoice>[] = [
  { key: 'invoice', header: 'Invoice', render: (row) => <div><span className="font-semibold text-ink-900">{row.number}</span><span className="mt-0.5 block text-xs text-ink-500">{row.customer}</span></div> },
  { key: 'due', header: 'Due date', render: (row) => <span className="text-xs text-ink-500">{row.dueDate}</span> },
  { key: 'status', header: 'Status', render: (row) => <Badge tone={row.status === 'Paid' ? 'success' : row.status === 'Overdue' ? 'danger' : 'warning'}>{row.status}</Badge> },
  { key: 'amount', header: 'Amount', align: 'right', render: (row) => <span className="font-semibold tabular-nums text-ink-900">{money(row.amount)}</span> },
]

function PanelHeading({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="mb-4 flex items-center justify-between gap-3"><div><h2 className="text-sm font-bold text-ink-950">{title}</h2><p className="mt-1 text-xs text-ink-500">{description}</p></div>{action}</div>
}

function BudgetProgress() {
  const used = personalDemoData.budgets.reduce((sum, budget) => sum + budget.spent, 0)
  const total = personalDemoData.budgets.reduce((sum, budget) => sum + budget.limit, 0)
  return <Card padding="sm"><PanelHeading title="Monthly budget" description="Your spending plan · demo data" action={<button aria-label="Budget details" className="text-xs font-semibold text-emerald-700 hover:text-emerald-800">Details</button>} />
    <div className="mb-5 flex items-end justify-between"><div><p className="text-2xl font-bold text-ink-950">{money(used)}</p><p className="mt-1 text-xs text-ink-500">of {money(total)} planned</p></div><div className="text-right"><p className="text-sm font-bold text-emerald-700">{Math.round(used / total * 100)}%</p><p className="text-[10px] text-ink-500">used</p></div></div>
    <div className="mb-5 h-2 overflow-hidden rounded-full bg-canvas"><div className="flex h-full w-full">{personalDemoData.budgets.map((budget) => <span key={budget.name} className={`h-full ${budget.color}`} style={{ width: `${budget.limit / total * 100}%` }} />)}</div></div>
    <div className="space-y-4">{personalDemoData.budgets.map((budget) => <div key={budget.name}><div className="mb-1.5 flex justify-between gap-2 text-xs"><span className="font-medium text-ink-700">{budget.name}</span><span className="tabular-nums text-ink-500">{money(budget.spent)} <span className="text-ink-500">/ {money(budget.limit)}</span></span></div><div className="h-1.5 overflow-hidden rounded-full bg-canvas"><div className={`h-full rounded-full ${budget.color}`} style={{ width: `${Math.min(100, budget.spent / budget.limit * 100)}%` }} /></div></div>)}</div>
  </Card>
}

function CustomerOverview() {
  return <Card padding="sm"><PanelHeading title="Customer overview" description="Top customers by billed revenue · demo" action={<span className="rounded-lg bg-canvas px-2 py-1 text-[10px] font-semibold text-ink-500">18 total</span>} />
    <div className="space-y-1">{businessDemoData.customers.map((customer) => <div key={customer.name} className="flex items-center gap-3 rounded-xl px-1 py-2.5"><span className={`grid size-9 shrink-0 place-items-center rounded-full text-[10px] font-bold ${customer.color}`}>{customer.initials}</span><span className="min-w-0 flex-1"><span className="block truncate text-xs font-semibold text-ink-900">{customer.name}</span><span className="mt-0.5 block text-[10px] text-ink-500">{customer.projects} active projects</span></span><span className="text-right"><span className="block text-xs font-bold tabular-nums text-ink-900">{money(customer.revenue)}</span><span className="mt-0.5 block text-[10px] text-emerald-700">{customer.status}</span></span></div>)}</div>
    <div className="mt-2 flex items-center justify-between border-t border-line pt-3"><span className="text-[11px] text-ink-500">Showing top customers</span><span className="text-xs font-bold text-ink-900">4 of 18</span></div>
  </Card>
}

function PersonalOverview() {
  const metrics = personalDemoData.metrics
  return <div className="space-y-5">
    <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4"><MetricCard label="Total balance" value={money(metrics.balance)} icon={<Wallet size={19} />} change="4.8%" accent="emerald" /><MetricCard label="Total income" value={money(metrics.income)} icon={<ArrowDownRight size={19} />} change="6.2%" accent="sky" /><MetricCard label="Total expenses" value={money(metrics.expenses)} icon={<CreditCard size={19} />} change="2.1%" positive={false} accent="amber" /><MetricCard label="Monthly savings" value={money(metrics.savings)} icon={<PiggyBank size={19} />} change="8.4%" accent="violet" /></div>
    <div className="grid gap-4 xl:grid-cols-[1.45fr_1fr]"><PersonalIncomeExpenseChart /><ExpenseBreakdownChart /></div>
    <div className="grid gap-4 xl:grid-cols-[1.55fr_1fr]"><Card padding="sm"><PanelHeading title="Recent transactions" description="Personal workspace activity · demo data" action={<Button size="sm" variant="secondary">All transactions</Button>} /><DataTable columns={transactionColumns} rows={personalDemoData.transactions} /></Card><BudgetProgress /></div>
  </div>
}

function BusinessOverview() {
  const metrics = businessDemoData.metrics
  return <div className="space-y-5">
    <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4"><MetricCard label="Total revenue" value={money(metrics.revenue)} icon={<CircleDollarSign size={19} />} change="12.4%" accent="emerald" /><MetricCard label="Business expenses" value={money(metrics.expenses)} icon={<CreditCard size={19} />} change="3.6%" positive={false} accent="amber" /><MetricCard label="Net profit" value={money(metrics.profit)} icon={<TrendingUp size={19} />} change="18.2%" accent="sky" /><MetricCard label="Outstanding invoices" value={money(metrics.outstanding)} icon={<FileText size={19} />} helper="3 open · 2 due soon" accent="violet" /></div>
    <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]"><BusinessRevenueChart /><CustomerOverview /></div>
    <Card padding="sm"><PanelHeading title="Recent invoices" description="Business workspace billing · demo data" action={<Button size="sm" variant="secondary" icon={<FileText size={14} />}>All invoices</Button>} /><DataTable columns={invoiceColumns} rows={businessDemoData.invoices} /></Card>
  </div>
}

function SavingsGoals() {
  const goals = [{ name: 'Emergency fund', saved: 7800, target: 10000, color: 'bg-emerald-600' }, { name: 'Summer travel', saved: 2150, target: 3500, color: 'bg-sky-500' }, { name: 'New laptop', saved: 960, target: 1800, color: 'bg-violet-500' }]
  return <Card padding="sm"><PanelHeading title="Your savings goals" description="Progress from sample personal finance data" />{goals.map((goal) => <div key={goal.name} className="border-t border-line py-5 first:border-0"><div className="mb-2 flex items-center justify-between"><span className="font-semibold text-ink-900">{goal.name}</span><span className="text-xs tabular-nums text-ink-500">{money(goal.saved)} of {money(goal.target)}</span></div><div className="h-2 overflow-hidden rounded-full bg-canvas"><div className={`h-full rounded-full ${goal.color}`} style={{ width: `${goal.saved / goal.target * 100}%` }} /></div><p className="mt-2 text-right text-xs font-semibold text-ink-500">{Math.round(goal.saved / goal.target * 100)}% saved</p></div>)}</Card>
}

function SectionContent({ workspace, section }: { workspace: Workspace; section: string }) {
  if (section === 'transactions') return <Card padding="sm"><PanelHeading title="Transactions" description={`${workspace === 'personal' ? 'Personal' : 'Business'} workspace sample activity`} /><DataTable columns={transactionColumns} rows={workspace === 'personal' ? personalDemoData.transactions : businessDemoData.transactions} /></Card>
  if (section === 'budgets') return <BudgetProgress />
  if (section === 'savings-goals') return <SavingsGoals />
  if (section === 'customers') return <CustomerOverview />
  if (section === 'invoices') return <Card padding="sm"><PanelHeading title="Invoices" description="Business workspace billing · demo data" /><DataTable columns={invoiceColumns} rows={businessDemoData.invoices} /></Card>
  if (section === 'analytics') return workspace === 'personal' ? <div className="grid gap-4 xl:grid-cols-2"><PersonalIncomeExpenseChart /><ExpenseBreakdownChart /></div> : <BusinessRevenueChart />
  return null
}

const sections: Record<Workspace, Record<string, string>> = {
  personal: { '': 'Personal overview', transactions: 'Transactions', budgets: 'Budgets', 'savings-goals': 'Savings goals', analytics: 'Analytics' },
  business: { '': 'Business overview', transactions: 'Transactions', customers: 'Customers', invoices: 'Invoices', analytics: 'Analytics' },
}

export function DashboardRouter() {
  const { pathname } = useLocation()
  const [, dashboard, workspaceParam, section = ''] = pathname.split('/')
  if (dashboard !== 'dashboard' || (workspaceParam !== 'personal' && workspaceParam !== 'business')) return <Navigate to="/dashboard/personal" replace />
  const workspace: Workspace = workspaceParam
  const title = sections[workspace][section]
  if (title === undefined) return <Navigate to={`/dashboard/${workspace}`} replace />
  if (section) return <DashboardLayout workspace={workspace} section={section} title={title}><SectionContent workspace={workspace} section={section} /></DashboardLayout>
  return <DashboardLayout workspace={workspace} section={section} title={title}>{workspace === 'personal' ? <PersonalOverview /> : <BusinessOverview />}</DashboardLayout>
}
