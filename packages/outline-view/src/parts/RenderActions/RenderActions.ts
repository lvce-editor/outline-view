import type { VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import { getActionsVirtualDom } from '../GetActionsVirtualDom/GetActionsVirtualDom.ts'
import * as OutlineStates from '../OutlineStates/OutlineStates.ts'

export const renderActions = (uid: number): readonly VirtualDomNode[] => {
  const { newState } = OutlineStates.get(uid)
  return getActionsVirtualDom(newState.items.length > 0)
}
