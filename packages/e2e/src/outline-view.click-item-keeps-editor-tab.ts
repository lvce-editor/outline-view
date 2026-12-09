import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.click-item-keeps-editor-tab'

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
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(5)

  // act
  await Command.execute('Outline.handleClickItem', '2')

  // assert
  const tabs = Locator('.MainTab')
  await expect(tabs).toHaveCount(1)
  const tab0 = tabs.nth(0)
  await expect(tab0).toHaveAttribute('aria-selected', 'true')
}
