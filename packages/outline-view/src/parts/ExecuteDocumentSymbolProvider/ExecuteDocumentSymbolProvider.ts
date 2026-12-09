import type { ActiveDocument } from '../GetActiveDocument/GetActiveDocument.ts'
import * as ExtensionManagementWorker from '../ExtensionManagementWorker/ExtensionManagementWorker.ts'

export interface DocumentSymbolProviderResult {
  readonly found: boolean
  readonly symbols: unknown
}

interface ActivationResult {
  readonly error?: unknown
}

interface LanguageProviderResult {
  readonly found?: boolean
  readonly result?: unknown
}

const throwActivationError = (error: unknown): void => {
  if (!error) {
    return
  }
  if (error instanceof Error) {
    throw error
  }
  const message = typeof error === 'string' ? error : 'Failed to activate extensions'
  throw new Error(message)
}

export const executeDocumentSymbolProvider = async (
  document: ActiveDocument,
  assetDir: string,
  platform: number,
  applicationId?: string,
): Promise<DocumentSymbolProviderResult> => {
  const { documentId, languageId, text, uri } = document
  const activationResult = (await ExtensionManagementWorker.invoke(
    applicationId,
    'Extensions.activateByEvent',
    `onDocumentSymbol:${languageId}`,
    assetDir,
    platform,
  )) as ActivationResult | undefined
  throwActivationError(activationResult?.error)
  const providerResult = (await ExtensionManagementWorker.invoke(
    applicationId,
    'Extensions.executeLanguageProvider',
    'document symbol',
    'provideDocumentSymbols',
    {
      documentId,
      languageId,
      text,
      uri,
    },
  )) as LanguageProviderResult | undefined
  if (!providerResult?.found) {
    return {
      found: false,
      symbols: [],
    }
  }
  return {
    found: true,
    symbols: providerResult.result,
  }
}
