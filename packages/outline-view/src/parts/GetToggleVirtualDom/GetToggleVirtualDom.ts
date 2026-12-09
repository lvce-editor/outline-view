import { AriaRoles, mergeClassNames, VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { OutlineItem } from '../OutlineItem/OutlineItem.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as UiStrings from '../UiStrings/UiStrings.ts'

const expandedClassName = mergeClassNames(ClassNames.OutlineToggle, ClassNames.Chevron, ClassNames.MaskIcon, ClassNames.MaskIconChevronDown)
const collapsedClassName = mergeClassNames(ClassNames.OutlineToggle, ClassNames.Chevron, ClassNames.MaskIcon, ClassNames.MaskIconChevronRight)

const emptyToggle: VirtualDomNode = {
  childCount: 0,
  className: ClassNames.OutlineToggle,
  role: AriaRoles.None,
  type: VirtualDomElements.Div,
}

export const getToggleVirtualDom = (item: OutlineItem, index: number): VirtualDomNode => {
  const { expanded, hasChildren } = item
  if (!hasChildren) {
    return emptyToggle
  }
  return {
    ariaLabel: expanded ? UiStrings.Collapse : UiStrings.Expand,
    childCount: 0,
    className: expanded ? expandedClassName : collapsedClassName,
    'data-index': index,
    onClick: DomEventListenerFunctions.HandleClickToggle,
    role: AriaRoles.Button,
    type: VirtualDomElements.Div,
  }
}
