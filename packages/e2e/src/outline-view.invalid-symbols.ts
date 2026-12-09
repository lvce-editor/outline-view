import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.invalid-symbols'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `!invalid
`,
      uri: `${tmpDir}/invalid.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/invalid.outline`)

  // act
  await SideBar.open('Outline')

  // assert
  const message = Locator('.OutlineMessage')
  await expect(message).toHaveText('No symbols found in document.')
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(0)
}
