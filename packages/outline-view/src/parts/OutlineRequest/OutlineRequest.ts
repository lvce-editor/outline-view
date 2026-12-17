const latestRequestByUid = new Map<number, number>()

export const startRequest = (uid: number): number => {
  const request = (latestRequestByUid.get(uid) || 0) + 1
  latestRequestByUid.set(uid, request)
  return request
}

export const isLatestRequest = (uid: number, request: number): boolean => {
  return latestRequestByUid.get(uid) === request
}

export const removeRequests = (uid: number): void => {
  latestRequestByUid.delete(uid)
}
