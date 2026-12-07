import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js'
import type { HeroId } from '../game/types'
import { CHARACTERS, type CharacterModel } from './characters'
import type { Move } from './characters'

export type Side = 'me' | 'bot'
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

  side: Side
  constructor(side: Side, x: number) {
    this.side = side
    this.baseX = x
    this.root.position.x = x
    // quay chéo khoảng 30° về phía người xem để thấy rõ mặt nhân vật
    this.root.rotation.y = side === 'me' ? Math.PI / 2 - TURN_TO_VIEWER : -Math.PI / 2 + TURN_TO_VIEWER
  }

  async init(hero: HeroId) {
    const cfg = CHARACTERS[hero]
    this.cfg = cfg
    const gltf = await load(cfg.url)
    const model = cloneSkinned(gltf.scene)
    model.scale.setScalar(cfg.scale)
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

  play(move: Move) {
    if (this.locked && move !== 'death' && move !== 'victory') return
    if (move === 'death' || move === 'victory') this.locked = true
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

  update(dt: number) {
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

  private host: HTMLElement
  constructor(host: HTMLElement) {
    this.host = host
    // điện thoại: giảm độ phân giải và bóng đổ để chạy mượt, đỡ nóng máy
    const touch = matchMedia('(pointer: coarse)').matches
    const dpr = window.devicePixelRatio || 1
    this.renderer = new THREE.WebGLRenderer({ antialias: dpr < 2, alpha: false, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(dpr, touch ? 1.25 : 2))
    this.shadowSize = touch ? 512 : 1024
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = touch ? THREE.BasicShadowMap : THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.3
    host.appendChild(this.renderer.domElement)
    this.buildWorld()
    this.fighters = { me: new Fighter3D('me', -1.4), bot: new Fighter3D('bot', 1.4) }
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
    s.background = new THREE.Color(0x12172b)
    s.fog = new THREE.Fog(0x12172b, 9, 22)
    this.camera.position.set(0, 1.9, 5.4)
    this.camera.lookAt(0, 1.15, 0)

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

    // sàn đấu tròn bằng đá, viền vàng
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.5, 0.5, 48), new THREE.MeshStandardMaterial({ color: 0x2a3359, roughness: 0.9 }))
    floor.position.y = -0.25
    floor.receiveShadow = true
    s.add(floor)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(4.22, 0.06, 8, 64), new THREE.MeshStandardMaterial({ color: 0xf5b83d, emissive: 0xf5b83d, emissiveIntensity: 0.35 }))
    ring.rotation.x = Math.PI / 2
    s.add(ring)
    const inner = new THREE.Mesh(new THREE.CircleGeometry(1.2, 32), new THREE.MeshStandardMaterial({ color: 0x23305a, roughness: 1 }))
    inner.rotation.x = -Math.PI / 2
    inner.position.y = 0.005
    inner.receiveShadow = true
    s.add(inner)
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: 0x0e1222, roughness: 1 }))
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -0.5
    s.add(ground)

    // cột đá và đuốc phía sau
    const stone = new THREE.MeshStandardMaterial({ color: 0x3a4470, roughness: 0.8 })
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.15 + (0.7 * i) / 6)
      const x = Math.cos(a) * 6.2
      const z = -Math.sin(a) * 5.2
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.4, 0.6), stone)
      pillar.position.set(x, 1.2, z)
      pillar.castShadow = true
      s.add(pillar)
      if (i % 2 === 0) {
        const flame = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffb347 }))
        flame.position.set(x, 3.1, z + 0.35)
        s.add(flame)
        const light = new THREE.PointLight(0xff9a3c, 6, 7, 1.6)
        light.position.copy(flame.position)
        s.add(light)
        this.torches.push(light)
      }
    }
  }

  async setHeroes(me: HeroId, bot: HeroId) {
    await Promise.all([this.fighters.me.init(me), this.fighters.bot.init(bot)])
  }

  play(side: Side, move: Move) { this.fighters[side].play(move) }

  /** Ra đòn: người đánh tung chiêu, đối thủ trúng đòn đúng lúc phép/cú đánh tới */
  strike(side: Side, move: 'attack' | 'special', hits: boolean) {
    const me = this.fighters[side], foe = this.fighters[side === 'me' ? 'bot' : 'me']
    me.play(move)
    const delay = me.cfg?.impactMs?.[move] ?? 260
    if (me.cfg?.projectile) {
      const fly = 320
      setTimeout(() => this.launch(me, foe, me.cfg!.projectile!, fly), Math.max(0, delay - fly))
    }
    if (hits) setTimeout(() => foe.play('hit'), delay)
  }

  private launch(from: Fighter3D, to: Fighter3D, color: string, ms: number) {
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), new THREE.MeshBasicMaterial({ color }))
    const glow = new THREE.PointLight(color, 4, 3, 1.5)
    orb.add(glow)
    this.scene.add(orb)
    const a = new THREE.Vector3(from.root.position.x, 1.25, from.root.position.z)
    const b = new THREE.Vector3(to.root.position.x, 1.15, to.root.position.z)
    const start = performance.now()
    const step = () => {
      const k = Math.min(1, (performance.now() - start) / ms)
      orb.position.lerpVectors(a, b, k)
      orb.position.y += Math.sin(k * Math.PI) * 0.35
      orb.scale.setScalar(1 + k * 0.5)
      if (k < 1) requestAnimationFrame(step)
      else { this.scene.remove(orb); orb.geometry.dispose() }
    }
    step()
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
    this.camera.position.z = w / h < 1.4 ? 6.0 : 5.4
    this.camera.updateProjectionMatrix()
  }

  private loop = () => {
    this.raf = requestAnimationFrame(this.loop)
    const dt = Math.min(this.clock.getDelta(), 0.05)
    const t = this.clock.elapsedTime
    this.torches.forEach((l, i) => { l.intensity = 5 + Math.sin(t * 9 + i * 2) * 0.8 + Math.sin(t * 23 + i) * 0.4 })
    this.fighters.me.update(dt)
    this.fighters.bot.update(dt)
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
