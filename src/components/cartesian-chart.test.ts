import { expect, test } from 'bun:test'
import { niceScale } from './cartesian-chart'

test('count scales get whole ticks, even when every count is zero', () => {
  expect(niceScale([0, 0, 0]).ticks).toEqual([0, 1])
  expect(niceScale([0, 2, 7]).ticks).toEqual([0, 2, 4, 6, 8])
  expect(niceScale([8, 6, 10, 30]).ticks).toEqual([0, 10, 20, 30])
  expect(niceScale([0.2, 0.7]).ticks).toEqual([0, 0.2, 0.4, 0.6, 0.8])
})
