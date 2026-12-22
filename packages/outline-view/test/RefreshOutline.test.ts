import { expect, test } from '@jest/globals'
import { EditorWorker, ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import { handleActiveEditorChange, handleDiagnosticsChange } from '../src/parts/HandleActiveEditorChange/HandleActiveEditorChange.ts'
import { loadContent } from '../src/parts/LoadContent/LoadContent.ts'
import { refresh } from '../src/parts/Refresh/Refresh.ts'
import * as UiStrings from '../src/parts/UiStrings/UiStrings.ts'
import { createState } from '../test-fixtures/CreateState.ts'

const text = 'class A {\n  run() {}\n}\n'

const symbols = [
  {
    children: [{ endOffset: 20, kind: 'method', name: 'run', selectionEndOffset: 15, selectionStartOffset: 12, startOffset: 12 }],
    endOffset: 22,
    kind: 'class',
    name: 'A',
    selectionEndOffset: 7,
    selectionStartOffset: 6,
    startOffset: 0,
  },
]

const registerEditor = (): ReturnType<typeof EditorWorker.registerMockRpc> => {
  return EditorWorker.registerMockRpc({
    'Editor.getLanguageId': () => 'typescript',
    'Editor.getText': () => text,
    'Editor.getUri': () => 'file:///test.ts',
  })
}

// All outline lookups are application scoped, so mocks route through Application.execute.
const registerRenderer = (getEditorId: () => unknown): ReturnType<typeof RendererWorker.registerMockRpc> => {
  return RendererWorker.registerMockRpc({
    'Application.execute': (_applicationId: string, method: string) => {
      if (method !== 'GetActiveEditor.getActiveEditorId') {
        throw new Error(`Unexpected renderer method: ${method}`)
      }
      return getEditorId()
    },
  })
}

type ExtensionHandler = (...params: readonly unknown[]) => unknown

const registerExtensions = (handlers: {
  readonly [method: string]: ExtensionHandler | undefined
}): ReturnType<typeof ExtensionManagementWorker.registerMockRpc> => {
  return ExtensionManagementWorker.registerMockRpc({
    'Extensions.invokeForApplication': (_applicationId: string, method: string, ...params: readonly unknown[]) => {
      const handler = handlers[method]
      if (!handler) {
        throw new Error(`Unexpected extension method: ${method}`)
      }
      return handler(...params)
    },
  })
}

test('loadContent shows document symbols and restores collapsed state', async () => {
  using rendererRpc = registerRenderer(() => 7)
  using editorRpc = registerEditor()
  using extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => ({}),
    'Extensions.executeLanguageProvider': () => ({ found: true, result: symbols }),
  })
  const state = await loadContent(createState({ assetDir: '/assets', platform: 2 }), { collapsedKeys: ['/Class:A', 1] })
  expect(state.items.map((item) => item.name)).toStrictEqual(['A'])
  expect(state.collapsedKeys).toStrictEqual(['/Class:A'])
  expect(state).toMatchObject({ languageId: 'typescript', loaded: true, message: '', uri: 'file:///test.ts' })
  expect(rendererRpc.invocations).toStrictEqual([['Application.execute', 'app', 'GetActiveEditor.getActiveEditorId']])
  expect(editorRpc.invocations).toHaveLength(3)
  expect(extensionRpc.invocations).toStrictEqual([
    ['Extensions.invokeForApplication', 'app', 'Extensions.activateByEvent', 'onDocumentSymbol:typescript', '/assets', 2],
    [
      'Extensions.invokeForApplication',
      'app',
      'Extensions.executeLanguageProvider',
      'document symbol',
      'provideDocumentSymbols',
      { documentId: 7, languageId: 'typescript', text, uri: 'file:///test.ts' },
    ],
  ])
})

test('loadContent ignores invalid saved state', async () => {
  using _rendererRpc = registerRenderer(() => -1)
  const result1 = await loadContent(createState(), null)
  expect(result1.collapsedKeys).toStrictEqual([])
  const result2 = await loadContent(createState(), { collapsedKeys: 'x' })
  expect(result2.collapsedKeys).toStrictEqual([])
})

test('shows a message when no editor is open', async () => {
  using _rendererRpc = registerRenderer(() => -1)
  const state = await refresh(createState())
  expect(state).toMatchObject({ items: [], loaded: true, message: UiStrings.NoEditorOpen, uri: '' })
})

test('shows a message when the editor uri is empty or the editor fails', async () => {
  using _rendererRpc = registerRenderer(() => 1)
  using _editorRpc = EditorWorker.registerMockRpc({
    'Editor.getLanguageId': () => '',
    'Editor.getText': () => '',
    'Editor.getUri': () => '',
  })
  const result3 = await refresh(createState())
  expect(result3.message).toBe(UiStrings.NoEditorOpen)
})

test('shows a message when no provider is found', async () => {
  using _rendererRpc = registerRenderer(() => 7)
  using _editorRpc = registerEditor()
  using _extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => undefined,
    'Extensions.executeLanguageProvider': () => ({ found: false }),
  })
  const result4 = await refresh(createState())
  expect(result4.message).toBe(UiStrings.NoProviderFound)
})

test('shows a message when there are no symbols', async () => {
  using _rendererRpc = registerRenderer(() => 7)
  using _editorRpc = registerEditor()
  using _extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => ({}),
    'Extensions.executeLanguageProvider': () => ({ found: true, result: [] }),
  })
  const result5 = await refresh(createState())
  expect(result5.message).toBe(UiStrings.NoSymbolsFound)
})

test('shows provider errors', async () => {
  using _rendererRpc = registerRenderer(() => 7)
  using _editorRpc = registerEditor()
  using _extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => ({}),
    'Extensions.executeLanguageProvider': () => {
      throw new Error('provider failed')
    },
  })
  const result6 = await refresh(createState())
  expect(result6.message).toBe('provider failed')
})

test('treats missing provider errors as no provider', async () => {
  using _rendererRpc = registerRenderer(() => 7)
  using _editorRpc = registerEditor()
  using _extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => ({}),
    'Extensions.executeLanguageProvider': () => {
      throw new Error('No document symbol provider found for typescript')
    },
  })
  const result7 = await refresh(createState())
  expect(result7.message).toBe(UiStrings.NoProviderFound)
})

test('reports activation errors', async () => {
  using _rendererRpc = registerRenderer(() => 7)
  using _editorRpc = registerEditor()
  using _extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => ({ error: 'activation failed' }),
  })
  const result8 = await refresh(createState())
  expect(result8.message).toBe('activation failed')
})

test('reports non-string activation errors', async () => {
  using _rendererRpc = registerRenderer(() => 7)
  using _editorRpc = registerEditor()
  using _extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => ({ error: { code: 1 } }),
  })
  const result9 = await refresh(createState())
  expect(result9.message).toBe('Failed to activate extensions')
})

test('uses application scoped commands', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({ 'Application.execute': () => 7 })
  using _editorRpc = registerEditor()
  using extensionRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.invokeForApplication': (_applicationId: string, method: string) => {
      return method === 'Extensions.activateByEvent' ? {} : { found: true, result: symbols }
    },
  })
  const state = await refresh(createState({ applicationId: 'app' }))
  expect(state.items).toHaveLength(2)
  expect(rendererRpc.invocations).toStrictEqual([['Application.execute', 'app', 'GetActiveEditor.getActiveEditorId']])
  expect(extensionRpc.invocations[0].slice(0, 3)).toStrictEqual(['Extensions.invokeForApplication', 'app', 'Extensions.activateByEvent'])
})

test('refresh keeps focus and scroll for the same document', async () => {
  using _rendererRpc = registerRenderer(() => 7)
  using _editorRpc = registerEditor()
  using _extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => ({}),
    'Extensions.executeLanguageProvider': () => ({ found: true, result: symbols }),
  })
  const first = await refresh(createState())
  const second = await refresh({ ...first, focusedIndex: 1, scrollTop: 5 })
  expect(second.focusedIndex).toBe(1)
  expect(second.scrollTop).toBe(5)
  const other = await refresh({ ...first, focusedIndex: 1, scrollTop: 5, uri: 'file:///other.ts' })
  expect(other.focusedIndex).toBe(-1)
  expect(other.scrollTop).toBe(0)
})

test('ignores stale refresh results', async () => {
  const { promise, resolve } = Promise.withResolvers<number>()
  const results: (number | Promise<number>)[] = [promise, -1]
  using _rendererRpc = registerRenderer(() => results.shift())
  const state = createState({ uid: 55 })
  const firstPromise = refresh(state)
  const second = await refresh(state)
  resolve(-1)
  const first = await firstPromise
  expect(second.message).toBe(UiStrings.NoEditorOpen)
  expect(first).toBe(state)
})

test('handleActiveEditorChange refreshes', async () => {
  using _rendererRpc = registerRenderer(() => -1)
  const result10 = await handleActiveEditorChange(createState(), 'file:///x.ts')
  expect(result10.message).toBe(UiStrings.NoEditorOpen)
})

test('handleDiagnosticsChange only refreshes for the current document', async () => {
  using rendererRpc = registerRenderer(() => -1)
  const state = createState({ uri: 'file:///a.ts' })
  expect(await handleDiagnosticsChange(state, 'file:///b.ts')).toBe(state)
  expect(rendererRpc.invocations).toHaveLength(0)
  const result11 = await handleDiagnosticsChange(state, 'file:///a.ts')
  expect(result11.message).toBe(UiStrings.NoEditorOpen)
  const result12 = await handleDiagnosticsChange(state)
  expect(result12.message).toBe(UiStrings.NoEditorOpen)
})

// The workbench layout does not register a renderer application, so the id is missing at runtime.
const workbenchApplicationId = undefined as unknown as string

test('refresh shows document symbols in the workbench without an application id', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({ 'GetActiveEditor.getActiveEditorId': () => 7 })
  using editorRpc = registerEditor()
  using extensionRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': () => ({}),
    'Extensions.executeLanguageProvider': () => ({ found: true, result: symbols }),
  })
  const state = await refresh(createState({ applicationId: workbenchApplicationId, assetDir: '/assets', platform: 2 }))
  expect(state.items.map((item) => item.name)).toStrictEqual(['A', 'run'])
  expect(rendererRpc.invocations).toStrictEqual([['GetActiveEditor.getActiveEditorId']])
  expect(editorRpc.invocations.length).toBeGreaterThan(0)
  expect(extensionRpc.invocations).toStrictEqual([
    ['Extensions.activateByEvent', 'onDocumentSymbol:typescript', '/assets', 2],
    [
      'Extensions.executeLanguageProvider',
      'document symbol',
      'provideDocumentSymbols',
      { documentId: 7, languageId: 'typescript', text, uri: 'file:///test.ts' },
    ],
  ])
})
