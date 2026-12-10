import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.focus-parent-or-collapse-twice-collapses-parent'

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
  await expect(items).toHaveCount(5)
  await Outline.focusFirst()
  await Outline.focusNext()
  await Outline.focusParentOrCollapse()
  const activeItem = Locator('.OutlineItem.TreeItemActive')
  await expect(activeItem).toHaveAttribute('aria-label', 'Greeter')
  await expect(items).toHaveCount(5)

  // act
  await Outline.focusParentOrCollapse()

  // assert
  await expect(items).toHaveCount(3)
  await expect(activeItem).toHaveAttribute('aria-label', 'Greeter')
  await expect(activeItem).toHaveAttribute('aria-expanded', 'false')
}
