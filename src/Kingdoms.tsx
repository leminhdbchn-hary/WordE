import type { CSSProperties } from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Course, Level } from './game/types'
import { makeCourseMatch, spoken } from './game/questions'
import { applyAnswer, newFighter } from './game/engine'
import { COMBO_BOOST_AT, COMBO_MULTIPLIER, MAX_HP, QUESTIONS_PER_MATCH, SPECIAL_AT } from './game/rules'
import { recordResult } from './game/review'
import { canSpeak, speak, stopSpeaking } from './speech'
import { OrderBuilder } from './OrderBuilder'
import Arena, { asset, factions, generals, skillName, type Strike } from './KingdomArena'
import './kingdoms.css'

const palette=['#af78e1','#71c995','#77abef','#ed806a']
const factionStyle=(f:number):CSSProperties=>({'--faction':palette[f]} as CSSProperties)
const leaders=[2,1,3,2]
function Portrait({f,i}:{f:number;i:number}) {
  return <span aria-hidden="true" className="king-portrait" style={{backgroundImage:'url('+asset('portraits')+')',backgroundSize:'500% 400%',backgroundPosition:(i*25)+'% '+(f*100/3)+'%'}}/>
}

const teamHealth = MAX_HP
type TeamStrike = Strike & { damage: number; special?: boolean }

function Match({left,right,level,course,onBack}:{left:number;right:number;level:Level;course:Course;onBack:()=>void}) {
  const [questions]=useState(()=>{
    const audio=canSpeak()
    const deck=makeCourseMatch(course,level,QUESTIONS_PER_MATCH,audio)
    while(deck.length<QUESTIONS_PER_MATCH){
      const extra=makeCourseMatch(course,level,QUESTIONS_PER_MATCH,audio)
      if(!extra.length)throw new Error('Không tìm thấy câu hỏi cho trình độ này')
      const fresh=extra.filter(q=>!deck.some(existing=>existing.word.word===q.word.word))
      deck.push(...(fresh.length?fresh:extra).slice(0,QUESTIONS_PER_MATCH-deck.length))
    }
    return deck
  })
  const [round,setRound]=useState(0),[hp,setHp]=useState([teamHealth,teamHealth])
  const [picked,setPicked]=useState<string|null>(null)
  const [strike,setStrike]=useState<TeamStrike|null>(null),[done,setDone]=useState(false)
  const [ready,setReady]=useState(false),[fighter,setFighter]=useState(()=>newFighter('axe'))
  const [message,setMessage]=useState(''),[history,setHistory]=useState<string[]>([])
  const healthRef=useRef(hp)
  const locked=useRef(false)
  const questionStarted=useRef(0)
  const q=questions[round]
  const correct=picked===q.answer
  const onReady=useCallback(()=>setReady(true),[])
  // ?debug: lộ đáp án để test tự động bấm đúng (quay clip hiệu ứng)
  useEffect(()=>{if(location.search.includes('debug'))(window as unknown as {__kqAnswer?:string}).__kqAnswer=q.answer},[q])
  const onHit=useCallback(()=>{
    if(!strike)return
    const victim=1-strike.side
    const damage=strike.damage
    healthRef.current=healthRef.current.map((v,i)=>i===victim?Math.max(0,v-damage):v)
    setHp(healthRef.current)
    setMessage(generals[victim===0?left:right][strike.target]+' trúng chiêu  −'+damage)
  },[strike,left,right])
  const onRest=useCallback(()=>{
    if(!strike)return
    if(healthRef.current.includes(0)){setStrike(null);setDone(true);return}
    if(strike.special){
      setStrike(null);setMessage('');locked.current=false
      if(picked!==null)setDone(true)
      return
    }
    if(strike.side===0){setMessage('');setStrike({side:1,actor:round%5,target:round%5,damage:8});return}
    setStrike(null)
    if(round+1===questions.length){
      locked.current=false
      if(!fighter.specialReady)setDone(true)
      return
    }
    setRound(round+1);setPicked(null);setMessage('');locked.current=false
  },[strike,round,questions.length,picked,fighter.specialReady])
  useEffect(()=>{
    if(!ready||done)return
    questionStarted.current=performance.now()
    if(q.kind==='listen')speak(q.word.word)
    if(q.kind==='reply'&&q.hear)speak(spoken(q.hear))
    return ()=>stopSpeaking()
  },[q,ready,done])
  function answer(value:string){
    if(locked.current||!ready||done||picked!==null)return
    locked.current=true
    stopSpeaking()
    const ok=value===q.answer
    recordResult(q.word.word,ok)
    const next=applyAnswer(fighter,{correct:ok,timeMs:performance.now()-questionStarted.current})
    setFighter(next)
    if(!ok)setHistory(h=>[...h,q.answer+' — '+q.word.vi])
    const damage=ok?Math.round(19*(next.combo>=COMBO_BOOST_AT?COMBO_MULTIPLIER:1)):8
    // trả lời sai thì tướng mình không ra chiêu, chỉ có tướng địch đánh trả
    setPicked(value);setStrike(ok?{side:0,actor:round%5,target:round%5,damage,empowered:next.combo>=COMBO_BOOST_AT}:{side:1,actor:round%5,target:round%5,damage:19})
  }
  function cast(){
    if(!ready||done||locked.current||!fighter.specialReady)return
    locked.current=true
    setFighter(f=>({...f,specialReady:false}))
    setMessage('')
    setStrike({side:0,actor:round%5,target:round%5,damage:25,special:true,empowered:true})
  }
  const finalCharge=!done&&!strike&&picked!==null&&round+1===questions.length
  const actingFaction=strike?.side?right:left
  const result=hp[0]>hp[1]?'win':hp[0]===hp[1]?'draw':'lose'
  return <section className="king-match">
    <header className="king-bar"><button onClick={onBack} aria-label="Về màn chọn phe">‹</button><div><small>Word Duel · Tam Quốc</small><b>{factions[left]} đấu {factions[right]}</b></div><span className="chip">{level}</span></header>
    <div className="king-field"><Arena left={left} right={right} strike={strike} onHit={onHit} onRest={onRest} onReady={onReady}/>
      <div className="king-hud">{[left,right].map((f,s)=><div key={s}><b>{s===0?'Bạn':'Máy'} · {factions[f]} <span>{hp[s]} HP</span></b><progress aria-label={'Máu phe '+factions[f]} max={teamHealth} value={hp[s]} style={{accentColor:palette[f]}}/></div>)}</div>
      {strike&&(strike.special||strike.empowered)&&<div key={round+'-'+strike.side+'-'+Boolean(strike.special)} className="skill-callout" style={factionStyle(actingFaction)} role="status">
        <Portrait f={actingFaction} i={strike.actor}/><div><small>{generals[actingFaction][strike.actor]}</small><strong>{strike.special?'Tuyệt kỹ · ':strike.empowered?'Combo · ':''}{skillName(actingFaction,strike.actor)}</strong></div>
        {message&&<span className="skill-impact">{message}</span>}
      </div>}
    </div>
    <div className="king-question"><div className="duel-progress"><progress aria-label="Tiến độ trận đấu" value={round+1} max={questions.length}/><b>Câu {round+1}/{questions.length}</b></div>{done?<><header className="team-finale" data-result={result} style={factionStyle(left)}>
        <div className="finale-lineup" aria-hidden="true">{[0,1,3,4,2].map(i=><Portrait key={i} f={left} i={i}/>)}</div>
        <p>Đội hình {factions[left]}</p><h2>{result==='win'?'Chiến thắng!':result==='draw'?'Hòa trận':'Thất bại'}</h2>
      </header><div className="king-stats"><div><small>Câu đúng</small><b>{fighter.correct}/{round+(picked!==null?1:0)}</b></div><div><small>Combo dài nhất</small><b>×{fighter.bestCombo}</b></div><div><small>Điểm</small><b>{fighter.score}</b></div></div>{history.length>0&&<details><summary>Ôn câu sai</summary>{history.map((s,i)=><p key={i}>{s}</p>)}</details>}<button className="primary" onClick={onBack}>Chọn đội hình</button></>:<>
      <div className="question"><small>{q.word.topic}</small><h3>{q.kind==='listen'?'Nghe và chọn từ đúng':q.prompt}</h3></div>
      {(q.kind==='listen'||q.kind==='reply')&&<button onClick={()=>speak(q.hear?spoken(q.hear):q.word.word)}>Nghe lại</button>}
      {q.kind==='order'&&q.chunks?<OrderBuilder key={round} chunks={q.chunks} answer={q.answer} phase={!ready||(strike?.special&&picked===null)?'wait':picked===null?'question':'reveal'} picked={picked} onDone={answer}/>:<div className="king-options">{q.options.map((v,i)=><button key={i} disabled={!ready||picked!==null||!!strike} className={'answer '+(picked!==null&&v===q.answer?'correct':v===picked?'incorrect':'')} onClick={()=>answer(v)}>{v}</button>)}</div>}
      <small className="duel-feedback" role="status">{!ready?'Đang tải đấu trường…':picked===null?'Trả lời đúng để đội bạn gây thêm sát thương.':correct?'Chính xác!':'Đáp án đúng: '+q.answer}</small>
      <div className="row-between duel-tools"><span className="chip">Combo ×{fighter.combo}</span><button className={'special '+(fighter.specialReady?'ready':'')} onClick={cast} disabled={!ready||!!strike||!fighter.specialReady}>{fighter.specialReady?'Dùng chiêu: '+skillName(left,round%5):'Chiêu đặc biệt · '+(SPECIAL_AT-fighter.combo%SPECIAL_AT)+' câu liên tiếp nữa'}</button></div>
      {finalCharge&&<button className="secondary" onClick={()=>setDone(true)}>Xem kết quả</button>}
    </>}</div>
  </section>
}

export default function Kingdoms({level,course,onBack}:{level:Level;course:Course;onBack:()=>void}){
  const [left,setLeft]=useState(1),[right,setRight]=useState(2),[playing,setPlaying]=useState(false)
  if(playing)return <Match left={left} right={right} level={level} course={course} onBack={()=>setPlaying(false)}/>
  return <section className="king-select"><header className="king-bar"><button onClick={onBack} aria-label="Về chọn nhân vật">‹</button><b>Tam Quốc · 5 đấu 5</b><small>{level}</small></header>
    <div className="grid2" aria-label="Chọn chế độ"><button className="pill" onClick={onBack}>Đấu đơn</button><button className="pill on" aria-pressed="true">Tam Quốc · 5 đấu 5</button></div><h1>Chọn phe</h1><p>Mỗi phe có 5 tướng lần lượt ra chiêu.</p>
    <div className="king-cards">{factions.map((name,f)=><button key={name} style={factionStyle(f)} aria-pressed={left===f} onClick={()=>{if(right===f)setRight(left);setLeft(f)}}><Portrait f={f} i={leaders[f]}/><span className="faction-caption"><strong>{name}</strong><small>{generals[f][leaders[f]]}</small></span></button>)}</div>
    <h3>Đội hình {factions[left]}</h3><div className="king-roster" style={factionStyle(left)}>{generals[left].map((name,i)=><div key={name}><Portrait f={left} i={i}/><small>{name}</small></div>)}</div>
    <label className="king-enemy">Đối thủ máy <select value={right} onChange={e=>setRight(Number(e.target.value))}>{factions.map((f,i)=>i!==left&&<option key={i} value={i}>{f}</option>)}</select></label>
    <button className="primary" onClick={()=>setPlaying(true)}>Vào đấu trường</button>
  </section>
}


