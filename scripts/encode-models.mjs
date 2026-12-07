// Tạo bản base64 ".glb.txt" cho mọi file .glb trong public/models (trang Claude không phục vụ đuôi .glb)
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
const dir = new URL('../public/models/', import.meta.url)
for (const f of readdirSync(dir).filter((n) => n.endsWith('.glb'))) {
  writeFileSync(new URL(f + '.txt', dir), readFileSync(new URL(f, dir)).toString('base64'))
  console.log('encoded', f)
}
