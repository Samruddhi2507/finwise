import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  hint?: string
  error?: string
  leading?: ReactNode
  trailing?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ label, hint, error, leading, trailing, id, className = '', ...props }, ref) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-semibold text-ink-900">{label}</label>
      <div className={`flex h-11 items-center gap-2.5 rounded-xl border bg-white px-3.5 transition focus-within:ring-4 ${error ? 'border-rose-300 focus-within:border-rose-400 focus-within:ring-rose-100' : 'border-line focus-within:border-emerald-500 focus-within:ring-emerald-50'}`}>
        {leading && <span className="text-ink-500">{leading}</span>}
        <input ref={ref} id={inputId} aria-invalid={Boolean(error)} aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined} className={`min-w-0 flex-1 bg-transparent text-sm text-ink-900 outline-none placeholder:text-ink-500 ${className}`} {...props} />
        {trailing}
      </div>
      {error ? <p id={`${inputId}-error`} className="text-xs text-rose-600">{error}</p> : hint ? <p id={`${inputId}-hint`} className="text-xs text-ink-500">{hint}</p> : null}
    </div>
  )
})
