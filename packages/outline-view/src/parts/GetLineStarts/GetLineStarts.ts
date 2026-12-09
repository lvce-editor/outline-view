export const getLineStarts = (text: string): readonly number[] => {
  const lineStarts = [0]
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '\n') {
      lineStarts.push(i + 1)
    }
  }
  return lineStarts
}
