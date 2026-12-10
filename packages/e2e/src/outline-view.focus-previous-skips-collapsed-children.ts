import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.focus-previous-skips-collapsed-children'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Outline, SideBar, Workspace }) => {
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
  await Outline.handleClickToggle(0)
  await expect(items).toHaveCount(3)
  await Outline.focusLast()
  await Outline.focusPrevious()
  const activeItem = Locator('.OutlineItem.TreeItemActive')
  await expect(activeItem).toHaveAttribute('aria-label', 'main')

  // act
  await Outline.focusPrevious()

  // assert
  await expect(activeItem).toHaveAttribute('aria-label', 'Greeter')
}
