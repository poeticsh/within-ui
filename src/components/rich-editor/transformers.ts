'use client'

import {
  $convertFromMarkdownString,
  $convertToMarkdownString,
  CHECK_LIST,
  ELEMENT_TRANSFORMERS,
  type MultilineElementTransformer,
  TEXT_FORMAT_TRANSFORMERS,
  TEXT_MATCH_TRANSFORMERS,
  type Transformer,
} from '@lexical/markdown'
import {
  $createTableCellNode,
  $createTableNode,
  $createTableRowNode,
  $isTableCellNode,
  $isTableNode,
  $isTableRowNode,
  TableCellHeaderStates,
  TableCellNode,
  TableNode,
  TableRowNode,
} from '@lexical/table'
import { $createParagraphNode, $createTextNode } from 'lexical'
import { createMathTransformers, DEFAULT_MATH_DELIMITERS, type MathDelimiters } from './math-node'

const TABLE_ROW_RE = /^\|(.+)\|\s*$/
const TABLE_SEP_RE = /^\|(\s*:?-{2,}:?\s*\|)+\s*$/

function splitTableCells(line: string): string[] {
  const inner = line.trim().replace(/^\|/, '').replace(/\|$/, '')
  const cells: string[] = []
  let buf = ''
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i]!
    if (ch === '\\' && inner[i + 1] === '|') {
      buf += '|'
      i++
      continue
    }
    if (ch === '|') {
      cells.push(buf.trim())
      buf = ''
      continue
    }
    buf += ch
  }
  cells.push(buf.trim())
  return cells
}

export const TABLE_TRANSFORMER: MultilineElementTransformer = {
  dependencies: [TableNode, TableRowNode, TableCellNode],
  export: (node) => {
    if (!$isTableNode(node)) return null
    const rows: string[][] = []
    for (const row of node.getChildren()) {
      if (!$isTableRowNode(row)) continue
      const cells: string[] = []
      for (const cell of row.getChildren()) {
        if (!$isTableCellNode(cell)) continue
        cells.push(cell.getTextContent().replace(/\r?\n/g, ' ').replace(/\|/g, '\\|').trim())
      }
      if (cells.length) rows.push(cells)
    }
    if (!rows.length) return null
    const colCount = Math.max(...rows.map((r) => r.length))
    const pad = (r: string[]) => Array.from({ length: colCount }, (_, i) => r[i] ?? '')
    const lines = [
      `| ${pad(rows[0]!).join(' | ')} |`,
      `| ${Array.from({ length: colCount }, () => '---').join(' | ')} |`,
      ...rows.slice(1).map((r) => `| ${pad(r).join(' | ')} |`),
    ]
    return lines.join('\n')
  },
  regExpStart: TABLE_ROW_RE,
  regExpEnd: {
    optional: true,
    regExp: /^(?!\|.+\|\s*$)/,
  },
  replace: (rootNode, _children, startMatch, endMatch, linesInBetween) => {
    const startLine = startMatch[0] ?? ''
    const endLine = endMatch?.[0]
    const rawLines = [startLine, ...(linesInBetween ?? []), ...(endLine && TABLE_ROW_RE.test(endLine) ? [endLine] : [])]
      .map((l) => l.trim())
      .filter((l) => TABLE_ROW_RE.test(l))
    if (rawLines.length < 2 || !TABLE_SEP_RE.test(rawLines[1]!)) return false

    const headerCells = splitTableCells(rawLines[0]!)
    const bodyRows = rawLines.slice(2).map(splitTableCells)
    const colCount = Math.max(headerCells.length, ...bodyRows.map((r) => r.length))
    const table = $createTableNode()

    const appendRow = (cells: string[], header: boolean) => {
      const row = $createTableRowNode()
      for (let i = 0; i < colCount; i++) {
        const cell = $createTableCellNode(header ? TableCellHeaderStates.ROW : TableCellHeaderStates.NO_STATUS)
        const p = $createParagraphNode()
        p.append($createTextNode(cells[i] ?? ''))
        cell.append(p)
        row.append(cell)
      }
      table.append(row)
    }

    appendRow(headerCells, true)
    for (const r of bodyRows) appendRow(r, false)
    rootNode.append(table)
    return true
  },
  type: 'multiline-element',
}

export function createPoeticMarkdownTransformers(
  delimiters: MathDelimiters = DEFAULT_MATH_DELIMITERS,
): Transformer[] {
  return [
    TABLE_TRANSFORMER,
    CHECK_LIST,
    ...ELEMENT_TRANSFORMERS,
    ...createMathTransformers(delimiters),
    ...TEXT_FORMAT_TRANSFORMERS,
    ...TEXT_MATCH_TRANSFORMERS,
  ]
}

export const POETIC_MARKDOWN_TRANSFORMERS: Transformer[] = createPoeticMarkdownTransformers(DEFAULT_MATH_DELIMITERS)

export function exportPoeticMarkdown(delimiters: MathDelimiters = DEFAULT_MATH_DELIMITERS): string {
  const transformers =
    delimiters === DEFAULT_MATH_DELIMITERS
      ? POETIC_MARKDOWN_TRANSFORMERS
      : createPoeticMarkdownTransformers(delimiters)
  return $convertToMarkdownString(transformers)
}

export function importPoeticMarkdown(markdown: string, delimiters: MathDelimiters = DEFAULT_MATH_DELIMITERS): void {
  const transformers =
    delimiters === DEFAULT_MATH_DELIMITERS
      ? POETIC_MARKDOWN_TRANSFORMERS
      : createPoeticMarkdownTransformers(delimiters)
  $convertFromMarkdownString(markdown, transformers)
}
