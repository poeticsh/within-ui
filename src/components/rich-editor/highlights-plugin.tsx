'use client'

import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext'
import { useEffect } from 'react'

export type RichEditorHighlightTone =
  | 'provenance'
  | 'cloze-hint'
  | 'cloze-active'
  | 'entity-a'
  | 'entity-b'
  | 'coach'
  | 'deck'
  | 'operator'

export interface RichEditorHighlight {
  id: string
  start: number
  end: number
  tone: RichEditorHighlightTone
  label?: string
}

const HIGHLIGHT_NAMES: Record<RichEditorHighlightTone, string> = {
  provenance: 'poetic-hl-provenance',
  'cloze-hint': 'poetic-hl-cloze-hint',
  'cloze-active': 'poetic-hl-cloze-active',
  'entity-a': 'poetic-hl-entity-a',
  'entity-b': 'poetic-hl-entity-b',
  coach: 'poetic-hl-coach',
  deck: 'poetic-hl-deck',
  operator: 'poetic-hl-operator',
}

const ALL_HIGHLIGHT_NAMES = Object.values(HIGHLIGHT_NAMES)
const activeInstanceHighlights = new Map<symbol, Map<string, Range[]>>()

function syncGlobalHighlights() {
  const css = (globalThis as { CSS?: { highlights?: Map<string, Highlight> } }).CSS
  const HighlightCtor = (globalThis as { Highlight?: new (...ranges: AbstractRange[]) => Highlight }).Highlight
  if (!css?.highlights || !HighlightCtor) return

  for (const name of ALL_HIGHLIGHT_NAMES) {
    const merged: Range[] = []
    for (const buckets of activeInstanceHighlights.values()) {
      const list = buckets.get(name)
      if (list?.length) merged.push(...list)
    }
    if (merged.length) css.highlights.set(name, new HighlightCtor(...merged))
    else css.highlights.delete(name)
  }
}

interface TextSegment {
  node: Text
  start: number
  end: number
}

function collectTextSegments(root: HTMLElement): TextSegment[] {
  const segments: TextSegment[] = []
  let offset = 0
  let firstBlock = true

  const walk = (el: Node) => {
    if (el.nodeType === Node.TEXT_NODE) {
      const text = el.textContent ?? ''
      if (text.length > 0) {
        segments.push({ node: el as Text, start: offset, end: offset + text.length })
        offset += text.length
      }
      return
    }
    if (el.nodeType !== Node.ELEMENT_NODE) return
    const htmlEl = el as HTMLElement
    if (htmlEl.getAttribute('data-lexical-decorator') === 'true') {
      const mathEl = htmlEl.querySelector<HTMLElement>('[data-poetic-math-len]')
      if (mathEl) offset += Number(mathEl.dataset.poeticMathLen ?? '0')
      return
    }
    const tag = htmlEl.tagName
    const isBlock = tag === 'P' || tag === 'DIV' || tag === 'LI' || tag === 'H1' || tag === 'H2' || tag === 'H3' || tag === 'BLOCKQUOTE' || tag === 'TR'
    if (isBlock && htmlEl !== root) {
      if (!firstBlock) offset += 1
      firstBlock = false
    }
    for (let i = 0; i < htmlEl.childNodes.length; i++) {
      walk(htmlEl.childNodes[i]!)
    }
  }

  walk(root)
  return segments
}

function buildRange(segments: TextSegment[], start: number, end: number): Range | null {
  if (end <= start || !segments.length) return null
  let startNode: Text | null = null
  let startOff = 0
  let endNode: Text | null = null
  let endOff = 0

  for (const seg of segments) {
    if (!startNode && start >= seg.start && start < seg.end) {
      startNode = seg.node
      startOff = start - seg.start
    }
    if (end > seg.start && end <= seg.end) {
      endNode = seg.node
      endOff = end - seg.start
      break
    }
  }
  if (!startNode || !endNode) return null
  const range = document.createRange()
  range.setStart(startNode, startOff)
  range.setEnd(endNode, endOff)
  return range
}

function getOffsetFromPoint(root: HTMLElement, x: number, y: number): number | null {
  const doc = document as Document & {
    caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null
    caretRangeFromPoint?: (x: number, y: number) => Range | null
  }
  let targetNode: Node | null = null
  let targetOffset = 0
  if (doc.caretPositionFromPoint) {
    const pos = doc.caretPositionFromPoint(x, y)
    if (pos) {
      targetNode = pos.offsetNode
      targetOffset = pos.offset
    }
  } else if (doc.caretRangeFromPoint) {
    const r = doc.caretRangeFromPoint(x, y)
    if (r) {
      targetNode = r.startContainer
      targetOffset = r.startOffset
    }
  }
  if (!targetNode || targetNode.nodeType !== Node.TEXT_NODE) return null
  const segments = collectTextSegments(root)
  for (const seg of segments) {
    if (seg.node === targetNode) return seg.start + targetOffset
  }
  return null
}

export function HighlightsPlugin({
  highlights,
  onHighlightClick,
}: {
  highlights?: RichEditorHighlight[] | undefined
  onHighlightClick?: ((highlight: RichEditorHighlight) => void) | undefined
}) {
  const [editor] = useLexicalComposerContext()

  useEffect(() => {
    const instanceKey = Symbol('highlights-plugin')
    let rafId = 0

    const apply = () => {
      rafId = 0
      const root = editor.getRootElement()
      if (!root || !highlights?.length) {
        if (activeInstanceHighlights.delete(instanceKey)) syncGlobalHighlights()
        return
      }

      const buckets = new Map<string, Range[]>()
      const segments = collectTextSegments(root)
      for (const h of highlights) {
        const range = buildRange(segments, h.start, h.end)
        if (!range) continue
        const name = HIGHLIGHT_NAMES[h.tone]
        const list = buckets.get(name)
        if (list) list.push(range)
        else buckets.set(name, [range])
      }

      if (buckets.size > 0) activeInstanceHighlights.set(instanceKey, buckets)
      else activeInstanceHighlights.delete(instanceKey)
      syncGlobalHighlights()
    }

    apply()
    const unregister = editor.registerUpdateListener(() => {
      if (!rafId) rafId = requestAnimationFrame(apply)
    })

    return () => {
      unregister()
      if (rafId) cancelAnimationFrame(rafId)
      if (activeInstanceHighlights.delete(instanceKey)) syncGlobalHighlights()
    }
  }, [editor, highlights])

  useEffect(() => {
    if (!onHighlightClick || !highlights?.length) return
    const root = editor.getRootElement()
    if (!root) return

    const onClick = (e: MouseEvent) => {
      const offset = getOffsetFromPoint(root, e.clientX, e.clientY)
      if (offset === null) return
      const hit = highlights.find((h) => offset >= h.start && offset <= h.end && h.tone !== 'provenance')
      if (hit) onHighlightClick(hit)
    }

    root.addEventListener('click', onClick)
    return () => root.removeEventListener('click', onClick)
  }, [editor, highlights, onHighlightClick])

  return null
}
