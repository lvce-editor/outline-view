import type { DocumentSymbol, DocumentSymbolTextDocument } from '@lvce-editor/api'
import { activate, registerDocumentSymbolProvider } from '@lvce-editor/api'

// Each non-empty line of an `.outline` document declares one symbol:
//
//   <indentation><kind> <name>[ : <detail>]
//
// Two spaces of indentation nest a symbol under the previous less-indented symbol.
// The directives `!error <message>`, `!empty` and `!invalid` let tests exercise provider failures.

interface MutableSymbol {
  children: MutableSymbol[]
  detail?: string
  endOffset: number
  kind: string
  name: string
  selectionEndOffset: number
  selectionStartOffset: number
  startOffset: number
}

interface StackEntry {
  readonly indent: number
  readonly symbol: MutableSymbol
}

const linePattern = /^( *)(\S+) ([^:]+?)(?: : (.+))?$/

const parseSymbols = (text: string): readonly DocumentSymbol[] => {
  const roots: MutableSymbol[] = []
  const stack: StackEntry[] = []
  let lineStart = 0
  for (const line of text.split('\n')) {
    const match = linePattern.exec(line)
    if (match) {
      const [, indentation, kind, name, detail] = match
      const indent = indentation.length
      const startOffset = lineStart + indent
      const selectionStartOffset = startOffset + kind.length + 1
      const symbol: MutableSymbol = {
        children: [],
        endOffset: lineStart + line.length,
        kind,
        name,
        selectionEndOffset: selectionStartOffset + name.length,
        selectionStartOffset,
        startOffset,
      }
      if (detail) {
        symbol.detail = detail
      }
      while (stack.length > 0 && stack.at(-1)!.indent >= indent) {
        stack.pop()
      }
      const parent = stack.at(-1)
      if (parent) {
        parent.symbol.children.push(symbol)
      } else {
        roots.push(symbol)
      }
      stack.push({ indent, symbol })
    }
    lineStart += line.length + 1
  }
  return roots
}

const provideDocumentSymbols = (textDocument: DocumentSymbolTextDocument): readonly DocumentSymbol[] => {
  const { text } = textDocument
  const firstLine = text.split('\n', 1)[0]
  if (firstLine.startsWith('!error ')) {
    throw new Error(firstLine.slice('!error '.length))
  }
  if (firstLine === '!empty') {
    return []
  }
  if (firstLine === '!invalid') {
    return [{ kind: 'class' } as unknown as DocumentSymbol]
  }
  return parseSymbols(text)
}

// Register before activating: the extension api snapshots its command map when the rpc connections are created.
registerDocumentSymbolProvider({
  id: 'outline-test',
  languageId: 'outline-test',
  provideDocumentSymbols,
})

await activate()
