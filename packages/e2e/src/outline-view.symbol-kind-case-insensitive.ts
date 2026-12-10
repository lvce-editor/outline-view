import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.symbol-kind-case-insensitive'

export const test: Test = async ({ expect, FileSystem, Locator, Main, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `CLASS sym0
Function sym1
METHOD sym2
Interface sym3
`,
      uri: `${tmpDir}/case.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/case.outline`)

  // act
  await SideBar.open('Outline')

  // assert
  const icons = Locator('.OutlineItem .OutlineSymbolIcon')
  await expect(icons).toHaveCount(4)
  const icon0 = icons.nth(0)
  await expect(icon0).toHaveClass('OutlineSymbolIconClass')
  const icon1 = icons.nth(1)
  await expect(icon1).toHaveClass('OutlineSymbolIconFunction')
  const icon2 = icons.nth(2)
  await expect(icon2).toHaveClass('OutlineSymbolIconMethod')
  const icon3 = icons.nth(3)
  await expect(icon3).toHaveClass('OutlineSymbolIconInterface')
}
