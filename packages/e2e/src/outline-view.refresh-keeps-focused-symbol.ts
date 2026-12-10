import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.refresh-keeps-focused-symbol'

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
  await Editor.setText('function extra\nclass Greeter\n  method greet\n  property name\nfunction main\nconstant answer\n')

  // act
  await Outline.refresh()

  // assert
  await expect(items).toHaveCount(6)
  const label0 = items.nth(0).locator('.OutlineLabel')
  await expect(label0).toHaveText('extra')
  await expect(activeItem).toHaveCount(1)
  await expect(activeItem).toHaveAttribute('aria-label', 'answer')
}
