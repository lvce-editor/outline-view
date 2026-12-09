import { ViewletCommand } from '@lvce-editor/constants'
import { diffTree } from '@lvce-editor/virtual-dom-worker'
import type { OutlineState } from '../OutlineState/OutlineState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import { getComponentDom } from '../GetComponentDom/GetComponentDom.ts'

export const renderIncremental = (oldState: OutlineState, newState: OutlineState): RenderCommand => {
  const oldDom = getComponentDom(oldState)
  const newDom = getComponentDom(newState)
  return [ViewletCommand.SetPatches, newState.uid, diffTree(oldDom, newDom)]
}
