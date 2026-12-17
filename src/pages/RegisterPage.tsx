import { ArrowRight, UserRoundPlus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { AuthShell } from '../components/auth/AuthShell'
import { FormNotice } from '../components/auth/FormNotice'
import { PasswordField } from '../components/auth/PasswordField'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

type FieldErrors = { name?: string; email?: string; password?: string; confirmPassword?: string }

export function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [notice, setNotice] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('')
    const nextErrors: FieldErrors = {}
    if (!name.trim()) nextErrors.name = 'Enter your full name.'
    if (!email.trim()) nextErrors.email = 'Enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (password.length < 8) nextErrors.password = 'Use at least 8 characters for your password.'
    if (!confirmPassword) nextErrors.confirmPassword = 'Confirm your password.'
    else if (password !== confirmPassword) nextErrors.confirmPassword = 'Passwords do not match.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setNotice('Your details are valid. Account creation is not connected yet.')
  }

  return <AuthShell mode="register">
    <div><div className="grid size-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-700"><UserRoundPlus size={20} /></div><p className="mt-5 text-xs font-bold uppercase tracking-[0.15em] text-emerald-700">GET STARTED</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-ink-950 sm:text-[2.15rem]">Create your account</h1><p className="mt-2 text-sm leading-6 text-ink-500">One account for your personal and business workspaces.</p></div>
    <form className="mt-7 space-y-4" onSubmit={handleSubmit} noValidate>
      <Input label="Full name" name="name" autoComplete="name" placeholder="Your name" value={name} error={errors.name} onChange={(event) => { setName(event.target.value); setErrors((current) => ({ ...current, name: undefined })); setNotice('') }} />
      <Input label="Email address" type="email" name="email" autoComplete="email" inputMode="email" placeholder="you@example.com" value={email} error={errors.email} onChange={(event) => { setEmail(event.target.value); setErrors((current) => ({ ...current, email: undefined })); setNotice('') }} />
      <PasswordField label="Password" name="password" autoComplete="new-password" error={errors.password} hint="Use at least 8 characters." value={password} onChange={(event) => { setPassword(event.target.value); setErrors((current) => ({ ...current, password: undefined, confirmPassword: undefined })); setNotice('') }} />
      <PasswordField label="Confirm password" name="confirmPassword" autoComplete="new-password" error={errors.confirmPassword} placeholder="Re-enter your password" value={confirmPassword} onChange={(event) => { setConfirmPassword(event.target.value); setErrors((current) => ({ ...current, confirmPassword: undefined })); setNotice('') }} />
      <div className="pt-1"><Button type="submit" size="lg" className="w-full" icon={<ArrowRight size={16} />}>Create account</Button></div>
      {notice && <FormNotice>{notice}</FormNotice>}
      <p className="text-center text-xs leading-5 text-ink-500">Frontend preview only. Your details are not sent or saved.</p>
    </form>
  </AuthShell>
}
