import { AriaRoles, mergeClassNames, VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as UiStrings from '../UiStrings/UiStrings.ts'

interface Action {
  readonly command: number
  readonly icon: string
  readonly name: string
  readonly title: string
}

const getActions = (hasItems: boolean): readonly Action[] => {
  const actions: Action[] = []
  if (hasItems) {
    actions.push({ command: DomEventListenerFunctions.HandleCollapseAll, icon: 'CollapseAll', name: 'collapseAll', title: UiStrings.CollapseAll })
  }
  actions.push({ command: DomEventListenerFunctions.HandleRefresh, icon: 'Refresh', name: 'refresh', title: UiStrings.Refresh })
  return actions
}

const getActionVirtualDom = (action: Action): readonly VirtualDomNode[] => {
  const { command, icon, name, title } = action
  return [
    {
      ariaLabel: title,
      childCount: 1,
      className: ClassNames.IconButton,
      name,
      onClick: command,
      title,
      type: VirtualDomElements.Button,
    },
    {
      childCount: 0,
      className: mergeClassNames(ClassNames.MaskIcon, `${ClassNames.MaskIcon}${icon}`),
      role: AriaRoles.None,
      type: VirtualDomElements.Div,
    },
  ]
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
