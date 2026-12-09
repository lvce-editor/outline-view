import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.click-nested-item-reveals-symbol'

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

  // act
  await Command.execute('Outline.handleClickItem', '1')

  // assert
  await Editor.shouldHaveSelections(new Uint32Array([1, 9, 1, 9]))
}
