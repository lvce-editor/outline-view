import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.show-symbols'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `class Greeter
  method greet
  property name
function main
constant answer
`,
      uri: `${tmpDir}/greeter.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/greeter.outline`)

  // act
  await SideBar.open('Outline')

  // assert
  const labels = Locator('.OutlineItem .OutlineLabel')
  await expect(labels).toHaveCount(5)
  const label0 = labels.nth(0)
  await expect(label0).toHaveText('Greeter')
  const label1 = labels.nth(1)
  await expect(label1).toHaveText('greet')
  const label2 = labels.nth(2)
  await expect(label2).toHaveText('name')
  const label3 = labels.nth(3)
  await expect(label3).toHaveText('main')
  const label4 = labels.nth(4)
  await expect(label4).toHaveText('answer')
}
