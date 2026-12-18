import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.keyboard-arrow-left-collapses'

export const test: Test = async ({ expect, FileSystem, KeyBoard, Locator, Main, Outline, SideBar, Workspace }) => {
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
  await Outline.handleFocus()
  const focusedItem = Locator('.OutlineItem.OutlineItemFocused')
  await expect(focusedItem).toHaveAttribute('aria-label', 'Greeter')

  // act
  await KeyBoard.press('ArrowLeft')

  // assert
  await expect(items).toHaveCount(3)
  const item0 = items.nth(0)
  await expect(item0).toHaveAttribute('aria-expanded', 'false')
}
