import { expect, test } from '@jest/globals'
import { getErrorMessage, isNoProviderError } from '../src/parts/GetErrorMessage/GetErrorMessage.ts'

test('returns the message of an Error', () => {
  expect(getErrorMessage(new Error('boom'))).toBe('boom')
})

test('stringifies non-Error values', () => {
  expect(getErrorMessage('plain failure')).toBe('plain failure')
  expect(getErrorMessage(42)).toBe('42')
})

test('detects missing document symbol providers', () => {
  expect(isNoProviderError(new Error('No document symbol provider found for typescript'))).toBe(true)
  expect(isNoProviderError('NO DOCUMENT SYMBOL PROVIDER FOUND')).toBe(true)
  expect(isNoProviderError(new Error('network timeout'))).toBe(false)
})
