import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.close-editor-shows-no-editor-message'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `class Alpha
`,
      uri: `${tmpDir}/a.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/a.outline`)

  await SideBar.open('Outline')
  const labels = Locator('.OutlineItem .OutlineLabel')
  await expect(labels).toHaveText('Alpha')

  // act
  await Main.closeAllEditors()

  // assert
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(0)
  const message = Locator('.OutlineMessage')
  await expect(message).toHaveText('There are no editors open that can provide outline information.')
}
