export interface OutlineItem {
  readonly columnIndex: number
  readonly depth: number
  readonly detail: string
  readonly expanded: boolean
  readonly hasChildren: boolean
  readonly key: string
  readonly kind: string
  readonly name: string
  readonly posInSet: number
  readonly rowIndex: number
  readonly setSize: number
}
