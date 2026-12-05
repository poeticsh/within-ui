'use client'

import { createContext, useContext, useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '../lib/cn'

const ModalOpenCtx = createContext(true)

export function useModalOpen(): boolean {
  return useContext(ModalOpenCtx)
}

export interface AnimatedModalOutletProps {
  activeKey: string | null
  render: (key: string) => ReactNode
  exitMs?: number | undefined
}

export function AnimatedModalOutlet({ activeKey, render, exitMs = 190 }: AnimatedModalOutletProps) {
  const [renderedKey, setRenderedKey] = useState<string | null>(activeKey)
  const [open, setOpen] = useState(activeKey !== null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    if (activeKey !== null) {
      setRenderedKey(activeKey)
      setOpen(true)
    } else if (renderedKey !== null) {
      setOpen(false)
      timerRef.current = setTimeout(() => {
        setRenderedKey(null)
        timerRef.current = null
      }, exitMs)
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [activeKey, exitMs])

  if (renderedKey === null) return null
  return <ModalOpenCtx.Provider value={open}>{render(renderedKey)}</ModalOpenCtx.Provider>
}

export interface TransitionStageProps extends HTMLAttributes<HTMLDivElement> {
  stageKey?: string | number | undefined
  variant?: 'stage' | 'enter' | 'pop' | undefined
}

const STAGE_CLASSES = {
  stage: 'poetic-stage-enter',
  enter: 'poetic-enter',
  pop: 'poetic-pop-in',
}

export function TransitionStage({
  stageKey,
  variant = 'stage',
  className,
  ...props
}: TransitionStageProps) {
  return <div key={stageKey} className={cn(STAGE_CLASSES[variant], className)} {...props} />
}
