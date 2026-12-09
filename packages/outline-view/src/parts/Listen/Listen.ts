import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as CommandMap from '../CommandMap/CommandMap.ts'
import { initializeEditorWorkerRpc } from '../InitializeEditorWorkerRpc/InitializeEditorWorkerRpc.ts'
import { initializeExtensionManagementWorkerRpc } from '../InitializeExtensionManagementWorkerRpc/InitializeExtensionManagementWorkerRpc.ts'
import * as OutlineStates from '../OutlineStates/OutlineStates.ts'

export const listen = async (): Promise<void> => {
  OutlineStates.registerCommands(CommandMap.commandMap)
  initializeEditorWorkerRpc()
  initializeExtensionManagementWorkerRpc()
  await RendererWorker.initializeRendererWorkerForWorker(CommandMap.commandMap)
}
