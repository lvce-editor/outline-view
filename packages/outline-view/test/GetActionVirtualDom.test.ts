import { expect, test } from '@jest/globals'
import { AriaRoles, VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import { getActionVirtualDom } from '../src/parts/GetActionVirtualDom/GetActionVirtualDom.ts'

test('renders a button and a mask icon for an action', () => {
  const dom = getActionVirtualDom({ command: 1, icon: 'Refresh', name: 'refresh', title: 'Refresh' })
  expect(dom).toStrictEqual([
    {
      ariaLabel: 'Refresh',
      childCount: 1,
      className: expect.any(String),
      name: 'refresh',
      onClick: 1,
      title: 'Refresh',
      type: VirtualDomElements.Button,
    },
    {
      childCount: 0,
      className: expect.stringContaining('Refresh'),
      role: AriaRoles.None,
      type: VirtualDomElements.Div,
    },
  ])
})
