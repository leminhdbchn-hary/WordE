/**
 * Đọc từ tiếng Anh. Ưu tiên file giọng thật (Kokoro, tạo sẵn trong public/audio/words),
 * thiếu file hoặc lỗi thì dùng giọng có sẵn của máy (Web Speech API).
 */
let voice: SpeechSynthesisVoice | null = null
let current: HTMLAudioElement | null = null
const missing = new Set<string>()

function hasWebSpeech(): boolean {
  try { return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined' } catch { return false }
}
function hasAudio(): boolean {
  try { return typeof window !== 'undefined' && typeof Audio !== 'undefined' } catch { return false }
}

export function canSpeak(): boolean { return hasAudio() || hasWebSpeech() }

/** Cùng quy tắc đặt tên với tts/build.py */
export function audioSlug(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

function pickVoice() {
  const voices = window.speechSynthesis.getVoices()
  voice = voices.find((v) => v.lang === 'en-US' && /Google|Samantha|Microsoft/i.test(v.name))
    ?? voices.find((v) => v.lang.startsWith('en')) ?? null
}

function speakSynth(text: string, rate: number) {
  if (!hasWebSpeech()) return
  try {
    const synth = window.speechSynthesis
    if (!voice) pickVoice()
    synth.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'en-US'
    u.rate = rate
    if (voice) u.voice = voice
    synth.speak(u)
  } catch { /* trình duyệt chặn thì bỏ qua */ }
}

/** Dừng mọi tiếng đang đọc */
export function stopSpeaking() {
  try { current?.pause() } catch { /* bỏ qua */ }
  current = null
  if (hasWebSpeech()) { try { window.speechSynthesis.cancel() } catch { /* bỏ qua */ } }
}

/** Câu tiếng Anh đầy đủ nên đọc khi hiện đáp án */
export function revealText(q: { kind: string; answer: string; office?: boolean; word: { word: string; example?: string } }): string {
  if (q.office) return q.answer
  if (q.kind === 'fill' && q.word.example) return q.word.example
  return q.word.word
}

// Giọng đọc: f = nữ (af_heart, audio/words), m = nam (am_michael, audio/m), mix = luân phiên
export type VoiceChoice = 'f' | 'm' | 'mix'
const VOICE_KEY = 'wd-voice'
export function getVoice(): VoiceChoice {
  try { const v = localStorage.getItem(VOICE_KEY); return v === 'm' || v === 'mix' ? v : 'f' } catch { return 'f' }
}
export function setVoice(v: VoiceChoice) { try { localStorage.setItem(VOICE_KEY, v) } catch { /* bỏ qua */ } }
let flip = false
function folders(): string[] {
  const v = getVoice()
  const male = v === 'm' || (v === 'mix' && (flip = !flip))
  return male ? ['m', 'words'] : ['words']
}

export function speak(text: string, rate = 0.8) {
  const slug = audioSlug(text)
  const dirs = folders().filter((d) => !missing.has(d + '/' + slug))
  try { current?.pause() } catch { /* bỏ qua */ }
  current = null
  if (hasWebSpeech()) { try { window.speechSynthesis.cancel() } catch { /* bỏ qua */ } }
  if (!slug || !hasAudio() || !dirs.length) { speakSynth(text, rate); return }
  playFile(text, slug, dirs, rate)
}

function playFile(text: string, slug: string, dirs: string[], rate: number) {
  const [dir, ...rest] = dirs
  try {
    const a = new Audio(`${import.meta.env.BASE_URL}audio/${dir}/${slug}.mp3`)
    current = a
    let fell = false
    const fallback = (notFound: boolean) => {
      if (fell || current !== a) return
      fell = true
      if (notFound) missing.add(dir + '/' + slug)
      if (notFound && rest.length) playFile(text, slug, rest, rate)
      else speakSynth(text, rate)
    }
    a.addEventListener('error', () => fallback(true))
    const p = a.play()
    if (p && typeof p.catch === 'function') {
      p.catch((e: unknown) => {
        // Bị chặn tự phát (NotAllowedError) thì giọng máy cũng sẽ bị chặn, nhưng cứ thử
        const name = (e as { name?: string })?.name
        if (name !== 'AbortError') fallback(name === 'NotSupportedError')
      })
    }
  } catch { speakSynth(text, rate) }
}

if (hasWebSpeech()) {
  try { window.speechSynthesis.onvoiceschanged = pickVoice } catch { /* bỏ qua */ }
}

/** Đọc và chờ đọc xong (dùng khi cần phát nối tiếp, ví dụ so sánh với giọng ghi âm) */
export function speakAndWait(text: string): Promise<void> {
  speak(text)
  const a = current
  return new Promise((resolve) => {
    if (!a) { setTimeout(resolve, 600 + text.length * 70); return }
    const done = () => resolve()
    a.addEventListener('ended', done, { once: true })
    a.addEventListener('error', () => setTimeout(done, 600 + text.length * 70), { once: true })
    a.addEventListener('pause', done, { once: true })
  })
}
