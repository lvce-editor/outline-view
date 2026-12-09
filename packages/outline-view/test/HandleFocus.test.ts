import { expect, test } from '@jest/globals'
import { getVisibleItems } from '../src/parts/GetVisibleItems/GetVisibleItems.ts'
import { handleBlur, handleFocus } from '../src/parts/HandleFocus/HandleFocus.ts'
import { createState, symbol } from '../test-fixtures/CreateState.ts'

const symbols = [symbol('A', 'Variable', 0), symbol('B', 'Variable', 1)]
const items = getVisibleItems(symbols, [])

test('focus selects the first item when none is focused', () => {
  const state = createState({ focusedIndex: -1, items, symbols })
  expect(handleFocus(state)).toMatchObject({ focusedIndex: 0, hasFocus: true })
})

test('focus keeps the focused index when there are no items', () => {
  const state = createState({ focusedIndex: -1, items: [], symbols: [] })
  expect(handleFocus(state)).toMatchObject({ focusedIndex: -1, hasFocus: true })
})

test('focus keeps an existing focused index', () => {
  const state = createState({ focusedIndex: 1, items, symbols })
  expect(handleFocus(state)).toMatchObject({ focusedIndex: 1, hasFocus: true })
})

test('focus is a no-op when already focused', () => {
  const state = createState({ focusedIndex: -1, hasFocus: true, items, symbols })
  expect(handleFocus(state)).toBe(state)
})

test('blur clears focus', () => {
  const state = createState({ hasFocus: true })
  expect(handleBlur(state)).toMatchObject({ hasFocus: false })
})

test('blur is a no-op when not focused', () => {
  const state = createState({ hasFocus: false })
  expect(handleBlur(state)).toBe(state)
})
