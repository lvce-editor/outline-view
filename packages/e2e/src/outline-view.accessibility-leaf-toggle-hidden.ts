import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.accessibility-leaf-toggle-hidden'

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
  const leafToggle = Locator('.OutlineItem').nth(1).locator('.OutlineToggle')
  await expect(leafToggle).toHaveAttribute('role', 'none')
  await expect(leafToggle).toHaveAttribute('aria-label', null)
  await expect(leafToggle).toHaveAttribute('class', 'OutlineToggle')
}
