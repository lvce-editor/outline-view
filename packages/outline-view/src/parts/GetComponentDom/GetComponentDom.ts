import type { VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { getOutlineVirtualDom } from '../GetOutlineVirtualDom/GetOutlineVirtualDom.ts'

export const getComponentDom = (state: OutlineState): readonly VirtualDomNode[] => {
  const { focusedIndex, hasFocus, height, itemHeight, items, message, scrollTop } = state
  return getOutlineVirtualDom({
    focusedIndex,
    hasFocus,
    height,
    itemHeight,
    items,
    message,
    scrollTop,
  })
}
