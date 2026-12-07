// Kết nối 2 người chơi trực tiếp qua WebRTC (PeerJS). Không cần tài khoản hay máy chủ riêng:
// máy chủ miễn phí của PeerJS chỉ dùng để 2 máy tìm thấy nhau qua mã phòng.
import type Peer from 'peerjs'
import type { DataConnection } from 'peerjs'

// Chỉ tải thư viện kết nối khi người chơi chọn đấu với bạn
const loadPeer = () => import('peerjs').then((m) => m.default)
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

const PREFIX = 'wordduel-v1-'
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'

export function newRoomCode() {
  return Array.from({ length: 5 }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join('')
}
export function cleanCode(s: string) {
  return s.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5)
}

/** Cho phép thử nghiệm với máy chủ PeerJS riêng: ?peer=localhost:9000 */
function peerOptions() {
  const p = new URLSearchParams(location.search).get('peer')
  if (!p) return { debug: 0 }
  const [host, port] = p.split(':')
  return { host, port: Number(port || 9000), path: '/', secure: false, debug: 0 }
}

export class NetSession {
  role: Role
  code: string
  peer: Peer | null = null
  conn: DataConnection | null = null
  private handlers = new Set<(m: Msg) => void>()
  // tin nhắn tới lúc chưa có màn hình nào lắng nghe (đang chuyển màn) thì giữ lại
  private queue: Msg[] = []
  private closeHandlers = new Set<() => void>()
  closed = false

  private constructor(role: Role, code: string) {
    this.role = role
    this.code = code
  }

  /** Tạo phòng: chờ bạn vào. onGuest gọi khi có người kết nối. */
  static host(onReady: (s: NetSession) => void, onGuest: (s: NetSession) => void, onError: (e: string) => void, tries = 3) {
    const code = newRoomCode()
    const s = new NetSession('host', code)
    loadPeer().then((P) => {
    if (s.closed) return
    const peer = new P(PREFIX + code, peerOptions())
    s.peer = peer
    peer.on('open', () => onReady(s))
    peer.on('connection', (c) => {
      if (s.conn) { c.on('open', () => c.close()); return } // phòng đã đủ 2 người
      s.attach(c)
      c.on('open', () => onGuest(s))
    })
    peer.on('error', (e: { type?: string }) => {
      if (e.type === 'unavailable-id' && tries > 0) { peer.destroy(); NetSession.host(onReady, onGuest, onError, tries - 1); return }
      onError(describe(e.type))
    })
    }, () => onError(describe('network')))
    return s
  }

  /** Vào phòng bằng mã. */
  static join(code: string, onOpen: (s: NetSession) => void, onError: (e: string) => void) {
    const s = new NetSession('guest', code)
    let done = false
    const timer = setTimeout(() => { if (!done) { onError('Không kết nối được tới phòng. Kiểm tra lại mã hoặc thử mạng khác.'); s.close() } }, 15000)
    loadPeer().then((P) => {
    if (s.closed) return
    const peer = new P(peerOptions())
    s.peer = peer
    peer.on('open', () => {
      const c = peer.connect(PREFIX + code, { reliable: true })
      s.attach(c)
      c.on('open', () => { done = true; clearTimeout(timer); onOpen(s) })
    })
    peer.on('error', (e: { type?: string }) => { done = true; clearTimeout(timer); onError(describe(e.type)) })
    }, () => { done = true; clearTimeout(timer); onError(describe('network')) })
    return s
  }

  private attach(c: DataConnection) {
    this.conn = c
    const deliver = (d: unknown) => {
      if (this.handlers.size === 0) this.queue.push(d as Msg)
      else this.handlers.forEach((h) => h(d as Msg))
    }
    // ?lag=ms: giả lập mạng chậm khi thử nghiệm
    const lag = Number(new URLSearchParams(location.search).get('lag') || 0)
    c.on('data', (d) => { if (lag) setTimeout(() => deliver(d), lag); else deliver(d) })
    c.on('close', () => this.lost())
    c.on('error', () => this.lost())
    this.peer?.on('disconnected', () => { if (!this.closed) this.peer?.reconnect() })
  }

  private lost() {
    if (this.closed) return
    this.closed = true
    this.closeHandlers.forEach((h) => h())
  }

  /** Trả tin nhắn lại hàng chờ cho màn hình kế tiếp xử lý */
  requeue(m: Msg) { this.queue.push(m) }
  send(m: Msg) { if (this.conn?.open) this.conn.send(m) }
  on(h: (m: Msg) => void) {
    this.handlers.add(h)
    const q = this.queue.splice(0)
    if (q.length) setTimeout(() => q.forEach((m) => h(m)), 0)
    return () => { this.handlers.delete(h) }
  }
  onClose(h: () => void) { this.closeHandlers.add(h); return () => { this.closeHandlers.delete(h) } }

  /** silent = trận đã kết thúc bình thường, không báo "thoát" cho đối thủ */
  close(silent = false) {
    if (!this.closed && !silent) { try { this.send({ t: 'bye' }) } catch { /* bỏ qua */ } }
    this.closed = true
    setTimeout(() => { this.conn?.close(); this.peer?.destroy() }, silent ? 4000 : 200)
  }
}

function describe(type?: string) {
  switch (type) {
    case 'peer-unavailable': return 'Không tìm thấy phòng này. Kiểm tra lại mã, hoặc phòng đã đóng.'
    case 'network': case 'server-error': case 'socket-error': case 'socket-closed':
      return 'Mất kết nối tới máy chủ ghép phòng. Kiểm tra mạng rồi thử lại.'
    case 'browser-incompatible': return 'Trình duyệt này chưa hỗ trợ đấu trực tuyến. Hãy dùng Chrome, Safari hoặc Edge bản mới.'
    default: return 'Có lỗi kết nối. Thử lại nhé.'
  }
}

/** Đổi góc nhìn: "me" của máy kia là "bot" của máy này */
export function flipEvents(events: HitEvent[]): HitEvent[] {
  return events.map((e) => ({ ...e, by: e.by === 'me' ? 'bot' : 'me' }))
}
