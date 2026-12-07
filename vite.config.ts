import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [react()],
  // hiện ngày giờ bản dựng ở màn hình đầu để biết máy đã tải bản mới chưa
  define: { __BUILD__: JSON.stringify(new Date(Date.now() + 7 * 3600e3).toISOString().slice(5, 16).replace('T', ' ')) },
  build: { chunkSizeWarningLimit: 900 },
})
