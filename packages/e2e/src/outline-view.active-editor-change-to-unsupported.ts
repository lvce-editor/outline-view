import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.active-editor-change-to-unsupported'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `class Alpha
`,
      uri: `${tmpDir}/a.outline`,
    },
    {
      content: `plain text
`,
      uri: `${tmpDir}/notes.txt`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/a.outline`)

  await SideBar.open('Outline')
  const labels = Locator('.OutlineItem .OutlineLabel')
  await expect(labels).toHaveText('Alpha')

  // act
  await Main.openUri(`${tmpDir}/notes.txt`)

  // assert
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(0)
  const message = Locator('.OutlineMessage')
  await expect(message).toHaveText('The active editor cannot provide outline information.')
}
