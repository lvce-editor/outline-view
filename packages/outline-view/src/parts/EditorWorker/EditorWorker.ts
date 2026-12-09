import { EditorWorker } from '@lvce-editor/rpc-registry'

export const getUri = (editorId: number): Promise<string> => {
  return EditorWorker.getUri(editorId)
}

export const getLanguageId = (editorId: number): Promise<string> => {
  return EditorWorker.getLanguageId(editorId)
}

export const getText = (editorId: number): Promise<string> => {
  return EditorWorker.invoke('Editor.getText', editorId)
}
