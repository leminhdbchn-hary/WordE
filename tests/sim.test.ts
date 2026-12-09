import assert from 'node:assert'
import { test } from 'node:test'
import { newFighter, resolveRound, castSpecial, botAnswer, baseDamage, finalDamage, outcome } from '../src/game/engine'
import { makeMatch, BLANK } from '../src/game/questions'
import { BOTS } from '../src/game/rules'

test('sát thương theo tốc độ và nội tại', () => {
  assert.equal(baseDamage('knight', 2000), 12)
  assert.equal(baseDamage('knight', 3500), 10)
  assert.equal(baseDamage('ninja', 3500), 12)
  assert.equal(baseDamage('mage', 8000), 8)
  assert.equal(finalDamage(12, 'axe', 'mage'), 14)
  assert.equal(finalDamage(12, 'mage', 'knight'), 10)
})

test('combo x1.5 từ câu thứ 3, người nhanh đánh trước', () => {
  let me = newFighter('mage'), bot = newFighter('ninja')
  const r1 = resolveRound(me, bot, { correct: true, timeMs: 2000 }, { correct: false, timeMs: 5000 })
  assert.equal(r1.bot.hp, 88)
  let s = r1
  s = resolveRound(s.me, s.bot, { correct: true, timeMs: 2000 }, { correct: false, timeMs: 5000 })
  s = resolveRound(s.me, s.bot, { correct: true, timeMs: 2000 }, { correct: false, timeMs: 5000 })
  assert.equal(s.bot.hp, 100 - 12 - 12 - 18)
})

test('đối thủ gục thì không đánh lại', () => {
  const me = { ...newFighter('axe') }, bot = { ...newFighter('mage'), hp: 5 }
  const r = resolveRound(me, bot, { correct: true, timeMs: 1000 }, { correct: true, timeMs: 2000 })
  assert.equal(r.bot.hp, 0)
  assert.equal(r.me.hp, 100)
  assert.equal(r.events.length, 1)
})

test('chiêu đặc biệt mở sau 5 câu đúng liên tiếp; khiên chặn một đòn', () => {
  let me = newFighter('knight'), bot = newFighter('axe')
  for (let i = 0; i < 5; i++) ({ me, bot } = resolveRound(me, bot, { correct: true, timeMs: 1000 }, { correct: false, timeMs: 4000 }))
  assert.ok(me.specialReady)
  ;[me, bot] = castSpecial(me, bot, 'me')
  assert.ok(me.shield)
  const r = resolveRound(me, bot, { correct: false, timeMs: null }, { correct: true, timeMs: 3000 })
  assert.equal(r.me.hp, 100)
  assert.equal(r.me.shield, false)
})

test('mỗi trận 15 câu, không lặp từ, 4 đáp án khác nhau, có đáp án đúng', () => {
  const kinds = new Set<string>()
  for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1'] as const) for (let k = 0; k < 60; k++) {
    const qs = makeMatch(lv, 15, true)
    assert.equal(qs.length, 15)
    assert.equal(new Set(qs.map((q) => q.word.word)).size, 15)
    for (const q of qs) {
      kinds.add(q.kind)
      if (q.kind === 'fill') assert.ok(q.prompt.includes(BLANK) && !new RegExp(`\\b${q.answer}\\b`, 'i').test(q.prompt), q.prompt)
    }
    for (const q of qs) {
      assert.equal(q.options.length, 4, q.prompt)
      assert.equal(new Set(q.options).size, 4, q.prompt)
      assert.ok(q.options.includes(q.answer))
    }
  }
  assert.deepEqual([...kinds].sort(), ['en-vi', 'fill', 'listen', 'vi-en'])
})

test('cân bằng: mô phỏng 2000 trận người chơi 75% đúng, trả lời 2–6 giây', () => {
  for (const lvl of ['easy', 'mid', 'hard'] as const) {
    let wins = 0, qSum = 0
    for (let n = 0; n < 2000; n++) {
      let me = newFighter('knight'), bot = newFighter('axe'), q = 0
      while (q < 15 && me.hp > 0 && bot.hp > 0) {
        q++
        if (me.specialReady) [me, bot] = castSpecial(me, bot, 'me')
        if (bot.specialReady) [bot, me] = castSpecial(bot, me, 'bot')
        const r = resolveRound(me, bot, { correct: Math.random() < 0.75, timeMs: 2000 + Math.random() * 4000 }, botAnswer(lvl))
        me = r.me; bot = r.bot
      }
      if (outcome(me, bot) === 'win') wins++
      qSum += q
    }
    console.log(`máy ${BOTS[lvl].name}: thắng ${(wins / 20).toFixed(0)}%, trận dài TB ${(qSum / 2000).toFixed(1)} câu`)
  }
})

test('khóa công sở: mỗi cấp 15 tình huống × 4 câu, mỗi trận 15 tình huống khác nhau, đủ 4 dạng bài', async () => {
  const { makeCourseMatch, chunkSentence } = await import('../src/game/questions')
  const { workplace } = await import('../src/game/workplace')
  const kinds = new Set<string>()
  for (const level of ['A1', 'A2', 'B1', 'B2', 'C1'] as const) {
    assert.equal(workplace[level].length, 15)
    for (const g of workplace[level]) {
      assert.equal(g.lines.length, 4)
      assert.equal(new Set(g.lines.map(l => l[1])).size, 4)
      for (const l of g.lines) assert.ok(l.every(Boolean) && l[1] !== l[4])
    }
    for (let round = 0; round < 20; round++) {
      const questions = makeCourseMatch('workplace', level, 15, true)
      assert.equal(questions.length, 15)
      assert.equal(new Set(questions.map(q => q.answer)).size, 15)
      assert.equal(new Set(questions.map(q => q.word.topic)).size, 15) // chưa học gì: mỗi tình huống một câu
      for (const q of questions) {
        kinds.add(q.kind)
        assert.ok(q.office && q.word.level === level && q.word.vi)
        assert.ok(q.options.includes(q.answer))
        assert.equal(new Set(q.options).size, q.options.length)
        if (q.kind === 'polite') assert.equal(q.options.length, 2)
        if (q.kind === 'order') assert.equal(q.chunks!.slice().sort().join('|'), chunkSentence(q.answer).slice().sort().join('|'))
        if (q.kind === 'reply') assert.ok(q.hear)
      }
    }
  }
  assert.deepEqual([...kinds].sort(), ['order', 'polite', 'reply', 'workplace'])
})

test('hội thoại nhập vai: mỗi trình độ 15 đoạn, mỗi đoạn 6 lượt xen kẽ, đủ chữ và nghĩa', async () => {
  const { DIALOGUES } = await import('../src/game/dialogues')
  for (const [level, list] of Object.entries(DIALOGUES)) {
    assert.equal(list.length, 15, level)
    for (const d of list) {
      assert.equal(d.turns.length, 6, d.title)
      for (const [en, vi] of d.turns) assert.ok(en.trim() && vi.trim(), d.title)
    }
  }
})

test('Tam Quốc 5v5 kết thúc bằng KO trước câu 15 kể cả khi cả hai hết giờ', () => {
  const scenarios = [
    (round: number) => [round % 2 === 0, round % 2 === 1],
    () => [true, true],
    () => [true, false],
    () => [false, true],
    () => [false, false],
  ]
  for (const answers of scenarios) {
    let me = newFighter('ninja'), bot = newFighter('ninja')
    let rounds = 0
    while (me.hp && bot.hp && rounds < 15) {
      const [mine, theirs] = answers(rounds++)
      const result = resolveRound(me, bot, { correct: mine, timeMs: mine ? 9000 : null },
        { correct: theirs, timeMs: theirs ? 9500 : null }, true)
      me = result.me
      bot = result.bot
    }
    assert.ok(rounds < 15)
    assert.equal(Math.min(me.hp, bot.hp), 0)
  }
})
