import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { crc32, deflateRawSync } from 'node:zlib'
import { once } from 'node:events'
import { testParts } from '../data/booster.js'
import {
  packTests, missingPack, packPapers, packFiles, packSolutions, gradePack, readPack,
} from '../data/pack.js'
import { classroom } from './classroom.js'

// An invented pack. Every text is made up, a picture is a word and a recording is a number.
const manual = (part) => /^[WS]/.test(part)
const sizes = { R1: 5, R2: 5, R3: 5, R4: 5, R5: 6, R6: 6, L1: 7, L2: 6, L3: 6, L4: 6 }
function sample(number = 1) {
  const parts = {}
  for (const name of ['R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'W1', 'W2', 'L1', 'L2', 'L3', 'L4', 'S1', 'S2', 'S3']) {
    const part = parts[name] = { paper: { instructions: 'Paper of ' + name } }
    if (manual(name)) part.sample = ['Model answer of ' + name]
    else part.keys = Array.from({ length: sizes[name] }, (_, i) => (/R6|L3/.test(name) ? ['word' + i, i + ' o’clock'] : ['ABC'[i % 3]]))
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
    'number 9': (p) => { p.number = 9 },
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
  assert.deepEqual(packTests.map((t) => t.test), [12, 13, 14, 15, 16, 17, 18, 19])
  assert.equal(new Set(packTests.map((t) => t.id)).size, 8)
  assert.match(missingPack(19), /PET Practice Test 8/)
  for (const { test } of packTests) assert.equal(new Set(testParts(test).flatMap((p) => p.ids)).size, 62)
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
  assert.deepEqual(await teacher('admin/pack', zip(content(pack), { deflate: true })), { title: 'PET Practice Test 1' })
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
  assert.equal(activities.length, 235)
  assert.deepEqual([-5001, -5002, -5004].map((n) => activities.find((a) => a.id === n).title), ['PET Booster Test 1', 'Bài thi thử', 'PET Practice Test 1'])
  assert.equal(attempts.find((a) => a.id === reading.id).correct, 3)
  assert.equal(await text(again, 'pack/' + speaking.id + '/s2a.webp'), media['s2a.webp'])
})
