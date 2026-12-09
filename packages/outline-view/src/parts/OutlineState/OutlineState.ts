import type { OutlineItem } from '../OutlineItem/OutlineItem.ts'
import type { OutlineSymbol } from '../OutlineSymbol/OutlineSymbol.ts'

export interface OutlineState {
  readonly applicationId?: string
  readonly assetDir: string
  readonly collapsedKeys: readonly string[]
  readonly domRendered: boolean
  readonly focusedIndex: number
  readonly hasFocus: boolean
  readonly height: number
  readonly itemHeight: number
  readonly items: readonly OutlineItem[]
  readonly languageId: string
  readonly loaded: boolean
  readonly message: string
  readonly platform: number
  readonly scrollTop: number
  readonly symbols: readonly OutlineSymbol[]
  readonly uid: number
  readonly uri: string
  readonly width: number
  readonly x: number
  readonly y: number
}
