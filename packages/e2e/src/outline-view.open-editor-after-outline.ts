import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.open-editor-after-outline'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `class Alpha
  method run
`,
      uri: `${tmpDir}/a.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)

  await SideBar.open('Outline')
  const message = Locator('.OutlineMessage')
  await expect(message).toHaveText('There are no editors open that can provide outline information.')

  // act
  await Main.openUri(`${tmpDir}/a.outline`)

  // assert
  await expect(message).toHaveCount(0)
  const labels = Locator('.OutlineItem .OutlineLabel')
  await expect(labels).toHaveCount(2)
  const label0 = labels.nth(0)
  await expect(label0).toHaveText('Alpha')
  const label1 = labels.nth(1)
  await expect(label1).toHaveText('run')
}
