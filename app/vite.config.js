import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Byggir í ../vefur sem eina HTML-skrá svo síðan opnist beint úr skráarkerfi.
// news.js er vísvitandi utan bundle svo dagleg uppfærsla þurfi ekki endursmíði.
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  base: './',
  build: {
    outDir: '../vefur',
    emptyOutDir: true,
  },
})
