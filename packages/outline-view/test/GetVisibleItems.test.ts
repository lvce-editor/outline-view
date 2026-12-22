import { expect, test } from '@jest/globals'
import { getParentKeys } from '../src/parts/GetParentKeys/GetParentKeys.ts'
import { getVisibleItems } from '../src/parts/GetVisibleItems/GetVisibleItems.ts'
import { createTreeState } from '../test-fixtures/CreateState.ts'

test('flattens expanded symbols', () => {
  const { symbols } = createTreeState()
  const items = getVisibleItems(symbols, [])
  expect(items.map((item) => [item.name, item.depth, item.posInSet, item.setSize, item.expanded, item.hasChildren])).toStrictEqual([
    ['A', 0, 1, 3, true, true],
    ['a1', 1, 1, 2, false, false],
    ['a2', 1, 2, 2, false, false],
    ['B', 0, 2, 3, false, false],
    ['C', 0, 3, 3, true, true],
    ['c1', 1, 1, 1, false, false],
  ])
})

test('hides children of collapsed symbols', () => {
  const { symbols } = createTreeState()
  const items = getVisibleItems(symbols, getParentKeys(symbols))
  expect(items.map((item) => item.name)).toStrictEqual(['A', 'B', 'C'])
  expect(getParentKeys(symbols)).toStrictEqual(['/Class:A', '/Class:C'])
})
