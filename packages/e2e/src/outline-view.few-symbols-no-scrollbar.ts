import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.few-symbols-no-scrollbar'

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
  const scrollBar = Locator('.OutlineScrollBar')
  await expect(scrollBar).toHaveCount(0)
}
