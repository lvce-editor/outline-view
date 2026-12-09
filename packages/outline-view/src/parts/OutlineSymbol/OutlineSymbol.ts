export interface OutlineSymbol {
  readonly children: readonly OutlineSymbol[]
  readonly columnIndex: number
  readonly detail: string
  readonly key: string
  readonly kind: string
  readonly name: string
  readonly rowIndex: number
}
