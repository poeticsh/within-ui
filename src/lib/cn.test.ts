import { describe, expect, test } from 'bun:test'
import { cn } from './cn'

describe('cn', () => {
  test('resolves size/width/height conflicts in favor of later classes', () => {
    expect(cn('h-8 w-8', 'size-10')).toBe('size-10')
    expect(cn('min-h-8 gap-1.5 rounded-md px-3', 'h-8 w-8 min-h-0 rounded-full p-0')).toBe(
      'gap-1.5 h-8 w-8 min-h-0 rounded-full p-0',
    )
    expect(cn('h-8 w-8 min-h-0 rounded-full p-0', 'size-10 min-h-10 rounded-[10px]')).toBe(
      'p-0 size-10 min-h-10 rounded-[10px]',
    )
  })

  test('resolves Poetic custom shadow tokens and text/bg overrides', () => {
    expect(cn('bg-surface-raised text-ink-muted shadow-control', 'bg-white/20 text-inherit shadow-none')).toBe(
      'bg-white/20 text-inherit shadow-none',
    )
    expect(cn('hover:bg-well/75 shadow-control', 'hover:bg-transparent shadow-none')).toBe(
      'hover:bg-transparent shadow-none',
    )
  })
})
