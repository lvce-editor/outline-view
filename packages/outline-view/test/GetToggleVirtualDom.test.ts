import { expect, test } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import { getToggleVirtualDom } from '../src/parts/GetToggleVirtualDom/GetToggleVirtualDom.ts'
import { getVisibleItems } from '../src/parts/GetVisibleItems/GetVisibleItems.ts'
import { symbol } from '../test-fixtures/CreateState.ts'

const [parent] = getVisibleItems([symbol('A', 'Class', 0, [symbol('a1', 'Method', 1, [], '/Class:A')])], [])
const [parentCollapsed] = getVisibleItems([symbol('A', 'Class', 0, [symbol('a1', 'Method', 1, [], '/Class:A')])], ['/Class:A'])
const [leaf] = getVisibleItems([symbol('B', 'Function', 2)], [])

test('renders an empty placeholder for items without children', () => {
  expect(getToggleVirtualDom(leaf, 5)).toStrictEqual({
    childCount: 0,
    className: 'OutlineToggle',
    role: 'none',
    type: VirtualDomElements.Div,
  })
})

test('renders an expanded toggle with a collapse label', () => {
  expect(getToggleVirtualDom(parent, 0)).toMatchObject({
    ariaLabel: expect.any(String),
    className: expect.stringContaining('MaskIconChevronDown'),
    'data-index': 0,
    role: 'button',
  })
})

test('renders a collapsed toggle with an expand label', () => {
  const expanded = getToggleVirtualDom(parent, 0)
  const collapsed = getToggleVirtualDom(parentCollapsed, 3)
  expect(collapsed).toMatchObject({
    className: expect.stringContaining('MaskIconChevronRight'),
    'data-index': 3,
    role: 'button',
  })
  expect(collapsed.ariaLabel).not.toBe(expanded.ariaLabel)
})
