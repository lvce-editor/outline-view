import type { Rpc } from '@lvce-editor/rpc'
import { RendererProcess } from '@lvce-editor/rpc-registry'

export const set = (rpc: Rpc): void => {
  RendererProcess.set(rpc)
}
