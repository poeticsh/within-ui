'use client'

import { CodeHighlightNode, CodeNode } from '@lexical/code'
import { AutoLinkNode, LinkNode } from '@lexical/link'
import { ListItemNode, ListNode } from '@lexical/list'
import { CheckListPlugin } from '@lexical/react/LexicalCheckListPlugin'
import { LexicalComposer } from '@lexical/react/LexicalComposer'
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext'
import { ContentEditable } from '@lexical/react/LexicalContentEditable'
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary'
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin'
import { LinkPlugin } from '@lexical/react/LexicalLinkPlugin'
import { ListPlugin } from '@lexical/react/LexicalListPlugin'
import { MarkdownShortcutPlugin } from '@lexical/react/LexicalMarkdownShortcutPlugin'
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin'
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin'
import { TabIndentationPlugin } from '@lexical/react/LexicalTabIndentationPlugin'
import { TablePlugin } from '@lexical/react/LexicalTablePlugin'
import { HeadingNode, QuoteNode } from '@lexical/rich-text'
import { INSERT_TABLE_COMMAND, TableCellNode, TableNode, TableRowNode } from '@lexical/table'
import {
  $createParagraphNode,
  $createTextNode,
  $getRoot,
  $getSelection,
  $isElementNode,
  $isRangeSelection,
  COMMAND_PRIORITY_LOW,
  type EditorState,
  type EditorThemeClasses,
  FORMAT_TEXT_COMMAND,
  type Klass,
  type LexicalEditor,
  type LexicalNode,
  SELECTION_CHANGE_COMMAND,
  type TextFormatType,
} from 'lexical'
import {
  type ClipboardEvent,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { cn } from '../../lib/cn'
import { HighlightsPlugin, type RichEditorHighlight } from './highlights-plugin'
import {
  $createMathNode,
  $isMathNode,
  DEFAULT_MATH_DELIMITERS,
  type MathDelimiters,
  MathEditorContext,
  MathNode,
  type MathOpenOptions,
  MathPlugin,
} from './math-node'
import { createPoeticMarkdownTransformers, exportPoeticMarkdown, importPoeticMarkdown } from './transformers'

export type RichEditorVariant = 'well' | 'canvas' | 'mono' | 'code'
export type RichEditorFormat = 'markdown' | 'plain'

export interface RichEditorHandle {
  focus: () => void
  getText: () => string
  getMarkdown: () => string
  setValue: (next: string) => void
  insertText: (text: string) => void
  wrapSelection: (before: string, after: string) => void
  replaceRange: (start: number, end: number, replacement?: string) => void
  insertTable: (rows?: number, columns?: number) => void
  insertMath: (tex?: string, display?: boolean) => void
  formatText: (format: TextFormatType) => void
  getSelectionRange: () => { start: number; end: number } | null
  getRootElement: () => HTMLElement | null
  getEditor: () => LexicalEditor
}

export interface RichEditorProps {
  value?: string | undefined
  defaultValue?: string | undefined
  onChange?: ((value: string, plainText: string) => void) | undefined
  format?: RichEditorFormat | undefined
  variant?: RichEditorVariant | undefined
  placeholder?: string | undefined
  disabled?: boolean | undefined
  readOnly?: boolean | undefined
  autoFocus?: boolean | undefined
  enableTables?: boolean | undefined
  enableMarkdown?: boolean | undefined
  mathDelimiters?: MathDelimiters | undefined
  highlights?: RichEditorHighlight[] | undefined
  onHighlightClick?: ((highlight: RichEditorHighlight) => void) | undefined
  onSelectionOffsetChange?: ((offset: number) => void) | undefined
  onPasteImage?: ((file: File) => void) | undefined
  onKeyDown?: ((event: KeyboardEvent<HTMLDivElement>) => void) | undefined
  onFocus?: ((event: FocusEvent<HTMLDivElement>) => void) | undefined
  onBlur?: ((event: FocusEvent<HTMLDivElement>) => void) | undefined
  extraNodes?: ReadonlyArray<Klass<LexicalNode>> | undefined
  children?: ReactNode | undefined
  editorRef?: Ref<RichEditorHandle> | undefined
  className?: string | undefined
  contentClassName?: string | undefined
  id?: string | undefined
  'aria-label'?: string | undefined
  'aria-labelledby'?: string | undefined
  'data-testid'?: string | undefined
}

const POETIC_EDITOR_THEME: EditorThemeClasses = {
  paragraph: 'poetic-ed-p',
  quote: 'poetic-ed-quote',
  heading: { h1: 'poetic-ed-h1', h2: 'poetic-ed-h2', h3: 'poetic-ed-h3' },
  list: {
    ul: 'poetic-ed-ul',
    ol: 'poetic-ed-ol',
    listitem: 'poetic-ed-li',
    listitemChecked: 'poetic-ed-li-checked',
    listitemUnchecked: 'poetic-ed-li-unchecked',
    nested: { listitem: 'poetic-ed-li-nested' },
  },
  link: 'poetic-ed-link',
  code: 'poetic-ed-codeblock',
  table: 'poetic-ed-table',
  tableRow: 'poetic-ed-tr',
  tableCell: 'poetic-ed-td',
  tableCellHeader: 'poetic-ed-th',
  text: { bold: 'font-semibold', italic: 'italic', underline: 'underline underline-offset-2', strikethrough: 'line-through', code: 'poetic-ed-inline-code' },
}

const CORE_NODES: Klass<LexicalNode>[] = [
  HeadingNode, QuoteNode, ListNode, ListItemNode, CodeNode, CodeHighlightNode, LinkNode, AutoLinkNode, TableNode, TableRowNode, TableCellNode, MathNode,
]

function writeContent(text: string, format: RichEditorFormat, delimiters: MathDelimiters) {
  if (format !== 'plain') { importPoeticMarkdown(text, delimiters); return }
  const root = $getRoot()
  root.clear()
  for (const line of text.split('\n')) {
    const p = $createParagraphNode()
    if (line) p.append($createTextNode(line))
    root.append(p)
  }
}

function readNodePlainText(node: LexicalNode, delimiters: MathDelimiters): string {
  if ($isMathNode(node)) {
    const tex = node.getTex().trim()
    if (!tex) return ''
    const [open, close] = node.isDisplay() ? delimiters.display : delimiters.inline
    return `${open}${tex}${close}`
  }
  return $isElementNode(node) ? node.getChildren().map((c) => readNodePlainText(c, delimiters)).join('') : node.getTextContent()
}

const readPlainTextFromRoot = (delimiters: MathDelimiters = DEFAULT_MATH_DELIMITERS) =>
  $getRoot().getChildren().map((n) => readNodePlainText(n, delimiters)).join('\n')

function getCursorOffsetInRoot(delimiters: MathDelimiters = DEFAULT_MATH_DELIMITERS) {
  const sel = $getSelection()
  if (!$isRangeSelection(sel)) return null
  const root = $getRoot(), blocks = root.getChildren()

  const findIn = (node: LexicalNode, key: string, off: number): { found: boolean; size: number } => {
    if (node.getKey() === key) {
      if (!$isElementNode(node)) return { found: true, size: off }
      const ch = node.getChildren()
      let before = 0
      for (let i = 0; i < Math.min(off, ch.length); i++) before += readNodePlainText(ch[i]!, delimiters).length
      return { found: true, size: before }
    }
    if ($isElementNode(node)) {
      let acc = 0
      for (const c of node.getChildren()) {
        const res = findIn(c, key, off)
        if (res.found) return { found: true, size: acc + res.size }
        acc += res.size
      }
      return { found: false, size: acc }
    }
    return { found: false, size: readNodePlainText(node, delimiters).length }
  }

  const findOff = (key: string, off: number) => {
    let acc = 0
    if (root.getKey() === key) {
      for (let i = 0; i < Math.min(off, blocks.length); i++) acc += (i > 0 ? 1 : 0) + readNodePlainText(blocks[i]!, delimiters).length
      return acc
    }
    for (let i = 0; i < blocks.length; i++) {
      if (i > 0) acc += 1
      const res = findIn(blocks[i]!, key, off)
      if (res.found) return acc + res.size
      acc += res.size
    }
    return acc
  }

  const a = findOff(sel.anchor.key, sel.anchor.offset), b = findOff(sel.focus.key, sel.focus.offset)
  return { start: Math.min(a, b), end: Math.max(a, b) }
}

function EditorControllerPlugin({
  value, format, disabled, readOnly, autoFocus, editorRef, lastEmittedRef, onSelectionOffsetChange, mathDelimiters, openMath,
}: {
  value: string | undefined
  format: RichEditorFormat
  disabled: boolean
  readOnly: boolean
  autoFocus: boolean
  editorRef?: Ref<RichEditorHandle> | undefined
  lastEmittedRef: { current: string | null }
  onSelectionOffsetChange?: ((offset: number) => void) | undefined
  mathDelimiters: MathDelimiters
  openMath: (key: string, opts?: MathOpenOptions) => void
}) {
  const [editor] = useLexicalComposerContext()

  useEffect(() => { editor.setEditable(!disabled && !readOnly) }, [editor, disabled, readOnly])
  useEffect(() => { if (autoFocus) editor.focus() }, [editor, autoFocus])

  useEffect(() => {
    if (value === undefined || value === lastEmittedRef.current) return
    lastEmittedRef.current = value
    editor.update(() => writeContent(value, format, mathDelimiters))
  }, [editor, value, format, lastEmittedRef, mathDelimiters])

  useEffect(() => {
    if (!onSelectionOffsetChange) return
    return editor.registerCommand(
      SELECTION_CHANGE_COMMAND,
      () => { const r = getCursorOffsetInRoot(mathDelimiters); if (r) onSelectionOffsetChange(r.start); return false },
      COMMAND_PRIORITY_LOW,
    )
  }, [editor, onSelectionOffsetChange, mathDelimiters])

  useImperativeHandle(
    editorRef,
    () => ({
      focus: () => editor.focus(),
      getText: () => editor.getEditorState().read(() => readPlainTextFromRoot(mathDelimiters)),
      getMarkdown: () => editor.getEditorState().read(() => (format === 'plain' ? readPlainTextFromRoot(mathDelimiters) : exportPoeticMarkdown(mathDelimiters))),
      setValue: (next) => { lastEmittedRef.current = next; editor.update(() => writeContent(next, format, mathDelimiters)) },
      insertText: (text) => {
        editor.update(() => {
          const sel = $getSelection()
          if ($isRangeSelection(sel)) sel.insertText(text)
          else { const p = $createParagraphNode(); p.append($createTextNode(text)); $getRoot().append(p) }
        })
      },
      wrapSelection: (before, after) => {
        editor.update(() => { const sel = $getSelection(); if ($isRangeSelection(sel)) sel.insertText(`${before}${sel.getTextContent()}${after}`) })
      },
      replaceRange: (start, end, replacement = '') => {
        editor.update(() => {
          const cur = readPlainTextFromRoot(mathDelimiters)
          const s = Math.max(0, Math.min(start, cur.length)), e = Math.max(s, Math.min(end, cur.length))
          writeContent((cur.slice(0, s) + replacement + cur.slice(e)).replace(/\n{3,}/g, '\n\n').replace(/^\n+/, ''), format, mathDelimiters)
        })
      },
      insertTable: (rows = 3, columns = 3) => { editor.dispatchCommand(INSERT_TABLE_COMMAND, { rows: String(rows), columns: String(columns), includeHeaders: true }) },
      insertMath: (tex, display = false) => {
        let key = '', isNew = false
        editor.update(() => {
          const sel = $getSelection()
          const resolved = tex !== undefined ? tex : $isRangeSelection(sel) ? sel.getTextContent().trim() : ''
          isNew = !resolved
          const node = $createMathNode(resolved, display)
          key = node.getKey()
          if ($isRangeSelection(sel)) sel.insertNodes([node])
          else {
            const last = $getRoot().getLastChild()
            if ($isElementNode(last)) last.append(node)
            else { const p = $createParagraphNode(); p.append(node); $getRoot().append(p) }
          }
        })
        if (key) queueMicrotask(() => openMath(key, { caret: 'end', isNew }))
      },
      formatText: (fmt) => { editor.dispatchCommand(FORMAT_TEXT_COMMAND, fmt) },
      getSelectionRange: () => editor.getEditorState().read(() => getCursorOffsetInRoot(mathDelimiters)),
      getRootElement: () => editor.getRootElement(),
      getEditor: () => editor,
    }),
    [editor, format, lastEmittedRef, mathDelimiters, openMath],
  )

  return null
}

export function RichEditor({
  value,
  defaultValue,
  onChange,
  format = 'markdown',
  variant = 'well',
  placeholder,
  disabled = false,
  readOnly = false,
  autoFocus = false,
  enableTables = true,
  enableMarkdown = true,
  mathDelimiters = DEFAULT_MATH_DELIMITERS,
  highlights,
  onHighlightClick,
  onSelectionOffsetChange,
  onPasteImage,
  onKeyDown,
  onFocus,
  onBlur,
  extraNodes,
  children,
  editorRef,
  className,
  contentClassName,
  id,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'data-testid': dataTestId,
}: RichEditorProps) {
  const initialValue = value ?? defaultValue ?? ''
  const lastEmittedRef = useRef<string | null>(initialValue)
  const [activeMathKey, setActiveMathKey] = useState<string | null>(null)
  const [mathOpenOpts, setMathOpenOpts] = useState<MathOpenOptions>({})

  const openMath = useCallback((key: string, opts: MathOpenOptions = {}) => { setMathOpenOpts(opts); setActiveMathKey(key) }, [])
  const closeMath = useCallback((key: string) => { setActiveMathKey((cur) => (cur === key ? null : cur)) }, [])
  const mathCtx = useMemo(() => ({ activeKey: activeMathKey, openOpts: mathOpenOpts, openMath, closeMath, delimiters: mathDelimiters }), [activeMathKey, mathOpenOpts, openMath, closeMath, mathDelimiters])
  const markdownTransformers = useMemo(() => createPoeticMarkdownTransformers(mathDelimiters), [mathDelimiters])

  const initialConfig = useMemo(
    () => ({
      namespace: 'PoeticRichEditor',
      theme: POETIC_EDITOR_THEME,
      editable: !disabled && !readOnly,
      nodes: [...CORE_NODES, ...(extraNodes ?? [])],
      editorState: () => { if (initialValue) writeContent(initialValue, format, mathDelimiters) },
      onError: (err: Error) => console.error('[PoeticRichEditor]', err),
    }),
    [],
  )

  const handleChange = (state: EditorState) => {
    if (!onChange) return
    state.read(() => {
      const plain = readPlainTextFromRoot(mathDelimiters)
      const serialized = format === 'plain' ? plain : exportPoeticMarkdown(mathDelimiters)
      if (serialized === lastEmittedRef.current) return
      lastEmittedRef.current = serialized
      onChange(serialized, plain)
    })
  }

  const handlePaste = (e: ClipboardEvent<HTMLDivElement>) => {
    if (!onPasteImage || !e.clipboardData?.items) return
    for (const item of e.clipboardData.items) {
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile()
        if (file) { e.preventDefault(); onPasteImage(file); return }
      }
    }
  }

  const isCanvas = variant === 'canvas'

  return (
    <MathEditorContext.Provider value={mathCtx}>
      <LexicalComposer initialConfig={initialConfig}>
        <div
          className={cn(
            'poetic-editor relative w-full text-ink',
            !isCanvas && 'rounded-lg border border-border bg-well transition-[background-color,border-color,box-shadow] duration-150 focus-within:border-border-strong focus-within:bg-well-focus',
            (variant === 'mono' || variant === 'code') && 'font-mono text-[12.5px] leading-[1.55] tabular-nums',
            variant === 'code' && 'bg-surface-subtle tracking-[-0.01em]',
            disabled && 'cursor-not-allowed opacity-50',
            className,
          )}
          data-disabled={disabled || undefined}
          data-variant={variant}
          onKeyDown={onKeyDown}
          onPaste={handlePaste}
          onFocus={onFocus}
          onBlur={onBlur}
        >
          <RichTextPlugin
            contentEditable={
              <ContentEditable
                id={id}
                data-testid={dataTestId}
                aria-label={ariaLabel}
                aria-labelledby={ariaLabelledBy}
                aria-placeholder={placeholder ?? ''}
                placeholder={
                  placeholder ? (
                    <div className={cn('pointer-events-none absolute inset-x-0 top-0 select-none text-ink-subtle', isCanvas ? 'text-[15px] leading-[1.7]' : 'px-3.5 py-2.5 text-[13px] leading-relaxed')}>
                      {placeholder}
                    </div>
                  ) : () => null
                }
                className={cn('poetic-ed-content outline-none', isCanvas ? 'min-h-[240px] w-full text-[15px] leading-[1.7]' : 'min-h-[84px] w-full px-3.5 py-2.5 text-[13px] leading-relaxed', contentClassName)}
              />
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
          <HistoryPlugin />
          <ListPlugin />
          <CheckListPlugin />
          <LinkPlugin />
          <TabIndentationPlugin />
          {enableTables && <TablePlugin hasCellMerge={false} hasCellBackgroundColor={false} />}
          {enableMarkdown && format === 'markdown' && <MarkdownShortcutPlugin transformers={markdownTransformers} />}
          <MathPlugin enabled={!disabled && !readOnly} />
          <OnChangePlugin onChange={handleChange} ignoreSelectionChange />
          <HighlightsPlugin highlights={highlights} onHighlightClick={onHighlightClick} />
          <EditorControllerPlugin
            value={value}
            format={format}
            disabled={disabled}
            readOnly={readOnly}
            autoFocus={autoFocus}
            editorRef={editorRef}
            lastEmittedRef={lastEmittedRef}
            onSelectionOffsetChange={onSelectionOffsetChange}
            mathDelimiters={mathDelimiters}
            openMath={openMath}
          />
          {children}
        </div>
      </LexicalComposer>
    </MathEditorContext.Provider>
  )
}
