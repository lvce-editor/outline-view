export const parseIndex = (value: unknown): number => {
  if (typeof value === 'number') {
    return Number.isSafeInteger(value) ? value : -1
  }
  if (typeof value !== 'string' || value === '') {
    return -1
  }
  const index = Number(value)
  return Number.isSafeInteger(index) ? index : -1
}
