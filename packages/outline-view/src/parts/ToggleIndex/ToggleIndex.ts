import type { OutlineItem } from '../OutlineItem/OutlineItem.ts'
import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { getVisibleItems } from '../GetVisibleItems/GetVisibleItems.ts'

export const setExpanded = (state: OutlineState, index: number, expanded: boolean): OutlineState => {
  const { collapsedKeys, items, symbols } = state
  const item = items[index] as OutlineItem | undefined
  if (!item || !item.hasChildren || item.expanded === expanded) {
    return state
  }
  const newCollapsedKeys = expanded ? collapsedKeys.filter((key) => key !== item.key) : [...collapsedKeys, item.key]
  return {
    ...state,
    collapsedKeys: newCollapsedKeys,
    focusedIndex: index,
    items: getVisibleItems(symbols, newCollapsedKeys),
  }
}

export const toggleIndex = (state: OutlineState, index: number): OutlineState => {
  const { items } = state
  const item = items[index] as OutlineItem | undefined
  if (!item) {
    return state
  }
  return setExpanded(state, index, !item.expanded)
}
