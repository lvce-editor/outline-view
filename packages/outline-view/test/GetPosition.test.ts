import { expect, test } from '@jest/globals'
import { getLineStarts } from '../src/parts/GetLineStarts/GetLineStarts.ts'
import { getPosition } from '../src/parts/GetPosition/GetPosition.ts'

test('computes positions from offsets', () => {
  const lineStarts = getLineStarts('ab\nxyz\n\nf')
  expect(lineStarts).toStrictEqual([0, 3, 7, 8])
  expect(getPosition(lineStarts, 0)).toStrictEqual({ columnIndex: 0, rowIndex: 0 })
  expect(getPosition(lineStarts, 4)).toStrictEqual({ columnIndex: 1, rowIndex: 1 })
  expect(getPosition(lineStarts, 7)).toStrictEqual({ columnIndex: 0, rowIndex: 2 })
  expect(getPosition(lineStarts, 8)).toStrictEqual({ columnIndex: 0, rowIndex: 3 })
  expect(getPosition(lineStarts, 100)).toStrictEqual({ columnIndex: 92, rowIndex: 3 })
})
