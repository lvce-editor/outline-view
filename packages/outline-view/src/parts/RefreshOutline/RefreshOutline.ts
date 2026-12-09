import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { executeDocumentSymbolProvider } from '../ExecuteDocumentSymbolProvider/ExecuteDocumentSymbolProvider.ts'
import { getActiveDocument } from '../GetActiveDocument/GetActiveDocument.ts'
import { getErrorMessage, isNoProviderError } from '../GetErrorMessage/GetErrorMessage.ts'
import { getVisibleItems } from '../GetVisibleItems/GetVisibleItems.ts'
import { normalizeSymbols } from '../NormalizeSymbols/NormalizeSymbols.ts'
import * as OutlineRequest from '../OutlineRequest/OutlineRequest.ts'
import * as UiStrings from '../UiStrings/UiStrings.ts'

const getEmptyState = (state: OutlineState, uri: string, languageId: string, message: string): OutlineState => {
  const { scrollTop, uri: oldUri } = state
  return {
    ...state,
    focusedIndex: -1,
    items: [],
    languageId,
    loaded: true,
    message,
    scrollTop: uri === oldUri ? scrollTop : 0,
    symbols: [],
    uri,
  }
}

const getSymbols = async (state: OutlineState, uri: string, languageId: string, text: string, documentId: number): Promise<OutlineState> => {
  const { applicationId, assetDir, collapsedKeys, focusedIndex, items: oldItems, platform, scrollTop, uri: oldUri } = state
  try {
    const { found, symbols: rawSymbols } = await executeDocumentSymbolProvider(
      { documentId, languageId, text, uri },
      assetDir,
      platform,
      applicationId,
    )
    if (!found) {
      return getEmptyState(state, uri, languageId, UiStrings.NoProviderFound)
    }
    const symbols = normalizeSymbols(rawSymbols, text)
    if (symbols.length === 0) {
      return getEmptyState(state, uri, languageId, UiStrings.NoSymbolsFound)
    }
    const sameDocument = uri === oldUri
    const items = getVisibleItems(symbols, collapsedKeys)
    const focusedKey = sameDocument ? oldItems[focusedIndex]?.key : undefined
    return {
      ...state,
      focusedIndex: focusedKey === undefined ? -1 : items.findIndex((item) => item.key === focusedKey),
      items,
      languageId,
      loaded: true,
      message: '',
      scrollTop: sameDocument ? scrollTop : 0,
      symbols,
      uri,
    }
  } catch (error) {
    if (isNoProviderError(error)) {
      return getEmptyState(state, uri, languageId, UiStrings.NoProviderFound)
    }
    return getEmptyState(state, uri, languageId, getErrorMessage(error))
  }
}

export const refreshOutline = async (state: OutlineState): Promise<OutlineState> => {
  const { applicationId, uid } = state
  const request = OutlineRequest.startRequest(uid)
  const document = await getActiveDocument(applicationId)
  const newState = document
    ? await getSymbols(state, document.uri, document.languageId, document.text, document.documentId)
    : getEmptyState(state, '', '', UiStrings.NoEditorOpen)
  if (!OutlineRequest.isLatestRequest(uid, request)) {
    return state
  }
  return newState
}
