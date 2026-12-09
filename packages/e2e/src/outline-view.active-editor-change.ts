import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.active-editor-change'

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
      content: `class Beta
function gamma
`,
      uri: `${tmpDir}/b.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/a.outline`)

  await SideBar.open('Outline')
  const labels = Locator('.OutlineItem .OutlineLabel')
  await expect(labels).toHaveCount(1)
  const label0 = labels.nth(0)
  await expect(label0).toHaveText('Alpha')

  // act
  await Main.openUri(`${tmpDir}/b.outline`)

  // assert
  await expect(labels).toHaveCount(2)
  await expect(label0).toHaveText('Beta')
  const label1 = labels.nth(1)
  await expect(label1).toHaveText('gamma')
}
