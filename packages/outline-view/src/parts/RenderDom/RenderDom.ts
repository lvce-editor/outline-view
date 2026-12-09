import { ViewletCommand } from '@lvce-editor/constants'
import type { OutlineState } from '../OutlineState/OutlineState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import { getComponentDom } from '../GetComponentDom/GetComponentDom.ts'

export const renderDom = (_oldState: OutlineState, newState: OutlineState): RenderCommand => {
  return [ViewletCommand.SetDom2, newState.uid, getComponentDom(newState)]
}
