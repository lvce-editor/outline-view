import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.collapse-parent-hides-grandchildren'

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
  await Command.execute('Outline.handleClickToggle', '0')

  // assert
  await expect(items).toHaveCount(2)
  const item0Label = items.nth(0).locator('.OutlineLabel')
  await expect(item0Label).toHaveText('App')
  const item1Label = items.nth(1).locator('.OutlineLabel')
  await expect(item1Label).toHaveText('version')
}
