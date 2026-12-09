// Nhận dạng giọng nói bằng Web Speech API có sẵn trong trình duyệt (Chrome, Edge, Safari, Android).
// Lưu ý: Chrome gửi âm thanh tới máy chủ nhận dạng của Google; trang web không lưu lại.

type SR = {
  lang: string; interimResults: boolean; maxAlternatives: number; continuous: boolean
  start(): void; stop(): void; abort(): void
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
}
function ctor(): (new () => SR) | null {
  if (typeof window === 'undefined') return null
  const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}
export function canRecognize(): boolean { return !!ctor() && new URLSearchParams(location.search).get('nosr') === null }

export interface Heard { alternatives: string[]; error?: string }

/** Nghe một lần. onInterim nhận chữ đang nghe được. Trả về các phương án nhận dạng. */
export function listenOnce(onInterim?: (t: string) => void): { done: Promise<Heard>; stop: () => void } {
  const C = ctor()
  if (!C) return { done: Promise.resolve({ alternatives: [], error: 'unsupported' }), stop: () => {} }
  const r = new C()
  r.lang = 'en-US'
  r.interimResults = true
  r.maxAlternatives = 5
  r.continuous = false
  let alts: string[] = []
  let error: string | undefined
  const done = new Promise<Heard>((resolve) => {
    r.onresult = (e) => {
      const res = e.results[e.results.length - 1]
      if (res.isFinal) alts = Array.from({ length: res.length }, (_, k) => res[k].transcript)
      else onInterim?.(res[0].transcript)
    }
    r.onerror = (e) => { error = e.error }
    r.onend = () => resolve({ alternatives: alts, error })
  })
  try { r.start() } catch { return { done: Promise.resolve({ alternatives: [], error: 'start' }), stop: () => {} } }
  return { done, stop: () => { try { r.stop() } catch { /* bỏ qua */ } } }
}

// ---- chấm điểm ----
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']
function numWords(n: number): string {
  if (n < 20) return ONES[n]
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '')
  if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + numWords(n % 100) : '')
  return String(n)
}
const CONTRACT: [RegExp, string][] = [
  [/\bcan't\b/g, 'can not'], [/\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/\bshan't\b/g, 'shall not'],
  [/\blet's\b/g, 'let us'], [/\bi'm\b/g, 'i am'], [/n't\b/g, ' not'], [/'re\b/g, ' are'], [/'ll\b/g, ' will'],
  [/'ve\b/g, ' have'], [/'d\b/g, ' would'], [/\b(it|that|what|where|who|there|here|he|she|how)'s\b/g, '$1 is'],
]
export function normWords(s: string): string[] {
  let t = s.toLowerCase().replace(/[’‘]/g, "'")
  t = t.replace(/(\d+)(st|nd|rd|th)\b/g, '$1').replace(/\d+/g, (d) => ' ' + numWords(Number(d)) + ' ')
  for (const [re, rep] of CONTRACT) t = t.replace(re, rep)
  t = t.replace(/'s\b/g, '').replace(/[^a-z\s]/g, ' ').replace(/-/g, ' ')
  return t.split(/\s+/).filter(Boolean).map((w) => (w === 'ok' ? 'okay' : w))
}

export interface Score { score: number; words: { w: string; ok: boolean }[]; heard: string }

/** So khớp từng từ (dãy con chung dài nhất), lấy phương án nhận dạng tốt nhất. */
export function scoreSpeech(target: string, alternatives: string[]): Score {
  const display = target.split(/\s+/).filter(Boolean)
  // mỗi từ hiển thị có thể thành nhiều từ chuẩn hóa (I'm → i am)
  const parts = display.map((w) => normWords(w))
  const flat = parts.flat()
  let best: Score = { score: 0, words: display.map((w) => ({ w, ok: false })), heard: alternatives[0] ?? '' }
  for (const alt of alternatives) {
    const h = normWords(alt)
    const n = flat.length, m = h.length
    const dp = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0))
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
      dp[i][j] = flat[i] === h[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
    const hit = new Array<boolean>(n).fill(false)
    for (let i = 0, j = 0; i < n && j < m;) {
      if (flat[i] === h[j]) { hit[i] = true; i++; j++ } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++
    }
    let k = 0
    const words = display.map((w, d) => { const len = parts[d].length; const ok = len === 0 || hit.slice(k, k + len).every(Boolean); k += len; return { w, ok } })
    const extra = Math.max(0, m - dp[0][0])
    const score = n ? Math.round(Math.max(0, (dp[0][0] - extra * 0.25) / n) * 100) : 0
    if (score > best.score) best = { score, words, heard: alt }
  }
  return best
}

export function errorText(e?: string): string {
  switch (e) {
    case 'not-allowed': case 'service-not-allowed': return 'Chưa được dùng micro. Hãy cho phép micro trong trình duyệt.'
    case 'no-speech': return 'Không nghe thấy gì. Bấm micro và nói to, rõ hơn nhé.'
    case 'network': return 'Không kết nối được dịch vụ nhận dạng giọng nói. Kiểm tra mạng.'
    case 'audio-capture': return 'Không tìm thấy micro.'
    default: return 'Chưa nghe rõ, thử lại nhé.'
  }
}
