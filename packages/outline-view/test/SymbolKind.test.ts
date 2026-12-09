import { expect, test } from '@jest/globals'
import { getSymbolKind } from '../src/parts/SymbolKind/SymbolKind.ts'

test('maps typescript kinds', () => {
  expect(getSymbolKind('class')).toBe('Class')
  expect(getSymbolKind('local function')).toBe('Function')
  expect(getSymbolKind('CONST')).toBe('Constant')
  expect(getSymbolKind('enum member')).toBe('EnumMember')
})

test('maps numeric lsp kinds', () => {
  expect(getSymbolKind(5)).toBe('Class')
  expect(getSymbolKind(12)).toBe('Function')
  expect(getSymbolKind(26)).toBe('TypeParameter')
})

test('falls back to misc', () => {
  expect(getSymbolKind('unknown')).toBe('Misc')
  expect(getSymbolKind(99)).toBe('Misc')
  expect(getSymbolKind(undefined)).toBe('Misc')
})
