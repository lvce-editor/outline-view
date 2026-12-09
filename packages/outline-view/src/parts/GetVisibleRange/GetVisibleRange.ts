export interface VisibleRange {
  readonly maxIndex: number
  readonly minIndex: number
}

export const getVisibleRange = (itemCount: number, scrollTop: number, height: number, itemHeight: number): VisibleRange => {
  const minIndex = Math.min(Math.floor(scrollTop / itemHeight), itemCount)
  const visibleCount = Math.ceil(height / itemHeight) + 1
  const maxIndex = Math.min(minIndex + visibleCount, itemCount)
  return {
    maxIndex,
    minIndex,
  }
}
