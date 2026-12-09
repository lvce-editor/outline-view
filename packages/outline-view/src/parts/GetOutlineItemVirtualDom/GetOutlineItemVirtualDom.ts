import { AriaRoles, mergeClassNames, text, VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { OutlineItem } from '../OutlineItem/OutlineItem.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getToggleVirtualDom } from '../GetToggleVirtualDom/GetToggleVirtualDom.ts'

const itemClassName = mergeClassNames(ClassNames.TreeItem, ClassNames.OutlineItem)
const focusedItemClassName = mergeClassNames(ClassNames.TreeItem, ClassNames.OutlineItem, ClassNames.TreeItemActive, ClassNames.OutlineItemFocused)
const activeItemClassName = mergeClassNames(ClassNames.TreeItem, ClassNames.OutlineItem, ClassNames.TreeItemActive)

const labelNode: VirtualDomNode = {
  childCount: 1,
  className: ClassNames.OutlineLabel,
  type: VirtualDomElements.Span,
}

const detailNode: VirtualDomNode = {
  childCount: 1,
  className: ClassNames.OutlineDetail,
  type: VirtualDomElements.Span,
}

const getClassName = (focused: boolean, hasFocus: boolean): string => {
  if (!focused) {
    return itemClassName
  }
  if (hasFocus) {
    return focusedItemClassName
  }
  return activeItemClassName
}

const indent = 8
const baseIndent = 4

export const getOutlineItemVirtualDom = (item: OutlineItem, index: number, focused: boolean, hasFocus: boolean): readonly VirtualDomNode[] => {
  const { depth, detail, expanded, hasChildren, kind, name, posInSet, setSize } = item
  const nodes: VirtualDomNode[] = [
    {
      ariaExpanded: hasChildren ? expanded : undefined,
      ariaLabel: name,
      ariaLevel: depth + 1,
      ariaPosInSet: posInSet,
      ariaSelected: focused,
      ariaSetSize: setSize,
      childCount: detail ? 4 : 3,
      className: getClassName(focused, hasFocus),
      'data-index': index,
      onClick: DomEventListenerFunctions.HandleClickItem,
      paddingLeft: `${baseIndent + depth * indent}px`,
      role: AriaRoles.TreeItem,
      title: name,
      type: VirtualDomElements.Div,
    },
    getToggleVirtualDom(item, index),
    {
      childCount: 0,
      className: mergeClassNames(ClassNames.OutlineSymbolIcon, `${ClassNames.OutlineSymbolIcon}${kind}`),
      type: VirtualDomElements.Div,
    },
    labelNode,
    text(name),
  ]
  if (detail) {
    nodes.push(detailNode, text(detail))
  }
  return nodes
}
