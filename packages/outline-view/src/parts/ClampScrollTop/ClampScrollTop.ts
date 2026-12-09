import type { OutlineState } from '../OutlineState/OutlineState.ts'

export const getMaxScrollTop = (state: Pick<OutlineState, 'height' | 'itemHeight' | 'items'>): number => {
  const { height, itemHeight, items } = state
  return Math.max(items.length * itemHeight - height, 0)
}

export const clampScrollTop = (state: Pick<OutlineState, 'height' | 'itemHeight' | 'items'>, scrollTop: number): number => {
  return Math.min(Math.max(scrollTop, 0), getMaxScrollTop(state))
}
