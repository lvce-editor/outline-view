import { expect, test } from '@jest/globals'
import { getVisibleItems } from '../src/parts/GetVisibleItems/GetVisibleItems.ts'
import { updateItems } from '../src/parts/UpdateItems/UpdateItems.ts'
import { createState, symbol } from '../test-fixtures/CreateState.ts'

const parent = symbol('A', 'Class', 0, [symbol('a1', 'Method', 1, [], '/Class:A'), symbol('a2', 'Method', 2, [], '/Class:A')])
const sibling = symbol('B', 'Function', 3)
const symbols = [parent, sibling]

test('keeps focus on the same item when collapsing its parent', () => {
  const items = getVisibleItems(symbols, [])
  const state = createState({ focusedIndex: 2, items, symbols })
  const result = updateItems(state, [])
  expect(result.collapsedKeys).toStrictEqual([])
  expect(result.focusedIndex).toBe(2)
  expect(result.items).toHaveLength(4)
})

test('moves focus to the item with the same key after collapsing', () => {
  const items = getVisibleItems(symbols, [])
  const state = createState({ focusedIndex: 3, items, symbols })
  const result = updateItems(state, ['/Class:A'])
  expect(result.items.map((item) => item.name)).toStrictEqual(['A', 'B'])
  expect(result.focusedIndex).toBe(1)
})

test('clamps focus when the focused item no longer exists', () => {
  const state = createState({ focusedIndex: 3, items: [], symbols })
  const result = updateItems(state, ['/Class:A'])
  expect(result.focusedIndex).toBe(1)
})

test('clears focus when there is no previously focused item', () => {
  const state = createState({ focusedIndex: 5, items: [], symbols: [] })
  expect(updateItems(state, []).focusedIndex).toBe(-1)
})

test('keeps no focus when nothing is focused', () => {
  const items = getVisibleItems(symbols, [])
  const state = createState({ focusedIndex: -1, items, symbols })
  expect(updateItems(state, ['/Class:A']).focusedIndex).toBe(-1)
})
