import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.active-editor-change-recovers-from-error'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `!error symbol provider exploded
`,
      uri: `${tmpDir}/broken.outline`,
    },
    {
      content: `class Alpha
  method run
`,
      uri: `${tmpDir}/good.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/broken.outline`)

  await SideBar.open('Outline')
  const message = Locator('.OutlineMessage')
  await expect(message).toContainText('symbol provider exploded')

  // act
  await Main.openUri(`${tmpDir}/good.outline`)

  // assert
  await expect(message).toHaveCount(0)
  const labels = Locator('.OutlineItem .OutlineLabel')
  await expect(labels).toHaveCount(2)
  const label0 = labels.nth(0)
  await expect(label0).toHaveText('Alpha')
  const label1 = labels.nth(1)
  await expect(label1).toHaveText('run')
}
