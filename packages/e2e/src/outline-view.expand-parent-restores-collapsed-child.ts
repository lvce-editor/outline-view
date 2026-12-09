import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.expand-parent-restores-collapsed-child'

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
  await Command.execute('Outline.handleClickToggle', '1')
  await expect(items).toHaveCount(4)
  await Command.execute('Outline.handleClickToggle', '0')
  await expect(items).toHaveCount(2)

  // act
  await Command.execute('Outline.handleClickToggle', '0')

  // assert
  await expect(items).toHaveCount(4)
  const item1 = items.nth(1)
  await expect(item1).toHaveAttribute('aria-expanded', 'false')
  const item2Label = items.nth(2).locator('.OutlineLabel')
  await expect(item2Label).toHaveText('helper')
}
