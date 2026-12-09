import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.collapse-via-toggle-click'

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
  await Command.execute('Outline.handleClickToggle', '0')

  // assert
  await expect(items).toHaveCount(3)
  const item0 = items.nth(0)
  await expect(item0).toHaveAttribute('aria-expanded', 'false')
  const item1Label = items.nth(1).locator('.OutlineLabel')
  await expect(item1Label).toHaveText('main')
  const item0Toggle = items.nth(0).locator('.OutlineToggle')
  await expect(item0Toggle).toHaveClass('MaskIconChevronRight')
}
