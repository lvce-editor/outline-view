import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { executeDocumentSymbolProvider } from '../ExecuteDocumentSymbolProvider/ExecuteDocumentSymbolProvider.ts'
import { getEmptyState } from '../GetEmptyState/GetEmptyState.ts'
import { getErrorMessage, isNoProviderError } from '../GetErrorMessage/GetErrorMessage.ts'
import { getVisibleItems } from '../GetVisibleItems/GetVisibleItems.ts'
import { normalizeSymbols } from '../NormalizeSymbols/NormalizeSymbols.ts'
import * as UiStrings from '../UiStrings/UiStrings.ts'

export const getSymbols = async (state: OutlineState, uri: string, languageId: string, text: string, documentId: number): Promise<OutlineState> => {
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
