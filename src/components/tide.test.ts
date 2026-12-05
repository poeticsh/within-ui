import { expect, test } from 'bun:test'
import { shorelineCells } from './tide'

test('shoreline pixels are solid at the ink edge and thin out towards paper', () => {
  const columns = 12
  const rows = 8
  const cells = shorelineCells(columns, rows)
  const inColumn = (x: number) => cells.filter(([cx]) => cx === x).length
  expect(inColumn(0)).toBe(rows) // first column is all ink
  expect(inColumn(columns - 1)).toBeLessThan(rows / 4)
  expect(inColumn(columns / 2)).toBeLessThan(inColumn(1))
  expect(cells.every(([x, y]) => x >= 0 && x < columns && y >= 0 && y < rows)).toBe(true)
})
