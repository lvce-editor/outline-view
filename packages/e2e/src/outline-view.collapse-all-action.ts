import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.collapse-all-action'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Outline, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `namespace App
  class Greeter
    method greet
    method wave
  function helper
constant version
`,
      uri: `${tmpDir}/nested.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/nested.outline`)

  await SideBar.open('Outline')
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(6)
  const collapseAll = Locator('.Actions .IconButton[name="collapseAll"]')
  await expect(collapseAll).toBeVisible()

  // act
  await Outline.collapseAll()

  // assert
  await expect(items).toHaveCount(2)
  const item0 = items.nth(0)
  await expect(item0).toHaveAttribute('aria-expanded', 'false')
}
