import * as OutlineRequest from '../OutlineRequest/OutlineRequest.ts'
import * as OutlineStates from '../OutlineStates/OutlineStates.ts'

export const dispose = (uid: number): void => {
  OutlineStates.dispose(uid)
  OutlineRequest.removeRequests(uid)
}
