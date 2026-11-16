import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// A compilação vai para ../airmed, publicada em /financas-previa/airmed/.
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: { outDir: '../airmed', emptyOutDir: true },
})
