import { ArrowUpRight } from 'lucide-react'
export default function Button({ href, children, variant = 'dark', className = '', ...p }) {
  const v = { orange: 'bg-orange text-white hover:bg-ink', dark: 'bg-ink text-warm hover:bg-orange', ghost: 'border border-ink/30 text-ink hover:bg-ink hover:text-warm' }[variant]
  const C = href ? 'a' : 'button'
  return (
    <C href={href} {...p} className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${v} ${className}`}>
      {children}<ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </C>
  )
}
