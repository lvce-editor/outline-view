import { RendererWorker } from '@lvce-editor/rpc-registry'

export interface OpenUriOptions {
  readonly initialCursorPosition: {
    readonly columnIndex: number
    readonly rowIndex: number
  }
  readonly shouldFocus: boolean
  readonly uri: string
}

// The workbench layout does not register a renderer application, so its views receive no application id at runtime.
const invoke = <T>(applicationId: string | undefined, method: string, ...params: readonly unknown[]): Promise<T> => {
  if (applicationId === undefined) {
    return RendererWorker.invoke(method, ...params)
  }
  return RendererWorker.invoke('Application.execute', applicationId, method, ...params)
}

export const getActiveEditorId = (applicationId: string | undefined): Promise<number> => {
  return invoke<number>(applicationId, 'GetActiveEditor.getActiveEditorId')
}

export const openUri = async (options: OpenUriOptions, applicationId: string | undefined): Promise<void> => {
  await invoke<void>(applicationId, 'Main.openUri', options)
}
