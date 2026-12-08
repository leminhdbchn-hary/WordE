import { WORDS } from '../src/game/words.ts'
import { workplace } from '../src/game/workplace.ts'
const s = new Set<string>()
for (const w of WORDS) { s.add(w.word); if (w.example) s.add(w.example) }
for (const lv of Object.values(workplace)) for (const g of lv) for (const l of g.lines) s.add(l[1])
console.log(JSON.stringify([...s]))
