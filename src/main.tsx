import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Trang web có thể bị trình duyệt giữ bản cũ vài phút: kiểm tra bản mới nhất, khác thì tải lại
fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' })
  .then((r) => r.json())
  .then(({ v }: { v: string }) => {
    if (!v || v === __BUILD__) return
    const u = new URL(location.href)
    if (u.searchParams.get('v') === v) return // đã thử tải lại rồi
    u.searchParams.set('v', v)
    location.replace(u.toString())
  })
  .catch(() => {})
