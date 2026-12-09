// In ra mọi câu/từ tiếng Anh cần file giọng đọc: npx tsx tools/tts_list.ts > all.json
import { WORDS } from '../src/game/words'
import { workplace } from '../src/game/workplace'
import { spoken } from '../src/game/questions'
import { DIALOGUES } from '../src/game/dialogues'
const s = new Set<string>()
for (const w of WORDS) { s.add(w.word); if (w.example) s.add(w.example) }
for (const lv of Object.values(workplace)) for (const g of lv) for (const l of g.lines) { s.add(l[1]); const h = spoken(l[3]); if (h) s.add(h) }
for (const lv of Object.values(DIALOGUES)) for (const d of lv) for (const [en] of d.turns) s.add(en)
console.log(JSON.stringify([...s]))
