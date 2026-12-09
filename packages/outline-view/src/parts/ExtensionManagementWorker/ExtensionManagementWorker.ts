import { ExtensionManagementWorker } from '@lvce-editor/rpc-registry'

export const invoke = (applicationId: string, method: string, ...params: readonly unknown[]): Promise<unknown> => {
  return ExtensionManagementWorker.invoke('Extensions.invokeForApplication', applicationId, method, ...params)
}
