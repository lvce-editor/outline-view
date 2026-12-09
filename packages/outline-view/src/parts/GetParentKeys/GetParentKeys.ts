import type { OutlineSymbol } from '../OutlineSymbol/OutlineSymbol.ts'

export const getParentKeys = (symbols: readonly OutlineSymbol[]): readonly string[] => {
  const keys: string[] = []
  const visit = (level: readonly OutlineSymbol[]): void => {
    for (const symbol of level) {
      const { children, key } = symbol
      if (children.length === 0) {
        continue
      }
      keys.push(key)
      visit(children)
    }
  }
  visit(symbols)
  return keys
}
