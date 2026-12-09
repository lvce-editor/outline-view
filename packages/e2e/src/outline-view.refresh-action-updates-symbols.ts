import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.refresh-action-updates-symbols'

export const test: Test = async ({ Command, Editor, expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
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

  await SideBar.open('Outline')
  const labels = Locator('.OutlineItem .OutlineLabel')
  await expect(labels).toHaveCount(5)
  await Editor.setText('function first\nfunction second\n')

  // act
  await Command.execute('Outline.refresh')

  // assert
  await expect(labels).toHaveCount(2)
  const label0 = labels.nth(0)
  await expect(label0).toHaveText('first')
  const label1 = labels.nth(1)
  await expect(label1).toHaveText('second')
}
