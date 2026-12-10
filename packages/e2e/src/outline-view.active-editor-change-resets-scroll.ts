import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'outline-view.active-editor-change-resets-scroll'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Outline, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    {
      content: `function item0
function item1
function item2
function item3
function item4
function item5
function item6
function item7
function item8
function item9
function item10
function item11
function item12
function item13
function item14
function item15
function item16
function item17
function item18
function item19
function item20
function item21
function item22
function item23
function item24
function item25
function item26
function item27
function item28
function item29
function item30
function item31
function item32
function item33
function item34
function item35
function item36
function item37
function item38
function item39
function item40
function item41
function item42
function item43
function item44
function item45
function item46
function item47
function item48
function item49
function item50
function item51
function item52
function item53
function item54
function item55
function item56
function item57
function item58
function item59
function item60
function item61
function item62
function item63
function item64
function item65
function item66
function item67
function item68
function item69
function item70
function item71
function item72
function item73
function item74
function item75
function item76
function item77
function item78
function item79
function item80
function item81
function item82
function item83
function item84
function item85
function item86
function item87
function item88
function item89
function item90
function item91
function item92
function item93
function item94
function item95
function item96
function item97
function item98
function item99
function item100
function item101
function item102
function item103
function item104
function item105
function item106
function item107
function item108
function item109
function item110
function item111
function item112
function item113
function item114
function item115
function item116
function item117
function item118
function item119
function item120
function item121
function item122
function item123
function item124
function item125
function item126
function item127
function item128
function item129
function item130
function item131
function item132
function item133
function item134
function item135
function item136
function item137
function item138
function item139
function item140
function item141
function item142
function item143
function item144
function item145
function item146
function item147
function item148
function item149
function item150
function item151
function item152
function item153
function item154
function item155
function item156
function item157
function item158
function item159
function item160
function item161
function item162
function item163
function item164
function item165
function item166
function item167
function item168
function item169
function item170
function item171
function item172
function item173
function item174
function item175
function item176
function item177
function item178
function item179
function item180
function item181
function item182
function item183
function item184
function item185
function item186
function item187
function item188
function item189
function item190
function item191
function item192
function item193
function item194
function item195
function item196
function item197
function item198
function item199
`,
      uri: `${tmpDir}/many.outline`,
    },
    {
      content: `class Beta
`,
      uri: `${tmpDir}/small.outline`,
    },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/many.outline`)

  await SideBar.open('Outline')
  const items = Locator('.OutlineItem')
  const firstItem = items.nth(0)
  await expect(firstItem).toHaveAttribute('aria-label', 'item0')
  await Outline.handleWheel(0, 22 * 50)
  await expect(firstItem).toHaveAttribute('aria-label', 'item50')
  await Main.openUri(`${tmpDir}/small.outline`)
  await expect(firstItem).toHaveAttribute('aria-label', 'Beta')

  // act
  await Main.openUri(`${tmpDir}/many.outline`)

  // assert
  await expect(firstItem).toHaveAttribute('aria-label', 'item0')
  const scrollBarThumb = Locator('.OutlineScrollBarThumb')
  await expect(scrollBarThumb).toHaveCSS('top', '0px')
}
