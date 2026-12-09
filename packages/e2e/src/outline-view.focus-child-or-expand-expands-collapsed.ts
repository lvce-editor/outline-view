import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.focus-child-or-expand-expands-collapsed'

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
  const items = Locator('.OutlineItem')
  await Command.execute('Outline.collapseAll')
  await expect(items).toHaveCount(3)
  await Command.execute('Outline.focusFirst')

  // act
  await Command.execute('Outline.focusChildOrExpand')

  // assert
  await expect(items).toHaveCount(5)
  const item0 = items.nth(0)
  await expect(item0).toHaveAttribute('aria-expanded', 'true')
  const activeItem = Locator('.OutlineItem.TreeItemActive')
  await expect(activeItem).toHaveAttribute('aria-label', 'Greeter')
}
