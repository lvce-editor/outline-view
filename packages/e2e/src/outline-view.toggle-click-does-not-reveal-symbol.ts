import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.toggle-click-does-not-reveal-symbol'

export const test: Test = async ({ Editor, expect, FileSystem, Locator, Main, Outline, SideBar, Workspace }) => {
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
  await Editor.shouldHaveSelections(new Uint32Array([0, 0, 0, 0]))

  // act
  await Outline.handleClickToggle(0)

  // assert
  await expect(items).toHaveCount(3)
  await Editor.shouldHaveSelections(new Uint32Array([0, 0, 0, 0]))
}
