import { build } from 'esbuild'
import { cp, mkdir, rm } from 'node:fs/promises'
import { join } from 'node:path'

const packageRoot = join(import.meta.dirname, '..')
const extensionDirectory = join(packageRoot, 'extension')
const outputDirectory = join(packageRoot, '.tmp', 'extension')

await rm(outputDirectory, { force: true, recursive: true })
await mkdir(outputDirectory, { recursive: true })
await cp(join(extensionDirectory, 'extension.json'), join(outputDirectory, 'extension.json'))

await build({
  bundle: true,
  entryPoints: [join(extensionDirectory, 'main.ts')],
  external: ['electron', 'node:*'],
  format: 'esm',
  outfile: join(outputDirectory, 'main.js'),
  platform: 'browser',
})
