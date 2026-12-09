import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { refreshOutline } from '../RefreshOutline/RefreshOutline.ts'

export const refresh = (state: OutlineState): Promise<OutlineState> => {
  return refreshOutline(state)
}
