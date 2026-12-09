import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.accessibility-toggle-label'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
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
  const toggle = Locator('.OutlineItem').nth(0).locator('.OutlineToggle')
  await expect(toggle).toHaveAttribute('role', 'button')
  await expect(toggle).toHaveAttribute('aria-label', 'Collapse')

  // act
  await Command.execute('Outline.handleClickToggle', '0')

  // assert
  await expect(toggle).toHaveAttribute('aria-label', 'Expand')
}
