import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Card } from './card'

export interface StatCardProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode
  value: ReactNode
  hint?: ReactNode | undefined
  icon?: ReactNode | undefined
  variant?: 'raised' | 'well' | undefined
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  variant = 'raised',
  className,
  ...props
}: StatCardProps) {
  return (
    <Card variant={variant} className={cn('flex flex-col gap-1 px-4 py-3', className)} {...props}>
      <div className="flex items-center justify-between gap-2 text-xs font-medium text-ink-muted">
        <span>{label}</span>
        {icon}
      </div>
      <div className="poetic-data text-2xl font-semibold tracking-[-0.02em] text-ink">{value}</div>
      {hint && <div className="text-[11.5px] text-ink-subtle">{hint}</div>}
    </Card>
  )
}
