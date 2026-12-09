import type { OutlineState } from '../src/parts/OutlineState/OutlineState.ts'
import type { OutlineSymbol } from '../src/parts/OutlineSymbol/OutlineSymbol.ts'
import { getVisibleItems } from '../src/parts/GetVisibleItems/GetVisibleItems.ts'

export const createState = (overrides: Partial<OutlineState> = {}): OutlineState => {
  const state: OutlineState = {
    applicationId: 'app',
    assetDir: '',
    collapsedKeys: [],
    domRendered: false,
    focusedIndex: -1,
    hasFocus: false,
    height: 220,
    itemHeight: 22,
    items: [],
    languageId: '',
    loaded: false,
    message: '',
    platform: 2,
    scrollTop: 0,
    symbols: [],
    uid: 1,
    uri: '',
    width: 300,
    x: 0,
    y: 0,
    ...overrides,
  }
  return state
}

export const symbol = (name: string, kind: string, rowIndex: number, children: readonly OutlineSymbol[] = [], parentKey = ''): OutlineSymbol => {
  return {
    children,
    columnIndex: 0,
    detail: '',
    key: `${parentKey}/${kind}:${name}`,
    kind,
    name,
    rowIndex,
  }
}

export const createTreeState = (overrides: Partial<OutlineState> = {}): OutlineState => {
  const symbols: readonly OutlineSymbol[] = [
    symbol('A', 'Class', 0, [symbol('a1', 'Method', 1, [], '/Class:A'), symbol('a2', 'Method', 2, [], '/Class:A')]),
    symbol('B', 'Function', 4),
    symbol('C', 'Class', 6, [symbol('c1', 'Property', 7, [], '/Class:C')]),
  ]
  const collapsedKeys = overrides.collapsedKeys || []
  return createState({
    items: getVisibleItems(symbols, collapsedKeys),
    loaded: true,
    symbols,
    uri: 'file:///test.ts',
    ...overrides,
  })
}
