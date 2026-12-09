import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.actions-without-symbols'

export const test: Test = async ({ expect, FileSystem, Locator, SideBar, Workspace }) => {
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

  // act
  await SideBar.open('Outline')

  // assert
  const message = Locator('.OutlineMessage')
  await expect(message).toBeVisible()
  const refreshButton = Locator('.Actions .IconButton[name="refresh"]')
  await expect(refreshButton).toBeVisible()
  const collapseAllButton = Locator('.Actions .IconButton[name="collapseAll"]')
  await expect(collapseAllButton).toHaveCount(0)
}
