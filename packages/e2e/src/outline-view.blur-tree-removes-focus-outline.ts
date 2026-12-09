import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.blur-tree-removes-focus-outline'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `class Greeter
  method greet
  property name
function main
constant answer
`,
      uri: `${tmpDir}/greeter.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/greeter.outline`)

  await SideBar.open('Outline')
  const tree = Locator('.OutlineTree')
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(5)
  await Command.execute('Outline.handleFocus')
  await expect(tree).toHaveClass('OutlineTreeFocused')

  // act
  await Command.execute('Outline.handleBlur')

  // assert
  await expect(tree).toHaveAttribute('class', 'OutlineTree')
  const focusedItem = Locator('.OutlineItem.OutlineItemFocused')
  await expect(focusedItem).toHaveCount(0)
  const activeItem = Locator('.OutlineItem.TreeItemActive')
  await expect(activeItem).toHaveAttribute('aria-label', 'Greeter')
}
