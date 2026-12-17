import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import type { ChangeEventHandler } from 'react'
import { Input } from '../ui/Input'

type PasswordFieldProps = { label: string; name: string; error?: string; autoComplete: string; hint?: string; placeholder?: string; value: string; onChange: ChangeEventHandler<HTMLInputElement> }
export function PasswordField({ label, name, error, autoComplete, hint, placeholder = 'At least 8 characters', value, onChange }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  return <Input label={label} name={name} type={visible ? 'text' : 'password'} autoComplete={autoComplete} error={error} hint={hint} placeholder={placeholder} value={value} onChange={onChange} trailing={<button type="button" aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible} onClick={() => setVisible((current) => !current)} className="grid size-8 shrink-0 place-items-center rounded-lg text-ink-500 hover:bg-canvas hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button>} />
}
