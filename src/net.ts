// Kết nối 2 người chơi qua máy chủ trung gian MQTT công cộng (WebSocket bảo mật).
// Đi qua máy chủ nên chạy được trên mọi mạng (4G, wifi công ty/trường học), không cần tài khoản.
// Mỗi phòng là một "kênh" riêng theo mã phòng; tin nhắn chỉ là câu trả lời và kết quả, không có dữ liệu cá nhân.
import type { MqttClient } from 'mqtt'
import type { Fighter, HeroId, Level, Question } from './game/types'
import type { HitEvent } from './game/engine'

export type Role = 'host' | 'guest'

/** Tin nhắn giữa 2 máy. Máy chủ phòng (host) là người tính kết quả, khách chỉ gửi câu trả lời. */
export type Msg =
  | { t: 'hello'; hero: HeroId; name: string }
  | { t: 'start'; level: Level; questions: Question[]; hostHero: HeroId; hostName: string }
  | { t: 'q'; idx: number }
  | { t: 'a'; idx: number; opt: string | null; timeMs: number | null }
  | { t: 'r'; idx: number; host: Fighter; guest: Fighter; events: HitEvent[]; hostPick: string | null; guestPick: string | null }
  | { t: 'sp' }
  | { t: 's'; host: Fighter; guest: Fighter; events: HitEvent[] }
  | { t: 'ready' }
  | { t: 'done'; idx: number }
  | { t: 'rematch' }
  | { t: 'bye' }

// knock: khách gõ cửa; welcome/busy: chủ phòng trả lời (không dựa vào tin giữ lại trên máy chủ)
type Wire = Msg | { t: 'ping' } | { t: 'knock'; id: string } | { t: 'welcome'; id: string } | { t: 'busy'; id: string }

// Các máy chủ MQTT miễn phí; chữ cái đầu của mã phòng cho biết phòng nằm ở máy chủ nào
const BROKERS = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://broker.hivemq.com:8884/mqtt',
]
const PREFIX = 'wordduel/v3/'
// Mỗi máy chủ có một nhóm chữ cái riêng cho ký tự đầu của mã
const FIRST = ['ABCDEFGHJKMNP', 'QRSTUVWXYZ'] as const
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
const PING_MS = 3000
const LOST_MS = 15000

const loadMqtt = () => import('mqtt').then((m) => m.default ?? m)

function brokerUrls(): string[] {
  // ?mqtt=ws://127.0.0.1:8888 để thử nghiệm với máy chủ riêng
  const p = new URLSearchParams(location.search).get('mqtt')
  return p ? [p, p] : BROKERS
}
function newCode(broker: number) {
  const first = FIRST[broker][Math.floor(Math.random() * FIRST[broker].length)]
  return first + Array.from({ length: 4 }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join('')
}
function brokerOf(code: string) { return FIRST[1].includes(code[0]) ? 1 : 0 }
export function cleanCode(s: string) {
  return s.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5)
}

async function connect(url: string): Promise<MqttClient> {
  const mqtt = await loadMqtt()
  return new Promise((resolve, reject) => {
    const c = mqtt.connect(url, { connectTimeout: 8000, reconnectPeriod: 2000, clean: true, keepalive: 20 })
    const fail = setTimeout(() => { c.end(true); reject(new Error('timeout')) }, 9000)
    c.once('connect', () => { clearTimeout(fail); resolve(c) })
  })
}

export class NetSession {
  role: Role
  code: string
  closed = false
  private client: MqttClient | null = null
  private handlers = new Set<(m: Msg) => void>()
  private closeHandlers = new Set<() => void>()
  // tin nhắn tới lúc chưa có màn hình nào lắng nghe (đang chuyển màn) thì giữ lại
  private queue: Msg[] = []
  private lastSeen = 0
  private timers: number[] = []
  private onWire: ((w: Wire) => void) | null = null
  private lag = Number(new URLSearchParams(location.search).get('lag') || 0)

  private constructor(role: Role, code: string) {
    this.role = role
    this.code = code
  }

  private topic(dir: 'h' | 'g') { return `${PREFIX}${this.code}/${dir}` }
  private get inTopic() { return this.topic(this.role === 'host' ? 'g' : 'h') }
  private get outTopic() { return this.topic(this.role === 'host' ? 'h' : 'g') }

  /** Tạo phòng: chờ bạn vào. onGuest gọi khi có người vào (đã nhận lời chào). */
  static host(onReady: (s: NetSession) => void, onGuest: (s: NetSession) => void, onError: (e: string) => void) {
    const s = new NetSession('host', '')
    ;(async () => {
      const urls = brokerUrls()
      for (let b = 0; b < urls.length && !s.closed; b++) {
        try {
          const c = await connect(urls[b])
          if (s.closed) { c.end(true); return }
          s.code = newCode(b)
          s.client = c
          let guestIn = false
          let guestId = ''
          s.onWire = (w) => {
            if (w.t !== 'knock') return
            if (!guestIn || w.id === guestId) { guestId = w.id; s.raw({ t: 'welcome', id: w.id }) }
            else s.raw({ t: 'busy', id: w.id })
          }
          s.listen((m) => {
            // lời chào đầu tiên: có người vào phòng
            if (m.t === 'hello' && !guestIn) {
              guestIn = true
              s.startHeartbeat(); onGuest(s)
            }
          })
          await c.subscribeAsync(s.inTopic, { qos: 1 })
          onReady(s)
          return
        } catch { /* thử máy chủ kế tiếp */ }
      }
      if (!s.closed) onError(describe('network'))
    })()
    return s
  }

  /** Vào phòng bằng mã. */
  static join(code: string, onOpen: (s: NetSession) => void, onError: (e: string) => void) {
    const s = new NetSession('guest', code)
    ;(async () => {
      let c: MqttClient
      try { c = await connect(brokerUrls()[brokerOf(code)]) } catch { onError(describe('network')); return }
      if (s.closed) { c.end(true); return }
      s.client = c
      // gõ cửa phòng: gửi "knock" vài lần, chờ chủ phòng trả lời
      const id = Math.random().toString(36).slice(2, 10)
      s.listen(() => {})
      await c.subscribeAsync(s.inTopic, { qos: 1 })
      const state = await new Promise<string>((resolve) => {
        let tries = 0
        const knock = () => { tries++; s.raw({ t: 'knock', id }) }
        knock()
        const iv = setInterval(() => { if (tries < 8) knock(); else { clearInterval(iv); resolve('') } }, 1200)
        s.onWire = (w) => {
          if ((w.t === 'welcome' || w.t === 'busy') && w.id === id) { clearInterval(iv); s.onWire = null; resolve(w.t) }
        }
      })
      const open = state === 'welcome'
      if (!open) { onError(describe(state === 'busy' ? 'busy' : 'peer-unavailable')); s.close(true); return }
      s.startHeartbeat()
      onOpen(s)
    })()
    return s
  }

  private listen(first: (m: Msg) => void) {
    this.client!.on('message', (topic, payload) => {
      if (topic !== this.inTopic) return
      let m: Wire
      try { m = JSON.parse(new TextDecoder().decode(payload)) } catch { return }
      this.lastSeen = Date.now()
      if (m.t === 'ping') return
      if (m.t === 'knock' || m.t === 'welcome' || m.t === 'busy') { this.onWire?.(m); return }
      const msg = m
      const deliver = () => {
        first(msg)
        if (this.handlers.size === 0) this.queue.push(msg)
        else this.handlers.forEach((h) => h(msg))
      }
      // ?lag=ms: giả lập mạng chậm khi thử nghiệm
      if (this.lag) setTimeout(deliver, this.lag); else deliver()
    })
  }

  private startHeartbeat() {
    this.lastSeen = Date.now()
    this.timers.push(window.setInterval(() => this.raw({ t: 'ping' }), PING_MS))
    this.timers.push(window.setInterval(() => {
      if (Date.now() - this.lastSeen > LOST_MS) this.lost()
    }, 2000))
  }

  private lost() {
    if (this.closed) return
    this.close(true)
    this.closeHandlers.forEach((h) => h())
  }

  private raw(m: Wire) {
    if (this.closed || !this.client) return
    this.client.publish(this.outTopic, JSON.stringify(m), { qos: 1 })
  }

  /** Trả tin nhắn lại hàng chờ cho màn hình kế tiếp xử lý */
  requeue(m: Msg) { this.queue.push(m) }
  send(m: Msg) { this.raw(m) }
  on(h: (m: Msg) => void) {
    this.handlers.add(h)
    const q = this.queue.splice(0)
    if (q.length) setTimeout(() => q.forEach((m) => h(m)), 0)
    return () => { this.handlers.delete(h) }
  }
  onClose(h: () => void) { this.closeHandlers.add(h); return () => { this.closeHandlers.delete(h) } }

  /** silent = trận đã kết thúc bình thường, không báo "thoát" cho đối thủ */
  close(silent = false) {
    if (this.closed) return
    if (!silent) this.raw({ t: 'bye' })
    this.closed = true
    this.timers.forEach((t) => clearInterval(t))
    const c = this.client
    if (!c) return
    setTimeout(() => c.end(), 600)
  }
}

function describe(type?: string) {
  switch (type) {
    case 'busy': return 'Phòng này đã đủ 2 người đang chơi.'
    case 'peer-unavailable': return 'Không tìm thấy phòng này. Kiểm tra lại mã, hoặc nhờ bạn tạo phòng mới.'
    default: return 'Không kết nối được máy chủ ghép phòng. Kiểm tra mạng rồi thử lại.'
  }
}

/** Đổi góc nhìn: "me" của máy kia là "bot" của máy này */
export function flipEvents(events: HitEvent[]): HitEvent[] {
  return events.map((e) => ({ ...e, by: e.by === 'me' ? 'bot' : 'me' }))
}
