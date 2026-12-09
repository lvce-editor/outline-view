import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.collapse-nested-keeps-sibling-expanded'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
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

  // act
  await Command.execute('Outline.handleClickToggle', '1')

  // assert
  await expect(items).toHaveCount(4)
  const item0 = items.nth(0)
  await expect(item0).toHaveAttribute('aria-expanded', 'true')
  const item1 = items.nth(1)
  await expect(item1).toHaveAttribute('aria-expanded', 'false')
  const item2Label = items.nth(2).locator('.OutlineLabel')
  await expect(item2Label).toHaveText('helper')
  const item3Label = items.nth(3).locator('.OutlineLabel')
  await expect(item3Label).toHaveText('version')
}
