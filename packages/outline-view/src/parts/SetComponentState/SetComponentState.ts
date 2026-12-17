import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { getVisibleItems } from '../GetVisibleItems/GetVisibleItems.ts'
import * as OutlineStates from '../OutlineStates/OutlineStates.ts'

const applyComponentState = (currentState: OutlineState, state: OutlineState): OutlineState => {
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- state arrives over RPC and is validated at runtime
  if (!state || typeof state !== 'object' || Array.isArray(state)) {
    throw new TypeError('Outline state must be an object')
  }
  const { collapsedKeys = [], symbols = [], uid } = state
  if (uid !== currentState.uid) {
    throw new Error(`Outline state uid must remain ${currentState.uid}`)
  }
  return {
    ...currentState,
    ...state,
    items: getVisibleItems(symbols, collapsedKeys),
  }
}

export const setComponentState = OutlineStates.wrapCommand(applyComponentState)
