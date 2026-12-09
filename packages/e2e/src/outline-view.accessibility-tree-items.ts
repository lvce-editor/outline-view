import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.accessibility-tree-items'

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
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(5)
  const greeter = items.nth(0)
  await expect(greeter).toHaveAttribute('role', 'treeitem')
  await expect(greeter).toHaveAttribute('aria-label', 'Greeter')
  await expect(greeter).toHaveAttribute('aria-level', '1')
  await expect(greeter).toHaveAttribute('aria-posinset', '1')
  await expect(greeter).toHaveAttribute('aria-setsize', '3')
  await expect(greeter).toHaveAttribute('aria-expanded', 'true')
  const nameProperty = items.nth(2)
  await expect(nameProperty).toHaveAttribute('aria-level', '2')
  await expect(nameProperty).toHaveAttribute('aria-posinset', '2')
  await expect(nameProperty).toHaveAttribute('aria-setsize', '2')
  await expect(nameProperty).toHaveAttribute('aria-expanded', null)
  const answer = items.nth(4)
  await expect(answer).toHaveAttribute('aria-level', '1')
  await expect(answer).toHaveAttribute('aria-posinset', '3')
  await expect(answer).toHaveAttribute('aria-setsize', '3')
}
