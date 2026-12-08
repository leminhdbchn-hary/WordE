import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { CHARACTERS, POSES, type CharacterModel, type Pose, type Skin } from './characters'
import type { Move } from './characters'
import { Vfx } from './vfx'

export type Side = 'me' | 'bot'
type Skill = 'dragon' | 'phoenix' | 'beam' | 'meteor' | 'cross'
const ONE_SHOT: Move[] = ['attack', 'hit', 'special']
const loader = new GLTFLoader()
const cache = new Map<string, Promise<GLTF>>()
/** Đọc mô hình. File ".glb.txt" là file .glb mã hóa base64 (trang Claude không phục vụ đuôi .glb). */
/** Giữ nhân vật đứng yên tại chỗ: bỏ phần di chuyển ngang của xương hông (Mixamo) */
function lockRootMotion(clip: THREE.AnimationClip) {
  for (const t of clip.tracks) {
    if (!/Hips\.position$/.test(t.name)) continue
    const v = t.values
    for (let i = 3; i < v.length; i += 3) { v[i] = v[0]; v[i + 2] = v[2] }
  }
}

const TURN_TO_VIEWER = 0.5

const texLoader = new THREE.TextureLoader()
const texCache = new Map<string, Promise<THREE.Texture>>()
const loadTex = (url: string) => {
  if (!texCache.has(url)) texCache.set(url, texLoader.loadAsync(url).then((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t }))
  return texCache.get(url)!
}

/** Thời lượng (giây) các chuyển động của nhân vật 2D */
const SPRITE_DUR: Record<Move, number> = { idle: 0, attack: 0.8, special: 1.1, hit: 0.55, death: 0.8, victory: 0 }
const ease = (k: number) => k * k * (3 - 2 * k)
const seg = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)))

/**
 * Tư thế nhân vật 2D tại thời điểm t (giây) của chuyển động.
 * dx: tiến về phía đối thủ, dy: nhảy lên, lean: nghiêng về phía đối thủ (radian), sx/sy: co giãn.
 */
/** Thời lượng đòn đánh: tụ lực tới lúc trúng, giữ thế (chiêu đặc biệt giữ lâu hơn), rồi về chỗ */
const HOLD: Partial<Record<Move, number>> = { attack: 0.12, special: 0.45 }
/** Thời gian bay (giây) của cầu chưởng và chiêu đặc biệt — chậm để nhìn rõ */
const FLY_ATTACK = 0.65
const FLY_SPECIAL = 1.3
function moveDur(move: Move, impact: number) {
  return move === 'attack' || move === 'special' ? impact + HOLD[move]! + 0.33 : SPRITE_DUR[move]
}

function spritePose(move: Move, t: number, lunge: number, impact: number) {
  const p = { dx: 0, dy: 0, lean: 0, sx: 1, sy: 1 }
  const breathe = Math.sin(t * 2.4)
  switch (move) {
    case 'idle':
      p.dy = 0.025 * (breathe + 1); p.sy = 1 + 0.018 * Math.sin(t * 4.8); p.sx = 1 - 0.008 * Math.sin(t * 4.8); p.lean = 0.025 * breathe
      break
    case 'attack': case 'special': {
      const big = move === 'special'
      const dur = moveDur(move, impact)
      const wind = Math.max(0.2, impact - 0.2) // tụ lực: ngả người ra sau
      const back = ease(seg(t, 0, wind)) * (1 - seg(t, wind, impact))
      const go = ease(seg(t, wind, impact)) * (1 - ease(seg(t, impact + HOLD[move]!, dur)))
      // run nhẹ khi đang tụ lực
      p.dx += Math.sin(t * 55) * 0.012 * back
      p.dx = -0.15 * back + lunge * go
      p.lean = -0.16 * back + (big ? 0.32 : 0.24) * go
      p.sy = 1 - 0.06 * back + 0.05 * go; p.sx = 1 + 0.05 * back
      if (big) {
        p.dy = Math.sin(Math.PI * seg(t, 0.05, impact + 0.1)) * 0.45
        const pulse = Math.sin(Math.PI * seg(t, 0, dur)) * 0.12
        p.sx += pulse; p.sy += pulse
      }
      break
    }
    case 'hit': {
      const k = seg(t, 0, SPRITE_DUR.hit)
      const kb = Math.sin(Math.PI * Math.min(1, k * 1.6)) * (1 - k * 0.4)
      p.dx = -0.38 * kb + Math.sin(t * 70) * 0.04 * (1 - k)
      p.lean = -0.3 * kb
      p.sy = 1 - 0.07 * kb; p.sx = 1 + 0.05 * kb
      break
    }
    case 'death': {
      const k = ease(seg(t, 0, SPRITE_DUR.death))
      p.dx = -0.4 * k; p.lean = -1.45 * k; p.dy = Math.sin(Math.PI * Math.min(1, k * 1.4)) * 0.15
      break
    }
    case 'victory': {
      const hop = Math.abs(Math.sin(t * 5))
      p.dy = hop * 0.28; p.sy = 1 + 0.06 * (hop - 0.5); p.sx = 1 - 0.04 * (hop - 0.5); p.lean = 0.06 * Math.sin(t * 2.5)
      break
    }
  }
  return p
}

async function fetchModel(url: string): Promise<GLTF> {
  if (!url.endsWith('.glb.txt')) return loader.loadAsync(url)
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Không tải được ${url}: ${res.status}`)
  const bin = atob((await res.text()).trim())
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return loader.parseAsync(bytes.buffer, '')
}
const load = (url: string) => {
  if (!cache.has(url)) cache.set(url, fetchModel(url))
  return cache.get(url)!
}

class Fighter3D {
  root = new THREE.Group()
  mixer: THREE.AnimationMixer | null = null
  actions = new Map<Move, THREE.AnimationAction>()
  current: THREE.AnimationAction | null = null
  locked = false // sau khi ngã hoặc thắng thì không quay về đứng chờ
  flash = 0
  mats: THREE.MeshStandardMaterial[] = []
  baseX: number
  cfg?: CharacterModel
  lunge = 0

  // nhân vật 2D
  sprite?: { rig: THREE.Group; body: THREE.Group; plane: THREE.Mesh; mat: THREE.MeshBasicMaterial; shadow: THREE.Mesh; height: number; hand: THREE.Vector3; palm: THREE.Vector3; poses?: Record<Pose, THREE.Texture> }
  sMove: Move = 'idle'
  skillTurn = -1 // lượt chiêu đặc biệt (xoay vòng giữa các skill)
  sT = 0

  aura: THREE.Mesh
  auraT = Math.random() * 6

  side: Side
  constructor(side: Side, x: number) {
    this.side = side
    this.baseX = x
    this.root.position.x = x
    // quay chéo khoảng 30° về phía người xem để thấy rõ mặt nhân vật
    this.root.rotation.y = side === 'me' ? Math.PI / 2 - TURN_TO_VIEWER : -Math.PI / 2 + TURN_TO_VIEWER
    // vòng sáng dưới chân (ảnh của Minh), luôn quay về phía người xem
    const tex = texLoader.load('fx/ring.webp'); tex.colorSpace = THREE.SRGBColorSpace
    const W = 1.9
    this.aura = new THREE.Mesh(new THREE.PlaneGeometry(W, W * 250 / 720), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }))
    this.aura.position.set(0, 0.06, -0.3)
    this.aura.renderOrder = -1
    const holder = new THREE.Group()
    holder.rotation.y = -this.root.rotation.y
    holder.add(this.aura)
    this.root.add(holder)
  }

  private updateAura(dt: number) {
    this.auraT += dt
    const m = this.aura.material as THREE.MeshBasicMaterial
    m.opacity = 0.65 + 0.3 * Math.sin(this.auraT * 2.4)
    const sc = 1 + 0.03 * Math.sin(this.auraT * 2.4)
    this.aura.scale.set(sc, sc, 1)
    this.aura.position.x = this.sprite ? this.sprite.body.position.x : 0
  }

  async init(hero: Skin) {
    const cfg = CHARACTERS[hero]
    this.cfg = cfg
    if (cfg.sprite) return this.initSprite(cfg.sprite.url, !!cfg.sprite.poses, cfg.sprite.height, cfg.sprite.hand ?? [0.1, 0.35], cfg.sprite.palm ?? [0.9, 0.4])
    const gltf = await load(cfg.url)
    const model = cloneSkinned(gltf.scene)
    model.scale.setScalar(cfg.scale)
    if (cfg.height) {
      // co giãn cho cao đúng bằng nhân vật 2D
      // tính khung bao theo tư thế xương thật (mô hình có xương cần cập nhật trước khi đo)
      model.updateMatrixWorld(true)
      model.traverse((o) => {
        const sk = o as THREE.SkinnedMesh
        if (sk.isSkinnedMesh) { sk.skeleton.update(); sk.computeBoundingBox() }
      })
      const box = new THREE.Box3().setFromObject(model)
      const h = box.max.y - box.min.y
      if (h > 0) model.scale.setScalar((cfg.scale * cfg.height) / h)
    }
    if (cfg.turn) model.rotation.y = THREE.MathUtils.degToRad(cfg.turn)
    model.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (!mesh.isMesh) return
      mesh.castShadow = true
      const list = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
      const cloned = list.map((m) => {
        const c = (m as THREE.MeshStandardMaterial).clone()
        if (cfg.tint && c.name === cfg.tint.material) c.color.set(cfg.tint.color)
        if (cfg.brightness) c.color.multiplyScalar(cfg.brightness)
        this.mats.push(c)
        return c
      })
      mesh.material = Array.isArray(mesh.material) ? cloned : cloned[0]
    })
    this.root.add(model)
    this.mixer = new THREE.AnimationMixer(model)
    for (const [move, name] of Object.entries(cfg.clips) as [Move, string][]) {
      const clip = THREE.AnimationClip.findByName(gltf.animations, name)
      if (!clip) { console.warn(`Thiếu chuyển động "${name}" cho ${hero}`); continue }
      if (move !== 'death') lockRootMotion(clip)
      const a = this.mixer.clipAction(clip)
      if (ONE_SHOT.includes(move) || move === 'death') { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true }
      this.actions.set(move, a)
    }
    this.mixer.addEventListener('finished', (e) => {
      if (!this.locked && e.action === this.current) this.play('idle')
    })
    this.play('idle')
  }

  private async initSprite(url: string, hasPoses: boolean, height: number, hand: [number, number], palm: [number, number]) {
    let poses: Record<Pose, THREE.Texture> | undefined
    if (hasPoses) {
      const list = await Promise.all(POSES.map((p) => loadTex(`${url}-${p}.webp`)))
      poses = Object.fromEntries(POSES.map((p, i) => [p, list[i]])) as Record<Pose, THREE.Texture>
    }
    const tex = poses ? poses.idle : await loadTex(url)
    const img = tex.image as { width: number; height: number }
    const w = (height * img.width) / img.height
    const geo = new THREE.PlaneGeometry(w, height)
    geo.translate(0, height / 2, 0) // điểm xoay ở dưới chân
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.05, toneMapped: false, side: THREE.DoubleSide })
    const plane = new THREE.Mesh(geo, mat)
    // nhân vật bên phải lật ảnh (soi gương) để hai bên đối xứng nhau
    if (this.side === 'bot') plane.scale.x = -1
    const body = new THREE.Group()
    body.add(plane)
    // bóng tròn dưới chân
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(w * 0.32, 32), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }))
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = 0.012
    shadow.scale.y = 0.45
    const rig = new THREE.Group()
    rig.rotation.y = -this.root.rotation.y // luôn nhìn thẳng ra người xem
    rig.add(shadow, body)
    this.root.add(rig)
    this.sprite = { rig, body, plane, mat, shadow, height, hand: new THREE.Vector3((hand[0] - 0.5) * w, (1 - hand[1]) * height, 0.05), palm: new THREE.Vector3((palm[0] - 0.5) * w, (1 - palm[1]) * height, 0.05), poses }
    this.play('idle')
  }

  /** Vị trí tay/đầu gậy (nơi tụ lực, bắn phép) */
  hand() {
    if (this.sprite) return this.sprite.plane.localToWorld(this.sprite.hand.clone())
    const dir = this.side === 'me' ? 1 : -1
    return this.root.position.clone().add(new THREE.Vector3(dir * 0.35, 1.2, 0.2))
  }
  /** Bàn tay xòe phía đối thủ (nơi ra chưởng) */
  palm() {
    if (this.sprite) return this.sprite.plane.localToWorld(this.sprite.palm.clone())
    return this.hand()
  }
  /** Ngực nhân vật (nơi trúng đòn) */
  chest() {
    if (this.sprite) return this.sprite.body.localToWorld(new THREE.Vector3(0, this.sprite.height * 0.5, 0.1))
    return this.root.position.clone().add(new THREE.Vector3(0, 1.05, 0.2))
  }

  play(move: Move) {
    if (this.locked && move !== 'death' && move !== 'victory') return
    if (move === 'death' || move === 'victory') this.locked = true
    if (this.sprite) {
      if (move === 'hit') this.flash = 1
      this.sMove = move
      this.sT = 0
      return
    }
    const next = this.actions.get(move) ?? (move === 'special' ? this.actions.get('attack') : undefined)
    if (move === 'hit') this.flash = 1
    if (move === 'attack' || move === 'special') this.lunge = 1
    if (!next) return
    next.reset()
    const speed = this.cfg?.speed?.[move] ?? (move === 'attack' ? 1.6 : 1)
    next.setEffectiveTimeScale(speed)
    next.play()
    if (this.current && this.current !== next) this.current.crossFadeTo(next, this.cfg?.speed ? 0.3 : 0.15, false)
    this.current = next
  }

  /** Lúc tung chiêu ra khỏi tay (giây): nhân vật phép tung sớm để chưởng bay chậm tới đối thủ */
  releaseAt(move: Move, impact: number) {
    if (!this.cfg?.projectile) return Math.max(0.12, impact - 0.12)
    return Math.max(0.2, impact - (move === 'special' ? FLY_SPECIAL : FLY_ATTACK))
  }

  private poseFor(move: Move, t: number, impact: number, dur: number): Pose {
    switch (move) {
      case 'attack': case 'special': {
        const release = this.releaseAt(move, impact)
        return t < release ? 'charge' : t < dur - 0.18 ? 'attack' : 'idle'
      }
      case 'hit': return t < 0.45 ? 'hit' : 'idle'
      case 'death': return 'hit'
      case 'victory': return 'victory'
      default: return 'idle'
    }
  }

  private updateSprite(dt: number) {
    const sp = this.sprite!
    this.sT += dt
    const imp = (this.cfg?.impactMs?.[this.sMove === 'special' ? 'special' : 'attack'] ?? 330) / 1000
    const dur = moveDur(this.sMove, imp)
    if (dur && this.sT >= dur && this.sMove !== 'death') { this.sMove = this.locked ? this.sMove : 'idle'; if (this.sMove === 'idle') this.sT = 0 }
    const impact = (this.cfg?.impactMs?.[this.sMove === 'special' ? 'special' : 'attack'] ?? 330) / 1000
    // dáng lao/đẩy tay theo lúc tung chiêu
    const pose = spritePose(this.sMove, this.sMove === 'death' ? Math.min(this.sT, dur) : this.sT, this.cfg?.lunge ?? 1, this.releaseAt(this.sMove, impact))
    const dir = this.side === 'me' ? 1 : -1
    if (sp.poses) {
      // đổi ảnh tư thế theo động tác; ảnh đã có dáng nên nghiêng người nhẹ hơn
      const want = this.poseFor(this.sMove, this.sT, impact, dur)
      if (sp.mat.map !== sp.poses[want]) { sp.mat.map = sp.poses[want]; sp.mat.needsUpdate = true }
      pose.lean *= this.sMove === 'death' ? 1 : 0.45
    }
    // ảnh dang tay chữ T (hiệp sĩ) thì đứng lùi vào giữa một chút để không bị cắt mép trên điện thoại
    const IN = sp.poses ? 0 : 0.25
    sp.body.position.set(dir * (pose.dx + IN), pose.dy, 0)
    sp.body.rotation.z = -dir * pose.lean
    sp.body.scale.set(pose.sx, pose.sy, 1)
    sp.shadow.position.x = dir * (pose.dx + IN)
    const sh = 1 - Math.min(0.5, pose.dy)
    sp.shadow.scale.set(sh, 0.45 * sh, 1)
    if (this.flash > 0) this.flash = Math.max(0, this.flash - dt * 2.5)
    const f = this.flash
    sp.mat.color.setRGB(1, 1 - 0.6 * f, 1 - 0.65 * f)
  }

  update(dt: number) {
    this.updateAura(dt)
    if (this.sprite) return this.updateSprite(dt)
    this.mixer?.update(dt)
    // lao lên phía đối thủ rồi lùi về
    if (this.lunge > 0) this.lunge = Math.max(0, this.lunge - dt * 2.4)
    const dir = this.side === 'me' ? 1 : -1
    this.root.position.x = this.baseX + dir * Math.sin(this.lunge * Math.PI) * (this.cfg?.lunge ?? 1.1)
    // chớp đỏ khi trúng đòn
    if (this.flash > 0) this.flash = Math.max(0, this.flash - dt * 3)
    for (const m of this.mats) m.emissive?.setRGB(this.flash * 0.9, this.flash * 0.1, this.flash * 0.05)
  }
}

export class ArenaScene {
  renderer: THREE.WebGLRenderer
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
  clock = new THREE.Clock()
  fighters: Record<Side, Fighter3D>
  raf = 0
  ro: ResizeObserver
  torches: THREE.PointLight[] = []
  shieldMesh: Record<Side, THREE.Mesh>
  shadowSize = 1024
  vfx: Vfx

  private host: HTMLElement
  constructor(host: HTMLElement) {
    this.host = host
    // điện thoại: giảm độ phân giải và bóng đổ để chạy mượt, đỡ nóng máy
    const touch = matchMedia('(pointer: coarse)').matches
    const dpr = window.devicePixelRatio || 1
    this.renderer = new THREE.WebGLRenderer({ antialias: dpr < 2, alpha: false, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(dpr, 2))
    this.shadowSize = touch ? 512 : 1024
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = touch ? THREE.BasicShadowMap : THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.3
    host.appendChild(this.renderer.domElement)
    this.buildWorld()
    this.vfx = new Vfx(this.scene, this.camera)
    this.fighters = { me: new Fighter3D('me', -1.75), bot: new Fighter3D('bot', 1.75) }
    this.scene.add(this.fighters.me.root, this.fighters.bot.root)
    this.shieldMesh = { me: this.makeShield(), bot: this.makeShield() }
    this.fighters.me.root.add(this.shieldMesh.me)
    this.fighters.bot.root.add(this.shieldMesh.bot)
    this.ro = new ResizeObserver(() => this.resize())
    this.ro.observe(host)
    this.resize()
    this.loop()
  }

  private makeShield() {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(1.05, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0x7fb2ff, transparent: true, opacity: 0.22, depthWrite: false }),
    )
    m.position.y = 0.9
    m.visible = false
    return m
  }

  private buildWorld() {
    const s = this.scene
    s.background = new THREE.Color(0x141c3c)
    this.camera.position.set(0, 1.9, 5.4)
    this.camera.lookAt(0, 1.3, 0)

    s.add(new THREE.HemisphereLight(0xdde5ff, 0x4a5580, 2.2))
    // đèn rọi từ phía người xem để mặt nhân vật sáng rõ
    const front = new THREE.DirectionalLight(0xfff4e6, 1.4)
    front.position.set(0, 3, 9)
    s.add(front)
    // đèn viền phía sau giúp nhân vật tách khỏi nền tối
    const rim = new THREE.DirectionalLight(0x9fc4ff, 1.6)
    rim.position.set(0, 4, -6)
    s.add(rim)
    const sun = new THREE.DirectionalLight(0xffffff, 2.0)
    sun.position.set(3, 7, 5)
    sun.castShadow = true
    sun.shadow.mapSize.set(this.shadowSize, this.shadowSize)
    Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 })
    s.add(sun)

    // phông sân đấu (ảnh của Minh): lâu đài đêm trăng, sàn tròn viền vàng
    loadTex('fx/arena-bg.webp').then((t) => { this.bgTex = t; s.background = t; this.fitBackground() }).catch(() => {})
    // sàn vô hình chỉ để nhận bóng đổ của nhân vật 3D
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: 0.35 }))
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    s.add(floor)
  }

  bgTex?: THREE.Texture
  /** Phủ kín khung hình bằng ảnh nền, giữ đúng tỉ lệ (cắt bớt hai bên hoặc trên dưới) */
  private fitBackground() {
    const t = this.bgTex
    if (!t) return
    const img = t.image as { width: number; height: number }
    const view = this.camera.aspect, pic = img.width / img.height
    t.matrixAutoUpdate = true
    if (view < pic) { t.repeat.set(view / pic, 1); t.offset.set((1 - view / pic) / 2, 0) }
    else { t.repeat.set(1, pic / view); t.offset.set(0, (1 - pic / view) * 0.35) }
  }

  async setHeroes(me: Skin, bot: Skin) {
    await Promise.all([this.fighters.me.init(me), this.fighters.bot.init(bot)])
    this.vfx.warm(this.renderer)
  }

  play(side: Side, move: Move) { this.fighters[side].play(move) }

  /** Ra đòn "ra chưởng": tụ lực → phóng chiêu → nổ khi trúng. hits=false: bị khiên chặn */
  strike(side: Side, move: 'attack' | 'special', hits: boolean) {
    const me = this.fighters[side], foe = this.fighters[side === 'me' ? 'bot' : 'me']
    const fx = this.vfx
    me.play(move)
    const impact = me.cfg?.impactMs?.[move] ?? 260
    const color = me.cfg?.projectile ?? me.cfg?.fx ?? '#ffd36b'
    const big = move === 'special'
    const dir: 1 | -1 = side === 'me' ? 1 : -1
    const land = (power: number) => {
      if (hits) { foe.play('hit'); fx.impact(foe.chest(), color, power) }
      else { fx.impact(foe.chest(), '#7fb2ff', power * 0.7); fx.ring(foe.chest(), '#bfe0ff', 1.8, 0.5) }
    }
    const groundAt = () => new THREE.Vector3(foe.root.position.x, 0.03, foe.root.position.z)
    const caster = !!me.cfg?.projectile
    if (!big) {
      if (caster) {
        // tụ lực ở đầu gậy và bàn tay, rồi phóng cầu chưởng từ bàn tay
        const fly = FLY_ATTACK * 1000
        fx.charge(() => me.palm(), color, impact - fly)
        fx.charge(() => me.hand(), color, impact - fly)
        setTimeout(() => {
          fx.pop(me.palm(), color, 0.3, 1.1, 0.2)
          fx.orb(me.palm(), () => foe.chest(), color, fly, 0.55, () => land(1))
        }, impact - fly)
      } else {
        setTimeout(() => { fx.imgSlash(foe.chest(), dir, 1.5, 0.35); land(0.9) }, impact)
      }
      return
    }
    // chiêu đặc biệt: mỗi lần tung một skill khác nhau
    const list: Skill[] = caster ? ['dragon', 'phoenix', 'beam', 'meteor'] : ['cross', 'dragon', 'phoenix']
    if (me.skillTurn < 0) me.skillTurn = Math.max(0, list.indexOf(me.cfg?.beast ?? 'cross'))
    const skill = list[me.skillTurn++ % list.length]
    const from = () => (caster ? me.palm() : me.hand())
    const beastSkill = skill === 'dragon' || skill === 'phoenix'
    const lead = caster ? Math.max(200, impact - FLY_SPECIAL * 1000) : beastSkill ? 250 : 120
    const fly = caster ? impact - lead : beastSkill ? FLY_SPECIAL * 1000 : impact - lead
    fx.charge(from, color, lead, true)
    if (caster) fx.charge(() => me.hand(), color, lead)
    setTimeout(() => {
      fx.flash(0.1); fx.shake(0.03)
      switch (skill) {
        case 'dragon': case 'phoenix':
          // chưởng hiện hình rồng / phượng hoàng
          fx.beast(skill, from(), () => foe.chest(), caster ? color : '#ffd36b', fly, () => { land(1.9); fx.ring(groundAt(), color, 2.8, 0.6, true) })
          break
        case 'beam':
          fx.beam(from, () => foe.chest(), color, fly + 350)
          setTimeout(() => land(1.6), fly)
          setTimeout(() => { if (hits) fx.impact(foe.chest(), color, 0.8) }, fly + 300)
          break
        case 'meteor':
          // mưa cầu chưởng: ba quả liên tiếp
          for (let i = 0; i < 3; i++) setTimeout(() => {
            const start = from().add(new THREE.Vector3(0, 0.25 * (i - 1), 0))
            fx.orb(start, () => foe.chest().add(new THREE.Vector3(0, 0.2 * (1 - i), 0)), color, Math.max(200, fly - 160), 0.7, () => (i === 2 ? land(1.7) : fx.impact(foe.chest(), color, 0.7)))
          }, i * 110)
          break
        default:
          // chém chéo hai nhát + sóng lan dưới sàn (đúng lúc lao tới)
          setTimeout(() => {
            fx.imgSlash(foe.chest(), dir, 1.9, 0.5)
            setTimeout(() => fx.imgSlash(foe.chest(), dir === 1 ? -1 : 1, 1.7, -0.4), 110)
            fx.ring(groundAt(), color, 2.6, 0.55, true)
            land(1.6)
          }, fly)
      }
    }, lead)
  }

  setShield(side: Side, on: boolean) { this.shieldMesh[side].visible = on }

  private resize() {
    const w = this.host.clientWidth, h = this.host.clientHeight
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    this.renderer.domElement.style.width = '100%'
    this.renderer.domElement.style.height = '100%'
    this.camera.aspect = w / h
    // màn hẹp thì lùi máy quay để thấy đủ hai nhân vật
    this.camera.position.z = Math.max(5.4, 8.2 / this.camera.aspect)
    this.camera.updateProjectionMatrix()
    this.fitBackground()
  }

  private loop = () => {
    this.raf = requestAnimationFrame(this.loop)
    const dt = Math.min(this.clock.getDelta(), 0.05)
    const t = this.clock.elapsedTime
    this.torches.forEach((l, i) => { l.intensity = 5 + Math.sin(t * 9 + i * 2) * 0.8 + Math.sin(t * 23 + i) * 0.4 })
    this.fighters.me.update(dt)
    this.fighters.bot.update(dt)
    this.vfx.update(dt)
    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    cancelAnimationFrame(this.raf)
    this.ro.disconnect()
    this.renderer.dispose()
    this.renderer.domElement.remove()
  }
}

export function webglAvailable() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch { return false }
}
