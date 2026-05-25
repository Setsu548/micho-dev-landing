interface BadgeProps {
  children: React.ReactNode
  variant?: 'teal' | 'gold' | 'muted'
  className?: string
}

export default function Badge({ children, variant = 'teal', className = '' }: BadgeProps) {
  const variants = {
    teal: 'bg-primary-container text-primary border border-outline-subtle',
    gold: 'bg-accent/10 text-accent border border-accent/20',
    muted: 'bg-surface-high text-on-surface-muted border border-outline-subtle',
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium tracking-wide uppercase ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
