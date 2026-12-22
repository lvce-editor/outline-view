import { expect, test } from '@jest/globals'
import { PlainMessagePortRpc } from '@lvce-editor/rpc'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import { commandMap } from '../src/parts/CommandMap/CommandMap.ts'
import { handleMessagePort } from '../src/parts/HandleMessagePort/HandleMessagePort.ts'

const createClient = (port: MessagePort): ReturnType<typeof PlainMessagePortRpc.create> => {
  return PlainMessagePortRpc.create({ commandMap: {}, messagePort: port })
}

test('executes viewlet commands on the outline and requests a render', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({
    'Viewlet.requestRender': () => {},
  })
  const calls: unknown[] = []
  const handlers = {
    'Outline.focusNext': (uid: number, ...args: readonly unknown[]): void => {
      calls.push([uid, ...args])
    },
  }
  const channel = new MessageChannel()
  await handleMessagePort(channel.port1, handlers, false)
  const client = await createClient(channel.port2)
  await client.invoke('Viewlet.executeViewletCommand', 7, 'focusNext', 'x')
  expect(calls).toStrictEqual([[7, 'x']])
  expect(rendererRpc.invocations).toStrictEqual([['Viewlet.requestRender', 7]])
  channel.port1.close()
  channel.port2.close()
})

test('rejects unknown viewlet commands', async () => {
  using rendererRpc = RendererWorker.registerMockRpc({
    'Viewlet.requestRender': () => {},
  })
  const channel = new MessageChannel()
  await handleMessagePort(channel.port1, {}, false)
  const client = await createClient(channel.port2)
  await expect(client.invoke('Viewlet.executeViewletCommand', 7, 'missing')).rejects.toThrow('Viewlet command not found: missing')
  expect(rendererRpc.invocations).toStrictEqual([])
  channel.port1.close()
  channel.port2.close()
})

test('exposes the message port handler through the command map', async () => {
  const channel = new MessageChannel()
  await expect(commandMap['Outline.handleMessagePort'](channel.port1)).resolves.toBeUndefined()
  channel.port1.close()
  channel.port2.close()
})
