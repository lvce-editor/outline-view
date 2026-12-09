import { execa } from 'execa'
import { join } from 'node:path'
import { root } from './root.ts'

const e2ePath = join(root, 'packages', 'e2e')
const e2eExtensionPath = join(e2ePath, '.tmp', 'extension')
const serverPath = join(root, 'packages', 'server', 'src', 'server.js')

const main = async (): Promise<void> => {
  // The e2e tests need the test extension that provides document symbols for `.outline` files.
  await execa('node', [join(e2ePath, 'scripts', 'prepare-extension.ts')], {
    cwd: e2ePath,
    stdio: 'inherit',
  })
  await Promise.all([
    execa('npm', ['run', 'build:watch'], {
      cwd: root,
      stdio: 'inherit',
    }),
    // Use the same server entry and extension as the e2e tests, so that the locally built outline view worker is linked.
    execa('node', [serverPath, `--test-path=${e2ePath}`, `--only-extension=${e2eExtensionPath}`], {
      cwd: root,
      stdio: 'inherit',
    }),
  ])
}

void main()
