import type { HTMLAttributes, ReactNode } from 'react'

type CardProps = HTMLAttributes<HTMLDivElement> & { children: ReactNode; padding?: 'none' | 'sm' | 'md' | 'lg' }
export function Card({ children, padding = 'md', className = '', ...props }: CardProps) {
  const pads = { none: '', sm: 'p-4', md: 'p-5 sm:p-6', lg: 'p-6 sm:p-8' }
  return <section className={`rounded-2xl border border-line bg-white shadow-card ${pads[padding]} ${className}`} {...props}>{children}</section>
}
