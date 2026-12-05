'use client'

import type { TextMatchTransformer } from '@lexical/markdown'
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext'
import katex from 'katex'
import {
  $getNodeByKey,
  $getSelection,
  $isElementNode,
  $isRangeSelection,
  $isTextNode,
  COMMAND_PRIORITY_HIGH,
  DecoratorNode,
  type DOMConversionMap,
  type DOMExportOutput,
  type EditorConfig,
  KEY_ARROW_LEFT_COMMAND,
  KEY_ARROW_RIGHT_COMMAND,
  KEY_BACKSPACE_COMMAND,
  type LexicalEditor,
  type LexicalNode,
  type NodeKey,
  type SerializedLexicalNode,
  type Spread,
  TextNode,
} from 'lexical'
import {
  createContext,
  type ReactElement,
  type RefObject,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'

export interface MathDelimiters {
  inline: readonly [string, string]
  display: readonly [string, string]
}

export const DEFAULT_MATH_DELIMITERS: MathDelimiters = {
  inline: ['$', '$'],
  display: ['$$', '$$'],
}

export type MathOpenOptions = {
  caret?: 'start' | 'end' | 'select'
  closeTrigger?: string
  isNew?: boolean
}

export interface MathEditorContextValue {
  activeKey: NodeKey | null
  openOpts: MathOpenOptions
  openMath: (key: NodeKey, opts?: MathOpenOptions) => void
  closeMath: (key: NodeKey) => void
  delimiters: MathDelimiters
}

export const MathEditorContext = createContext<MathEditorContextValue>({
  activeKey: null,
  openOpts: {},
  openMath: () => {},
  closeMath: () => {},
  delimiters: DEFAULT_MATH_DELIMITERS,
})

export type SerializedMathNode = Spread<
  {
    tex: string
    display: boolean
  },
  SerializedLexicalNode
>

export interface TexRenderResult {
  html: string
  error: string
}

export function renderTex(tex: string, display: boolean): TexRenderResult {
  const trimmed = tex.trim()
  if (!trimmed) return { html: '', error: '' }
  try {
    const html = katex.renderToString(trimmed, {
      displayMode: display,
      output: 'mathml',
      throwOnError: true,
      strict: 'ignore',
    })
    return { html, error: '' }
  } catch (err) {
    const raw = err instanceof Error ? err.message : String(err)
    return { html: '', error: raw.replace(/^KaTeX parse error:\s*/i, '') }
  }
}

export function renderTexToMathML(tex: string, display: boolean): string {
  const res = renderTex(tex, display)
  if (res.html) return res.html
  try {
    return katex.renderToString(tex, {
      displayMode: display,
      output: 'mathml',
      throwOnError: false,
      strict: 'ignore',
    })
  } catch {
    return tex
  }
}

function stripTrailingTriggerPreview(draft: string, closeTrigger?: string): string {
  if (closeTrigger === '$$' && draft.endsWith('$') && !draft.endsWith('\\$') && !draft.endsWith('$$')) {
    return draft.slice(0, -1)
  }
  return draft
}

function placeCaretAroundMath(editor: LexicalEditor, nodeKey: NodeKey, side: 'before' | 'after') {
  editor.update(() => {
    const node = $getNodeByKey(nodeKey)
    if (!node) return
    if (side === 'before') {
      node.selectPrevious()
    } else {
      node.selectNext(0, 0)
    }
  })
  editor.focus()
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false
}

function MathEditPopover({
  anchorRef,
  draft,
  display,
  error,
  caret,
  onDraftChange,
  onToggleDisplay,
  onCommit,
  onCancel,
  onDeleteEmpty,
  onExitEdge,
}: {
  anchorRef: RefObject<HTMLSpanElement | null>
  draft: string
  display: boolean
  error: string
  caret: 'start' | 'end' | 'select'
  onDraftChange: (next: string) => void
  onToggleDisplay: () => void
  onCommit: (side?: 'before' | 'after') => void
  onCancel: () => void
  onDeleteEmpty: () => void
  onExitEdge: (side: 'before' | 'after') => void
}) {
  const popRef = useRef<HTMLDivElement | null>(null)
  const cardRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLTextAreaElement | null>(null)

  const position = useCallback((): 'bottom' | 'top' => {
    const pop = popRef.current
    const anchorEl = anchorRef.current
    if (!pop || !anchorEl) return 'bottom'
    const r = anchorEl.getBoundingClientRect()
    if (r.width === 0 && r.height === 0) return 'bottom'
    const offset = 6
    const padding = 8
    const popW = pop.offsetWidth
    const popH = pop.offsetHeight
    const vw = window.innerWidth
    const vh = window.innerHeight
    const below = r.bottom + offset
    const above = r.top - offset - popH
    const fitsBelow = below + popH <= vh - padding
    const fitsAbove = above >= padding
    const side: 'bottom' | 'top' = fitsBelow || !fitsAbove ? 'bottom' : 'top'
    const y = side === 'bottom' ? below : above
    const maxX = Math.max(padding, vw - padding - popW)
    const x = Math.min(Math.max(r.left, padding), maxX)
    pop.dataset.side = side
    pop.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`
    pop.style.visibility = 'visible'
    return side
  }, [anchorRef])

  useLayoutEffect(() => {
    const pop = popRef.current
    if (!pop) return
    if (typeof pop.showPopover === 'function' && !pop.matches(':popover-open')) {
      try {
        pop.showPopover()
      } catch {}
    }
    position()
    const card = cardRef.current
    if (card && typeof card.animate === 'function') {
      if (prefersReducedMotion()) {
        card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 100, easing: 'ease-out', fill: 'both' })
      } else {
        card.animate(
          [
            { opacity: 0, transform: 'translateY(12px) scale(0.96)', filter: 'blur(3px)' },
            { opacity: 1, transform: 'translateY(0px) scale(1)', filter: 'blur(0px)' },
          ],
          { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' },
        )
      }
    }
    const ro = new ResizeObserver(() => {
      position()
    })
    ro.observe(pop)
    const anchorEl = anchorRef.current
    if (anchorEl) ro.observe(anchorEl)
    window.addEventListener('scroll', position, true)
    window.addEventListener('resize', position)
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', position, true)
      window.removeEventListener('resize', position)
    }
  }, [anchorRef, position])

  useEffect(() => {
    position()
  }, [draft, display, error, position])

  useEffect(() => {
    const el = inputRef.current
    if (!el) return
    el.focus()
    if (caret === 'select') el.select()
    else if (caret === 'start') el.setSelectionRange(0, 0)
    else el.setSelectionRange(el.value.length, el.value.length)
  }, [caret])

  useLayoutEffect(() => {
    const el = inputRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 24), 160)}px`
  }, [draft])

  if (typeof document === 'undefined') return null

  return createPortal(
    <div
      ref={popRef}
      popover="manual"
      data-testid="math-popover"
      className="poetic-math-popover"
      style={{
        position: 'fixed',
        inset: '0 auto auto 0',
        margin: 0,
        border: 'none',
        padding: 0,
        background: 'transparent',
        overflow: 'visible',
        zIndex: 70,
        minWidth: 260,
        maxWidth: 'min(460px, calc(100vw - 16px))',
      }}
      onMouseDown={(e) => {
        if (e.target !== inputRef.current) e.preventDefault()
      }}
    >
      <div
        ref={cardRef}
        className="poetic-math-popover-card"
        style={{
          borderRadius: 12,
          padding: '10px 12px',
          background: 'var(--poetic-overlay, var(--poetic-surface, #ffffff))',
          boxShadow:
            'var(--poetic-shadow-overlay, 0 12px 32px rgba(0, 0, 0, 0.14)), 0 0 0 var(--poetic-overlay-edge-width, 1px) var(--poetic-overlay-edge, rgba(0, 0, 0, 0.08))',
          color: 'var(--poetic-ink, #111111)',
        }}
      >
        <textarea
          ref={inputRef}
          rows={1}
          value={draft}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          placeholder="Type LaTeX… e.g. \frac{a}{b}"
          aria-label="Edit math expression"
          data-testid="math-input"
          onChange={(e) => onDraftChange(e.target.value)}
          onBlur={(e) => {
            if (popRef.current?.contains(e.relatedTarget as Node | null)) return
            onCommit('after')
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              e.stopPropagation()
              onCommit('after')
            } else if (e.key === 'Escape') {
              e.preventDefault()
              e.stopPropagation()
              onCancel()
            } else if (e.key === 'Backspace' && draft === '') {
              e.preventDefault()
              e.stopPropagation()
              onDeleteEmpty()
            } else if (
              e.key === 'ArrowLeft' &&
              e.currentTarget.selectionStart === 0 &&
              e.currentTarget.selectionEnd === 0
            ) {
              e.preventDefault()
              e.stopPropagation()
              onExitEdge('before')
            } else if (
              e.key === 'ArrowRight' &&
              e.currentTarget.selectionStart === draft.length &&
              e.currentTarget.selectionEnd === draft.length
            ) {
              e.preventDefault()
              e.stopPropagation()
              onExitEdge('after')
            } else if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
              e.preventDefault()
              e.stopPropagation()
              onToggleDisplay()
            }
          }}
          className="block w-full resize-none bg-transparent font-mono text-[13px] leading-[1.45] text-ink outline-none placeholder:text-ink-subtle"
        />
        {error && (
          <div
            role="status"
            aria-live="polite"
            data-testid="math-error"
            className="mt-1.5 text-[11.5px] leading-snug text-danger-ink"
          >
            {error}
          </div>
        )}
        <div className="poetic-math-popover-footer mt-2 flex items-center justify-between gap-2 border-t border-border pt-1.5">
          <button
            type="button"
            tabIndex={-1}
            data-testid="math-toggle-display"
            aria-label={display ? 'Switch to inline equation' : 'Switch to block equation'}
            onMouseDown={(e) => e.preventDefault()}
            onClick={onToggleDisplay}
            className="inline-flex h-6 cursor-pointer items-center rounded px-1.5 text-[11.5px] font-medium text-ink-muted transition-[background-color,color,scale] duration-150 hover:bg-surface-subtle hover:text-ink active:scale-[0.96]"
          >
            {display ? 'Block' : 'Inline'}
          </button>
          <button
            type="button"
            tabIndex={-1}
            data-testid="math-done"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onCommit('after')}
            className="inline-flex h-6 cursor-pointer items-center gap-1 rounded bg-ink px-2 text-[11.5px] font-medium text-surface transition-[opacity,scale] duration-150 hover:opacity-90 active:scale-[0.96]"
          >
            Done <span className="opacity-70">↵</span>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

function MathComponent({
  tex,
  display,
  nodeKey,
}: {
  tex: string
  display: boolean
  nodeKey: NodeKey
}) {
  const [editor] = useLexicalComposerContext()
  const { activeKey, openOpts, openMath, closeMath, delimiters } = useContext(MathEditorContext)
  const editing = activeKey === nodeKey
  const [draft, setDraft] = useState(tex)
  const [draftDisplay, setDraftDisplay] = useState(display)
  const nodeRef = useRef<HTMLSpanElement | null>(null)
  const initialTexRef = useRef(tex)
  const initialDisplayRef = useRef(display)
  const committedRef = useRef(false)

  useEffect(() => {
    if (!editing) {
      setDraft(tex)
      setDraftDisplay(display)
    } else {
      initialTexRef.current = tex
      initialDisplayRef.current = display
      committedRef.current = false
    }
  }, [editing, tex, display])

  const previewTex = editing ? stripTrailingTriggerPreview(draft, openOpts.closeTrigger) : tex
  const activeDisplay = editing ? draftDisplay : display
  const rendered = useMemo(() => renderTex(previewTex, activeDisplay), [previewTex, activeDisplay])
  const lastGoodRef = useRef(rendered.html)
  if (rendered.html) lastGoodRef.current = rendered.html
  else if (!previewTex.trim()) lastGoodRef.current = ''

  const displayHtml = rendered.html || lastGoodRef.current
  const isStale = Boolean(editing && rendered.error && displayHtml)

  const commit = useCallback(
    (nextTex: string, nextDisplay: boolean, side: 'before' | 'after' = 'after') => {
      if (committedRef.current) return
      committedRef.current = true
      const trimmed = nextTex.trim()
      closeMath(nodeKey)
      editor.update(() => {
        const node = $getNodeByKey(nodeKey)
        if (!node || !$isMathNode(node)) return
        if (!trimmed) {
          node.selectPrevious()
          node.remove()
          return
        }
        if (trimmed !== node.getTex()) node.setTex(trimmed)
        if (nextDisplay !== node.isDisplay()) node.setDisplay(nextDisplay)
      })
      if (trimmed) {
        placeCaretAroundMath(editor, nodeKey, side)
      } else {
        editor.focus()
      }
    },
    [closeMath, editor, nodeKey],
  )

  const cancel = useCallback(() => {
    if (committedRef.current) return
    committedRef.current = true
    closeMath(nodeKey)
    const origTex = initialTexRef.current.trim()
    const origDisplay = initialDisplayRef.current
    if (openOpts.isNew && !origTex) {
      editor.update(() => {
        const node = $getNodeByKey(nodeKey)
        if (!node || !$isMathNode(node)) return
        node.selectPrevious()
        node.remove()
      })
      editor.focus()
      return
    }
    setDraft(origTex)
    setDraftDisplay(origDisplay)
    placeCaretAroundMath(editor, nodeKey, 'after')
  }, [closeMath, editor, nodeKey, openOpts.isNew])

  const deleteEmpty = useCallback(() => {
    if (committedRef.current) return
    committedRef.current = true
    closeMath(nodeKey)
    editor.update(() => {
      const node = $getNodeByKey(nodeKey)
      if (!node || !$isMathNode(node)) return
      node.selectPrevious()
      node.remove()
    })
    editor.focus()
  }, [closeMath, editor, nodeKey])

  const handleDraftChange = useCallback(
    (next: string) => {
      const trig = openOpts.closeTrigger
      if (trig && next.endsWith(trig)) {
        const before = next.slice(0, -trig.length)
        const escaped = trig === '$$' && before.endsWith('\\')
        if (!escaped && before.trim()) {
          commit(before, draftDisplay, 'after')
          return
        }
      }
      setDraft(next)
    },
    [commit, draftDisplay, openOpts.closeTrigger],
  )

  const [openDelim, closeDelim] = activeDisplay ? delimiters.display : delimiters.inline
  const trimmedPreview = previewTex.trim()
  const serializedLen = trimmedPreview ? openDelim.length + trimmedPreview.length + closeDelim.length : 0

  return (
    <>
      <span
        ref={nodeRef}
        role="button"
        tabIndex={0}
        data-testid={activeDisplay ? 'math-node-display' : 'math-node-inline'}
        data-editing={editing ? 'true' : undefined}
        data-stale={isStale ? 'true' : undefined}
        data-tex={previewTex}
        data-poetic-math-len={serializedLen}
        title={previewTex ? `${openDelim}${previewTex}${closeDelim} (click to edit)` : 'Empty equation (click to edit)'}
        onClick={(e) => {
          e.stopPropagation()
          if (editor.isEditable() && !editing) openMath(nodeKey, { caret: 'end' })
        }}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && editor.isEditable() && !editing) {
            e.preventDefault()
            openMath(nodeKey, { caret: 'end' })
          }
        }}
        className={
          activeDisplay
            ? `poetic-math-display my-1.5 block cursor-pointer rounded-md px-2.5 py-2 text-center transition-colors ${
                editing ? 'bg-surface-subtle ring-1 ring-border-strong' : 'hover:bg-surface-subtle'
              }`
            : `poetic-math-inline inline-block cursor-pointer rounded px-1 align-baseline transition-colors ${
                editing ? 'bg-surface-subtle ring-1 ring-border-strong' : 'hover:bg-surface-subtle'
              }`
        }
      >
        {displayHtml ? (
          <span
            className={isStale ? 'opacity-45' : undefined}
            // biome-ignore lint/security/noDangerouslySetInnerHtml: KaTeX MathML output
            dangerouslySetInnerHTML={{ __html: displayHtml }}
          />
        ) : (
          <span className="italic text-[0.92em] text-ink-subtle">New equation</span>
        )}
      </span>
      {editing && (
        <MathEditPopover
          anchorRef={nodeRef}
          draft={draft}
          display={draftDisplay}
          error={rendered.error}
          caret={openOpts.caret ?? 'end'}
          onDraftChange={handleDraftChange}
          onToggleDisplay={() => setDraftDisplay((d) => !d)}
          onCommit={(side) => commit(draft, draftDisplay, side)}
          onCancel={cancel}
          onDeleteEmpty={deleteEmpty}
          onExitEdge={(side) => commit(draft, draftDisplay, side)}
        />
      )}
    </>
  )
}

export class MathNode extends DecoratorNode<ReactElement> {
  __tex: string
  __display: boolean

  static getType(): string {
    return 'math'
  }

  static clone(node: MathNode): MathNode {
    return new MathNode(node.__tex, node.__display, node.__key)
  }

  static importJSON(serialized: SerializedMathNode): MathNode {
    return $createMathNode(serialized.tex, serialized.display)
  }

  exportJSON(): SerializedMathNode {
    return {
      ...super.exportJSON(),
      type: 'math',
      version: 1,
      tex: this.__tex,
      display: this.__display,
    }
  }

  static importDOM(): DOMConversionMap | null {
    return {
      span: (el: HTMLElement) => {
        if (!el.hasAttribute('data-poetic-math')) return null
        return {
          conversion: (node: HTMLElement) => ({
            node: $createMathNode(
              node.getAttribute('data-poetic-math') ?? '',
              node.getAttribute('data-poetic-math-display') === 'true',
            ),
          }),
          priority: 2,
        }
      },
    }
  }

  exportDOM(): DOMExportOutput {
    const el = document.createElement('span')
    el.setAttribute('data-poetic-math', this.__tex)
    el.setAttribute('data-poetic-math-display', String(this.__display))
    el.textContent = this.__display ? `$$${this.__tex}$$` : `$${this.__tex}$`
    return { element: el }
  }

  constructor(tex: string, display = false, key?: NodeKey) {
    super(key)
    this.__tex = tex
    this.__display = display
  }

  getTex(): string {
    return this.getLatest().__tex
  }

  isDisplay(): boolean {
    return this.getLatest().__display
  }

  setTex(tex: string): void {
    const writable = this.getWritable()
    writable.__tex = tex
  }

  setDisplay(display: boolean): void {
    const writable = this.getWritable()
    writable.__display = display
  }

  createDOM(_config: EditorConfig): HTMLElement {
    const el = document.createElement(this.__display ? 'div' : 'span')
    el.className = this.__display ? 'poetic-math-block-wrap' : 'poetic-math-inline-wrap'
    return el
  }

  updateDOM(prevNode: MathNode): boolean {
    return prevNode.__display !== this.__display
  }

  getTextContent(): string {
    return this.__display ? `$$${this.__tex}$$` : `$${this.__tex}$`
  }

  isInline(): boolean {
    return !this.__display
  }

  decorate(): ReactElement {
    return <MathComponent tex={this.__tex} display={this.__display} nodeKey={this.__key} />
  }
}

export function $createMathNode(tex: string, display = false): MathNode {
  return new MathNode(tex, display)
}

export function $isMathNode(node: LexicalNode | null | undefined): node is MathNode {
  return node instanceof MathNode
}

function findAdjacentMathNode(direction: 'before' | 'after'): MathNode | null {
  const sel = $getSelection()
  if (!$isRangeSelection(sel) || !sel.isCollapsed()) return null
  const anchor = sel.anchor
  const node = anchor.getNode()
  if (direction === 'before') {
    if ($isTextNode(node)) {
      if (anchor.offset > 0) return null
      const prev = node.getPreviousSibling()
      return $isMathNode(prev) ? prev : null
    }
    if ($isElementNode(node) && anchor.offset > 0) {
      const child = node.getChildAtIndex(anchor.offset - 1)
      return $isMathNode(child) ? child : null
    }
    return null
  }
  if ($isTextNode(node)) {
    if (anchor.offset < node.getTextContentSize()) return null
    const next = node.getNextSibling()
    return $isMathNode(next) ? next : null
  }
  if ($isElementNode(node)) {
    const child = node.getChildAtIndex(anchor.offset)
    return $isMathNode(child) ? child : null
  }
  return null
}

export function MathPlugin({
  enabled,
}: {
  enabled: boolean
}) {
  const [editor] = useLexicalComposerContext()
  const { openMath, delimiters } = useContext(MathEditorContext)

  useEffect(() => {
    if (!enabled) return
    const openAdjacent = (dir: 'before' | 'after', caret: 'start' | 'end') => (event: KeyboardEvent | null) => {
      if (!editor.isEditable()) return false
      const target = findAdjacentMathNode(dir)
      if (!target) return false
      event?.preventDefault()
      openMath(target.getKey(), { caret })
      return true
    }
    const unregLeft = editor.registerCommand(KEY_ARROW_LEFT_COMMAND, openAdjacent('before', 'end'), COMMAND_PRIORITY_HIGH)
    const unregRight = editor.registerCommand(KEY_ARROW_RIGHT_COMMAND, openAdjacent('after', 'start'), COMMAND_PRIORITY_HIGH)
    const unregBackspace = editor.registerCommand(KEY_BACKSPACE_COMMAND, openAdjacent('before', 'end'), COMMAND_PRIORITY_HIGH)

    const unregTrigger = editor.registerNodeTransform(TextNode, (textNode) => {
      if (!editor.isEditable() || !textNode.isSimpleText()) return
      const sel = $getSelection()
      if (!$isRangeSelection(sel) || !sel.isCollapsed()) return
      if (sel.anchor.key !== textNode.getKey()) return
      const offset = sel.anchor.offset
      if (offset < 2) return
      const text = textNode.getTextContent()
      const pair = text.slice(offset - 2, offset)
      if (pair !== '$$' && pair !== '\\[' && pair !== '\\(') return
      if (pair === '$$' && offset >= 3 && text[offset - 3] === '\\') return
      const after = text.slice(offset)
      if (pair === '$$' && after.includes('$$')) return
      if (pair === '\\[' && after.includes('\\]')) return
      if (pair === '\\(' && after.includes('\\)')) return

      const display = pair === '\\[' || (pair === '$$' && delimiters.inline[0] !== '$$')
      const closeTrigger = pair === '\\[' ? '\\]' : pair === '\\(' ? '\\)' : '$$'

      const before = text.slice(0, offset - 2)
      const mathNode = $createMathNode('', display)
      const nodeKey = mathNode.getKey()

      if (before && after) {
        const [, mid] = textNode.splitText(offset - 2, offset)
        mid?.replace(mathNode)
      } else if (before) {
        const [, tail] = textNode.splitText(offset - 2)
        tail?.replace(mathNode)
      } else if (after) {
        const [head] = textNode.splitText(offset)
        head?.replace(mathNode)
      } else {
        textNode.replace(mathNode)
      }

      queueMicrotask(() => {
        openMath(nodeKey, { caret: 'end', closeTrigger, isNew: true })
      })
    })

    return () => {
      unregLeft()
      unregRight()
      unregBackspace()
      unregTrigger()
    }
  }, [editor, enabled, openMath, delimiters])

  return null
}

export function createMathTransformers(delimiters: MathDelimiters = DEFAULT_MATH_DELIMITERS): TextMatchTransformer[] {
  const doubleIsInline = delimiters.inline[0] === '$$'

  const bracketDisplay: TextMatchTransformer = {
    dependencies: [MathNode],
    export: (node) => {
      if (!$isMathNode(node) || !node.isDisplay()) return null
      const tex = node.getTex().trim()
      return tex ? `${delimiters.display[0]}${tex}${delimiters.display[1]}` : ''
    },
    importRegExp: /\\\[([\s\S]+?)\\\]/,
    regExp: /\\\[([^\n]+?)\\\]$/,
    replace: (textNode, match) => {
      const tex = match[1]?.trim()
      if (!tex) return
      textNode.replace($createMathNode(tex, true))
    },
    trigger: ']',
    type: 'text-match',
  }

  const parenInline: TextMatchTransformer = {
    dependencies: [MathNode],
    export: (node) => {
      if (!$isMathNode(node) || node.isDisplay()) return null
      const tex = node.getTex().trim()
      return tex ? `${delimiters.inline[0]}${tex}${delimiters.inline[1]}` : ''
    },
    importRegExp: /\\\(([\s\S]+?)\\\)/,
    regExp: /\\\(([^\n]+?)\\\)$/,
    replace: (textNode, match) => {
      const tex = match[1]?.trim()
      if (!tex) return
      textNode.replace($createMathNode(tex, false))
    },
    trigger: ')',
    type: 'text-match',
  }

  const doubleDollar: TextMatchTransformer = {
    dependencies: [MathNode],
    export: () => null,
    importRegExp: /(?<!\\)\$\$([^$\n]+?)\$\$/,
    regExp: /(?<!\\)\$\$([^$\n]+?)\$\$$/,
    replace: (textNode, match) => {
      const tex = match[1]?.trim()
      if (!tex) return
      textNode.replace($createMathNode(tex, !doubleIsInline))
    },
    trigger: '$',
    type: 'text-match',
  }

  const singleDollar: TextMatchTransformer = {
    dependencies: [MathNode],
    export: () => null,
    importRegExp: /(?<!\\)(?<!\$)\$(?!\$)(?!\s)([^$\n]+?)(?<!\s)(?<!\\)(?<!\$)\$(?!\$)/,
    regExp: /(?<!\\)(?<!\$)\$(?!\$)(?!\s)([^$\n]+?)(?<!\s)(?<!\\)(?<!\$)\$(?!\$)$/,
    replace: (textNode, match) => {
      const tex = match[1]?.trim()
      if (!tex || /^\d[\d,.]*$/.test(tex)) return
      textNode.replace($createMathNode(tex, false))
    },
    trigger: '$',
    type: 'text-match',
  }

  return doubleIsInline
    ? [bracketDisplay, parenInline, doubleDollar]
    : [bracketDisplay, parenInline, doubleDollar, singleDollar]
}
