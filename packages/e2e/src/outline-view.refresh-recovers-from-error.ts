import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.refresh-recovers-from-error'

export const test: Test = async ({ Command, Editor, expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `!error temporary failure
`,
      uri: `${tmpDir}/broken.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/broken.outline`)

  await SideBar.open('Outline')
  const message = Locator('.OutlineMessage')
  await expect(message).toContainText('temporary failure')
  await Editor.setText('function recovered\n')

  // act
  await Command.execute('Outline.refresh')

  // assert
  await expect(message).toHaveCount(0)
  const labels = Locator('.OutlineItem .OutlineLabel')
  await expect(labels).toHaveText('recovered')
}
