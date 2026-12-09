import { AriaRoles, VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { Action } from '../Action/Action.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getActionVirtualDom } from '../GetActionVirtualDom/GetActionVirtualDom.ts'
import * as UiStrings from '../UiStrings/UiStrings.ts'

const getActions = (hasItems: boolean): readonly Action[] => {
  const actions: Action[] = []
  if (hasItems) {
    actions.push({ command: DomEventListenerFunctions.HandleCollapseAll, icon: 'CollapseAll', name: 'collapseAll', title: UiStrings.CollapseAll })
  }
  actions.push({ command: DomEventListenerFunctions.HandleRefresh, icon: 'Refresh', name: 'refresh', title: UiStrings.Refresh })
  return actions
}

export const getActionsVirtualDom = (hasItems: boolean): readonly VirtualDomNode[] => {
  const actions = getActions(hasItems)
  return [
    {
      childCount: actions.length,
      className: ClassNames.Actions,
      role: AriaRoles.ToolBar,
      type: VirtualDomElements.Div,
    },
    ...actions.flatMap(getActionVirtualDom),
  ]
}
