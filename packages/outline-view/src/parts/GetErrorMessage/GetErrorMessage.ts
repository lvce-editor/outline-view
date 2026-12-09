const noProviderRegex = /no document symbol provider found/i

export const isNoProviderError = (error: unknown): boolean => {
  return noProviderRegex.test(String(error))
}

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message
  }
  return String(error)
}
