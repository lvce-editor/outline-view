import { expect, test } from '@jest/globals'
import { collapseAll, expandAll } from '../src/parts/CollapseAll/CollapseAll.ts'
import { handleClickToggle } from '../src/parts/HandleClickItem/HandleClickItem.ts'
import { handleBlur, handleFocus } from '../src/parts/HandleFocus/HandleFocus.ts'
import * as Navigate from '../src/parts/Navigate/Navigate.ts'
import { createState, createTreeState } from '../test-fixtures/CreateState.ts'

test('focusNext and focusPrevious move through items', () => {
  let state = createTreeState()
  state = Navigate.focusNext(state)
  expect(state.focusedIndex).toBe(0)
  state = Navigate.focusNext(state)
  expect(state.focusedIndex).toBe(1)
  state = Navigate.focusPrevious(state)
  expect(state.focusedIndex).toBe(0)
  state = Navigate.focusPrevious(state)
  expect(state.focusedIndex).toBe(0)
})

test('focusPrevious without focus focuses the last item', () => {
  const state = Navigate.focusPrevious(createTreeState())
  expect(state.focusedIndex).toBe(5)
})

test('focusFirst and focusLast', () => {
  const state = createTreeState({ focusedIndex: 2 })
  expect(Navigate.focusFirst(state).focusedIndex).toBe(0)
  expect(Navigate.focusLast(state).focusedIndex).toBe(5)
})

test('navigation is a no-op without items', () => {
  const state = createState()
  expect(Navigate.focusNext(state)).toBe(state)
  expect(Navigate.focusParentOrCollapse(state)).toBe(state)
  expect(Navigate.focusChildOrExpand(state)).toBe(state)
})

test('focusParentOrCollapse collapses an expanded item', () => {
  const state = Navigate.focusParentOrCollapse(createTreeState({ focusedIndex: 0 }))
  expect(state.items.map((item) => item.name)).toStrictEqual(['A', 'B', 'C', 'c1'])
  expect(state.collapsedKeys).toStrictEqual(['/Class:A'])
  expect(state.focusedIndex).toBe(0)
})

test('focusParentOrCollapse focuses the parent of a leaf', () => {
  expect(Navigate.focusParentOrCollapse(createTreeState({ focusedIndex: 2 })).focusedIndex).toBe(0)
})

test('focusParentOrCollapse on a top level leaf does nothing', () => {
  const state = createTreeState({ focusedIndex: 3 })
  expect(Navigate.focusParentOrCollapse(state)).toBe(state)
})

test('focusParentOrCollapse without focus focuses first item', () => {
  expect(Navigate.focusParentOrCollapse(createTreeState()).focusedIndex).toBe(0)
})

test('focusChildOrExpand expands then moves to first child', () => {
  let state = createTreeState({ collapsedKeys: ['/Class:A'], focusedIndex: 0 })
  state = Navigate.focusChildOrExpand(state)
  expect(state.items.map((item) => item.name)).toStrictEqual(['A', 'a1', 'a2', 'B', 'C', 'c1'])
  expect(state.focusedIndex).toBe(0)
  state = Navigate.focusChildOrExpand(state)
  expect(state.focusedIndex).toBe(1)
  expect(Navigate.focusChildOrExpand(state)).toBe(state)
})

test('focusChildOrExpand without focus focuses first item', () => {
  expect(Navigate.focusChildOrExpand(createTreeState()).focusedIndex).toBe(0)
})

test('toggleFocused toggles the focused item', () => {
  const state = Navigate.toggleFocused(createTreeState({ focusedIndex: 4 }))
  expect(state.collapsedKeys).toStrictEqual(['/Class:C'])
  expect(Navigate.toggleFocused(state).collapsedKeys).toStrictEqual([])
})

test('handleClickToggle toggles by index', () => {
  const state = handleClickToggle(createTreeState(), '0')
  expect(state.collapsedKeys).toStrictEqual(['/Class:A'])
  expect(state.focusedIndex).toBe(0)
  expect(handleClickToggle(state, 'abc')).toBe(state)
  expect(handleClickToggle(state, '1')).toBe(state)
})

test('collapseAll and expandAll keep focus on the same symbol', () => {
  const collapsed = collapseAll(createTreeState({ focusedIndex: 4 }))
  expect(collapsed.items.map((item) => item.name)).toStrictEqual(['A', 'B', 'C'])
  expect(collapsed.focusedIndex).toBe(2)
  const expanded = expandAll(collapsed)
  expect(expanded.items).toHaveLength(6)
  expect(expanded.focusedIndex).toBe(4)
})

test('collapseAll clamps focus when the focused child is hidden', () => {
  const collapsed = collapseAll(createTreeState({ focusedIndex: 5 }))
  expect(collapsed.focusedIndex).toBe(2)
})

test('keyboard navigation scrolls the focused item into view', () => {
  let state = createTreeState({ height: 44 })
  state = Navigate.focusLast(state)
  expect(state.scrollTop).toBe(5 * 22 + 22 - 44)
  state = Navigate.focusFirst(state)
  expect(state.scrollTop).toBe(0)
})

test('handleFocus focuses the first item and handleBlur clears focus', () => {
  const focused = handleFocus(createTreeState())
  expect(focused.hasFocus).toBe(true)
  expect(focused.focusedIndex).toBe(0)
  expect(handleFocus(focused)).toBe(focused)
  const blurred = handleBlur(focused)
  expect(blurred.hasFocus).toBe(false)
  expect(handleBlur(blurred)).toBe(blurred)
})
