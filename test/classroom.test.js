import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { DatabaseSync } from 'node:sqlite'

test('classroom access, marking, reviews, teacher controls and server deadlines', async (t) => {
  const dir = mkdtempSync(tmpdir() + '/keyup-')
  const app = spawn(process.execPath, ['server.js'], {
    env: { ...process.env, DATA_DIR: dir, ADMIN_PASSWORD: '', PORT: '0' },
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  t.after(() => app.kill())
  const [ready] = await once(app.stdout, 'data')
  const url = 'http://127.0.0.1:' + String(ready).trim().split(' ').at(-1) + '/api/'
  function client() {
    let cookie = ''
    return async (path, body, status = 200) => {
      const headers = { 'X-KeyUp': '1', cookie }
      if (body) headers['Content-Type'] = body instanceof Blob ? body.type : 'application/json'
      const res = await fetch(url + path, {
        method: body ? 'POST' : 'GET',
        body: body instanceof Blob ? body : JSON.stringify(body),
        headers,
      })
      if (res.headers.has('set-cookie')) cookie = res.headers.get('set-cookie').split(';')[0]
      assert.equal(res.status, status, path)
      return res.headers.get('content-type').includes('json') ? res.json() : res.arrayBuffer()
    }
  }
  const admin = client(),
    s = client(),
    other = client()
  for (const request of [admin, s, other]) assert.equal((await request('state')).activities.length, 110)
  await admin('account', {
    login: 'admin',
    password: readFileSync(dir + '/admin-password.txt', 'utf8').trim(),
  })
  const guest = (await s('state')).user
  await s('learner', { action: 'rename', name: '  Quỳnh   Anh ' })
  assert.equal((await s('state')).user.name, 'Quỳnh Anh')
  await s('learner', { action: 'rename', name: '  ' }, 400)
  await s('learner', { action: 'switch', id: 1 }, 403)
  await admin('learner', { action: 'rename', name: 'Admin' }, 403)
  const word = { card: 'Appliances/camera', known: true }
  await s('word', { ...word, card: 'not in Appendix 3' }, 400)
  await s('word', word)
  await s('word', word)
  assert.deepEqual((await other('state')).known, [])
  assert.equal((await admin('state')).roster.find(p => p.id === guest.id).wordCount, 1)
  await s('account', { action: 'register', name: 'A', login: 'student', password: 'studentpass' })
  await s('admin/activity', {}, 403)
  const state = await s('state')
  assert.equal(state.user.id, guest.id)
  assert.deepEqual(state.known, [word.card])
  await s('word', { ...word, known: false })
  assert.deepEqual((await s('state')).known, [])
  await s('learner', { action: 'rename', name: 'An' })
  assert.equal((await admin('state')).roster.find(p => p.id === guest.id).name, 'An')
  const test = state.activities[0]
  await admin('admin/activity', { ...test, open: false })
  await s('start/1', { skill: 'Reading' }, 403)
  await admin('admin/activity', { ...test, open: true })
  const reading = await s('start/1', { skill: 'Reading' })
  assert.equal(reading.expires, null)
  assert.equal(reading.result, undefined)
  assert.equal((await s('start/1', { skill: 'Reading' })).id, reading.id)
  await other('attempt/' + reading.id, undefined, 404)
  await s('media/' + reading.id + '/audio/1', undefined, 403)
  await s('media/' + reading.id + '/book/18', undefined, 404)
  await other('material/' + reading.id + '/collins', undefined, 404)
  const readingPaper = await s('material/' + reading.id + '/collins')
  assert.equal(readingPaper.profiles.names[0], 'Jenny')
  assert.equal(readingPaper.pictures, undefined)
  await s('figure/' + reading.id + '/l1.webp', undefined, 403)
  await s('attempt/' + reading.id, { answers: { R1: 'C' }, revision: 0 })
  await s('attempt/' + reading.id, { answers: {}, revision: 0 }, 409)
  const a = await s('attempt/' + reading.id, { answers: { R1: 'C' }, revision: 1, submit: true })
  assert.equal(a.correct, 1)
  assert.equal(a.total, 30)
  assert.ok(a.scripts.every((x) => x === null))
  await admin('admin/feedback/' + a.id, { feedback: 'Tốt' })
  assert.equal((await s('attempt/' + a.id)).feedback, 'Tốt')
  const g = await s('start/101', {})
  assert.equal(g.expires, null)
  assert.equal(g.book.parts.length, 15)
  await s('book/' + g.id + '/key/0', undefined, 403)
  const lesson = await s('material/' + g.id + '/lessons')
  assert.equal(lesson.length, 15)
  assert.equal(lesson[1].questions[0], 'book')
  await other('material/' + g.id + '/lessons', undefined, 404)
  await s('material/' + g.id + '/solutions', undefined, 403)
  await s('attempt/' + g.id, { revision: 0, answers: { G1_1: 'U' } })
  const check = await s('check/' + g.id + '/1', { revision: 1 })
  assert.equal(Object.keys(check).length, 25)
  assert.ok(check.G1_1.ok)
  await s('attempt/' + g.id, { revision: 1, answers: { G1_1: 'U' }, submit: true })
  assert.ok((await s('book/' + g.id + '/key/0')).byteLength > 0)
  assert.match((await s('material/' + g.id + '/solutions'))[13], /The girls are dancing/)
  const hw = {
    kind: 'homework',
    test: 2,
    skill: 'Listening',
    minutes: 1,
    title: 'HW',
    student: state.user.id,
    open: true,
  }
  const { id } = await admin('admin/activity', hw)
  assert.ok(!(await other('state')).activities.some((x) => x.id === id))
  const h = await s('start/' + id, {})
  assert.equal(h.expires - h.started, 60000)
  assert.equal(h.scripts, undefined)
  await s('attempt/' + h.id, { revision: 0, answers: { L1: 'C' } })
  const db = new DatabaseSync(dir + '/classroom.db')
  db.prepare('UPDATE attempts SET expires=? WHERE id=?').run(Date.now() - 1000, h.id)
  db.close()
  const auto = await s('start/' + id, {})
  assert.equal(auto.id, h.id)
  assert.equal(auto.correct, 1)
  assert.equal(auto.scripts[0].hints.length, 5)
  assert.equal(auto.scripts[5], null)
  await s('media/' + reading.id + '/listening/1', undefined, 403)
  await s('media/' + h.id + '/listening/1', undefined, 403)
  const full = await s('media/' + h.id + '/listening/2')
  assert.equal(full.byteLength, readFileSync('data/listening/2.mp3').length)
  const listening = await s('material/' + h.id + '/collins')
  assert.equal(listening.notes.title, 'Henry Divani')
  assert.equal(listening.article, undefined)
  assert.ok((await s('figure/' + h.id + '/l1.webp')).byteLength)
  await s('figure/' + h.id + '/s2.webp', undefined, 403)
  await s('figure/' + h.id + '/paper.json', undefined, 404)
  await other('figure/' + h.id + '/l1.webp', undefined, 404)
  const audio = new Blob([full.slice(0, 8192)], { type: 'audio/mpeg' })
  await admin('admin/track/8', audio)
  assert.equal((await s('media/' + h.id + '/audio/8')).byteLength, audio.size)
  const speak = await s('start/2', { skill: 'Speaking' })
  assert.ok((await s('figure/' + speak.id + '/s5.webp')).byteLength)
  await s('media/' + speak.id + '/audio/13', undefined, 404)
  await s('voice/' + speak.id + '/S1', audio)
  await other('voice/' + speak.id + '/S1', undefined, 404)
  assert.equal((await admin('voice/' + speak.id + '/S1')).byteLength, audio.size)
  await admin('admin/activity', { ...state.activities[1], deadline: Date.now() - 10 })
  assert.ok((await s('attempt/' + speak.id)).finished)
  assert.equal((await admin('state')).reports.length, 4)

  const unit = state.activities.find(a => a.id === -22)
  await admin('admin/activity', { ...unit, open: false })
  await s('start/-22', {}, 403)
  await admin('admin/activity', { ...unit, open: true })
  const travel = await s('start/-22', {})
  assert.equal(travel.expires, null)
  assert.equal(travel.script, undefined)
  const paper = await s('material/' + travel.id + '/booster')
  assert.equal(paper.bonus.length, 8)
  await other('booster/' + travel.id + '/audio', undefined, 404)
  assert.ok((await s('booster/' + travel.id + '/audio')).byteLength > 100000)
  await s('attempt/' + travel.id, { answers: { L9: 'B' }, revision: 0 }, 400)
  const marked = await s('attempt/' + travel.id, { answers: { R1: 'C', L2: 'B' }, revision: 0, submit: true })
  assert.equal(marked.total, 15)
  assert.equal(marked.correct, 2)
  assert.equal(marked.script.hints.length, 8)
  assert.equal((await admin('attempt/' + travel.id)).result.R1.ok, true)
  const boosterListening = await s('start/-54', {})
  assert.ok((await s('figure/' + boosterListening.id + '/l15.webp')).byteLength)
  await admin('admin/activity', { ...state.activities.find(a => a.id === -54), deadline: Date.now() - 10 })
  assert.equal((await s('attempt/' + boosterListening.id)).total, 5)
  const essay = await s('start/-42', {})
  assert.equal(essay.sample, undefined)
  const essayResult = await s('attempt/' + essay.id, { answers: { W31: 'Hello!' }, revision: 0, submit: true })
  assert.ok(essayResult.sample.startsWith('Dear Jo'))
  assert.equal(essayResult.total, 0)

  // Practice work, grades and release settings are independent of the Exam task.
  const practice = state.activities.find(a => a.id === -1012)
  await admin('admin/activity', { ...practice, open: false })
  await s('start/-1012', {}, 403)
  assert.equal((await s('start/-12', {})).kind, 'booster')
  await admin('admin/activity', { ...practice, open: true })
  const trial = await s('start/-1012', {})
  assert.equal(trial.expires, null)
  assert.equal(trial.samples, undefined)
  const material = await s('material/' + trial.id + '/practice')
  assert.equal(material.length, 5)
  assert.equal(material[0].questions[0].prompt, 'sometimes')
  assert.equal(material.at(-1).no, 'Think about it')
  await other('material/' + trial.id + '/practice', undefined, 404)
  await s('booster/' + trial.id + '/audio', undefined, 404)
  await s('practice/' + trial.id + '/48-1.webp', undefined, 404)
  await s('attempt/' + trial.id, { answers: { P6_1: 'A' }, revision: 0 }, 400)
  const work = { P1_1: '2', P1_2: '4', P4_1: 'I usually get up at six.' }
  await s('attempt/' + trial.id, { answers: work, revision: 0 })
  assert.equal((await s('start/-1012', {})).id, trial.id)
  const part = await s('check/' + trial.id + '/1', { revision: 1 })
  assert.equal(Object.keys(part).length, 5)
  assert.ok(part.P1_1.ok && !part.P1_2.ok)
  const submitted = await s('attempt/' + trial.id, { answers: work, revision: 1, submit: true })
  assert.equal(submitted.total, 23)
  assert.equal(submitted.correct, 1)
  assert.equal(submitted.result.P4_1, undefined)
  assert.equal((await admin('attempt/' + trial.id)).answers.P4_1, work.P4_1)
  assert.ok((await admin('state')).reports.some(a => a.id === trial.id && a.kind === 'practice'))
  const bonus = await s('start/-1022', {})
  assert.equal(bonus.script, undefined)
  assert.ok((await s('booster/' + bonus.id + '/audio')).byteLength > 100000)
  const bonusResult = await s('attempt/' + bonus.id, { answers: { P2_1: 'True' }, revision: 0, submit: true })
  assert.equal(bonusResult.script.hints.length, 8)
  assert.equal(bonusResult.correct, 1)
  assert.equal((await s('attempt/' + travel.id)).correct, 2)
  // Simulate a result stored before "at 8.00" was recognized.
  const older = await s('start/-1026', {})
  await s('attempt/' + older.id, { answers: { P2_4: 'at 8.00' }, revision: 0, submit: true })
  const oldDb = new DatabaseSync(dir + '/classroom.db')
  oldDb.prepare('UPDATE attempts SET correct=0 WHERE id=?').run(older.id)
  assert.equal((await s('attempt/' + older.id)).correct, 1)
  assert.equal((await s('state')).attempts.find(a => a.id === older.id).correct, 1)
  assert.equal((await admin('state')).reports.find(a => a.id === older.id).correct, 1)
  assert.equal(oldDb.prepare('SELECT correct FROM attempts WHERE id=?').get(older.id).correct, 0)
  oldDb.close()
  const pictures = await s('start/-1048', {})
  assert.ok((await s('practice/' + pictures.id + '/48-1.webp')).byteLength)
  await s('practice/' + pictures.id + '/78-2.webp', undefined, 404)
  await s('practice/' + pictures.id + '/answers.json', undefined, 404)
  await admin('admin/activity', { ...state.activities.find(a => a.id === -1048), deadline: Date.now() - 1 })
  const timedOut = await s('attempt/' + pictures.id)
  assert.ok(timedOut.finished)
  assert.match(timedOut.samples.at(-1), /False/)
})
