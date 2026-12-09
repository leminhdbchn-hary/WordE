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
export type Strike = {side: number; actor: number; target: number; empowered?: boolean}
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

export default function KingdomArena({left,right,strike,onHit,onRest,onReady}:{
  left:number;right:number;strike:Strike|null;onHit:()=>void;onRest:()=>void;onReady:()=>void
}) {
  const ref=useRef<HTMLCanvasElement>(null)
  const [images,setImages]=useState<HTMLImageElement[]>([])
  const [error,setError]=useState(false)
  const [retry,setRetry]=useState(0)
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
      c.drawImage(images[0],0,0,W,H)
      const t=strike?strikePhase(now-start):0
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
      if(strike && t>=releasePhase && t<=.72){
        const u=smooth((t-releasePhase)/(impactPhase-releasePhase)),sx=ax+dir*origin.size*.22,sy=ay-origin.size*.49
        const x=sx+(aim.x-sx)*u,y=sy+(aim.y-sy)*u,angle=Math.atan2(aim.y-sy,aim.x-sx)
        const color=kind==='flame'?'#62ff98':kind==='bolt'?'#dc8dff':colors[f]
        c.save();c.lineCap='round';c.strokeStyle=color;c.fillStyle=color;c.shadowColor=color;c.shadowBlur=strike.empowered?22:10;c.lineWidth=strike.empowered?7:4
        if(t<impactPhase){
          c.translate(x,y);c.rotate(angle)
          const scale=strike.empowered?1.85:1.65
          c.scale(scale,scale)
          c.beginPath()
          if(kind==='arrow'||kind==='thrust'){c.moveTo(-38,0);c.lineTo(5,0);c.lineTo(-6,-5);c.moveTo(5,0);c.lineTo(-6,5)}
          else if(kind==='bolt'){c.moveTo(-65,4);c.lineTo(-44,-8);c.lineTo(-30,5);c.lineTo(-17,-4);c.lineTo(0,0)}
          else if(kind==='sound'||kind==='wind'){for(const r of [10,21,32]){c.moveTo(Math.cos(-1)*r,Math.sin(-1)*r);c.arc(0,0,r,-1,1)}}
          else if(kind==='flame'){c.arc(0,0,10,0,Math.PI*2);c.fill()}
          else {c.arc(-22,0,31,-1.1,1.1);if(kind==='cross'){c.moveTo(-10,-16);c.lineTo(5,16)}}
          c.stroke()
        }else{
          const v=(t-impactPhase)/.17;c.globalAlpha=1-v;c.translate(aim.x+dir*12*recoil,aim.y);c.scale(1.35,1.35)
          c.beginPath();c.arc(0,0,5+v*29,0,Math.PI*2);c.stroke()
          if(strike.empowered){c.strokeStyle='#ffe4a0';c.beginPath();c.arc(0,0,10+v*52,0,Math.PI*2);c.stroke()}
          for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*(8+v*20),Math.sin(a)*(8+v*20));c.lineTo(Math.cos(a)*(15+v*34),Math.sin(a)*(15+v*34));c.stroke()}
        }
        c.restore()
      }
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


