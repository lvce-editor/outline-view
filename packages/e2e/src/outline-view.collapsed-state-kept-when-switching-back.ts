import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.collapsed-state-kept-when-switching-back'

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
    {
      content: `class Alpha
`,
      uri: `${tmpDir}/other.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/greeter.outline`)

  await SideBar.open('Outline')
  const items = Locator('.OutlineItem')
  await expect(items).toHaveCount(5)
  await Outline.handleClickToggle(0)
  await expect(items).toHaveCount(3)
  await Main.openUri(`${tmpDir}/other.outline`)
  const labels = Locator('.OutlineItem .OutlineLabel')
  await expect(labels).toHaveText('Alpha')

  // act
  await Main.openUri(`${tmpDir}/greeter.outline`)

  // assert
  await expect(items).toHaveCount(3)
  const item0 = items.nth(0)
  await expect(item0).toHaveAttribute('aria-label', 'Greeter')
  await expect(item0).toHaveAttribute('aria-expanded', 'false')
}
