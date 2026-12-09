import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.duplicate-symbol-names'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `function render
function render
class render
  method render
`,
      uri: `${tmpDir}/duplicates.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/duplicates.outline`)

  // act
  await SideBar.open('Outline')

  // assert
  const labels = Locator('.OutlineItem .OutlineLabel')
  await expect(labels).toHaveCount(4)
  const label0 = labels.nth(0)
  await expect(label0).toHaveText('render')
  const label1 = labels.nth(1)
  await expect(label1).toHaveText('render')
  const label2 = labels.nth(2)
  await expect(label2).toHaveText('render')
  const label3 = labels.nth(3)
  await expect(label3).toHaveText('render')
}
