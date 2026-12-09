import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.click-item-selects'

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
  await expect(items).toHaveCount(5)

  // act
  await Command.execute('Outline.handleClickItem', '3')

  // assert
  const item3 = items.nth(3)
  await expect(item3).toHaveClass('TreeItemActive')
  await expect(item3).toHaveAttribute('aria-selected', 'true')
  const activeItem = Locator('.OutlineItem.TreeItemActive')
  await expect(activeItem).toHaveCount(1)
}
