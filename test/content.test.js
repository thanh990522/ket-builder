import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { lessons, evaluateLesson } from '../data/grammar.js'
import { grade, solutions } from '../data/keys.js'
import { driveID, listTracks } from '../drive.js'

test('book chapters cover all pages and exercises, every question has a corresponding response field', () => {
  assert.equal(Object.keys(lessons).length, 18)
  for (const [volume, start, end, exercises] of [
    [1, 6, 261, 193],
    [2, 3, 172, 111],
  ]) {
    const chapters = Object.values(lessons).filter((l) => l.book.volume === volume)
    let page = start
    let total = 0
    for (const { id, book, keys } of chapters) {
      assert.equal(book.theory, page)
      for (let k = 0; k < book.keyPages; k++)
        assert.ok(existsSync('data/answers/' + id + '-' + k + '.webp'), id + ' key ' + k)
      let previous = book.parts[0].start
      for (const [i, part] of book.parts.entries()) {
        assert.ok(part.start >= previous && part.start <= previous + 1 && part.end >= part.start)
        previous = part.end
        for (let j = 1; j <= part.count; j++) {
          const key = keys['G' + (i + 1) + '_' + j]
          if (part.manual) assert.equal(key, null)
          else assert.ok(key)
          if (part.options) assert.ok(part.options.includes(key))
        }
        if (part.labels) assert.equal(part.labels.length, part.count)
        total++
      }
      const correct = Object.fromEntries(
        Object.entries(keys)
          .filter(([, k]) => k)
          .map(([q, k]) => [q, k.split('/')[0]]),
      )
      assert.ok(Object.values(evaluateLesson(100 + id, correct)).every((x) => x.ok))
      while (page <= previous) {
        assert.ok(existsSync('data/grammar/' + (volume === 1 ? 'v1-' : '') + page + '.webp'))
        page++
      }
    }
    assert.equal(page, end + 1)
    assert.equal(total, exercises)
  }
})
test('8 Collins tests have 440 items, 136 pages, 56 tracks and 200 transcript highlights', () => {
  const scripts = JSON.parse(readFileSync('data/scripts.json'))
  assert.equal(scripts.length, 56)
  for (let n = 1; n <= 8; n++) {
    const answer = {}
    assert.equal(solutions[n - 1].Reading.length, 30)
    assert.equal(solutions[n - 1].Listening.length, 25)
    for (const [id, value] of Object.entries(grade(n, 'all', {}))) answer[id] = value.key
    assert.equal(Object.values(grade(n, 'all', answer)).filter((x) => x.ok).length, 55)
    for (let i = 0; i < 17; i++) assert.ok(existsSync('data/book/' + (18 * n + i) + '.webp'))
    for (let i = 0; i < 7; i++) {
      const index = 7 * (n - 1) + i
      const track = scripts[index]
      assert.equal(track.hints.length, i < 5 ? 5 : 0)
      let cursor = 0
      for (const hint of track.hints) {
        const at = track.text.indexOf(hint, cursor)
        assert.ok(at >= 0)
        cursor = at + hint.length
      }
      if (i >= 5) assert.ok(existsSync('data/audio/' + (index + 1) + '.mp3'))
    }
  }
  assert.ok(grade(6, 'Listening', { L6: '7000' }).L6.ok)
  assert.ok(grade(6, 'Listening', { L6: '6,700' }).L6.ok)
  assert.ok(grade(1, 'Listening', { L10: '0208769719' }).L10.ok)
})
test('Drive picker extracts MP3 file IDs, rejecting unrelated URLs', () => {
  const id = '1234abcde_5678'
  assert.equal(driveID('https://drive.google.com/file/d/' + id + '/view'), id)
  assert.equal(driveID('https://example.org/' + id), undefined)
  assert.deepEqual(
    listTracks(
      '<div id="entry-' +
        id +
        '" class="flip-entry"><div class="flip-entry-title">Track 01.mp3</div></div>',
    ),
    [{ id, name: 'Track 01.mp3' }],
  )
})

test('audio import matches numbered Collins tracks and explicit test parts safely', async () => {
  const { suggestTrack } = await import('../web/tracks.js')
  for (let i = 1; i <= 56; i++) {
    const part = (i - 1) % 7
    const skill = part < 5 ? 'Listening Part ' + (part + 1) : 'Speaking Part ' + (part - 4)
    assert.equal(suggestTrack('Practice Test ' + Math.ceil(i / 7) + ' - ' + skill + '.mp3'), i)
    assert.equal(suggestTrack('A2_Key_Track_' + String(i).padStart(2, '0') + '.MP3'), i)
  }
  for (const name of [
    'Test 1.mp3',
    'Track 57.mp3',
    'Test 5 Speaking 3.mp3',
    'Track 1 Test 6 Listening 4.mp3',
    'Track 1 Track 2.mp3',
    '45.wav',
  ])
    assert.equal(suggestTrack(name), 0)
})

test('all 8 original MP3s match the Drive downloads and have 5 timed sections', async () => {
  const { createHash } = await import('node:crypto')
  const sources = JSON.parse(readFileSync('data/listening.json'))
  assert.equal(sources.length, 8)
  sources.forEach(({ test, marks, sha256 }, i) => {
    assert.equal(test, i + 1)
    assert.equal(marks.length, 6)
    assert.equal(marks[0], 0)
    for (let j = 1; j < marks.length; j++) assert.ok(marks[j] - marks[j - 1] > 120)
    const file = readFileSync('data/listening/' + test + '.mp3')
    assert.equal(createHash('sha256').update(file).digest('hex'), sha256)
  })
  assert.equal(grade(6, 'Listening', {}).L6.key, '7,000')
})

test('teaching slides, exercise prompts and review text cover both KET volumes', () => {
  const decks = JSON.parse(readFileSync('data/decks.json'))
  assert.equal(Object.keys(decks).length, 18)
  let total = 0
  for (const { id, book } of Object.values(lessons)) {
    const { title, slides } = decks[id]
    assert.ok(title && slides.length)
    for (const slide of slides) {
      assert.equal(slide.cards.length, 4)
      for (const [name, rule, text, example] of slide.cards) {
        assert.ok(name && rule && text && example)
        assert.equal(example.split('*').length % 2, 1, example)
      }
      assert.ok(slide.title && slide.question && slide.answer && slide.reason && slide.tip)
      total++
    }
    const tasks = JSON.parse(readFileSync('data/lessons/' + id + '.json'))
    const reference = JSON.parse(readFileSync('data/solutions/' + id + '.json'))
    assert.equal(tasks.length, book.parts.length)
    for (const [i, part] of book.parts.entries()) {
      const task = tasks[i]
      const label = 'Lesson ' + id + ', Exercise ' + (i + 1)
      assert.ok(task.title && (task.passage || task.questions || part.labels), label)
      if (task.questions) {
        assert.equal(task.questions.length, part.count, label)
        assert.ok(task.questions.every(s => s.trim()), label)
      }
      if (task.choices) {
        assert.equal(task.choices.length, part.count)
        for (const row of task.choices) assert.equal(row.length, part.options.length, label)
      }
      assert.equal(!!reference[i + 1], part.manual, label)
    }
  }
  assert.equal(total, 44)
})
