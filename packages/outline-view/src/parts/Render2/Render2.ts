import type { OutlineState } from '../OutlineState/OutlineState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as Diff2 from '../Diff2/Diff2.ts'
import * as DiffType from '../DiffType/DiffType.ts'
import * as OutlineStates from '../OutlineStates/OutlineStates.ts'
import { renderCss } from '../RenderCss/RenderCss.ts'
import { renderDom } from '../RenderDom/RenderDom.ts'
import { renderFocusContext } from '../RenderFocusContext/RenderFocusContext.ts'
import { renderIncremental } from '../RenderIncremental/RenderIncremental.ts'

type Renderer = (oldState: OutlineState, newState: OutlineState) => RenderCommand | readonly []

const getRenderer = (diffType: number): Renderer => {
  switch (diffType) {
    case DiffType.RenderCss:
      return renderCss
    case DiffType.RenderFocusContext:
      return renderFocusContext
    case DiffType.RenderIncremental:
      return renderIncremental
    default:
      return renderDom
  }
}

export const render2 = (uid: number, diffTypes: readonly number[]): readonly (RenderCommand | readonly [])[] => {
  const pendingDiffs = [...new Set([...diffTypes, ...Diff2.diff2(uid)])]
  const { newState, oldState } = OutlineStates.get(uid)
  const renderedState = { ...newState, domRendered: true }
  OutlineStates.set(uid, renderedState, renderedState)
  return pendingDiffs.map((diffType) => getRenderer(diffType)(oldState, newState))
}
