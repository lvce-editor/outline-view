import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { getActiveDocument } from '../GetActiveDocument/GetActiveDocument.ts'
import { getEmptyState } from '../GetEmptyState/GetEmptyState.ts'
import { getSymbols } from '../GetSymbols/GetSymbols.ts'
import * as OutlineRequest from '../OutlineRequest/OutlineRequest.ts'
import * as UiStrings from '../UiStrings/UiStrings.ts'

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
