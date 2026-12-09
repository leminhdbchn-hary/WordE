// Hiệu ứng chiêu Tam Quốc, vẽ bằng canvas 2D theo đúng vũ khí của từng tướng.
// Đao/kiếm: vung thành vệt trăng lưỡi liềm rồi phóng kiếm khí. Rìu/búa lớn: bổ xuống, sóng nứt chạy trên mặt sân.
// Thương/kích: luồng đâm thẳng nhọn đầu. Cung: mũi tên thật bay vòng cung. Phép: cầu lửa, sét từ trời, gió, sóng âm.
// Mọi chuyển động dùng đường cong mượt (ease) và mờ dần để không bị "cứng".

export type Weapon = 'blade' | 'glaive' | 'cleave' | 'twin' | 'spear' | 'snake' | 'dragon' | 'arrow' | 'fire' | 'thunder' | 'sickle' | 'shield' | 'mace' | 'fan' | 'qin'
export type Pt = { x: number; y: number }

/** Vũ khí theo [phe][tướng], khớp hình: Quần, Thục, Ngụy, Ngô */
export const WEAPONS: Weapon[][] = [
  ['cleave', 'blade', 'fire', 'sickle', 'thunder'], // Đổng Trác rìu lớn, Nhan Lương đao, Giả Hủ quỷ hỏa, Chúc Dung phi liêm, Trương Giác lôi phù
  ['arrow', 'glaive', 'spear', 'snake', 'dragon'], // Hoàng Trung cung, Quan Vũ Thanh Long đao, Mã Siêu thương, Trương Phi xà mâu, Triệu Vân long thương
  ['twin', 'cleave', 'glaive', 'shield', 'glaive'], // Điển Vi song kích, Từ Hoảng đại phủ, Vu Cấm câu liêm, Tào Nhân thiết thuẫn, Trương Liêu nguyệt nha kích
  ['fan', 'mace', 'spear', 'blade', 'qin'], // Tôn Thượng Hương quạt gió, Thái Sử Từ song giản, Tôn Sách thương, Tôn Quyền kiếm, Chu Du đàn
]
/** Màu chiêu theo hình từng tướng */
export const WEAPON_COLORS: string[][] = [
  ['#b77bff', '#d59bff', '#5dff9a', '#e08bff', '#b48cff'],
  ['#ffd76a', '#6dff8f', '#d6ecff', '#d8ff5a', '#8fd0ff'],
  ['#c06bff', '#9cdcff', '#7fe0c8', '#ffd27a', '#9fb6ff'],
  ['#bff4ff', '#ffb36d', '#ff8a4d', '#ff5a3a', '#ffd889'],
]
export const isRanged = (w: Weapon) => ['arrow', 'fire', 'thunder', 'fan', 'qin', 'sickle'].includes(w)
const isSlash = (w: Weapon) => ['blade', 'glaive', 'cleave', 'twin', 'sickle', 'mace'].includes(w)
const isPierce = (w: Weapon) => ['spear', 'snake', 'dragon', 'arrow'].includes(w)

const clamp = (v: number) => Math.max(0, Math.min(1, v))
const easeOut = (v: number) => 1 - (1 - clamp(v)) ** 3
const easeInOut = (v: number) => { const x = clamp(v); return x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2 }
const lerp = (a: number, b: number, k: number) => a + (b - a) * k

function glow(c: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, a: number) {
  if (a <= 0.01 || r <= 0) return
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, 'rgba(255,255,255,' + Math.min(1, a) + ')')
  g.addColorStop(.3, color)
  g.addColorStop(1, 'rgba(0,0,0,0)')
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, a); c.fillStyle = g
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.restore()
}

/**
 * Vệt trăng lưỡi liềm (vệt vung đao/kiếm): cung tròn tâm (cx,cy) bán kính r, quét từ a0 tới a1.
 * Dày nhất ở đầu vệt (phía lưỡi đang tới), mảnh dần về đuôi. head 0→1: phần đã quét.
 */
function crescent(c: CanvasRenderingContext2D, cx: number, cy: number, r: number, a0: number, a1: number, thick: number, color: string, alpha: number, head = 1, squash = 1) {
  if (alpha <= 0.01 || head <= 0) return
  const tailK = Math.max(0, head - .75), N = 28
  const pts: [number, number, number][] = []
  for (let i = 0; i <= N; i++) {
    const k = tailK + (head - tailK) * i / N
    const a = a0 + (a1 - a0) * k
    const prof = Math.pow(i / N, 1.6) * Math.pow(1 - (i / N) * .15, 2) // mảnh ở đuôi, dày ở đầu
    pts.push([a, r, thick * prof])
  }
  const P = (a: number, rr: number): [number, number] => [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * squash]
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, alpha)
  c.beginPath()
  pts.forEach(([a, rr], i) => { const [x, y] = P(a, rr); if (i) c.lineTo(x, y); else c.moveTo(x, y) })
  for (let i = pts.length - 1; i >= 0; i--) { const [a, rr, w] = pts[i]; const [x, y] = P(a, rr - w); c.lineTo(x, y) }
  c.closePath()
  c.shadowColor = color; c.shadowBlur = 24; c.fillStyle = color; c.fill()
  // lõi trắng sáng sát mép lưỡi
  c.shadowBlur = 8; c.strokeStyle = '#ffffff'; c.lineWidth = Math.max(1.5, thick * .16); c.lineCap = 'round'
  c.beginPath()
  pts.slice(Math.floor(N * .35)).forEach(([a, rr, w], i) => { const [x, y] = P(a, rr - w * .25); if (i) c.lineTo(x, y); else c.moveTo(x, y) })
  c.stroke(); c.restore()
}

/** Luồng đâm: vệt nhọn từ đuôi tới đầu, đầu sáng trắng */
function streak(c: CanvasRenderingContext2D, tail: Pt, head: Pt, w: number, color: string, alpha: number) {
  const dx = head.x - tail.x, dy = head.y - tail.y, L = Math.hypot(dx, dy)
  if (L < 2 || alpha <= .01) return
  const nx = -dy / L, ny = dx / L
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, alpha)
  const g = c.createLinearGradient(tail.x, tail.y, head.x, head.y)
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.55, color); g.addColorStop(1, '#ffffff')
  c.fillStyle = g; c.shadowColor = color; c.shadowBlur = 18
  const mid = { x: tail.x + dx * .78, y: tail.y + dy * .78 }
  c.beginPath(); c.moveTo(tail.x, tail.y)
  c.quadraticCurveTo(mid.x + nx * w, mid.y + ny * w, head.x, head.y)
  c.quadraticCurveTo(mid.x - nx * w, mid.y - ny * w, tail.x, tail.y)
  c.fill(); c.restore()
}

function zigzag(c: CanvasRenderingContext2D, a: Pt, b: Pt, seed: number, amp: number, color: string, width: number, alpha: number) {
  const n = 10, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L
  const rnd = (i: number) => { const s = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453; return (s - Math.floor(s)) * 2 - 1 }
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = alpha; c.lineJoin = 'round'
  for (const [lw, col, blur] of [[width * 3, color, 26], [width, '#ffffff', 10]] as const) {
    c.strokeStyle = col; c.lineWidth = lw; c.shadowColor = color; c.shadowBlur = blur
    c.beginPath(); c.moveTo(a.x, a.y)
    for (let i = 1; i < n; i++) { const k = i / n, o = rnd(i) * amp * Math.sin(Math.PI * k); c.lineTo(a.x + dx * k + nx * o, a.y + dy * k + ny * o) }
    c.lineTo(b.x, b.y); c.stroke()
  }
  c.restore()
}

/** Mũi tên thật: thân, đầu nhọn, lông đuôi */
function arrowShape(c: CanvasRenderingContext2D, x: number, y: number, angle: number, len: number, color: string, alpha: number) {
  c.save(); c.translate(x, y); c.rotate(angle); c.globalAlpha = alpha
  c.shadowColor = color; c.shadowBlur = 16
  c.strokeStyle = '#fff3c4'; c.lineWidth = len * .05; c.lineCap = 'round'
  c.beginPath(); c.moveTo(-len * .55, 0); c.lineTo(len * .32, 0); c.stroke()
  c.fillStyle = '#ffffff'
  c.beginPath(); c.moveTo(len * .5, 0); c.lineTo(len * .28, -len * .09); c.lineTo(len * .32, 0); c.lineTo(len * .28, len * .09); c.closePath(); c.fill()
  c.fillStyle = color
  for (const s of [-1, 1]) { c.beginPath(); c.moveTo(-len * .38, 0); c.lineTo(-len * .58, s * len * .1); c.lineTo(-len * .5, 0); c.closePath(); c.fill() }
  c.restore()
}

export interface SkillCtx {
  weapon: Weapon; color: string; dir: number; now: number
  /** tay/vũ khí người ra chiêu, tâm thân, chân */
  hand: Pt; body: Pt; foot: Pt; size: number
  /** ngực và chân mục tiêu */
  aim: Pt; targetFoot: Pt; targetSize: number
  big: boolean; ult: boolean
}

/**
 * Vẽ phần ra chiêu. t: pha của đòn (0 → 1), release: lúc phóng, impact: lúc trúng.
 * Trả về true nếu chiêu tự vẽ vệt vung ở người ra chiêu.
 */
export function drawSkill(c: CanvasRenderingContext2D, k: SkillCtx, t: number, release: number, impact: number) {
  const { weapon: w, color, dir, now } = k
  const scale = k.ult ? 1.35 : k.big ? 1.18 : 1
  const fly = (t - release) / (impact - release) // 0 → 1 trong lúc bay
  // 1) Vung vũ khí tại chỗ (trước khi phóng), theo hướng của từng loại
  const swingT = (t - (release - .1)) / .16
  if (swingT > 0 && swingT < 1.4 && isSlash(w)) {
    const r = k.size * (w === 'cleave' || w === 'mace' ? .5 : .44) * scale
    const cx = k.body.x + dir * k.size * .06, cy = k.body.y
    // rìu/đao lớn bổ từ trên xuống; đao kiếm chém ngang chéo
    const [a0, a1] = w === 'cleave' || w === 'mace' ? [-1.9, .75] : w === 'twin' ? [-1.2, 1.1] : [-1.35, .95]
    const A0 = dir > 0 ? a0 : Math.PI - a0, A1 = dir > 0 ? a1 : Math.PI - a1
    const fade = swingT > 1 ? 1 - (swingT - 1) / .4 : 1
    crescent(c, cx, cy, r, A0, A1, r * .32, color, fade, easeOut(swingT))
    if (w === 'twin') { const B0 = dir > 0 ? 1.2 : Math.PI - 1.2, B1 = dir > 0 ? -1.0 : Math.PI + 1.0; crescent(c, cx, cy, r * .9, B0, B1, r * .26, color, fade * .9, easeOut(swingT - .25)) }
  }
  if (isPierce(w) && w !== 'arrow' && swingT > 0 && swingT < 1) {
    // thương: lóe sáng mũi thương khi rút về lấy đà
    glow(c, k.hand.x + dir * k.size * .12, k.hand.y, k.size * .22 * scale * Math.sin(Math.PI * swingT), color, .9)
  }
  if (fly < 0 || fly > 1.15) return
  const u = easeInOut(Math.min(1, fly))
  const fadeOut = fly > 1 ? 1 - (fly - 1) / .15 : 1
  const from = k.hand, to = k.aim
  const at = (v: number, lift = 0): Pt => ({ x: lerp(from.x, to.x, v), y: lerp(from.y, to.y, v) - Math.sin(Math.PI * v) * lift })
  switch (w) {
    case 'blade': case 'glaive': case 'twin': case 'sickle': {
      // kiếm khí: vầng trăng dựng đứng bay tới, lưng cong về phía sau
      const p = at(u, w === 'sickle' ? 60 : 8)
      const r = k.size * (w === 'glaive' ? .42 : .34) * scale * (.75 + .25 * u)
      const spin = w === 'sickle' ? now / 55 : 0
      const base = dir > 0 ? 0 : Math.PI
      for (const [lag, al] of [[.06, .22], [.03, .4], [0, 1]] as const) {
        const q = at(easeInOut(Math.max(0, Math.min(1, fly) - lag)), w === 'sickle' ? 60 : 8)
        crescent(c, q.x - dir * r * .55, q.y, r, base - 1.15 + spin, base + 1.15 + spin, r * .6, color, al * fadeOut, 1)
        if (w === 'twin' && !lag) crescent(c, q.x - dir * r * .45, q.y, r * .85, base + 1.0, base - 1.0, r * .3, color, .8 * fadeOut, 1)
      }
      glow(c, p.x, p.y, r * .7, color, .45 * fadeOut)
      break
    }
    case 'cleave': case 'mace': {
      // bổ xuống đất: sóng nứt chạy dọc mặt sân tới chân đối thủ, bụi sáng bốc lên
      const g0 = k.foot, g1 = k.targetFoot
      const head = { x: lerp(g0.x, g1.x, u), y: lerp(g0.y, g1.y, u) }
      const tail = { x: lerp(g0.x, g1.x, Math.max(0, u - .45)), y: lerp(g0.y, g1.y, Math.max(0, u - .45)) }
      zigzag(c, tail, head, Math.floor(now / 70), 10, color, 2.2 * scale, .9 * fadeOut)
      for (let i = 0; i < 5; i++) {
        const v = Math.max(0, u - i * .07), p = { x: lerp(g0.x, g1.x, v), y: lerp(g0.y, g1.y, v) }
        const h = k.size * .35 * scale * (1 - i * .16)
        streak(c, p, { x: p.x + dir * 6, y: p.y - h }, 12 * scale * (1 - i * .15), color, (1 - i * .18) * fadeOut)
      }
      glow(c, head.x, head.y - 10, 60 * scale, color, .7 * fadeOut)
      break
    }
    case 'spear': case 'snake': case 'dragon': {
      // đâm: luồng thương nhọn phóng thẳng, nhanh dần
      const v = easeOut(Math.min(1, fly) * 1.05)
      const head = at(Math.min(1, v)), tail = at(Math.max(0, v - .55))
      streak(c, tail, head, 16 * scale, color, fadeOut)
      streak(c, at(Math.max(0, v - .3)), head, 6 * scale, '#ffffff', fadeOut)
      if (w !== 'spear') {
        // xà mâu: dải xoắn quanh mũi thương; long thương: dải rồng uốn lượn
        c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = fadeOut; c.strokeStyle = color; c.shadowColor = color; c.shadowBlur = 16; c.lineWidth = 4 * scale; c.lineCap = 'round'
        c.beginPath()
        const turns = w === 'snake' ? 5 : 2.2, amp = (w === 'snake' ? 14 : 30) * scale
        for (let i = 0; i <= 40; i++) {
          const s = Math.max(0, v - .55) + (Math.min(1, v) - Math.max(0, v - .55)) * i / 40, p = at(s)
          const o = Math.sin(i / 40 * Math.PI * 2 * turns + now / 60) * amp * Math.sin(Math.PI * i / 40)
          if (i) c.lineTo(p.x, p.y + o); else c.moveTo(p.x, p.y + o)
        }
        c.stroke(); c.restore()
      }
      glow(c, head.x, head.y, 40 * scale, color, .8 * fadeOut)
      break
    }
    case 'arrow': {
      // mũi tên bay vòng cung, đầu luôn hướng theo đường bay
      const lift = 70 + (k.ult ? 30 : 0)
      const p = at(u, lift), q = at(Math.min(1, u + .02), lift), b = at(Math.max(0, u - .02), lift)
      const ang = Math.atan2(q.y - b.y, q.x - b.x)
      c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = color; c.shadowColor = color; c.shadowBlur = 10
      c.globalAlpha = .55 * fadeOut; c.lineWidth = 2.5; c.beginPath()
      for (let i = 0; i <= 12; i++) { const s = Math.max(0, u - .25) + (u - Math.max(0, u - .25)) * i / 12, pp = at(s, lift); if (i) c.lineTo(pp.x, pp.y); else c.moveTo(pp.x, pp.y) }
      c.stroke(); c.restore()
      arrowShape(c, p.x, p.y, ang, 125 * scale, color, fadeOut)
      glow(c, p.x + Math.cos(ang) * 40 * scale, p.y + Math.sin(ang) * 40 * scale, 26 * scale, color, .6 * fadeOut)
      break
    }
    case 'fire': {
      // quỷ hỏa: cầu lửa xanh lập lòe, đuôi lửa bay ngược
      const p = at(u, 40)
      for (let i = 0; i < 16; i++) {
        const s = Math.max(0, u - i * .025), q = at(s, 40), j = Math.sin(now / 40 + i * 1.7) * 6
        glow(c, q.x - dir * i * 2, q.y + j, (34 - i * 1.6) * scale, i < 3 ? '#d9ffd0' : color, (1 - i / 16) * .8 * fadeOut)
      }
      glow(c, p.x, p.y, 58 * scale, color, fadeOut)
      glow(c, p.x, p.y, 22 * scale, '#ffffff', fadeOut)
      break
    }
    case 'thunder': {
      // lôi phù: sét đánh từ trời xuống đầu đối thủ, chớp vài lần
      const flick = Math.sin(now / 28) > -.2 ? 1 : .3
      const sky = { x: to.x + dir * -40, y: -30 }
      glow(c, sky.x, 10, 160 * scale, color, .5 * u * fadeOut)
      if (fly > .35) zigzag(c, sky, to, Math.floor(now / 45), 34 * scale, color, 3 * scale, flick * fadeOut)
      if (fly > .7 && k.big) zigzag(c, { x: sky.x + 80, y: -30 }, { x: to.x + 20, y: to.y + 30 }, Math.floor(now / 45) + 7, 28, color, 2.2, flick * .7 * fadeOut)
      break
    }
    case 'fan': {
      // quạt gió: ba dải gió xoáy uốn lượn cùng lông vũ
      c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'
      for (let r = 0; r < 3; r++) {
        const off = (r - 1) * 26 * scale
        c.strokeStyle = r === 1 ? '#ffffff' : color; c.shadowColor = color; c.shadowBlur = 16; c.lineWidth = (r === 1 ? 5 : 3.5) * scale; c.globalAlpha = .9 * fadeOut
        c.beginPath()
        for (let i = 0; i <= 30; i++) {
          const s = Math.max(0, u - .5) + (u - Math.max(0, u - .5)) * i / 30, p = at(s)
          const y = p.y + off * Math.sin(Math.PI * s) + Math.sin(s * 14 + now / 90 + r) * 12 * scale
          if (i) c.lineTo(p.x, y); else c.moveTo(p.x, y)
        }
        c.stroke()
      }
      for (let i = 0; i < 4; i++) {
        const s = Math.max(0, u - i * .08), p = at(s, 20)
        c.save(); c.translate(p.x, p.y + Math.sin(now / 80 + i) * 18); c.rotate(now / 160 + i); c.fillStyle = '#ffffff'; c.globalAlpha = .85 * fadeOut
        c.beginPath(); c.ellipse(0, 0, 13 * scale, 4 * scale, 0, 0, Math.PI * 2); c.fill(); c.restore()
      }
      c.restore()
      break
    }
    case 'qin': {
      // đàn: sóng âm loang tới cùng nốt nhạc bay
      c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'
      for (let i = 0; i < 4; i++) {
        const s = Math.max(0, Math.min(1, fly) - i * .12), p = at(easeOut(s))
        const r = (30 + 50 * s) * scale
        c.strokeStyle = i ? color : '#ffffff'; c.shadowColor = color; c.shadowBlur = 18; c.lineWidth = (6 - i) * scale; c.globalAlpha = (1 - i * .2) * fadeOut
        const a = dir > 0 ? 0 : Math.PI
        c.beginPath(); c.arc(p.x - dir * r * .6, p.y, r, a - .9, a + .9); c.stroke()
      }
      c.font = 'bold ' + Math.round(30 * scale) + 'px serif'; c.fillStyle = '#fff6d0'; c.shadowColor = color; c.shadowBlur = 14
      for (let i = 0; i < 3; i++) { const p = at(Math.max(0, u - i * .1), 50); c.globalAlpha = fadeOut; c.fillText(i % 2 ? '♫' : '♪', p.x, p.y + Math.sin(now / 120 + i * 2) * 20 - i * 18) }
      c.restore()
      break
    }
    case 'shield': {
      // thiết thuẫn: tường khiên sáng đẩy tới dọc mặt sân
      const p = { x: lerp(k.foot.x, k.targetFoot.x, u), y: lerp(k.foot.y, k.targetFoot.y, u) }
      const h = k.size * .55 * scale
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = fadeOut
      for (const [lag, al] of [[.1, .3], [0, 1]] as const) {
        const q = { x: lerp(k.foot.x, k.targetFoot.x, Math.max(0, u - lag)), y: p.y }
        c.strokeStyle = color; c.shadowColor = color; c.shadowBlur = 24; c.lineWidth = 10 * scale; c.globalAlpha = al * fadeOut
        c.beginPath(); c.ellipse(q.x, q.y - h * .5, h * .22, h * .55, 0, dir > 0 ? -Math.PI / 2 : Math.PI / 2, dir > 0 ? Math.PI / 2 : Math.PI * 1.5); c.stroke()
      }
      c.restore()
      glow(c, p.x, p.y - h * .5, h * .6, color, .5 * fadeOut)
      break
    }
  }
}

/** Dấu trúng trên người mục tiêu: vết chém chéo, vết xuyên, hoặc nổ phép */
export function drawHitMark(c: CanvasRenderingContext2D, k: SkillCtx, v: number) {
  const { weapon: w, color, dir } = k
  const scale = k.ult ? 1.35 : k.big ? 1.18 : 1
  const fade = v < .35 ? 1 : Math.max(0, 1 - (v - .35) / .65)
  if (isSlash(w)) {
    const r = k.targetSize * .38 * scale
    const cx = k.aim.x - dir * r * .3, cy = k.aim.y - r * .1
    const a0 = dir > 0 ? -2.2 : Math.PI + 2.2, a1 = dir > 0 ? .2 : Math.PI - .2
    crescent(c, cx, cy, r, a0, a1, r * .2, color, fade, easeOut(v * 3), .9)
    if (w === 'twin' || k.ult) crescent(c, cx, cy, r * .9, dir > 0 ? 2.2 : Math.PI - 2.2, dir > 0 ? -.2 : Math.PI + .2, r * .18, color, fade, easeOut(v * 3 - .3), .9)
  } else if (isPierce(w)) {
    const L = k.targetSize * .5 * scale * easeOut(v * 3)
    streak(c, { x: k.aim.x - dir * L * .4, y: k.aim.y }, { x: k.aim.x + dir * L, y: k.aim.y }, 14 * scale, color, fade)
  }
}
