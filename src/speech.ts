/** Đọc từ tiếng Anh bằng giọng có sẵn của máy (Web Speech API). */
let voice: SpeechSynthesisVoice | null = null

export function canSpeak(): boolean {
  try { return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined' } catch { return false }
}

function pickVoice() {
  const voices = window.speechSynthesis.getVoices()
  voice = voices.find((v) => v.lang === 'en-US' && /Google|Samantha|Microsoft/i.test(v.name))
    ?? voices.find((v) => v.lang.startsWith('en')) ?? null
}

export function speak(text: string, rate = 0.9) {
  if (!canSpeak()) return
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

if (canSpeak()) {
  try { window.speechSynthesis.onvoiceschanged = pickVoice } catch { /* bỏ qua */ }
}
