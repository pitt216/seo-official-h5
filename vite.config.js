import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'

export default defineConfig(() => {
  const isSsrBuild = process.argv.includes('--ssr')

  return {
    build: {
      manifest: !isSsrBuild,
      copyPublicDir: !isSsrBuild,
      outDir: 'dist',
      rollupOptions: {
        output: {
        },
      },
    },
    plugins: [
      vue(),
      vueJsx(),
    ],
    base: '/',
    server: {
      host: '127.0.0.1',
      port: 8081,
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
