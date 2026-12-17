import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const demoData = [
  { month: 'Jan', value: 24000 }, { month: 'Feb', value: 28500 }, { month: 'Mar', value: 26300 },
  { month: 'Apr', value: 35200 }, { month: 'May', value: 32800 }, { month: 'Jun', value: 42100 },
  { month: 'Jul', value: 39700 }, { month: 'Aug', value: 48500 }, { month: 'Sep', value: 45900 },
  { month: 'Oct', value: 53500 }, { month: 'Nov', value: 50200 }, { month: 'Dec', value: 62840 },
]

export function BalanceChart() {
  return <div className="h-[250px] w-full" role="img" aria-label="Sample balance trend increasing from 24 thousand to 62 thousand dollars over the year">
    <ResponsiveContainer width="100%" height="100%"><AreaChart data={demoData} margin={{ top: 8, right: 6, left: -16, bottom: 0 }}>
      <defs><linearGradient id="balanceFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#19a974" stopOpacity={0.18} /><stop offset="95%" stopColor="#19a974" stopOpacity={0} /></linearGradient></defs>
      <CartesianGrid stroke="#edf1ef" vertical={false} strokeDasharray="3 5" />
      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#899791', fontSize: 11 }} dy={10} />
      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#899791', fontSize: 10 }} tickFormatter={(v: number) => `$${v / 1000}k`} />
      <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Balance']} contentStyle={{ borderRadius: 12, border: '1px solid #e8eeeb', boxShadow: '0 8px 24px rgba(16,35,31,.08)', fontSize: 12 }} />
      <Area type="monotone" dataKey="value" stroke="#12845b" strokeWidth={2.5} fill="url(#balanceFill)" activeDot={{ r: 5, fill: '#12845b', stroke: '#fff', strokeWidth: 2 }} />
    </AreaChart></ResponsiveContainer>
  </div>
}
