import { expect, test } from '@jest/globals'
import { commandMap } from '../src/parts/CommandMap/CommandMap.ts'
import { create } from '../src/parts/Create/Create.ts'
import { dispose } from '../src/parts/Dispose/Dispose.ts'
import * as OutlineStates from '../src/parts/OutlineStates/OutlineStates.ts'

test('all commands use the Outline prefix', () => {
  for (const key of Object.keys(commandMap)) {
    expect(key.startsWith('Outline.')).toBe(true)
  }
})

test('getCommandIds lists registered commands', () => {
  OutlineStates.registerCommands(commandMap)
  const ids = commandMap['Outline.getCommandIds']()
  expect(ids).toContain('handleActiveEditorChange')
  expect(ids).toContain('handleDiagnosticsChange')
  expect(ids).toContain('collapseAll')
})

test('getComponentDom and saveState by uid', () => {
  create(201, '', 0, 0, 100, 100, 1, '', 'app')
  expect(commandMap['Outline.getComponentDom'](201)[0]).toMatchObject({ className: 'Viewlet Outline' })
  expect(commandMap['Outline.saveState'](201)).toStrictEqual({ collapsedKeys: [] })
  dispose(201)
})
