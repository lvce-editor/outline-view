import { KeyCode } from '@lvce-editor/virtual-dom-worker'
import type { KeyBinding } from '../KeyBinding/KeyBinding.ts'
import * as WhenExpression from '../WhenExpression/WhenExpression.ts'

export const getKeyBindings = (): readonly KeyBinding[] => {
  return [
    { command: 'Outline.focusNext', key: KeyCode.DownArrow, when: WhenExpression.FocusOutline },
    { command: 'Outline.focusPrevious', key: KeyCode.UpArrow, when: WhenExpression.FocusOutline },
    { command: 'Outline.focusParentOrCollapse', key: KeyCode.LeftArrow, when: WhenExpression.FocusOutline },
    { command: 'Outline.focusChildOrExpand', key: KeyCode.RightArrow, when: WhenExpression.FocusOutline },
    { command: 'Outline.focusFirst', key: KeyCode.Home, when: WhenExpression.FocusOutline },
    { command: 'Outline.focusLast', key: KeyCode.End, when: WhenExpression.FocusOutline },
    { command: 'Outline.selectFocused', key: KeyCode.Enter, when: WhenExpression.FocusOutline },
    { command: 'Outline.toggleFocused', key: KeyCode.Space, when: WhenExpression.FocusOutline },
  ]
}
