import type { ActiveDocument } from '../GetActiveDocument/GetActiveDocument.ts'
import * as ExtensionManagementWorker from '../ExtensionManagementWorker/ExtensionManagementWorker.ts'

export type DocumentSymbolProviderResult =
  | {
      readonly type: 'error'
      readonly error: unknown
    }
  | {
      readonly type: 'not-found'
    }
  | {
      readonly type: 'success'
      readonly symbols: unknown
    }

type Settled<T> =
  | {
      readonly type: 'fulfilled'
      readonly value: T
    }
  | {
      readonly type: 'rejected'
      readonly error: unknown
    }

interface ActivationResult {
  readonly error?: unknown
}

interface LanguageProviderResult {
  readonly found?: boolean
  readonly result?: unknown
}

// Converts an RPC rejection into a value so callers branch on results instead of catching.
const settle = async <T>(run: () => Promise<T>): Promise<Settled<T>> => {
  try {
    return { type: 'fulfilled', value: await run() }
  } catch (error) {
    return { error, type: 'rejected' }
  }
}

const getActivationError = (error: unknown): Error | undefined => {
  if (!error) {
    return undefined
  }
  if (error instanceof Error) {
    return error
  }
  const message = typeof error === 'string' ? error : 'Failed to activate extensions'
  return new Error(message)
}

export const executeDocumentSymbolProvider = async (
  document: ActiveDocument,
  assetDir: string,
  platform: number,
  applicationId: string,
): Promise<DocumentSymbolProviderResult> => {
  const { documentId, languageId, text, uri } = document
  const activation = await settle(() =>
    ExtensionManagementWorker.invoke(applicationId, 'Extensions.activateByEvent', `onDocumentSymbol:${languageId}`, assetDir, platform),
  )
  if (activation.type === 'rejected') {
    return { error: activation.error, type: 'error' }
  }
  const activationError = getActivationError((activation.value as ActivationResult | undefined)?.error)
  if (activationError) {
    return { error: activationError, type: 'error' }
  }
  const provider = await settle(() =>
    ExtensionManagementWorker.invoke(applicationId, 'Extensions.executeLanguageProvider', 'document symbol', 'provideDocumentSymbols', {
      documentId,
      languageId,
      text,
      uri,
    }),
  )
  if (provider.type === 'rejected') {
    return { error: provider.error, type: 'error' }
  }
  const providerResult = provider.value as LanguageProviderResult | undefined
  if (!providerResult?.found) {
    return { type: 'not-found' }
  }
  return { symbols: providerResult.result, type: 'success' }
}
