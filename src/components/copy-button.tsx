'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Button, type ButtonProps } from './button'
import { Icon } from './icon'
import { IconButton } from './icon-button'

export interface CopyButtonProps extends Omit<ButtonProps, 'onClick' | 'value'> {
  value: string | (() => string | Promise<string>)
  label?: ReactNode | undefined
  copiedLabel?: ReactNode | undefined
  iconOnly?: boolean | undefined
  feedbackMs?: number | undefined
  onCopied?: (() => void) | undefined
}

export function CopyButton({
  value,
  label = 'Copy',
  copiedLabel = 'Copied',
  iconOnly = false,
  feedbackMs = 1500,
  onCopied,
  ...props
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current) }, [])

  const handleCopy = useCallback(async () => {
    setCopied(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopied(false), feedbackMs)
    try {
      const text = typeof value === 'function' ? await value() : value
      await navigator.clipboard.writeText(text)
      onCopied?.()
    } catch {
      if (timerRef.current) clearTimeout(timerRef.current)
      setCopied(false)
    }
  }, [value, feedbackMs, onCopied])

  if (iconOnly) {
    return (
      <IconButton
        type="button"
        aria-label={copied ? String(copiedLabel) : String(label)}
        onClick={handleCopy}
        className={props.className}
      >
        <Icon name={copied ? 'checkmark' : 'copy'} />
      </IconButton>
    )
  }

  return (
    <Button type="button" onClick={handleCopy} {...props}>
      <Icon name={copied ? 'checkmark' : 'copy'} size={14} />
      <span>{copied ? copiedLabel : label}</span>
    </Button>
  )
}
