import type { OutlineState } from '../OutlineState/OutlineState.ts'
import * as RendererWorker from '../RendererWorker/RendererWorker.ts'

export const revealIndex = async (state: OutlineState, index: number): Promise<OutlineState> => {
  const { applicationId, items, uri } = state
  const item = items[index]
  if (!item || !uri) {
    return state
  }
  const { columnIndex, rowIndex } = item
  await RendererWorker.openUri(
    {
      initialCursorPosition: {
        columnIndex,
        rowIndex,
      },
      shouldFocus: false,
      uri,
    },
    applicationId,
  )
  return {
    ...state,
    focusedIndex: index,
  }
}
