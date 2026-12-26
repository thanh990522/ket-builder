import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import {
  boosters, topics, boosterParts, gradeBooster, petTests, testParts, gradeTest,
} from '../data/booster.js'
import { practices, practiceId, gradePractice } from '../data/practice.js'
import { lessons, evaluateLesson } from '../data/grammar.js'
import { levels, levelOf, testName } from '../data/levels.js'
import { vocabulary } from '../data/vocabulary.js'

const json = file => JSON.parse(readFileSync('data/pet/' + file + '.json'))
const book = json('units')
const answers = json('booster/answers')
const solutions = json('practice/answers')
const units = Object.values(boosters).filter(u => u.level === 'PET').sort((a, b) => a.page - b.page)
const pages = Array.from({ length: 45 }, (_, i) => 12 + 2 * i)
const count = text => text.replace(/#/g, 'x').split(/\s+/).filter(Boolean).length
const first = keys => Object.fromEntries(Object.entries(keys).map(([id, k]) => [id, k[0]]))
// R1 … R6, W1, W2, L1 … L4, S1 … S3.
const type = ({ skill, num }) => skill[0] + num

test('KET and PET keep separate numbers, and every activity knows its level', () => {
  const petLessons = Object.entries(lessons).filter(([, l]) => l.level === 'PET')
  const ids = [...Array.from({ length: 8 }, (_, i) => i + 1), ...petTests.map(t => t.id),
    ...Object.keys(lessons).map(Number), ...Object.keys(boosters).map(Number), ...Object.keys(practices).map(Number)]
  assert.equal(new Set(ids).size, ids.length)
  assert.equal(ids.length, 233)
  for (const [id, { level }] of [...Object.entries(lessons), ...Object.entries(boosters), ...Object.entries(practices)])
    assert.equal(levelOf({ id: Number(id) }), level)
  assert.deepEqual(petLessons.map(([id]) => Number(id)).sort((a, b) => b - a), Array.from({ length: 30 }, (_, i) => -2001 - i))
  assert.deepEqual([3, 8, 9, 11, 12, 19, 20, 23].map(testName), ['Test 3', 'Test 8', 'PET Booster Test 1', 'PET Booster Test 3',
    'PET Test 1', 'PET Test 8', 'PET Extra Test 1', 'PET Extra Test 4'])
  // Homework has a positive id, so its test decides. An attempt carries the id of its activity.
  assert.equal(levelOf({ id: 240, test: 9 }), 'PET')
  assert.equal(levelOf({ id: 240, test: 8 }), 'KET')
  assert.equal(levelOf({ id: 7, activity: -3012 }), 'PET')
  assert.equal(levelOf({ id: 7, activity: -22 }), 'KET')
  for (const [level, { words }] of Object.entries(levels))
    assert.equal(vocabulary[level].flatMap(t => t.cards).length, words)
})

test('24 PET topics lead to the 45 worksheets of 15 exam parts', () => {
  const own = topics.filter(t => t.level === 'PET')
  assert.equal(own.length, 24)
  assert.deepEqual(own.flatMap(t => t.pages).sort((a, b) => a - b), pages)
  for (const { words, title, vi, art } of own) assert.ok(title && vi && art && words.length === 6 && words.flat().every(Boolean))
  assert.deepEqual(units.map(u => u.page), pages)
  assert.deepEqual([...new Set(units.map(type))], 'R1 R2 R3 R4 R5 R6 W1 W2 L1 L2 L3 L4 S1 S2 S3'.split(' '))
  assert.equal(book.tips.length, 15)
  assert.equal(book.corrections.length, 15)
  for (const tips of book.tips) assert.ok(tips.length === 3 && tips.every(t => t.endsWith('.') || t.endsWith('?')))
  const starred = list => list.filter(s => s.startsWith('*')).length
  for (const [prompt, a, b, why] of book.corrections) assert.ok(prompt.includes('___') && starred([a, b]) === 1 && why.endsWith('.'), prompt)
  for (const { warmup: { prompt, choices, tip }, name, id, page } of units) {
    assert.ok(name && prompt.includes('___') && starred(choices) === 1 && new Set(choices).size === choices.length && /[.…]$/.test(tip), page + '')
    assert.equal(id, -3000 - page)
    assert.equal(practices[practiceId(3000 + page)].booster, id)
  }
})

test('171 exam questions follow the format of B1 Preliminary', () => {
  let marked = 0, open = 0
  const balance = {}
  for (const unit of units) {
    const { page } = unit
    const paper = json('booster/' + page)
    assert.doesNotMatch(JSON.stringify(paper), /"(keys?|script|samples?|answers?)":/)
    const [{ ids, options, manual }] = boosterParts(unit)
    const spec = answers[3000 + page]
    const label = type(unit) + ', p. ' + page
    assert.deepEqual(Object.keys(spec.keys), manual ? [] : ids)
    assert.ok(Object.values(gradeBooster(spec, first(spec.keys))).every(v => v.ok), label)
    assert.ok(Object.values(gradeBooster(spec, {})).every(v => !v.ok), label)
    marked += manual ? 0 : ids.length
    open += Number(manual)
    if (options) for (const id of ids) {
      assert.equal(spec.keys[id].length, 1)
      assert.ok(options.includes(spec.keys[id][0]), label)
      const other = options.find(x => x !== spec.keys[id][0])
      assert.equal(gradeBooster(spec, { [id]: other })[id].ok, false)
      const letters = balance[type(unit)] ??= {}
      letters[spec.keys[id][0]] = (letters[spec.keys[id][0]] || 0) + 1
    }
    const choices = (list, size) => {
      assert.equal(list.length, ids.length, label)
      for (const row of list) assert.ok(row.length === size && new Set(row).size === size && row.every(s => s.trim()), label)
    }
    const words = list => count(list.join(' '))
    const between = (n, low, high) => assert.ok(n >= low && n <= high, label + ': ' + n)
    const gaps = list => list.join('').split('#').length - 1
    ;({
      R1() {
        choices(paper.texts.map(t => t.choices), 3)
        for (const { body, prompt } of paper.texts) { between(count(body), 15, 60); assert.match(prompt, /\S/) }
      },
      R2() {
        assert.ok(paper.people.length === 5 && paper.places.length === 8)
        assert.equal(new Set(ids.map(id => spec.keys[id][0])).size, 5, label)
        for (const { text } of paper.people) between(count(text), 25, 60)
        for (const { text } of paper.places) between(count(text), 40, 80)
      },
      R3() { choices(paper.questions.map(q => q.choices), 4); between(words(paper.paragraphs), 300, 400) },
      R4() {
        assert.equal(gaps(paper.paragraphs), 5)
        assert.equal(new Set(paper.sentences).size, 8)
        assert.equal(new Set(ids.map(id => spec.keys[id][0])).size, 5, label)
        // The whole text, with the five sentences back in their places.
        const own = ids.map(id => paper.sentences['ABCDEFGH'.indexOf(spec.keys[id][0])])
        between(words([...paper.paragraphs, ...own]) - 5, 270, 400)
      },
      R5() { choices(paper.choices, 4); assert.equal(gaps(paper.paragraphs), 6); between(words(paper.paragraphs), 120, 180) },
      R6() {
        assert.equal(gaps(paper.paragraphs), 6)
        between(words(paper.paragraphs), 100, 170)
        for (const id of ids) for (const key of spec.keys[id]) assert.match(key, /^[a-z’]+$/i, label)
      },
      W1() { assert.equal(paper.lines.filter(l => l.note).length, 4); between(count(spec.sample), 85, 130) },
      W2() {
        assert.ok(paper.article.text && /[.!?]$/.test(paper.story))
        assert.equal(spec.sample.length, 2)
        for (const text of spec.sample) between(count(text), 85, 135)
        assert.ok(spec.sample[1].includes(paper.story), label)
      },
      L1() { choices(paper.items.map(q => q.pictures), 3) },
      L2() { choices(paper.items.map(q => q.choices), 3); assert.ok(paper.items.every(q => q.intro && q.prompt)) },
      L3() { assert.ok(paper.rows.length === 6 && paper.rows.every(([label, line]) => label && gaps([line]) === 1)) },
      L4() { choices(paper.items.map(q => q.choices), 3) },
      S1() { assert.deepEqual(paper.phases.map(p => p.questions.length), [4, 5]) },
      S2() {
        assert.equal(paper.photos.length, 2)
        for (const { file, alt, by, link, licence } of paper.photos) {
          assert.equal(readFileSync('data/pet/photos/' + file + '.webp').toString('ascii', 8, 12), 'WEBP')
          assert.ok(alt && by && link.startsWith('https://www.flickr.com/') && licence === 'CC BY 2.0', file)
        }
        for (const text of spec.sample) between(count(text), 70, 160)
      },
      S3() { assert.ok(paper.pictures.length === 6 && paper.questions.length === 6 && spec.sample.includes('\nB: ')) },
    })[type(unit)]()
    if (unit.skill === 'Speaking') assert.ok(paper.phrases.length >= 5)
  }
  assert.deepEqual([marked, open], [171, 15])
  // No letter gives an answer away: each one is right somewhere, and none is right in more than half of the questions.
  for (const [part, letters] of Object.entries(balance)) {
    const total = Object.values(letters).reduce((a, b) => a + b)
    assert.ok(Object.keys(letters).length >= 3 && Math.max(...Object.values(letters)) <= total / 2, part + JSON.stringify(letters))
  }
  assert.deepEqual(readdirSync('data/pet/photos').length, 6)
})

test('12 PET recordings belong to the Listening parts, with one highlight for each answer', () => {
  const listening = units.filter(u => u.skill === 'Listening')
  assert.deepEqual(readdirSync('data/pet/audio').sort(), listening.map(u => u.page + '.mp3').sort())
  assert.deepEqual(listening.map(u => u.track), Array.from({ length: 12 }, (_, i) => i + 1))
  for (const unit of listening) {
    const { text, hints } = answers[3000 + unit.page].script
    const bytes = readFileSync('data/' + unit.audio)
    assert.ok(bytes.toString('ascii', 0, 3) === 'ID3' || bytes[0] === 255)
    // 48 kbit/s: between two and nine minutes.
    assert.ok(bytes.length > 650_000 && bytes.length < 2_600_000, unit.page + ': ' + bytes.length)
    assert.equal(hints.length, boosterParts(unit)[0].ids.length)
    let at = 0
    for (const hint of hints) {
      const next = text.indexOf(hint, at)
      assert.ok(next >= at && hint, unit.page + ' · ' + hint)
      at = next + hint.length
    }
  }
  for (const unit of units) assert.equal(!!answers[3000 + unit.page].script, unit.skill === 'Listening')
})

test('three PET Booster tests use each Exam task once and are marked by part', () => {
  assert.deepEqual(petTests.map(t => t.test), [9, 10, 11])
  assert.deepEqual(petTests.flatMap(t => t.units.map(u => u.page)).sort((a, b) => a - b), pages)
  const sizes = { Reading: 32, Writing: 2, Listening: 25, Speaking: 3 }
  for (const { test } of petTests) {
    assert.equal(testParts(test).length, 15)
    const ids = testParts(test).flatMap(p => p.ids)
    assert.equal(new Set(ids).size, 62)
    const right = {}
    for (const { unit, ids, manual } of testParts(test)) if (!manual)
      Object.values(answers[-unit.id].keys).forEach((keys, i) => { right[ids[i]] = keys[0] })
    const results = Object.values(gradeTest(test, 'all', right, answers))
    assert.equal(results.length, 57)
    assert.ok(results.every(r => r.ok))
    assert.ok(Object.values(gradeTest(test, 'all', {}, answers)).every(r => !r.ok))
    for (const [skill, size] of Object.entries(sizes)) {
      assert.equal(testParts(test, skill).flatMap(p => p.ids).length, size)
      assert.equal(Object.keys(gradeTest(test, skill, right, answers)).length, ['Reading', 'Listening'].includes(skill) ? size : 0)
    }
    assert.deepEqual(gradeTest(test, 'Listening', { L2_1: right.L2_1 }, answers).L2_1.ok, true)
  }
})

test('1,202 PET practice questions have a key that works and choices that do not give a second one', () => {
  const catalog = json('practice/catalog')
  let total = 0
  for (const unit of units) {
    const { page } = unit
    const practice = practices[practiceId(3000 + page)]
    const sheet = json('practice/' + page)
    const keys = solutions[3000 + page]
    assert.deepEqual(practice.files, ['pet/practice/' + page + '.json'])
    assert.ok(sheet.length === 4 && keys.length === 4 && catalog[3000 + page].length === 4)
    const right = {}, wrong = {}
    for (const [i, section] of sheet.entries()) {
      const { questions, options, bank, text, instruction, page: at } = section
      const label = page + ' · ' + section.no
      assert.ok(instruction && at === page && !('keys' in section), label)
      assert.equal(questions.length, keys[i].keys.length, label)
      assert.equal(questions.length, catalog[3000 + page][i].count, label)
      if (text) assert.equal(text.split('#').length - 1, questions.length, label)
      questions.forEach((q, j) => {
        const id = 'P' + (i + 1) + '_' + (j + 1), alternatives = keys[i].keys[j]
        assert.ok(alternatives?.length && alternatives.every(k => k.trim()), label)
        assert.ok(text || q.prompt.trim(), label)
        right[id] = alternatives[0]
        const list = q.options || options
        if (list) {
          assert.ok(new Set(list).size === list.length && list.includes(alternatives[0]), label + ' ' + alternatives)
          assert.equal(list.filter(x => gradePractice(practice.id, { [id]: x }, solutions)[id].ok).length, 1, label + ' ' + (j + 1))
          wrong[id] = list.find(x => x !== alternatives[0])
        }
        if (bank) assert.ok(bank.length >= 5, label)
        total++
      })
    }
    const marked = Object.values(gradePractice(practice.id, right, solutions))
    assert.ok(marked.length === practice.parts.flatMap(p => p.ids).length && marked.every(r => r.ok), page + '')
    assert.ok(Object.values(gradePractice(practice.id, wrong, solutions)).every(r => !r.ok), page + '')
  }
  assert.equal(total, 1202)
})

test('30 PET lessons have two slides each and exercises that mark their own answers', () => {
  const decks = json('decks'), grammar = json('grammar')
  let questions = 0, slides = 0
  for (const [id, lesson] of Object.entries(lessons)) {
    if (lesson.level !== 'PET') continue
    const { title, keys, book: { parts, keyPages } } = lesson
    const deck = decks[lesson.id], tasks = json('lessons/' + lesson.id)
    assert.ok(title && deck.title && deck.art && keyPages === 0)
    assert.equal(grammar[lesson.id].title, title)
    for (const slide of deck.slides) {
      assert.ok(slide.cards.length === 4 && slide.title && slide.question && slide.answer && slide.reason && slide.tip, title)
      for (const card of slide.cards) assert.ok(card.length === 4 && card.every(Boolean) && card[3].split('*').length % 2, title)
      slides++
    }
    assert.equal(tasks.length, parts.length)
    tasks.forEach((task, i) => {
      const { count, manual } = parts[i]
      assert.ok(task.title && !manual, title)
      if (task.questions) assert.equal(task.questions.length, count, title)
      if (task.bank) assert.equal(new Set(task.bank).size, task.bank.length, title)
      questions += count
    })
    const own = Object.fromEntries(Object.entries(keys).map(([q, k]) => [q, k.split('/')[0]]))
    assert.ok(Object.values(evaluateLesson(Number(id), own)).every(r => r.ok), title)
    assert.ok(Object.values(evaluateLesson(Number(id), {})).every(r => !r.ok), title)
  }
  assert.deepEqual([slides, Object.keys(grammar).length], [60, 30])
  assert.ok(questions > 1200, String(questions))
  assert.ok(!existsSync('data/pet/solutions'))
})

test('PET words come in 23 topics, and those that KET teaches are marked', () => {
  const own = vocabulary.PET
  assert.equal(own.length, 23)
  const cards = own.flatMap(t => t.cards)
  assert.equal(new Set(cards.map(c => c.id)).size, 1959)
  assert.ok(cards.every(c => c.id.startsWith('PET/')))
  const known = new Set(vocabulary.KET.flatMap(t => t.cards).map(c => c.term.toLowerCase()))
  for (const c of cards) if (c.ket) assert.ok(known.has(c.term.toLowerCase()), c.id)
  const fresh = cards.filter(c => !c.ket)
  assert.ok(fresh.length > 900 && fresh.length < cards.length, String(fresh.length))
})
