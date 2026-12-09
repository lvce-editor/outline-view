import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.keyboard-end-and-home'

export const test: Test = async ({ Command, expect, FileSystem, KeyBoard, Locator, Main, SideBar, Workspace }) => {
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
  await Command.execute('Outline.handleFocus')

  // act
  await KeyBoard.press('End')

  // assert
  const focusedItem = Locator('.OutlineItem.OutlineItemFocused')
  await expect(focusedItem).toHaveAttribute('aria-label', 'answer')

  // act
  await KeyBoard.press('Home')

  // assert
  await expect(focusedItem).toHaveAttribute('aria-label', 'Greeter')
}
