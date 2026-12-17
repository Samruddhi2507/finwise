import { useState, type ReactNode } from 'react'
import type { Workspace } from '../../data/demoFinanceData'
import { Badge } from '../ui/Badge'
import { DashboardHeader } from './DashboardHeader'
import { DashboardSidebar } from './DashboardSidebar'

export function DashboardLayout({ workspace, section, title, children }: { workspace: Workspace; section: string; title: string; children: ReactNode }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const workspaceName = workspace === 'personal' ? 'Personal Finance' : 'Business Finance'
  return <div className="min-h-screen bg-canvas">
    <DashboardSidebar workspace={workspace} section={section} open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
    <div className="min-h-screen lg:pl-[272px]"><DashboardHeader workspaceName={workspaceName} title={title} onOpenNavigation={() => setMobileNavOpen(true)} />
      <main className="mx-auto max-w-[1500px] px-4 py-5 sm:px-7 sm:py-7 lg:px-9">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-emerald-50/75 px-4 py-3"><div className="flex items-center gap-2.5"><span className="size-2 rounded-full bg-emerald-500" /><p className="text-xs font-medium text-emerald-900">Demo data only. Module changes stay in this browser and are not synced to an account.</p></div><Badge tone="success">{workspace === 'personal' ? 'Personal workspace' : 'Business workspace'}</Badge></div>
        {children}
      </main>
    </div>
  </div>
}
