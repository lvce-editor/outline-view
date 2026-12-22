import { expect, test } from '@jest/globals'
import { create } from '../src/parts/Create/Create.ts'
import { dispose } from '../src/parts/Dispose/Dispose.ts'
import * as OutlineStates from '../src/parts/OutlineStates/OutlineStates.ts'
import { setComponentState } from '../src/parts/SetComponentState/SetComponentState.ts'
import { createState, symbol } from '../test-fixtures/CreateState.ts'

test('applies visible items derived from symbols and collapsed keys', async () => {
  create(401, '', 0, 0, 100, 100, 1, '', 'app')
  const symbols = [symbol('A', 'Class', 0, [symbol('a1', 'Method', 1, [], '/Class:A')])]
  await setComponentState(401, createState({ collapsedKeys: [], symbols, uid: 401 }))
  expect(OutlineStates.get(401).newState.items.map((item) => item.name)).toStrictEqual(['A', 'a1'])
  await setComponentState(401, createState({ collapsedKeys: ['/Class:A'], symbols, uid: 401 }))
  expect(OutlineStates.get(401).newState.items.map((item) => item.name)).toStrictEqual(['A'])
  dispose(401)
})

test('rejects states that are not objects', async () => {
  create(402, '', 0, 0, 100, 100, 1, '', 'app')
  await expect(setComponentState(402, undefined as never)).rejects.toThrow(TypeError)
  await expect(setComponentState(402, [] as never)).rejects.toThrow(TypeError)
  dispose(402)
})

test('rejects states that change the uid', async () => {
  create(403, '', 0, 0, 100, 100, 1, '', 'app')
  await expect(setComponentState(403, { uid: 999 } as never)).rejects.toThrow('Outline state uid must remain 403')
  dispose(403)
})
