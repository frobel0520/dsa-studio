import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['site/visualizers/**/__tests__/**/*.test.ts'],
    environment: 'node'
  }
})
