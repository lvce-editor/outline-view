import { ViewletCommand } from '@lvce-editor/constants'
import type { OutlineState } from '../OutlineState/OutlineState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as WhenExpression from '../WhenExpression/WhenExpression.ts'

export const renderFocusContext = (oldState: OutlineState, newState: OutlineState): RenderCommand | readonly [] => {
  if (oldState.hasFocus === newState.hasFocus) {
    return []
  }
  if (!newState.hasFocus) {
    return ['Viewlet.unsetAdditionalFocus', newState.uid, WhenExpression.FocusOutline]
  }
  return [ViewletCommand.SetFocusContext, newState.uid, WhenExpression.FocusOutline]
}
