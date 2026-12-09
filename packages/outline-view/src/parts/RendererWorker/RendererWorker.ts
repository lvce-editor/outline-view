import { RendererWorker } from '@lvce-editor/rpc-registry'

export interface OpenUriOptions {
  readonly initialCursorPosition: {
    readonly columnIndex: number
    readonly rowIndex: number
  }
  readonly shouldFocus: boolean
  readonly uri: string
}

export const getActiveEditorId = (applicationId?: string): Promise<number> => {
  return applicationId === undefined
    ? RendererWorker.getActiveEditorId()
    : RendererWorker.invoke('Application.execute', applicationId, 'GetActiveEditor.getActiveEditorId')
}

export const openUri = async (options: OpenUriOptions, applicationId?: string): Promise<void> => {
  await (applicationId === undefined
    ? RendererWorker.invoke('Main.openUri', options)
    : RendererWorker.invoke('Application.execute', applicationId, 'Main.openUri', options))
}
