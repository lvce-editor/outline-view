import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { clampScrollTop } from '../ClampScrollTop/ClampScrollTop.ts'

const DeltaModeLine = 1
const DeltaModePage = 2

const getPixelDelta = (deltaMode: number, deltaY: number, itemHeight: number, height: number): number => {
  if (deltaMode === DeltaModeLine) {
    return deltaY * itemHeight
  }
  if (deltaMode === DeltaModePage) {
    return deltaY * height
  }
  return deltaY
}

export const handleWheel = (state: OutlineState, deltaMode: number, deltaY: number): OutlineState => {
  const { height, itemHeight, scrollTop } = state
  const delta = getPixelDelta(deltaMode, deltaY, itemHeight, height)
  const newScrollTop = clampScrollTop(state, scrollTop + delta)
  if (newScrollTop === scrollTop) {
    return state
  }
  return { ...state, scrollTop: newScrollTop }
}
