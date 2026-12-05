'use client'

import { useState } from 'react'
import { cn } from '../lib/cn'

export interface FlowProps {
  value: number
  format?: ((value: number) => string) | undefined
  className?: string | undefined
}

function isDigit(ch: string) {
  return ch >= '0' && ch <= '9'
}

export function Flow({ value, format = String, className }: FlowProps) {
  const [seen, setSeen] = useState<{ value: number; dir: 'up' | 'down' | null }>({
    value,
    dir: null,
  })

  if (seen.value !== value) {
    setSeen({ value, dir: value > seen.value ? 'up' : 'down' })
  }

  const formatted = format(value)
  const chars = formatted.split('')

  return (
    <span className={cn('poetic-data inline-flex items-baseline tabular-nums', className)}>
      <span className="sr-only">{formatted}</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        {chars.map((ch, i) => {
          const place = chars.length - i
          const digit = isDigit(ch)
          return (
            <span
              key={`${digit ? 'd' : 's'}${place}`}
              className="relative inline-grid justify-items-center overflow-y-clip"
            >
              {digit ? (
                <span
                  key={ch}
                  data-dir={seen.dir ?? undefined}
                  className="poetic-flow-digit col-start-1 row-start-1 block"
                >
                  {ch}
                </span>
              ) : (
                <span className="col-start-1 row-start-1 block">{ch === ' ' ? '\u00A0' : ch}</span>
              )}
            </span>
          )
        })}
      </span>
    </span>
  )
}
