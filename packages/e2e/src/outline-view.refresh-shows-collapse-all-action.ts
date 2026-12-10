import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.refresh-shows-collapse-all-action'

export const test: Test = async ({ Editor, expect, FileSystem, Locator, Main, Outline, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `!empty
`,
      uri: `${tmpDir}/empty.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/empty.outline`)

  await SideBar.open('Outline')
  const message = Locator('.OutlineMessage')
  await expect(message).toHaveText('No symbols found in document.')
  const collapseAll = Locator('.Actions .IconButton[name="collapseAll"]')
  await expect(collapseAll).toHaveCount(0)
  await Editor.setText('class Greeter\n  method greet\n')

  // act
  await Outline.refresh()

  // assert
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(2)
  await expect(collapseAll).toBeVisible()
}
