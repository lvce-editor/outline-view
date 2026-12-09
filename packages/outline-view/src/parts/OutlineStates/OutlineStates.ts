import * as ViewletRegistry from '@lvce-editor/viewlet-registry'
import type { OutlineState } from '../OutlineState/OutlineState.ts'

export const { dispose, get, getCommandIds, registerCommands, set, wrapCommand, wrapGetter } = ViewletRegistry.create<OutlineState>()
