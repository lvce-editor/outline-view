import { ExtensionManagementWorker } from '@lvce-editor/rpc-registry'

export const invoke = (applicationId: string | undefined, method: string, ...params: readonly unknown[]): Promise<unknown> => {
  return applicationId === undefined
    ? ExtensionManagementWorker.invoke(method, ...params)
    : ExtensionManagementWorker.invoke('Extensions.invokeForApplication', applicationId, method, ...params)
}
