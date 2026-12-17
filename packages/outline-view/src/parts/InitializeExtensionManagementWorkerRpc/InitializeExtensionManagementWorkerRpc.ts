import { type Rpc, LazyTransferMessagePortRpcParent } from '@lvce-editor/rpc'
import { ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'

const send = (port: MessagePort): Promise<void> => {
  return RendererWorker.sendMessagePortToExtensionManagementWorker(port, 0)
}

export const initializeExtensionManagementWorkerRpc = (): Rpc => {
  const rpc = LazyTransferMessagePortRpcParent.create({
    commandMap: {},
    send,
  })
  ExtensionManagementWorker.set(rpc)
  return rpc
}
