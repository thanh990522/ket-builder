import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { lessons as allLessons, evaluateLesson } from '../data/grammar.js'
import { grade, solutions } from '../data/keys.js'
import { driveID, listTracks } from '../drive.js'

const lessons = Object.fromEntries(Object.entries(allLessons).filter(([, l]) => l.level === 'KET'))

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
test('8 Collins tests have 440 graded items, 56 scripts and 200 transcript highlights', () => {
  const scripts = JSON.parse(readFileSync('data/scripts.json'))
  assert.equal(scripts.length, 56)
  for (let n = 1; n <= 8; n++) {
    const answer = {}
    assert.equal(solutions[n - 1].Reading.length, 30)
    assert.equal(solutions[n - 1].Listening.length, 25)
    for (const [id, value] of Object.entries(grade(n, 'all', {}))) answer[id] = value.key
    assert.equal(Object.values(grade(n, 'all', answer)).filter((x) => x.ok).length, 55)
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
    }
  }
  assert.ok(grade(6, 'Listening', { L6: '7000' }).L6.ok)
  assert.ok(grade(6, 'Listening', { L6: '6,700' }).L6.ok)
  assert.ok(grade(1, 'Listening', { L10: '0208769719' }).L10.ok)
})
test('native Collins papers cover every task and reference only the illustrations they use', () => {
  for (let n = 1; n <= 8; n++) {
    const dir = 'data/collins/' + n + '/'
    const source = readFileSync(dir + 'paper.json', 'utf8')
    assert.doesNotMatch(source, /"((answer|solution|script|result|key)s?)"\s*:|\[PAUSE|data\/book/)
    const paper = JSON.parse(source)
    const { notices, profiles, article, cloze, email, writing, pictures, notes, conversation,
      shorts, match, speaking } = paper
    const images = new Set(['paper.json'])
    function choices(list, count, size = 3) {
      assert.equal(list.length, count)
      for (const row of list) {
        assert.equal(new Set(row).size, size)
        assert.equal(row.length, size)
        assert.ok(row.every((s) => s.trim()))
      }
    }
    choices(notices.map((q) => q.choices), 6)
    assert.ok(notices.every((item) => item.notice.trim()))
    assert.equal(profiles.names.length, 3)
    assert.equal(profiles.texts.length, 3)
    assert.ok(profiles.texts.every((s) => s.length > 250))
    assert.equal(profiles.questions.length, 7)
    assert.ok(profiles.questions.every((s) => s.endsWith('?')))
    assert.ok(article.title && article.author && article.paragraphs.join(' ').length > 850)
    for (const section of [article.questions, conversation.questions, shorts]) {
      choices(section.map((q) => q.choices), 5)
      assert.ok(section.every((item) => item.prompt.trim()))
    }
    assert.equal(cloze.text.split('#').length, 7)
    choices(cloze.choices, 6)
    assert.equal(email.text.split('#').length, 8) // Includes the completed example.
    assert.ok(email.sender && email.to && email.example)
    assert.ok(writing.intro && writing.points.length === 3)
    for (let i = 1; i <= 3; i++) images.add('w' + i + '.webp')
    assert.equal(pictures.length, 5)
    for (const [i, q] of pictures.entries()) {
      assert.ok(q.prompt.endsWith('?'))
      if (q.choices) choices([q.choices], 1)
      else for (let j = 1; j <= 3; j++) images.add('l' + (i * 3 + j) + '.webp')
    }
    assert.ok(notes.intro && notes.title && conversation.intro && match.intro)
    assert.equal(notes.rows.length, 6)
    notes.rows.forEach(([label, text], i) => {
      assert.ok(label)
      assert.equal(text.split('#').length, i ? 2 : 1)
    })
    assert.equal(match.items.length, 5)
    choices([match.choices], 1, 8)
    assert.match(match.example[1], /^[A-H]$/)
    assert.equal(speaking.length, 2)
    assert.ok(speaking.every((part) => part.length >= 7 && part.every((line) => line.trim())))
    for (let i = 1; i <= 5; i++) images.add('s' + i + '.webp')
    assert.deepEqual(new Set(readdirSync(dir)), images)
    for (const file of images) {
      if (file.endsWith('.webp')) assert.equal(readFileSync(dir + file).toString('ascii', 8, 12), 'WEBP')
    }
  }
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
      assert.ok(task.title && (task.passage || task.questions || task.choices || part.labels), label)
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
