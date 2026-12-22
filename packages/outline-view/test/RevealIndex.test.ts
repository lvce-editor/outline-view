import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import { handleClickItem } from '../src/parts/HandleClickItem/HandleClickItem.ts'
import * as Navigate from '../src/parts/Navigate/Navigate.ts'
import { parseIndex } from '../src/parts/ParseIndex/ParseIndex.ts'
import { revealIndex } from '../src/parts/RevealIndex/RevealIndex.ts'
import { createState, createTreeState } from '../test-fixtures/CreateState.ts'

test('clicking an item reveals the symbol without focusing the editor', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({ 'Application.execute': () => {} })
  const state = await handleClickItem(createTreeState(), '3')
  expect(state.focusedIndex).toBe(3)
  expect(rendererRpc.invocations).toStrictEqual([
    [
      'Application.execute',
      'app',
      'Main.openUri',
      { initialCursorPosition: { columnIndex: 0, rowIndex: 4 }, shouldFocus: false, uri: 'file:///test.ts' },
    ],
  ])
})

test('clicking an invalid index does nothing', async () => {
  const state = createTreeState()
  expect(await handleClickItem(state, '99')).toBe(state)
  expect(await handleClickItem(state, undefined)).toBe(state)
})

test('selectFocused reveals the focused symbol in an application', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({ 'Application.execute': () => {} })
  await Navigate.selectFocused(createTreeState({ applicationId: 'app', focusedIndex: 1 }))
  expect(rendererRpc.invocations).toStrictEqual([
    [
      'Application.execute',
      'app',
      'Main.openUri',
      { initialCursorPosition: { columnIndex: 0, rowIndex: 1 }, shouldFocus: false, uri: 'file:///test.ts' },
    ],
  ])
})

test('revealIndex without uri or item does nothing', async () => {
  const state = createState()
  expect(await revealIndex(state, 0)).toBe(state)
})

test('parseIndex', () => {
  expect(parseIndex(2)).toBe(2)
  expect(parseIndex(1.5)).toBe(-1)
  expect(parseIndex('4')).toBe(4)
  expect(parseIndex('')).toBe(-1)
  expect(parseIndex('x')).toBe(-1)
  expect(parseIndex(null)).toBe(-1)
})

test('selectFocused reveals the focused symbol in the workbench without an application id', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({ 'Main.openUri': () => {} })
  // The workbench layout does not register a renderer application, so the id is missing at runtime.
  const applicationId = undefined as unknown as string
  await Navigate.selectFocused(createTreeState({ applicationId, focusedIndex: 1 }))
  expect(rendererRpc.invocations).toStrictEqual([
    ['Main.openUri', { initialCursorPosition: { columnIndex: 0, rowIndex: 1 }, shouldFocus: false, uri: 'file:///test.ts' }],
  ])
})
