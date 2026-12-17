import type { ReactNode } from 'react'
export type Column<T> = { key: string; header: string; render: (row: T) => ReactNode; align?: 'left' | 'right' }
export function DataTable<T extends { id: string }>({ columns, rows, emptyMessage = 'Nothing to show yet.' }: { columns: Column<T>[]; rows: T[]; emptyMessage?: string }) {
  return <div className="overflow-x-auto">
    <table className="w-full min-w-[520px] text-left text-sm">
      <thead><tr className="border-b border-line text-xs font-semibold uppercase tracking-[0.12em] text-ink-500">{columns.map((column) => <th key={column.key} className={`px-4 py-3 first:pl-0 last:pr-0 ${column.align === 'right' ? 'text-right' : ''}`}>{column.header}</th>)}</tr></thead>
      <tbody className="divide-y divide-line">{rows.length ? rows.map((row) => <tr key={row.id} className="text-ink-700">{columns.map((column) => <td key={column.key} className={`px-4 py-4 first:pl-0 last:pr-0 ${column.align === 'right' ? 'text-right' : ''}`}>{column.render(row)}</td>)}</tr>) : <tr><td colSpan={columns.length} className="py-10 text-center text-sm text-ink-500">{emptyMessage}</td></tr>}</tbody>
    </table>
  </div>
}
