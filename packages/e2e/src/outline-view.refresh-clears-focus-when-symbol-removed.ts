import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.refresh-clears-focus-when-symbol-removed'

export const test: Test = async ({ Editor, expect, FileSystem, Locator, Main, Outline, SideBar, Workspace }) => {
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
  await Outline.focusLast()
  const activeItem = Locator('.OutlineItem.TreeItemActive')
  await expect(activeItem).toHaveAttribute('aria-label', 'answer')
  await Editor.setText('class Greeter\n  method greet\n  property name\nfunction main\n')

  // act
  await Outline.refresh()

  // assert
  await expect(items).toHaveCount(4)
  await expect(activeItem).toHaveCount(0)
}
