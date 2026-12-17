import { ArrowRight, LockKeyhole } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { AuthShell } from '../components/auth/AuthShell'
import { FormNotice } from '../components/auth/FormNotice'
import { PasswordField } from '../components/auth/PasswordField'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [notice, setNotice] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('')
    const nextErrors: typeof errors = {}
    if (!email.trim()) nextErrors.email = 'Enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (!password) nextErrors.password = 'Enter your password.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setNotice('Your details are valid. Sign-in is not connected yet.')
  }

  return <AuthShell mode="login">
    <div><div className="grid size-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-700"><LockKeyhole size={20} /></div><p className="mt-6 text-xs font-bold uppercase tracking-[0.15em] text-emerald-700">WELCOME BACK</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-ink-950 sm:text-[2.15rem]">Log in to FinWise</h1><p className="mt-2 text-sm leading-6 text-ink-500">Pick up where you left off with your finances.</p></div>
    <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
      <Input label="Email address" type="email" name="email" autoComplete="email" inputMode="email" placeholder="you@example.com" value={email} error={errors.email} onChange={(event) => { setEmail(event.target.value); setErrors((current) => ({ ...current, email: undefined })); setNotice('') }} />
      <PasswordField label="Password" name="password" autoComplete="current-password" error={errors.password} placeholder="Enter your password" value={password} onChange={(event) => { setPassword(event.target.value); setErrors((current) => ({ ...current, password: undefined })); setNotice('') }} />
      <Button type="submit" size="lg" className="w-full" icon={<ArrowRight size={16} />}>Log in</Button>
      {notice && <FormNotice>{notice}</FormNotice>}
      <p className="text-center text-xs leading-5 text-ink-500">This is a frontend-only preview. Your credentials are not sent or saved.</p>
    </form>
  </AuthShell>
}
