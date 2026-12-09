import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { getVisibleItems } from '../GetVisibleItems/GetVisibleItems.ts'

const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max)
}

export const updateItems = (state: OutlineState, collapsedKeys: readonly string[]): OutlineState => {
  const { focusedIndex, items: oldItems, symbols } = state
  const items = getVisibleItems(symbols, collapsedKeys)
  const focusedItem = oldItems.at(focusedIndex)
  let newFocusedIndex = focusedIndex === -1 || !focusedItem ? -1 : items.findIndex((item) => item.key === focusedItem.key)
  if (newFocusedIndex === -1 && focusedIndex !== -1 && items.length > 0) {
    newFocusedIndex = clamp(focusedIndex, 0, items.length - 1)
  }
  return {
    ...state,
    collapsedKeys,
    focusedIndex: newFocusedIndex,
    items,
  }
}
