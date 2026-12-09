import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.select-focused-reveals-symbol'

export const test: Test = async ({ Command, Editor, expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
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
  await Command.execute('Outline.focusLast')
  await Command.execute('Outline.focusPrevious')

  // act
  await Command.execute('Outline.selectFocused')

  // assert
  await Editor.shouldHaveSelections(new Uint32Array([3, 9, 3, 9]))
  const activeItem = Locator('.OutlineItem.TreeItemActive')
  await expect(activeItem).toHaveAttribute('aria-label', 'main')
}
