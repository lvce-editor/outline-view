import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const workerPath = fileURLToPath(new URL('../../../.tmp/dist', import.meta.url))
process.argv.push(`--link=${workerPath}`)

// Load the test-worker version installed for e2e tests instead of the one bundled with the server.
const testWorkerMainPath = fileURLToPath(import.meta.resolve('@lvce-editor/test-worker'))
process.argv.push(`--link=${dirname(dirname(testWorkerMainPath))}`)

await import('@lvce-editor/server/bin/server.js')
