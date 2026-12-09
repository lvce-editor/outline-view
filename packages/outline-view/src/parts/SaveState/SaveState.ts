import type { OutlineState } from '../OutlineState/OutlineState.ts'
import type { SavedState } from '../SavedState/SavedState.ts'

export const saveState = (state: OutlineState): SavedState => {
  const { collapsedKeys } = state
  return {
    collapsedKeys,
  }
}
