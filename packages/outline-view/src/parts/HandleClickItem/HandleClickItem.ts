import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { parseIndex } from '../ParseIndex/ParseIndex.ts'
import { revealIndex } from '../RevealIndex/RevealIndex.ts'
import { toggleIndex } from '../ToggleIndex/ToggleIndex.ts'

export const handleClickItem = (state: OutlineState, value: unknown): Promise<OutlineState> => {
  const { items } = state
  const index = parseIndex(value)
  if (index < 0 || index >= items.length) {
    return Promise.resolve(state)
  }
  return revealIndex({ ...state, focusedIndex: index }, index)
}

export const handleClickToggle = (state: OutlineState, value: unknown): OutlineState => {
  const index = parseIndex(value)
  return toggleIndex(state, index)
}
