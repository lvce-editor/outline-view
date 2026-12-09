import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.collapse-all-keeps-focus-on-visible-parent'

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
  await Command.execute('Outline.focusFirst')
  await Command.execute('Outline.focusNext')
  await Command.execute('Outline.focusNext')
  await Command.execute('Outline.focusNext')

  // act
  await Command.execute('Outline.collapseAll')

  // assert
  await expect(items).toHaveCount(3)
  const activeItem = Locator('.OutlineItem.TreeItemActive')
  await expect(activeItem).toHaveAttribute('aria-label', 'main')
}
