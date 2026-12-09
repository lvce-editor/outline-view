import { type Rpc, LazyTransferMessagePortRpcParent } from '@lvce-editor/rpc'
import { EditorWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import { VError } from '@lvce-editor/verror'

const send = (port: MessagePort): Promise<void> => {
  return RendererWorker.sendMessagePortToEditorWorker(port, 0)
}

export const initializeEditorWorkerRpc = (): Rpc => {
  try {
    const rpc = LazyTransferMessagePortRpcParent.create({
      commandMap: {},
      send,
    })
    EditorWorker.set(rpc)
    return rpc
  } catch (error) {
    throw new VError(error, `Failed to create editor worker rpc`)
  }
}
