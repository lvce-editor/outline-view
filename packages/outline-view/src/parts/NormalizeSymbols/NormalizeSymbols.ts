import type { OutlineSymbol } from '../OutlineSymbol/OutlineSymbol.ts'
import { getLineStarts } from '../GetLineStarts/GetLineStarts.ts'
import { getPosition } from '../GetPosition/GetPosition.ts'
import { getSymbolKind } from '../SymbolKind/SymbolKind.ts'

interface RawSymbol {
  readonly children?: unknown
  readonly detail?: unknown
  readonly kind?: unknown
  readonly name?: unknown
  readonly selectionStartOffset?: unknown
  readonly startOffset?: unknown
}

const isObject = (value: unknown): value is RawSymbol => {
  return typeof value === 'object' && value !== null
}

const isNumber = (value: unknown): value is number => {
  return typeof value === 'number' && Number.isFinite(value)
}

const getOffset = (symbol: RawSymbol): number | undefined => {
  if (isNumber(symbol.selectionStartOffset)) {
    return symbol.selectionStartOffset
  }
  if (isNumber(symbol.startOffset)) {
    return symbol.startOffset
  }
  return undefined
}

const compareOffsets = (a: { readonly offset: number }, b: { readonly offset: number }): number => {
  return a.offset - b.offset
}

const normalizeLevel = (symbols: unknown, lineStarts: readonly number[], parentKey: string): readonly OutlineSymbol[] => {
  if (!Array.isArray(symbols)) {
    return []
  }
  const valid: { readonly offset: number; readonly symbol: RawSymbol }[] = []
  for (const symbol of symbols) {
    if (!isObject(symbol) || typeof symbol.name !== 'string') {
      continue
    }
    const offset = getOffset(symbol)
    if (offset === undefined) {
      continue
    }
    valid.push({ offset, symbol })
  }
  valid.sort(compareOffsets)
  const seenKeys = new Map<string, number>()
  return valid.map(({ offset, symbol }) => {
    const kind = getSymbolKind(symbol.kind)
    const name = symbol.name as string
    const baseKey = `${parentKey}/${kind}:${name}`
    const count = seenKeys.get(baseKey) || 0
    seenKeys.set(baseKey, count + 1)
    const key = count === 0 ? baseKey : `${baseKey}#${count}`
    const { columnIndex, rowIndex } = getPosition(lineStarts, offset)
    return {
      children: normalizeLevel(symbol.children, lineStarts, key),
      columnIndex,
      detail: typeof symbol.detail === 'string' ? symbol.detail : '',
      key,
      kind,
      name,
      rowIndex,
    }
  })
}

export const normalizeSymbols = (symbols: unknown, text: string): readonly OutlineSymbol[] => {
  return normalizeLevel(symbols, getLineStarts(text), '')
}
