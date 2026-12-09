import type { OutlineState } from '../OutlineState/OutlineState.ts'

export interface Dimensions {
  readonly height?: number
  readonly width?: number
  readonly x?: number
  readonly y?: number
}

export const resize = (state: OutlineState, dimensions: Dimensions): OutlineState => {
  return {
    ...state,
    ...dimensions,
  }
}
