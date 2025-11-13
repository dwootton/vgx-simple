import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@vgx/components': resolve(__dirname, './modules/components/src/index.ts'),
      '@vgx/vgx': resolve(__dirname, './modules/vgx/src/index.ts'),
    },
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['modules/**/tests/**/*.test.ts'],
  },
});
