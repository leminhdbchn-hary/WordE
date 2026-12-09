import { CHARACTERS, type Skin } from './characters'
/**
 * HIỆU ỨNG CHIÊU THỨC ("ra chưởng")
 * Tụ lực, cầu phép có đuôi, tia phép, vệt chém, nổ va chạm, tia lửa, vòng sóng, rung màn hình, chớp sáng.
 * Tất cả dùng ảnh "đốm sáng" vẽ bằng code, cộng sáng (additive) nên rất nhẹ, chạy tốt trên điện thoại.
 */
import * as THREE from 'three'

type Item = (dt: number) => boolean // trả về false khi hiệu ứng kết thúc

function glowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')!
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  r.addColorStop(0, 'rgba(255,255,255,1)')
  r.addColorStop(0.25, 'rgba(255,255,255,0.85)')
  r.addColorStop(0.55, 'rgba(255,255,255,0.25)')
  r.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = r
  g.fillRect(0, 0, 64, 64)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

/** Vẽ hình rồng / phượng hoàng (trắng, viền sáng mờ) để tô màu bằng vật liệu. Nhìn sang phải. */
function beastTexture(kind: 'dragon' | 'phoenix') {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')!
  g.lineCap = 'round'; g.lineJoin = 'round'
  const shape = () => {
    g.beginPath()
    if (kind === 'dragon') {
      // đầu rồng: gáy → trán → mõm → hàm trên → miệng há → hàm dưới → cổ
      g.moveTo(58, 112); g.quadraticCurveTo(95, 70, 150, 84); g.quadraticCurveTo(195, 88, 226, 100)
      g.quadraticCurveTo(240, 106, 234, 116); g.lineTo(196, 124); g.lineTo(150, 132)
      g.lineTo(212, 148); g.quadraticCurveTo(220, 156, 204, 162); g.quadraticCurveTo(160, 170, 128, 168)
      g.quadraticCurveTo(95, 178, 66, 172); g.quadraticCurveTo(40, 150, 58, 112)
      // bờm gai sau gáy
      for (let i = 0; i < 4; i++) { const y = 118 + i * 14; g.moveTo(62, y); g.lineTo(18 - i * 2, y - 14 + i * 6); g.lineTo(60, y + 10) }
      g.fill()
      // sừng và râu
      g.lineWidth = 9
      g.beginPath(); g.moveTo(112, 88); g.quadraticCurveTo(70, 52, 22, 46); g.stroke()
      g.beginPath(); g.moveTo(132, 84); g.quadraticCurveTo(100, 40, 52, 26); g.stroke()
      g.lineWidth = 4
      g.beginPath(); g.moveTo(226, 112); g.bezierCurveTo(250, 140, 214, 170, 248, 200); g.stroke()
      g.beginPath(); g.moveTo(196, 126); g.bezierCurveTo(215, 165, 180, 190, 214, 226); g.stroke()
    } else {
      // phượng hoàng: thân, đầu, mỏ, hai cánh dang, đuôi dài
      g.ellipse(160, 124, 44, 16, -0.08, 0, Math.PI * 2)
      g.moveTo(214, 112); g.arc(204, 112, 13, 0, Math.PI * 2)
      g.moveTo(214, 106); g.lineTo(240, 114); g.lineTo(214, 120)
      g.moveTo(170, 116); g.lineTo(132, 24); g.lineTo(104, 46); g.lineTo(96, 8); g.lineTo(70, 44); g.lineTo(52, 18); g.lineTo(46, 66); g.lineTo(18, 56); g.lineTo(42, 96); g.lineTo(120, 122)
      g.moveTo(166, 134); g.lineTo(126, 206); g.lineTo(100, 188); g.lineTo(84, 226); g.lineTo(64, 192); g.lineTo(38, 210); g.lineTo(44, 166); g.lineTo(116, 134)
      g.fill()
      g.lineWidth = 6
      for (const [x, y] of [[8, 120], [14, 150], [24, 96]] as const) { g.beginPath(); g.moveTo(122, 128); g.quadraticCurveTo(70, (y + 128) / 2 + 12, x, y); g.stroke() }
      g.lineWidth = 4
      g.beginPath(); g.moveTo(198, 102); g.quadraticCurveTo(186, 80, 168, 74); g.stroke()
      g.beginPath(); g.moveTo(204, 100); g.quadraticCurveTo(198, 76, 184, 64); g.stroke()
    }
  }
  g.fillStyle = g.strokeStyle = '#ffffff'
  g.shadowColor = '#ffffff'; g.shadowBlur = 22
  g.globalAlpha = 0.55; shape()
  g.shadowBlur = 6; g.globalAlpha = 1; shape()
  // mắt: khoét lỗ cho thấy hình rõ hơn
  g.globalCompositeOperation = 'destination-out'
  g.beginPath(); g.arc(kind === 'dragon' ? 168 : 206, kind === 'dragon' ? 100 : 110, kind === 'dragon' ? 7 : 4, 0, Math.PI * 2); g.fill()
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

const imgLoader = new THREE.TextureLoader()
const imgCache = new Map<string, THREE.Texture>()
/** Ảnh hiệu ứng của Minh trong public/fx (vệt chém, nổ ngôi sao, cầu chưởng) */
function fxImage(name: string) {
  let t = imgCache.get(name)
  if (!t) {
    t = imgLoader.load(`fx/${name}.webp`)
    t.colorSpace = THREE.SRGBColorSpace
    imgCache.set(name, t)
  }
  return t
}
const IMG_ASPECT: Record<string, number> = { slash: 720 / 245, star: 420 / 417, comet: 640 / 217, ring: 720 / 250 }

const rand = (a: number, b: number) => a + Math.random() * (b - a)

export class Vfx {
  private items: Item[] = []
  private tex = glowTexture()
  private beastTex: Partial<Record<'dragon' | 'phoenix', THREE.Texture>> = {}
  private shakeAmt = 0
  private flashMesh: THREE.Mesh
  private flashMat: THREE.MeshBasicMaterial
  private dimMat: THREE.MeshBasicMaterial
  private camBase = new THREE.Vector3()
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera

  constructor(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    this.scene = scene
    this.camera = camera
    // tấm chớp sáng phủ toàn màn hình, gắn trước máy quay
    this.flashMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })
    this.flashMesh = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), this.flashMat)
    this.flashMesh.position.z = -1
    this.flashMesh.renderOrder = 999
    camera.add(this.flashMesh)
    // tấm làm tối sân, nằm sau nhân vật (vẽ trước nhân vật nhờ renderOrder thấp)
    this.dimMat = new THREE.MeshBasicMaterial({ color: 0x05030f, transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false })
    const dimMesh = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), this.dimMat)
    dimMesh.position.set(0, 2, -4)
    dimMesh.renderOrder = -5
    scene.add(dimMesh)
    scene.add(camera)
  }

  private add(item: Item) { this.items.push(item) }

  /** Một đốm sáng cộng màu */
  dot(color: THREE.ColorRepresentation, size: number) {
    const m = new THREE.SpriteMaterial({ map: this.tex, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
    const s = new THREE.Sprite(m)
    s.scale.setScalar(size)
    s.renderOrder = 10
    this.scene.add(s)
    return s
  }
  private kill(s: THREE.Object3D) {
    this.scene.remove(s)
    const m = (s as THREE.Sprite).material as THREE.Material | undefined
    m?.dispose()
  }

  /** Một ảnh hiệu ứng (vẽ sẵn) dạng sprite */
  pic(name: string, w: number, additive = false) {
    const m = new THREE.SpriteMaterial({ map: fxImage(name), transparent: true, depthWrite: false, depthTest: false, toneMapped: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending })
    const s = new THREE.Sprite(m)
    s.scale.set(w, w / (IMG_ASPECT[name] ?? 448 / 366), 1)
    s.renderOrder = 12
    this.scene.add(s)
    return s
  }

  /**
   * Chiêu đặc trưng của từng tướng (ảnh strike-<tướng> của Minh).
   * Đánh thường: bùng sáng ở tay → ảnh chiêu phóng ra, phồng dần, kéo vệt bóng mờ → nổ sao + vòng sóng.
   * Chiêu đặc biệt: tối sân, vòng phép dưới chân, tụ lực → loạt 3 chiêu (chiêu cuối to nhất) → nổ lớn, chớp màu, rung.
   */
  signature(skin: Skin, from: () => THREE.Vector3, to: () => THREE.Vector3, dir: number,
    leadMs: number, flightMs: number, big: boolean, active: () => boolean, land: () => void) {
    const color = new THREE.Color(CHARACTERS[skin]?.projectile ?? CHARACTERS[skin]?.fx ?? '#ffd36b')
    const name = 'strike-' + skin
    const curve = skin === 'mage' || skin === 'ninja' || skin === 'monster-purple'
    if (big) {
      this.dim(0.5, leadMs + flightMs + 380)
      this.groundCircle(() => from().setY(0.04), color, leadMs + 260)
      this.rise(() => from().setY(0.05), color, leadMs)
    }
    // chiêu lớn: ba đòn bay nhanh nối nhau, đòn cuối to nhất chạm đích đúng lúc cũ
    const fly = big ? flightMs * 0.5 : flightMs
    const shots = big ? [
      { delay: 0, size: 1.3, lift: 0.34, main: false },
      { delay: flightMs * 0.22, size: 1.3, lift: -0.22, main: false },
      { delay: flightMs * 0.5, size: 2.1, lift: 0, main: true },
    ] : [{ delay: 0, size: 1.6, lift: 0, main: true }]
    for (const sh of shots) {
      this.bolt(name, color, from, to, dir, leadMs + sh.delay, fly, sh.size, sh.lift, curve, big, active, () => {
        const at = to()
        if (sh.main) {
          land()
          this.starBurst(at.clone().setZ(at.z + 0.1), big ? 2.3 : 1.25)
          this.ring(at, color, big ? 2.0 : 1.3, big ? 0.55 : 0.4)
          if (big) {
            this.ring(at.clone().setY(0.05), color, 2.4, 0.6, true)
            this.ring(at, 0xffffff, 1.6, 0.35)
            this.flash(0.26, color)
            this.shake(0.07)
            this.sparks(at, 0xffffff, 14, 4.2, 0.1, 0.7)
          } else {
            this.flash(0.1, color)
            this.shake(0.018)
          }
        } else {
          this.pop(at, color, 0.2, 1.1, 0.25)
          this.sparks(at, color, 6, 2.6)
          this.shake(0.02)
        }
      })
    }
  }

  /** Một ảnh chiêu bay: phồng ra khi rời tay, kéo bóng mờ phía sau, quầng sáng màu theo sau */
  private bolt(name: string, color: THREE.Color, from: () => THREE.Vector3, to: () => THREE.Vector3, dir: number,
    delayMs: number, flightMs: number, size: number, lift: number, curve: boolean, big: boolean,
    active: () => boolean, onLand: () => void) {
    const aspect = 366 / 448
    const sprite = this.pic(name, size)
    sprite.visible = false
    sprite.renderOrder = 14
    const glow = this.dot(color, size * 0.55)
    glow.visible = false
    let elapsed = -delayMs, ghostT = 0
    let start: THREE.Vector3 | undefined
    let landed = false, burst = false
    const pos = new THREE.Vector3()
    const end = () => { this.kill(sprite); this.kill(glow) }
    this.add((dt) => {
      if (!active()) { end(); return false }
      elapsed += dt * 1000
      if (elapsed < 0) return true
      start ??= from()
      if (!burst) { burst = true; this.pop(start, color, 0.15, big ? 1.0 : 0.7, 0.22); this.sparks(start, color, big ? 8 : 4, 2, 0.09, 0.35) }
      const k = Math.min(1, elapsed / flightMs)
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2 // nhanh dần rồi chậm lại khi tới
      const arc = Math.sin(Math.PI * k)
      pos.lerpVectors(start, to(), e)
      pos.y += arc * ((curve ? 0.32 : 0.08) * (big ? 1.3 : 1)) + lift * arc
      pos.z += 0.24
      sprite.visible = true; glow.visible = true
      // mũi chiêu (bên phải ảnh) chạm đích chứ không phải tâm ảnh, để không che kín đối thủ
      pos.x -= dir * size * 0.3 * e
      sprite.position.copy(pos)
      glow.position.copy(pos).setX(pos.x - dir * size * 0.22)
      // phồng ra rất nhanh khi rời tay, kéo dài theo hướng bay lúc nhanh nhất
      const grow = 0.35 + 0.65 * (1 - (1 - Math.min(1, k * 3.5)) ** 3)
      const stretch = 1 + 0.35 * Math.sin(Math.PI * k)
      const pulse = 1 + Math.sin(elapsed / 45) * 0.04
      sprite.scale.set(dir * size * grow * stretch * pulse, size * aspect * grow / Math.sqrt(stretch) * pulse, 1)
      sprite.material.rotation = (curve ? -0.5 * (k - 0.5) : 0.12 * Math.sin(elapsed / 90)) * dir
      const fade = Math.max(0, (elapsed - flightMs) / 110)
      sprite.material.opacity = Math.max(0, 1 - fade)
      glow.material.opacity = 0.55 * Math.max(0, 1 - fade)
      // bóng mờ phía sau
      ghostT += dt
      if (k < 1 && ghostT > 0.028) {
        ghostT = 0
        const g = this.pic(name, size, true)
        g.renderOrder = 13
        g.position.copy(pos)
        g.material.rotation = sprite.material.rotation
        const sx = sprite.scale.x, sy = sprite.scale.y
        let u = 0
        this.add((d) => {
          u += d / 0.14
          g.scale.set(sx * (1 - 0.35 * u), sy * (1 - 0.35 * u), 1)
          g.material.opacity = 0.42 * (1 - u)
          if (u >= 1) { this.kill(g); return false }
          return true
        })
      }
      if (!landed && k === 1) { landed = true; onLand() }
      if (fade >= 1) { end(); return false }
      return true
    })
  }

  /** Vòng phép (ảnh vòng sáng của Minh) xoay và lớn dần dưới chân người tung chiêu */
  private groundCircle(at: () => THREE.Vector3, color: THREE.Color, ms: number) {
    const w = 2.4
    const outer = this.pic('ring', w, true)
    const inner = this.pic('ring', w * 0.62, true)
    for (const r of [outer, inner]) { r.material.color = color.clone().lerp(new THREE.Color(0xffffff), 0.35); r.renderOrder = 2 }
    let t = 0
    const life = ms / 1000
    this.add((dt) => {
      t += dt
      const k = Math.min(1, t / life)
      const p = at()
      const g = 0.4 + 0.6 * (1 - (1 - Math.min(1, k * 2.2)) ** 3)
      const pulse = 1 + Math.sin(t * 14) * 0.04
      outer.position.copy(p); inner.position.copy(p).setY(p.y + 0.01)
      outer.scale.set(w * g * pulse, w * g * pulse / IMG_ASPECT.ring, 1)
      inner.scale.set(w * 0.62 * g / pulse, w * 0.62 * g / pulse / IMG_ASPECT.ring, 1)
      const a = k < 0.8 ? Math.min(1, k * 4) : 1 - (k - 0.8) / 0.2
      outer.material.opacity = a; inner.material.opacity = a * 0.8
      if (k >= 1) { this.kill(outer); this.kill(inner); return false }
      return true
    })
  }

  /** Hạt sáng bay lên từ mặt sân quanh người tung chiêu */
  private rise(at: () => THREE.Vector3, color: THREE.Color, ms: number) {
    let t = 0, spawn = 0
    const life = ms / 1000
    this.add((dt) => {
      t += dt; spawn += dt
      while (spawn > 0.03) {
        spawn -= 0.03
        const s = this.dot(Math.random() < 0.3 ? 0xffffff : color, rand(0.06, 0.13))
        const o = at().add(new THREE.Vector3(rand(-0.9, 0.9), 0, rand(-0.3, 0.3)))
        const v = rand(1.1, 2.2)
        let u = 0
        this.add((d) => {
          u += d / 0.7
          s.position.set(o.x + Math.sin(u * 9) * 0.04, o.y + v * u * 0.9, o.z)
          s.material.opacity = Math.sin(Math.PI * Math.min(1, u))
          if (u >= 1) { this.kill(s); return false }
          return true
        })
      }
      return t < life
    })
  }

  /** Tối sân trong lúc tung chiêu đặc biệt (tấm đen nằm sau hai nhân vật) */
  dim(amount: number, ms: number) {
    let t = 0
    const life = ms / 1000
    this.add((dt) => {
      t += dt
      const k = Math.min(1, t / life)
      this.dimMat.opacity = amount * (k < 0.15 ? k / 0.15 : k < 0.75 ? 1 : 1 - (k - 0.75) / 0.25)
      if (k >= 1) { this.dimMat.opacity = 0; return false }
      return true
    })
  }

  /** Vệt chém (ảnh của Minh) quét qua đối thủ */
  imgSlash(at: THREE.Vector3, dir: 1 | -1, size = 1.5, tilt = 0.35) {
    size *= 1.45
    const s = this.pic('slash', size)
    this.pop(at, '#fff2b0', 0.3, 1.4, 0.25)
    const h = size / IMG_ASPECT.slash
    s.position.copy(at)
    s.material.rotation = tilt * dir
    let t = 0
    const life = 0.42
    this.add((dt) => {
      t += dt
      const k = Math.min(1, t / life)
      const grow = 0.55 + 0.6 * (1 - (1 - Math.min(1, k * 2.2)) ** 2)
      s.scale.set(size * grow * dir, h * (0.8 + 0.3 * grow), 1)
      s.position.x = at.x + dir * (k - 0.4) * 0.5
      s.material.opacity = k < 0.12 ? k / 0.12 : k < 0.5 ? 1 : 1 - (k - 0.5) / 0.5
      if (k >= 1) { this.kill(s); return false }
      return true
    })
  }

  /** Nổ ngôi sao (ảnh của Minh) xoay và phồng lên */
  starBurst(at: THREE.Vector3, size: number) {
    const s = this.pic('star', size)
    s.position.copy(at)
    s.position.z += 0.3
    s.renderOrder = 16
    let t = 0
    const life = 0.42
    const spin = rand(-1.5, 1.5)
    this.add((dt) => {
      t += dt
      const k = Math.min(1, t / life)
      const g = 0.3 + 0.9 * (1 - (1 - Math.min(1, k * 2.5)) ** 3)
      s.scale.set(size * g, size * g, 1)
      s.material.rotation = spin * k
      s.material.opacity = k < 0.55 ? 1 : 1 - (k - 0.55) / 0.45
      if (k >= 1) { this.kill(s); return false }
      return true
    })
  }

  /** Hạt sáng bắn tung ra từ một điểm */
  sparks(at: THREE.Vector3, color: THREE.ColorRepresentation, n: number, speed = 3, size = 0.12, life = 0.55) {
    for (let i = 0; i < n; i++) {
      const s = this.dot(color, size * rand(0.6, 1.3))
      s.position.copy(at)
      const v = new THREE.Vector3(rand(-1, 1), rand(-0.4, 1.2), rand(-0.6, 0.6)).normalize().multiplyScalar(speed * rand(0.4, 1))
      let t = 0
      const L = life * rand(0.6, 1.2)
      const base = s.scale.x
      this.add((dt) => {
        t += dt
        v.y -= 5 * dt
        v.multiplyScalar(1 - 2.2 * dt)
        s.position.addScaledVector(v, dt)
        const k = 1 - t / L
        s.material.opacity = Math.max(0, k)
        s.scale.setScalar(base * (0.4 + 0.6 * k))
        if (t >= L) { this.kill(s); return false }
        return true
      })
    }
  }

  /** Quầng sáng phồng lên rồi tắt */
  pop(at: THREE.Vector3, color: THREE.ColorRepresentation, from: number, to: number, life: number) {
    const s = this.dot(color, from)
    s.position.copy(at)
    let t = 0
    this.add((dt) => {
      t += dt
      const k = Math.min(1, t / life)
      s.scale.setScalar(from + (to - from) * (1 - (1 - k) ** 3))
      s.material.opacity = 1 - k
      if (k >= 1) { this.kill(s); return false }
      return true
    })
  }

  /** Vòng sóng xung kích lan ra (đứng thẳng, quay về phía máy quay) */
  ring(at: THREE.Vector3, color: THREE.ColorRepresentation, size = 1.6, life = 0.45, flat = false) {
    const m = new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })
    const r = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 48), m)
    r.position.copy(at)
    if (flat) r.rotation.x = -Math.PI / 2
    else r.lookAt(this.camera.position)
    this.scene.add(r)
    let t = 0
    this.add((dt) => {
      t += dt
      const k = Math.min(1, t / life)
      r.scale.setScalar(0.1 + size * (1 - (1 - k) ** 2))
      m.opacity = (1 - k) * 0.7
      if (k >= 1) { this.scene.remove(r); r.geometry.dispose(); m.dispose(); return false }
      return true
    })
  }

  /** Tụ lực: hạt sáng hút vào tay trong `ms`, quả cầu lớn dần */
  charge(at: () => THREE.Vector3, color: THREE.ColorRepresentation, ms: number, big = false) {
    const core = this.dot(color, 0.05)
    const white = this.dot(0xffffff, 0.03)
    let t = 0, spawn = 0
    const life = ms / 1000
    const max = big ? 0.9 : 0.55
    this.add((dt) => {
      t += dt
      const p = at()
      const k = Math.min(1, t / life)
      core.position.copy(p); white.position.copy(p)
      const flick = 1 + Math.sin(t * 40) * 0.08
      core.scale.setScalar(max * k * flick)
      white.scale.setScalar(max * 0.45 * k * flick)
      spawn += dt
      while (spawn > (big ? 0.012 : 0.022)) {
        spawn -= big ? 0.012 : 0.022
        const s = this.dot(color, rand(0.06, 0.14))
        const off = new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-0.3, 0.3)).normalize().multiplyScalar(rand(0.5, big ? 1.2 : 0.8))
        let u = 0
        this.add((d) => {
          u += d / 0.28
          s.position.copy(at()).addScaledVector(off, Math.max(0, 1 - u))
          s.material.opacity = Math.min(1, u * 2)
          if (u >= 1) { this.kill(s); return false }
          return true
        })
      }
      if (k >= 1) { this.kill(core); this.kill(white); return false }
      return true
    })
  }

  /** Cầu chưởng (ảnh sao chổi của Minh) bay có đuôi; gọi onHit khi tới nơi */
  orb(from: THREE.Vector3, to: () => THREE.Vector3, color: THREE.ColorRepresentation, ms: number, size: number, onHit: () => void) {
    const W = size * 3.4
    const comet = this.pic('comet', W)
    const glow = this.dot(color, size * 0.9)
    let t = 0, trail = 0
    const life = ms / 1000
    const pos = new THREE.Vector3(), prev = from.clone()
    this.add((dt) => {
      t += dt
      const k = Math.min(1, t / life)
      const b = to()
      pos.lerpVectors(from, b, k * k * (1.4 - 0.4 * k))
      pos.y += Math.sin(k * Math.PI) * 0.25
      const left = b.x < from.x
      const v = pos.clone().sub(prev); prev.copy(pos)
      // đầu sao chổi ở mép phải ảnh: đặt tâm ảnh lùi về sau để đầu trùng vị trí quả cầu
      const ang = Math.atan2(v.y, Math.abs(v.x) + 1e-4)
      comet.material.rotation = left ? -ang : ang
      comet.scale.set(W * (left ? -1 : 1) * Math.min(1, t / 0.06 + 0.3), W / IMG_ASPECT.comet, 1)
      comet.position.copy(pos).add(new THREE.Vector3((left ? 1 : -1) * W * 0.36, 0, 0))
      glow.position.copy(pos)
      glow.scale.setScalar(size * (0.9 + Math.sin(t * 50) * 0.1))
      trail += dt
      while (trail > 0.02) {
        trail -= 0.02
        const s = this.dot(color, size * rand(0.25, 0.45))
        s.position.copy(pos).add(new THREE.Vector3((left ? 1 : -1) * rand(0.2, 0.7), rand(-0.1, 0.1), 0))
        let u = 0
        this.add((d) => {
          u += d / 0.3
          s.material.opacity = Math.max(0, 0.8 * (1 - u))
          if (u >= 1) { this.kill(s); return false }
          return true
        })
      }
      if (k >= 1) { this.kill(comet); this.kill(glow); onHit(); return false }
      return true
    })
  }

  /** Tia chưởng (chiêu đặc biệt): luồng năng lượng mềm nối từ bàn tay tới đối thủ */
  beam(from: () => THREE.Vector3, to: () => THREE.Vector3, color: THREE.ColorRepresentation, ms: number) {
    const N = 26
    const outer = Array.from({ length: N }, () => this.dot(color, 0.5))
    const inner = Array.from({ length: N }, () => this.dot(0xffffff, 0.2))
    const head = this.dot(color, 1.2)
    let t = 0, sp = 0
    const life = ms / 1000
    const p = new THREE.Vector3()
    this.add((dt) => {
      t += dt
      const a = from(), b = to()
      const k = Math.min(1, t / life)
      const reach = Math.min(1, t / 0.45)
      const w = k < 0.75 ? 1 : (1 - k) / 0.25
      for (let i = 0; i < N; i++) {
        const f = (i / (N - 1)) * reach
        p.lerpVectors(a, b, f)
        p.y += Math.sin(t * 30 + i * 0.9) * 0.025
        const swell = 0.75 + 0.35 * Math.sin(t * 45 - i * 0.7) + f * 0.25
        outer[i].position.copy(p); inner[i].position.copy(p)
        outer[i].scale.setScalar(0.55 * swell * w)
        inner[i].scale.setScalar(0.22 * swell * w)
        outer[i].material.opacity = 0.75 * w
        inner[i].material.opacity = w
      }
      head.position.lerpVectors(a, b, reach)
      head.scale.setScalar((1.1 + Math.sin(t * 50) * 0.2) * w)
      head.material.opacity = w
      sp += dt
      while (sp > 0.03) { sp -= 0.03; if (reach >= 1) this.sparks(b, color, 2, 3, 0.14, 0.4) }
      if (k >= 1) { for (const s of [...outer, ...inner, head]) this.kill(s); return false }
      return true
    })
  }

  /**
   * Rồng / phượng hoàng bay tới đối thủ. Rồng lượn hình sóng với thân dài bằng các đốm sáng;
   * phượng hoàng vỗ cánh, kéo theo đuôi lửa. Gọi onHit khi tới nơi.
   */
  beast(kind: 'dragon' | 'phoenix', from: THREE.Vector3, to: () => THREE.Vector3, color: THREE.ColorRepresentation, ms: number, onHit: () => void) {
    const tex = (this.beastTex[kind] ??= beastTexture(kind))
    const mk = (c: THREE.ColorRepresentation, o: number) => new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }))
    const glow = mk(color, 1), core = mk(0xffffff, 0.55)
    for (const s of [glow, core]) { s.renderOrder = 11; this.scene.add(s) }
    const size = kind === 'dragon' ? 1.6 : 1.7
    const body: THREE.Sprite[] = []
    const hist: THREE.Vector3[] = []
    if (kind === 'dragon') for (let i = 0; i < 34; i++) body.push(this.dot(color, 0.1))
    let t = 0, sp = 0
    const life = ms / 1000
    const pos = new THREE.Vector3(), prev = from.clone()
    this.pop(from, color, 0.4, 1.6, 0.3)
    this.add((dt) => {
      t += dt
      const k = Math.min(1, t / life)
      const b = to()
      pos.lerpVectors(from, b, k)
      if (kind === 'dragon') pos.y += Math.sin(k * Math.PI * 3) * 0.35 * (1 - k * 0.6) + Math.sin(k * Math.PI) * 0.3
      else pos.y += Math.sin(k * Math.PI) * 0.7
      const vel = pos.clone().sub(prev)
      prev.copy(pos)
      const goingLeft = b.x < from.x
      const ang = Math.atan2(vel.y, Math.abs(vel.x) + 1e-4) * (goingLeft ? -1 : 1)
      const flap = kind === 'phoenix' ? 0.75 + 0.35 * Math.sin(t * 28) : 1
      const grow = Math.min(1, t / 0.12)
      for (const [s, f] of [[glow, 1], [core, 0.8]] as const) {
        s.position.copy(pos)
        s.material.rotation = ang
        s.scale.set(size * f * grow * (goingLeft ? -1 : 1), size * f * grow * flap, 1)
      }
      if (kind === 'dragon') {
        hist.unshift(pos.clone())
        if (hist.length > 120) hist.pop()
        body.forEach((d, i) => {
          const h = hist[Math.min(hist.length - 1, 2 + i * 2)]
          d.position.copy(h).add(new THREE.Vector3(goingLeft ? 0.35 : -0.35, -0.05, 0).multiplyScalar(Math.max(0, 1 - i / 6)))
          d.scale.setScalar((0.42 - i * 0.009) * grow)
          d.material.opacity = 0.9 - i * 0.02
        })
      }
      sp += dt
      while (sp > 0.012) {
        sp -= 0.012
        const e = this.dot(kind === 'phoenix' ? (Math.random() < 0.5 ? 0xffb347 : color) : color, rand(0.1, 0.22))
        e.position.copy(pos).add(new THREE.Vector3(goingLeft ? 0.4 : -0.4, rand(-0.2, 0.2), 0))
        const v = new THREE.Vector3(goingLeft ? 1.5 : -1.5, rand(-0.5, 0.8), 0)
        let u = 0
        this.add((d) => {
          u += d / 0.45
          e.position.addScaledVector(v, d)
          e.material.opacity = Math.max(0, 1 - u)
          if (u >= 1) { this.kill(e); return false }
          return true
        })
      }
      if (k >= 1) {
        for (const s of [glow, core, ...body]) this.kill(s)
        onHit()
        return false
      }
      return true
    })
  }

  /** Vệt chém hình lưỡi liềm quét qua đối thủ */
  slash(at: THREE.Vector3, color: THREE.ColorRepresentation, dir: 1 | -1, size = 1.3, tilt = 0.5) {
    const m = new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })
    const arc = new THREE.Mesh(new THREE.RingGeometry(0.75, 1, 40, 1, 0, Math.PI * 0.85), m)
    const core = new THREE.Mesh(new THREE.RingGeometry(0.9, 0.97, 40, 1, 0, Math.PI * 0.85), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }))
    const g = new THREE.Group()
    g.add(arc, core)
    g.position.copy(at)
    g.lookAt(this.camera.position)
    g.scale.set(size * dir, size, size)
    this.scene.add(g)
    let t = 0
    const life = 0.32
    this.add((dt) => {
      t += dt
      const k = Math.min(1, t / life)
      g.rotation.z = (tilt - k * 1.6) * dir
      const o = k < 0.3 ? k / 0.3 : 1 - (k - 0.3) / 0.7
      m.opacity = o
      ;(core.material as THREE.MeshBasicMaterial).opacity = o
      g.scale.set(size * dir * (1 + k * 0.25), size * (1 + k * 0.25), size)
      if (k >= 1) { this.scene.remove(g); arc.geometry.dispose(); core.geometry.dispose(); m.dispose(); return false }
      return true
    })
  }

  /** Nổ khi trúng đòn: chớp, quầng, vòng sóng, tia lửa, rung */
  impact(at: THREE.Vector3, color: THREE.ColorRepresentation, power = 1) {
    this.starBurst(at, 0.9 + 0.35 * power)
    this.pop(at, 0xffffff, 0.2, 0.8 * power, 0.2)
    this.pop(at, color, 0.4, 2.0 * power, 0.4)
    this.ring(at, color, 1.4 * power, 0.4)
    this.sparks(at, color, Math.round(14 * power), 3.5 * power)
    this.sparks(at, 0xffffff, Math.round(6 * power), 4 * power, 0.08, 0.35)
    this.shake(0.06 * power)
    this.flash(Math.min(0.16, 0.08 * power))
  }

  /** Dựng sẵn các hiệu ứng một lần để chiêu đầu tiên không bị khựng (biên dịch shader) */
  warm(renderer: THREE.WebGLRenderer) {
    const d = this.dot(0xffffff, 0.1)
    const pics = ['slash', 'star', 'comet', 'ring', ...Object.keys(CHARACTERS).map(s => 'strike-' + s)].map((n) => this.pic(n, 0.1))
    const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })
    const r = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 8), m)
    this.scene.add(r)
    renderer.compile(this.scene, this.camera)
    this.kill(d); pics.forEach((p) => this.kill(p)); this.scene.remove(r); r.geometry.dispose(); m.dispose()
  }

  shake(amount: number) { this.shakeAmt = Math.max(this.shakeAmt, amount) }
  flash(amount: number, color: THREE.ColorRepresentation = 0xffffff) {
    if (amount >= this.flashMat.opacity) this.flashMat.color.set(color).lerp(new THREE.Color(0xffffff), 0.5)
    this.flashMat.opacity = Math.max(this.flashMat.opacity, amount)
  }

  update(dt: number) {
    // hiệu ứng mới sinh ra trong lúc cập nhật được nối vào danh sách mới, không bị mất
    const run = this.items
    this.items = []
    const keep = run.filter((f) => f(dt))
    this.items = keep.concat(this.items)
    // rung máy quay quanh vị trí gốc
    if (this.shakeAmt > 0.001) {
      if (!this.camBase.lengthSq()) this.camBase.copy(this.camera.position)
      this.camera.position.set(this.camBase.x + rand(-1, 1) * this.shakeAmt, this.camBase.y + rand(-1, 1) * this.shakeAmt, this.camBase.z)
      this.shakeAmt *= Math.pow(0.002, dt)
      if (this.shakeAmt <= 0.001) this.camera.position.copy(this.camBase)
    } else if (this.camBase.lengthSq()) {
      this.camera.position.copy(this.camBase); this.camBase.set(0, 0, 0)
    }
    this.flashMat.opacity = Math.max(0, this.flashMat.opacity - dt * 2.2)
  }
}
