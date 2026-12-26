import { resolve } from 'node:path'

import { defineConfig } from 'vitest/config'

export default defineConfig({
  oxc: { jsx: { runtime: 'automatic' } },
  test: {
    // Los smoke tests de scripts usan node:test y se ejecutan tras la build.
    exclude: ['**/node_modules/**', 'src/tests/**', 'scripts/**/*.test.mjs'],
    environment: 'node',
    setupFiles: ['./src/tests/setup.ts'],
    environmentOptions: { jsdom: { url: 'https://doscientos.test/' } },
  },
  resolve: {
    alias: {
      '~': resolve(import.meta.dirname, 'src'),
    },
  },
})
