import { expect, test } from '@jest/globals'
import { ExtensionManagementWorker } from '@lvce-editor/rpc-registry'
import { executeDocumentSymbolProvider } from '../src/parts/ExecuteDocumentSymbolProvider/ExecuteDocumentSymbolProvider.ts'

const document = { documentId: 3, languageId: 'typescript', text: 'let a', uri: 'file:///a.ts' }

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

const run = (): ReturnType<typeof executeDocumentSymbolProvider> => {
  return executeDocumentSymbolProvider(document, '/assets', 2, 'app')
}

test('returns success with the provider symbols', async () => {
  using extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => ({}),
    'Extensions.executeLanguageProvider': () => ({ found: true, result: ['a'] }),
  })
  expect(await run()).toStrictEqual({ symbols: ['a'], type: 'success' })
  expect(extensionRpc.invocations[0]).toStrictEqual([
    'Extensions.invokeForApplication',
    'app',
    'Extensions.activateByEvent',
    'onDocumentSymbol:typescript',
    '/assets',
    2,
  ])
})

test('returns not-found when the provider is missing', async () => {
  using _extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => undefined,
    'Extensions.executeLanguageProvider': () => ({ found: false }),
  })
  expect(await run()).toStrictEqual({ type: 'not-found' })
})

test('returns an activation error object as an error value', async () => {
  using _extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => ({ error: new Error('activation failed') }),
  })
  const result = await run()
  expect(result.type).toBe('error')
  expect(result).toMatchObject({ error: new Error('activation failed') })
})

test('normalizes string activation errors to an Error value', async () => {
  using _extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => ({ error: 'activation failed' }),
  })
  const result = await run()
  expect(result.type).toBe('error')
  expect(result).toMatchObject({ error: new Error('activation failed') })
})

test('normalizes non-string activation errors to the fallback message', async () => {
  using _extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => ({ error: { code: 1 } }),
  })
  const result = await run()
  expect(result).toMatchObject({ error: new Error('Failed to activate extensions'), type: 'error' })
})

test('returns an activation rejection as an error value without calling the provider', async () => {
  using extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => {
      throw new Error('rpc down')
    },
  })
  expect(await run()).toMatchObject({ error: new Error('rpc down'), type: 'error' })
  expect(extensionRpc.invocations).toHaveLength(1)
})

test('returns a provider rejection as an error value', async () => {
  using _extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => ({}),
    'Extensions.executeLanguageProvider': () => {
      throw new Error('No document symbol provider found for typescript')
    },
  })
  expect(await run()).toMatchObject({
    error: new Error('No document symbol provider found for typescript'),
    type: 'error',
  })
})

test('ignores falsy activation errors', async () => {
  using _extensionRpc = registerExtensions({
    'Extensions.activateByEvent': () => ({ error: '' }),
    'Extensions.executeLanguageProvider': () => ({ found: true, result: [] }),
  })
  expect(await run()).toStrictEqual({ symbols: [], type: 'success' })
})
