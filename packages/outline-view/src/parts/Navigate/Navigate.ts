import type { OutlineItem } from '../OutlineItem/OutlineItem.ts'
import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { ensureVisible } from '../EnsureVisible/EnsureVisible.ts'
import { revealIndex } from '../RevealIndex/RevealIndex.ts'
import { setExpanded, toggleIndex } from '../ToggleIndex/ToggleIndex.ts'

const focusIndex = (state: OutlineState, index: number): OutlineState => {
  const { items } = state
  if (items.length === 0) {
    return state
  }
  const newIndex = Math.min(Math.max(index, 0), items.length - 1)
  return ensureVisible({ ...state, focusedIndex: newIndex })
}

export const focusNext = (state: OutlineState): OutlineState => {
  const { focusedIndex } = state
  return focusIndex(state, focusedIndex + 1)
}

export const focusPrevious = (state: OutlineState): OutlineState => {
  const { focusedIndex, items } = state
  const previousIndex = focusedIndex === -1 ? items.length : focusedIndex
  return focusIndex(state, previousIndex - 1)
}

export const focusFirst = (state: OutlineState): OutlineState => {
  return focusIndex(state, 0)
}

export const focusLast = (state: OutlineState): OutlineState => {
  const { items } = state
  return focusIndex(state, items.length - 1)
}

const getParentIndex = (state: OutlineState, index: number): number => {
  const { items } = state
  const { depth } = items[index]
  for (let i = index - 1; i >= 0; i--) {
    if (items[i].depth < depth) {
      return i
    }
  }
  return -1
}

export const focusParentOrCollapse = (state: OutlineState): OutlineState => {
  const { focusedIndex, items } = state
  const item = items[focusedIndex] as OutlineItem | undefined
  if (!item) {
    return focusFirst(state)
  }
  if (item.expanded) {
    return ensureVisible(setExpanded(state, focusedIndex, false))
  }
  const parentIndex = getParentIndex(state, focusedIndex)
  if (parentIndex === -1) {
    return state
  }
  return focusIndex(state, parentIndex)
}

export const focusChildOrExpand = (state: OutlineState): OutlineState => {
  const { focusedIndex, items } = state
  const item = items[focusedIndex] as OutlineItem | undefined
  if (!item) {
    return focusFirst(state)
  }
  if (!item.hasChildren) {
    return state
  }
  if (!item.expanded) {
    return ensureVisible(setExpanded(state, focusedIndex, true))
  }
  return focusIndex(state, focusedIndex + 1)
}

export const toggleFocused = (state: OutlineState): OutlineState => {
  const { focusedIndex } = state
  return ensureVisible(toggleIndex(state, focusedIndex))
}

export const selectFocused = (state: OutlineState): Promise<OutlineState> => {
  const { focusedIndex } = state
  return revealIndex(state, focusedIndex)
}
