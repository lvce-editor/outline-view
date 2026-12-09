import type { OutlineState } from '../OutlineState/OutlineState.ts'

export const ensureVisible = (state: OutlineState): OutlineState => {
  const { focusedIndex, height, itemHeight, scrollTop } = state
  if (focusedIndex < 0) {
    return state
  }
  const top = focusedIndex * itemHeight
  if (top < scrollTop) {
    return { ...state, scrollTop: top }
  }
  const bottom = top + itemHeight
  if (bottom > scrollTop + height) {
    return { ...state, scrollTop: Math.max(bottom - height, 0) }
  }
  return state
}
