import type { OutlineState } from '../OutlineState/OutlineState.ts'
import { refreshOutline } from '../RefreshOutline/RefreshOutline.ts'

export const handleActiveEditorChange = (state: OutlineState, _activeUri?: string): Promise<OutlineState> => {
  return refreshOutline(state)
}

export const handleDiagnosticsChange = async (state: OutlineState, uri?: string): Promise<OutlineState> => {
  const { uri: currentUri } = state
  if (uri && uri !== currentUri) {
    return state
  }
  return refreshOutline(state)
}
