import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.symbol-kind-icons'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `class Greeter
method greet
function main
variable count
constant answer
interface Shape
enum Color
property size
custom helper
`,
      uri: `${tmpDir}/kinds.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/kinds.outline`)

  // act
  await SideBar.open('Outline')

  // assert
  const icons = Locator('.OutlineItem .OutlineSymbolIcon')
  await expect(icons).toHaveCount(9)
  const icon0 = icons.nth(0)
  await expect(icon0).toHaveClass('OutlineSymbolIconClass')
  const icon1 = icons.nth(1)
  await expect(icon1).toHaveClass('OutlineSymbolIconMethod')
  const icon2 = icons.nth(2)
  await expect(icon2).toHaveClass('OutlineSymbolIconFunction')
  const icon3 = icons.nth(3)
  await expect(icon3).toHaveClass('OutlineSymbolIconVariable')
  const icon4 = icons.nth(4)
  await expect(icon4).toHaveClass('OutlineSymbolIconConstant')
  const icon5 = icons.nth(5)
  await expect(icon5).toHaveClass('OutlineSymbolIconInterface')
  const icon6 = icons.nth(6)
  await expect(icon6).toHaveClass('OutlineSymbolIconEnum')
  const icon7 = icons.nth(7)
  await expect(icon7).toHaveClass('OutlineSymbolIconProperty')
  const icon8 = icons.nth(8)
  await expect(icon8).toHaveClass('OutlineSymbolIconMisc')
}
