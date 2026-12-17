import { ArrowLeft, ArrowRight, Check, ShieldCheck, Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BrandLogo } from '../brand/BrandLogo'

const promises = ['Keep personal and business finances organized', 'See your full financial picture in one place', 'Move between workspaces with ease']

export function AuthShell({ children, mode }: { children: ReactNode; mode: 'login' | 'register' }) {
  return <main className="min-h-screen bg-white lg:grid lg:grid-cols-[minmax(420px,0.92fr)_1.08fr]">
    <aside className="relative hidden min-h-screen overflow-hidden bg-ink-950 px-10 py-9 text-white lg:flex lg:flex-col xl:px-16">
      <div className="absolute -right-44 top-24 size-[36rem] rounded-full border border-white/[0.06]" /><div className="absolute -right-20 top-48 size-[27rem] rounded-full border border-white/[0.08]" /><div className="absolute -bottom-48 -left-32 size-[31rem] rounded-full bg-emerald-600/15 blur-3xl" />
      <div className="relative"><BrandLogo light /></div>
      <div className="relative my-auto max-w-xl py-14">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-emerald-200"><Sparkles size={14} /> A clearer view starts here</div>
        <h1 className="text-4xl font-bold leading-[1.12] tracking-[-0.05em] xl:text-5xl">Your financial life,<br />in better balance.</h1>
        <p className="mt-5 max-w-md text-base leading-7 text-white/60">One considered space for the money you manage at home and the work you’re building.</p>
        <div className="mt-9 space-y-4">{promises.map((promise) => <div key={promise} className="flex items-center gap-3 text-sm text-white/80"><span className="grid size-6 place-items-center rounded-full bg-emerald-400/15 text-emerald-300"><Check size={14} /></span>{promise}</div>)}</div>
        <div className="mt-12 max-w-md rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur"><div className="flex items-center justify-between"><div className="flex items-center gap-2 text-xs font-medium text-white/60"><span className="size-2 rounded-full bg-emerald-400" /> MADE FOR YOUR WHOLE PICTURE</div><ShieldCheck size={17} className="text-emerald-300" /></div><div className="mt-5 flex items-end justify-between"><div><p className="text-xs text-white/50">PERSONAL + BUSINESS</p><p className="mt-1 text-xl font-bold">Together, in view.</p></div><ArrowRight size={20} className="text-emerald-300" /></div></div>
      </div>
      <p className="relative text-xs text-white/40">© {new Date().getFullYear()} FinWise. Built for a clearer financial life.</p>
    </aside>
    <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-12 xl:px-20">
      <div className="flex items-center justify-between lg:hidden"><BrandLogo /><Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900"><ArrowLeft size={15} /> Home</Link></div>
      <div className="flex flex-1 items-center justify-center py-10"><div className="w-full max-w-[440px]">{children}</div></div>
      <p className="pb-1 text-center text-xs text-ink-500">{mode === 'login' ? 'New to FinWise?' : 'Already have an account?'}{' '}{mode === 'login' ? <Link className="font-semibold text-emerald-700 hover:text-emerald-800" to="/register">Create an account</Link> : <Link className="font-semibold text-emerald-700 hover:text-emerald-800" to="/login">Log in</Link>}</p>
    </section>
  </main>
}
