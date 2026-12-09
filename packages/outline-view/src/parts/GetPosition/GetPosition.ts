export interface Position {
  readonly columnIndex: number
  readonly rowIndex: number
}

export const getPosition = (lineStarts: readonly number[], offset: number): Position => {
  let low = 0
  let high = lineStarts.length - 1
  while (low < high) {
    const middle = Math.ceil((low + high) / 2)
    if (lineStarts[middle] <= offset) {
      low = middle
    } else {
      high = middle - 1
    }
  }
  return {
    columnIndex: Math.max(offset - lineStarts[low], 0),
    rowIndex: low,
  }
}
