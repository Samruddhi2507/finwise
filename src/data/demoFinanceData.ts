export type Workspace = 'personal' | 'business'

export type DemoTransaction = { id: string; name: string; detail: string; date: string; amount: number; direction: 'income' | 'expense'; status: 'Complete' | 'Pending' }
export type DemoInvoice = { id: string; number: string; customer: string; dueDate: string; amount: number; status: 'Paid' | 'Pending' | 'Overdue' }

// These explicitly separate demo collections are presentation data only. They are never persisted.
export const personalDemoData = {
  metrics: { balance: 42680.5, income: 8240, expenses: 5310.75, savings: 2929.25 },
  incomeExpense: [
    { month: 'Jan', income: 6850, expenses: 4720 }, { month: 'Feb', income: 7210, expenses: 5080 },
    { month: 'Mar', income: 7540, expenses: 4890 }, { month: 'Apr', income: 7020, expenses: 5240 },
    { month: 'May', income: 7890, expenses: 5120 }, { month: 'Jun', income: 8240, expenses: 5311 },
  ],
  categories: [
    { name: 'Housing', amount: 1850, color: '#12845b' }, { name: 'Food & dining', amount: 940, color: '#55bd91' },
    { name: 'Transport', amount: 625, color: '#91d7b5' }, { name: 'Utilities', amount: 480, color: '#b4e6ce' },
    { name: 'Other', amount: 1415.75, color: '#d8f0e4' },
  ],
  transactions: [
    { id: 'p-1', name: 'Northstar Payroll', detail: 'Salary · Main checking', date: 'Today, 9:24 AM', amount: 4120, direction: 'income', status: 'Complete' },
    { id: 'p-2', name: 'Whole Foods Market', detail: 'Groceries · Visa ending 2841', date: 'Today, 8:12 AM', amount: -86.42, direction: 'expense', status: 'Complete' },
    { id: 'p-3', name: 'City Utilities', detail: 'Home · Main checking', date: 'Yesterday', amount: -142.8, direction: 'expense', status: 'Complete' },
    { id: 'p-4', name: 'Blue Bottle Coffee', detail: 'Dining · Visa ending 2841', date: 'Jun 14, 2025', amount: -18.5, direction: 'expense', status: 'Pending' },
  ] satisfies DemoTransaction[],
  budgets: [
    { name: 'Housing', spent: 1850, limit: 2200, color: 'bg-emerald-600' },
    { name: 'Food & dining', spent: 940, limit: 1200, color: 'bg-[#55bd91]' },
    { name: 'Transport', spent: 625, limit: 800, color: 'bg-[#8bcfb0]' },
    { name: 'Subscriptions', spent: 184, limit: 250, color: 'bg-[#b2e4cd]' },
  ],
}

export const businessDemoData = {
  metrics: { revenue: 84250, expenses: 48320, profit: 35930, outstanding: 12800 },
  transactions: [
    { id: 'b-1', name: 'Northstar Labs', detail: 'Client payment · INV-2025-045', date: 'Today', amount: 4800, direction: 'income', status: 'Complete' },
    { id: 'b-2', name: 'Cloud hosting', detail: 'Infrastructure · Operating account', date: 'Yesterday', amount: -425, direction: 'expense', status: 'Complete' },
    { id: 'b-3', name: 'Fieldwork Studio', detail: 'Client payment · INV-2025-044', date: 'Jun 14, 2025', amount: 3200, direction: 'income', status: 'Pending' },
  ] satisfies DemoTransaction[],
  revenue: [
    { month: 'Jan', revenue: 54200 }, { month: 'Feb', revenue: 61800 }, { month: 'Mar', revenue: 58900 },
    { month: 'Apr', revenue: 72500 }, { month: 'May', revenue: 76800 }, { month: 'Jun', revenue: 84250 },
  ],
  invoices: [
    { id: 'i-1', number: 'INV-2025-048', customer: 'Northstar Labs', dueDate: 'Jun 28, 2025', amount: 6400, status: 'Pending' },
    { id: 'i-2', number: 'INV-2025-047', customer: 'Fieldwork Studio', dueDate: 'Jun 21, 2025', amount: 3200, status: 'Overdue' },
    { id: 'i-3', number: 'INV-2025-046', customer: 'Common Ground Co.', dueDate: 'Jun 18, 2025', amount: 3200, status: 'Pending' },
    { id: 'i-4', number: 'INV-2025-045', customer: 'Northstar Labs', dueDate: 'Jun 12, 2025', amount: 4800, status: 'Paid' },
  ] satisfies DemoInvoice[],
  customers: [
    { name: 'Northstar Labs', initials: 'NL', color: 'bg-emerald-50 text-emerald-700', projects: 3, revenue: 26400, status: 'Active' },
    { name: 'Fieldwork Studio', initials: 'FS', color: 'bg-violet-50 text-violet-700', projects: 2, revenue: 18200, status: 'Active' },
    { name: 'Common Ground Co.', initials: 'CG', color: 'bg-amber-50 text-amber-700', projects: 1, revenue: 9600, status: 'Active' },
    { name: 'Form & Function', initials: 'FF', color: 'bg-sky-50 text-sky-700', projects: 2, revenue: 14400, status: 'Active' },
  ],
} satisfies { metrics: { revenue: number; expenses: number; profit: number; outstanding: number }; revenue: { month: string; revenue: number }[]; transactions: DemoTransaction[]; invoices: DemoInvoice[]; customers: { name: string; initials: string; color: string; projects: number; revenue: number; status: string }[] }
