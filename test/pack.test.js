import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, mkdtempSync, rmSync, writeFileSync, renameSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { publishedTests } from '../scripts/pet-library.mjs'
import { DatabaseSync } from 'node:sqlite'
import { crc32, deflateRawSync } from 'node:zlib'
import { once } from 'node:events'
import { testParts } from '../data/booster.js'
import {
  packTests, missingPack, packPapers, packFiles, packSolutions, gradePack, readPack,
} from '../data/pack.js'
import { classroom } from './classroom.js'

// An invented pack. Every text is made up, a picture is a word and a recording is a number.
// Parts without questions are for the teacher. Packs 9–12 have the parts of the older exam.
const sizes = { R1: 5, R2: 5, R3: 5, R4: 5, R5: 6, R6: 6, W1: 0, W2: 0, L1: 7, L2: 6, L3: 6, L4: 6, S1: 0, S2: 0, S3: 0 }
const older = { R1: 5, R2: 5, R3: 10, R4: 5, R5: 10, W1: 5, W2: 0, W3: 0, L1: 7, L2: 6, L3: 6, L4: 6, S2: 0, S3: 0 }
function sample(number = 1) {
  const parts = {}
  for (const [name, size] of Object.entries(number > 8 ? older : sizes)) {
    const part = parts[name] = { paper: { instructions: 'Paper of ' + name } }
    if (!size) part.sample = ['Model answer of ' + name]
    else part.keys = Array.from({ length: size }, (_, i) => (/R6|L3|W1/.test(name) ? ['word' + i, i + ' o’clock'] : ['ABC'[i % 3]]))
    if (name[0] === 'L') part.script = { text: 'Script of ' + name, hints: part.keys.map(() => 'Script') }
  }
  parts.R2.paper.people = [{ text: 'Ann', picture: 'p1.webp' }, { text: 'Bob', picture: 'p2.webp' }]
  parts.L1.paper.items = [{ prompt: 'One?', pictures: ['l1a.webp', 'l1b.webp', 'l1c.webp'] }]
  parts.S2.paper.photos = ['s2a.webp']
  return { format: 'ket-builder-pack', version: 1, level: 'PET', number, source: 'Invented', parts }
}
const media = {
  ...Object.fromEntries(['p1', 'p2', 'l1a', 'l1b', 'l1c', 's2a'].map((name) => [name + '.webp', 'picture ' + name])),
  ...Object.fromEntries([1, 2, 3, 4].map((n) => ['L' + n + '.mp3', String(n).repeat(50000)])),
}
const content = (pack) => ({ 'pack.json': JSON.stringify(pack), ...media })

function zip(files, { deflate = false, folder = '' } = {}) {
  const body = [], list = []
  let at = 0
  for (const [name, text] of Object.entries(files)) {
    const plain = Buffer.from(text), data = deflate ? deflateRawSync(plain) : plain, path = Buffer.from(folder + name)
    const about = Buffer.alloc(26)
    about.writeUInt16LE(20, 0)
    about.writeUInt16LE(0x800, 2)
    about.writeUInt16LE(deflate ? 8 : 0, 4)
    about.writeUInt32LE(crc32(plain), 10)
    about.writeUInt32LE(data.length, 14)
    about.writeUInt32LE(plain.length, 18)
    about.writeUInt16LE(path.length, 22)
    // The local entry has more fields than the list, as the ZIP files of some programs do.
    const more = Buffer.from([0x99, 0x99, 2, 0, 1, 2])
    const local = Buffer.from(about)
    local.writeUInt16LE(more.length, 24)
    const entry = Buffer.concat([Buffer.from('PK\x03\x04'), local, path, more, data])
    const offset = Buffer.alloc(14)
    offset.writeUInt32LE(at, 10)
    list.push(Buffer.from('PK\x01\x02'), Buffer.from([20, 0]), about, offset, path)
    body.push(entry)
    at += entry.length
  }
  const end = Buffer.alloc(18)
  end.writeUInt16LE(body.length, 4)
  end.writeUInt16LE(body.length, 6)
  end.writeUInt32LE(Buffer.concat(list).length, 8)
  end.writeUInt32LE(at, 12)
  return new Blob([...body, ...list, Buffer.from('PK\x05\x06'), end], { type: 'application/zip' })
}

test('a pack opens as it is, with compression, and after its folder was zipped again', async () => {
  const pack = sample()
  const forms = [
    zip(content(pack)),
    zip(content(pack), { deflate: true }),
    zip(content(pack), { deflate: true, folder: 'PET Test 1/' }),
    zip({ '__MACOSX/._pack.json': 'x', ...Object.fromEntries(Object.entries(content(pack)).map(([k, v]) => ['Đề 1/' + k, v])) }),
    new Blob([zip(content(pack)), '']),
  ]
  for (const form of forms) {
    const opened = await readPack(form)
    assert.deepEqual(opened.pack, pack)
    assert.deepEqual(opened.files.map(([name]) => name).sort(), Object.keys(media).sort())
    for (const [name, blob] of opened.files) {
      assert.equal(await blob.text(), media[name])
      assert.equal(blob.type, name.endsWith('.mp3') ? 'audio/mpeg' : 'image/webp')
    }
  }
})

test('files that are not packs, broken packs and packs with missing files are refused', async () => {
  const refused = async (blob, message) =>
    assert.rejects(readPack(blob), (error) => message.test(error.message) && error.status === 400)
  await refused(new Blob([]), /không phải gói đề/)
  await refused(new Blob(['%PDF-1.7 '.repeat(9000)]), /không phải gói đề/)
  await refused(zip({ 'readme.txt': 'x' }), /không phải gói đề/)
  await refused(zip({ 'pack.json': '{' }), /Không đọc được/)
  // A list of files that points nowhere, a compressed entry that is damaged, a file that the browser may not read.
  const bytes = async (blob) => Buffer.from(await blob.arrayBuffer())
  const lost = await bytes(zip(content(sample())))
  lost.writeUInt32LE(lost.length * 2, lost.lastIndexOf('PK\x05\x06') + 16)
  await refused(new Blob([lost]), /không phải gói đề|Không đọc được/)
  const torn = await bytes(zip(content(sample()), { deflate: true }))
  torn.fill(0xff, torn.indexOf('L1.mp3') + 12, torn.indexOf('L2.mp3') - 30)
  await refused(new Blob([torn]), /Không đọc được/)
  const locked = Object.assign(new Blob(['x']), { slice: () => ({ arrayBuffer: async () => { throw new Error('Permission denied') } }) })
  await refused(locked, /Không đọc được/)
  const broken = {
    format: (p) => { p.format = 'other' },
    version: (p) => { p.version = 2 },
    'number 0': (p) => { p.number = 0 },
    'number 9 with the parts of today': (p) => { p.number = 9 },
    'number 13': (p) => { p.number = 13 },
    'number 1.5': (p) => { p.number = 1.5 },
    parts: (p) => { delete p.parts },
    part: (p) => { delete p.parts.W2 },
    paper: (p) => { delete p.parts.S3.paper },
    sample: (p) => { delete p.parts.W1.sample },
    'a key too few': (p) => { p.parts.R3.keys.pop() },
    'an empty key': (p) => { p.parts.R3.keys[1] = [] },
    'a key that is no text': (p) => { p.parts.L4.keys[1] = [7] },
    script: (p) => { delete p.parts.L2.script },
    'a hint too few': (p) => { p.parts.L2.script.hints.pop() },
  }
  for (const spoil of Object.values(broken)) {
    const pack = sample()
    spoil(pack)
    await refused(zip(content(pack)), /Không đọc được/)
  }
  for (const name of Object.keys(media)) {
    const { [name]: gone, ...rest } = content(sample())
    await refused(zip(rest), new RegExp('thiếu tệp ' + name))
  }
})

test('tests of packs have numbers of their own, hide their solutions and are marked by skill', () => {
  assert.deepEqual(packTests.map((t) => t.test), Array.from({ length: 12 }, (_, i) => 12 + i))
  assert.equal(new Set(packTests.map((t) => t.id)).size, 12)
  assert.match(missingPack(19), /PET Practice Test 8/)
  assert.match(missingPack(20), /PET Extra Test 1/)
  for (const { test } of packTests) assert.equal(new Set(testParts(test).flatMap((p) => p.ids)).size, test < 20 ? 62 : 69)
  const pack = sample()
  assert.equal(packPapers(pack, 'all').length, 15)
  assert.doesNotMatch(JSON.stringify(packPapers(pack, 'all')), /"(keys|script|hints|sample)"|Model answer|Script of/)
  assert.deepEqual(packPapers(pack, 'Writing').map((p) => p.instructions), ['Paper of W1', 'Paper of W2'])
  assert.deepEqual(packFiles(pack, 'Reading'), ['p1.webp', 'p2.webp'])
  assert.deepEqual(packFiles(pack, 'Writing'), [])
  assert.deepEqual(packFiles(pack, 'Listening'), ['l1a.webp', 'l1b.webp', 'l1c.webp', 'L1.mp3', 'L2.mp3', 'L3.mp3', 'L4.mp3'])
  assert.deepEqual(packFiles(pack, 'Speaking'), ['s2a.webp'])
  assert.deepEqual(packSolutions(pack, 'Speaking').samples, [['Model answer of S1'], ['Model answer of S2'], ['Model answer of S3']])
  assert.equal(packSolutions(pack, 'Listening').scripts[1].text, 'Script of L2')
  const count = (skill, answers) => {
    const results = Object.values(gradePack(pack, skill, answers))
    return [results.filter((r) => r.ok).length, results.length]
  }
  const right = Object.fromEntries(testParts(12).filter((p) => !p.manual)
    .flatMap((p) => p.ids.map((id, i) => [id, pack.parts[p.skill[0] + p.num].keys[i][0]])))
  assert.deepEqual(count('all', right), [57, 57])
  assert.deepEqual(count('all', {}), [0, 57])
  assert.deepEqual(count('Reading', right), [32, 32])
  assert.deepEqual(count('Listening', right), [25, 25])
  assert.deepEqual(count('Writing', right), [0, 0])
  // Every spelling of the key counts.
  assert.deepEqual(count('Reading', { R27: ' WORD0 ', R28: '1 o\'clock', R29: 'word' }), [2, 32])
})

test('packs 9–12 have the parts of the older exam, and a recording may be missing', async () => {
  const ids = (letter, count) => Array.from({ length: count }, (_, i) => letter + (i + 1))
  for (const [i, test] of [20, 21, 22, 23].entries()) {
    const parts = testParts(test)
    assert.deepEqual(parts.map((p) => p.skill[0] + p.num), Object.keys(older))
    assert.deepEqual(parts.flatMap((p) => p.ids), [...ids('R', 35), ...ids('W', 7), ...ids('L', 25), 'S2', 'S3'])
    assert.deepEqual(parts.filter((p) => p.manual).map((p) => p.ids), [['W6'], ['W7'], ['S2'], ['S3']])
    assert.deepEqual(parts.map((p) => p.type).filter(Boolean), ['R3', 'sentences', 'task', 'task', 'frame', 'frame'])
    assert.deepEqual(parts.map((p) => p.options?.join('')).filter(Boolean), ['ABC', 'ABCDEFGH', 'AB', 'ABCD', 'ABCD', 'ABC', 'ABC', 'AB'])
    // Two CDs with two tests each: tracks 1–4 and 5–8.
    assert.deepEqual(testParts(test, 'Listening').map((p) => [p.disc, p.track, p.audio]),
      [1, 2, 3, 4].map((n) => [i < 2 ? 1 : 2, (i % 2) * 4 + n, 'L' + n + '.mp3']))
  }
  const pack = sample(12)
  // The answer to one question may stand in several places of the script.
  pack.parts.L1.script.hints[2] = ['Script', 'of']
  pack.parts.L4.audio = null
  pack.parts.L4.paper.aloud = 'Words to read aloud'
  const { ['L4.mp3']: gone, ...rest } = content(pack)
  const opened = await readPack(zip(rest))
  assert.deepEqual(opened.pack, pack)
  assert.deepEqual(opened.files.map(([name]) => name).sort(), Object.keys(media).filter((name) => name !== 'L4.mp3').sort())
  assert.deepEqual(packFiles(pack, 'Listening').filter((name) => name.endsWith('.mp3')), ['L1.mp3', 'L2.mp3', 'L3.mp3'])
  await assert.rejects(readPack(zip(Object.fromEntries(Object.entries(rest).filter(([name]) => name !== 'L3.mp3')))), /thiếu tệp L3\.mp3/)
  const right = Object.fromEntries(testParts(23).filter((p) => !p.manual)
    .flatMap((p) => p.ids.map((id, i) => [id, pack.parts[p.skill[0] + p.num].keys[i][0]])))
  const count = (skill, answers) => {
    const results = Object.values(gradePack(pack, skill, answers))
    return [results.filter((r) => r.ok).length, results.length]
  }
  assert.deepEqual(['all', 'Reading', 'Writing', 'Listening', 'Speaking'].map((skill) => count(skill, right)),
    [[65, 65], [35, 35], [5, 5], [25, 25], [0, 0]])
  assert.deepEqual(count('Writing', { W2: 'Word1.', W3: '3 o\'clock', W6: 'word1' }), [1, 5])
})

test('a pack only names files of its own folder and does not change the form of the exam', async () => {
  const pack = sample()
  for (const part of Object.values(pack.parts)) Object.assign(part, { audio: '../evil.mp3', ids: ['X1'], manual: true, skill: '../S', num: 9 })
  assert.deepEqual(packFiles(pack).toSorted(), Object.keys(media).toSorted())
  const { pack: opened, files } = await readPack(zip({ ...content(pack), '../evil.mp3': 'x' }))
  assert.deepEqual(files.map(([name]) => name).sort(), Object.keys(media).sort())
  assert.deepEqual(gradePack(opened, 'all', {}), gradePack(sample(), 'all', {}))
})

test('a teacher loads packs into the classroom and learners take the tests', async (t) => {
  const { dir, client, app } = await classroom(t)
  const teacher = client(), s = client(), other = client()
  for (const request of [teacher, s, other]) await request('state')
  const password = readFileSync(dir + '/admin-password.txt', 'utf8').trim()
  await teacher('account', { login: 'admin', password })
  await s('account', { action: 'register', name: 'An', login: 'an.pack', password: 'an-password' })
  const pack = sample()
  // Only the teacher may load packs, whatever the address looks like.
  await s('admin/pack', zip(content(pack)), 403)
  await s('Admin/pack', zip(content(pack)), 404)
  await s('start/-5004', { skill: 'Reading' }, 404)
  const homework = { kind: 'homework', test: 12, skill: 'Listening', minutes: 30, title: 'HW', student: null, open: true }
  await teacher('admin/activity', homework, 400)
  await teacher('admin/pack', new Blob(['no pack'], { type: 'application/zip' }), 400)
  assert.equal((await s('state')).activities.length, 233)
  assert.deepEqual(await teacher('admin/pack', zip(content(pack), { deflate: true })), { title: 'PET Practice Test 1', test: 12 })
  assert.equal((await s('state')).activities.length, 234)
  assert.deepEqual(readdirSync(dir + '/pack-12').sort(), ['pack.json', ...Object.keys(media)].sort())

  const reading = await s('start/-5004', { skill: 'Reading' })
  assert.deepEqual([reading.result, reading.scripts, reading.samples], [undefined, undefined, undefined])
  assert.deepEqual(await s('material/' + reading.id + '/collins'), packPapers(pack, 'Reading'))
  const text = async (request, path) => Buffer.from(await request(path)).toString()
  assert.equal(await text(s, 'pack/' + reading.id + '/p1.webp'), media['p1.webp'])
  for (const file of ['L1.mp3', 'l1a.webp', 'pack.json', '..%2Fclassroom.db']) await s('pack/' + reading.id + '/' + file, undefined, 404)
  await other('pack/' + reading.id + '/p1.webp', undefined, 404)
  await other('material/' + reading.id + '/collins', undefined, 404)
  await s('media/' + reading.id + '/listening/1', undefined, 404)
  await s('booster/' + reading.id + '/audio/1', undefined, 404)
  const marked = await s('attempt/' + reading.id, { revision: 0, answers: { R1: 'A', R2: 'A', R27: 'word0' }, submit: true })
  assert.deepEqual([marked.correct, marked.total], [2, 32])
  assert.ok(marked.scripts.every((x) => !x))

  const { id } = await teacher('admin/activity', homework)
  const listening = await s('start/' + id, {})
  assert.equal(listening.scripts, undefined)
  assert.equal(await text(s, 'pack/' + listening.id + '/L4.mp3'), media['L4.mp3'])
  const speaking = await s('start/-5004', { skill: 'Speaking' })
  assert.equal(speaking.samples, undefined)
  await s('pack/' + speaking.id + '/L4.mp3', undefined, 404)
  const heard = await s('attempt/' + listening.id, { revision: 0, answers: { L1: 'A', L14: 'WORD0' }, submit: true })
  assert.deepEqual([heard.correct, heard.total, heard.scripts.length], [2, 25, 4])
  assert.equal(heard.scripts[0].text, 'Script of L1')
  // The teacher closes the test.
  const activity = (await teacher('state')).activities.find((a) => a.id === -5004)
  await teacher('admin/activity', { ...activity, open: false })
  await s('pack/' + speaking.id + '/s2a.webp', undefined, 403)
  await s('material/' + speaking.id + '/collins', undefined, 403)
  await teacher('admin/activity', { ...activity, open: true })

  // A corrected pack takes the place of the first one, and old attempts follow its keys.
  pack.parts.R1.keys[1] = ['A']
  await teacher('admin/pack', zip(content(pack)))
  assert.equal((await s('attempt/' + reading.id)).correct, 3)

  // A test of the older exam: some of its writing is marked, and Listening Part 4 has no recording.
  const old = sample(9)
  old.parts.L4.audio = null
  const { ['L4.mp3']: gone, ...rest } = content(old)
  assert.deepEqual(await teacher('admin/pack', zip(rest)), { title: 'PET Extra Test 1', test: 20 })
  assert.deepEqual(readdirSync(dir + '/pack-20').sort(), ['pack.json', ...Object.keys(media)].filter((name) => name !== 'L4.mp3').sort())
  const full = await s('start/-5012', { skill: 'all' })
  assert.equal((await s('material/' + full.id + '/collins')).length, 14)
  assert.equal(await text(s, 'pack/' + full.id + '/L3.mp3'), media['L3.mp3'])
  await s('pack/' + full.id + '/L4.mp3', undefined, 404)
  const seen = await s('attempt/' + full.id, { revision: 0, answers: { W1: 'word0', W6: 'Dear Ann', L25: 'C' }, submit: true })
  assert.deepEqual([seen.correct, seen.total, seen.scripts.length, seen.samples[6][0]], [2, 65, 14, 'Model answer of W2'])

  // The packs are still there after a restart. Older databases know the Booster tests by another name.
  app.kill()
  await once(app, 'exit')
  const db = new DatabaseSync(dir + '/classroom.db')
  db.prepare("UPDATE activities SET title='PET Practice Test 1' WHERE id=-5001").run()
  db.prepare("UPDATE activities SET title='Bài thi thử' WHERE id=-5002").run()
  db.close()
  const again = (await classroom(t, dir)).client()
  await again('state')
  await again('account', { login: 'an.pack', password: 'an-password' })
  const { activities, attempts } = await again('state')
  assert.equal(activities.length, 236)
  assert.deepEqual([-5001, -5002, -5004].map((n) => activities.find((a) => a.id === n).title), ['PET Booster Test 1', 'Bài thi thử', 'PET Practice Test 1'])
  assert.equal(attempts.find((a) => a.id === reading.id).correct, 3)
  assert.equal(await text(again, 'pack/' + speaking.id + '/s2a.webp'), media['s2a.webp'])
})

test('published PET papers open for a new student without an upload and retain their media and grading', async t => {
  const dir = mkdtempSync(tmpdir() + '/ket-published-')
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const install = (...names) => execFileSync(process.execPath, [resolve('scripts/install-tests.mjs'), ...names],
    { cwd: dir, stdio: 'pipe' })
  const names = []
  for (let number = 1; number <= 12; number++) {
    const file = 'test' + number + '.zip'
    const pack = sample(number)
    const blob = zip({ ...content(pack), 'unrelated.txt': 'do not publish' }, { deflate: true })
    writeFileSync(dir + '/' + file, new Uint8Array(await blob.arrayBuffer()))
    names.push(file)
  }
  assert.throws(() => install(names[0], names[0]), /Trùng số/)
  assert.equal(publishedTests(dir + '/data/pet/tests').size, 0)
  install(...names)
  assert.throws(() => install(names[0]), /Đã có/)
  renameSync(dir + '/data/pet/tests', dir + '/published')
  assert.equal(publishedTests(dir + '/published').size, 12)
  assert.ok(!readdirSync(dir + '/published/1').includes('unrelated.txt'))
  const { client } = await classroom(t, dir)
  const learner = client()
  const state = await learner('state')
  const available = state.activities.filter(a => a.kind === 'test')
  assert.equal(available.length, 23)
  for (const { id, test } of packTests) {
    const a = await learner('start/' + id, { skill: 'all' })
    const paper = await learner('material/' + a.id + '/collins')
    assert.equal(paper.length, test < 20 ? 15 : 14)
    assert.equal(paper[0].instructions, 'Paper of R1')
    assert.doesNotMatch(JSON.stringify(paper), /Script of|Model answer/)
    for (const name of ['p1.webp', 'L4.mp3']) {
      assert.equal(Buffer.from(await learner('pack/' + a.id + '/' + name)).toString(), media[name])
    }
    const result = await learner('attempt/' + a.id, { revision: 0, answers: { R1: 'A', L1: 'A' }, submit: true })
    assert.equal(result.correct, 2)
    assert.equal(result.total, test < 20 ? 57 : 65)
    assert.deepEqual(result.scripts.filter(Boolean).map(s => s.text), [1, 2, 3, 4].map(i => 'Script of L' + i))
  }
  rmSync(dir + '/published/9/L2.mp3')
  assert.throws(() => publishedTests(dir + '/published'), /thiếu L2.mp3/)
})

test('published book tests keep their question numbers, marking keys and transcript highlights', () => {
  const library = publishedTests()
  assert.equal(library.size, 12)
  for (const { test, title } of packTests) assert.ok(library.has(test), 'Missing ' + title)
  for (const [test, { pack }] of library) {
    const correct = {}
    const items = testParts(test)
    for (const { skill, num, ids, options, manual } of items) {
      const tag = skill[0] + num
      const where = 'PET ' + pack.number + ' ' + tag
      const { paper, keys, audio, script } = pack.parts[tag]
      if (manual) continue
      assert.equal(keys.length, ids.length, where)
      ids.forEach((id, i) => {
        assert.ok(!Object.hasOwn(correct, id), where + ' duplicates ' + id)
        for (const key of keys[i]) {
          assert.ok(key.trim() && (!options || options.includes(key)), where + ' invalid key ' + id)
        }
        correct[id] = keys[i][0]
      })
      if (skill !== 'Listening') continue
      if (audio === null) {
        assert.equal(where, 'PET 12 L4', where + ' should have its original recording')
        assert.ok(paper.aloud?.trim(), where + ' needs a read-aloud fallback')
      }
      // The transcript renderer searches for each highlight after the preceding one.
      let from = 0
      for (const [i, hints] of script.hints.entries()) {
        assert.ok(hints.length, where + ' needs a hint for ' + ids[i])
        for (const text of [hints].flat()) {
          const at = script.text.indexOf(text, from)
          assert.ok(text.trim() && at >= from, where + ' misplaced highlight ' + ids[i])
          from = at + text.length
        }
      }
    }
    assert.equal(Object.keys(correct).length, pack.number <= 8 ? 57 : 65)
    for (const skill of ['all', 'Reading', 'Writing', 'Listening']) {
      const marked = gradePack(pack, skill, correct)
      const ids = testParts(test, skill).filter(p => !p.manual).flatMap(p => p.ids)
      assert.deepEqual(Object.keys(marked), ids)
      assert.ok(Object.values(marked).every(result => result.ok))
      assert.ok(Object.values(gradePack(pack, skill, {})).every(result => !result.ok))
    }
  }
})
