import test from 'node:test'
import assert from 'node:assert/strict'
import { parseHomework, homeworkURL, reportCSV } from '../web/sharing.js'

const task = {
  id: '0123456789abcdef0123456789abcdef',
  title: 'Luyện đề 1 & 2 + #3', test: 1, skill: 'Listening', minutes: 25,
  deadline: Date.UTC(2030, 2, 5, 12), kind: 'homework', open: true,
}
const base = 'https://example.org/ket-builder/'
test('Pages shares settings only, including UTF-8 titles and UTC deadlines', () => {
  const url = new URL(homeworkURL({ ...task, name:'private', answers: {L6:'private'}, login:'private' },base+'?x=private#private'))
  assert.equal(url.pathname, '/ket-builder/')
  assert.equal(url.href.includes('private'), false)
  assert.deepEqual(parseHomework(url.hash), task)
  assert.equal(parseHomework('#lesson'), null)
  const noDeadline = { ...task, deadline: null }
  assert.deepEqual(parseHomework(new URL(homeworkURL(noDeadline, base)).hash), noDeadline)
  for (const test of [11, 19, 23]) {
    const pet = { ...task, test, skill: 'all' }
    assert.deepEqual(parseHomework(new URL(homeworkURL(pet, base)).hash), pet)
  }
})
test('Pages rejects invalid assignment links before saving or starting a timer', () => {
  for (const invalid of [{test:24},{test:0},{skill:'invalid'},{minutes:0},{minutes:241},{minutes:1.1},
    {title:'    '},{title:'A'.repeat(121)},{deadline:-1},{deadline:'invalid'},{id:'__proto__'}]) {
    const url = new URL(homeworkURL({ ...task,...invalid },base))
    assert.throws(() => parseHomework(url.hash), /không hợp lệ/)
  }
})
test('CSV exports grading and manual answers safely without including recordings', () => {
  const csv = reportCSV({
    name:'=Học sinh', title:'=100+200', finished: 1, correct:1,total:2, recordings:['private'],
    answers:{ L1:'B', W31:' +SUM(2,4)"' },
    result:{ L1:{ok:true,key:'B'},L2:{ok:false,key:'A'} },
  },[{skill:'Listening',num:1,ids:['L1','L2']},{skill:'Writing',num:6,ids:['W31']}])
  assert.ok(csv.startsWith('\uFEFF'))
  assert.ok(csv.includes("Người học") && csv.includes("'=Học sinh"))
  assert.ok(csv.includes("'=100+200"))
  assert.ok(csv.includes("' +SUM(2,4)"))
  for (const label of ['Đúng','Bỏ trống','Tự luận']) assert.ok(csv.includes(label))
  assert.ok(!csv.includes('private'))
})

test('renaming the site preserves attempts, recordings, homework and current edits', async () => {
  const { mergeProgress } = await import('../web/progress.js')
  const active = { id: 'a', started: 100, answers: { R1: 'B' } }
  const speech = { id: 'b', started: 200, recordings: ['S1'] }
  const previous = { tasks: [task], saved: [1, 2], attempts: [{ ...active, answers: {} }, speech] }
  const current = { tasks: [task], saved: [2, 3], attempts: [active] }
  mergeProgress(current, previous)
  mergeProgress(current, previous)
  assert.deepEqual(current.tasks, [task])
  assert.deepEqual(current.saved, [2, 3, 1])
  assert.deepEqual(current.attempts, [speech, active])
  assert.ok(current.importedPrevious)
})
