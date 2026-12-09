// Kiểm tra thật trên trang đã đăng: 2 trình duyệt riêng, tạo phòng, vào phòng, đấu vài câu, đấu tiếp.
// Chạy: node e2e/live-pvp.mjs https://leminhdbchn-hary.github.io/WordE/
import { chromium } from 'playwright'
const BASE = process.argv[2] || 'https://leminhdbchn-hary.github.io/WordE/'
const ROUNDS = Number(process.argv[3] || 4)
const browser = await chromium.launch()
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a)
const mk = async (tag) => {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 } })
  const p = await c.newPage()
  p.on('pageerror', (e) => log(tag, 'PAGE ERROR', e.message))
  p.on('console', (m) => { if (m.type() === 'error') log(tag, 'console', m.text()) })
  p.on('websocket', (ws) => { log(tag, 'websocket', ws.url()); ws.on('close', () => log(tag, 'ws closed', ws.url())); ws.on('socketerror', (e) => log(tag, 'ws error', e)) })
  return p
}
// câu trắc nghiệm hoặc câu sắp xếp (bấm các cụm từ theo thứ tự đang hiện)
const LIVE = 'button.answer:not([disabled]), .order-pool .chip-word:not([disabled]), .say-battle .link-btn'
async function answer(p, n) {
  // câu nói: dùng lựa chọn dự phòng (trình duyệt test không có micro)
  if (await p.locator('.say-battle .link-btn').count()) await p.locator('.say-battle .link-btn').click()
  if (await p.locator('.order').count()) {
    const k = await p.locator('.order-pool .chip-word').count()
    for (let j = 0; j < k; j++) { const b = p.locator('.order-pool .chip-word:not([disabled])').first(); if (await b.count()) await b.click() }
  } else {
    const opts = p.locator('button.answer:not([disabled])')
    await opts.nth(n % await opts.count()).click()
  }
}
let ok = false
try {
  const host = await mk('HOST'), guest = await mk('GUEST')
  await host.goto(BASE)
  await host.waitForTimeout(1500)
  log('version', await host.locator('.version').innerText().catch(() => '?'))
  await host.getByRole('button', { name: 'Tiếp tục' }).click()
  await host.getByRole('button', { name: /Pháp sư/ }).click()
  await host.getByRole('button', { name: 'Đấu với bạn bè' }).click()
  await host.getByLabel('Tên của bạn').fill('Host')
  await host.getByRole('button', { name: 'Tạo phòng mới' }).click()
  await Promise.race([host.locator('.room-code').waitFor({ timeout: 30000 }), host.locator('.error').waitFor({ timeout: 30000 })])
  if (await host.locator('.error').count()) throw new Error('host error: ' + await host.locator('.error').innerText())
  const code = (await host.locator('.room-code').innerText()).trim()
  log('room code', code)
  await guest.goto(BASE + (BASE.includes('?') ? '&' : '?') + 'room=' + code)
  await guest.waitForTimeout(1500)
  await guest.getByRole('button', { name: /Sát thủ/ }).click()
  await guest.getByRole('button', { name: 'Vào phòng ' + code }).click()
  await guest.getByLabel('Tên của bạn').fill('Guest')
  const t0 = Date.now()
  await guest.getByRole('button', { name: 'Tham gia' }).click()
  await Promise.race([guest.locator('.battle').waitFor({ timeout: 40000 }), guest.locator('.error').waitFor({ timeout: 40000 })])
  if (await guest.locator('.error').count()) throw new Error('guest error: ' + await guest.locator('.error').innerText())
  await host.locator('.battle').waitFor({ timeout: 20000 })
  log('both in battle after', Date.now() - t0, 'ms')
  for (let r = 0; r < ROUNDS; r++) {
    await host.locator(LIVE).first().waitFor({ timeout: 40000 })
    await guest.locator(LIVE).first().waitFor({ timeout: 40000 })
    const read = async () => [await host.locator('.duel-progress b').innerText() + ' ' + await host.locator('.question').innerText(), await guest.locator('.duel-progress b').innerText() + ' ' + await guest.locator('.question').innerText()]
    let [qh, qg] = await read()
    for (let t = 0; t < 4 && qh !== qg; t++) { log('reread', JSON.stringify(qh), '|', JSON.stringify(qg)); await host.waitForTimeout(600); [qh, qg] = await read() } // đọc lại nếu đang lúc chuyển câu
    const same = qh === qg
    if (!same) log('host question:', JSON.stringify(qh), '| guest question:', JSON.stringify(qg))
    await answer(host, r)
    await answer(guest, r + 1)
    await host.waitForTimeout(800)
    const hp = (p) => p.locator('.duel-hud').innerText().then((t) => t.replace(/\s+/g, ' '))
    log('round', r + 1, 'same question:', same, '| host:', await hp(host), '| guest:', await hp(guest))
    if (!same) throw new Error('questions differ')
  }
  ok = true
} catch (e) {
  log('FAILED:', e.message)
}
await browser.close()
log(ok ? 'LIVE PVP TEST PASSED' : 'LIVE PVP TEST FAILED')
process.exit(ok ? 0 : 1)
