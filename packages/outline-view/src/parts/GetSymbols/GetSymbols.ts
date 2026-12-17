import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { executeDocumentSymbolProvider } from '../ExecuteDocumentSymbolProvider/ExecuteDocumentSymbolProvider.ts'
import { getEmptyState } from '../GetEmptyState/GetEmptyState.ts'
import { getErrorMessage, isNoProviderError } from '../GetErrorMessage/GetErrorMessage.ts'
import { getVisibleItems } from '../GetVisibleItems/GetVisibleItems.ts'
import { normalizeSymbols } from '../NormalizeSymbols/NormalizeSymbols.ts'
import * as UiStrings from '../UiStrings/UiStrings.ts'

export const getSymbols = async (state: OutlineState, uri: string, languageId: string, text: string, documentId: number): Promise<OutlineState> => {
  const { applicationId, assetDir, collapsedKeys, focusedIndex, items: oldItems, platform, scrollTop, uri: oldUri } = state
  const result = await executeDocumentSymbolProvider({ documentId, languageId, text, uri }, assetDir, platform, applicationId)
  switch (result.type) {
    case 'error':
      if (isNoProviderError(result.error)) {
        return getEmptyState(state, uri, languageId, UiStrings.NoProviderFound)
      }
      return getEmptyState(state, uri, languageId, getErrorMessage(result.error))
    case 'not-found':
      return getEmptyState(state, uri, languageId, UiStrings.NoProviderFound)
    case 'success': {
      const symbols = normalizeSymbols(result.symbols, text)
      if (symbols.length === 0) {
        return getEmptyState(state, uri, languageId, UiStrings.NoSymbolsFound)
      }
      const sameDocument = uri === oldUri
      const items = getVisibleItems(symbols, collapsedKeys)
      const focusedKey = sameDocument ? oldItems[focusedIndex]?.key : undefined
      return {
        // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- refreshOutline discards results of superseded requests via OutlineRequest.isLatestRequest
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
    }
  }
}
