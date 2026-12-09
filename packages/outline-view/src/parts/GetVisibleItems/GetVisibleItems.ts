import type { OutlineItem } from '../OutlineItem/OutlineItem.ts'
import type { OutlineSymbol } from '../OutlineSymbol/OutlineSymbol.ts'

// eslint-disable-next-line @typescript-eslint/prefer-readonly-parameter-types -- items is an output buffer and sets are not deeply readonly.
const addItems = (items: OutlineItem[], symbols: readonly OutlineSymbol[], collapsedKeys: ReadonlySet<string>, depth: number): void => {
  const setSize = symbols.length
  for (let i = 0; i < setSize; i++) {
    const { children, columnIndex, detail, key, kind, name, rowIndex } = symbols[i]
    const hasChildren = children.length > 0
    const expanded = hasChildren && !collapsedKeys.has(key)
    items.push({
      columnIndex,
      depth,
      detail,
      expanded,
      hasChildren,
      key,
      kind,
      name,
      posInSet: i + 1,
      rowIndex,
      setSize,
    })
    if (expanded) {
      addItems(items, children, collapsedKeys, depth + 1)
    }
  }
}

export const getVisibleItems = (symbols: readonly OutlineSymbol[], collapsedKeys: readonly string[]): readonly OutlineItem[] => {
  const items: OutlineItem[] = []
  addItems(items, symbols, new Set(collapsedKeys), 0)
  return items
}
