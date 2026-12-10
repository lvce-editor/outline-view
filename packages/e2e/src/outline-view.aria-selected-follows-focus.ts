import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.aria-selected-follows-focus'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Outline, SideBar, Workspace }) => {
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
  await Outline.focusFirst()

  // act
  await Outline.focusNext()

  // assert
  const item0 = items.nth(0)
  await expect(item0).toHaveAttribute('aria-selected', 'false')
  const item1 = items.nth(1)
  await expect(item1).toHaveAttribute('aria-selected', 'true')
  const item2 = items.nth(2)
  await expect(item2).toHaveAttribute('aria-selected', 'false')
  const selectedItems = Locator('.OutlineItem[aria-selected="true"]')
  await expect(selectedItems).toHaveCount(1)
}
