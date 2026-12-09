import { AriaRoles, mergeClassNames, VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { Action } from '../Action/Action.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'

export const getActionVirtualDom = (action: Action): readonly VirtualDomNode[] => {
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
