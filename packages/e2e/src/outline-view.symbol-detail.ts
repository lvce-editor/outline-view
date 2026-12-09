import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.symbol-detail'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `function add : (a, b) => number
constant answer
`,
      uri: `${tmpDir}/detail.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/detail.outline`)

  // act
  await SideBar.open('Outline')

  // assert
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(2)
  const item0Label = items.nth(0).locator('.OutlineLabel')
  await expect(item0Label).toHaveText('add')
  const item0Detail = items.nth(0).locator('.OutlineDetail')
  await expect(item0Detail).toHaveText('(a, b) => number')
  const item1Detail = items.nth(1).locator('.OutlineDetail')
  await expect(item1Detail).toHaveCount(0)
}
