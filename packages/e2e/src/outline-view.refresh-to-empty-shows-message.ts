import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.refresh-to-empty-shows-message'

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
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(5)
  await Editor.setText('')

  // act
  await Command.execute('Outline.refresh')

  // assert
  await expect(items).toHaveCount(0)
  const message = Locator('.OutlineMessage')
  await expect(message).toHaveText('No symbols found in document.')
  const collapseAllButton = Locator('.Actions .IconButton[name="collapseAll"]')
  await expect(collapseAllButton).toHaveCount(0)
}
