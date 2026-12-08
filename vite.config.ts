import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const BUILD = new Date(Date.now() + 7 * 3600e3).toISOString().slice(5, 16).replace('T', ' ')

export default defineConfig({
  base: './',
  plugins: [react(), {
    // version.json: máy đang mở bản cũ sẽ tự tải bản mới
    name: 'version-file',
    generateBundle() { this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ v: BUILD }) }) },
  }],
  // hiện ngày giờ bản dựng ở màn hình đầu để biết máy đã tải bản mới chưa
  define: { __BUILD__: JSON.stringify(BUILD) },
  build: { chunkSizeWarningLimit: 900 },
})
