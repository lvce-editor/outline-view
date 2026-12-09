import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.no-provider'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `class Greeter
`,
      uri: `${tmpDir}/notes.txt`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/notes.txt`)

  // act
  await SideBar.open('Outline')

  // assert
  const message = Locator('.OutlineMessage')
  await expect(message).toHaveText('The active editor cannot provide outline information.')
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(0)
}
