import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { lessons, evaluateLesson } from '../data/grammar.js'
import { grade, solutions } from '../data/keys.js'
import { topics } from '../data/booster.js'
import {
  choicesIn, controlCount, joinAnswer, keyShares, pieces, setLine, setPart, shown, solutionLines, splitAnswer, splitLines, starters,
} from '../web/answers.js'

const json = (path) => JSON.parse(readFileSync('data/' + path))
const tests = [1, 2, 3, 4, 5, 6, 7, 8]
const papers = ['lessons', 'solutions', 'practice', 'collins', 'booster', 'pet/lessons', 'pet/practice', 'pet/booster'].flatMap((dir) =>
  readdirSync('data/' + dir, { recursive: true }).filter((f) => /\d+(\/paper)?\.json$/.test(f)).map((f) => dir + '/' + f))
const folder = ({ level }) => (level === 'PET' ? 'pet/' : '')

// Calls visit(text, place) for every string of a JSON document.
function walk(value, visit, place) {
  if (typeof value === 'string') visit(value, place)
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) walk(v, visit, place + '.' + k)
}

test('every picture on the site is stored once, and none is left over', () => {
  const used = new Set()
  for (const { art, slides } of [...Object.values(json('decks.json')), ...Object.values(json('pet/decks.json'))]) {
    used.add(art)
    for (const slide of slides) {
      assert.equal(slide.art.length, slide.cards.length)
      for (const symbol of slide.art) used.add(symbol)
    }
  }
  for (const { cards } of [...json('vocabulary.json'), ...json('pet/vocabulary.json')]) for (const { art } of cards) if (art) used.add(art)
  for (const { art } of topics) used.add(art)
  // The pictures of the PET Listening and Speaking tasks. A time, a price, a day and a sign are drawn by the page.
  for (const page of [60, 62, 64]) for (const { pictures } of json(`pet/booster/${page}.json`).items)
    for (const symbol of pictures.join(' ').match(/\[[^\]]+\]|<[^>]+>|\S+/g)) if (!/^[\d£[<]/.test(symbol)) used.add(symbol)
  for (const page of [96, 98, 100]) for (const [symbol] of json(`pet/booster/${page}.json`).pictures) used.add(symbol)
  for (const file of readdirSync('web').filter((f) => /\.jsx?$/.test(f)))
    for (const [, symbol] of readFileSync('web/' + file, 'utf8').matchAll(/['"](\p{Extended_Pictographic}[^'"\w\s]{0,12})['"]/gu))
      used.add(symbol)
  const names = [...used].map((s) => [...s].map((c) => c.codePointAt(0).toString(16).padStart(4, '0')).join('-') + '.webp')
  assert.deepEqual(readdirSync('data/art').filter((f) => f.endsWith('.webp')).sort(), names.sort())
  assert.match(readFileSync('data/art/LICENSE.txt', 'utf8'), /Microsoft[^]+MIT License/)
})

test('the drawings on the slides match their cards', () => {
  const drawn = readFileSync('web/Sketch.jsx', 'utf8')
  const count = { time: 0, bars: 0, places: 0 }
  for (const { slides } of [...Object.values(json('decks.json')), ...Object.values(json('pet/decks.json'))]) for (const slide of slides) {
    for (const kind of Object.keys(count)) {
      if (!slide[kind]) continue
      assert.equal(slide[kind].length, slide.cards.length, slide.title)
      count[kind] += slide[kind].filter(Boolean).length
    }
    for (const line of slide.time || []) {
      for (const mark of line.split('; ')) {
        const [, from, to] = mark.match(/^(-?[\d.]+?)(?:(?:\.\.|~)(-?[\d.]+))?(?: \S.*)?$/) || []
        assert.ok(Math.abs(from) <= 3 && (!to || (Number(to) > Number(from) && Math.abs(to) <= 3)), line)
      }
    }
    for (const bars of slide.bars || []) if (bars) assert.match(bars, /^[\d.]+\*?( [\d.]+\*?)+$/)
    slide.places?.forEach((names, i) => {
      const parts = slide.cards[i][1].split(' · ')
      names?.split(', ').forEach((name, k) => {
        assert.ok(` ${parts[k]} `.includes(` ${name} `), parts[k])
        assert.match(drawn, new RegExp(`^  '?${name}'?: <>`, 'm'))
      })
    })
  }
  assert.deepEqual(count, { time: 40, bars: 14, places: 8 })
})

test('each blank and each choice in a grammar sentence has its own share of the key', () => {
  let blanks = 0
  for (const { id, book, keys } of Object.values(lessons)) {
    const tasks = json(`${folder(book)}lessons/${id}.json`)
    book.parts.forEach((part, i) => {
      const { passage, questions = [] } = tasks[i]
      const texts = passage ? pieces(passage).filter(controlCount) : questions
      if (passage) assert.equal(texts.length, part.count)
      texts.forEach((text, k) => {
        const key = keys[`G${i + 1}_${k + 1}`]
        const controls = pieces(text).filter(controlCount)
        const label = `${book.level} lesson ${id}, Exercise ${i + 1}, ${k + 1}: ${text} → ${key}`
        assert.equal((text.match(/\*/g) || []).length % 2, 0, label)
        if (part.options || !key || !controls.length) return
        blanks += controls.length
        const shares = keyShares(key.split('/'), controls.length)
        assert.ok(shares, label)
        controls.forEach((control, n) => {
          if (control === '___') return
          const options = choicesIn(control)
          assert.ok(options.length > 1 && new Set(options).size === options.length && options.every((x) => x.trim()), label)
          assert.ok(shares.some((list) => options.some((x) => x.toLowerCase() === list[n].toLowerCase())), label)
        })
      })
    })
  }
  assert.ok(blanks > 2500, String(blanks))
})

test('texts are clean: curly quotes, even pairs, no scanning marks or stray spaces', () => {
  for (const file of [...papers, 'decks.json', 'scripts.json', 'pet/decks.json', 'pet/units.json']) walk(json(file), (text, place) => {
    if (/\.(source|join|legend|link|by)$|\.(time|bars|places)\.\d$|\.items\.\d\.pictures\.\d$/.test(place)) return
    assert.doesNotMatch(text, /["']/, place)
    assert.doesNotMatch(text.replace(/\[(PAUSE [A-Z ]+|[a-z ]+)\]/g, ''), /[»«¥§©®\\~`<>[\]]/, place)
    assert.doesNotMatch(text.replace(/\{[^}]*\}/g, ''), /\|/, place)
    assert.doesNotMatch(text, / {2}|^\s|\s$/, place)
    // “ / ?” at the end of a line belongs to a word-ordering task, “ _ _.” to a word with missing letters.
    assert.doesNotMatch(text.replace(/ \/ [.?!]$/gm, ''), / [,;:?!]| \.(?![._])/, place)
    if (!/→ “[^”]*$/.test(text)) assert.equal(text.split('“').length, text.split('”').length, place)
  }, file)
})

test('questions in the Speaking tests are the words of the examiner', () => {
  const scripts = json('scripts.json')
  const plain = (s) => s.toLowerCase().replace(/[^a-z0-9’]+/g, ' ')
  for (const n of tests) json(`collins/${n}/paper.json`).speaking.forEach((part, i) => {
    const said = plain(scripts[7 * (n - 1) + 5 + i].text)
    for (const line of part) assert.ok(said.includes(plain(line)), n + ': ' + line)
  })
})

test('grammar answers accept natural spelling, but keep the form that is being tested', () => {
  // Look an exercise up by its key, so that the check follows the book.
  const find = (wanted) => {
    for (const [id, { keys }] of Object.entries(lessons))
      for (const [q, key] of Object.entries(keys)) if (key?.split('/').includes(wanted)) return [Number(id), q]
    assert.fail(wanted)
  }
  const mark = (key, answer) => {
    const [activity, q] = find(key)
    return evaluateLesson(activity, { [q]: answer })[q].ok
  }
  for (const [key, answer, ok] of [
    ['hasn’t finished', 'hasn’t finished', true],
    ['hasn’t finished', "Hasn't finished.", true],
    ['hasn’t finished', 'has not finished', true],
    ['hasn’t finished', 'have not finished', false],
    ['isn’t she', "isn't she?", true],
    ['isn’t she', 'is not she', false],
    ['isn’t she', 'is she', false],
    ['is, snowing', 'is snowing', true],
    ['is, snowing', 'snowing, is', false],
  ]) assert.equal(mark(key, answer), ok, key + ' ← ' + answer)
  for (const [id, { keys }] of Object.entries(lessons))
    for (const [q, result] of Object.entries(evaluateLesson(Number(id), {}))) {
      assert.equal(result.ok, false, q)
      assert.ok(result.alternatives.every((x) => x.trim()) && result.key === result.alternatives[0], id + ' ' + q + keys[q])
    }
})

test('a question with several blanks is saved as one answer', () => {
  assert.deepEqual(splitAnswer('', 2), ['', ''])
  assert.equal(setPart('', 2, 1, 'been'), ', been')
  assert.equal(setPart(', been', 2, 0, 'have'), 'have, been')
  assert.equal(setPart('have, been', 2, 0, 'has, not'), 'has not, been')
  assert.deepEqual(splitAnswer('have been', 2), ['have', 'been'])
  assert.deepEqual(splitAnswer('have', 2), ['have', ''])
  assert.equal(joinAnswer(['', ' ']), '')
  assert.equal(setPart('x', 1, 0, 'one, two'), 'one, two')
  assert.deepEqual(keyShares(['is, snowing'], 2), [['is', 'snowing']])
  assert.deepEqual(keyShares(['No, of course not.'], 1), [['No, of course not.']])
  assert.equal(keyShares(['is snowing'], 2), null)
  assert.equal(controlCount('{a|b} and ___ or *c*'), 2)
  assert.deepEqual(starters('It is hot.\n→ It isn’t\n→ ___'), { body: 'It is hot.\n→ ___', given: ['→ It isn’t'] })
  assert.equal(setLine('one', 2, 1, 'two'), 'one\ntwo')
  assert.deepEqual(splitLines('one\ntwo\nthree', 2), ['one', 'two three'])
  assert.deepEqual(solutionLines('1. A\nmore\n2. B', 2), ['A\nmore', 'B'])
  assert.equal(solutionLines('1. A', 2), null)
})

test('the right answer is shown once, with real alternatives only', () => {
  assert.deepEqual(shown(['8 pm', '8 p.m.', 'eight pm', 'eight p.m.', '20:00', '8:00 pm']), ['8 pm', '20:00'])
  assert.deepEqual(shown(['24,000', 'twenty-four thousand']), ['24,000'])
  assert.deepEqual(shown(['were', 'are']), ['were', 'are'])
  assert.deepEqual(shown(['had lost', 'lost']), ['had lost', 'lost'])
  assert.deepEqual(shown(['have travelled', 'have traveled']), ['have travelled'])
  for (const n of tests) for (const result of Object.values(grade(n, 'all', {}))) {
    const list = shown(result.alternatives || [result.key])
    assert.ok(list[0] === result.key && list.length < 4)
  }
  assert.equal(solutions.length, 8)
})
