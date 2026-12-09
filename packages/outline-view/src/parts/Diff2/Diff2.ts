import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { clampScrollTop } from '../ClampScrollTop/ClampScrollTop.ts'
import * as DiffType from '../DiffType/DiffType.ts'
import * as OutlineStates from '../OutlineStates/OutlineStates.ts'

const normalizeScroll = (state: OutlineState): OutlineState => {
  const { scrollTop } = state
  const newScrollTop = clampScrollTop(state, scrollTop)
  if (newScrollTop === scrollTop) {
    return state
  }
  return { ...state, scrollTop: newScrollTop }
}

export const diff2 = (uid: number): readonly number[] => {
  const { newState, oldState } = OutlineStates.get(uid)
  const updatedState = normalizeScroll(newState)
  if (updatedState !== newState) {
    OutlineStates.set(uid, oldState, updatedState)
  }
  const diffTypes = [oldState.domRendered ? DiffType.RenderIncremental : DiffType.RenderDom]
  if (oldState.hasFocus !== updatedState.hasFocus) {
    diffTypes.push(DiffType.RenderFocusContext)
  }
  if (!oldState.domRendered || oldState.width !== updatedState.width || oldState.height !== updatedState.height) {
    diffTypes.push(DiffType.RenderCss)
  }
  return diffTypes
}
