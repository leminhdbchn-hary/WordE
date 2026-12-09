// Kết nối 2 người chơi qua máy chủ trung gian MQTT công cộng (WebSocket bảo mật).
// Đi qua máy chủ nên chạy được trên mọi mạng (4G, wifi công ty/trường học), không cần tài khoản.
// Mỗi phòng là một "kênh" riêng theo mã phòng; tin nhắn chỉ là câu trả lời và kết quả, không có dữ liệu cá nhân.
import type { MqttClient } from 'mqtt'
import type { Fighter, HeroId, Level, Question } from './game/types'
import type { HitEvent } from './game/engine'

export type Role = 'host' | 'guest'

/** Tin nhắn giữa 2 máy. Máy chủ phòng (host) là người tính kết quả, khách chỉ gửi câu trả lời. */
export type Msg =
  | { t: 'hello'; faction?: number; hero: HeroId; name: string }
  | { t: 'start'; teams?: [number, number]; level: Level; questions: Question[]; hostHero: HeroId; hostName: string }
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

// Các máy chủ MQTT miễn phí. Mỗi máy nối song song tới cả hai, ghép phòng qua máy chủ nào trả lời trước:
// một máy chủ chậm hoặc bị chặn ở mạng nào đó thì vẫn vào được phòng qua máy chủ còn lại.
const BROKERS = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://broker.hivemq.com:8884/mqtt',
]
const PREFIX = 'wordduel/v4/'
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
const PING_MS = 2500
const LOST_MS = 20000
// khách gõ cửa tối đa bao lâu (chủ phòng có thể đang ở Zalo/Messenger gửi mã, trình duyệt tạm ngắt mạng)
const KNOCK_MS = 45000
const KNOCK_EVERY = 800

let mqttMod: Promise<typeof import('mqtt').default> | null = null
const loadMqtt = () => (mqttMod ??= import('mqtt').then((m) => (m.default ?? m) as typeof import('mqtt').default))
/** Tải sẵn thư viện kết nối khi mở màn hình đấu bạn bè, để tạo/vào phòng nhanh hơn */
export function preloadNet() { loadMqtt().catch(() => { mqttMod = null }) }

function brokerUrls(): string[] {
  // ?mqtt=ws://127.0.0.1:8888 để thử nghiệm với máy chủ riêng
  const p = new URLSearchParams(location.search).get('mqtt')
  return p ? p.split(',') : BROKERS
}
function newCode() {
  return Array.from({ length: 5 }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join('')
}
export function cleanCode(s: string) {
  return s.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5)
}

async function connect(url: string): Promise<MqttClient> {
  const mqtt = await loadMqtt()
  return new Promise((resolve, reject) => {
    const c = mqtt.connect(url, { connectTimeout: 7000, reconnectPeriod: 1500, clean: true, keepalive: 20, resubscribe: true })
    const fail = setTimeout(() => { c.end(true); reject(new Error('timeout')) }, 8000)
    c.once('connect', () => { clearTimeout(fail); resolve(c) })
  })
}

export class NetSession {
  role: Role
  code: string
  closed = false
  /** máy chủ đã ghép phòng (dùng suốt trận) */
  private client: MqttClient | null = null
  /** tất cả máy chủ đang nối (trước khi ghép) */
  private clients: MqttClient[] = []
  private handlers = new Set<(m: Msg) => void>()
  private closeHandlers = new Set<() => void>()
  // tin nhắn tới lúc chưa có màn hình nào lắng nghe (đang chuyển màn) thì giữ lại
  private queue: Msg[] = []
  private lastSeen = 0
  private timers: number[] = []
  private onWire: ((w: Wire, c: MqttClient) => void) | null = null
  private first: (m: Msg) => void = () => {}
  private lag = Number(new URLSearchParams(location.search).get('lag') || 0)
  private onVis = () => {
    // quay lại tab/app: nối lại ngay thay vì chờ
    if (document.visibilityState !== 'visible') return
    for (const c of this.clients) if (!c.connected && !c.disconnecting) c.reconnect()
  }

  private constructor(role: Role, code: string) {
    this.role = role
    this.code = code
    document.addEventListener('visibilitychange', this.onVis)
  }

  private topic(dir: 'h' | 'g') { return `${PREFIX}${this.code}/${dir}` }
  private get inTopic() { return this.topic(this.role === 'host' ? 'g' : 'h') }
  private get outTopic() { return this.topic(this.role === 'host' ? 'h' : 'g') }

  /** Nối song song tới mọi máy chủ; gọi onEach với từng máy chủ nối được. Báo lỗi nếu không nối được cái nào. */
  private connectAll(onEach: (c: MqttClient) => Promise<void> | void, onNone: () => void) {
    const urls = brokerUrls()
    let failed = 0
    urls.forEach((u) => {
      connect(u).then(async (c) => {
        if (this.closed || (this.client && this.client !== c)) { c.end(true); return }
        this.clients.push(c)
        c.on('message', (topic, payload) => this.packet(c, topic, payload))
        await c.subscribeAsync(this.inTopic, { qos: 1 })
        if (!this.closed) await onEach(c)
      }).catch(() => { if (++failed === urls.length && !this.closed && !this.client) onNone() })
    })
  }

  /** Chỉ giữ máy chủ đã ghép, ngắt các máy chủ còn lại */
  private lock(c: MqttClient) {
    this.client = c
    for (const o of this.clients) if (o !== c) o.end(true)
    this.clients = [c]
  }

  /** Tạo phòng: chờ bạn vào. onGuest gọi khi có người vào (đã nhận lời chào). */
  static host(onReady: (s: NetSession) => void, onGuest: (s: NetSession) => void, onError: (e: string) => void) {
    const s = new NetSession('host', newCode())
    let ready = false
    let guestId = ''
    s.onWire = (w, c) => {
      if (w.t !== 'knock') return
      if (!guestId) { guestId = w.id; s.lock(c) }
      if (w.id === guestId) { if (c === s.client) s.rawOn(c, { t: 'welcome', id: w.id }) }
      else s.rawOn(c, { t: 'busy', id: w.id })
    }
    let guestIn = false
    s.first = (m) => {
      // lời chào đầu tiên: có người vào phòng
      if (m.t === 'hello' && !guestIn) { guestIn = true; s.startHeartbeat(); onGuest(s) }
    }
    s.connectAll(() => { if (!ready) { ready = true; onReady(s) } }, () => onError(describe('network')))
    return s
  }

  /** Vào phòng bằng mã. */
  static join(code: string, onOpen: (s: NetSession) => void, onError: (e: string) => void) {
    const s = new NetSession('guest', code)
    const id = Math.random().toString(36).slice(2, 10)
    const t0 = Date.now()
    let done = false
    const finish = (state: 'welcome' | 'busy' | 'none', c?: MqttClient) => {
      if (done || s.closed) return
      done = true
      clearInterval(iv)
      s.onWire = null
      if (state === 'welcome' && c) { s.lock(c); s.startHeartbeat(); onOpen(s); return }
      onError(describe(state === 'busy' ? 'busy' : 'peer-unavailable'))
      s.close(true)
    }
    s.onWire = (w, c) => {
      if (w.t === 'welcome' && w.id === id) finish('welcome', c)
      else if (w.t === 'busy' && w.id === id) finish('busy')
    }
    // gõ cửa trên mọi máy chủ đã nối, liên tục tới khi chủ phòng trả lời
    const iv = window.setInterval(() => {
      if (Date.now() - t0 > KNOCK_MS) { finish('none'); return }
      for (const c of s.clients) if (c.connected) s.rawOn(c, { t: 'knock', id })
    }, KNOCK_EVERY)
    s.connectAll((c) => { if (!done) s.rawOn(c, { t: 'knock', id }) }, () => {
      if (!done) { done = true; clearInterval(iv); onError(describe('network')); s.close(true) }
    })
    return s
  }

  private packet(c: MqttClient, topic: string, payload: Uint8Array) {
    if (topic !== this.inTopic || this.closed) return
    let m: Wire
    try { m = JSON.parse(new TextDecoder().decode(payload)) } catch { return }
    if (m.t === 'knock' || m.t === 'welcome' || m.t === 'busy') { this.onWire?.(m, c); return }
    if (c !== this.client) return
    this.lastSeen = Date.now()
    if (m.t === 'ping') return
    const msg = m
    const deliver = () => {
      this.first(msg)
      if (this.handlers.size === 0) this.queue.push(msg)
      else this.handlers.forEach((h) => h(msg))
    }
    // ?lag=ms: giả lập mạng chậm khi thử nghiệm
    if (this.lag) setTimeout(deliver, this.lag); else deliver()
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
    this.rawOn(this.client, m)
  }
  private rawOn(c: MqttClient, m: Wire) {
    if (this.closed) return
    c.publish(this.outTopic, JSON.stringify(m), { qos: 1 })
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
    document.removeEventListener('visibilitychange', this.onVis)
    const cs = this.clients
    setTimeout(() => cs.forEach((c) => c.end()), 600)
  }
}

function describe(type?: string) {
  switch (type) {
    case 'busy': return 'Phòng này đã đủ 2 người đang chơi.'
    case 'peer-unavailable': return 'Không thấy chủ phòng trả lời. Kiểm tra lại mã, nhờ bạn mở lại game (đừng tắt màn hình) hoặc tạo phòng mới.'
    default: return 'Không kết nối được máy chủ ghép phòng. Kiểm tra mạng rồi thử lại.'
  }
}

/** Đổi góc nhìn: "me" của máy kia là "bot" của máy này */
export function flipEvents(events: HitEvent[]): HitEvent[] {
  return events.map((e) => ({ ...e, by: e.by === 'me' ? 'bot' : 'me' }))
}
