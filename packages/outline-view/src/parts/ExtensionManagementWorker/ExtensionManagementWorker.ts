import { ExtensionManagementWorker } from '@lvce-editor/rpc-registry'

// The workbench layout does not register a renderer application, so its views receive no application id at runtime.
export const invoke = (applicationId: string | undefined, method: string, ...params: readonly unknown[]): Promise<unknown> => {
  if (applicationId === undefined) {
    return ExtensionManagementWorker.invoke(method, ...params)
  }
  return ExtensionManagementWorker.invoke('Extensions.invokeForApplication', applicationId, method, ...params)
}
