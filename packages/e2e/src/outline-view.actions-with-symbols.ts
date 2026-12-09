import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.actions-with-symbols'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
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

  // act
  await SideBar.open('Outline')

  // assert
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(5)
  const collapseAll = Locator('.Actions .IconButton[name="collapseAll"]')
  const refresh = Locator('.Actions .IconButton[name="refresh"]')
  await expect(collapseAll).toBeVisible()
  await expect(collapseAll).toHaveAttribute('title', 'Collapse All')
  await expect(refresh).toBeVisible()
  await expect(refresh).toHaveAttribute('title', 'Refresh')
}
