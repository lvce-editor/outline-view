import { execFile } from 'node:child_process'
import { access, cp, mkdir, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { root } from './root.ts'

const pathPrefix = '/outline-view'

const e2ePath = join(root, 'packages', 'e2e')
const e2eExtensionPath = join(e2ePath, '.tmp', 'extension')

// The e2e tests need the test extension that provides document symbols for `.outline` files.
await promisify(execFile)(process.execPath, [join(e2ePath, 'scripts', 'prepare-extension.ts')], { cwd: e2ePath })

const sharedProcessUrl = import.meta.resolve('@lvce-editor/shared-process')

const sharedProcess = await import(sharedProcessUrl)

process.env.PATH_PREFIX = pathPrefix
const { commitHash } = await sharedProcess.exportStatic({
  root,
  extensionPath: e2eExtensionPath,
  testPath: e2ePath,
})

const workerPath = join(root, '.tmp', 'dist', 'dist', 'outlineViewWorkerMain.js')
await access(workerPath)

const outlineViewWorkerPath = join(root, 'dist', commitHash, 'packages', 'outline-view', 'dist', 'outlineViewWorkerMain.js')
await mkdir(dirname(outlineViewWorkerPath), { recursive: true })
await cp(workerPath, outlineViewWorkerPath)

// The e2e server links the installed test worker; the static suite needs the same version.
const testWorkerSourcePath = fileURLToPath(import.meta.resolve('@lvce-editor/test-worker'))
const testWorkerPath = join(root, 'dist', commitHash, 'packages', 'test-worker', 'dist', 'testWorkerMain.js')
await mkdir(dirname(testWorkerPath), { recursive: true })
await cp(testWorkerSourcePath, testWorkerPath)

const indexHtml = await readFile(join(root, 'dist', 'index.html'), 'utf8')
if (!indexHtml.includes(`${pathPrefix}/${commitHash}/`)) {
  throw new Error(`Expected static index.html to use path prefix ${pathPrefix}`)
}

await access(join(root, 'dist', 'tests', 'index.html'))

await cp(join(root, 'dist'), join(root, '.tmp', 'static'), { recursive: true })
