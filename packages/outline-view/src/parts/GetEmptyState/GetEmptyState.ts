import type { OutlineState } from '../OutlineState/OutlineState.ts'

export const getEmptyState = (state: OutlineState, uri: string, languageId: string, message: string): OutlineState => {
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
