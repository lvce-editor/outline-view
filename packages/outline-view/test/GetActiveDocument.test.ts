import { expect, test } from '@jest/globals'
import { EditorWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import { getActiveDocument } from '../src/parts/GetActiveDocument/GetActiveDocument.ts'

const registerEditor = (uri: string): ReturnType<typeof EditorWorker.registerMockRpc> => {
  return EditorWorker.registerMockRpc({
    'Editor.getLanguageId': () => 'typescript',
    'Editor.getText': () => 'const a = 1\n',
    'Editor.getUri': () => uri,
  })
}

test('returns undefined when there is no active editor', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({
    'Application.execute': () => -1,
  })
  expect(await getActiveDocument('app')).toBeUndefined()
  expect(rendererRpc.invocations).toStrictEqual([['Application.execute', 'app', 'GetActiveEditor.getActiveEditorId']])
})

test('returns undefined when the active editor has no uri', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({
    'Application.execute': () => 3,
  })
  using editorRpc = registerEditor('')
  expect(await getActiveDocument('app')).toBeUndefined()
  expect(rendererRpc.invocations).toHaveLength(1)
  expect(editorRpc.invocations).toHaveLength(3)
})

test('returns the active document', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({
    'Application.execute': () => 4,
  })
  using editorRpc = registerEditor('file:///a.ts')
  expect(await getActiveDocument('app')).toStrictEqual({
    documentId: 4,
    languageId: 'typescript',
    text: 'const a = 1\n',
    uri: 'file:///a.ts',
  })
  expect(rendererRpc.invocations).toHaveLength(1)
  expect(editorRpc.invocations).toHaveLength(3)
})

test('returns undefined when a lookup fails', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({
    'Application.execute': () => {
      throw new Error('renderer unavailable')
    },
  })
  expect(await getActiveDocument('app')).toBeUndefined()
  expect(rendererRpc.invocations).toHaveLength(1)
})
