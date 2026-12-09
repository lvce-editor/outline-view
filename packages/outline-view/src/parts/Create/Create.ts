import type { OutlineState } from '../OutlineState/OutlineState.ts'
import * as OutlineStates from '../OutlineStates/OutlineStates.ts'

export const create = (
  uid: number,
  _uri: string,
  x: number,
  y: number,
  width: number,
  height: number,
  platform: number,
  assetDir: string,
  applicationId?: string,
): void => {
  const state: OutlineState = {
    ...(applicationId !== undefined && { applicationId }),
    assetDir,
    collapsedKeys: [],
    domRendered: false,
    focusedIndex: -1,
    hasFocus: false,
    height,
    itemHeight: 22,
    items: [],
    languageId: '',
    loaded: false,
    message: '',
    platform,
    scrollTop: 0,
    symbols: [],
    uid,
    uri: '',
    width,
    x,
    y,
  }
  OutlineStates.set(uid, state, state)
}
