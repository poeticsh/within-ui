import {
  Flow,
  Icon,
  Toolbar,
  ToolbarAction,
  ToolbarButton,
  ToolbarGroup,
  ToolbarHandle,
  ToolbarSeparator,
} from '@poetic/ui'
import { useEffect, useState } from 'react'

const MODES = [
  { id: 'draw', label: 'Draw', icon: 'pencil' as const },
  { id: 'erase', label: 'Erase', icon: 'eraser' as const },
  { id: 'code', label: 'Code', icon: 'code' as const },
]

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export default function ToplightDock() {
  const [mode, setMode] = useState('draw')
  const [grid, setGrid] = useState(true)
  const [math, setMath] = useState(false)
  const [elapsed, setElapsed] = useState<number | null>(null)

  const live = elapsed !== null
  useEffect(() => {
    if (!live) return
    const id = setInterval(() => setElapsed((s) => (s === null ? s : s + 1)), 1000)
    return () => clearInterval(id)
  }, [live])

  return (
    <div className="flex items-center">
      <ToolbarHandle size="lg" />
      <Toolbar aria-label="Studio dock" size="lg" start="cap" end="open">
        <ToolbarGroup aria-label="Tools">
          {MODES.map((m) => (
            <ToolbarButton
              key={m.id}
              icon
              selected={mode === m.id}
              aria-label={m.label}
              onClick={() => setMode(m.id)}
            >
              <Icon name={m.icon} size={18} />
            </ToolbarButton>
          ))}
        </ToolbarGroup>
        <ToolbarSeparator dashed />
        <ToolbarButton icon aria-pressed={grid} aria-label="Toggle table grid" onClick={() => setGrid((v) => !v)}>
          <Icon name="table" size={18} />
        </ToolbarButton>
        <ToolbarButton icon aria-pressed={math} aria-label="Toggle math mode" onClick={() => setMath((v) => !v)}>
          <Icon name="math" size={18} />
        </ToolbarButton>
        <ToolbarSeparator dashed />
        <ToolbarAction
          onClick={() => setElapsed((s) => (s === null ? 0 : null))}
          className="min-w-[104px] tabular-nums"
        >
          <span
            aria-hidden="true"
            className={
              live
                ? 'size-2 rounded-[2px] bg-current'
                : 'size-2 rounded-full bg-danger-solid'
            }
          />
          {elapsed === null ? 'Record' : <Flow value={elapsed} format={clock} />}
        </ToolbarAction>
      </Toolbar>
    </div>
  )
}
