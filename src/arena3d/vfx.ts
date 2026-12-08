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

const rand = (a: number, b: number) => a + Math.random() * (b - a)

export class Vfx {
  private items: Item[] = []
  private tex = glowTexture()
  private shakeAmt = 0
  private flashMesh: THREE.Mesh
  private flashMat: THREE.MeshBasicMaterial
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

  /** Cầu phép bay có đuôi sáng; gọi onHit khi tới nơi */
  orb(from: THREE.Vector3, to: () => THREE.Vector3, color: THREE.ColorRepresentation, ms: number, size: number, onHit: () => void) {
    const core = this.dot(color, size)
    const white = this.dot(0xffffff, size * 0.5)
    let t = 0, trail = 0
    const life = ms / 1000
    const pos = new THREE.Vector3()
    this.add((dt) => {
      t += dt
      const k = Math.min(1, t / life)
      pos.lerpVectors(from, to(), k * k * (1.4 - 0.4 * k))
      pos.y += Math.sin(k * Math.PI) * 0.25
      core.position.copy(pos); white.position.copy(pos)
      const f = 1 + Math.sin(t * 50) * 0.12
      core.scale.setScalar(size * f); white.scale.setScalar(size * 0.5 * f)
      trail += dt
      while (trail > 0.008) {
        trail -= 0.008
        const s = this.dot(color, size * rand(0.5, 0.85))
        s.position.copy(pos).add(new THREE.Vector3(rand(-0.05, 0.05), rand(-0.05, 0.05), 0))
        let u = 0
        const b = s.scale.x
        this.add((d) => {
          u += d / 0.3
          s.material.opacity = Math.max(0, 0.8 * (1 - u))
          s.scale.setScalar(b * (1 - u * 0.7))
          if (u >= 1) { this.kill(s); return false }
          return true
        })
      }
      if (k >= 1) { this.kill(core); this.kill(white); onHit(); return false }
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
      const reach = Math.min(1, t / 0.1)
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
    this.pop(at, 0xffffff, 0.2, 1.1 * power, 0.22)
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
    const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })
    const r = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 8), m)
    this.scene.add(r)
    renderer.compile(this.scene, this.camera)
    this.kill(d); this.scene.remove(r); r.geometry.dispose(); m.dispose()
  }

  shake(amount: number) { this.shakeAmt = Math.max(this.shakeAmt, amount) }
  flash(amount: number) { this.flashMat.opacity = Math.max(this.flashMat.opacity, amount) }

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
