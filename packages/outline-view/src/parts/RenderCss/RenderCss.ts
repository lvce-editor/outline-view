import { ViewletCommand } from '@lvce-editor/constants'
import type { OutlineState } from '../OutlineState/OutlineState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export const renderCss = (_oldState: OutlineState, newState: OutlineState): RenderCommand => {
  const { height, uid, width } = newState
  return [ViewletCommand.SetCss, uid, `width:${width}px;height:${height}px;overflow:hidden;`]
}
