import { expect, test } from '@jest/globals'
import { normalizeSymbols } from '../src/parts/NormalizeSymbols/NormalizeSymbols.ts'

const text = 'class A {\n  run() {}\n  run() {}\n}\nconst b = 1\n'

test('normalizes nested symbols and sorts by position', () => {
  const symbols = normalizeSymbols(
    [
      { endOffset: 44, kind: 'const', name: 'b', selectionEndOffset: 41, selectionStartOffset: 40, startOffset: 34 },
      {
        children: [
          { endOffset: 20, kind: 'method', name: 'run', selectionEndOffset: 15, selectionStartOffset: 12, startOffset: 12 },
          { endOffset: 31, kind: 'method', name: 'run', startOffset: 23 },
        ],
        detail: 'detail',
        endOffset: 33,
        kind: 'class',
        name: 'A',
        selectionEndOffset: 7,
        selectionStartOffset: 6,
        startOffset: 0,
      },
    ],
    text,
  )
  expect(symbols).toStrictEqual([
    {
      children: [
        { children: [], columnIndex: 2, detail: '', key: '/Class:A/Method:run', kind: 'Method', name: 'run', rowIndex: 1 },
        { children: [], columnIndex: 2, detail: '', key: '/Class:A/Method:run#1', kind: 'Method', name: 'run', rowIndex: 2 },
      ],
      columnIndex: 6,
      detail: 'detail',
      key: '/Class:A',
      kind: 'Class',
      name: 'A',
      rowIndex: 0,
    },
    { children: [], columnIndex: 6, detail: '', key: '/Constant:b', kind: 'Constant', name: 'b', rowIndex: 4 },
  ])
})

test('ignores invalid symbols', () => {
  expect(normalizeSymbols(undefined, '')).toStrictEqual([])
  expect(normalizeSymbols([null, 1, { name: 1 }, { name: 'x' }, { name: 'y', startOffset: NaN }], '')).toStrictEqual([])
})
