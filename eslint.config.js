import { defineConfig } from 'eslint/config'
import * as config from '@lvce-editor/eslint-config'

export default defineConfig([
  {
    ignores: ['**/.tmp/**'],
  },
  ...config.default,
  ...config.recommendedVirtualDom,
  ...config.recommendedVirtualDomStrict,
  ...config.recommendedRegex,
  ...config.recommendedTsconfig,
  ...config.recommendedActions,
  {
    rules: {
      'sonarjs/assertions-in-tests': 'off',
      'sonarjs/prefer-specific-assertions': 'off',
    },
  },
  {
    files: ['packages/outline-view/test/**/*.ts'],
    rules: {
      'virtual-dom/no-inline-event-handlers': 'off',
      'virtual-dom/prefer-constants': 'off',
      'virtual-dom/prefer-merge-class-names': 'off',
      'virtual-dom/prefer-state-destructuring': 'off',
    },
  },
  {
    files: ['packages/e2e/**/*.ts'],
    rules: {
      '@typescript-eslint/prefer-readonly-parameter-types': 'off',
    },
  },
  {
    // The test extension and its build script run outside the e2e test runtime.
    files: ['packages/e2e/extension/**/*.ts', 'packages/e2e/scripts/**/*.ts'],
    rules: {
      'e2e/no-imports': 'off',
      'e2e/prefer-direct-api-destructuring': 'off',
    },
  },
])
