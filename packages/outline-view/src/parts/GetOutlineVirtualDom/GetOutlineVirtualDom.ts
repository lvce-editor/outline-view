import { AriaRoles, mergeClassNames, text, VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { OutlineItem } from '../OutlineItem/OutlineItem.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getOutlineItemVirtualDom } from '../GetOutlineItemVirtualDom/GetOutlineItemVirtualDom.ts'
import { getScrollBarVirtualDom } from '../GetScrollBarVirtualDom/GetScrollBarVirtualDom.ts'
import { getVisibleRange } from '../GetVisibleRange/GetVisibleRange.ts'
import * as TabIndex from '../TabIndex/TabIndex.ts'
import * as UiStrings from '../UiStrings/UiStrings.ts'

export interface OutlineViewModel {
  readonly focusedIndex: number
  readonly hasFocus: boolean
  readonly height: number
  readonly itemHeight: number
  readonly items: readonly OutlineItem[]
  readonly message: string
  readonly scrollTop: number
}

const rootNode: VirtualDomNode = {
  childCount: 1,
  className: ClassNames.Outline,
  type: VirtualDomElements.Div,
}

const messageNode: VirtualDomNode = {
  childCount: 1,
  className: ClassNames.OutlineMessage,
  role: AriaRoles.Status,
  type: VirtualDomElements.Div,
}

const focusedTreeClassName = mergeClassNames(ClassNames.OutlineTree, ClassNames.OutlineTreeFocused)

const getMessageVirtualDom = (message: string): readonly VirtualDomNode[] => {
  return [rootNode, messageNode, text(message)]
}

export const getOutlineVirtualDom = (model: OutlineViewModel): readonly VirtualDomNode[] => {
  const { focusedIndex, hasFocus, height, itemHeight, items, message, scrollTop } = model
  if (message || items.length === 0) {
    return getMessageVirtualDom(message)
  }
  const { maxIndex, minIndex } = getVisibleRange(items.length, scrollTop, height, itemHeight)
  const rows: VirtualDomNode[] = []
  for (let i = minIndex; i < maxIndex; i++) {
    rows.push(...getOutlineItemVirtualDom(items[i], i, i === focusedIndex, hasFocus))
  }
  const scrollBar = getScrollBarVirtualDom(items.length * itemHeight, height, scrollTop)
  return [
    rootNode,
    {
      ariaLabel: UiStrings.Outline,
      childCount: scrollBar.length === 0 ? 1 : 2,
      className: hasFocus ? focusedTreeClassName : ClassNames.OutlineTree,
      onBlur: DomEventListenerFunctions.HandleBlur,
      onFocus: DomEventListenerFunctions.HandleFocus,
      onWheel: DomEventListenerFunctions.HandleWheel,
      role: AriaRoles.Tree,
      tabIndex: TabIndex.Focusable,
      type: VirtualDomElements.Div,
    },
    {
      childCount: maxIndex - minIndex,
      className: ClassNames.OutlineItems,
      marginTop: `${minIndex * itemHeight - scrollTop}px`,
      role: AriaRoles.None,
      type: VirtualDomElements.Div,
    },
    ...rows,
    ...scrollBar,
  ]
}
