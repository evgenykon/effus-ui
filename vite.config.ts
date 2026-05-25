import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig(({ mode }) => {
  const isDev = mode === 'development'
  const isPlayground = process.env.BUILD_PLAYGROUND === 'true'

  if (isDev || isPlayground) {
    return {
      plugins: [vue({
        template: {
          compilerOptions: {
            whitespace: 'preserve',
          },
        },
      })],
      root: resolve(__dirname, 'dev'),
      base: isPlayground ? '/effus-ui/' : '/',
      resolve: {
        alias: {
          '~': resolve(__dirname, 'src'),
        },
      },
      server: {
        port: 5173,
        host: '0.0.0.0',
        watch: {
          usePolling: true,
        },
      },
      build: isPlayground ? {
        outDir: resolve(__dirname, 'dev/dist'),
        emptyOutDir: true,
      } : undefined,
    }
  }

  return {
    plugins: [vue()],
    build: {
      lib: {
        entry: resolve(__dirname, 'src/index.ts'),
        name: 'EffusUi',
        formats: ['es', 'cjs'],
        fileName: (format) => format === 'es' ? 'index.js' : 'index.cjs',
      },
      rollupOptions: {
        external: ['vue'],
        output: {
          globals: {
            vue: 'Vue',
          },
        },
      },
      cssCodeSplit: false,
    },
  }
})
