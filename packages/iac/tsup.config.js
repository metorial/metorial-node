import { defineConfig } from 'tsup';

export default defineConfig([
  {
    entry: ['src/index.ts'],
    format: ['esm', 'cjs'],
    splitting: false,
    sourcemap: true,
    clean: true,
    bundle: true,
    dts: true
  },
  {
    entry: ['src/cli.ts'],
    format: ['esm'],
    splitting: false,
    banner: { js: '#!/usr/bin/env node' }
  }
]);
