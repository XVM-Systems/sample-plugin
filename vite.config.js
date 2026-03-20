import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  entry: resolve(__dirname, 'src/index.ts'),
  outDir: 'dist',
  filename: 'my-plugin.xvt',
  format: 'esm',
  platform: 'browser',
  minify: false,
  sourcemap: false,
})
