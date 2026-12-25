import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { gradeBooster, boosters, topics as allTopics, boosterParts } from '../data/booster.js'

const read = file => JSON.parse(readFileSync('data/booster/' + file + '.json'))
const answers = read('answers')
const topics = allTopics.filter(t => t.level === 'KET')

test('Booster covers all 42 two-page worksheets with 181 graded questions and 12 open tasks', () => {
  const pages = topics.flatMap(t => t.pages).sort((a, b) => a - b)
  assert.equal(topics.length, 21)
  assert.deepEqual(pages, Array.from({ length: 42 }, (_, i) => 12 + 2 * i))
  const tips = read('tips')
  const corrections = read('corrections')
  let auto = 0, manual = 0, figures = 0
  for (const page of pages) {
    const unit = boosters[-page]
    const { skill, num, group, warmup } = unit
    assert.ok(tips[group].length)
    assert.equal(corrections[group].slice(1, 3).filter(s => s.startsWith('*')).length, 1)
    assert.equal(warmup.choices.filter(s => s.startsWith('*')).length, 1)
    const paper = read(page + '/paper')
    assert.doesNotMatch(JSON.stringify(paper), /"(keys|script|sample|answers)":|[�]/)
    const parts = boosterParts(unit)
    const ids = parts.filter(part => !part.manual).flatMap(part => part.ids)
    const spec = answers[page]
    assert.deepEqual(Object.keys(spec.keys), ids)
    const correct = Object.fromEntries(Object.entries(spec.keys).map(([id, keys]) => [id, keys[0]]))
    assert.ok(Object.values(gradeBooster(spec, correct)).every(v => v.ok))
    assert.ok(Object.values(gradeBooster(spec, {})).every(v => !v.ok))
    auto += ids.length
    manual += parts.filter(p => p.manual).length
    const count = parts[0].ids.length
    if (skill === 'Reading') {
      if (num === 1) assert.equal(paper.notices.length, count)
      if (num === 2) assert.equal(paper.profiles.questions.length, count)
      if (num === 3) assert.equal(paper.article.questions.length, count)
      if (num === 4) assert.equal(paper.cloze.text.split('#').length - 1, count)
      if (num === 5) assert.equal(paper.email.text.split('#').length - 2, count)
      if (unit.track) assert.equal(paper.bonus.length, parts[1].ids.length)
    }
    if (skill === 'Writing') assert.ok(spec.sample.length > 100)
    if (skill === 'Speaking') assert.equal(paper.speaking[num - 1].length, num === 1 ? 14 : 7)
    if (skill === 'Listening') {
      const fields = [paper.pictures, paper.notes?.rows.slice(1), paper.conversation?.questions, paper.shorts, paper.match?.items]
      assert.equal(fields[num - 1].length, 5)
      if (paper.notes) assert.ok(paper.notes.rows.slice(1).every(row => row[1].includes('#')))
    }
    const images = readdirSync('data/booster/' + page).filter(n => n.endsWith('.webp'))
    const [prefix, size] = paper.pictures ? ['l', 15] : skill === 'Writing' && num === 7
      ? ['w', 3] : skill === 'Speaking' && num === 2 ? ['s', 5] : ['', 0]
    assert.equal(images.length, size)
    for (let i = 1; i <= size; i++) assert.ok(images.includes(prefix + i + '.webp'))
    figures += size
  }
  assert.deepEqual([auto, manual, figures], [181, 12, 69])
})

test('Booster uses all 17 original Cambridge practice tracks and 91 ordered answer highlights', () => {
  const { tracks } = read('audio/manifest')
  const audio = Object.values(boosters).filter(u => u.level === 'KET' && u.track).sort((a, b) => a.page - b.page)
  assert.equal(audio.length, 17)
  let highlights = 0
  for (const [index, unit] of audio.entries()) {
    const { track, page } = unit
    assert.equal(track, index + 1)
    assert.equal(unit.audio, 'booster/audio/' + track + '.mp3')
    const bytes = readFileSync('data/booster/audio/' + track + '.mp3')
    assert.equal(bytes.length, tracks[track].size)
    assert.equal(createHash('sha256').update(bytes).digest('hex'), tracks[track].sha256)
    const { hints, text } = answers[page].script
    assert.equal(hints.length, boosterParts(unit).find(p => p.track).ids.length)
    let offset = 0
    for (const hint of hints) {
      const next = text.indexOf(hint, offset)
      assert.ok(next >= offset && hint.length, 'Track ' + track + ' · ' + hint)
      offset = next + hint.length
      highlights++
    }
  }
  assert.equal(highlights, 91)
})

test('Booster accepts spelling, punctuation, clock and phone number variants', () => {
  assert.ok(gradeBooster(answers[26], { L8: "The woman's laptop." }).L8.ok)
  assert.ok(gradeBooster(answers[60], { L5: '215 0699' }).L5.ok)
  assert.ok(gradeBooster(answers[64], { L4: '9 p.m.' }).L4.ok)
  assert.equal(gradeBooster(answers[64], { L4: '9 a.m.' }).L4.ok, false)
})

test('Exam Booster answer key, pp. 113–130, matches each numbered exam response', () => {
  // The printed key gives letters for multiple choice, and words for the gap fills.
  const printed = {
    12: 'ACBBAC', 14: 'BCACCB', 16: 'CBBACA',
    18: 'CBABACB', 20: 'CABABCA', 22: 'CACABABABBABBAA',
    24: 'BABCC', 26: ['B','A','C','B','C','Saturday','no','yes','eight','no','burgers','jeans','woman’s'],
    28: 'BACAB', 30: 'BCCABA', 32: 'CABBCC', 34: 'ABCBCA',
    36: ['what','Do','as','to','’ll','the'],
    38: ['to','us','a','for','Is','what'],
    40: ['to','plenty','that','a','the','whether'],
    54: 'BACBA', 56: 'BBBAC', 58: 'AACBB',
    60: ['eight','Aug','£475','towels','2150699'],
    62: ['library','Moore','Spanish','five','467402'],
    64: ['Wednesdays','75 pounds','August','21.00','Bracknell'],
    66: 'BACBB', 68: 'AABBC', 70: 'CCABC',
    72: 'BBCAA', 74: 'BCCAA', 76: 'BCACB',
    78: 'FCBAD', 80: 'GBAEC', 82: 'HFGDA',
  }
  let count = 0
  for (const [page, expected] of Object.entries(printed)) {
    const ids = boosterParts(boosters[-page]).flatMap(p => p.ids)
    assert.equal(ids.length, expected.length)
    const submission = Object.fromEntries(ids.map((id, i) => [id, expected[i]]))
    const results = gradeBooster(answers[page], submission)
    for (const id of ids) {
      assert.equal(results[id].ok, true, 'p. ' + page + ' · ' + id)
      count++
    }
  }
  assert.equal(count, 181)
})

test('Listening accepts equivalent times and keeps morning and evening distinct', () => {
  for (const answer of ['9p.m.', '9:00 p.m.', '9.00pm', '21:00']) {
    assert.equal(gradeBooster(answers[64], { L4: answer }).L4.ok, true, answer)
  }
  for (const answer of ['9am', '9.00 a.m.', '9:30 p.m.', '19:00']) {
    assert.equal(gradeBooster(answers[64], { L4: answer }).L4.ok, false, answer)
  }
  assert.equal(gradeBooster(answers[64], { L1: 'Wednesday' }).L1.ok, true)
  assert.equal(gradeBooster(answers[62], { L4: '5.00' }).L4.ok, true)
  assert.equal(gradeBooster(answers[26], { L4: 'at 8.00' }).L4.ok, true)
})
