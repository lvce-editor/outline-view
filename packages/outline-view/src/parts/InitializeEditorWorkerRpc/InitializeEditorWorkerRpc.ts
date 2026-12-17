import { type Rpc, LazyTransferMessagePortRpcParent } from '@lvce-editor/rpc'
import { EditorWorker, RendererWorker } from '@lvce-editor/rpc-registry'

const send = (port: MessagePort): Promise<void> => {
  return RendererWorker.sendMessagePortToEditorWorker(port, 0)
}

export const initializeEditorWorkerRpc = (): Rpc => {
  const rpc = LazyTransferMessagePortRpcParent.create({
    commandMap: {},
    send,
  })
  EditorWorker.set(rpc)
  return rpc
}
