import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Badge, type BadgeTone } from './badge'
import { Card } from './card'
import { Flow } from './flow'

export type StatDeltaTone = 'good' | 'bad' | 'neutral'

const DELTA_BADGE_TONE: Record<StatDeltaTone, BadgeTone> = {
  good: 'success',
  bad: 'danger',
  neutral: 'neutral',
}

export interface StatItemProps {
  label: ReactNode
  value: ReactNode
  format?: ((value: number) => string) | undefined
  delta?: ReactNode | undefined
  deltaTone?: StatDeltaTone | undefined
  hint?: ReactNode | undefined
  icon?: ReactNode | undefined
}

function StatBody({
  label,
  value,
  format,
  delta,
  deltaTone = 'neutral',
  hint,
  icon,
}: StatItemProps) {
  return (
    <>
      <div className="flex items-center gap-1.5 text-[12.5px] font-medium text-ink-muted">
        {icon}
        <span>{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="poetic-data text-[28px] leading-none font-semibold tracking-[-0.03em] text-ink">
          {typeof value === 'number' ? <Flow value={value} format={format} /> : value}
        </div>
        {delta !== undefined && (
          <Badge size="xs" tone={DELTA_BADGE_TONE[deltaTone]}>
            {delta}
          </Badge>
        )}
      </div>
      {hint && <div className="text-[12px] text-ink-subtle">{hint}</div>}
    </>
  )
}

export interface StatCardProps extends HTMLAttributes<HTMLDivElement>, StatItemProps {
  variant?: 'raised' | 'well' | undefined
}

export function StatCard({
  label,
  value,
  format,
  delta,
  deltaTone = 'neutral',
  hint,
  icon,
  variant = 'raised',
  className,
  ...props
}: StatCardProps) {
  return (
    <Card variant={variant} className={cn('flex flex-col gap-1.5 px-4 py-3.5', className)} {...props}>
      <StatBody
        label={label}
        value={value}
        format={format}
        delta={delta}
        deltaTone={deltaTone}
        hint={hint}
        icon={icon}
      />
    </Card>
  )
}

export interface StatBarProps extends HTMLAttributes<HTMLDivElement> {
  caption?: ReactNode | undefined
  items: StatItemProps[]
}

export function StatBar({ caption, items, className, ...props }: StatBarProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)} {...props}>
      {caption && <div className="px-0.5 text-[12.5px] text-ink-subtle">{caption}</div>}
      <Card className="grid divide-y divide-border sm:grid-flow-col sm:auto-cols-fr sm:divide-x sm:divide-y-0">
        {items.map((item, i) => (
          <div key={typeof item.label === 'string' ? item.label : i} className="flex flex-col gap-1.5 px-4 py-3.5">
            <StatBody {...item} />
          </div>
        ))}
      </Card>
    </div>
  )
}
