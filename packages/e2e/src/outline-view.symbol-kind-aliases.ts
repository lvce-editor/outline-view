import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.symbol-kind-aliases'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `const sym0
let sym1
var sym2
getter sym3
setter sym4
constructor sym5
alias sym6
type sym7
module sym8
package sym9
`,
      uri: `${tmpDir}/aliases.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/aliases.outline`)

  // act
  await SideBar.open('Outline')

  // assert
  const icons = Locator('.OutlineItem .OutlineSymbolIcon')
  await expect(icons).toHaveCount(10)
  const icon0 = icons.nth(0)
  await expect(icon0).toHaveClass('OutlineSymbolIconConstant')
  const icon1 = icons.nth(1)
  await expect(icon1).toHaveClass('OutlineSymbolIconVariable')
  const icon2 = icons.nth(2)
  await expect(icon2).toHaveClass('OutlineSymbolIconVariable')
  const icon3 = icons.nth(3)
  await expect(icon3).toHaveClass('OutlineSymbolIconProperty')
  const icon4 = icons.nth(4)
  await expect(icon4).toHaveClass('OutlineSymbolIconProperty')
  const icon5 = icons.nth(5)
  await expect(icon5).toHaveClass('OutlineSymbolIconMethod')
  const icon6 = icons.nth(6)
  await expect(icon6).toHaveClass('OutlineSymbolIconStruct')
  const icon7 = icons.nth(7)
  await expect(icon7).toHaveClass('OutlineSymbolIconStruct')
  const icon8 = icons.nth(8)
  await expect(icon8).toHaveClass('OutlineSymbolIconNamespace')
  const icon9 = icons.nth(9)
  await expect(icon9).toHaveClass('OutlineSymbolIconNamespace')
}
