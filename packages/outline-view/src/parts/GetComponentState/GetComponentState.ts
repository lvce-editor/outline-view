import type { OutlineState } from '../OutlineState/OutlineState.ts'
import * as OutlineStates from '../OutlineStates/OutlineStates.ts'

export const getComponentState = (uid: number): OutlineState => {
  return OutlineStates.get(uid).newState
}
