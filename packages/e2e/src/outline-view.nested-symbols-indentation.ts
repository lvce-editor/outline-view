import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.nested-symbols-indentation'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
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

  // act
  await SideBar.open('Outline')

  // assert
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(6)
  const item0 = items.nth(0)
  await expect(item0).toHaveCSS('padding-left', '4px')
  const item1 = items.nth(1)
  await expect(item1).toHaveCSS('padding-left', '12px')
  const item2 = items.nth(2)
  await expect(item2).toHaveCSS('padding-left', '20px')
  const item4 = items.nth(4)
  await expect(item4).toHaveCSS('padding-left', '12px')
  const item5 = items.nth(5)
  await expect(item5).toHaveCSS('padding-left', '4px')
}
