import { expect, test } from '@jest/globals'
import { ensureVisible } from '../src/parts/EnsureVisible/EnsureVisible.ts'
import { createState } from '../test-fixtures/CreateState.ts'

test('keeps scroll position when nothing is focused', () => {
  const state = createState({ focusedIndex: -1, height: 44, itemHeight: 22, scrollTop: 100 })
  expect(ensureVisible(state)).toBe(state)
})

test('scrolls up to reveal an item above the viewport', () => {
  const state = createState({ focusedIndex: 1, height: 44, itemHeight: 22, scrollTop: 50 })
  expect(ensureVisible(state).scrollTop).toBe(22)
})

test('scrolls down to reveal an item below the viewport', () => {
  const state = createState({ focusedIndex: 10, height: 44, itemHeight: 22, scrollTop: 0 })
  expect(ensureVisible(state).scrollTop).toBe(10 * 22 + 22 - 44)
})

test('clamps scroll position at zero when revealing the first item', () => {
  const state = createState({ focusedIndex: 0, height: 200, itemHeight: 22, scrollTop: 0 })
  expect(ensureVisible(state)).toBe(state)
})

test('keeps scroll position when the focused item is already visible', () => {
  const state = createState({ focusedIndex: 2, height: 110, itemHeight: 22, scrollTop: 0 })
  expect(ensureVisible(state)).toBe(state)
})
