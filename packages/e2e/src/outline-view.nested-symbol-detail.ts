import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.nested-symbol-detail'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `class Greeter : greeting service
  method greet : (name: string) => void
  property count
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
  await expect(items).toHaveCount(3)
  const item0Detail = items.nth(0).locator('.OutlineDetail')
  await expect(item0Detail).toHaveText('greeting service')
  const item1Label = items.nth(1).locator('.OutlineLabel')
  await expect(item1Label).toHaveText('greet')
  const item1Detail = items.nth(1).locator('.OutlineDetail')
  await expect(item1Detail).toHaveText('(name: string) => void')
  const item2Detail = items.nth(2).locator('.OutlineDetail')
  await expect(item2Detail).toHaveCount(0)
}
