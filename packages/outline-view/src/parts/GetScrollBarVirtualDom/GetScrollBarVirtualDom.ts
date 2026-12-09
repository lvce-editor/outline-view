import { VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import * as ClassNames from '../ClassNames/ClassNames.ts'

const minimumThumbHeight = 20

const scrollBarNode: VirtualDomNode = {
  childCount: 1,
  className: ClassNames.OutlineScrollBar,
  type: VirtualDomElements.Div,
}

export const getScrollBarVirtualDom = (contentHeight: number, height: number, scrollTop: number): readonly VirtualDomNode[] => {
  if (height <= 0 || contentHeight <= height) {
    return []
  }
  const thumbHeight = Math.max(Math.round((height * height) / contentHeight), minimumThumbHeight)
  const maxScrollTop = contentHeight - height
  const thumbTop = Math.round(((height - thumbHeight) * scrollTop) / maxScrollTop)
  return [
    scrollBarNode,
    {
      childCount: 0,
      className: ClassNames.OutlineScrollBarThumb,
      height: `${thumbHeight}px`,
      top: `${thumbTop}px`,
      type: VirtualDomElements.Div,
    },
  ]
}
