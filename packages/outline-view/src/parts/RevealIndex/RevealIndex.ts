import type { OutlineItem } from '../OutlineItem/OutlineItem.ts'
import type { OutlineState } from '../OutlineState/OutlineState.ts'
import * as RendererWorker from '../RendererWorker/RendererWorker.ts'

export const revealIndex = async (state: OutlineState, index: number): Promise<OutlineState> => {
  const { applicationId, items, uri } = state
  const item = items[index] as OutlineItem | undefined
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
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- wrapCommand applies only the returned state; moving reveal to wrapAsyncCommand is a separate change
    ...state,
    focusedIndex: index,
  }
}
