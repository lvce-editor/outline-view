import { expect, test } from '@jest/globals'
import { getVisibleItems } from '../src/parts/GetVisibleItems/GetVisibleItems.ts'
import { handleWheel } from '../src/parts/HandleWheel/HandleWheel.ts'
import { resize } from '../src/parts/Resize/Resize.ts'
import { createState, symbol } from '../test-fixtures/CreateState.ts'

const symbols = Array.from({ length: 20 }, (_, index) => symbol(`item${index}`, 'Variable', index))
const state = createState({ height: 110, items: getVisibleItems(symbols, []), symbols })

test('scrolls by pixels and clamps', () => {
  expect(handleWheel(state, 0, 30).scrollTop).toBe(30)
  expect(handleWheel(state, 0, 10_000).scrollTop).toBe(20 * 22 - 110)
  expect(handleWheel(state, 0, -10)).toBe(state)
})

test('scrolls by lines and pages', () => {
  expect(handleWheel(state, 1, 2).scrollTop).toBe(44)
  expect(handleWheel(state, 2, 1).scrollTop).toBe(110)
})

test('resize updates dimensions', () => {
  expect(resize(state, { height: 50, width: 20, x: 1, y: 2 })).toMatchObject({ height: 50, width: 20, x: 1, y: 2 })
})
