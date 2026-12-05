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

const TONES: RichEditorHighlightTone[] = ['provenance', 'cloze-hint', 'cloze-active', 'entity-a', 'entity-b', 'coach', 'deck', 'operator']
const activeHighlights = new Map<symbol, Map<string, Range[]>>()
const BLOCK_TAGS = new Set(['P', 'DIV', 'LI', 'H1', 'H2', 'H3', 'BLOCKQUOTE', 'TR'])

function syncGlobalHighlights() {
  const css = (globalThis as { CSS?: { highlights?: Map<string, Highlight> } }).CSS
  const HighlightCtor = (globalThis as { Highlight?: new (...ranges: AbstractRange[]) => Highlight }).Highlight
  if (!css?.highlights || !HighlightCtor) return
  for (const tone of TONES) {
    const name = `poetic-hl-${tone}`
    const merged: Range[] = []
    for (const buckets of activeHighlights.values()) {
      const list = buckets.get(name)
      if (list?.length) merged.push(...list)
    }
    if (merged.length) css.highlights.set(name, new HighlightCtor(...merged))
    else css.highlights.delete(name)
  }
}

interface TextSegment { node: Text; start: number; end: number }

function collectTextSegments(root: HTMLElement): TextSegment[] {
  const segments: TextSegment[] = []
  let offset = 0, firstBlock = true
  const walk = (el: Node) => {
    if (el.nodeType === Node.TEXT_NODE) {
      const len = el.textContent?.length ?? 0
      if (len > 0) { segments.push({ node: el as Text, start: offset, end: offset + len }); offset += len }
      return
    }
    if (el.nodeType !== Node.ELEMENT_NODE) return
    const htmlEl = el as HTMLElement
    if (htmlEl.getAttribute('data-lexical-decorator') === 'true') {
      const mathEl = htmlEl.querySelector<HTMLElement>('[data-poetic-math-len]')
      if (mathEl) offset += Number(mathEl.dataset.poeticMathLen ?? '0')
      return
    }
    if (BLOCK_TAGS.has(htmlEl.tagName) && htmlEl !== root) {
      if (!firstBlock) offset += 1
      firstBlock = false
    }
    for (let i = 0; i < htmlEl.childNodes.length; i++) walk(htmlEl.childNodes[i]!)
  }
  walk(root)
  return segments
}

function buildRange(segments: TextSegment[], start: number, end: number): Range | null {
  if (end <= start || !segments.length) return null
  let sNode: Text | null = null, sOff = 0, eNode: Text | null = null, eOff = 0
  for (const seg of segments) {
    if (!sNode && start >= seg.start && start < seg.end) { sNode = seg.node; sOff = start - seg.start }
    if (end > seg.start && end <= seg.end) { eNode = seg.node; eOff = end - seg.start; break }
  }
  if (!sNode || !eNode) return null
  const range = document.createRange()
  range.setStart(sNode, sOff)
  range.setEnd(eNode, eOff)
  return range
}

function getOffsetFromPoint(root: HTMLElement, x: number, y: number): number | null {
  const doc = document as Document & {
    caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null
    caretRangeFromPoint?: (x: number, y: number) => Range | null
  }
  const pos = doc.caretPositionFromPoint?.(x, y)
  const r = pos ? null : doc.caretRangeFromPoint?.(x, y)
  const targetNode = pos?.offsetNode ?? r?.startContainer ?? null
  const targetOffset = pos?.offset ?? r?.startOffset ?? 0
  if (!targetNode || targetNode.nodeType !== Node.TEXT_NODE) return null
  const seg = collectTextSegments(root).find((s) => s.node === targetNode)
  return seg ? seg.start + targetOffset : null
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
    const key = Symbol('hl')
    let rafId = 0
    const apply = () => {
      rafId = 0
      const root = editor.getRootElement()
      if (!root || !highlights?.length) {
        if (activeHighlights.delete(key)) syncGlobalHighlights()
        return
      }
      const buckets = new Map<string, Range[]>()
      const segs = collectTextSegments(root)
      for (const h of highlights) {
        const range = buildRange(segs, h.start, h.end)
        if (!range) continue
        const name = `poetic-hl-${h.tone}`
        const list = buckets.get(name)
        if (list) list.push(range)
        else buckets.set(name, [range])
      }
      if (buckets.size) activeHighlights.set(key, buckets)
      else activeHighlights.delete(key)
      syncGlobalHighlights()
    }
    apply()
    const unreg = editor.registerUpdateListener(() => { if (!rafId) rafId = requestAnimationFrame(apply) })
    return () => { unreg(); if (rafId) cancelAnimationFrame(rafId); if (activeHighlights.delete(key)) syncGlobalHighlights() }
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
