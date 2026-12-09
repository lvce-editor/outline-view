import type { OutlineState } from '../OutlineState/OutlineState.ts'

export const handleFocus = (state: OutlineState): OutlineState => {
  const { focusedIndex, hasFocus, items } = state
  if (hasFocus) {
    return state
  }
  return {
    ...state,
    focusedIndex: focusedIndex === -1 && items.length > 0 ? 0 : focusedIndex,
    hasFocus: true,
  }
}

export const handleBlur = (state: OutlineState): OutlineState => {
  const { hasFocus } = state
  if (!hasFocus) {
    return state
  }
  return { ...state, hasFocus: false }
}
