import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.focus-tree-focuses-first-item'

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

  // act
  await Command.execute('Outline.handleFocus')

  // assert
  await expect(tree).toHaveClass('OutlineTreeFocused')
  const focused = Locator('.OutlineItem.OutlineItemFocused')
  await expect(focused).toHaveCount(1)
  await expect(focused).toHaveAttribute('aria-label', 'Greeter')
}
