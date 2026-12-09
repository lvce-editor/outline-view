import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { getParentKeys } from '../GetParentKeys/GetParentKeys.ts'
import { updateItems } from '../UpdateItems/UpdateItems.ts'

export const collapseAll = (state: OutlineState): OutlineState => {
  const { symbols } = state
  return updateItems(state, getParentKeys(symbols))
}

export const expandAll = (state: OutlineState): OutlineState => {
  return updateItems(state, [])
}
