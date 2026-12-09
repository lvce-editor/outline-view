import * as EditorWorker from '../EditorWorker/EditorWorker.ts'
import * as RendererWorker from '../RendererWorker/RendererWorker.ts'

export interface ActiveDocument {
  readonly documentId: number
  readonly languageId: string
  readonly text: string
  readonly uri: string
}

export const getActiveDocument = async (applicationId?: string): Promise<ActiveDocument | undefined> => {
  try {
    const editorId = await RendererWorker.getActiveEditorId(applicationId)
    if (editorId === -1) {
      return undefined
    }
    const [uri, languageId, text] = await Promise.all([
      EditorWorker.getUri(editorId),
      EditorWorker.getLanguageId(editorId),
      EditorWorker.getText(editorId),
    ])
    if (!uri) {
      return undefined
    }
    return {
      documentId: editorId,
      languageId,
      text,
      uri,
    }
  } catch {
    return undefined
  }
}
