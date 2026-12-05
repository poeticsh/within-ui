import { FloatingPreview, type FloatingAnchor } from '@poetic/ui'
import { useState } from 'react'

const TERMS: Record<string, string> = {
  heap: 'A tree where every parent is ordered before its children.',
  relaxation: 'Updating a distance when a shorter path is found.',
}

export default function HoverCard() {
  const [term, setTerm] = useState<string | null>(null)
  const [anchor, setAnchor] = useState<(() => FloatingAnchor | null) | null>(null)

  function show(el: HTMLElement, key: string) {
    setTerm(key)
    setAnchor(() => () => {
      const r = el.getBoundingClientRect()
      return { x: r.left + r.width / 2, y: r.top, height: r.height }
    })
  }

  const termButton = (key: string) => (
    <button
      type="button"
      className="cursor-help font-medium text-ink underline decoration-dotted underline-offset-2"
      onMouseEnter={(e) => show(e.currentTarget, key)}
      onFocus={(e) => show(e.currentTarget, key)}
      onMouseLeave={() => setAnchor(null)}
      onBlur={() => setAnchor(null)}
    >
      {key}
    </button>
  )

  return (
    <>
      <p className="max-w-sm text-[13px] leading-relaxed text-ink-muted">
        Dijkstra pops the closest vertex from a {termButton('heap')}, then performs {termButton('relaxation')} on each edge.
      </p>
      <FloatingPreview anchor={anchor} className="max-w-56 rounded-lg bg-overlay px-3 py-2 text-xs text-ink shadow-overlay">
        {term && TERMS[term]}
      </FloatingPreview>
    </>
  )
}
