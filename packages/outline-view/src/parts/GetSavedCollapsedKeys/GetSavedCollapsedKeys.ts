export const getSavedCollapsedKeys = (savedState: unknown): readonly string[] => {
  if (!savedState || typeof savedState !== 'object') {
    return []
  }
  const { collapsedKeys } = savedState as { readonly collapsedKeys?: unknown }
  if (!Array.isArray(collapsedKeys)) {
    return []
  }
  return collapsedKeys.filter((key): key is string => typeof key === 'string')
}
