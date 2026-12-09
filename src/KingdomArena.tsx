import { useEffect, useRef, useState } from 'react'

export const factions = ['Quần', 'Thục', 'Ngụy', 'Ngô']
export const generals = [
  ['Đổng Trác', 'Nhan Lương', 'Giả Hủ', 'Chúc Dung', 'Trương Giác'],
  ['Hoàng Trung', 'Quan Vũ', 'Mã Siêu', 'Trương Phi', 'Triệu Vân'],
  ['Điển Vi', 'Từ Hoảng', 'Vu Cấm', 'Tào Nhân', 'Trương Liêu'],
  ['Tôn Thượng Hương', 'Thái Sử Từ', 'Tôn Sách', 'Tôn Quyền', 'Chu Du'],
]
const skills = [
  ['Ma Phủ', 'Tật Nhận', 'Linh Hỏa', 'Nguyệt Liêm', 'Lôi Phù'],
  ['Xuyên Vân Tiễn', 'Thanh Long Trảm', 'Ngân Thương', 'Xà Mâu', 'Long Kích'],
  ['Song Kích', 'Khai Sơn Phủ', 'Câu Liêm', 'Thiết Thuẫn', 'Phá Trận'],
  ['Phong Vũ', 'Song Giản', 'Bá Vương Thương', 'Xích Kiếm', 'Âm Ba'],
]
const kinds = [
  ['slash','thrust','flame','slash','bolt'],
  ['arrow','slash','thrust','thrust','rise'],
  ['cross','slash','slash','shield','rise'],
  ['wind','bash','thrust','slash','sound'],
]
const colors = ['#c48aff','#80ffbc','#9cdcff','#ffb36d']
export const asset = (name: string) => import.meta.env.BASE_URL + 'kingdom/' + name + '.svg'
export type Strike = {side: number; actor: number; target: number; empowered?: boolean; special?: boolean}
export function skillName(faction: number, actor: number) { return skills[faction][actor] }
const layout = [[.114,.495,.171],[.292,.515,.179],[.202,.68,.199],[.153,.85,.217],[.35,.87,.238]]
const smooth = (n: number) => {const v=Math.max(0,Math.min(1,n));return v*v*(3-2*v)}
// Stretch the projectile flight while preserving the original footwork and recovery.
const strikeMs = 1580
const releasePhase = .38
const impactPhase = .55
const flightMs = 660
const releaseMs = strikeMs * releasePhase
const impactMs = releaseMs + flightMs
function strikePhase(elapsed: number) {
  if (elapsed < releaseMs) return elapsed / strikeMs
  if (elapsed < impactMs) return releasePhase + (elapsed-releaseMs)/flightMs*(impactPhase-releasePhase)
  return Math.min(1, impactPhase + (elapsed-impactMs)/strikeMs)
}
function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve,reject)=>{const img=new Image(); img.onload=()=>resolve(img);img.onerror=()=>reject(new Error(url));img.src=url})
}


// ---- Hiệu ứng chiêu: dùng bộ ảnh hiệu ứng vẽ tay (public/fx) tô theo màu phe ----
const FX_NAMES = ['slash', 'comet', 'star', 'ring'] as const
type FxName = typeof FX_NAMES[number]
type FxSet = Partial<Record<FxName, HTMLImageElement>>
const fxUrl = (n: string) => import.meta.env.BASE_URL + 'fx/' + n + '.webp'
const tintCache = new Map<string, HTMLCanvasElement>()
/** Ảnh hiệu ứng nhuộm màu: giữ phần sáng trắng ở lõi, viền mang màu phe */
function tinted(img: HTMLImageElement, color: string, key: string) {
  const k = key + color
  let cv = tintCache.get(k)
  if (cv) return cv
  cv = document.createElement('canvas')
  cv.width = img.naturalWidth; cv.height = img.naturalHeight
  const g = cv.getContext('2d')!
  g.drawImage(img, 0, 0)
  g.globalCompositeOperation = 'source-atop'
  g.globalAlpha = .62; g.fillStyle = color; g.fillRect(0, 0, cv.width, cv.height)
  g.globalCompositeOperation = 'lighter'; g.globalAlpha = .45; g.drawImage(img, 0, 0)
  tintCache.set(k, cv)
  return cv
}
function glow(c: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, a: number) {
  if (a <= 0 || r <= 0) return
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, 'rgba(255,255,255,' + a + ')')
  g.addColorStop(.25, color)
  g.addColorStop(1, 'rgba(0,0,0,0)')
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, a); c.fillStyle = g
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.restore()
}
/** Ảnh (hoặc canvas) vẽ quanh tâm (x,y), xoay theo góc, rộng w */
function sprite(c: CanvasRenderingContext2D, img: CanvasImageSource & { width: number; height: number }, x: number, y: number, w: number, angle: number, alpha: number, flipY = false, add = false) {
  if (alpha <= 0) return
  const h = w * img.height / img.width
  c.save(); c.translate(x, y); c.rotate(angle); if (flipY) c.scale(1, -1)
  c.globalAlpha = Math.min(1, alpha); if (add) c.globalCompositeOperation = 'lighter'
  c.drawImage(img, -w / 2, -h / 2, w, h); c.restore()
}
type Spark = { a: number; v: number; r: number; white: boolean }
const makeSparks = (n: number): Spark[] => Array.from({ length: n }, () => ({ a: Math.random() * Math.PI * 2, v: .5 + Math.random(), r: 2 + Math.random() * 4, white: Math.random() < .35 }))

/** Một đầu chiêu bay ở vị trí u (0 → 1) trên đường từ s đến e */
function drawBolt(c: CanvasRenderingContext2D, fx: FxSet, kind: string, color: string, s: {x: number; y: number}, e: {x: number; y: number}, u: number, size: number, alpha: number, lift: number, now: number) {
  const at = (k: number) => ({ x: s.x + (e.x - s.x) * k, y: s.y + (e.y - s.y) * k - Math.sin(Math.PI * k) * lift })
  const { x, y } = at(u), ahead = at(Math.min(1, u + .02)), behind = at(Math.max(0, u - .02))
  const angle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x)
  const dir = e.x >= s.x ? 1 : -1
  const grow = .45 + .55 * (1 - (1 - Math.min(1, u * 3.2)) ** 3)
  const w = size * grow
  glow(c, x, y, w * .42, color, .55 * alpha)
  if (kind === 'slash' || kind === 'cross' || kind === 'bash' || kind === 'shield') {
    const img = fx.slash && tinted(fx.slash, color, 'slash')
    if (img) {
      const spin = kind === 'bash' || kind === 'shield' ? (now / 70) % (Math.PI * 2) : 0
      sprite(c, img, x, y, w * 1.05, angle + spin * dir, alpha, dir < 0)
      if (kind === 'cross') sprite(c, img, x, y, w * .95, angle + .9 * dir, alpha * .9, dir > 0)
    }
  } else if (kind === 'wind' || kind === 'sound') {
    c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.translate(x, y); c.rotate(angle)
    for (let i = 0; i < 4; i++) {
      const r = w * (.12 + i * .1) * (1 + .08 * Math.sin(now / 60 + i))
      c.globalAlpha = alpha * (1 - i * .2); c.strokeStyle = i ? color : '#ffffff'; c.lineWidth = w * .035 * (1 - i * .15)
      c.shadowColor = color; c.shadowBlur = 18
      c.beginPath(); c.arc(-w * .08 * i, 0, r, -1.05, 1.05); c.stroke()
    }
    c.restore()
  } else {
    const img = fx.comet && tinted(fx.comet, color, 'comet')
    if (img) sprite(c, img, x - Math.cos(angle) * w * .3, y - Math.sin(angle) * w * .3, w * 1.1, angle, alpha)
    if (kind === 'arrow' || kind === 'thrust' || kind === 'rise') {
      c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(angle); c.globalAlpha = alpha
      c.fillStyle = '#fffbe8'; c.shadowColor = color; c.shadowBlur = 16
      c.beginPath(); c.moveTo(w * .26, 0); c.lineTo(w * .1, -w * .05); c.lineTo(w * .13, 0); c.lineTo(w * .1, w * .05); c.closePath(); c.fill(); c.restore()
    }
    if (kind === 'bolt') {
      c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = '#ffffff'; c.shadowColor = color; c.shadowBlur = 20; c.lineWidth = 3; c.globalAlpha = alpha
      c.beginPath(); c.moveTo(s.x, s.y)
      const seg = 9, seed = Math.floor(now / 50)
      for (let i = 1; i <= seg; i++) { const k = i / seg, j = i === seg ? 0 : (Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453 % 1) * 34; c.lineTo(s.x + (x - s.x) * k, s.y + (y - s.y) * k + j) }
      c.stroke(); c.restore()
    }
    if (kind === 'flame') glow(c, x, y, w * .2, '#e8ffb0', alpha)
  }
}

export default function KingdomArena({left,right,strike,onHit,onRest,onReady}:{
  left:number;right:number;strike:Strike|null;onHit:()=>void;onRest:()=>void;onReady:()=>void
}) {
  const ref=useRef<HTMLCanvasElement>(null)
  const [images,setImages]=useState<HTMLImageElement[]>([])
  const [error,setError]=useState(false)
  const [retry,setRetry]=useState(0)
  const fxRef=useRef<FxSet>({})
  useEffect(()=>{for(const n of FX_NAMES)loadImage(fxUrl(n)).then(img=>{fxRef.current[n]=img}).catch(()=>{})},[])
  useEffect(()=>{
    let live=true
    setError(false)
    const width = ref.current?.clientWidth || window.innerWidth
    const density = Math.min(window.devicePixelRatio || 1, 3)
    const connection = (navigator as Navigator & {connection?: {saveData?: boolean}}).connection
    const hd = !connection?.saveData && Math.max(width, Math.min(window.innerHeight, window.innerWidth * 2)) * density * .238 > 240
    const sprites = [left,right].flatMap(f=>generals[f].map((_,i)=>{
      const name = f+'-'+i
      return hd ? loadImage(asset('hd/'+name)).catch(()=>loadImage(asset(name))) : loadImage(asset(name))
    }))
    Promise.all([loadImage(asset('arena')), ...sprites]).then(img=>{if(live){setImages(img);onReady()}}).catch(()=>{if(live)setError(true)})
    return ()=>{live=false}
  },[left,right,retry,onReady])
  useEffect(()=>{
    const canvas=ref.current
    const c=canvas?.getContext('2d')
    if(!canvas || !c || images.length!==11)return
    let request=0, hit=false
    const sparks=makeSparks(strike?.empowered?26:14)
    const fx=fxRef.current
    const start=performance.now(), W=1280,H=720
    function resize() {
      if(!canvas || !c)return
      const density = Math.min(window.devicePixelRatio || 1, 3)
      const width = Math.max(1,Math.min(2560,Math.round(canvas.clientWidth*density)))
      const height = Math.max(1,Math.round(width*H/W))
      if(canvas.width!==width || canvas.height!==height){
        canvas.width=width;canvas.height=height
      }
      c.setTransform(width/W,0,0,height/H,0,0)
      c.imageSmoothingEnabled=true
      c.imageSmoothingQuality='high'
    }
    resize()
    const home=(side:number,i:number)=>({x:(side?1-layout[i][0]:layout[i][0])*W,y:layout[i][1]*H,size:layout[i][2]*W})
    function draw(now:number) {
      if(!c)return
      const t=strike?strikePhase(now-start):0
      const big=!!strike?.empowered, ult=!!strike?.special
      // rung màn hình ngay sau khi trúng
      const shakeK=strike&&t>=impactPhase?Math.max(0,1-(t-impactPhase)/.14):0
      const shake=shakeK*(ult?14:big?8:4)
      c.save();if(shake)c.translate((Math.random()*2-1)*shake,(Math.random()*2-1)*shake)
      c.drawImage(images[0],-16,-9,W+32,H+18)
      const side=strike?.side??0, actor=strike?.actor??0, victim=strike?.target??0
      const f=side?right:left, dir=side?-1:1, kind=kinds[f][actor]
      const ranged=['arrow','flame','bolt','wind','sound'].includes(kind)
      const origin=home(side,actor),target=home(1-side,victim)
      const approach=smooth(t/.28)*(1-smooth((t-.69)/.31))
      const aim={x:target.x,y:target.y-target.size*.49}
      // Leave room between both sprites; the skill travels the remaining distance.
      const clearance=(origin.size+target.size)/2+32
      const advance=Math.min(ranged?45:90,Math.max(0,Math.abs(target.x-origin.x)-clearance))
      const ax=origin.x+dir*advance*approach, ay=origin.y
      const recoil=t>=impactPhase&&t<.79?Math.sin((t-impactPhase)/.24*Math.PI):0
      const color=kind==='flame'?'#62ff98':kind==='bolt'?'#dc8dff':colors[f]
      // chiêu lớn: tối sân + vòng phép dưới chân người ra chiêu
      if(strike&&big){
        const env=smooth((t-.05)/.12)*(1-smooth((t-.7)/.2))
        c.fillStyle='rgba(6,4,20,'+(ult?.5:.32)*env+')';c.fillRect(-20,-20,W+40,H+40)
        if(fx.ring){const ring=tinted(fx.ring,color,'ring'),g=.4+.6*smooth(t/.3),p=1+Math.sin(now/70)*.04
          sprite(c,ring,ax,ay-2,origin.size*1.25*g*p,0,env,false,true);sprite(c,ring,ax,ay-2,origin.size*.8*g/p,0,env*.8,false,true)}
        // hạt sáng bay lên
        if(t<impactPhase)for(let i=0;i<14;i++){const k=((now/900+i*.137)%1),x=ax+Math.sin(i*2.3)*origin.size*.42,y=ay-k*origin.size*.9
          glow(c,x,y,5+((i*7)%5),color,env*Math.sin(Math.PI*k))}
      }
      const figures=Array.from({length:10},(_,n)=>{
        const s=Math.floor(n/5),i=n%5,p=home(s,i)
        const active=!!strike&&s===side&&i===actor
        const struck=!!strike&&s!==side&&i===victim
        const frame=active&&t>.16&&t<.86?(t<.39?1:t<.61?2:t<.72?3:4):0
        const foot=active?Math.abs(Math.sin(approach*Math.PI*2))*4:0
        return {...p,n,s,i,x:active?ax:p.x+(struck?dir*12*recoil:0),y:active?ay:p.y,frame,active,struck,foot}
      }).sort((a,b)=>a.y-b.y)
      for(const p of figures){
        c.save();c.translate(p.x,p.y);c.strokeStyle=p.s?'#81cfff':'#7affb3';c.lineWidth=p.active?3:1.7;c.fillStyle='#17233970';c.shadowColor=c.strokeStyle;c.shadowBlur=p.active?10:5
        c.beginPath();c.ellipse(0,-2,p.size*.25,p.size*.042,0,0,Math.PI*2);c.fill();c.stroke();c.restore()
        c.save();c.translate(p.x,p.y-p.foot);if(p.s)c.scale(-1,1)
        if(p.struck)c.rotate(-dir*recoil*.085*(p.s?-1:1))
        const sprite=images[1+p.n], cell=sprite.naturalHeight
        c.drawImage(sprite,cell*p.frame,0,cell,cell,-p.size/2,-p.size,p.size,p.size);c.restore()
      }
      if(strike && t>=releasePhase-.12 && t<releasePhase){
        // tụ lực ở tay trước khi phóng
        const k=(t-releasePhase+.12)/.12
        glow(c,ax+dir*origin.size*.22,ay-origin.size*.49,(big?60:38)*k,color,.9*k)
      }
      if(strike && t>=releasePhase && t<=.9){
        const sx=ax+dir*origin.size*.22,sy=ay-origin.size*.49
        const from={x:sx,y:sy}
        const size=ult?340:big?290:230
        const lift=['wind','sound','flame','rise'].includes(kind)?50:kind==='arrow'?36:12
        // tuyệt kỹ: ba đòn nối nhau, đòn cuối to nhất
        const shots=ult?[{d:0,sz:.62,l:-38},{d:.07,sz:.62,l:44},{d:.14,sz:1,l:0}]:[{d:0,sz:1,l:0}]
        const span=impactPhase-releasePhase
        for(const sh of shots){
          const u0=(t-releasePhase)/span*(1+shots[shots.length-1].d/span)-sh.d/span
          if(u0<0||u0>1)continue
          const u=smooth(u0)
          // vệt bóng mờ phía sau
          c.save();c.globalCompositeOperation='lighter'
          for(const [lag,al] of [[.09,.32],[.05,.5]] as const){const ul=smooth(Math.max(0,u0-lag));drawBolt(c,fx,kind,color,from,aim,ul,size*sh.sz*.9,al,lift+sh.l,now)}
          c.restore()
          drawBolt(c,fx,kind,color,from,aim,u,size*sh.sz,1,lift+sh.l,now)
        }
        if(t>=impactPhase){
          // nổ va chạm: ngôi sao xoay phồng, vòng sóng, tia lửa, chớp sáng
          const v=Math.min(1,(t-impactPhase)/.3), hx=aim.x+dir*12*recoil, hy=aim.y
          const fade=v<.5?1:1-(v-.5)/.5
          glow(c,hx,hy,(ult?190:big?140:95)*(.5+.5*v),color,.9*fade)
          if(fx.star)sprite(c,fx.star,hx,hy,(ult?300:big?220:150)*(.35+.9*(1-(1-Math.min(1,v*2.5))**3)),v*1.4*dir,fade)
          if(fx.ring){const ring=tinted(fx.ring,color,'ring');sprite(c,ring,hx,target.y,target.size*(.6+1.6*v)*(ult?1.4:1),0,(1-v)*.9,false,true);if(big)sprite(c,fx.ring,hx,hy,target.size*(.3+1.3*v),0,(1-v)*.7,false,true)}
          c.save();c.globalCompositeOperation='lighter'
          for(const p of sparks){const d=(30+170*p.v)*(1-(1-v)**2)*(ult?1.3:1);c.globalAlpha=1-v;c.fillStyle=p.white?'#ffffff':color;c.shadowColor=color;c.shadowBlur=10
            c.beginPath();c.arc(hx+Math.cos(p.a)*d,hy+Math.sin(p.a)*d*.7+v*v*40,p.r*(1-v*.6),0,Math.PI*2);c.fill()}
          c.restore()
        }
      }
      c.restore()
      if(strike&&t>=impactPhase){const fl=Math.max(0,1-(t-impactPhase)/.08)*(ult?.42:big?.25:.1);if(fl>0){c.fillStyle='rgba(255,250,235,'+fl+')';c.fillRect(0,0,W,H)}}
      if(strike&&t>=impactPhase&&!hit){hit=true;onHit()}
      if(strike){if(t<1)request=requestAnimationFrame(draw);else onRest()}
    }
    request=requestAnimationFrame(draw)
    const observer=new ResizeObserver(()=>{
      resize()
      if(!strike){cancelAnimationFrame(request);request=requestAnimationFrame(draw)}
    })
    observer.observe(canvas)
    return ()=>{observer.disconnect();cancelAnimationFrame(request)}
  },[images,left,right,strike,onHit,onRest])
  return <div className="king-arena"><canvas ref={ref} width="1280" height="720" aria-label={factions[left]+' đấu '+factions[right]}/>
  {error&&<button onClick={()=>setRetry(v=>v+1)}>Tải lại đấu trường</button>}</div>
}


