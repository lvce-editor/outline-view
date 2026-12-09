import * as ViewletRegistry from '@lvce-editor/viewlet-registry'
import { collapseAll, expandAll } from '../CollapseAll/CollapseAll.ts'
import * as Create from '../Create/Create.ts'
import * as Diff2 from '../Diff2/Diff2.ts'
import * as Dispose from '../Dispose/Dispose.ts'
import { getComponentDom } from '../GetComponentDom/GetComponentDom.ts'
import { getComponentState } from '../GetComponentState/GetComponentState.ts'
import { getKeyBindings } from '../GetKeyBindings/GetKeyBindings.ts'
import { handleActiveEditorChange, handleDiagnosticsChange } from '../HandleActiveEditorChange/HandleActiveEditorChange.ts'
import { handleClickItem, handleClickToggle } from '../HandleClickItem/HandleClickItem.ts'
import { handleBlur, handleFocus } from '../HandleFocus/HandleFocus.ts'
import * as HandleMessagePort from '../HandleMessagePort/HandleMessagePort.ts'
import { handleWheel } from '../HandleWheel/HandleWheel.ts'
import { loadContent } from '../LoadContent/LoadContent.ts'
import * as Navigate from '../Navigate/Navigate.ts'
import * as OutlineStates from '../OutlineStates/OutlineStates.ts'
import { refresh } from '../Refresh/Refresh.ts'
import * as Render2 from '../Render2/Render2.ts'
import { renderActions } from '../RenderActions/RenderActions.ts'
import { renderEventListeners } from '../RenderEventListeners/RenderEventListeners.ts'
import { resize } from '../Resize/Resize.ts'
import { saveState } from '../SaveState/SaveState.ts'
import { setComponentState } from '../SetComponentState/SetComponentState.ts'

const handleDirectMessagePort = (port: MessagePort, setAsRendererProcess = true): Promise<void> =>
  HandleMessagePort.handleMessagePort(port, commandMap, setAsRendererProcess)

const getComponentDomForUid = (uid: number): ReturnType<typeof getComponentDom> => getComponentDom(OutlineStates.get(uid).newState)

export const commandMap = {
  'Outline.collapseAll': OutlineStates.wrapCommand(collapseAll),
  'Outline.create': Create.create,
  'Outline.diff2': Diff2.diff2,
  'Outline.dispose': Dispose.dispose,
  'Outline.expandAll': OutlineStates.wrapCommand(expandAll),
  'Outline.focusChildOrExpand': OutlineStates.wrapCommand(Navigate.focusChildOrExpand),
  'Outline.focusFirst': OutlineStates.wrapCommand(Navigate.focusFirst),
  'Outline.focusLast': OutlineStates.wrapCommand(Navigate.focusLast),
  'Outline.focusNext': OutlineStates.wrapCommand(Navigate.focusNext),
  'Outline.focusParentOrCollapse': OutlineStates.wrapCommand(Navigate.focusParentOrCollapse),
  'Outline.focusPrevious': OutlineStates.wrapCommand(Navigate.focusPrevious),
  'Outline.getCommandIds': OutlineStates.getCommandIds,
  'Outline.getComponentDom': getComponentDomForUid,
  'Outline.getComponentState': getComponentState,
  'Outline.getKeyBindings': getKeyBindings,
  'Outline.handleActiveEditorChange': OutlineStates.wrapCommand(handleActiveEditorChange),
  'Outline.handleBlur': OutlineStates.wrapCommand(handleBlur),
  'Outline.handleClickItem': OutlineStates.wrapCommand(handleClickItem),
  'Outline.handleClickToggle': OutlineStates.wrapCommand(handleClickToggle),
  'Outline.handleDiagnosticsChange': OutlineStates.wrapCommand(handleDiagnosticsChange),
  'Outline.handleFocus': OutlineStates.wrapCommand(handleFocus),
  'Outline.handleMessagePort': handleDirectMessagePort,
  'Outline.handleWheel': OutlineStates.wrapCommand(handleWheel),
  'Outline.loadContent': OutlineStates.wrapCommand(loadContent),
  'Outline.refresh': OutlineStates.wrapCommand(refresh),
  'Outline.render2': Render2.render2,
  'Outline.renderActions': renderActions,
  'Outline.renderEventListeners': renderEventListeners,
  'Outline.resize': OutlineStates.wrapCommand(resize),
  'Outline.saveState': OutlineStates.wrapGetter(saveState),
  'Outline.selectFocused': OutlineStates.wrapCommand(Navigate.selectFocused),
  'Outline.setComponentState': setComponentState,
  'Outline.terminate': ViewletRegistry.terminate,
  'Outline.toggleFocused': OutlineStates.wrapCommand(Navigate.toggleFocused),
}
