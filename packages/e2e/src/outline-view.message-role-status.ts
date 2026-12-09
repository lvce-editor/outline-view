import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.message-role-status'

export const test: Test = async ({ expect, FileSystem, Locator, SideBar, Workspace }) => {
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

  // act
  await SideBar.open('Outline')

  // assert
  const message = Locator('.OutlineMessage')
  await expect(message).toHaveAttribute('role', 'status')
}
