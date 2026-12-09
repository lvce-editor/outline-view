import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.provider-error'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `!error symbol provider exploded
`,
      uri: `${tmpDir}/broken.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/broken.outline`)

  // act
  await SideBar.open('Outline')

  // assert
  const message = Locator('.OutlineMessage')
  await expect(message).toBeVisible()
  await expect(message).toContainText('symbol provider exploded')
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(0)
}
