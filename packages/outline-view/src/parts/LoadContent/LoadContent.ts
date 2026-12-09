import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { getSavedCollapsedKeys } from '../GetSavedCollapsedKeys/GetSavedCollapsedKeys.ts'
import { refreshOutline } from '../RefreshOutline/RefreshOutline.ts'

export const loadContent = (state: OutlineState, savedState: unknown): Promise<OutlineState> => {
  const collapsedKeys = getSavedCollapsedKeys(savedState)
  return refreshOutline({ ...state, collapsedKeys })
}
