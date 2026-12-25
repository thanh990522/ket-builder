import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { practices as allPractices, practiceId, gradePractice } from '../data/practice.js'
import { boosters, topics as allTopics } from '../data/booster.js'
import answers from '../data/practice/answers.json' with { type: 'json' }
import catalog from '../data/practice/catalog.json' with { type: 'json' }
import boosterAnswers from '../data/booster/answers.json' with { type: 'json' }

const topics = allTopics.filter(t => t.level === 'KET')
const practices = Object.fromEntries(Object.entries(allPractices).filter(([, p]) => p.level === 'KET'))

// Number of responses per section in each two-page worksheet, in page order.
// Each line corresponds to the three worksheets in one Part of the book.
const sheets = [
  [5,6,4,4], [8,8], [8,8,1],
  [8,6], [8,8], [8,8,1],
  [8,1], [8,8], [8,6,1],
  [9,4,13,1], [8,8], [16,8,5,5,1],
  [8,8,1], [8,8,1], [8,8,1],
  [7,5,1], [6,4], [8,8,1],
  [5,8,3], [7,6,8], [7,6,1,1],
  [10,10], [8,10], [10,10,1],
  [8,12,10], [10,10], [12,12,8,1],
  [6,6,16,8], [10,7], [10,10,1,1],
  [10,8,8], [5,5,10,10], [8,6,6,1],
  [8,16,12], [10,10,4], [8,6,2],
  [6,14,10], [10,14,10], [10,14,8,1],
  [8,10], [10,5], [16,6,9,1],
]
const reviews = [8,7,8,8,8,5,8,8,8,8,6,10,6,6]

test('all supplementary exercises and part reviews are reachable from their topic', () => {
  const pages = sheets.map((_, i) => 12 + 2 * i)
  assert.deepEqual(topics.flatMap(t => t.pages).sort((a, b) => a - b), pages)
  assert.equal(Object.keys(practices).length, 42)
  for (const [i, page] of pages.entries()) {
    const practice = practices[practiceId(page)]
    const group = Math.floor(i / 3)
    assert.equal(practice.page, page)
    assert.equal(practice.review, 200 + group)
    assert.equal(practice.skill, boosters[-page].skill)
    const { parts } = practice
    assert.deepEqual(parts.map(p => p.count), [...sheets[i], reviews[group]], 'page ' + page)
    assert.ok(parts.slice(0,-1).every(p => !p.shared && (p.page === page || p.page === page + 1)))
    assert.equal(parts.at(-1).no, 'Think about it')
    assert.ok(parts.at(-1).shared && parts.at(-1).page >= 96 && parts.at(-1).page <= 103)
    assert.equal(parts.some(p => p.no === 'Get it right!'), i % 3 === 2)
    assert.equal(new Set(parts.flatMap(p => p.ids)).size, parts.flatMap(p => p.ids).length)
  }
})

test('all 996 practice fields have matching material, media and marking rules', () => {
  assert.deepEqual(Object.keys(catalog), Object.keys(answers))
  assert.equal(Object.keys(catalog).length, 56)
  assert.equal(Object.values(catalog).flat().length, 139)
  let auto = 0, manual = 0, images = 0
  for (const [page, entries] of Object.entries(catalog)) {
    const material = JSON.parse(readFileSync('data/practice/' + page + '.json'))
    assert.equal(material.length, entries.length)
    assert.equal(answers[page].length, entries.length)
    for (const [i, part] of entries.entries()) {
      const section = material[i]
      const grading = answers[page][i]
      assert.ok(section.instruction.trim())
      assert.equal(section.no, part.no)
      assert.equal(section.page, part.page)
      assert.equal(section.track, part.track)
      assert.equal(section.questions.length, part.count)
      assert.equal(grading.keys.length, part.count)
      assert.equal(section.strict, grading.strict)
      assert.equal(section.initial, grading.initial)
      assert.ok(!section.keys && !section.sample)
      if (section.text) assert.equal(section.text.split('#').length - 1, part.count)
      for (const image of section.images || []) {
        assert.equal(readFileSync('data/practice/' + image).toString('ascii',8,12), 'WEBP')
        images++
      }
      for (const [j, q] of section.questions.entries()) {
        const keys = grading.keys[j]
        assert.ok(!('answer' in q))
        assert.ok(section.text || q.manual || q.prompt.trim())
        assert.equal(!!q.manual, !!part.manual?.includes(j))
        if (q.manual) {
          assert.equal(keys, null)
          manual++
          continue
        }
        auto++
        assert.ok(keys.length && keys.every(k => k.trim()))
        const options = q.options || section.options
        if (options) {
          const selected = keys[0].split(' + ')
          assert.equal(selected.length, section.multi || 1)
          assert.deepEqual(options.filter(v => selected.includes(v)), selected)
        }
      }
    }
  }
  assert.deepEqual({ auto, manual, images }, { auto: 955, manual: 41, images: 4 })
})

test('answers are graded by worksheet and section, including shared reviews', () => {
  for (const { id, parts, page } of Object.values(practices)) {
    const filled = {}
    let total = 0
    const key = [...answers[page], ...answers[200 + Math.floor((page - 12) / 6)]]
    for (const [i, part] of parts.entries()) {
      part.ids.forEach((qid,j) => {
        const alternatives = key[i].keys[j]
        filled[qid] = alternatives?.[0] || 'Personal response'
        if (alternatives) total++
      })
    }
    const results = Object.values(gradePractice(id, filled, answers))
    assert.equal(results.length, total)
    assert.ok(results.every(x => x.ok), 'page ' + page)
    assert.ok(Object.values(gradePractice(id, {}, answers)).every(x => !x.ok))
  }
  const mark = (page, value) => gradePractice(practiceId(page), value, answers)
  assert.equal(mark(12, { P2_6: 'My family usually eat dinner at 6 p.m.' }).P2_6.ok, true)
  assert.equal(mark(12, { P4_1: 'After breakfast.' }).P4_1, undefined)
  assert.ok(mark(22, { P1_1: 'Assport' }).P1_1.ok)
  assert.ok(mark(46, { P2_1: "I'd like to go to that concert." }).P2_1.ok)
  assert.ok(!mark(46, { P2_1: "i'd like to go to that concert." }).P2_1.ok)
  assert.ok(!mark(46, { P2_1: "I'd like to go to that concert" }).P2_1.ok)
})

test('both supplementary recordings match existing tracks, questions, keys and script highlights', () => {
  const listening = Object.values(practices).filter(s => s.track)
  assert.deepEqual(listening.map(s => s.track).sort(), [1,2])
  for (const { page, track } of listening) {
    const paper = JSON.parse(readFileSync('data/booster/' + page + '/paper.json'))
    const section = JSON.parse(readFileSync('data/practice/' + page + '.json'))[1]
    const { script, keys } = boosterAnswers[page]
    assert.equal(track, boosters[-page].track)
    assert.equal(script.hints.length, 8)
    let start = 0
    for (const [i, hint] of script.hints.entries()) {
      const where = script.text.indexOf(hint, start)
      assert.ok(where >= start)
      start = where + hint.length
      assert.equal(section.questions[i].prompt, paper.bonus[i].prompt)
      const key = keys['L' + (i + 1)]
      assert.deepEqual(answers[page][1].keys[i], track === 1 ? [key[0] === 'A' ? 'True' : 'False'] : key)
    }
  }
})

test('printed predictions on p. 35 and the order of paired gaps on pp. 31 and 63', () => {
  const practice = page => JSON.parse(readFileSync('data/practice/' + page + '.json'))
  const predictions = practice(34)[2].questions.map(q => q.prompt)
  assert.deepEqual(predictions.map(row => row[0]), [...'abcde'])
  assert.ok(predictions.every(s => s.includes('*') && s.endsWith('.')))
  assert.match(predictions[3], /by train a hundred years from now/)
  assert.match(predictions[4], /won’t use petrol in our cars for much longer/)
  assert.equal(answers[34][2].keys.flat().join(''), '34152')
  for (const [page, group, expected] of [
    [30, 2, ['was cycling','saw','was playing','called','were you doing','were already playing',
      'were playing','stopped','Did you go','forgot','lent','met','was fishing']],
    [62, 1, ['should','might','shouldn’t','should','should','should','shouldn’t','might','should','shouldn’t']],
  ]) {
    const { text } = practice(page)[group]
    assert.equal(text.split('\n').filter(s => s.includes('#')).length, 8)
    assert.equal(text.split('#').length - 1, expected.length)
    assert.deepEqual(answers[page][group].keys.flat(), expected)
  }
})

test('practice accepts complete words, supplied letters and natural spelling variants', () => {
  const correct = (page, qid, answer) => gradePractice(practiceId(page), { [qid]: answer }, answers)[qid].ok
  assert.ok(correct(56, 'P2_1', 'redit ard'))
  assert.ok(correct(56, 'P2_3', 'department store'))
  assert.ok(correct(74, 'P1_1', 'orin'))
  assert.ok(!correct(74, 'P1_1', 'borin'))
  assert.ok(correct(40, 'P2_3', "Next year I'd like to go to Germany."))
  assert.ok(correct(26, 'P2_4', 'at 8.00'))
  assert.ok(!correct(26, 'P2_4', '7:30'))
  assert.ok(!correct(46, 'P2_1', 'I would like to go to that concert.'))
})

test('a distractor alone cannot score, including questions that require two selections', () => {
  for (const { id, page, review } of Object.values(practices)) {
    const worksheets = [page, review].flatMap(number =>
      JSON.parse(readFileSync('data/practice/' + number + '.json')))
    const wrong = {}
    for (const [i, section] of worksheets.entries()) {
      const solution = [...answers[page], ...answers[review]][i]
      section.questions.forEach((q, j) => {
        const options = q.options || section.options
        if (options) {
          wrong['P' + (i + 1) + '_' + (j + 1)] = options.find(v => !solution.keys[j].includes(v))
        }
      })
    }
    assert.ok(Object.values(gradePractice(id, wrong, answers)).every(x => !x.ok), 'p. ' + page)
  }
})
