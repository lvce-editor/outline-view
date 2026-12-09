import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.empty-document'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: '',
      uri: `${tmpDir}/blank.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/blank.outline`)

  // act
  await SideBar.open('Outline')

  // assert
  const message = Locator('.OutlineMessage')
  await expect(message).toHaveText('No symbols found in document.')
}
