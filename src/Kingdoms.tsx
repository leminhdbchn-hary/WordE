import { useCallback, useEffect, useRef, useState } from 'react'
import type { Course, Level } from './game/types'
import { makeCourseMatch, spoken } from './game/questions'
import { recordResult } from './game/review'
import { canSpeak, speak, stopSpeaking } from './speech'
import { OrderBuilder } from './OrderBuilder'
import Arena, { asset, factions, generals, skillName, type Strike } from './KingdomArena'
import './kingdoms.css'

const palette=['#af78e1','#71c995','#77abef','#ed806a']
const leaders=[2,1,3,2]
function Portrait({f,i}:{f:number;i:number}) {
  return <span aria-hidden="true" className="king-portrait" style={{backgroundImage:'url('+asset(f+'-'+i)+')'}}/>
}

function Match({left,right,level,course,onBack}:{left:number;right:number;level:Level;course:Course;onBack:()=>void}) {
  const [questions]=useState(()=>makeCourseMatch(course,level,5,canSpeak()))
  const [round,setRound]=useState(0),[hp,setHp]=useState([100,100])
  const [picked,setPicked]=useState<string|null>(null)
  const [strike,setStrike]=useState<Strike|null>(null),[done,setDone]=useState(false)
  const [ready,setReady]=useState(false),[score,setScore]=useState(0)
  const [message,setMessage]=useState(''),[history,setHistory]=useState<string[]>([])
  const locked=useRef(false)
  const q=questions[round]
  const correct=picked===q.answer
  const onReady=useCallback(()=>setReady(true),[])
  const onHit=useCallback(()=>{
    if(!strike)return
    const victim=1-strike.side
    const damage=(strike.side===0)===correct?19:8
    setHp(h=>h.map((v,i)=>i===victim?Math.max(0,v-damage):v))
    setMessage(generals[victim===0?left:right][strike.target]+' trúng chiêu  −'+damage)
  },[strike,correct,left,right])
  const onRest=useCallback(()=>{
    if(!strike)return
    if(strike.side===0){setMessage('');setStrike({side:1,actor:round%5,target:round%5});return}
    setStrike(null)
    if(round+1===questions.length){setDone(true);return}
    setRound(round+1);setPicked(null);setMessage('');locked.current=false
  },[strike,round,questions.length])
  useEffect(()=>{
    if(!ready||done)return
    if(q.kind==='listen')speak(q.word.word)
    if(q.kind==='reply'&&q.hear)speak(spoken(q.hear))
    return ()=>stopSpeaking()
  },[q,ready,done])
  function answer(value:string){
    if(locked.current||!ready||done)return
    locked.current=true
    stopSpeaking()
    const ok=value===q.answer
    recordResult(q.word.word,ok)
    if(ok)setScore(s=>s+1)
    else setHistory(h=>[...h,q.answer+' — '+q.word.vi])
    setPicked(value);setStrike({side:0,actor:round%5,target:round%5})
  }
  const action=strike?generals[strike.side?right:left][strike.actor]+' · '+skillName(strike.side?right:left,strike.actor):''
  return <section className="king-match">
    <header className="king-bar"><button onClick={onBack} aria-label="Về màn chọn phe">‹</button><b>{factions[left]} đấu {factions[right]}</b><small>{level} · Câu {round+1}/{questions.length}</small></header>
    <div className="king-field"><Arena left={left} right={right} strike={strike} onHit={onHit} onRest={onRest} onReady={onReady}/>
      <div className="king-hud">{[left,right].map((f,s)=><div key={s}><b>{factions[f]} · {hp[s]}</b><progress max="100" value={hp[s]} style={{accentColor:palette[f]}}/></div>)}</div>
      {action&&<p className="king-action" role="status">{action}{message&&<small>{message}</small>}</p>}
    </div>
    <div className="king-question">{done?<><h2>{hp[0]>hp[1]?'Chiến thắng!':hp[0]===hp[1]?'Hòa trận':'Thất bại'}</h2><p>Bạn trả lời đúng {score}/{questions.length} câu.</p>{history.length>0&&<details><summary>Ôn câu sai</summary>{history.map((s,i)=><p key={i}>{s}</p>)}</details>}<button className="primary" onClick={onBack}>Chọn đội hình</button></>:<>
      <h3>{q.kind==='listen'?'Nghe và chọn từ đúng':q.prompt}</h3>
      {(q.kind==='listen'||q.kind==='reply')&&<button onClick={()=>speak(q.hear?spoken(q.hear):q.word.word)}>Nghe lại</button>}
      {q.kind==='order'&&q.chunks?<OrderBuilder key={round} chunks={q.chunks} answer={q.answer} phase={!ready?'wait':picked===null?'question':'reveal'} picked={picked} onDone={answer}/>:<div className="king-options">{q.options.map((v,i)=><button key={i} disabled={!ready||picked!==null} className={picked!==null&&v===q.answer?'correct':v===picked?'incorrect':''} onClick={()=>answer(v)}>{v}</button>)}</div>}
      <small>{!ready?'Đang tải đấu trường…':picked===null?'Trả lời đúng để đội bạn gây thêm sát thương.':correct?'Chính xác!':'Đáp án đúng: '+q.answer}</small>
    </>}</div>
  </section>
}

export default function Kingdoms({level,course,onBack}:{level:Level;course:Course;onBack:()=>void}){
  const [left,setLeft]=useState(1),[right,setRight]=useState(2),[playing,setPlaying]=useState(false)
  if(playing)return <Match left={left} right={right} level={level} course={course} onBack={()=>setPlaying(false)}/>
  return <section className="king-select"><header className="king-bar"><button onClick={onBack} aria-label="Về chọn nhân vật">‹</button><b>Tam Quốc · 5 đấu 5</b><small>{level}</small></header>
    <div className="grid2" aria-label="Chọn chế độ"><button className="pill" onClick={onBack}>Đấu đơn</button><button className="pill on" aria-pressed="true">Tam Quốc · 5 đấu 5</button></div><h1>Chọn phe</h1><p>Mỗi phe có 5 tướng lần lượt ra chiêu.</p>
    <div className="king-cards">{factions.map((name,f)=><button key={name} style={{background:'linear-gradient(150deg,'+palette[f]+'70,#101729)'}} aria-pressed={left===f} onClick={()=>{if(right===f)setRight(left);setLeft(f)}}><Portrait f={f} i={leaders[f]}/><strong>{name}</strong></button>)}</div>
    <h3>Đội hình {factions[left]}</h3><div className="king-roster">{generals[left].map((name,i)=><div key={name}><Portrait f={left} i={i}/><small>{name}</small></div>)}</div>
    <label className="king-enemy">Đối thủ máy <select value={right} onChange={e=>setRight(Number(e.target.value))}>{factions.map((f,i)=>i!==left&&<option key={i} value={i}>{f}</option>)}</select></label>
    <button className="primary" onClick={()=>setPlaying(true)}>Vào đấu trường</button>
  </section>
}
