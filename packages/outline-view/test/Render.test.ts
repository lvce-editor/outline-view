import { expect, test } from '@jest/globals'
import { ViewletCommand } from '@lvce-editor/constants'
import { VirtualDomElements, type VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { OutlineState } from '../src/parts/OutlineState/OutlineState.ts'
import { create } from '../src/parts/Create/Create.ts'
import { diff2 } from '../src/parts/Diff2/Diff2.ts'
import * as DiffType from '../src/parts/DiffType/DiffType.ts'
import { dispose } from '../src/parts/Dispose/Dispose.ts'
import { getActionsVirtualDom } from '../src/parts/GetActionsVirtualDom/GetActionsVirtualDom.ts'
import { getComponentDom } from '../src/parts/GetComponentDom/GetComponentDom.ts'
import { getComponentState } from '../src/parts/GetComponentState/GetComponentState.ts'
import { getKeyBindings } from '../src/parts/GetKeyBindings/GetKeyBindings.ts'
import { getScrollBarVirtualDom } from '../src/parts/GetScrollBarVirtualDom/GetScrollBarVirtualDom.ts'
import { getVisibleItems } from '../src/parts/GetVisibleItems/GetVisibleItems.ts'
import * as OutlineStates from '../src/parts/OutlineStates/OutlineStates.ts'
import { render2 } from '../src/parts/Render2/Render2.ts'
import { renderActions } from '../src/parts/RenderActions/RenderActions.ts'
import { renderEventListeners } from '../src/parts/RenderEventListeners/RenderEventListeners.ts'
import { saveState } from '../src/parts/SaveState/SaveState.ts'
import { setComponentState } from '../src/parts/SetComponentState/SetComponentState.ts'
import * as WhenExpression from '../src/parts/WhenExpression/WhenExpression.ts'
import { createState, createTreeState, symbol } from '../test-fixtures/CreateState.ts'

const getText = (dom: readonly VirtualDomNode[]): readonly unknown[] => {
  return dom.filter((node) => typeof node.text === 'string').map((node) => node.text)
}

test('renders a message when there are no items', () => {
  const dom = getComponentDom(createState({ message: 'No symbols found in document.' }))
  expect(getText(dom)).toStrictEqual(['No symbols found in document.'])
  expect(dom[1]).toMatchObject({ className: 'OutlineMessage', role: 'status' })
})

test('renders a tree of items', () => {
  const dom = getComponentDom(createTreeState({ focusedIndex: 1, hasFocus: true }))
  expect(getText(dom)).toStrictEqual(['A', 'a1', 'a2', 'B', 'C', 'c1'])
  expect(dom[1]).toMatchObject({ className: 'OutlineTree OutlineTreeFocused', role: 'tree' })
  const rows = dom.filter((node) => node.role === 'treeitem')
  expect(rows[0]).toMatchObject({ ariaExpanded: true, ariaLevel: 1, 'data-index': 0, paddingLeft: '4px' })
  expect(rows[1]).toMatchObject({ ariaLevel: 2, ariaSelected: true, className: 'TreeItem OutlineItem TreeItemActive OutlineItemFocused' })
  expect(rows[3].ariaExpanded).toBeUndefined()
})

test('renders details and inactive focus', () => {
  const symbols = [{ ...symbol('x', 'Variable', 0), detail: 'number' }]
  const dom = getComponentDom(createState({ focusedIndex: 0, items: getVisibleItems(symbols, []), symbols }))
  expect(getText(dom)).toStrictEqual(['x', 'number'])
  expect(dom[3]).toMatchObject({ childCount: 4, className: 'TreeItem OutlineItem TreeItemActive' })
  expect(dom[1].className).toBe('OutlineTree')
})

test('renders only visible rows with a scrollbar', () => {
  const symbols = Array.from({ length: 50 }, (_, index) => symbol(`item${index}`, 'Variable', index))
  const dom = getComponentDom(createState({ height: 44, items: getVisibleItems(symbols, []), scrollTop: 33, symbols }))
  expect(getText(dom)).toStrictEqual(['item1', 'item2', 'item3'])
  expect(dom[2]).toMatchObject({ marginTop: '-11px' })
  expect(dom.at(-1)).toMatchObject({ className: 'OutlineScrollBarThumb', height: '20px' })
})

test('scrollbar is hidden when content fits', () => {
  expect(getScrollBarVirtualDom(10, 20, 0)).toStrictEqual([])
  expect(getScrollBarVirtualDom(10, 0, 0)).toStrictEqual([])
})

test('renders actions', () => {
  const dom = getActionsVirtualDom(true)
  expect(dom[0]).toMatchObject({ childCount: 2, role: 'toolbar' })
  expect(dom.filter((node) => node.type === VirtualDomElements.Button).map((node) => node.name)).toStrictEqual(['collapseAll', 'refresh'])
  expect(getActionsVirtualDom(false)[0]).toMatchObject({ childCount: 1 })
})

test('event listeners and keybindings', () => {
  const listeners = renderEventListeners()
  expect(listeners.map((listener) => listener.params[0])).toStrictEqual([
    'handleClickItem',
    'handleClickToggle',
    'handleWheel',
    'handleFocus',
    'handleBlur',
    'collapseAll',
    'refresh',
  ])
  const keyBindings = getKeyBindings()
  expect(keyBindings.every((keyBinding) => keyBinding.when === WhenExpression.FocusOutline)).toBe(true)
  expect(keyBindings.map((keyBinding) => keyBinding.command)).toContain('Outline.selectFocused')
})

test('saveState returns collapsed keys', () => {
  expect(saveState(createTreeState({ collapsedKeys: ['/Class:A'] }))).toStrictEqual({ collapsedKeys: ['/Class:A'] })
})

test('create, diff and render', async () => {
  const uid = 101
  create(uid, '', 1, 2, 300, 100, 2, '/assets', 'app')
  expect(getComponentState(uid)).toMatchObject({ assetDir: '/assets', height: 100, uid, width: 300, x: 1, y: 2 })
  expect(diff2(uid)).toStrictEqual([DiffType.RenderDom, DiffType.RenderCss])
  const commands = render2(uid, [DiffType.RenderDom, DiffType.RenderCss])
  expect(commands[0][0]).toBe(ViewletCommand.SetDom2)
  expect(commands[1]).toStrictEqual([ViewletCommand.SetCss, uid, 'width:300px;height:100px;overflow:hidden;'])

  const tree = createTreeState({ uid })
  await setComponentState(uid, { ...tree, hasFocus: true, items: [], scrollTop: 500 })
  expect(getComponentState(uid).items).toHaveLength(6)
  expect(diff2(uid)).toStrictEqual([DiffType.RenderIncremental, DiffType.RenderFocusContext, DiffType.RenderCss])
  expect(getComponentState(uid).scrollTop).toBe(0)
  const incremental = render2(uid, [DiffType.RenderIncremental, DiffType.RenderFocusContext])
  expect(incremental[0][0]).toBe(ViewletCommand.SetPatches)
  expect(incremental[1]).toStrictEqual([ViewletCommand.SetFocusContext, uid, WhenExpression.FocusOutline])
  expect(renderActions(uid)[0]).toMatchObject({ childCount: 2 })

  await setComponentState(uid, { ...getComponentState(uid), hasFocus: false })
  const blurCommands = render2(uid, diff2(uid))
  expect(blurCommands[1]).toStrictEqual(['Viewlet.unsetAdditionalFocus', uid, WhenExpression.FocusOutline])
  // render2 also renders what diff2 reports, which is always at least an incremental DOM update
  expect(render2(uid, [DiffType.RenderFocusContext])).toStrictEqual([[], [ViewletCommand.SetPatches, uid, []]])
  dispose(uid)
  expect(OutlineStates.get(uid)).toBeUndefined()
})

test('create with application id', () => {
  create(102, '', 0, 0, 10, 10, 1, '', 'app-1')
  expect(getComponentState(102).applicationId).toBe('app-1')
  dispose(102)
})

test('setComponentState validates input', async () => {
  create(103, '', 0, 0, 10, 10, 1, '', 'app-2')
  await expect(setComponentState(103, null as unknown as OutlineState)).rejects.toThrow('Outline state must be an object')
  await expect(setComponentState(103, createState({ uid: 5 }))).rejects.toThrow('Outline state uid must remain 103')
  dispose(103)
})
