import { expect, test } from '@jest/globals'
import { RendererProcess } from '@lvce-editor/rpc-registry'
import * as OutlineRendererProcess from '../src/parts/RendererProcess/RendererProcess.ts'

test('sets the renderer process rpc', async () => {
  const calls: (readonly unknown[])[] = []
  const rpc = {
    invoke: (...args: readonly unknown[]): Promise<string> => {
      calls.push(args)
      return Promise.resolve('ok')
    },
  }
  OutlineRendererProcess.set(rpc as never)
  expect(await RendererProcess.invoke('Test.method', 1)).toBe('ok')
  expect(calls).toStrictEqual([['Test.method', 1]])
})
