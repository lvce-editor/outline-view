import { EventExpression } from '@lvce-editor/virtual-dom-worker'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'

export interface RenderedEventListener {
  readonly name: number
  readonly params: readonly string[]
  readonly passive?: boolean
  readonly preventDefault?: boolean
  readonly stopPropagation?: boolean
}

export const renderEventListeners = (): readonly RenderedEventListener[] => {
  return [
    {
      name: DomEventListenerFunctions.HandleClickItem,
      params: ['handleClickItem', 'event.currentTarget.dataset.index'],
    },
    {
      name: DomEventListenerFunctions.HandleClickToggle,
      params: ['handleClickToggle', 'event.currentTarget.dataset.index'],
      stopPropagation: true,
    },
    {
      name: DomEventListenerFunctions.HandleWheel,
      params: ['handleWheel', EventExpression.DeltaMode, EventExpression.DeltaY],
      passive: true,
    },
    {
      name: DomEventListenerFunctions.HandleFocus,
      params: ['handleFocus'],
    },
    {
      name: DomEventListenerFunctions.HandleBlur,
      params: ['handleBlur'],
    },
    {
      name: DomEventListenerFunctions.HandleCollapseAll,
      params: ['collapseAll'],
    },
    {
      name: DomEventListenerFunctions.HandleRefresh,
      params: ['refresh'],
    },
  ]
}
