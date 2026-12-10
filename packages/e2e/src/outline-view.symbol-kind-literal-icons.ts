import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.symbol-kind-literal-icons'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `string sym0
number sym1
boolean sym2
array sym3
object sym4
key sym5
null sym6
field sym7
event sym8
operator sym9
struct sym10
namespace sym11
file sym12
`,
      uri: `${tmpDir}/literals.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/literals.outline`)

  // act
  await SideBar.open('Outline')

  // assert
  const icons = Locator('.OutlineItem .OutlineSymbolIcon')
  await expect(icons).toHaveCount(13)
  const icon0 = icons.nth(0)
  await expect(icon0).toHaveClass('OutlineSymbolIconString')
  const icon1 = icons.nth(1)
  await expect(icon1).toHaveClass('OutlineSymbolIconNumber')
  const icon2 = icons.nth(2)
  await expect(icon2).toHaveClass('OutlineSymbolIconBoolean')
  const icon3 = icons.nth(3)
  await expect(icon3).toHaveClass('OutlineSymbolIconArray')
  const icon4 = icons.nth(4)
  await expect(icon4).toHaveClass('OutlineSymbolIconObject')
  const icon5 = icons.nth(5)
  await expect(icon5).toHaveClass('OutlineSymbolIconKey')
  const icon6 = icons.nth(6)
  await expect(icon6).toHaveClass('OutlineSymbolIconNull')
  const icon7 = icons.nth(7)
  await expect(icon7).toHaveClass('OutlineSymbolIconField')
  const icon8 = icons.nth(8)
  await expect(icon8).toHaveClass('OutlineSymbolIconEvent')
  const icon9 = icons.nth(9)
  await expect(icon9).toHaveClass('OutlineSymbolIconOperator')
  const icon10 = icons.nth(10)
  await expect(icon10).toHaveClass('OutlineSymbolIconStruct')
  const icon11 = icons.nth(11)
  await expect(icon11).toHaveClass('OutlineSymbolIconNamespace')
  const icon12 = icons.nth(12)
  await expect(icon12).toHaveClass('OutlineSymbolIconFile')
}
